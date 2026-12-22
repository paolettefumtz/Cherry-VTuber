let queue=null,single=-1;
let photos={},results={},trial=-1,trialStart=0,votes=[],lastVote=-1;
const labels=['Neutral','Both closed','Left wink','Right wink','Jaw open','Smile','Excited','Surprise','Sad','Angry','Pouting','Disgusted','Skeptical'];
function report(){
 const missing=poses.filter(([k])=>!profile[k]).map(([k])=>k);
 const passed=Object.values(results).filter(v=>v.pass).length;
 $('summaryFace').textContent=(poses.length-missing.length)+'/13 captured'+(missing.length?' • missing '+missing.join(', '):'')+' | '+passed+'/13 verified';
 $('scoresFace').textContent=labels.map((l,i)=>l+' — '+(results[i]?(results[i].pass?'pass':'retry')+' ('+results[i].hits+'/'+results[i].total+')':profile[poses[i][0]]?'captured, untested':'missing')).join('\n');
 $('misses').disabled=!neutral||trial>=0||indexPose>=0||!Object.values(results).some(v=>!v.pass);
 $('verifyFace').disabled=!neutral||indexPose>=0||trial>=0;
 $('saveFace').disabled=!neutral||trial>=0||!Object.keys(results).length;
 $('quick').disabled=!neutral||indexPose>=0||trial>=0;
 $('keep').disabled=!neutral||indexPose>=0||trial>=0;
 $('sheetFace').disabled=!Object.keys(photos).length;
}
function clearReport(){
 single=-1;queue=null;photos={};results={};trial=-1;trialStart=0;votes=[];report()
}
function remember(i){
 if($('photoOpt').checked&&video.videoWidth){
 const a=document.createElement('canvas');a.width=240;a.height=180;
 const g=a.getContext('2d');g.translate(240,0);g.scale(-1,1);g.drawImage(video,0,0,240,180);photos[i]=a
 }
 report()
}
$('photoOpt').onchange=()=>{if(!$('photoOpt').checked){photos={};report()}};
function downloadFace(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
$('saveFace').onclick=()=>downloadFace(new Blob([JSON.stringify({captured:Object.keys(profile),results,labels},null,2)],{type:'application/json'}),'Cherry-results.json');
$('sheetFace').onclick=()=>{
 const a=document.createElement('canvas');a.width=1200;a.height=440;
 const g=a.getContext('2d');g.fillStyle='#eee6ff';g.fillRect(0,0,1200,440);g.fillStyle='#382054';g.font='bold 17px system-ui';
 for(const [i,pic] of Object.entries(photos)){let u=i%5*240,v=Math.floor(i/5)*220;g.drawImage(pic,u,v);g.fillText(labels[i],u+12,v+205)}
 a.toBlob(b=>downloadFace(b,'Cherry-poses.png'))
};
function promptTrial(){
 trialStart=0;votes=[];
 $('guideText').textContent=trial<0?'Check your results below. Keep Bright selected for automatic expressions.':instruction(trial,'Test again');
 report()
}
$('verifyFace').onclick=()=>{
 if(!neutral||!streamFace)return;
 $('reset').click();$('followFace').checked=true;results={};beginTests(labels.map((_,i)=>i))
};
function verify(t,p){
 if(trial<0||lastVote===lastSeen)return;
 lastVote=lastSeen;
 if(!trialStart||t-lastTrialTime>400){trialStart=t;votes=[]}
 lastTrialTime=t;
 const elapsed=t-trialStart;
 $('timerPose').textContent=elapsed<2300?'Get ready • '+Math.ceil((2300-elapsed)/1000):'Checking…';
 if(elapsed<2300)return;
 const l=p.openR,r=p.openL;
 const ok=[p.mood==='Bright'&&l>.65&&r>.65&&p.jaw<.2,l<.25&&r<.25,l<.25&&r>.55,r<.25&&l>.55,p.jaw>.6,p.mood==='Happy',p.mood==='Excited',p.mood==='Surprised',p.mood==='Sad',p.mood==='Angry',p.mood==='Pouting',p.mood==='Disgusted',p.mood==='Skeptical'][trial];
 votes.push({ok,mood:p.mood});
 if(elapsed<3400||votes.length<6)return;
 const hits=votes.filter(v=>v.ok).length;
 results[trial]={pass:hits/votes.length>=.7,hits,total:votes.length,observed:votes.map(v=>v.mood)};
 cue();const done=trial;
 if(queue)trial=queue.shift()??-1;else if(++trial===poses.length)trial=-1;
 promptTrial();if(trial<0){queue=null;$('guideText').textContent=labels[done]+(results[done].pass?' passed.':' needs another try.')+' See results below.'}
}
let lastTrialTime=0;

function instruction(i,action){return labels[i]+' • '+action+'\n'+poses[i][1]+'\nHold until the chime.'}
function beginTests(list){closedAt=0;queue=list.slice();trial=queue.shift()??-1;trackedMood=candidate='';promptTrial()}
$('misses').onclick=()=>{
 $('reset').click();$('followFace').checked=true;
 beginTests(labels.map((_,i)=>i).filter(i=>results[i]&&!results[i].pass))
}
labels.forEach((name,i)=>{
 const button=document.createElement('button');button.textContent=name;
 button.onclick=()=>{
 if(!streamFace){$('guideText').textContent='Start camera first';return}
 try{chime??=new AudioContext();chime.resume()}catch{}
 $('reset').click();$('followFace').checked=true;trial=-1;queue=null;single=i;
 delete results[i];trackedMood=candidate='';nextPose(neutral?i:0)
 };
 $('singles').append(button)
})

$('quick').onclick=()=>{
 if(!neutral||!streamFace)return;
 $('reset').click();$('followFace').checked=true;beginTests([0,2,3,7])
};
$('keep').onclick=()=>{
 if(!neutral)return;
 try{localStorage.setItem('cherryFitF',JSON.stringify({profile,neutral}));$('fitInfo').textContent='Saved in this browser on this device.'}catch{$('fitInfo').textContent='Browser storage unavailable.'}
};
$('restore').onclick=()=>{
 if(!streamFace){$('fitInfo').textContent='Start camera first.';return}
 try{
 const data=JSON.parse(localStorage.getItem('cherryFitF'));
 if(!data?.neutral?.scores||!data.profile)throw Error();
 $('reset').click();indexPose=-1;clearReport();profile=data.profile;neutral=data.neutral;nextPose(poses.length);
 $('followFace').checked=true;$('fitInfo').textContent='Restored. Use Set neutral if your position changed.'
 }catch{$('fitInfo').textContent='No saved fit here yet.'}
};
$('forget').onclick=()=>{try{localStorage.removeItem('cherryFitF');$('fitInfo').textContent='Saved fit removed. Stop camera to clear active samples.'}catch{}};
$('exportFit').onclick=()=>{
 if(!neutral||!profile.neutral){$('fitInfo').textContent='Capture neutral first.';return}
 downloadFace(new Blob([JSON.stringify({version:1,profile,neutral})],{type:'application/json'}),'Cherry-fit.json')
};
$('importFit').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';
 if(!file)return;
 try{
 if(file.size>100000)throw Error();
 const data=JSON.parse(await file.text());
 const numeric=o=>o&&typeof o==='object'&&Object.values(o).every(v=>Number.isFinite(v)&&Math.abs(v)<10);
 if(data.version!==1||!numeric(data.neutral.scores)||!numeric(data.profile.neutral)||
 ![data.neutral.h,data.neutral.v,data.neutral.tilt].every(Number.isFinite)||
 !Object.keys(data.profile).every(k=>poses.some(a=>a[0]===k)&&numeric(data.profile[k])&&Object.keys(features({})).every(f=>Number.isFinite(data.profile[k][f]))))throw Error();
 if(!streamFace){$('fitInfo').textContent='Start camera, then import again.';return}
 $('reset').click();clearReport();profile=data.profile;neutral=data.neutral;nextPose(poses.length);
 $('followFace').checked=true;$('fitInfo').textContent='Imported. Look at your monitor and choose Set neutral.'
 }catch{$('fitInfo').textContent='Choose Cherry-fit.json exported by Phase 3F.'}
};
