const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const root = path.resolve(__dirname,'..')
const [id,rev] = process.argv.slice(2)
if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id||'') || (rev!==undefined && !/^v(?:[2-9]|[1-9][0-9]+)$/.test(rev))) throw Error('Use <model-id> [vN], N >= 2')
const model = 'models/'+id+'/'+(rev?'revisions/'+id+'-'+rev:id)+'.io'
function digest(paths){
  const h=crypto.createHash('sha256')
  function visit(name){
    const p=path.join(root,name)
    const stat=fs.lstatSync(p,{throwIfNoEntry:false})
    h.update(JSON.stringify(name))
    if(!stat){h.update('missing');return}
    if(stat.isDirectory()){
      h.update('dir')
      for(const child of fs.readdirSync(p).sort()) visit(name+'/'+child)
    }else if(stat.isFile()){
      h.update(crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'))
    }else throw Error('Unsupported entry '+name)
  }
  paths.forEach(visit)
  return h.digest('hex')
}
const dir='_bmad-output/'+id+'/'
const sources='instruction-input/'+id
console.log(JSON.stringify({
  model,
  io:fs.existsSync(path.join(root,model))?crypto.createHash('sha256').update(fs.readFileSync(path.join(root,model))).digest('hex'):'missing',
  sources:digest([sources]),
  rules:digest(['AGENTS.md','.agents/skills','tools','_bmad','assets/ev3']),
  decisions:digest(['spec.md','architecture.md','source.csv','prd.md','stories.md','spares.md','stock.json','approved.csv','exceptions.md','inventory.csv'].map(n=>dir+n))
}))
