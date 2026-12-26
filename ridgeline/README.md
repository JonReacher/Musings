# Ridgeline

[Play Ridgeline](https://jonragland.com/ridgeline/) in a desktop browser. Lead four soldiers on a first-person alpine rescue. Download `index.html` for offline solo play and mission editing.

## Play with an Xbox controller

Connect the controller by USB or Bluetooth. With the game tab active, press **Y** on the title screen to open Controls. Use the **D-pad** or **left stick** to navigate, **A** to select, **B** to go back and the **right stick** to scroll. In Settings, use left and right to adjust stick sensitivity and the dead zone. Raise the dead zone if your view drifts.

You can switch between controller and keyboard during a mission. If the active pad disconnects, solo play pauses. In co-op the field menu opens and the mission continues. Reconnect and press **Menu** to resume. If controller access is unavailable, open the game directly in a browser that supports the Gamepad API.

## Play with one partner

1. Choose **Online co-op** then **Create lobby**. Share your private invitation link or eight-character code directly with your partner.
2. Your partner opens the invite or chooses **Online co-op**, enters the code and requests to join.
3. Compare the four digits with your partner before you approve. The room accepts two players and has no public list.
4. Choose the mission and difficulty. The guest selects **Ready**, then the host deploys. On a controller, use the sticks immediately. For mouse look, click the game.

If direct connections are blocked, open the [relay-enabled version](https://ridgeline-coop.congenialhoney8.chatgpt.site/), choose **Host via site relay** and share the new invitation. Relay rooms temporarily store callsigns and game messages. Inactive rooms expire after 45 seconds and are removed on the next room creation.

Keep the host tab open and active. The game continues while online menus are open. For a dropped guest, request the same code again. PeerJS introduces browsers and WebRTC carries game data. Manual pairing can help when the signaling service is unavailable. Some networks block WebRTC. Only share connection details with trusted people. Peer connections may expose your network address to the other player.

## First Light

A scout is held east of the chapel. Use cover, observe patrols and bring the scout to the green extraction circle. One leader must stay in the zone with the prisoner for 1.5 seconds. To trade escort duties, the other leader can interact with the prisoner.

| Action | Mouse and keyboard | Xbox |
|---|---|---|
| Move and look | WASD and mouse | Left and right sticks |
| Aim and fire | Right and left click | LT and RT |
| Crouch and sprint | C and Shift | B and press LS |
| Reload and interact | R and E | X and A |
| Orders | Q | LB |
| All four, pair 1 or pair 2 | 1, 2, 3 | D-pad left or right |
| Hold or follow | H | D-pad down |
| Change fire rule | T | D-pad up |
| Mark | F | RB |
| Map | Tab | View |
| Execute staged orders | G | Y |
| Pause or field menu | Esc or P | Menu |

Aim first, hold the wheel button, point with the mouse or right stick, then release. A tap keeps the wheel open. Use R or Y to cycle pages. Switch pairs with the scroll wheel or D-pad. Use the Command Wheel menu to assign any order to any slot, swap by dragging, or apply a preset. Each browser stores its own layout.

On the tactical map, click to order a move and Shift-click to append up to six stops per pair. On Xbox, use LS to point, A to order, X to append and Y to cycle. The D-pad still selects pairs, changes the fire rule and toggles hold or follow. For a coordinated maneuver, choose **Stand by** before your next order. When both players are ready, either can use **Execute**.

## Make a mission

Open **Mission Editor**. Edit the village or start a new map, place the start markers, prisoner and extraction, then add cover, patrols and trails. Playtest and return to the editor through the field menu. Save locally to make a mission available in the solo and host selectors. Export JSON to back up or share it. Maps use a fixed 160 m square landscape and a rescue objective. Buildings provide exterior cover.

## Graphics

For the demo, leave **Renderer** on **Automatic** and **Adaptive resolution** enabled. Start on **Balanced**. The game detects software WebGL drivers and can recover from sustained rendering stalls during a mission. Forcing **WebGL 2** with adaptation off disables that safeguard and can be very slow without hardware acceleration. Choose **Performance** for reduced vegetation range, shadow resolution and effect cost. **High** allows up to 1080p in WebGL. The software fallback has a separate, lower pixel budget. Renderer changes apply on your next deployment.

From the main menu, open **Settings**, then **Run 60 s benchmark**. Let the route finish with the tab in front. Choose **Copy results** or **Save JSON**. **Camera views** opens the three fixed inspection angles. Use **Hide UI** and click anywhere to restore the controls. Press **F3** for diagnostics during play.

In an editor playtest, pause and choose **Save stats** to download performance data for the current map. The report includes recent frame times and approximate camera positions so you can revisit expensive views. It stays on your device.

## Build and measure

From `ridgeline/` with Node 24, run `npm ci`, `npm test` and `npm run build`. The generated `index.html` contains the game and its assets. The separate QA build is local only.

For a controller check, run `npm run build:qa` and `node tests/gamepad-browser.mjs` with Chromium installed. The test simulates Xbox input through a short rescue, including controller loss and reconnection.

See the [performance audit](PERFORMANCE.md) for results, test commands and limits. Artwork and character sources are listed in [the asset credits](assets/CREDITS.txt).

## Character credits

Ridgeline field uniform

Based on the character supplied at https://jonragland.com/browser-game-character/browser-game-character.glb
MakeHuman and MPFB body, CC0. Original idle. Walk and run adapted from Adobe Mixamo motion via Three.js Soldier.glb.
https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html

M_Swimming_trunks_01 by Mindfront (Sweden), http://www.makehumancommunity.org/node/329
Licensed under CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
Originally fitted, recolored, converted and rigged. Ridgeline refits this clothing as the upper section of the cargo trousers, simplifies its geometry, remaps weights and adds camouflage.
The field uniform adds boots, armor, clothing, equipment and a carbine. The adapted rig includes new ready, kneeling, aiming and movement poses.
