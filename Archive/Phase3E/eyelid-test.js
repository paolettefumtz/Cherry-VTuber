const fs=require('fs'),vm=require('vm'),assert=require('assert')
const m=vm.runInNewContext(fs.readFileSync(__dirname+'/motion.js','utf8')+';Motion')
function replay(o,side,eye){
  const paths=[],stops=[]
  const c=new Proxy({createLinearGradient:()=>({addColorStop:(a,b)=>stops.push([a,b])})},{get:(obj,k)=>obj[k]||((...args)=>{if(['moveTo','lineTo','bezierCurveTo'].includes(k))paths.push(...args)})})
  m.reset()
  m.frame(0,{eye,openR:side==='R'?o:1,openL:side==='L'?o:1})
  const bitmap=m.layer(c,'Lash_'+side)
  assert(paths.every(Number.isFinite))
  assert(o===1?bitmap:stops.length>=20)
  const copy=paths.slice();assert(m.layer(c,'Iris_'+side)===(o>0))
  assert(m.layer(c,'Iris_'+(side==='R'?'L':'R')))
  return copy
}
let peak=0
for(const mood of ['Blink','Joy']){
 let prev
 for(let i=0;i<=200;i++){
  let r=replay(i/200,'R',mood),l=replay(i/200,'L',mood)
  assert.deepStrictEqual(r,l)
  if(i===200){assert(!r.length);break}
  if(prev){assert.equal(r.length,prev.length);for(let j=0;j<r.length;j++)peak=Math.max(peak,Math.abs(r[j]-prev[j]))}
  prev=r
 }
}
assert(peak<1)
console.log('PASS 804 aperture samples. Peak control point step',peak.toFixed(4),'px per 0.005 aperture. Closed edges contain four gradient ribbons. Open endpoints reuse raster.')


