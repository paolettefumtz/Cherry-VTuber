# Claude master prompt | Cherry vampire • Live2D • Revision 06

## 01 / Start here

Build an original, full-body, hand-illustrated **2D Live2D Cubism streaming avatar**. The priority is a very springy, reactive chibi performance in a waist-up crop. Work directly from Vampire-05.png and Layer-map-06.csv. This revision supersedes all earlier production directions. Leave the old 3D project alone. No Blender, VRM, 3D meshes, camera orbit, flat whole-image puppet or simulated 3D scene.

You have a flattened design image and a 168-row art plan. Every row starts as Planned. You still need to draw, cut, complete, align and rig the pieces. Inventory your actual tools first. If you can edit artwork but cannot operate Cubism, complete the artwork you can and document the remaining steps. Never rename an image to a project extension, represent a layer list as a PSD or call a rig complete without testing it. Preserve the reference unchanged and version the working files.

**First usable milestone** — reconstruct one eye, its brow, adjacent fringe and glasses on separate transparent layers. Show a recomposite over the original, a glasses-off view, a half blink, full closure, reopening and one sideways glance. Resolve gaps and the quality of the gaze here before carrying the technique across the face. Continue with the rest of the base rig. Keep optional effects and alternative expressions separate from the core performance.

## 01A / Webcam performance is a core requirement

The final model should feel like wearing this character. When I look down to read chat, her eyes should follow even if my head is still. When I raise my head while watching the same spot, her gaze should stay on that spot. When I speak quietly, she should shape the words. When I stop speaking, her mouth should close. When I frown, her expression should change even if I never press a button.

Build the deformers and continuous controls now. Camera calibration can happen later. Target a webcam-driven Live2D streaming app such as VTube Studio. First confirm which signals the actual tracker exposes. Separate what the rig can do from what that camera can drive. Document supported, approximated and manual channels. Do not claim the camera can name emotions or distinguish every phoneme. Preserve controllable expressive poses even if the current tracker only supplies eyes open, face angle, mouth opening and smile.

### Read the five images together

| File | What it controls | What to ignore |
|---|---|---|
| [Vampire-05.png](Vampire-05.png) | Identity, proportions, colors, outfit, size of features and accessory placement | Open mouth at silence |
| [01-Expressions.png](01-Expressions.png) | Nine acting targets. Read across each row. | Minor hair, jewelry and highlight drift |
| [02-Head.png](02-Head.png) | Three rows of pitch crossed with three columns of yaw | Extreme neck length and compressed chin at the limits |
| [03-Gaze.png](03-Gaze.png) | Independent eye travel, half blink and unilateral closure | Extra exposed white and smaller irises are exaggerated to show direction |
| [04-Speech.png](04-Speech.png) | Shape of the opening, width, tongue, lip contact and tooth visibility | Differences in the crop, glasses and chin |

These drawings are pose guides. Build every key from the one aligned V05 model. Never switch whole portraits, cut replacement heads out of the grids or move the whole drawing to imitate a turn. The CCD or webcam feed supplies continuous values. The model should pass through all intermediate poses.

### Acting directions for 01-Expressions

Make a control-only version of each expression before adding optional artwork. Build left and right brow height and angle, cheek lift, lid aperture, smile curvature, mouth corners and lip tension as blendable deformations. Keep independent art for details that appear and disappear. The new rows in Layer-map-06.csv add those choices to the original 152. The 16 extra rows are proposed artwork, not 16 mandatory hotkeys.

