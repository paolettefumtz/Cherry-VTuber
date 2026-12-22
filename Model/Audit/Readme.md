# Phase 2 artwork check

Compared the default open pose with the background-removed V05 on the original 1024 × 1536 grid. 760630 fully opaque reference pixels were tested, and 103970 differ. The reference extraction changed 0 RGB channels inside that fully opaque area.

94 unique layers have valid bounds and nonempty image data. The 79 visible pieces exactly reconstruct Open.png. The 15 alternatives are excluded from this composite.

Face and Clothing show fixed crops. Pieces-1 through Pieces-6 show every isolated layer alongside its matching source area. Areas hidden in the original have no ground truth.

Regions.csv measures the greatest absolute channel difference in premultiplied 8-bit RGBA, excluding pixels transparent in both images. The 32-level threshold highlights local edits. It is not a pass threshold. Regions can overlap. Layers.csv counts changed composite pixels where a layer contributes at least half of the final opacity after layers above it. This does not isolate the cause of a difference.

This check covers still artwork. It cannot establish motion quality, camera tracking or native editor compatibility.
