# Ghost Commander Story Mode · Prompt 1

Session A built `story-mode/01-foundation` from `ce501ad` for [PR #127](https://github.com/JonReacher/Musings/pull/127). Contract `33c865b`, implementation and tests `d8dcef7`. Prompt 1 covers the shared runtime, Studio compatibility and Relay Station fixture. Session B owns Prompt 2, the production Cinder Lane map, its mission configuration and recordings. Bring merged main into that branch before integrating. Regenerate both HTML files from source after integration.

## Play Last dispatch

Import `ridgeline/tests/fixtures/story.json` in Commander’s **Mission editor**, save it and return to **Solo mission** or host **Online co-op**. Choose **Relay Station · Dispatch**, **Last dispatch**, seed 42. Enable Radio captions for timed transcripts. Check the field terminals along the north road. Press E or Xbox A on foot within 3.35 m and stay in sight through the search. Either commander can recover the log. Gather the standing leaders beside the truck past the northern barriers within 4.8 m of the exit for the authored duration. The battle to the west can end first.

Open **Captain’s notebook** from the field menu (P, Esc or Xbox Menu) or debrief. Use arrows or D-pad, Enter or A for Older and Newer, and Esc or B to return. Solo pauses. Co-op keeps running. Orders, received reports and collected material are shared. Page position stays local.

For a regression pass, search the desk by the southern entrance before the required log, then skip it on replay. Only the first run should contain the carbon copy. Retry a failed solo extraction to restore the stage boundary. In co-op let Bravo search, reconnect a fresh guest to the suspended host, then leave together. Roll another seed to change the deployment. Index 0 plays standalone Territorial Supremacy.

## Contract for Session B

- Keep the existing **v5 Operations** file with `deployment:{index:1,seed:42}`. Add the normal v4 top-level `battlefield` and its `territory`. Every operation sharing this battlefield must opt in with `story:{}`. With territory use `posts:[]`, `support:1`, `vehicles:"all"` so armies own the force budget. Keep both outdoor starts and clear space for jeep parking and departure. Keep the classic map available.
- Start with the Level CLI recipe below or `createOperation(map,'raid')`. Set `brief` to known orders with landmark directions for search and exit (1–140 characters). Set the ordinary operation `exit` zone. Use unconditional All stages with required `search` before a final required `extract`. A search marked `optional:true` can be missed when its stage advances. Keep territory outside the goal list.
- Every Story search gets `intel:{title,source,text}` (single lines of at most 64/48/320 characters). In the mission file use `at:{x,z,radius:0,alternates:[{x,z,radius:0},...]}`. The base counts. Add 3–4 alternates for 4–5 sites, up to 7 alternates total. Omit `other` with a list. In a Level recipe use `at:{at:[x,z],alternates:[[x,z],[x,z],[x,z]]}`. Place ordinary desk props beside open interaction points, leave 1.5 m clear in front, separate candidate centers by at least 1 m and simultaneous tasks by 5 m. Only one candidate becomes interactive. Use the CLI or JSON for the new fields. Studio preserves them without a dedicated Story form.
- Optional `story.radio` keys are `briefing`, `context`, `recovered`, `request`, `won`, `lost`, `draw`. Each value is `{text,source?,clip?}` (one line, max 320/48/64). Generic orders and recovery have defaults. Context defaults to `brief`. An authored request fires once on enemy superiority in a live battle. Outcomes describe territorial control only. Clip IDs use letters, digits, dot, underscore or hyphen. Keep URLs and audio bytes out of mission files.
- For a recorded line, import its local MP3 into `ridgeline/src/story-clips.js` and map the symbolic ID to that import, e.g. `export const storyClips={'intel.brief':brief}`. The registry ships empty in Prompt 1. Entries remain readable without sound. `sound.js` uses existing radio spacing, volume, ducking and captions, skipping expired requests and old messages on rejoin.

## Runtime audit

Paths below are under `ridgeline/src/` unless noted.

- `world.js`, `operation-plan.js`, `operation-format.js` and `operation-layout.js` validate every candidate and resolve one per search on the existing seed stream. `deploymentWorld` keeps unselected positions out of the live plan. Old v5 battlefield metadata stays inert. `editor-state.js`, `ghost-studio/src/{editor,battle-draft}.js` and `ghost-studio/headless/{recipe,produce,edit,validate}.mjs` handle the combined file. `jeeps.js` still parks five-seat vehicles automatically at viable starts.
- `sim.js` and `operation.js` own interactions and victory. The host sets `goal.done` on uninterrupted search, `sim.saved` when extraction opens and `sim.status` on mission completion or failure. `intel.js` retains the classic three-case rules. `inferno/territory.js` freezes `sim.territory.outcome` (won, lost or draw) and `reason` independently in Story. Reinforcements stop, deployed soldiers keep fighting. Existing `inferno/incidents.js` tasks can run and expire during withdrawal.
- `notebook.js` exposes `openNotebook`, `transmit(sim,key)` and `recordSearch(sim,goal)`. Each earned `sim.notebook` entry has `id,time,kind,title,source,text` plus optional `radio,clip,orders`. Time is mission seconds. `network.js` negotiates `story:1` for Story files and sends ordered ID/centisecond pairs alongside progress. `readNotebook` validates the history against prior entries, goal bits and territory before applying a snapshot. Both peers need the update.
- `checkpoint.js` restores the solo stage boundary including earned records, battle state and random streams. Restart clears the ledger. Co-op rejoin depends on the host retaining the run. Campaign saves are later work. `main.js` and `menu.js` handle paging. `hud.js`, `mapui.js`, `cartography.js`, `wheel.js` and `recon.js` suppress unsolicited discovery guidance while keeping player orders and pings.

## Reproduce from the repository root

Use Node 24, Chromium and the existing Python Playwright environment. The native local WebRTC test uses the optional dependency below.

```sh
npm --prefix ridgeline ci
npm --prefix ridgeline run build
npm --prefix ridgeline run build:qa
npm --prefix ridgeline test
mission=ridgeline/tests/fixtures/story.json
node ghost-studio/level.mjs inspect "$mission" --recipe-only
node ghost-studio/level.mjs verify "$mission"
node ghost-studio/level.mjs validate "$mission"
node ghost-studio/level.mjs walk "$mission"
node ghost-studio/level.mjs walk "$mission" --coop
python3 ghost-studio/headless/browser.py "$mission" --coop --interact --frames 24
node ridgeline/tests/story-browser.mjs
node ridgeline/tests/check-mission-coop.mjs "$mission"
npm install --prefix ridgeline/tests/network-runtime --ignore-scripts @roamhq/wrtc@0.10.0
node ridgeline/tests/network-live.mjs --direct --story
```

- 913 Commander tests passed including 10 Story tests. 85 Studio tests passed across Operations, files, production, validation, battle controls, intel and routes. Browser regressions covered Operations UI on WASM, JS and GPU, lobby, Xbox controls, squad radio and territorial reports.
- Solo Chromium used keyboard input and an emulated Xbox controller. Two Chromium profiles used the ordered local transport for Bravo collection and fresh-guest rejoin. A separate native WebRTC host and guest walked through Alpha evidence, Bravo recovery, battle resolution and joint extraction on one machine. Chromium could not establish local ICE here. Internet routing and physical controllers remain untested.
- Level rebuild, validation (zero warnings), controlled solo and co-op walks, Studio edit/undo/export and the interaction probe passed. The 192 m fixture has 30 props, 18 active soldiers, 23 solo or 28 co-op slots and transfers in one chunk (4,808 of 165,000 units). A separate test with 80 starting troops, 150 reserves per faction and 110 slots kept live snapshots under 15,900 characters.
- A 24-frame, 1920×1080 SIMD software rendering check measured 79.63 MiB WASM, 163,239 mean triangles, 120 draw calls and 116.82 ms mean frame time in Story. The same fixture with `--operation 0` measured 80.81 MiB, 178,435 triangles, 124 calls and 127.18 ms. This short comparison covers Relay Station only. Repeat the route, parking, co-op and performance checks on Session B’s full map and seeds.
