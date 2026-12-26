# Earthshift · Lunar Relay 09

[Play in your browser](https://jonragland.com/earthshift/) · [Field card and survey map](Earthshift-Field-Card.pdf)

The last crew left the relay on standby. Restore power and air, reconnect the station to Earth and decide what the next crew will find in the last bay. Once the relay is running, head back to the service dock and try the transfer lock.

## First shift

Choose **Begin shift**. Look down and a little left, aim at a gray patch on the deck and press **2** to equip the vacuum. Click once and hold your aim until the motor stops.

- Walk with **WASD** and look with the mouse or arrow keys. Press **E** to pick the right tool, then press it again to use the tool.
- Open the tool case with **Tab**, check your work order and radio with **J**, or press **H** for a bearing. Press **F1** for the field manual, including gamepad and touch controls.
- The game saves in this browser on this site. To move a shift to another machine or site, use **Settings → Saves → Save a copy** on the original device and **Load file** on the new one.
- Use a current browser with WebGL 2, WebAssembly and hardware acceleration. Start with **Adaptive** graphics. For a slower laptop, try **Eco** and a **480p** render limit.

## Build and test

GitHub Pages serves the checked-in `index.html` directly. It contains the game, its two WebAssembly modules, artwork, fonts and audio. No installation or network requests for game assets are required after the page loads.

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

The tests rebuild the release and a separate local test page, exercise the controls, saves and audio, and play both station routes. To use an existing Chromium installation, set `CHROMIUM_PATH` and skip the browser install. Commit the rebuilt `index.html` with source changes. Temporary build outputs stay in `build/`.

Inter, DM Mono, Barlow Condensed and Caveat are distributed under the SIL Open Font License. Notices are in `assets/`, `web/assets/` and the single-file game. The voice of Lin and the landing score were generated with OpenAI Sound for Earthshift.
