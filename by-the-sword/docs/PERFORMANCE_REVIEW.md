# By The Sword performance review

See the [26 December workshop comparison](river-gate/workshop.md) for the later lighting, display and resolution changes. The measurements below cover the earlier build.

**River Gate · 19 December 2026 · baseline `e6452bb` on `work`**

The stocked gate dropped from **961 to 267 draws** for the same ten weapons. On the walk to Display the worst warm pause fell from **1.83 seconds to 326 ms**. Warm workshop entry took **31% less time**. Ordinary walking frames improved much less, and the [33.3 ms frame target](CAMPAIGN_ROADMAP.md#performance-check) remains open on the intended integrated GPU.

## Where the time went

| Scene or resource | Original | Revised | Interpretation |
| --- | ---: | ---: | --- |
| Stocked gate, draws | 961 | 267 | 72% fewer submissions |
| Stocked gate, triangles | 847,675 | 845,223 | Almost the same geometry reaches the GPU |
| Geometries registered with Three at the gate | 908 | 158 | 83% fewer geometry objects |
| Stocked scene, unique geometry arrays | 37.8 MiB | 15.4 MiB | 59% less vertex and index data |
| Textures registered with Three at the gate | 43 | 31 | Reuse wood, stone and each pommel mark |
| Empty gate, draws | 151 | 117 | Flat shadows use one pass |
| Trade, empty rack | 43 draws, 178,123 triangles | 36 draws, 159,131 triangles | Fewer offscreen fence sections |
| Looking south, empty rack | 17 draws, 103,255 triangles | 18 draws, 81,501 triangles | One extra draw buys 21% fewer triangles |

These are fixed cameras in Performance mode. Three's object counters describe resources it has initialized. The array measurement sums each distinct attribute or index backing buffer once across the workshop scene, including hidden objects. Neither measure estimates total VRAM. During a walk the visible set changes with each step.

### Entry and walking

- Each engraved guard used 56 separate wire meshes. [Weapon construction](../sword.ts) now combines those into one and draws the 14 blade strips in three groups by finish. Separate normals preserve the blade creases. The [fight export](../commission-fights.ts) still omits the engraving. The [display](../exhibits.ts) shares immutable geometry within one rack and snapshots a reshaped guard before the next weapon can change it.
- CPU sampling traced an entry stall to the first canvas read after baking the yard shadows. [The mask](../village.ts) now clips each blur to the cast plus four blur radii. An isolated run took **2,145 ms** before and **150 and 132 ms** after. All 1,048,576 RGBA pixels matched. This measures the mask alone.
- [Interior](../interior.ts), [village](../village.ts) and [training dummy](../trialModels.ts) meshes keep vertex indices. Baked materials drop unused attributes after lighting. [Terrain](../terrain.ts) shares textures only where the sampling and color space agree. Linear and sRGB mud remain distinct. Room disposal now releases textures referenced only through shader uniforms.
- [Camera sizing](../first.ts) changes the buffer once per effective resize. Hidden views stop submitting frames. Returning from an overlay resets the motion delta, avoiding a jump. All presets retain their existing resolution budgets, filters, lighting and effects.

### Display, design and timed forging

- The old thumbnail path waited for the GPU on every image. [Portraits](../portraits.ts) use asynchronous WebGL 2 readback, deduplicate pending images and retain the 260 most recently used results. The journal queues one image at a time. A new drawing takes priority over its part icons. Stock captures the current weapon before the live viewer changes pose. Late results can populate only matching images.
- The menu can respond while the artwork is being prepared. An uncached thumbnail can briefly be blank. The [portrait regression](../weapon-portraits.browser.test.cjs) delays one read, changes selection, revisits Stock and skips three intermediate designs. The final drawing remains 1280 × 720 and thumbnails remain 224 × 128 with two samples.
- [Hammer strikes](../hammer-ui.ts) use the keyboard or click event timestamp. Alternating **240 ms** dispatch delays no longer change the spacing of on-time strikes. A controller still uses poll time. The hammer and [wheel](../grind-ui.ts) move the markers with transforms and avoid redundant UI updates. The scoring windows, costs, career format and progression are unchanged.

## Controlled timing

One cold load and three warm reloads per build, with the other test browsers closed. The revised build ran first. Both used the same [script and fixture](../performance.cjs). All times below are milliseconds. Warm entries are medians. Design includes opening the gallery and selecting four parts in a single task, a stress case for rapid browsing. “Decoded” includes waiting for every image on the final page.

| Measure | Original cold | Revised cold | Original warm | Revised warm |
| --- | ---: | ---: | ---: | ---: |
| Autosave selection to playable workshop | 8,293 | 6,176 | 7,848 | 5,405 |
| Design controls finished processing | 3,808 | 380 | 3,756 | 216 |
| Design images decoded | 3,859 | 1,545 | 3,813 | 1,433 |

Cold resource transfer changed from 18,731,908 to 18,734,536 bytes, an extra 2,628 bytes of JavaScript and CSS. The Performance opening made no atlas, encounter or optional masonry GLB requests. The revised game still has to download and initialize the same artwork.

The next table shows the 95th percentile interval between animation callbacks. Warm p95 is the median of the three run-level percentiles. The stall columns count intervals over 50 ms across all three warm runs. The maximum is the longest single interval in any warm run. Each pair is **original → revised**.

| Phase | Cold p95 | Cold max | Warm p95 | Warm intervals over 50 ms | Warm max |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gate → Trade → Forge → Display | 315.1 → 295.3 | 1,731 → 306 | 318.4 → 297.7 | 172/175 → 178/181 | 1,830 → 326 |
| Display → Forge | 284.9 → 253.1 | 285 → 253 | 282.4 → 282.4 | 24/24 → 27/27 | 291 → 322 |
| Hammer | 50.0 → 44.5 | 100 → 93 | 46.4 → 50.9 | 13/270 → 17/277 | 160 → 108 |
| Heat | 53.4 → 50.6 | 237 → 146 | 78.4 → 67.2 | 80/219 → 23/248 | 192 → 180 |
| Grind | 79.1 → 50.6 | 147 → 102 | 68.1 → 65.0 | 34/327 → 29/351 | 144 → 141 |

**What improved.** Warm walking averaged 336 → 112 draws per rendered frame, taking the median of the three route averages. The large pause on arrival disappeared. The return p95 held steady, though the worst return interval rose by 31 ms. Almost every walking frame still exceeded 50 ms on SwiftShader. The tested software path misses the target.

**What remains uncertain.** Hammer p95 increased by 4.5 ms while its single worst interval improved by 52 ms. Individual warm p95s ranged from 45.3 to 86.4 ms originally and 45.4 to 74.1 ms after the change. Three runs on a shared CPU are insufficient to establish a hammer speedup or attribute small regressions. Repeat on hardware, including real trigger presses.

All eight attempts scored **100 / 100 / 100**, spent 40 stamina, advanced from 07:00 to 11:30 and recorded zero workshop draws during the timed stages. Separate input tests exercise delayed event delivery.

## Visual and lifetime checks

- Compared all nine [River Gate views](../scenery.browser.test.cjs) against the baseline at matched camera positions. The east view was identical. The highest mean absolute difference in any one RGB channel was 0.352 out of 255 at the gate. The captures include animated fire, smoke and randomized straw. Road continuity, panorama seams and reload passed.
- Compared a full Tier I drawing, all five family thumbnails and the ten stocked pieces. The 1280 × 720 plan matched byte for byte after decoding. Three of the fifteen smaller pictures matched exactly. The largest mean absolute channel change was 0.604 out of 255. Mesh grouping can shift the rotated bounding box slightly. I checked the changed sword and dagger thumbnails side by side.
- Repeated Orders → Overview → regional map → Woolford → workshop ten times in a muted, reduced-motion profile. The workshop renderer submitted zero frames while the map covered it. Each return showed 07:00, 107 registered geometries and 20 textures. Chrome reported 123 listeners after both the first and last visits, including 28 on the window and 11 on the document. DOM nodes were 589 then 587. JavaScript heap after forced collection went from 17.35 to 17.79 MB. The short run cannot rule out slower growth.
- In that run, first and tenth visits took 347 and 245 ms for the Orders portrait, and 282 and 100 ms for atlas controls. Timings include two frame callbacks and other tests shared the CPU. These are observations of the current visitor card and map controls. Atlas artwork can finish later.
- Forced Balanced with the optional GLB, three ledger sheets and atlas background blocked. A long stock name and the Woolford contact remained accessible. Resizing from 1280 × 720 to 1024 × 680 while on the map returned to a 1024 × 618 workshop at 07:00 without a page error. The ledger was one pixel wider than its client area. Failed sheet URLs were requested repeatedly during navigation. Test a fallback style that suppresses failed URLs until reload on an unreliable connection.
- The High path drew the HDR scene and switched graphics preferences without browser errors. I reviewed the capture, the gallery and the knight. The build, twelve simulation suites, assets, gamepad, main browser suite, portrait checks, timed stages, proficiency, specs, regional map, trial, scenery, graphics, commission board, Mara, encounters and audio checks passed.

## Further gains to verify

1. **Test frame delivery on the target laptop first.** Keep the same save, preset, camera path and input trace. Measure CPU and GPU time separately at Display. If vertex work dominates, test tighter culling of the rack and village sections. If draw submission dominates, test instancing matching fittings with separate per-piece transforms. Compare silhouettes, wear, inscriptions and reflections at all nine cameras and in close inspection.
2. **Measure the cold path on a real connection.** The dirt floor, oak and skyline account for 9.74 MB combined. Test HTTP caching and lossless compression against decoded reference pixels. Keep the source artwork, color space and dimensions. The local run excludes network latency and streaming music.
3. **Stress a long career.** The image cache limits count. A plan can cost much more than a part icon. Track decoded image memory, pending reads, encode time and save duration after many unique designs and stock changes. If encoding shows up in the trace, move PNG conversion off the main thread and use a byte budget. Check that returning to a saved piece still displays its own mark.

## Reproduce the comparison

From `by-the-sword/`, run `npm ci`, `npm run build` and `python -m http.server 3000 -d dist`. In a second terminal run `node performance.cjs`. For an earlier build, serve its frozen `dist/` on port 3001 and run `LEGACY_FORGE=1 MAKERS_URL=http://127.0.0.1:3001 node performance.cjs` with the same script. Set `CHROMIUM_PATH` if needed. Use `HEADED=1` on the laptop, keep the tab visible and check the reported renderer. The script uses a fresh browser profile, independent of player saves.

The [benchmark](../performance.cjs) repeats a Smithing 12 save with five swords and five daggers, ten engraved guards and the same seeded scenery. It uses the title's Load Game flow, Windowed mode, muted sound and Performance graphics. Entry runs from selecting the autosave to removal of the title screen. Transfer totals cover resources through entry, excluding the HTML document. The first visit uses a fresh browser cache. Three reloads warm the HTTP cache and recreate the scene.

The route goes from the gate to Trade, Forge and Display by the journal. The return to Forge is separate to catch work deferred from Display. A burst of four part selections exercises fast navigation. The Tier I control uses real animation frames and synthetic input times, six strikes 600 ms apart, a 3,760 ms quench and three 1,600 ms passes with a turn at 800 ms. The script checks all three scores, stamina, the workshop clock, page errors and background draws during timed work. It measures frame delivery and scoring, without measuring physical input latency.

The test host ran Debian 13, Chromium 156.0.8078.79, WebGL 2 through ANGLE SwiftShader and a Xeon Platinum 8370C at 2.80 GHz with a four-CPU quota and 16 GiB memory limit. The viewport was 1280 × 720 at DPR 1. The existing software cap produced a **683 × 351** workshop buffer. Local HTTP and shared cloud CPU timing cannot predict cold downloads or frame rates on the player's laptop.
