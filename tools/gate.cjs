const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {execFileSync}=require('node:child_process')
const {scan}=require('./geometry.cjs')
const root=path.resolve(__dirname,'..')
function verify(id,file,scope,prepare=false){
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)||!['model','full'].includes(scope))throw Error('Expected model ID and model or full')
  if(!/\.io$/i.test(file))throw Error('Expected .io')
  const dir=path.join(root,'_bmad-output',id)
  const read=n=>fs.readFileSync(path.join(dir,n),'utf8').replace(/^\uFEFF/,'')
  const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
  const context=JSON.parse(execFileSync(process.execPath,[path.join(__dirname,'context.cjs'),id],{encoding:'utf8'}))
  const {parts,issues}=scan(file)
  if(issues.length)throw Error(issues.join('\n'))
  const checks=['inventory','structure','geometry','motion','steps','requirements','reopened','handoff']
  if(scope==='full'){
    checks.push('pages','export')
    const entries=execFileSync('tar.exe',['-tf',file],{encoding:'utf8'})
    if(!entries.split(/\r?\n/).includes('model.ins'))throw Error('No saved instruction data')
  }
  const key=hash+'-'+crypto.createHash('sha256').update(JSON.stringify(context)).digest('hex').slice(0,12)+'-'+scope+'.json'
  if(prepare){
    fs.mkdirSync(dir,{recursive:true})
    fs.writeFileSync(path.join(dir,key),JSON.stringify({id,scope,hash,context,checks:Object.fromEntries(checks.map(k=>[k,{status:'pending',evidence:''}]))},null,2),{flag:'wx'})
    console.log('Review and complete',path.join(dir,key))
    return
  }
  const data=JSON.parse(read(key))
  if(data.id!==id||data.hash!==hash||data.scope!==scope||JSON.stringify(data.context)!==JSON.stringify(context))throw Error('Stale review')
  for(const k of checks){
    const entry=data.checks?.[k]
    if(entry?.status!=='pass'||!entry.evidence?.trim())throw Error('Missing check: '+k)
  }
  for(const report of ['qa.md','builder-review.md',...(scope==='full'?['instruction-qa.md']:[])]){
    if(!read(report).toLowerCase().includes(hash))throw Error('Missing revision evidence in '+report)
  }
  if(fs.existsSync(path.join(dir,'source.csv'))){
    const {parse,compare}=require('../.agents/skills/ev3-parts/scripts/parts.cjs')
    const plan=parse(read(fs.existsSync(path.join(dir,'approved.csv'))?'approved.csv':'source.csv'))
    const actual=parse(read('actual.csv'))
    const list=rows=>rows.map(({source,...row})=>JSON.stringify(row)).sort()
    if(JSON.stringify(list(plan))!==JSON.stringify(list(actual)))throw Error('Step mismatch')
    if(compare(actual,JSON.parse(read('stock.json'))).some(r=>r.left!==0))throw Error('Inventory not covered')
  }
  return {hash,scope,placements:parts.length}
}
module.exports=verify
if(require.main===module){
  const [action,id,file,scope]=process.argv.slice(2)
  if(!['prepare','check'].includes(action))throw Error('Use prepare or check')
  const result=verify(id,file,scope,action==='prepare')
  if(result)console.log(result)
}