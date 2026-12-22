/* Cherry's eyelid and oral articulation channels. Coordinates in the 1024 x 1536 art space.
   R means the character's right. All externally supplied values are optional. */
const Motion = (() => {
  const mix=(a,b,u)=>a+(b-a)*u, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
  const ramp=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
  const param=(v,d,min=0)=>Number.isFinite(v)?clamp(v,min):d
  let state, last, next, talk, blinkStart
  function reset(){state=null;last=next=talk=blinkStart=undefined}
  reset()

  // Mouth study, a timed M / ah / ee / oh / oo / M phrase. No audio or microphone.
  const keys=[
    [0,0,.35,0],[112,0,.32,0],[220,.83,.75,0],[332,.45,.6,.1],
    [393,0,.4,0],[475,.34,1,0],[596,.41,.98,0],[674,.17,.25,.21],
    [755,.65,.05,.97],[924,.38,.04,1],[1000,.06,.1,.2],[1075,0,.45,0],
    [1162,.98,.84,0],[1265,.77,.74,.08],[1340,.24,.88,0],[1420,.34,.65,0],
    [1565,.68,.14,.83],[1682,.22,.08,1],[1785,0,.28,0],[2160,0,.35,0]]
  function phrase(t){
    t%=keys[keys.length-1][0]
    const i=keys.findIndex(k=>k[0]>t),a=keys[i-1],b=keys[i],u=ramp(a[0],b[0],t)
    return [mix(a[1],b[1],u),mix(a[2],b[2],u),mix(a[3],b[3],u)]
  }
  function frame(now,p={}){
    const dt=last==null?0:clamp(now-last,0,75)
    last=now
    const mode=p.eye||'Open',m=p.mouth||'Smile',mood=p.mood||'Bright'
    const wink=mode==='Wink',joy=mode==='Joy',closed=joy||mode==='Blink'
    let jaw=m==='Smile'||m==='O'?1:0,round=m==='O'?1:0
    let form=mood==='Sad'?-1:mood==='Angry'?-.45:m==='O'?0:1
    if(p.speech){
      if(talk==null)talk=now
      ;[jaw,form,round]=phrase(now-talk)
      if(mood==='Sad'||mood==='Angry')form=-.65
    }else talk=undefined
    const target={r:param(p.openR,closed||wink?0:1),l:param(p.openL,closed?0:1),
      joy:joy?1:0,jaw:param(p.jaw,jaw),round:param(p.round,round),form:param(p.form,form,-1)}
    if(!state)state={...target}
    for(const k of Object.keys(target)){
      const tau=k==='r'||k==='l'?24:k==='joy'?29:p.speech?18:36
      state[k]=mix(state[k],target[k],1-Math.exp(-dt/tau))
      if(Math.abs(target[k]-state[k])<.003)state[k]=target[k]
    }
    if(!p.autoBlink||mode!=='Open'){next=blinkStart=undefined}
    else{
      if(next==null)next=now+1750
      if(now>=next){blinkStart=now;next=now+3050+670*Math.sin(now*.0019)}
    }
    let a=blinkStart==null?1:now-blinkStart
    const aperture=blinkStart==null?1:1-ramp(0,83,a)+ramp(108,242,a)
    state.right=state.r*aperture
    state.left=state.l*aperture
    return {...state}
  }
  function fade(c,v){if(v<=0)return false;c.globalAlpha=clamp(v);return true}
  function pigment(c,x0,x1,stops){
    const g=c.createLinearGradient(x0,0,x1,0)
    if(!g||!g.addColorStop)return stops[0][1]
    for(const [t,color] of stops)g.addColorStop(t,color)
    return g
  }
  // Work in one local coordinate frame. A vertex carries open X/Y followed
  // by closed X/Y. A happy blink raises the middle of the same closed spline.
  function eyelid(c,n,r){
    const o=r?state.right:state.left
    if(n.startsWith('Blink')||n.startsWith('Joy'))return false
    if(o===1)return true
    if(n.startsWith('Waterline'))return fade(c,ramp(.46,.93,o))
    if(n.startsWith('Crease')){
      c.translate(0,46*(1-o))
      return fade(c,ramp(.12,.93,o))
    }
    const upper=n.startsWith('Lash'), lower=n.startsWith('LowerLash')
    if(!upper&&o<=0)return false
    const x=(a,b)=>mix(b,a,o)
    const y=(a,b,u)=>mix(b-state.joy*(b>=540?78:clamp((u-302)/85)*clamp((469-u)/85)*48),a,o)
    const mirror=()=>{if(!r){c.translate(1024,0);c.scale(-1,1)}}
    const M=(a,b,u,v)=>c.moveTo(x(a,u),y(b,v,u))
    const L=(a,b,u,v)=>c.lineTo(x(a,u),y(b,v,u))
    const C=(a,b,u,v,d,e,w,z,h,i,k,l)=>c.bezierCurveTo(
      x(a,u),y(b,v,u),x(d,w),y(e,z,w),x(h,k),y(i,l,k))
    const fill=color=>{c.closePath();c.fillStyle=color;c.fill()}
    const start=()=>M(472,490,467,496)
    // From tear duct to outer corner. Shared by the actual mask and lash.
    const top=()=>C(444,391,427,544,278,398,351,542,303,519,308,506)
    const bottom=()=>C(320,604,351,542,483,593,427,544,472,490,467,496)
    mirror()
    if(!upper&&!lower){
      c.beginPath();start();top();bottom();c.closePath();c.clip();mirror()
      return true
    }
    // The original raster only takes over in the last few pixels of travel.
    // All other frames, including fully closed, use the same control net.
    const exact=ramp(.952,1,o)
    if(lower){
      c.save();c.globalAlpha=(1-exact)*ramp(.015,.28,o)
      c.beginPath();M(303,519,308,506);bottom()
      c.strokeStyle=pigment(c,300,471,[[0,'#2b012d'],[.32,'#7833c9'],[.55,'#8b3cd755'],[1,'#942a8700']])
      c.lineWidth=3.2;c.stroke();c.restore()
      mirror()
      return fade(c,exact)
    }
    c.save()
    c.globalAlpha=1-exact*exact
    c.beginPath();start();top()
    C(288,513,297,504,280,493,289,500,276,473,283,495)
    C(260,467,272,491,237,451,264,484,226,436,257,471)
    C(248,440,273,480,264,434,288,484,278,421,303,484)
    C(272,417,296,482,261,406,289,477,255,394,284,469)
    C(280,401,298,479,304,399,311,484,331,393,330,489)
    C(327,386,326,485,322,376,323,482,319,367,320,476)
    C(335,380,331,488,354,390,344,493,376,393,359,497)
    L(378,371,353,489)
    C(385,392,369,503,403,401,385,504,423,413,403,505)
    C(449,431,425,507,464,461,450,501,472,490,467,496)
    fill(pigment(c,243,470,[[0,'#120120'],[.38,'#230224'],[.73,'#2b0528'],[1,'#410c30']]))
    const facet=(a,b,u,v,stops)=>fill(pigment(c,x(a,u),x(b,v),stops))
    // Independent ribbons make the luminous edge taper at both ends.
    c.beginPath();M(226,436,257,471)
    C(246,441,273,480,266,434,287,485,278,421,303,484)
    L(292,428,316,491)
    C(273,444,296,493,244,452,270,486,226,436,257,471)
    facet(226,292,257,316,[[0,'#8147ff'],[.18,'#f5eaff'],[.36,'#ffbada'],[.56,'#b652ff'],[.8,'#7a26d9'],[1,'#ee85ff']])
    c.beginPath();M(255,394,284,469)
    C(283,402,299,480,307,399,314,485,331,393,330,489)
    L(336,405,338,496)
    C(308,407,321,490,299,432,302,494,255,394,284,469)
    facet(255,337,284,338,[[0,'#8897ff'],[.22,'#7852ff'],[.46,'#d281ff'],[.61,'#ffe5fd'],[.75,'#ee80ff'],[1,'#ab1bb1']])
    c.beginPath();M(319,367,320,476)
    C(335,380,331,488,354,390,344,493,376,393,359,497)
    L(379,401,366,504)
    C(355,400,346,502,331,391,332,495,319,367,320,476)
    facet(319,379,320,366,[[0,'#9abfff'],[.25,'#6746f6'],[.48,'#b586ff'],[.7,'#fff5ff'],[1,'#ecaeff']])
    c.beginPath();M(378,371,353,489)
    C(385,392,369,503,403,401,385,504,423,413,403,505)
    C(404,406,379,511,385,405,362,504,378,371,353,489)
    facet(378,423,353,403,[[0,'#7768ff'],[.32,'#b599ff'],[.57,'#fffaff'],[1,'#fc6896']])
    // Fine pearlescent accents sit inside the colored facets.
    c.beginPath();M(231,439,263,475)
    C(240,442,270,480,255,438,280,484,266,434,290,484)
    C(257,440,282,486,242,445,270,483,231,439,263,475)
    fill('#fff7fc')
    c.beginPath();M(325,374,325,483)
    C(333,382,331,489,350,390,343,494,360,392,350,496)
    C(345,392,339,495,333,385,329,492,325,374,325,483)
    fill('#fff6ff')
    c.restore();mirror()
    return fade(c,exact)
  }
  function lips(c,n){
    const a=state.jaw,q=state.round,f=state.form
    const open=ramp(.025,.19,a),round=ramp(.32,.95,q)
    const width=mix(.81,1,(f+1)/2)*(1-.36*q)
    const line=607-23*a, cx=512
    if(n.startsWith('Rest')){
      if(open===1)return false
      c.translate(cx,609)
      c.scale(f<0?.87:1,f<0?Math.min(-.24,f*1.43):Math.max(.24,f))
      c.translate(-cx,-607)
      return fade(c,1-open)
    }
    if(!open)return false
    if(n.startsWith('Round')){
      if(!round)return false
      c.translate(cx,611+4*a)
      c.scale(1.25-.25*q,a)
      c.translate(-cx,-615)
      return fade(c,round*open)
    }
    if(round>=1)return false
    c.translate(cx,line)
    c.scale(width,a)
    c.translate(-cx,-584)
    if(n.startsWith('Fang')||n.startsWith('Tongue')){
      if(a<.997||q>.002){
        c.beginPath();c.moveTo(471,584)
        c.bezierCurveTo(495,591,528,591,552,584)
        c.bezierCurveTo(566,672,459,672,471,584)
        c.closePath();c.clip()
      }
      if(n.startsWith('Fang')){
        c.translate(0,586);c.scale(1,1/Math.max(.31,a));c.translate(0,-586)
      }else c.translate(0,6*(1-a))
    }
    return fade(c,open*(1-round))
  }
  function layer(c,n){
    if(!state)frame(0)
    if(/^(Iris|Pupil|Sclera|Star|Glint|Lash|LowerLash|Crease|Joy|Blink|Waterline)/.test(n))
      return eyelid(c,n,n.endsWith('_R'))
    if(/^(Tongue|Mouth|Fang|Lip|Rest|Round)/.test(n))return lips(c,n)
    return true
  }
  return {frame,layer,reset}
})()