| Target | Live performance cue | Result while talking |
|---|---|---|
| Neutral | Relax eyebrows and cheeks, lips touching, gaze attentive | Quiet mouth sits between the neutral line and the slight curve of Rest. No visible teeth. Soft speech opens without switching to a grin. |
| Happy | Lift cheeks and mouth corners, soften lower lids | One or two fangs appear as the upper lip clears them. Pressed syllables still seal. |
| Sad | Raise inner brows, relax outer brows, turn mouth corners down | Keep sad corners through an open vowel. Fade TearPool with lid closure. TearTrail is an intentional toggle. A frown alone does not cause crying. |
| Angry | Draw brows inward, lower inner ends, tighten lower lids | Keep pupils visible. The teeth-clenched image is a peak. Release the clench as speech begins while retaining the brow tension. |
| Excited | Raise brows, widen eyes slightly, lift both corners | Keep the mouth responsive from closed to big AH. Increase glint and ear response briefly. Stop adding sparkle when the reaction settles. |
| Surprised | Raise both brows, lift lids and round lips | Separate lip rounding from smile. A short O can resolve into speech or silence while brows stay raised. |
| Laughing | Cheeks lift high and smiling lids arch | Crossfade the relaxed and happy lash arcs without doubling lines. The mouth can close between laughs. Shoulder pulses follow the laugh, never every syllable. |
| Skeptical | Lift just one brow, relax the opposite lid and pull one corner | Hold the uneven mouth bias through speech. Allow a side glance or direct stare independently. |
| Embarrassed | Tighten a small smile and glance away | BlushHatch and NoseBlush fade independently. Keep a shy lip curve through words. Never force gaze sideways in the preset. |

For hotkeys, store only the extra bias or visual effect required. Never overwrite live mouth opening, eye-ball position or head angles with a sustained preset. Use a short blend for a surprise, a slower release for a blush. Provide a single reset for all expression additions. When a channel is missing, allow a manual brow or cheek bias while the remaining live inputs continue. Let the performer choose when to trigger tears and blush.

### Head pose and gaze are independent

Use screen-relative names on the pictures. In the unmirrored drawing, Wink 1 closes the character's right eye on screen left. Wink 2 closes her left. Test mirror settings once by deliberately closing one eye. Correct any inversion at the input mapping, never by flipping the art. Match the cobalt lock and the two cuffs on screen left at center.

On sheet 02 set the middle row first, then vertical center poses, then the four corners. Use about half the illustrated pitch for a conversational nod. Reserve the outer keys for larger movement. Test roll independently by tilting each ear toward its shoulder with the chin forward. On sheet 03 translate the complete iris under the aperture. Keep V05 iris size. Start with about half the visible displacement in the examples. Preserve comfortable eye contact and a little sclera on the trailing side. Let lids follow vertical gaze gently. A glance down is different from closing the eyes.

Run three separate checks. First hold the head centered and draw a plus sign with the eyes. Then hold gaze input at zero and move through all nine head poses. Finally track a fixed point while slowly turning the head in the opposite direction. Correct double motion, cross-eyed convergence or floating lens mounts before adding secondary physics. Keep eye movement bounded if the tracker loses confidence. Do not substitute head yaw for gaze and call it independent eye tracking.

### Mouth construction for 04-Speech

A viseme is a visible speech shape. Use the drawings as interpolation targets. Animate one mouth continuously, including its corners, upper and lower contour, inside mask, tongue, upper teeth and both fang roots. Keep a second narrow lower tooth strip for the clench. Map camera opening to jaw travel, smile/frown to corners and available width or pucker to shape. Preserve local speech movement under the emotional bias.

Suggested normalized pose keys for authoring follow. Open runs from 0 to 1. Width is relative to a relaxed speaking mouth at 1. Round runs from 0 to 1. These are local design values. Calibrate to the actual performer.

| Target | Open | Width | Round | Contact and example |
|---|---:|---:|---:|---|
| Rest | 0 | 0.85 | 0 | Light contact, no interior. Return here between phrases. |
| M B P | 0 | 0.95 | 0 | Compressed seal, then quick release in “maybe” and “pop”. Hide every tooth and both fangs. |
| F V | 0.10 | 0.95 | 0 | Lower lip approaches upper teeth in “five”. Keep fangs clear of the lip. |
| AH | 0.90 | 1.05 | 0.05 | Jaw drops in “ah”. Low tongue, dark upper cavity and visible fang tips. |
| EE | 0.24 | 1.24 | 0 | Stretch horizontally in “see”. Thin teeth band and shallow cavity. |
| OH | 0.58 | 0.72 | 0.85 | Medium oval in “go”. Reduce corner spread. |
| OO | 0.25 | 0.50 | 1 | Small rounded opening in “blue”. Hide most teeth. |
| L | 0.42 | 0.95 | 0.10 | Tongue tip rises behind upper teeth in “light”. Use a moderate opening even if the sketch shows a wider one. |
| Smile | 0 | 1.15 | 0 | Closed raised corners. Carry this curvature into speaking without holding the lips together. |

