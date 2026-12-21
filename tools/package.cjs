const fs=require('node:fs'), path=require('node:path')
const {execFileSync}=require('node:child_process')
const cwd=path.resolve(__dirname,'..')
const paths=['tools/mode.cjs','tools/demo.cjs','tools/geometry.cjs','tools/gate.cjs','assets/ev3/EV3 Motor - Rotor Test.ldr','tools/motor.cjs','AGENTS.md','README.md','CHANGELOG.md','instruction-input/_template/brief.md','tests/workflow.test.cjs','tools/init.cjs','tools/context.cjs','tools/revisions.cjs','tools/versions.md','tools/package.cjs']
function walk(dir){
  for(const item of fs.readdirSync(path.join(cwd,dir),{withFileTypes:true})){
    const name=dir+'/'+item.name
    if(item.isSymbolicLink()) throw Error('Unexpected link '+name)
    if(item.isDirectory()) walk(name)
    else if(/^_bmad\/.+\.md$|^\.agents\/skills\/ev3-[a-z-]+\/(SKILL\.md|scripts\/[a-z-]+\.(ps1|cjs)|references\/(conversion\.md|45544\.pdf))$/.test(name)) paths.push(name)
  }
}
walk('.agents/skills')
walk('_bmad')
const zip='ev3-starter-'+new Date().toISOString().replace(/[-:.]/g,'')+'.zip'
if(fs.existsSync(path.join(cwd,zip))) throw Error('Archive exists')
execFileSync('tar.exe',['-a','-cf',zip,...paths],{cwd})
const entries=execFileSync('tar.exe',['-tf',zip],{cwd,encoding:'utf8'}).trim().split(/\r?\n/)
require('node:assert/strict').deepEqual(entries.sort(),paths.sort())
console.log(zip)
