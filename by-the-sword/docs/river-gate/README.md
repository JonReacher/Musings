# River Gate from the yard

For the later interior and lighting work, see [Inside the River Gate workshop](workshop.md).

![View from inside the field gate, with the red masonry cottage on the right and the lane curving up into the meadow](south.jpg)

Turn around at the workshop entrance. The two tracks pass under the gate and separate at the rise. The house to the right takes its long shingled roof, projecting porch, divided windows and round loft vent from the supplied autumn reference. The ground rises slightly under each house. Dark footings continue below the grass.

## The same three views

The left column shows [Session 05 on main](https://github.com/JonReacher/Musings/tree/fbd3ec7ce057052c05ce5e58a126162533b2685a/by-the-sword). The right shows Sessions 06–08. Click any capture for the full drawing buffer.

| Before | After |
| --- | --- |
| ![Yard before, between two thatched houses](yard-before.jpg) | ![Yard after, looking across the closed gate to the valley](yard.jpg) |
| ![Forge before, with thatch across the doorway](forge-before.jpg) | ![Forge after, with grass and sky visible through the doorway](forge.jpg) |
| ![Gate before, with straight bright wheel marks](gate-before.jpg) | ![Gate after, facing the smithy with worn soil in the doorway](gate.jpg) |

The nearest buildings now stand across a field. The two groups of trees break up the silhouette where the painted valley overlaps itself. The cart beside the entrance, straw knight, doorway, workstations and walkable area keep their positions.

## Other views

![Looking west to the low croft and the much steeper hall](west.jpg)

The lower croft has limewash, shutters and a short shelter over its door. The thatched hall has braced walls and a lashed ridge. Both use the same construction as the first cottage. Six buildings share three designs.

| From Trade | Looking down at the workshop approach |
| --- | --- |
| ![Thatched hall and lane framed by the Trade window](trade.jpg) | ![Dark wheel marks breaking up as they approach the workshop](ground.jpg) |

The verge and the track centres get grass where wheels rarely pass. Soil and wheel prints share the ground surface, which keeps them together on the slopes. The lane beyond the gate is scenery.

## Repeat the comparison

Build the [development game](../../README.md#development-loop) and run the following from the game directory with the server running. Leave off the output directory to check the scene without saving images.

```sh
MAKERS_URL=http://127.0.0.1:3100 node scenery.browser.test.cjs dist/river-gate-views
```

The [browser check](../../scenery.browser.test.cjs) observes the workshop renderer in a fresh profile. It draws the view without the interface. Eye height is 1.59 m, the vertical field of view is 56° and rotations use YXZ order. Coordinates are metres and angles are radians. The comparison pairs are JPEG copies of the unscaled Performance buffers. For the two wide views of the houses, the test camera also rendered at the full 1280 × 658 canvas size so the eaves and footings are easier to inspect.

| View | x, z | Yaw, pitch | Calls before → after | Triangles before → after |
| --- | --- | --- | ---: | ---: |
| Gate | −1.48, 10.43 | −0.202, −0.058 | 184 → 151 | 280,624 → 219,131 |
| Yard | 0.30, 7.90 | 3.060, −0.078 | 32 → 18 | 183,490 → 122,035 |
| Forge | −1.72, 1.85 | −2.610, −0.053 | 90 → 58 | 258,080 → 196,589 |

The same machine ran both captures with a new career and deterministic scenery in each build. Smoke at the screen edge can change the counts slightly. The browser used Performance at 1280 × 720 CSS pixels, device pixel ratio 1. The 1280 × 658 workshop canvas drew 683 × 351 pixels under the software budget. The machine ran Debian 13 and Chromium 156.0.8078.79 with WebGL 2 on SwiftShader, a Xeon Platinum 8573C, four CPU cores available and 16 GiB of memory. Playwright closed the journal and placed the camera directly.

A separate timing run used the saved development bundle from `fbd3ec7` and the final bundle on the same server. For each pose, discard the first draw, time nine more, and read one pixel after each draw to wait for the renderer. Median software draw time went from 166 to 162 ms at the gate, 108 to 108 ms in the yard and 133 to 123 ms at the Forge. The small differences are within run-to-run variation. The clearest change is the lower geometry count in all three views.

The [yard suite](../../yard.test.ts) runs a [ground check](../../scenery.test.ts) with `npm run test:sim`. It samples the triangles beneath the walls and porch every 5 cm, checking that each footing crosses the ground surface. All 2,896 samples passed. It also checks clearance between the cart lanes, tree trunks and walls.

The browser check hides the trees and measures the difference between neighbouring pixels at each panorama join. Both averaged 1.07 levels per colour channel on a 0–255 scale. At four places along the lane it checks for two distinct wheel marks. Moving the camera 3 mm to either side changed the road sample by about 3.27 levels in each direction. Returning to the starting point reproduced the sample exactly. The checks passed again after reload.

These are scene and rendering checks. The [Session 10 laptop run](../CAMPAIGN_ROADMAP.md#performance-check) still needs integrated graphics, a stocked save, real walking and timed forging.
