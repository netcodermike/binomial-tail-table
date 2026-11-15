import { readFileSync } from 'node:fs'

function analyze({trials,probability,atLeast}) {
  if(!Number.isInteger(trials)||trials<0||trials>150||!Number.isFinite(probability)||probability<0||probability>1||
     !Number.isInteger(atLeast)||atLeast<0||atLeast>trials+1)
    throw new Error('Invalid trials, probability or threshold')
  const p=Array(trials+1).fill(0)
  p[0]=1
  for(let i=1;i<=trials;i++)
    for(let j=i;j>=0;j--)p[j]=(p[j-1]??0)*probability+p[j]*(1-probability)
  return {tail:p.slice(atLeast).reduce((a,b)=>a+b,0),expected:trials*probability,distribution:p}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
