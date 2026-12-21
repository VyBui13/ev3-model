const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'), path=require('node:path'), os=require('node:os')
const {execFileSync}=require('node:child_process')
const init=require('../tools/init.cjs')
const {compare,parse}=require('../.agents/skills/ev3-parts/scripts/parts.cjs')
const root=path.resolve(__dirname,'..')
function workspace(t){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ev3-test-'))
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
  for(const name of ['.agents/skills/ev3-parts/scripts','tools','_bmad/templates','instruction-input/_template']){
    fs.cpSync(path.join(root,name),path.join(dir,name),{recursive:true})
  }
  init(dir,'demo')
  return dir
}
test('skill headers and workflow resources',()=>{
  const folder=path.join(root,'.agents/skills')
  const skills=fs.readdirSync(folder).filter(n=>n.startsWith('ev3-'))
  assert.ok(skills.length>=20 && skills.includes('ev3-substitute') && skills.includes('ev3-remix') && skills.includes('ev3-education') && skills.includes('ev3-mechanics') && skills.includes('ev3-budget') && skills.includes('ev3-design'))
  for(const name of skills){
    const lines=fs.readFileSync(path.join(folder,name,'SKILL.md'),'utf8').split(/\r?\n/)
    assert.deepEqual([lines[0],lines[1],lines[3]],['---','name: '+name,'---'])
    assert.match(lines[2],/^description: .+/)
  }
  for(const p of ['quality-gates','definition-of-ready','definition-of-done','workflows/build','workflows/change']){
    assert.ok(fs.existsSync(path.join(root,'_bmad',p+'.md')))
  }
})
test('original design setup selects its own template and preserves existing briefs',t=>{
  const dir=workspace(t)
  const read=p=>fs.readFileSync(path.join(dir,p),'utf8')
  init(dir,'drawbridge','--design')
  assert.equal(read('instruction-input/drawbridge/brief.md'),read('_bmad/templates/design-brief.md'))
  assert.equal(read('instruction-input/demo/brief.md'),read('instruction-input/_template/brief.md'))
  fs.writeFileSync(path.join(dir,'instruction-input/drawbridge/brief.md'),'keep my lesson')
  init(dir,'drawbridge')
  init(dir,'drawbridge','--design')
  assert.equal(read('instruction-input/drawbridge/brief.md'),'keep my lesson')
  assert.throws(()=>init(dir,'typo','--desgin'))
})
test('safe repeatable setup',t=>{
  const dir=workspace(t),file=path.join(dir,'instruction-input/demo/brief.md')
  fs.writeFileSync(file,'keep')
  init(dir,'demo')
  assert.equal(fs.readFileSync(file,'utf8'),'keep')
  for(const id of ['../bad','CON','nul','a/b']) assert.throws(()=>init(dir,id))
})
test('source and rule fingerprints are independent',t=>{
  const dir=workspace(t)
  const read=()=>JSON.parse(execFileSync(process.execPath,['tools/context.cjs','demo'],{cwd:dir}))
  const a=read()
  fs.appendFileSync(path.join(dir,'instruction-input/demo/brief.md'),'edit')
  const b=read()
  assert.notEqual(a.sources,b.sources)
  assert.equal(a.rules,b.rules)
  fs.writeFileSync(path.join(dir,'_bmad-output/demo/spec.md'),'R1')
  assert.notEqual(b.decisions,read().decisions)
  fs.appendFileSync(path.join(dir,'_bmad/templates/status.md'),'rule')
  assert.notEqual(b.rules,read().rules)
})
test('repeats, spare limits and unknowns',()=>{
  const rows=parse('seq,scope,step,kind,element,location,orientation,source\n1,L,1,part,123,A,B,"p1, figure 2"\n2,R,1,part,123,A,B,p2\n3,main,2,action,attach,A,B,p3')
  const run=options=>compare(rows,[{element:'123',kit:1,name:'test',color:'black',evidence:'fixture',...options}])[0]
  assert.equal(run({}).need,2)
  assert.equal(run({}).left,1)
  assert.equal(run({kit:0}).status,'Outside kit')
  assert.equal(run({kit:null}).left,null)
  assert.equal(run({approved:1,approval:'test'}).left,0)
  assert.throws(()=>run({approved:1}))
})
test('isolated revision and release checks',t=>{
  const dir=workspace(t),file=path.join(dir,'models/demo/demo.io')
  const run=(...args)=>execFileSync(process.execPath,['tools/revisions.cjs',...args],{cwd:dir,stdio:'pipe'}).toString().trim()
  fs.writeFileSync(file,'baseline')
  const draft=run('copy','demo')
  assert.equal(fs.readFileSync(draft,'utf8'),'baseline')
  assert.throws(()=>run('final','demo','2'))
  assert.throws(()=>run('final','demo','2','--user-approved'))
  assert.equal(fs.readFileSync(file,'utf8'),'baseline')
  fs.writeFileSync(path.join(dir,'model.ldr'),'0 FILE demo.ldr\n1 0 0 0 0 1 0 0 0 1 0 0 0 1 2780.dat\n')
  execFileSync('tar.exe',['-a','-cf','sample.zip','model.ldr'],{cwd:dir})
  fs.copyFileSync(path.join(dir,'sample.zip'),draft)
  const other=run('copy','demo')
  const untracked=path.join(dir,'models/demo/revisions/custom.io')
  fs.writeFileSync(untracked,'keep')
  const gate=require(path.join(dir,'tools/gate.cjs'))
  const promote=()=>run('final','demo','2','--user-approved','model')
  assert.throws(promote)
  assert.throws(()=>gate('demo',draft,'full',true),/instruction/)
  gate('demo',draft,'model',true)
  assert.throws(promote)
  const folder=path.join(dir,'_bmad-output/demo')
  const key=path.join(folder,fs.readdirSync(folder).find(f=>f.endsWith('-model.json')))
  const data=JSON.parse(fs.readFileSync(key))
  for(const entry of Object.values(data.checks))Object.assign(entry,{status:'pass',evidence:'test fixture'})
  fs.writeFileSync(key,JSON.stringify(data))
  for(const n of ['qa.md','builder-review.md'])fs.writeFileSync(path.join(folder,n),data.hash)
  promote()
  assert.deepEqual(fs.readFileSync(file),fs.readFileSync(path.join(dir,'sample.zip')))
  assert.ok(!fs.existsSync(draft)&&!fs.existsSync(other)&&fs.existsSync(untracked))
})
test('two-part motors keep independent local X poses',()=>{
  const motor=require('../tools/motor.cjs')
  const left=motor('left'),right=motor('right',90)
  assert.notEqual(left.reference,right.reference)
  const lines=m=>m.definition.split('\n').filter(x=>x.startsWith('1 '))
  const original=fs.readFileSync(path.join(root,'assets/ev3/EV3 Motor - Rotor Test.ldr'),'utf8').split(/\r?\n/).filter(x=>x.startsWith('1 '))
  assert.deepEqual(lines(left),original)
  assert.equal(lines(left).length,2)
  assert.match(original[0],/99550c01\.dat$/)
  assert.equal(lines(right)[0],original[0])
  assert.equal(lines(right)[1],'1 4 0 0 0 1 0 0 0 0 -1 0 1 0 99617c01.dat')
  assert.equal(lines(motor('third',0))[1],'1 4 0 0 0 1 0 0 0 1 0 0 0 1 99617c01.dat')
  assert.throws(()=>motor('bad',NaN))
})

