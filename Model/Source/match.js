let armed=false;
function present(i,p){
 const m=['Bright','Calm','Bright','Bright','Bright','Happy','Excited','Surprised','Sad','Angry','Pouting','Disgusted','Skeptical'][i];
 Object.assign(p,{mood:m,eye:i===6?'Joy':i===1?'Blink':'Open',mouth:i===0||i===2||i===3?'Smirk':i===4||i===5||i===6?'Smile':i===7?'O':'Rest',autoBlink:false,speech:false,openR:[1,2,6].includes(i)?0:1,openL:[1,3,6].includes(i)?0:1,jaw:i>=4&&i<=7?1:0,round:i===7?1:0,form:i===8?-1:i===9?-.45:1});
 if(i===10)Object.assign(p,{mouth:'O',round:1,jaw:.24,form:-.5});
 if(i===11)Object.assign(p,{jaw:.19,form:-1,openR:.78,openL:.78});
 if(i===12)Object.assign(p,{openL:.64,form:-.25});
}
function showTarget(p){
 if(indexPose>=0){
  present(indexPose,p);x=y=turnX=turnY=roll=0;
 }
 const active=indexPose>=0||trial>=0;
 $('coach').hidden=!active;
 if(active){
 $('coachTitle').textContent=(indexPose>=0?'MATCH CHERRY  •  ':'LIVE TEST  •  ')+labels[indexPose>=0?indexPose:trial];
 $('coachLine').textContent=poses[indexPose>=0?indexPose:trial][1];
 $('coachTimer').textContent=$('timerPose').textContent;
 $('take').hidden=indexPose<0||armed;
 }
}
$('take').onclick=()=>{
 if(indexPose<0)return;
 armed=true;frames=[];startPose=0;$('timerPose').textContent='Get ready';
};
$('exitCoach').onclick=()=>{indexPose=trial=single=-1;queue=null;armed=false;frames=[];report();$('guideText').textContent='Live tracking';$('timerPose').textContent=''};
const namesFit=['neutral','smile','joy','surprise','sad','angry','pout','disgust','skeptic'];
const fitChannels={smile:1,joy:.64,surprise:.8,sad:.72,angry:1,jaw:.34,inner:.7,frown:.9,press:.55,asym:1,upper:.55,pucker:.85,wide:.65,stretch:.42,nose:.42};
function distance(a,b){
 let sum=0;for(const [k,w] of Object.entries(fitChannels))sum+=w*((a[k]||0)-(b[k]||0))**2;
 return Math.sqrt(sum)
}
function matchPose(f,n){
 const base=profile.neutral||n;
 const v={};for(const k in fitChannels)v[k]=(f[k]||0)-(n[k]||0)+(base[k]||0);
 const magnitude=distance(v,base);
 if(magnitude<.095)return 'Bright';
 let best='Bright',cost=1;
 for(const key of namesFit.slice(1)){
 const ref=profile[key];if(!ref)continue;
 const length=distance(ref,base);
 const d=distance(v,ref);
 const similarity=(magnitude*magnitude+length*length-d*d)/(2*magnitude*Math.max(.001,length));
 const score=d/Math.max(.1,length)+.4*(1-similarity);
 if(similarity>.68&&magnitude>length*.43&&score<cost&&score<.78){
 cost=score;best=({smile:'Happy',joy:'Excited',surprise:'Surprised',angry:'Angry',pout:'Pouting',disgust:'Disgusted',skeptic:'Skeptical',sad:'Sad'})[key]
 }
 }
 return best
}
