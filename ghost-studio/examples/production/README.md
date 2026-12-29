# Three missions made with Level CLI

All three missions are editable version 5 files. They are separate from the default Commander mission list. Import a mission JSON in Studio or Commander. Use the recipe to create a fresh variant. [Production guide](../../AGENTS.md)

| Mission and source | Deployment | Representative views |
| --- | --- | --- |
| [Orchard Crossroads](missions/crossroads.json) · [recipe](recipes/crossroads.json) | Enter Varenne along the orchard road. Search the square, split up to take the two pickets and regroup at the culvert. Midnight Bells is an alternate night defense. | [Aerial](crossroads/day-aerial.png) · [Square](crossroads/day-objective-1.png) · [Night](crossroads/night-objective-1.png) |
| [Kestrel Gap](missions/summit.json) · [recipe](recipes/summit.json) | Climb a graded switchback between cliffs. Recover the codes, interrupt the uplink at the summit and descend the western ridge in fog. | [Switchback](summit/day-aerial.png) · [Relay](summit/day-objective-2.png) |
| [Freight Lock](missions/freight.json) · [recipe](recipes/freight.json) | Search the dispatch desk, disable the carrier by the loading bay and guard the customs road before extraction. | [Carrier](freight/night-objective-2.png) · [Tank farm](freight/night-street.png) |

## Recorded production run

The same Node 24 process generated all three from JSON. Times exclude process startup and disk writes. Each exported file passed static checks with zero errors and zero warnings. All fit the co-op manifest limit. [Batch results](build.json)

| Mission | Side | Assets | High model triangle estimate | Build | Static scan | Editable bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Orchard Crossroads | 512 m | 1,657 | 1,247,324 | 978 ms | 524 ms | 185,954 |
| Kestrel Gap | 224 m | 721 | 382,886 | 505 ms | 143 ms | 95,226 |
| Freight Lock | 224 m | 669 | 1,009,553 | 275 ms | 236 ms | 52,952 |

The first pass placed the carrier 12.81 m from the disable location, outside Commander's 12 m limit. Moving the interaction marker fixed it. Increasing the town pad, grading the road and smoothing a shortcut across the pass removed door and route slope findings. The recipes include those revisions.

## Browser and gameplay evidence

Each Studio import passed a rename, undo, export and parsed equality check. Commander launched the authored scenario, drew visible terrain and scenery and responded to an opening search. No JavaScript or rendering errors surfaced. Crossroads used two squads in the local host simulation. Its second run overrides the same operation to night. The other runs used one squad.

| Run | First ready | Mean frame | p95 frame | Average rendered triangles | Rasterizer Wasm |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Crossroads, authored daylight with dusk exposure](crossroads/smoke.json) | 10.09 s | 278 ms | 497 ms | 573,720 | 111 MiB |
| Crossroads, night comparison | 6.53 s | 266 ms | 349 ms | 574,932 | 140 MiB |
| [Kestrel Gap](summit/smoke.json) | 5.14 s | 152 ms | 312 ms | 301,262 | 87 MiB |
| [Freight Lock](freight/smoke.json) | 17.40 s | 225 ms | 505 ms | 363,727 | 115 MiB |

These short samples use headless Chromium, native 1920 × 1080, High assets, software SIMD and eight turning frames. Other browser regressions were running concurrently on the shared four-CPU Linux environment. The renderer times are high and depend on load. Wasm values cover one rasterizer memory, excluding browser and GPU overhead. Recheck on target hardware before judging frame rate. The smoke tests position a leader at the initial task for one interaction.

Separate [controlled walks](walks.json) reached victory in all four operations, each in solo and two-squad modes. The simulation used Commander pathfinding, leader movement, interactions and friendly AI with hostile slots disabled. This covers the selected branch, including optional tasks, sabotage and joint extraction. It leaves combat balance, other seeds and peer networking to separate tests.

The [two-profile tests](peers.json) also passed. The host sent Crossroads in 27 chunks, Kestrel Gap in 15 and Freight Lock in 7. Each fresh guest received the same mission and scenario. Both clients agreed on actor and objective state after deployment and an acknowledged Bravo input. These tests use the real Commander lobby and packet code with an in-memory ordered channel. They leave remote signaling, internet latency and WebRTC transport untested.

The smoke reports record all 31 captures. Seven representative PNGs are checked in. The aerial and street camera choices were refined after reviewing the first captures. The final camera poses are included in the reports. Repeat the commands below to capture the entire set.

## Reproduce from the repository root

```sh
node ghost-studio/level.mjs batch ghost-studio/examples/production/recipes/*.json -o generated
node --test ghost-studio/test-production*.mjs
npm --prefix ridgeline run build:qa
python3 ghost-studio/headless/browser.py generated/crossroads.json --coop --interact --time both --out review/crossroads
python3 ghost-studio/headless/browser.py generated/summit.json --interact --out review/summit
python3 ghost-studio/headless/browser.py generated/freight.json --interact --out review/freight
for file in generated/*.json; do node ridgeline/tests/check-mission-coop.mjs "$file" || exit 1; done
```

## Reusable level request

> Read ghost-studio/AGENTS.md. Use the documented Level CLI to build a 512 m European farming valley with a bombed village, two military outposts and forested approaches. Design a three-stage cooperative operation at dusk. Preserve hand edits, resolve validation findings and run solo and two-squad walks. Inspect the tactical map, spawn, street, aerial and objective views, refine the recipe, then verify the final export in Studio and Commander. Return the source, mission, selected screenshots, measured costs and limitations. Leave the roster unchanged unless I request integration.