Interpolate from OO through OH into AH and back. Inspect EE to M, AH to P and a smiling M to EE. Cap the mouth interior to the moving lips on every frame. Ensure fangs overlap the cavity only. If the camera supplies only opening and smile, prioritize a clean seal, small and broad openings, and smiling speech. Preserve untracked controls for later. If a supported microphone analysis source supplies vowels, use it to refine width and rounding after calibration. Avoid stacking two jaw drivers. Do not assume microphone loudness can identify F/V or tongue position. Leave those keys available for manual animation where necessary.

### Camera commissioning and acceptance

1. In the target app, inspect available signals with the performer centered, evenly lit and relaxed. Record neutral values for a short still hold. Verify both eyes and lips remain visible. Use local live input. No saved face footage is needed for calibration.
2. Establish comfortable limits one axis at a time. Compare left and right, up and down, tilt, blinks and eye direction against sheets 02 and 03. Set an individual closure threshold for each eyelid. Briefly close both eyes and confirm that independent winks do not trigger the other side.
3. Test a neutral mouth, closed smile, little “mm”, quiet speech, normal speech and a wide “ah”. Keep the threshold low enough for quiet words and high enough to suppress idle chatter. Add smoothing only where the feed jitters. Preserve brief consonant closures.
4. Say “Maybe five little blue moons. Oh, really?” once happy, once sad and once angry. Check the M seal, V contact if available, rounded blue, OH and the return to rest. Watch muted. The word rhythm should match while brow and cheek acting remains distinct.
5. Look down to read, wink, turn left while speaking, tilt right, laugh and return to neutral. Hold an expression toggle during a sentence and release it mid-word. No jaw freeze, double blink, iris leak or head snap is acceptable.
6. Briefly leave the camera view. If control over tracking loss is available, ease back to centered gaze and a closed mouth after a short grace period. Reacquire smoothly. Document actual app behavior if it controls the fallback.
7. Hand back the exact mapping, mirror setting, calibration notes, missing channels and recovery behavior. Mark each test as simulated, webcam verified, failed or pending. A manual parameter demonstration is a useful first proof. Webcam acceptance requires an actual live run.

## 02 / Who the performer should feel like

She looks as though she picked out every silver cuff herself. She can listen intently, maintain a perfectly straight face through a terrible joke, and then break into a laugh that gives away both fangs. Her outfit is composed. Her hair and ear tips betray how excited she is. The person behind the camera should be able to be quiet, competitive, affectionate or sarcastic without fighting a permanently ecstatic face.

Picture her reading chat. Her eyes find a comment off to one side. One eyebrow lifts. The ear on that side gives a small answering flick. She looks straight back at the viewer and holds for a beat. One corner of her smile gives way. Then her eyes arch, her shoulders rise and the ends of her cherry hair kick outward as she laughs. The blue tips, silver hoops and ribbon ends finish the gesture. This is the signature performance test. It should make sense with the sound off.

Make **hyper-bouncy** the primary response to energetic input. A quick nod should be immediately delightful. A stationary performer should be able to hold a deadpan reaction. Let movement come from acceleration, changes of direction, blinking, smiles and deliberate reactions. Avoid a constant looping bob or unprompted wink. Preserve the animator's ability to make tiny movements.

## 03 / Visual continuity

