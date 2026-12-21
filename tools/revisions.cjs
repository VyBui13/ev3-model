const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const [action,id,version,approval,scope='model'] = process.argv.slice(2)
function check(ok,msg){ if(!ok) throw Error(msg) }
check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id || ''),'Invalid model ID')
const root = path.resolve(__dirname,'..')
function dir(parent,name,create=false){
  const p = path.join(parent,name)
  if(create && !fs.existsSync(p)) fs.mkdirSync(p)
  check(fs.lstatSync(p).isDirectory(),'Expected a local directory')
  return p
}
const folder = dir(dir(root,'models'),id)
const main = path.join(folder,id+'.io')
function hash(p){
  const st = fs.lstatSync(p)
  check(st.isFile() && st.nlink===1 && st.size>0,'Expected a nonempty standalone file')
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')
}
const base = hash(main)
const revisions = dir(folder,'revisions',true)
const log = path.join(revisions,'history.json')
if(fs.existsSync(log)) hash(log)
const state = fs.existsSync(log) ? JSON.parse(fs.readFileSync(log,'utf8')) : {base,next:2,pending:[],finals:[]}
const file = n => {
  check(Number.isSafeInteger(n) && n>=2,'Invalid revision')
  return path.join(revisions,id+'-v'+n+'.io')
}
function save(){
  fs.writeFileSync(log+'.tmp',JSON.stringify(state,null,2),{flag:'wx'})
  fs.renameSync(log+'.tmp',log)
}
function plan(){
  const pending=state.pending.map(version=>({version,sha256:hash(file(version))}))
  const details={id,canonical:base,previous:state.base,pending}
  const token=crypto.createHash('sha256').update(JSON.stringify(details)).digest('hex')
  return {...details,token}
}
function clean(expected,snapshots){
  for(const [v,digest] of snapshots){
    const p=file(v)
    check(hash(main)===expected && hash(p)===digest,'Changed file retained')
    fs.unlinkSync(p)
    check(!fs.existsSync(p),'Draft still present')
    state.pending=state.pending.filter(n=>n!==v)
    save()
  }
  check(hash(main)===expected && !state.pending.length,'Incomplete cleanup')
}
if(action==='audit'){
  console.log(JSON.stringify(plan()))
  process.exit(0)
}
if(action==='cleanup'){
  const review=plan()
  check(approval==='--keep-current' && version===review.token,'Explicit cleanup and current audit token required')
  check(review.pending.length>0,'No pending drafts')
  const entries=require('node:child_process').execFileSync('tar.exe',['-tf',main],{encoding:'utf8'})
  check(entries.split(/\r?\n/).includes('model.ldr'),'Missing canonical model.ldr')
  check(hash(main)===base,'Canonical changed during cleanup')
  state.cleanups??=[]
  state.cleanups.push({...review,date:new Date().toISOString()})
  state.base=base
  save()
  clean(base,review.pending.map(p=>[p.version,p.sha256]))
  console.log(JSON.stringify(plan()))
  process.exit(0)
}
check(state.base===base,'Canonical file changed. Preserve all copies and reconcile first.')
if(action==='copy'){
  const from = version===undefined ? state.pending.at(-1) : Number(version)
  check(from===undefined || from===1 || state.pending.includes(from),'Unknown source revision')
  const src = !from || from===1 ? main : file(from)
  const before=hash(src)
  const n=state.next
  const dst=file(n)
  fs.copyFileSync(src,dst,fs.constants.COPYFILE_EXCL)
  check(hash(dst)===before && hash(src)===before,'Copy verification failed')
  state.pending.push(n)
  state.next++
  save()
  console.log(dst)
}else if(action==='final'){
  const n=Number(version)
  check(state.pending.includes(n) && approval==='--user-approved','Explicit final selection required')
  const snapshots=state.pending.map(v=>[v,hash(file(v))])
  const src=file(n), chosen=hash(src)
  check(require('./gate.cjs')(id,src,scope).hash===chosen,'Revision changed')
  const entries=require('node:child_process').execFileSync('tar.exe',['-tf',src],{encoding:'utf8'})
  check(entries.split(/\r?\n/).includes('model.ldr'),'Missing model.ldr')
  const stage=path.join(folder,id+'.pending.io')
  fs.copyFileSync(src,stage,fs.constants.COPYFILE_EXCL)
  check(hash(stage)===chosen && hash(main)===base,'File changed during promotion')
  fs.renameSync(stage,main)
  check(hash(main)===chosen,'Promotion verification failed')
  state.finals.push({version:n,scope,previous:base,sha256:chosen,date:new Date().toISOString()})
  state.base=chosen
  save()
  clean(chosen,snapshots)
  console.log(main,chosen)
}else throw Error('Use audit, copy, final or cleanup')
