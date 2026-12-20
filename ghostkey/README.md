# Ghostkey

A blackout cuts Earth off from a lunar colony. Nyx has a radio, the player has a Python terminal, and the relief crews need working software.

## Play

Run this command from the Musings repository root and visit [Ghostkey](http://127.0.0.1:4173/ghostkey/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

The game is static. It needs HTTP for ES modules, the Web Worker and the bundled Python runtime. There is no build step or CDN requirement.

- Write code, then use **Run code** or Ctrl/Command + Enter. Tab inserts four spaces. Shift + Tab moves focus out of the editor.
- Click the trace timer for the rules or untimed play. The first edit or run starts the clock. Finishing on time earns 40% extra credits. An expired trace still pays the base reward. Opening a menu, running code or hiding the tab pauses the clock.
- Use the mission map to revisit any completed node. The first six fast tracks use separate challenges. Later fast tracks go straight to an independent build. The finale requires all three objectives.
- The **Toolkit** holds notes, a scratchpad and archived scripts. **Save / Load** lets you back up progress to a key or import one on another device. This version also reads original Ghostkey saves. Contract-board players start at node 07 with their economy intact.
- Only run code you understand. Programs run in Pyodide in a browser worker. The simulated files live in memory. The worker has browser APIs and is not a security sandbox for untrusted scripts.

## Campaign

| Act | Nodes | What the player does |
|---|---|---|
| Blackout | 01–06 | Wake a relay, route messages and build a growing script with strings, conditions, loops and lists. |
| Floodline | 07–12 | Clean cargo labels, calculate trips, write functions, reconcile inventory and deduplicate passenger lists. |
| Liftoff | 13–18 | Prioritize orders, debug corrupt readings, extract alarms from files, parse CSV and JSON, and join records. |
| Moonfall | 19–24 | Batch process logs, compare timestamps, traverse recorded API pages, catch regressions and ship a command-line program. |

The guided route contains 78 objectives. The first act opens 15 optional contracts, six fixers and a market with three programmable tools. Rapid response calls vary the inputs and rules, adding new job types after nodes 06, 08, 11, 14, 16 and 18. Each consecutive on-time call adds 50 credits to the next bonus, up to 250 extra.

### The Lunar Vault

Download your own `dispatch.py`, `requests.csv` and `stock.json` together from the end screen or Toolkit. In that directory, run

```sh
python3 dispatch.py requests.csv stock.json plan.json
```

The supplied data should produce this plan, regardless of JSON spacing.

```json
[
  {"zone": "NORTH", "units": 6},
  {"zone": "BAY, A", "units": 2}
]
```

For a transfer exercise, change the stock levels, add a repeated outpost with a different spelling case, or substitute a new CSV with the columns reversed. Predict the output before running the program again.

## Development

- `levels/lessons.json` contains the cumulative boot sequence. `levels/campaign.js` defines the field missions, input fixtures and expected results. `levels/radio.js` supplies Nyx's responses.
- `levels/contracts.json` and `levels/calls.js` define the optional jobs and repeatable rescue calls.
- `game.js` runs the campaign and economy. `progress.js` owns save migration and portable keys. `scene.js` and `ui.js` draw the scene and editor.
- `engine.js` restarts a stuck worker after five seconds. `worker.js` loads local Pyodide. `runner.py` uses fresh namespaces and temporary working directories for examples, captures diagnostics, and checks return values, stdout, generated files or simulation state. The interpreter itself is reused across runs.
- Runtime sources and license information are in `vendor/pyodide/`. The fonts in `fonts/` are Latin subsets from Fontsource with their licenses.

### Browser tests

With Node 22.12+ or 24, Playwright and Chromium available, keep the local server running and execute from the repository root

```sh
node ghostkey/tests/play.cjs
node ghostkey/tests/calls.cjs
```

Set `GHOSTKEY_URL` to use a different server or `CHROME` to select a Chromium executable. The first suite plays all 24 nodes, exercises contracts, checks deliberately bad submissions and tests timeout recovery and older saves. The second checks generated calls, timers, mobile layout and portable progress. Test programs in `tests/solutions.cjs` are only used by the tests.
