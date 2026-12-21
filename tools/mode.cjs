// The agent supplies a normalized task and risk signals. No user text is executed.
const levels=['quick','standard','advanced']
const groups=[
  ['status','parts','prompt','advice','minor-edit'],
  ['convert','build','review','edit','instruction','release','tooling'],
  ['design','remix','mechanism','recurring-defect']
]
const signals=new Map([['shared',1],['motion',2],['recurring',2],['coupled',2],...levels.map((name,i)=>[name,i])])
function choose(task,...flags){
  let rank=groups.findIndex(group=>group.includes(task))
  if(rank<0)throw Error('Unknown task. Choose from '+groups.flat().join(', '))
  for(const flag of flags){
    if(!signals.has(flag))throw Error('Unknown signal. Choose from '+[...signals.keys()].join(', '))
    rank=Math.max(rank,signals.get(flag))
  }
  return levels[rank]
}
module.exports=choose
if(require.main===module){
  try{console.log(choose(...process.argv.slice(2)))}
  catch(error){console.error(error.message);process.exitCode=1}
}
