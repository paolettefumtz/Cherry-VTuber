from pathlib import Path
import json,base64,zipfile,xml.etree.ElementTree as ET
p=Path(__file__).resolve().parent
o=p.parent
with zipfile.ZipFile(o/'Cherry.ora') as z:
    root=ET.fromstring(z.read('stack.xml'))
    a=[[int(e.get('name')[:3]),e.get('name')[4:],int(e.get('x')),int(e.get('y')),base64.b64encode(z.read(e.get('src'))).decode()] for e in reversed(root.findall('stack/layer'))]
assert len(set(i[0] for i in a))==len(a)==94
idx=next(i for i,v in enumerate(a) if v[0]==43)
a[idx:idx]=[[95+i,'Lock'+str(i),x,y,base64.b64encode((p/('Lock'+str(i)+'.png')).read_bytes()).decode()] for i,(x,y) in enumerate([(238,535),(622,535),(626,256)])]
h=(p/'rig.html').read_text(encoding='utf8').replace('MOTIONHERE',(p/'motion.js').read_text(encoding='utf8')).replace('DATAHERE',json.dumps(a))
(o/'Preview.html').write_text(h,encoding='utf8')
# Procedural eyelids replace the four static closed-eye variants during playback.
lite=[v for v in a if v[0] not in (44,45,57,58)]
h=h.replace(json.dumps(a),json.dumps(lite)).replace('let w=Math.round(cv.clientWidth*devicePixelRatio),ht=Math.round(cv.clientHeight*devicePixelRatio)', 'let density=Math.min(devicePixelRatio,1080/Math.max(1,cv.clientHeight),1920/Math.max(1,cv.clientWidth)),w=Math.round(cv.clientWidth*density),ht=Math.round(cv.clientHeight*density)')
(o/'Stream.html').write_text(h.replace('<body>','<body class="stage">'),encoding='utf8')


camera=(p/'camera.js').read_text(encoding='utf8')+'\n'+(p/'guide.js').read_text(encoding='utf8')+'\n'+(p/'verify.js').read_text(encoding='utf8')+(p/'match.js').read_text(encoding='utf8')
ui='''<h3>Phase 3F - Match Cherry</h3><video id=faceVideo muted playsinline style="width:100%;transform:scaleX(-1);max-height:170px"></video><section><button id=faceStart>Start camera</button><button id=centerFace disabled>Set neutral</button><button id=obsOpen>OBS output</button></section><label><input type=checkbox id=photoOpt> Keep one local snapshot per pose during calibration</label><small>Optional. Uncheck to clear snapshots. Downloads remain on disk.</small><section><button id=misses disabled>Retry missed poses</button></section><p>Choose a face. Match Cherry on your monitor, then click Capture. Neutral comes first.</p><section id=singles></section><section><button id=guideStart>Match all poses</button><button id=retryPose disabled>Retry</button><button id=skipPose disabled>Skip</button></section><div style="padding:12px;background:#eee4ff;border-radius:12px"><b id=guideText style="white-space:pre-line;font-size:17px">Start camera, then choose Match all poses</b><p id=timerPose></p></div><label><input type=checkbox id=followFace checked> Follow expressions in Bright</label><b id=summaryFace>Awaiting calibration</b><section><button disabled id=quick>Quick check</button><button disabled id=verifyFace>Verify expressions</button><button disabled id=saveFace>Save results</button><button disabled id=sheetFace>Save photo sheet</button></section><p>Quick check tests neutral, both winks and surprise. Save results after the test.</p><section><button id=exportFit>Export fit</button><label>Import fit<input type=file accept=".json" id=importFit></label><button id=keep disabled>Save fit locally</button><button id=restore>Restore fit</button><button id=forget>Forget fit</button></section><p id=fitInfo>Optional local storage of numerical face measurements only.</p><pre style="font:13px system-ui;white-space:pre-wrap" id=scoresFace></pre><p id=faceStatus>Camera off</p><small>Downloads MediaPipe on start. Video stays local.</small>'''
coach='''<div id=coach hidden style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:min(94%,480px);text-align:center;background:#fffefafb;border-radius:16px;padding:12px;box-shadow:0 3px 15px #33145522"><strong id=coachTitle></strong><div id=coachLine style="margin:5px"></div><b id=coachTimer></b> <button id=take class=active>Capture my pose</button> <button id=exitCoach>End guide</button></div>'''
(o/'Camera.html').write_text(h.replace('</main>',coach+'</main>').replace('<h3>Performance',ui+'<h3>Performance').replace('function scene(time){',camera+'\nfunction scene(time){').replace('articulation=Motion.frame(time,p);','faceFrame(time,p);showTarget(p);displayEye=p.eye;displayMood=p.mood;displayMouth=p.mouth;articulation=Motion.frame(time,p);'),encoding='utf8')

