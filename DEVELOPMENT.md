# How Cherry was built

## 01 · Finding the character

The [first brief](Design/Design.md) explored an orchard elf. The performer chose a sophisticated vampire with a welcoming, playful resting face. Pointed ears and a single visible fang carry the theme. The fruit reference stays subtle. A cherry wolf cut, contrasting blue sweep, lavender, plum and cool white keep the silhouette legible in a small stream overlay. The glasses, earrings and gemstone put detail where the audience usually sees her.

Follow [the lineup](Design/Lineup.png), [iris exploration](Design/Iris-03.png), [V03](Design/Vampire-03.png), [V04](Design/Vampire-04.png) and [V05](Design/Vampire-05.png). The performer preferred the white star catchlights and violet-to-blue iris gradient, with less gemstone texture and no red marks below the iris.

## 02 · Turning a flat design into parts

The [expression](Design/01-Expressions.png), [head](Design/02-Head.png), [gaze](Design/03-Gaze.png) and [speech](Design/04-Speech.png) studies defined what needed to move independently. The early handoff documents and layer maps in Design describe intended construction. The current [inventory](Model/Inventory.csv) records the actual layered base.

The source illustration could not reveal what was behind a moving ear, sleeve or bang. The artwork was split into numbered parts with overlap and reconstructed backing. [Isolated layer checks](Model/Audit/Readme.md) compare the result to the original. Reassembly of the visible base layers and fidelity to V05 are separate checks. Reconstructed hidden areas have no original pixels to compare.

## 03 · Phase 2 motion and corrections

| Pass | Observation and change | Evidence |
| --- | --- | --- |
| 2A | A manual browser rig separated head, gaze, arm and expression controls before involving the camera. | [Pose studies](Model/Performance.png) |
| 2B | Moving the whole eye felt rigid. Pupils, star highlights and glints gained separate travel. Continuous lid curves retained the lash colors through closure. Bright gained the single fang and Happy kept the broad smile. | [Blink sequence](Model/Eyelids.png) |
| 2C | Eyelid testing forced the mouth open. Independent controls and a slow blink made partial closure easier to inspect. | [Manual preview](Model/Preview.html) |
| 2D | Abrupt fringe limits caused snapping. Damped springs and root-relative bending softened the reversal. Side masks reduced stray pixels beside the eyes. | [Turn inspection](Model/Turn-test.png) |
| 2E | Red tips and blue nape pieces separated at their pivots. Shared motion reduced the split. Four unused static lid images were excluded from the live renderer. | [Stress poses](Model/Stress.png) |
| 2F | Motion alone left a visible join. Three original-art cutouts restored cheek connections and temple shading. The runtime inserts them before the upper lashes. | [V05 / 2E / 2F comparison](Model/Comparison.png) · [Offline motion clip](Model/Hair-test.mp4) |

## 04 · Phase 3 tracking

- **3A** introduced guided captures. Median samples over a hold reduce the influence of a single noisy frame. Neutral anchors face position at the normal monitor angle.
- **3B** separated capture from verification. Completing the guide only proves that samples were collected. A second round counts matching frames. Optional photos and numerical reports stay separate from project files.
- **3C** added named instructions and individual retries so one failed pose would not discard a good session.
- **3D** addressed accidental anger at rest, wink asymmetry and surprise mistaken for a smile. Later testing still found surprise confused with sadness.
- **3E** reversed the interaction. Cherry demonstrates the target first, then the performer imitates it. The matcher compares weighted movement patterns relative to neutral. Direction, distance and time thresholds reject weak or fleeting changes. [Previous source](Archive/Phase3E) is retained for comparison.
- **3F** added pouting, disgust and skepticism, with lip pucker, nose, upper lip and brow asymmetry features. The rig keeps live eye and jaw input during expression playback. Fit export and import support a second PC. Recenter after changing cameras.

## 05 · Streaming and next validation

Camera.html renders Cherry to a canvas. OBS output copies only that canvas onto a green background in a separate window targeting 30 fps. Keep the private camera feed out of the scene. See [setup](Model/START-HERE.md). Record locally, check spontaneous speech and transitions, compare dropped frames and CPU/GPU usage, and repeat verification on the streaming PC. A passing short hold does not establish continuous tracking accuracy.