- Maintain the full outline from crown to lug soles, short limbs, broad rounded head, generous cheeks and tiny jaw. Keep visual weight above the waist. Show the complete character and a waist-up test with the same rig.
- Hair is glossy electric cherry with wine shadow planes, broken white shine and cobalt underlayers. The cobalt temple sweep is on the viewer's left. Preserve the center bang, inward cheek hooks and the air between the pointed ears and flared ends. No leaf sprout or literal fruit graphics.
- Keep the open friendly eye shape, long black wings with lavender and blue edges, scarlet accent line, violet lower lashes and thin brows. The strongest light in each eye is a single four-point white reflection. The center of attention must stay on her gaze.
- The V05 eye is softer than the old crystalline version. Use deep indigo above, violet through the middle, a lavender lower pool and a touch of periwinkle. Keep a readable, generous dark round pupil. Limit the faint faceting to the lowest fifth. Preserve a smooth gradient across it. No red ovals, ring of identical stars, slit pupils, giant glowing white discs or default pink activation. For the secondary lights try two small tapered glints graduating pale lilac to deeper violet. The reference renders these quite round. Compare this slight refinement before committing.
- Keep the glasses airy. Follow the angular periwinkle lower edge, clipped outer corners and silver bridge. Define the outer edges against skin with a narrow continuous line. Keep the upper edge transparent near the lash. Avoid glare crossing pupils, thick rims and tiny low readers. Frames are worn by default. A visibility toggle is useful for inspection.
- Preserve asymmetric silver cuffs, small hoops, white collar, lavender amethyst and silver setting, cherry twin ribbon, grape fitted waistcoat with lavender lapels, short chain, lavender balloon sleeves and pleats, white cuffs and boots. Keep the gemstone more faceted than the eyes. Maintain cherry, light lavender and grape as the three main colors with bone white and cobalt as supports. Metal is a material highlight.
- The picture shows an open happy smile. Use it for the happy speaking pose. Author a softly closed small smile for silence. This intentional difference is essential. A permanently open mouth makes it impossible to tell when the performer stops talking.

## 04 / Reference viewing guide

Time links below are starting points. G1 and H4 notes draw on sampled frames. Tutorial notes use caption windows, so allow a few seconds for the topic. The implementation and timing targets below are our own. Do not infer another artist's actual rig settings. Use these videos for behavior, keeping our design intact.

