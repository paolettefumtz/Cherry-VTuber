const video=$('faceVideo'),statusFace=$('faceStatus');
let tracker,streamFace,neutral,sample,lastSeen=-Infinity,lastVideo=-1;
function stopFace(){
 indexPose=-1;frames=[];profile={};trackedMood='';$('timerPose').textContent='';$('guideText').textContent='Start camera to calibrate';
 streamFace?.getTracks().forEach(t=>t.stop());streamFace=null;video.srcObject=null;
 tracker?.close();tracker=null;neutral=sample=null;clearReport();lastVideo=-1;
 $('faceStart').textContent='Start camera';statusFace.textContent='Camera off';$('centerFace').disabled=true;x=y=0
}
addEventListener('pagehide',stopFace);
$('faceStart').onclick=async()=>{
 if(streamFace)return stopFace();
 $('faceStart').disabled=true;
 try{
 statusFace.textContent='Loading face tracker…';
 const baseURL='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
 const {FaceLandmarker,FilesetResolver}=await import(baseURL+'/vision_bundle.mjs');
 tracker=await FaceLandmarker.createFromOptions(await FilesetResolver.forVisionTasks(baseURL+'/wasm'),{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});
 streamFace=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:640,height:480,frameRate:24}});
 video.srcObject=streamFace;await video.play();$('reset').click();
 $('faceStart').textContent='Stop camera';statusFace.textContent='Look straight ahead';
 }catch(e){stopFace();statusFace.textContent='Camera setup failed • '+e.message}
 finally{$('faceStart').disabled=false}
};
$('centerFace').onclick=()=>{if(sample&&performance.now()-lastSeen<400){neutral=sample;statusFace.textContent='Tracking • turn slowly and blink'}};
function faceFrame(t,p){
 if(!streamFace)return;
 if(video.readyState>=2&&video.currentTime!==lastVideo){
 lastVideo=video.currentTime;
 let result;
 try{result=tracker.detectForVideo(video,t)}catch(e){stopFace();statusFace.textContent=e.message;return}
 const a=result.faceLandmarks[0];
 if(a){
 const scores=Object.fromEntries(result.faceBlendshapes[0].categories.map(v=>[v.categoryName,v.score]));
 const l=a[33],r=a[263],w=Math.max(.04,r.x-l.x);
 sample={h:((r.x+l.x)/2-a[1].x)/w,v:(a[1].y-(r.y+l.y)/2)/w,tilt:Math.atan2((l.y-r.y)*video.videoHeight/video.videoWidth,w),scores};
 lastSeen=t;collect(t);$('centerFace').disabled=false;
 statusFace.textContent=neutral?'Tracking • turn slowly and blink':'Face found • relax and click Set neutral';
 }}
 if(t-lastSeen>400){frames=[];startPose=0;trackedMood='';statusFace.textContent='Move your face into view';$('centerFace').disabled=true;x=y=turnX=turnY=roll=0;return}
 if(!neutral||demoStart!=null)return;
 const clip=v=>Math.max(-1,Math.min(1,v)),delta=k=>sample.scores[k]-neutral.scores[k];
 turnX=clip(5*(sample.h-neutral.h));turnY=clip(5*(sample.v-neutral.v));roll=.2*clip(3*(sample.tilt-neutral.tilt));
 x=clip(turnX*.42+2*(delta('eyeLookOutRight')-delta('eyeLookInRight')));
 y=clip(turnY*.42+2*(delta('eyeLookDownRight')-delta('eyeLookUpRight')));
 if(eye==='Open'&&!$('manual').checked){
 p.autoBlink=false;p.openR=1-Math.max(0,clip(1.65*delta('eyeBlinkLeft')));p.openL=1-Math.max(0,clip(1.65*delta('eyeBlinkRight')))}
 if(!meter&&!$('jawControl').checked&&mouth==='Smirk')p.jaw=Math.max(0,clip(2*delta('jawOpen')-.04))
 follow(t,p)
}

let outputWindow,outputFeed,outputTimer;
function releaseOutput(){
 clearInterval(outputTimer);outputFeed?.getTracks().forEach(t=>t.stop());outputFeed=null
}
$('obsOpen').onclick=()=>{
 if(outputWindow&&!outputWindow.closed){outputWindow.focus();return}
 outputWindow=window.open('','_blank','popup,width=640,height=900');
 if(!outputWindow){statusFace.textContent='Allow pop-ups and click OBS output again';return}
 const doc=outputWindow.document;
 doc.title='Cherry • OBS Output';
 doc.body.style.cssText='margin:0;background:#00ff00;overflow:hidden';
 const screenVideo=doc.createElement('video');
 screenVideo.style.cssText='display:block;width:100vw;height:100vh;object-fit:contain';
 screenVideo.muted=true;screenVideo.autoplay=true;screenVideo.playsInline=true;
 doc.body.appendChild(screenVideo);releaseOutput();
 const matte=document.createElement('canvas'),paint=matte.getContext('2d',{alpha:false});
 function composite(){
 if(matte.width!==cv.width||matte.height!==cv.height){matte.width=cv.width;matte.height=cv.height}
 paint.fillStyle='#00ff00';paint.fillRect(0,0,cv.width,cv.height);paint.drawImage(cv,0,0)
 }
 composite();outputTimer=setInterval(composite,1000/30);
 outputFeed=matte.captureStream(30);screenVideo.srcObject=outputFeed;
 outputWindow.addEventListener('pagehide',releaseOutput,{once:true});
};
addEventListener('pagehide',()=>{releaseOutput();if(outputWindow&&!outputWindow.closed)outputWindow.close()});


