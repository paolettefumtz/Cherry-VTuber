# Build and validation

Use a disposable checkout or back up local edits first. Python 3 uses the standard library. Node runs the checks without npm packages.

```powershell
Set-Location Model/Source
python Rebuild.py
node check.cjs
node eyelid-test.js
```

Rebuild.py overwrites Preview.html, Stream.html and Camera.html. Edit Cherry.ora in Krita, preserving 94 numbered flat layers, order and canvas coordinates. Cherry-04.psd is an alternate editable baseline. The rebuild reads the ORA directly. Lock0.png through Lock2.png are separate registration-sensitive overlays. The runtime has 97 entries in the manual preview and 93 in the lighter camera build.

- rig.html controls transforms, drawing order, springs and user input.
- motion.js interpolates blinks, eyelid shading and mouth articulation.
- camera.js handles MediaPipe, head position, gaze and the OBS window.
- guide.js samples calibration poses and drives live features.
- match.js defines pose targets and weighted matching.
- verify.js handles trial scoring, retries, private exports and fit import.

The packaged build passed 13 synthetic poses at 88% intensity and 804 eyelid samples. Model/Checks.txt and the proof images are historical offline checks. They are not live acceptance results. After changes, repeat the checks, then copy the rebuilt Camera.html and START-HERE.md into a Cherry folder and zip that folder. Do not include profile files.

The tracker requests MediaPipe Tasks Vision 0.10.14 from jsDelivr and the Face Landmarker model from Google Storage. They are external dependencies. See [MediaPipe](https://github.com/google-ai-edge/mediapipe) and [OBS Studio](https://obsproject.com/). Review external dependencies before changing versions.
