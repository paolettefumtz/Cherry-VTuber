# Cherry · Personal 2D VTuber

**Phase 3F · Camera calibration build**

Cherry is my personal streaming avatar. She is **not public domain**. Access to this repository does not grant permission to use Cherry as an avatar, stream with her, redistribute her artwork or model, or create derivatives. See [Rights and permissions](LICENSE).

<img src="Model/Proof/Bright.png" width="300" alt="Cherry in her neutral pose with cherry-red hair, blue fringe and lavender outfit">

## Start here

- **Streaming PC** — extract [Cherry-Streaming-PC.zip](Cherry-Streaming-PC.zip) and open Camera.html in Chrome or Edge. The package includes the illustrated rig. Tracking loads MediaPipe over the internet when you start the camera.
- **Development** — clone privately or download and extract the repository. Open [Model/Camera.html](Model/Camera.html) locally. GitHub's file viewer only displays source.
- **Manual review** — open [Preview.html](Model/Preview.html) for pose controls and a rehearsal. [Stream.html](Model/Stream.html) is a standalone manual view. For live tracking, use OBS output from the camera page.
- **Setup** — [Calibration and two-PC streaming](Model/START-HERE.md) · [Development history](DEVELOPMENT.md) · [Build and test](BUILD.md).

## Current capabilities

The browser rig uses a 94-layer editable base and three additional hair cutouts. It supports head movement, spring-driven secondary motion, gaze, blinking, winks, jaw motion and eight expression targets. Happy, Excited, Surprised, Sad, Angry, Pouting, Disgusted and Skeptical are poses the performer deliberately demonstrates. Matching estimates movement similarity and does not infer how someone actually feels.

Calibrate while looking at the monitor from your usual seat. Capture each target, verify it in a second pass, and retry the misses. Export the fit privately. Never commit face measurements, camera snapshots or recordings.

The latest automated checks exercise synthetic samples. Real expression accuracy, microphone response, OBS load and the two-PC handoff still require live testing. The native Cubism and Blender documents are archived design work. The active implementation is HTML Canvas and JavaScript.