test('paired structure rejects a flat first limb even with matching part totals',()=>{
  const check=require('../.agents/skills/ev3-qa/scripts/check-pair.cjs')
  const ref=n=>'1 16 0 0 0 1 0 0 0 1 0 0 0 1 '+n+'\n'
  const parts=ref('beam.dat')+ref('pin.dat')
  const main='0 FILE Main\n'
  const children='0 FILE Leg-L\n'+parts+'0 FILE Leg-R\n'+ref('pin.dat')+'0 STEP\n'+ref('beam.dat')
  const pair=s=>check(s,'@root','leg-l','leg-r')
  assert.throws(()=>pair(main+parts+ref('Leg-R')+children),/Missing child/)
  assert.throws(()=>pair(main+ref('Leg-L')+ref('Leg-R')+'0 FILE Leg-L\n0 FILE Leg-R\n'+parts),/Empty child/)
  assert.deepEqual(pair(main+ref('Leg-L')+ref('Leg-R')+children).map(x=>x.leafCount),[2,2])
  assert.throws(()=>check(main+ref('Leg-L')+children,'@root','leg-l','leg-l'),/Missing child/)
  const nested=main+ref('Body')+'0 FILE Body\n'+ref('Leg-L')+ref('Leg-L')+children
  assert.equal(check(nested,'Body','leg-l','leg-l').length,2)
  assert.throws(()=>check(nested.replace(ref('Body'),''),'Body','leg-l','leg-l'),/Unreachable/)
})

