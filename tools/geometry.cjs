const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
const mul=(m,v)=>m.map(row=>dot(row,v))
const trans=m=>m.map((_,i)=>m.map(row=>row[i]))
const plus=(a,b)=>a.map((x,i)=>x+b[i])
const diff=(a,b)=>a.map((x,i)=>x-b[i])
const unit=[[1,0,0],[0,1,0],[0,0,1]]
function inspect(text){
  const files=new Map(),parts=[],issues=[],seen=new Set()
  let current,step
  for(const line of text.trim().split(/\r?\n/)){
    const t=line.trim().split(/\s+/)
    if(t[0]==='0' && t[1]==='FILE'){
      const name=t.slice(2).join(' ').toLowerCase()
      if(!name || files.has(name))throw Error('Invalid FILE '+name)
      current=[]
      step=1
      files.set(name,current)
    }else if(t[0]==='0' && t[1]==='NOFILE')current=null
    else if(t[0]==='0' && ['STEP','ROTSTEP'].includes(t[1]))step++
    else if(t[0]==='1'){
      if(!current || t.length<15 || !t.slice(2,14).map(Number).every(Number.isFinite))throw Error('Invalid placement')
      const m=[5,8,11].map(i=>t.slice(i,i+3).map(Number))
      if(m.some((r,i)=>m.some((q,j)=>Math.abs(dot(r,q)-Number(i===j))>0.001)))throw Error('Non-rigid placement')
      current.push({id:t.slice(14).join(' ').toLowerCase(),color:t[1],p:t.slice(2,5).map(Number),m,step})
    }
  }
  function visit(name,pos,rot,stack){
    if(stack.includes(name)||!files.get(name)?.length)throw Error('Empty or cyclic assembly '+name)
    for(const item of files.get(name)){
      const p=plus(pos,mul(rot,item.p)),m=rot.map(row=>mul(trans(item.m),row))
      if(files.has(item.id)&&!item.id.endsWith('.dat'))visit(item.id,p,m,stack.concat(name))
      else{
        if(!item.id.endsWith('.dat'))throw Error('Unresolved '+item.id)
        const k=item.id+':'+[...p,...m.flat()].map(x=>Math.round(x*1000)).join('/')
        if(seen.has(k))issues.push('Duplicate '+k)
        seen.add(k)
        parts.push({...item,p,m,scope:name})
      }
    }
  }
  visit(files.keys().next().value,[0,0,0],unit,[])
  for(const axle of parts.filter(i=>i.id==='6587.dat')){
    const axis=trans(axle.m)[0]
    for(const beam of parts.filter(i=>i.id==='32271.dat')){
      if(Math.abs(dot(axis,trans(beam.m)[1]))<0.9999)continue
      for(const local of [[0,0,0],[32,0,144]]){
        const v=diff(plus(beam.p,mul(beam.m,local)),axle.p),d=dot(v,axis)
        if(Math.abs(dot(v,v)-d*d)<0.01 && d+10>28.01 && d-10<29.99)
          issues.push('6587 flange intersects 32271 at '+beam.p.join(','))
      }
    }
  }
  return {parts,issues}
}
function scan(file){
  return inspect(/\.io$/i.test(file)?execFileSync('tar.exe',['-xOf',file,'model.ldr'],{encoding:'utf8',maxBuffer:32*1024*1024}):fs.readFileSync(file,'utf8'))
}
module.exports={inspect,scan}
if(require.main===module){
  const {parts,issues}=scan(process.argv[2])
  console.log({placements:parts.length,issues,scope:'Structure, duplicate poses and 6587/32271 seating only'})
  if(issues.length)process.exitCode=1
}