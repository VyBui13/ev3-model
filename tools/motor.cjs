const fs=require('node:fs'),path=require('node:path')
const template=path.join(__dirname,'../assets/ev3/EV3 Motor - Rotor Test.ldr')
function motor(id,degrees=45){
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id||'') || !Number.isFinite(degrees)) throw Error('Expected motor ID and finite angle')
  const parts=fs.readFileSync(template,'utf8').split(/\r?\n/).filter(x=>x.startsWith('1 '))
  if(parts.length!==2 || !parts[0].endsWith('99550c01.dat') || !parts[1].endsWith('99617c01.dat')) throw Error('Unexpected motor template')
  const a=degrees*Math.PI/180
  const fmt=x=>Number(x.toFixed(9))
  if(degrees!==45) parts[1]=['1 4 0 0 0 1 0 0 0',fmt(Math.cos(a)),fmt(-Math.sin(a)),0,fmt(Math.sin(a)),fmt(Math.cos(a)),'99617c01.dat'].join(' ')
  const name='ev3-large-motor-'+id+'.ldr'
  return {reference:'1 16 0 0 0 1 0 0 0 1 0 0 0 1 '+name,
    definition:['0 FILE '+name,'0 EV3 Large Motor','0 Name: '+name,...parts,'0 NOFILE'].join('\n')}
}
module.exports=motor
if(require.main===module){
  const [id,output,angle]=process.argv.slice(2)
  if(!output || !/\.mpd$/i.test(output)) throw Error('Usage: node tools/motor.cjs left output.mpd [degrees]')
  const m=motor(id,angle===undefined?45:Number(angle))
  fs.writeFileSync(output,['0 FILE assembly.ldr','0 Motor preview',m.reference,'0 NOFILE',m.definition,''].join('\n'),{flag:'wx'})
}