| Cue and link | What to study | What to build and show |
|---|---|---|
| [G1 00:20](https://www.youtube.com/watch?v=UiseIbNLetA&t=20s) | Comically wide eyes and sweat accents read immediately beside a full-body view. | Use the speed and clarity for a surprise test. Keep our violet irises and open the mouth into a small O. Never use the gag eyes as her resting face. |
| [G1 00:22–00:25](https://www.youtube.com/watch?v=UiseIbNLetA&t=22s) | The shocked face turns toward screen left. Compare the shifting cheek outline, fringe and outside locks against the shoulders. | Hold one expression while turning. Compress the far cheek, keep glasses seated, let side hair follow through. Record close and full views of the same take. |
| [G1 00:26](https://www.youtube.com/watch?v=UiseIbNLetA&t=26s) | Diagonal tilt and a comic confusion beat. | Try a skeptical tilt with one raised brow. Let an ear and hoop finish the move. Skip the floating graphics. |
| [G1 00:54](https://www.youtube.com/watch?v=UiseIbNLetA&t=54s) | Simple high-contrast reaction eyes and open mouth survive the tiny crop. | Test whether our changing eyelid shape and mouth silhouette read at thumbnail size without extra effects. |
| [G1 01:09](https://www.youtube.com/watch?v=UiseIbNLetA&t=69s) | Spiral eyes and lowered ears change the entire mood. | Test drooping our pointed ears independently with a weary blink. Keep stylized eye swaps optional. |
| [H4 around 00:42](https://www.youtube.com/watch?v=OPccYLYXx_E&t=42s) | Broad hair pieces, vertical eyes and compact mouth shapes. | Simplify fringe movement into readable ribbons of hair. Check silhouette at full height and in a crop. |
| [H4 01:37](https://www.youtube.com/watch?v=OPccYLYXx_E&t=97s) | Key-triggered animation with a held gift. | Treat a future gesture as an overlay. Prove speech and head control survive a triggered reaction. No gift needed. |
| [H4 walkthrough 05:17](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=317s) and [06:18](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=378s) | Pupil choices and upper eyelash styling. | Split pupil, iris shading and lash tint. Test pupil scale without altering the star. |
| [12:45](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=765s) | Mouth interior controls. | Keep tongue, cavity, teeth and fangs independently adjustable through speech. |
| [13:52](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=832s) and [14:23](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=863s) | Elf ear length and angle, then moving earrings. | Pin the base, flex the tip, attach cuffs firmly and give hoops a later swing. |
| [17:01](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=1021s) | Separate middle fringe choices. | Preserve the V05 lock shape but give the center and side pieces different bend profiles. |
| [36:34](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=2194s) | Individual eyebrow linkage in an animal-ear example. | Adapt as a subtle optional left/right ear response. Avoid full ear flips whenever she talks. |
| [40:35](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=2435s) | Eyewear shapes. | Present glasses on and off at the same head angle, then compare clarity through the turn. |
| [49:51](https://www.youtube.com/watch?v=o2sOO3vhEmA&t=2991s) | Expressive effects and startled reaction. | Check transition in and out while speaking. Keep emotion controls reversible. |
| [2D construction 01:33](https://www.youtube.com/watch?v=y7AIL_0ybLw&t=93s), [02:04](https://www.youtube.com/watch?v=y7AIL_0ybLw&t=124s) and [02:35](https://www.youtube.com/watch?v=y7AIL_0ybLw&t=155s) | Decide which pieces move independently, including eye whites, shine, lashes and mouth. | Use the CSV as a cut checklist. Demonstrate isolated visibility and complete painted backs. |
| [Concept critique 02:34](https://www.youtube.com/watch?v=oRDgS9NWt4k&t=154s) and [07:11](https://www.youtube.com/watch?v=oRDgS9NWt4k&t=431s) | Value contrast and repeatable identifiers. | Review the grayscale waist crop. Cherry crown, bright gaze and amethyst collar should remain distinct. |

## 05 / Prepare the art before rigging

Use the PNG as a locked guide on a common canvas. Create an editable painting master with line, fill and shading retained per piece. Build a separate Cubism import PSD with each moving piece composited to a clean transparent raster layer, unique names, common coordinates, RGB color and no baked white background. Keep the guide outside the import stack. Paint at a resolution suitable for a face close-up. Enlarging the PNG alone will not recover missing art. Keep the master and export versions separate.

Use Layer-map-06.csv as a working inventory. L and R refer to the character's own sides. Her R is viewer left. DepthBand increases toward the viewer. It gives coarse overlap groups only. Parent names denote intended control groups. Create the actual deformer tree and refine draw order locally. Within a band, inspect intersections by eye. A painted piece may need several deformers. A rigid detail may have a separate paint layer while following the same deformer. Avoid assigning a spring to every brushstroke.

For each row record Drawn, Filled, Imported, Rigged and Tested as work progresses. Record any split or merge and why it preserves independent motion. Never merge left/right eyes, shine into pupils, lashes into whites, glasses into face, earrings into hair or fangs into tongue. Test the exported PSD by reopening it and recompositing it over the reference. Flick visibility on and off at 100% and compare the face at 200%. Check the edges on white, black and bright green.

**Paint what the motion will reveal.** Complete the scalp under the locks and the forehead under the entire fringe. Rebuild both cheeks and the skin under glasses and mouth. Paint complete iris discs, uninterrupted sclera, complete ear bases, backs of the hoops, neck beneath jaw, shirt behind ribbons and vest, and fabric under cuffs. Continue lock roots beneath neighboring locks. Move the covering piece to its largest planned excursion to size the overlap, then add a small margin. Never leave a second eyebrow, shine or outline baked into the fill.

**Eye assembly from back to front** — white aperture, upper cast shadow, complete iris and rim, upper shade, lower glow with quiet facets, pupil, primary star, small glints, lid skin and crease, lash silhouettes and color accents. Clip the visible iris group to the eye opening. Constrain internal sparkle layers to the iris as well. Verify the resulting intersection in the target runtime. If mask behavior differs, create a dedicated visible-iris mask. Ensure fully closed lids hide every internal highlight. Keep wing and tint on matching deformation so a purple sliver cannot float during a wink.

**Head assembly** — root placement → body sway → neck pivot → head roll → head X/Y warp. Inside the head, separate skull, jaw, eye sockets, brows, nose bridge area, mouth, ears, near and far hair planes. Put gaze inside the eye socket transform, highlight offsets inside gaze and wiggle inside the relevant lock. Keep ear pivots at the skull. Give glasses a single perspective parent and paired lens adjustments. Split near and far draw order for temples, fringe, hoop halves and ear tips. Use corrective poses where they cross.

**Mesh density** — add vertices around lash corners, lips, fang roots, fringe bends, ear tips and the chain curve. Use enough rows from hair root to tip to form an S bend. Preserve smooth broad areas on the skull and vest. Inspect mesh inversion on diagonals. Keep the crown shine registered to its painted volume as the lock bends.

## 06 / Tracking and control contract

Use these as suggested Cubism control names and starting ranges. Verify their assignment in the installed editor and streaming application. Custom controls require explicit inputs or physics. Document each mapping and its reset value.

| Input | Proposed keys | Result |
|---|---|---|
| ParamAngleX / ParamAngleY | −30, 0, +30 each | Nine authored head poses including diagonal corners. Check halfway positions too. |
| ParamAngleZ | −25, 0, +25 | Roll at the neck, independent of horizontal turn. |
| ParamBodyAngleX/Y/Z | Restrained fraction of head motion | Shoulder counterbalance, breath and lean. Prevent a second full head turn. |
| ParamEyeBallX/Y | −1, 0, +1 | Matched gaze, calibrated so both pupils share a target. |
| ParamEyeLOpen / ParamEyeROpen | 0, 0.35, 0.7, 1, optional 1.1 | Closed, partial, soft, attentive and brief surprise. Default 1. |
| ParamEyeLSmile / ParamEyeRSmile | 0 to 1 | Changes closed-lid contour from relaxed blink to raised cheerful arch. |
| ParamBrowLY / ParamBrowRY and brow form | −1 to +1 | Independent lift, worry and skepticism. |
| ParamMouthOpenY / ParamMouthForm | 0 to 1 / −1 to +1 | Opening stays available while form changes from pout to smile. |
| ParamBreath | 0 to 1 | Slowly lift torso, collar and shoulders. Keep feet planted. |
| Custom controls | PupilSize, CatchX/Y, EarLiftL/R, FringeX/Y, NapeX/Y, HoopL/R, RibbonL/R, ChainSag, SleeveL/R, HemSway | Create distinct output channels per independent chain. Rest at neutral. Add side suffixes where needed. |
| Visibility controls | Glasses, FangReveal, Blush | Glasses on. Fangs follow mouth. Blush starts at painted baseline. |

Calibrate with the performer's face relaxed. Map tracking once. Avoid feeding the same input through tracking, idle motion and an expression at full strength. Tracking owns head, gaze, opening and speech. Expressions bias brow shape, cheek lift, mouth form and optional effects. Physics owns secondary displacement. Provide a clean reset to neutral and a way to compare physics off and on.

## 07 / Movement pass — primary motion

**Turn left and right.** Draw the head volume with changes in spacing. Move the facial centerline toward the turn. Compress the far cheek, eye and lens horizontally while retaining the iris shape inside the lid. Reveal the near ear and wrap the far ear toward the back. Change how much side hair covers each ear. The center bang crosses the forehead differently from the rear hair. Keep the smile centered on the curved face. Test both directions separately because the blue streak and cuffs break symmetry.

**Look up and down.** On looking down, reveal more crown, lower the fringe over the forehead, shorten the chin-to-collar gap and occlude part of the neck. Keep the lenses seated. On looking up, show more neck and underside of the jaw, compress the upper crown and adjust the lower rim perspective. The throat jewel stays on the shirt. Avoid vertical stretching of the whole face. Combine up/down with both left and right turns and correct pupil alignment in all four corners.

**Tilt.** Rotate around the neck and let the shoulders answer with a smaller delayed lean. The low-side hoop hangs toward gravity. The high-side tips lift away from the shoulder and fall back. Keep the glasses bridge rigid. During a held tilt, let loose hair settle into a displaced resting pose. Do not let the hair oscillate forever.

**Gaze.** Give the eyes the first beat of a glance. Keep the iris and pupil traveling together. Introduce a small, bounded settle when the gaze stops. Most of the jelly-like response belongs in the lower glow and star reflections. Preserve eye contact through a still hold. If the performer looks down at chat, keep the upper lash visible and prevent the bottom pool of light from leaking onto the cheek. Never apply unrelated random movement to each pupil.

**Blink.** Bring the upper lid through most of the travel and lift the lower lid slightly. Let the thick wing rotate with the lash. The iris disappears behind the lid instead of collapsing into a horizontal stripe. At closure join the lid corners cleanly. On reopening allow a single small rebound of the eye opening with a later star settle. During a wink keep the opposite eye focused and the glasses stable.

**Speech and fangs.** Build a grid of closed, narrow, medium and open shapes across concerned, neutral and smiling forms. Check pressed lips for M/B/P, relaxed ah, wide ee and rounded oo. Keep the tongue behind the lower edge. Fangs attach to the upper jaw and reveal progressively with the upper mouth opening. Allow one small fang on a crooked smile and two during a broad laugh. Hide them when the lips meet. A talking smile must still close on consonants. Avoid making every syllable bounce the full head.

## 08 / Movement pass — hyper-bouncy response

Treat the following as starting values for visual tests at 30 fps. They are creative targets, not recovered settings from the videos. At 60 fps double frame counts to preserve elapsed time. Measure lag from the driving change to the visible response. Measure settling after the primary part stops. Tune for the live tracking rate. Do not add artificial latency to the performer's input.

| Part | First response | Travel in a strong reaction | Settle and limits |
|---|---|---|---|
| Eye opening | On reopening | About 3–5% overshoot above normal opening | Return in 3–5 frames. Suppress during partial holds. |
| Iris and pupil together | Follow gaze immediately | At most 1–2% of iris diameter beyond target | One return in 3–4 frames. Remove if gaze swims. |
| Star and secondary glints | 1 and 2 frames later | 3–5% of iris diameter, smaller for satellites | Return in 4–6 frames. Clip on every blink. |
| Middle fringe | 1–2 frames | Tip travels 4–7% of lock length | 7–10 frames. Root stays in scalp. |
| Cobalt sweep and cheek locks | 2–3 frames | 7–12% of free length | 9–13 frames. Maintain eye clearance. |
| Outward red flips and blue nape | 3–4 frames | 12–18% of free length | 12–17 frames. Second swing smaller than first. |
| Ear tips | 1–2 frames | 4–8 degrees of flex on strong nod | 6–9 frames. Keep skull join fixed. |
| Silver hoops | 2–3 frames after ear | 10–16 degrees about piercing | 12–18 frames. Cuffs remain fixed. |
| Collar and gemstone | Follow torso | Stone fixed, glint shifts over surface | Glint catches up in 2–3 frames. |
| Ribbon tails | 2 and 3 frames | 8–14% of length | 10–15 frames. Avoid crossing the clasp. |
| Chain | 2 frames | Small center sag, 3–5% of span | 8–12 frames. Both pins fixed. |
| Sleeves | 2–3 frames | 3–6% of sleeve width | 8–12 frames. Wrist stays joined. |
| Pleats | 3 frames | 1–3% of skirt width | 8–10 frames. Shoes remain grounded. |

**Hair wiggle.** For each lock, pin the root, bend the middle and give the free tip its own follow-through. On a turn toward viewer right the ends first trail left relative to the head. When the head brakes the ends sweep right, cross back by roughly a third of the first excursion and settle. During a down nod the ends lift relative to the descending head, fall past rest when it stops and rebound. Offset neighboring locks by a frame. Let the red tips briefly expose the cobalt underneath. Keep highlights attached. Do not shear the entire crown or make all locks swing like one curtain.

**Ears and hardware.** When she notices something, raise the ear on the side of the lifted brow by a small amount. Layer a softer opposing bend on the tip. Test a unilateral twitch while the other ear stays calm. A weary look can lower both tips. Avoid converting every tracking fluctuation into an ear flap. If the whole head turns, carry the piercing pivot first and allow only the hoop below it to lag.

**Body and clothing.** Anchor body sway near the hips. A laugh lifts the shoulders, briefly compresses the sleeves, then releases them. The shirt and vest carry the collar. Let the ribbons separate slightly in the air and fall together. Anchor the chain at the lapel pin and vest. Avoid a swinging gemstone pendulum. A slow breath can run roughly every 4–6 seconds with a small shoulder lift. Keep the skirt quiet until the torso shifts. Spend no time on a walk cycle in this pass.

**Tuning order.** Record a single turn, nod and laugh. Replay them with tracking alone, then add fringe, then nape, ears, hoops, ribbon and clothing in that order. If motion feels insufficient, increase free-tip travel before increasing face distortion. If it feels frantic, damp the second rebound and reduce the weakest input motions first. Reduce noise around neutral without delaying intentional flicks. Cap combined X/Y travel on fast diagonals. Test sustained rapid reversals for drift. Keep a softer comparison preset at about 55% secondary travel and the lively preset at full strength. The lively one is the intended default.

## 09 / Acting checks after the base is working

1. **Listening.** Eyes open, soft upper brows, small closed smile. A tiny lean toward chat. Settle fully and hold.
2. **Dry joke.** Slide gaze sideways, raise one brow and hold a level mouth. Let one ear answer. Leave a moment of complete stillness before the grin.
3. **Trying not to laugh.** Lift one cheek and one lip corner. Show one fang, then briefly press the lips together. The cheek locks should react to the head movement.
4. **Actual laugh.** Cheeks lift before happy eyelids arch. Widen the grin and reveal both fangs. Give shoulders two unequal pulses. Open the eyes again while still smiling. The star catches up after the lid.
5. **Startled.** Brief widening, brows up, small O mouth, perked ear tips and a short backward lean. Let the nape and hoops overshoot. Return to a comfortable gaze.
6. **Focused.** Calm eyebrows, slightly lowered upper lid, reduced sparkle travel. Preserve the violet color and live gaze. Keep the default eyes welcoming when released.
7. **Embarrassed.** Look away, tint cheeks and pull the chin toward the collar. Test the downward diagonal with the glasses and bangs visible.

Blend in and out. Do not lock speech during expressions. Clear one expression before adding incompatible eye overrides. Test the release back to live tracking mid-word. Leave extra fantasy transformations and elaborate props for a later design decision.

## 10 / Proof recording and acceptance

Make one 30-second continuous test from the same model in full-body and waist-up framing, with a time counter. Use playback or parameter sweeps if a live camera is unavailable and label the source accordingly.

| Test time | Direction | Watch for |
|---|---|---|
| 00–03 | Hold still, then blink slowly | No jitter, residual shine or permanently open mouth. |
| 03–06 | Eyes left, right, up, down with head still | Round pupils stay aligned, star stays in iris. |
| 06–10 | Turn left, stop, turn right, stop | Separate hair depths, hinges seated, hoops settling later. |
| 10–14 | Nod twice, first small then sharp | Distinct amplitudes, clean neck overlap, visible blue tips. |
| 14–18 | Trace all four diagonal corners, then tilt | Ear joins, jaw, bridge and lash color hold. No missing skin. |
| 18–22 | Say “Maybe we play one more game. Ooh, really?” | Lips seal, open and round. Fangs do not pierce lips. |
| 22–26 | Read chat, raise one brow, hold, crack a smile | Clear comedic pause and asymmetric expression. |
| 26–30 | Laugh, reopen eyes and stop | Rebound resolves to stable gaze. Loose pieces stop in sequence. |

Inspect the loop muted, at normal speed and quarter speed. Repeat at a small 160-pixel-wide stream crop. Toggle glasses off and repeat a wink. Compare a grayscale still against the reference. If the character looks startled at rest, soften the upper iris contrast, restore pupil size and reduce exposed white before changing the approved face outline. If the glasses vanish at stream size, strengthen the outer corners first. If hair obscures the eyes, correct the extreme bend locally. Preserve successful work elsewhere.

## 11 / Delivery and reporting

Keep versioned working art, import PSD and editable Cubism model. Where the tools are available, export the runtime model with its referenced textures, physics, expression files and any recorded motions. Load it in the intended streaming app and test tracking, hotkeys, reset and physics after reloading. Keep dependencies together and verify that all referenced files resolve. An editor preview alone does not demonstrate runtime behavior.

Return a file list, layer inventory with actual status, parameter and hotkey map, paired previews and a brief defect list. Distinguish what was drawn, rigged, exported and tested. If blocked, give the exact missing capability and the next actionable step with the completed files. If a change is needed, identify the failing pose, change the smallest responsible part and replay the same test. Preserve a rollback copy of the last working version.

