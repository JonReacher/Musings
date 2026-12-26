# Earthshift · Lunar Relay 09

[Play in your browser](https://jonragland.com/earthshift/) · [Field card and survey map](Earthshift-Field-Card.pdf)

The last crew left Relay 09 on standby. You’re alone with a tool case, four bays of aging equipment and a station full of instruments. The next crew is counting on a working relay.

## Controls

Use a desktop browser with WebGL 2, WebAssembly and hardware acceleration. The terminal accepts mouse clicks, arrow keys and Enter, or a standard gamepad. If mouse capture is unavailable, drag to look. The terminal’s **Settings** pages include drag mode, signal interference and render limits.

| Action | Keyboard and mouse | Standard gamepad |
| --- | --- | --- |
| Walk / look | WASD / mouse or arrow keys | Left stick / right stick |
| Run / crouch | Hold Shift / C or Ctrl | Click left stick / right stick |
| Use, pick up, trigger | Left click, E or Space | RT |
| Focus / sight | Hold right mouse or Z | LT |
| Lamp / scanner | F / Q | Y / X |
| Tool case | Tab or I | View |
| Select slot / cycle | 1–6 / wheel | D-pad left or right, LB or RB |
| Stow tool | R | B |
| Change spent pack | X | A |
| Move item in case | X to lift or set down | X to lift or set down |
| Camera / zoom | P / wheel or − and = | D-pad down / LB or RB |
| Survey chart | J | D-pad up |
| Pause / return | K or Esc | Menu / B on terminal |

Click the game to recapture the mouse. A browser may reserve Esc for releasing the pointer. K always works from the main view. F11 toggles fullscreen and M toggles sound. The field card lists vehicle and receiver controls.

## Shift files

Progress stays in this browser on this site. Use **Shift files** on the terminal to export a local copy or preview an import. The current format preserves equipment, individual cleaned filter folds, the rover trail and a pinned print. Earlier browser shifts and the original Windows `relay09.dat` are accepted. Reloading resumes in a clear aisle or at the saved surface position. Brief interruptions such as switching tabs keep the current view.

## Design

Keep every player-facing display on a physical object in the scene. The terminal, case, labels, dials, sensors and viewfinders are part of the equipment. No narrator, HUD, floating prompts, task overlays or automatic tool choice. Give the player measurements, ratings and observable consequences. Leave diagnosis and procedure to the player.

## Build and test

GitHub Pages serves the checked-in `index.html` directly. Both WebAssembly modules, artwork, fonts and audio are embedded. The game makes no asset requests after loading.

The browser edition comes from [Kai-stuff at 09d4952](https://github.com/JonReacher/Kai-stuff/tree/09d4952e69711bd597dbed9402eef548632e9ae2/games/earthshift). This folder contains the source needed to rebuild it independently. The station simulation is in `src/`. The web renderer, surface expedition, controls and tests are in `web/`. Edit `web/template.html` for markup changes.

From `earthshift/`, run the following with Python 3 in a virtual environment. Only the test suite needs Node.js 20+ and Chromium.

```sh
python3 -m pip install ziglang==0.14.1
python3 web/build.py
cd web
npm ci
npx playwright install chromium
npm test
```

Set `CHROMIUM_PATH` to use an existing Chromium installation and skip the browser install. The suite rebuilds the release and a separate local test page. It exercises both station routes, equipment, saves, controls, optics, graphics recovery and audio. After the tests, `node test/routes.cjs --capture` and `node test/optics.cjs --capture` save renders for inspection under `build/`. Commit the rebuilt `index.html` with source changes.

Inter, DM Mono, Barlow Condensed and Caveat are distributed under the SIL Open Font License. Notices are in `assets/`, `web/assets/` and the single-file game. The landing score was generated with OpenAI Sound for Earthshift.
