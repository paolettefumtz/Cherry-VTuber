# Cherry 3F • Two-PC streaming

## Fit on this PC
Open Camera.html in desktop Chrome or Edge with internet access. Start camera loads MediaPipe and requests camera permission. Keep the camera above the screen, sit at your usual distance and look at Cherry. Choose Match all poses. Match her demonstration, click Capture my pose, hold until the cue and relax. Skip any pose that is uncomfortable. The 13 steps include neutral, blink, two winks, jaw and eight expressive poses.

Use Verify expressions to repeat them without the demonstration driving the result. Save results after the last pose. Review each score and use the individual pose buttons to retrain confusing pairs. A pass means at least 70% of sampled frames matched during that short prompt. Also check spontaneous talking and reading chat. Test without mic input first. The numerical fit is private. Export fit creates Cherry-fit.json separately. Save fit locally is tied to this browser and path.

## Streaming PC
Extract this folder. Install Chrome or use Edge and install OBS Studio from https://obsproject.com/download . No Python, Live2D, VTube Studio or editor needed. Move your webcam to the streaming PC. Copy Cherry-fit.json privately if you want to reuse the fit. Start camera, Import fit, sit normally, select Set neutral and verify again. If angle or lighting changed, recalibrate. Keep Bright and Follow expressions enabled. Do not capture the calibration window.

## OBS scene
1. For a capture card, connect gaming GPU HDMI out to the card HDMI in. Connect the card to the streaming PC using its specified interface. Keep your gaming display connected and send the game to the card via duplicated display or a supported passthrough configuration. Check refresh rate and audio routing. A LAN video feed is another option if no card is available.
2. In OBS on the streaming PC add the card as Video Capture Device and fit it to the scene. Add game audio only once. Add your microphone as Audio Input Capture if it is not already in the mixer.
3. In Camera.html click OBS output. Allow the popup. Keep both windows open and unminimized. Add a Window Capture above the game, targeting Cherry OBS Output. Use client area capture and crop any title bar. Add a green Chroma Key effect filter. Adjust similarity just enough to remove green while keeping lashes and highlights. Resize and position Cherry. Output targets 30 fps.
4. Make a private 60-second recording before streaming. Talk, turn, wink, read chat and try all expressions. Check lip timing, dropped frames, audio doubling and that no webcam preview or controls are visible. Compare OBS Stats with and without Cherry. Do not go live until the recording looks right.

The gaming PC only needs to send game video and audio once the streaming PC is ready. The package has the runtime and artwork embedded. Tracking dependencies download on camera start. No saved face data is bundled.
