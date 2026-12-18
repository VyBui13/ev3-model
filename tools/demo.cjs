const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const init=require('./init.cjs'),{scan}=require('./geometry.cjs')
const root=path.resolve(__dirname,'..')
const partsTool=path.join(root,'.agents/skills/ev3-parts/scripts/parts.cjs')
function demo(base){
  const id='radius-arm'
  const run=path.join(base,'_bmad-output',id)
  if(fs.existsSync(run)||fs.existsSync(path.join(base,'instruction-input',id)))throw Error('Demo requires an unused workspace')
  const write=(n,v)=>fs.writeFileSync(path.join(run,n),v)
  fs.mkdirSync(path.join(base,'_bmad/templates'),{recursive:true})
  for(const n of ['design-brief.md','status.md','spec.md'])fs.copyFileSync(path.join(root,'_bmad/templates',n),path.join(base,'_bmad/templates',n))
  init(base,id,'--design')
  fs.writeFileSync(path.join(base,'instruction-input',id,'brief.md'),'Show beginners why the outside of a rotating arm travels farther. Manual tabletop model, one kit.')
  write('spec.md','R1 Rotate a held frame-mounted arm 90 degrees. Two markers at 2L and 4L should trace arcs with ratio 1:2. Reset by reversing. Digital fixture only.')
  const stock=[
    ['64179','71','4539880',3,'Frame 5x7','light gray',2],
    ['2780','0','4121715',60,'Friction pin','black',1],
    ['32278','15','4542578',6,'15L beam','white',2]
  ].map(([design,colorID,element,kit,name,color,page])=>({design,colorID,element,kit,name,color,evidence:'45544 p'+page}))
  write('stock.json',JSON.stringify(stock,null,2))
  const header='seq,scope,step,kind,element,location,orientation,source\n'
  const rows=(a,label)=>header+a.map(([step,id,x,y,z,axis])=>[step,'main',step,'part',id,[x,y,z].join(' '),axis,label+step].join(',')).join('\n')+'\n'
  const planned=[[1,'4539880',0,0,0,'flat'],[2,'4121715',40,-10,20,'up'],[3,'4542578',40,-20,20,'flat'],[4,'4121715',40,-30,60,'up'],[4,'4121715',40,-30,100,'up']]
  write('source.csv',rows(planned,'R1 step '))
  execFileSync(process.execPath,[partsTool,run])
  assert.match(fs.readFileSync(path.join(run,'parts.md'),'utf8'),/Quantities covered/)
  const lines=['0 FILE radius-arm.io','0 Radius arm','0 NumOfBricks 5']
  let step=0
  for(const [n,id,x,y,z,axis] of planned){
    if(step&&n!==step)lines.push('0 STEP')
    const part=stock.find(s=>s.element===id)
    lines.push([1,part.colorID,x,y,z,axis==='up'?'0 1 0 -1 0 0 0 0 1':'1 0 0 0 1 0 0 0 1',part.design+'.dat'].join(' '))
    step=n
  }
  lines.push('0 STEP','0 NOFILE')
  write('model.ldr',lines.join('\n'))
  let uid=0
  write('modelv2.ldr',lines.join('\n').replace(/^1 (\d+) /gm,(_,c)=>'11 '+c+' '+(++uid)+' False 0 '))
  execFileSync('tar.exe',['-a','-cf','trial.zip','model.ldr','modelv2.ldr'],{cwd:run})
  fs.renameSync(path.join(run,'trial.zip'),path.join(run,'radius-arm.io'))
  const {parts,issues}=scan(path.join(run,'radius-arm.io'))
  assert.deepEqual(issues,[])
  const actual=parts.map(p=>{
    const part=stock.find(s=>s.design+'.dat'===p.id&&s.colorID===p.color)
    const axis=p.m.flat().join(' ')==='0 1 0 -1 0 0 0 0 1'?'up':'flat'
    return [p.step,part.element,...p.p,axis]
  })
  write('actual.csv',rows(actual,'Saved step '))
  assert.deepEqual(actual,planned)
  const pivot=parts[1].p
  const radii=parts.slice(3).map(({p})=>Math.hypot(p[0]-pivot[0],p[2]-pivot[2]))
  assert.deepEqual(radii,[40,80])
  const arcs=radii.map(r=>r*Math.PI/2)
  assert.equal(arcs[1]/arcs[0],2)
  write('qa.md','Digital fixture only. Five placements and four steps matched. Theoretical arc ratio 2. Studio, actual collisions and physical operation unverified. Not released.')
  write('status.md','Digital trial. Plan matched. Studio clearance and reopening pending. No promotion.')
  if(!fs.existsSync(path.join(base,'tools')))fs.cpSync(path.join(root,'tools'),path.join(base,'tools'),{recursive:true})
  const gate=require(path.join(base,'tools/gate.cjs'))
  const args=[id,path.join(run,'radius-arm.io'),'model']
  gate(...args,true)
  assert.throws(()=>gate(...args),/Missing check: inventory/)
  return {run,steps:step,parts:actual.length,arcRatio:arcs[1]/arcs[0],release:'blocked'}
}
module.exports=demo
if(require.main===module)console.log(demo(fs.mkdtempSync(path.join(os.tmpdir(),'ev3-demo-'))))