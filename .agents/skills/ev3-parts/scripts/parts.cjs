const fs = require('node:fs'), path = require('node:path')
function check(ok,msg){if(!ok) throw Error(msg)}
function compare(rows,stock){
  const catalog=new Map(), demand=new Map()
  for(const item of stock){
    const {element:id,kit,approved=0,approval,name,color,evidence}=item
    check(typeof id==='string' && id && !catalog.has(id) && name && color && evidence,'Invalid stock row '+id)
    check(kit===null || (Number.isSafeInteger(kit)&&kit>=0),'Invalid kit '+id)
    check(Number.isSafeInteger(approved)&&approved>=0&&(!approved||approval?.trim()),'Missing approval or invalid quantity '+id)
    catalog.set(id,item)
  }
  for(const row of rows){
    if(row.kind==='action')continue
    const id=row.element
    check(row.kind==='part' && id && row.source && row.scope && row.step,'Invalid source row')
    if(!demand.has(id))demand.set(id,[])
    demand.get(id).push(row.source+' '+row.scope+' #'+row.step)
  }
  check(demand.size,'No parts found')
  return Array.from(demand,([id,refs])=>{
    const {kit,name='?',color='?',approved=0,evidence,approval}=catalog.get(id)||{}
    const need=refs.length, known=kit!=null && /^\d+$/.test(id)
    const extra=known?Math.max(0,need-kit):null
    const left=known?Math.max(0,extra-approved):null
    return {id,name,color,need,kit,extra,approved,left,unused:known?Math.max(0,kit-need):null,
      status:!known?'Verify':left?(kit===0?'Outside kit':'Short'):extra?'Covered by spares':'In kit',
      refs:[...new Set(refs)].join('; '),first:extra?refs[kit]:'',evidence,approval}
  })
}
function parse(text){
  const [head,...lines]=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/)
  check(head==='seq,scope,step,kind,element,location,orientation,source','Wrong CSV header')
  return lines.map(line=>{
    const cells=[],re=/(?:^|,)(?:"((?:[^"]|"")*)"|([^",]*))(?=,|$)/gy
    let m
    while((m=re.exec(line)) && m[0].length){
      cells.push((m[1]??m[2]).replaceAll('""','"'))
      if(re.lastIndex===line.length)break
    }
    check(cells.length===8 && re.lastIndex===line.length,'Invalid CSV row '+line)
    return Object.fromEntries(head.split(',').map((k,i)=>[k,cells[i]]))
  })
}
module.exports={compare,parse}
if(require.main===module){
  const [dir,input='source.csv']=process.argv.slice(2)
  check(['source.csv','approved.csv'].includes(input),'Invalid input')
  const file=n=>path.join(dir,n)
  const read=n=>fs.readFileSync(file(n),'utf8').replace(/^\uFEFF/,'')
  const out=compare(parse(read(input)),JSON.parse(read('stock.json')))
  const ready=out.every(r=>r.left===0)
  const fields=['id','name','color','need','kit','extra','approved','left','unused','status','first','refs']
  const line=a=>'| '+a.map(v=>String(v??'?').replaceAll('|','\\|')).join(' | ')+' |'
  const md=['# Parts from '+input,'',ready?'Quantities covered. Verify source completeness.':'Pending verification or spare approval.','',line(fields),line(fields.map(()=> '---')),...out.map(r=>line(fields.map(k=>r[k])))]
  const report=input==='source.csv'?'parts.md':'parts-approved.md'
  fs.writeFileSync(file(report),md.join('\n')+'\n')
  const csv=['element,limit,evidence']
  if(ready)for(const r of out){
    const proof=[r.evidence,r.approval].filter(Boolean).join(' + ').replaceAll('"','""')
    csv.push(r.id+','+(r.kit+r.approved)+',"'+proof+'"')
  }
  fs.writeFileSync(file('inventory.csv'),csv.join('\n')+'\n')
  console.log(md[2],file(report))
}