test('stud axle interference and flush seating',()=>{
  const {inspect}=require('../tools/geometry.cjs')
  const issues=x=>inspect('0 FILE t\n1 71 220 120 -20 0 -1 0 0 0 1 -1 0 0 32271.dat\n1 19 '+x+' 120 -20 1 0 0 0 1 0 0 0 1 6587.dat').issues
  assert.match(issues(200)[0],/flange/)
  assert.deepEqual(issues(202),[])
})
test('original lesson round trip cannot release without review',t=>{
  const dir=workspace(t)
  const result=require('../tools/demo.cjs')(dir)
  assert.deepEqual([result.parts,result.steps,result.arcRatio],[5,4,2])
  const gate=require(path.join(dir,'tools/gate.cjs'))
  const args=['radius-arm',path.join(result.run,'radius-arm.io'),'model']
  assert.throws(()=>gate(...args,true),/EEXIST/)
  assert.throws(()=>gate(...args),/Missing check/)
})

test('saved plan rejects step drift and invalidates review after a requirement change',t=>{
  const dir=workspace(t)
  const {run}=require('../tools/demo.cjs')(dir)
  const gate=require(path.join(dir,'tools/gate.cjs'))
  const args=['radius-arm',path.join(run,'radius-arm.io'),'model']
  const file=path.join(run,fs.readdirSync(run).find(n=>n.endsWith('-model.json')))
  const review=JSON.parse(fs.readFileSync(file))
  for(const check of Object.values(review.checks))Object.assign(check,{status:'pass',evidence:'synthetic test'})
  fs.writeFileSync(file,JSON.stringify(review))
  for(const n of ['qa.md','builder-review.md'])fs.writeFileSync(path.join(run,n),review.hash)
  assert.equal(gate(...args).placements,5)
  const csv=path.join(run,'actual.csv')
  const text=fs.readFileSync(csv,'utf8')
  fs.writeFileSync(csv,text.replace(',main,2,',',main,1,'))
  assert.throws(()=>gate(...args),/Step mismatch/)
  fs.writeFileSync(csv,text)
  fs.appendFileSync(path.join(run,'spec.md'),'New requirement')
  assert.throws(()=>gate(...args),/ENOENT|Stale/)
  gate(...args,true)
  assert.throws(()=>gate(...args),/Missing check/)
})

test('remix checks revised demand and preserves baseline evidence',t=>{
  const dir=workspace(t)
  const {run}=require('../tools/demo.cjs')(dir)
  const read=n=>fs.readFileSync(path.join(run,n),'utf8')
  const original=read('source.csv'), report=read('parts.md')
  fs.writeFileSync(path.join(run,'approved.csv'),original+'5,main,5,part,4539880,0 0 200,flat,R2\n')
  execFileSync(process.execPath,[path.join(dir,'.agents/skills/ev3-parts/scripts/parts.cjs'),run,'approved.csv'])
  assert.match(read('parts-approved.md'),/4539880.*\| 2 \| 3 \|/)
  assert.equal(read('source.csv'),original)
  assert.equal(read('parts.md'),report)
})

test('joint substitutions share kit stock across mirrored instances',()=>{
  const row={kind:'part',element:'123',source:'fixture',scope:'main',step:'1'}
  const stock=[{element:'123',kit:6,name:'test connector',color:'black',evidence:'fixture'}]
  const baseline=Array(5).fill(row)
  const demand=n=>compare([...baseline,...Array(n).fill(row)],stock)[0]
  assert.equal(demand(1).left,0)
  assert.equal(demand(2).left,1)
  assert.equal(compare([row],[])[0].left,null)
})
test('joint substitution is discoverable and README file links resolve',()=>{
  for(const file of ['AGENTS.md','.agents/skills/ev3-prompt/SKILL.md','.agents/skills/ev3-orchestrator/SKILL.md']){
    assert.match(fs.readFileSync(path.join(root,file),'utf8'),/ev3-substitute/)
  }
  const readme=fs.readFileSync(path.join(root,'README.md'),'utf8')
  for(const [,target] of readme.matchAll(/\]\(([^#)]+)\)/g))assert.ok(fs.existsSync(path.join(root,target)),target)
})
