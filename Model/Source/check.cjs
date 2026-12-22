const fs=require('fs'),vm=require('vm'),assert=require('assert'),ids={};
const read=f=>fs.readFileSync(f,'utf8');
const html=read('../Camera.html');
new Function(html.split('<script>')[1].split('</script>')[0]);
const ctx={$:k=>ids[k]??={append(){},click(){}},document:{createElement:()=>({})},assert,streamFace:true,eye:'Open',mouth:'Smirk',mood:'Bright',meter:null,neutral:null,sample:null};
vm.runInNewContext(['guide','verify','match'].map(f=>read(f+'.js')).join('\n')+`
let lastSeen=0,t=1;
$('followFace').checked=true;nextPose(0);
const samples=[{},{eyeBlinkLeft:.7,eyeBlinkRight:.8},{eyeBlinkLeft:.65},{eyeBlinkRight:.7},{jawOpen:.5},{mouthSmileLeft:.6,mouthSmileRight:.6},{mouthSmileLeft:.9,mouthSmileRight:.9,cheekSquintLeft:.9,cheekSquintRight:.9},{browOuterUpLeft:.7,browOuterUpRight:.7,jawOpen:.6},{mouthFrownLeft:.6,mouthFrownRight:.6},{browDownLeft:.6,browDownRight:.6},{mouthPucker:.7},{noseSneerLeft:.6,noseSneerRight:.6,mouthUpperUpLeft:.5},{browOuterUpLeft:.7}];
for(let i=0;i<13;i++){sample={h:0,v:0,tilt:0,scores:samples[i]};armed=true;for(let j=0;j<34;j++)collect(t+=100);assert.equal(indexPose,i===12?-1:i+1)}
beginTests(labels.map((_,i)=>i));
for(let i=0;i<13;i++){
 sample={scores:Object.fromEntries(Object.entries(samples[i]).map(([k,v])=>[k,v*.88]))};
 for(let j=0;j<35;j++){lastSeen=t+=100;follow(t,{})}
 assert(results[i].pass,labels[i]+JSON.stringify(results[i]))
}
`,ctx);console.log('Passed all 13 synthetic poses at 88% intensity')
