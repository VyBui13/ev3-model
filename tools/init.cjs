const fs = require('node:fs')
const path = require('node:path')
function init(root,id,mode){
  if(mode!==undefined && mode!=='--design') throw Error('Use node tools/init.cjs <id> [--design]')
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id||'') || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(id)) throw Error('Use a lowercase hyphenated model ID')
  for(const base of ['instruction-input','models','_bmad-output']){
    const dir=path.join(root,base)
    if(!fs.existsSync(dir)) fs.mkdirSync(dir)
    if(!fs.lstatSync(dir).isDirectory()) throw Error('Expected local directory')
    const target=path.join(dir,id)
    if(!fs.existsSync(target)) fs.mkdirSync(target)
    if(!fs.lstatSync(target).isDirectory()) throw Error('Expected local model folder')
  }
  for(const [source,dest] of [
    [mode==='--design'?'_bmad/templates/design-brief.md':'instruction-input/_template/brief.md','instruction-input/'+id+'/brief.md'],
    ...(mode==='--design'?[['_bmad/templates/spec.md','_bmad-output/'+id+'/spec.md']]:[]),
    ['_bmad/templates/status.md','_bmad-output/'+id+'/status.md']
  ]){
    const target=path.join(root,dest)
    if(!fs.existsSync(target)) fs.copyFileSync(path.join(root,source),target,fs.constants.COPYFILE_EXCL)
  }
}
module.exports=init
if(require.main===module){
  init(path.resolve(__dirname,'..'),process.argv[2],process.argv[3])
  console.log('Ready: instruction-input/'+process.argv[2]+'/brief.md')
}
