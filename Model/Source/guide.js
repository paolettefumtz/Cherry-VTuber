const poses=[
 ['neutral','Look at Cherry on your monitor. Relax your face with eyes open and lips together.'],
 ['blink','Close both eyes gently until the chime'],
 ['left','Close only your LEFT eye'],
 ['right','Close only your RIGHT eye'],
 ['jaw','Open your mouth as if saying ah'],
 ['smile','Give a small, relaxed smile. Keep both eyes open.'],
 ['joy','Grin wider than your everyday smile. Lift your cheeks and let your eyes crinkle.'],
 ['surprise','Raise both eyebrows, open your eyes wide and make an O with your mouth.'],
 ['sad','Raise the inner ends of your eyebrows. Close your lips and let the corners droop.'],
 ['angry','Pull your eyebrows down toward your nose. Keep your lips together.'],
 ['pout','Push your lips forward in a pout. Keep your jaw relaxed.'],
 ['disgust','Wrinkle your nose and lift your upper lip.'],
 ['skeptic','Raise one eyebrow and narrow the opposite eye slightly.']
];
let closedAt=0;let profile={},indexPose=-1,frames=[],startPose=0,chime,trackedMood='',candidate='',since=0;
function cue(){
 if(!chime)return;
 const osc=chime.createOscillator(),gain=chime.createGain();
 osc.connect(gain);gain.connect(chime.destination);osc.frequency.value=740;
 gain.gain.value=.07;gain.gain.exponentialRampToValueAtTime(.001,chime.currentTime+.22);
 osc.start();osc.stop(chime.currentTime+.23)
}
function nextPose(i){
 armed=false;$('timerPose').textContent='';frames=[];startPose=0;indexPose=i<poses.length?i:-1;report();
 $('guideText').textContent=indexPose<0?'Captured. Choose Quick check to test the four previous misses, then Save results.':instruction(i,'Hold');
 $('skipPose').disabled=i<=0||indexPose<0;
 $('retryPose').disabled=indexPose<0
}
$('guideStart').onclick=()=>{
 if(!streamFace){$('guideText').textContent='Start camera first';return}
 try{chime??=new AudioContext();chime.resume()}catch{}
 $('reset').click();profile={};neutral=null;clearReport();trackedMood='';$('followFace').checked=true;nextPose(0)
};
$('skipPose').onclick=()=>{if(single>=0){single=-1;nextPose(poses.length)}else if(indexPose>0)nextPose(indexPose+1)};
$('retryPose').onclick=()=>{if(indexPose>=0)nextPose(indexPose)};
function pair(s,k){return ((s[k+'Left']||0)+(s[k+'Right']||0))/2}
function features(s){
 return {asym:Math.abs((s.browOuterUpLeft||0)-(s.browOuterUpRight||0)),upper:pair(s,'mouthUpperUp'),inner:s.browInnerUp||0,press:pair(s,'mouthPress'),frown:pair(s,'mouthFrown'),pucker:s.mouthPucker||0,wide:pair(s,'eyeWide'),stretch:pair(s,'mouthStretch'),nose:pair(s,'noseSneer'),left:s.eyeBlinkLeft||0,right:s.eyeBlinkRight||0,jaw:s.jawOpen||0,smile:pair(s,'mouthSmile'),joy:pair(s,'cheekSquint')+.4*pair(s,'eyeSquint')+.35*pair(s,'mouthSmile'),surprise:pair(s,'browOuterUp')+.6*pair(s,'eyeWide'),sad:pair(s,'mouthFrown')+.5*(s.browInnerUp||0),angry:pair(s,'browDown')}
}
function collect(t){
 if(indexPose<0||!armed)return;
 if(!startPose)startPose=t;
 let elapsed=t-startPose;
 $('timerPose').textContent=elapsed<2300?'Get ready • '+Math.ceil((2300-elapsed)/1000):'Hold still…';
 if(elapsed<2300)return;
 frames.push(sample);
 if(elapsed<3250||frames.length<6)return;
 const median=fn=>frames.map(fn).sort((a,b)=>a-b)[Math.floor(frames.length/2)];
 const avg={h:median(f=>f.h),v:median(f=>f.v),tilt:median(f=>f.tilt),scores:{}};
 for(const k in sample.scores)avg.scores[k]=median(f=>f.scores[k]);
 let key=poses[indexPose][0],f=features(avg.scores),n=features(neutral?.scores||{});
 let L=f.left-n.left,R=f.right-n.right;
 let valid=key==='neutral'?Math.max(f.left,f.right)<.5&&f.jaw<.35:key==='blink'?Math.min(L,R)>.16:key==='left'?L-R>.12:key==='right'?R-L>.12:(key==='jaw'?f.jaw-n.jaw>.065:distance(f,n)>.10);
 cue();$('timerPose').textContent='';
 if(!valid){nextPose(indexPose);$('guideText').textContent=instruction(indexPose,'Try again');return}
 if(!indexPose)neutral=avg;
 profile[key]=f;remember(indexPose);
 if(single>=0){
 if(indexPose===0&&single!==0){nextPose(single);return}
 const id=single;single=-1;indexPose=-1;$('retryPose').disabled=$('skipPose').disabled=true;beginTests([id]);return
 }
 nextPose(indexPose+1)
}
function follow(t,p){
 const f=features(sample.scores),n=features(neutral.scores);
 function level(k,fallback,min=.08){
 let peak=profile[k]?.[k]??(['left','right'].includes(k)?profile.blink?.[k]:undefined)??(n[k]+fallback);
 return Math.min(1,Math.max(0,((f[k]-n[k])/Math.max(min,peak-n[k])-.06)/.88))
 }
 if(eye==='Open'&&!$('manual').checked){
 let L=level('left',.63,.19),R=level('right',.63,.19);
 // Compare against the measured asymmetry of each wink, including cheek squint.
 for(const k of ['left','right']){
 const w=profile[k],other=k==='left'?'right':'left';
 if(!w)continue;
 const diff=(f[k]-n[k])-(f[other]-n[other]);
 const ref=(w[k]-n[k])-(w[other]-n[other]);
 const strength=Math.max(0,Math.min(1,(diff/Math.max(.16,ref)-.25)/.48));
 if(k==='left'&&L>.42&&R<.85){L+=strength*(1-L);R*=1-strength}
 if(k==='right'&&R>.42&&L<.85){R+=strength*(1-R);L*=1-strength}
 }
 p.openR=1-L;p.openL=1-R
 }
 if(mouth!=='Smirk'||mood!=='Bright'||!$('followFace').checked||indexPose>=0)return;
 const smile=level('smile',.65),jaw=level('jaw',.55,.15);
 let best=matchPose(f,n);
 if(best==='Bright'&&p.openR<.2&&p.openL<.2){
 if(!closedAt)closedAt=t;
 if(t-closedAt>320)best='Calm'
 }else closedAt=0;
 if(best!==candidate){candidate=best;since=t}
 if(t-since>=(best==='Angry'?200:110))trackedMood=best;
 p.mood=trackedMood||'Bright';
 const matched=p.mood;
 const originalJaw=p.jaw;
 if(matched==='Bright'){if(!meter&&!$('jawControl').checked)p.jaw=jaw}
 else{
 const l=p.openR,r=p.openL;
 present(({Happy:5,Excited:6,Surprised:7,Sad:8,Angry:9,Calm:1,Pouting:10,Disgusted:11,Skeptical:12})[matched],p);
 if(matched!=='Calm'){
 const squint=matched==='Excited'?.7:matched==='Disgusted'?.78:1;
 p.openR=l*squint;p.openL=r*squint;
 if(matched==='Skeptical')p.openL*=.64;
 }
 if(meter||$('jawControl').checked)p.jaw=originalJaw;
 else if(matched==='Pouting')p.jaw=.24+.65*jaw;
 else if(matched==='Disgusted')p.jaw=.14+.72*jaw;
 else if(matched==='Surprised')p.jaw=Math.max(.35,jaw);
 else if(matched==='Happy'||matched==='Excited')p.jaw=Math.min(1,jaw+smile*.26);
 else p.jaw=jaw;
 }
 $('timerPose').textContent='Cherry • '+p.mood;verify(t,p)
}

