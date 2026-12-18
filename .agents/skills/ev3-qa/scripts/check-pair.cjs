const fs = require('node:fs')
const {execFileSync} = require('node:child_process')

function checkPair(text, parent, left, right) {
  const key = name => name.trim().toLowerCase()
  const files = new Map()
  let current
  for (const line of text.trim().split(/\r?\n/)) {
    const header = /^0\s+FILE\s+(.+)$/i.exec(line.trim())
    if (header) {
      const name = key(header[1])
      if (files.has(name)) throw Error('Duplicate FILE: '+name)
      current = []
      files.set(name,current)
    } else if (/^0\s+NOFILE$/i.test(line.trim())) current = null
    else if (current && /^1\s/.test(line.trim())) {
      const ref = key(line.trim().split(/\s+/).slice(14).join(' '))
      if (!ref) throw Error('Malformed placement')
      current.push(ref)
    }
  }
  const root = files.keys().next().value
  const owner = parent === '@root' ? root : key(parent)
  const counts = new Map(), active = new Set()
  function expand(name) {
    if (counts.has(name)) return counts.get(name)
    if (active.has(name)) throw Error('Cycle at '+name)
    if (!files.has(name)) {
      if (name && name.endsWith('.dat')) return 1
      throw Error('Unresolved FILE: '+name)
    }
    active.add(name)
    const total = files.get(name).reduce((n,ref)=>n+expand(ref),0)
    active.delete(name)
    counts.set(name,total)
    return total
  }
  expand(root)
  if (!counts.has(owner)) throw Error('Unreachable parent: '+owner)
  const refs = files.get(owner).slice()
  return [left,right].map(key).map(name=>{
    const index = refs.indexOf(name)
    if (index < 0 || !files.has(name) || name.endsWith('.dat')) throw Error('Missing child: '+name)
    refs.splice(index,1)
    if (!counts.get(name)) throw Error('Empty child: '+name)
    return {parent:owner,child:name,leafCount:counts.get(name)}
  })
}
module.exports = checkPair
if (require.main === module) {
  const [file,...names] = process.argv.slice(2)
  if (!file || names.length !== 3) throw Error('Expected file parent left right')
  const text = /\.io$/i.test(file)
    ? execFileSync('tar.exe',['-xOf',file,'model.ldr'],{encoding:'utf8',maxBuffer:32*1024*1024})
    : fs.readFileSync(file,'utf8')
  console.table(checkPair(text,...names))
}
