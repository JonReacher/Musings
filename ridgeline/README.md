# Ghost Commander

[Play Ghost Commander](https://jonragland.com/ridgeline/) in a desktop browser. Lead four soldiers on a first-person alpine rescue. Download `index.html` for offline solo play and mission editing.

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

You start behind rocks above the village. Follow the trail to the right of Alpha for a view of the valley. The scout is held in the courtyard east of the chapel.

**Bring a teammate.** Send a pair into the courtyard with **Move here** or **Infiltrate**. When you and a soldier or another leader are within 3.35 m of the scout and can reach them, press **E** or **A** once. Cover the scout for two seconds. If someone goes down or moves away, revive or regroup and try again. The other pair can watch the road, suppress a position or hold fire for a quiet rescue.

Escort the scout to the green extraction circle. Stay in the circle together for 1.5 seconds. A second leader can take over the escort by interacting with the scout. Custom missions keep their existing one-person release.

**Lead moving targets.** Rounds travel at 800 m/s and drop under gravity. At 100 m, a guard running across your view at 4 m/s moves half a metre before a round arrives. Guards have to see you, turn and settle their aim. Breaking sight interrupts them. Both sides can duck behind cover under fire.

### Controls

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

### Plan a route

1. Open the map with **Tab** or **View**. Select Pair 1 and give **Hold position** if you want them stationary while you plan.
2. **Shift-click** or press **X** at each stop. You can also choose **Add waypoint** on the wheel. Plan up to six stops per pair. Alpha’s pins are mint and Bravo’s are blue. Dashed lines show plans. The pair keeps its current orders until you send it.
3. Choose **Move route**, press **R** on the map or click the left stick. The pair follows the solid line, clears each pin on arrival and holds at the end. **Pause route** keeps the remaining stops. **Hold position** cancels them.
4. To change your plan, use **Undo last** (also **Backspace** on the map) or **Clear draft**. **Move here** sends the pair straight to a marker and leaves its draft intact.

For a coordinated start, choose **Stand by** and then **Move route**. This freezes a copy of the route. Either leader can choose **Execute** to send all staged orders together. Drafts stay put. **Cancel standby** removes the staged order.

On Xbox, move the map cursor with the left stick, press **A** for the selected tool and **Y** to cycle tools. The D-pad still selects pairs, changes the fire rule and toggles hold or follow. Existing custom wheels are preserved. Select **Use defaults** in the wheel editor to try the new quick orders.

## Make a mission

Open **Mission Editor**. Edit the village or start a new map, place the start markers, prisoner and extraction, then add cover, patrols and trails. Playtest and return to the editor through the field menu. Save locally to make a mission available in the solo and host selectors. Export JSON to back up or share it. Maps use a fixed 160 m square landscape and a rescue objective. Buildings provide exterior cover.

## Graphics

If WebGL freezes or the picture gets blurry while turning, open the game with `?profile=laptop`. This selects **High · Fast**, **Software** and **Adaptive resolution**. It skips WebGL entirely. At 16:9 the WebAssembly renderer starts at 896 × 504, then adjusts the picture using the cost of redrawing the scene in motion. On supported browsers a second thread helps draw the same frame. The HUD stays at display resolution.

For a fixed-resolution comparison, open `?profile=native`. It selects **High · Fast** and **Automatic** with adaptation off. Both renderers allow up to 1920 × 1080 pixels. The game preserves the window aspect ratio and keeps the same resolution if WebGL stalls. Both trial links show FPS and leave your saved preferences intact unless you explicitly change an option.

**High** keeps more detailed shading in WebGL and allows up to 720p in Software. **Balanced** with adaptation enabled trades resolution for frame rate. **Performance** also reduces vegetation range and shadow detail. Selecting **WebGL 2** with adaptation off forces WebGL even when the browser emulates it. Renderer changes apply on your next deployment.

From the main menu, open **Settings**, then **Run 60 s benchmark**. Let the route finish with the tab in front. Choose **Copy results** or **Save JSON**. **Camera views** opens the three fixed inspection angles. Use **Hide UI** and click anywhere to restore the controls. During play press **F3**, stand still for a few seconds, then walk, turn and aim. The overlay compares the two rates using the last 15 seconds of play. Counts in parentheses show how many frames went into each rate.

To compare builds, use the same viewport, renderer, quality and adaptation settings in fresh tabs. Check **Moving or aiming**, **Slowest 10 s** and the median resolution alongside the overall FPS. The report says when WebGL switched to Software and names the driver if the browser exposes it. To keep the pixel count fixed, select **Software** and turn adaptation off in both builds.

In an editor playtest, pause and choose **Save stats** to download performance data for the current map. The report includes recent frame times and approximate camera positions so you can revisit expensive views. It stays on your device.

## Build and measure

From `ridgeline/` with Node 24, run `npm ci`, `npm test` and `npm run build`. The generated `index.html` contains the game and its assets. The separate QA build is local only.

For the browser checks, run `npm run test:browser` with Playwright and Chromium installed. The suite covers mouse and Xbox controls, both renderers, co-op, the editor and a scripted rescue. Use `npm run benchmark -- --min-fps 30` for a real-time 60-second run of the packaged game.

See the [performance audit](PERFORMANCE.md) for results, test commands and limits. Artwork and character sources are listed in [the asset credits](assets/CREDITS.txt).

## Character credits

Ghost Commander field uniform

Based on the character supplied at https://jonragland.com/browser-game-character/browser-game-character.glb
MakeHuman and MPFB body, CC0. Original idle. Walk and run adapted from Adobe Mixamo motion via Three.js Soldier.glb.
https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html

M_Swimming_trunks_01 by Mindfront (Sweden), http://www.makehumancommunity.org/node/329
Licensed under CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
Originally fitted, recolored, converted and rigged. Ghost Commander refits this clothing as the upper section of the cargo trousers, simplifies its geometry, remaps weights and adds camouflage.
The field uniform adds boots, armor, clothing, equipment and a carbine. The adapted rig includes new ready, kneeling, aiming and movement poses.
