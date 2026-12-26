# Ghost Commander

[Play Ghost Commander](https://jonragland.com/ridgeline/) in a desktop browser. Lead four soldiers on a first-person alpine rescue. Download `index.html` for offline solo play and mission editing.

## Play with an Xbox controller

Connect the controller by USB or Bluetooth. With the game tab active, press **Y** on the title screen to open Controls. Use the **D-pad** or **left stick** to navigate, **A** to select, **B** to go back and the **right stick** to scroll. In Settings, use left and right to adjust stick sensitivity and the dead zone. Raise the dead zone if your view drifts.

**Try a split advance.** Press **D-pad left** for Pair 1. Aim at the trail and **click the right stick** to send them to the spot shown. Press **D-pad right** for Pair 2 and **down** to hold the ridge. Press right again to command all four. The arrows on the squad cards show which pair each direction selects.

The quick-order prompt shows the recipient, action and range before you press. Aim at a visible casualty to send a medic. Aim at a guard to focus fire. If either selected pair has **Hold fire** or **On my shot**, or nobody has a shot, the order changes to **Watch guard**. Aim at sky or blocked terrain and the prompt explains why the squad cannot move there. **RB** still marks a target without ordering an attack.

**Settings → Squad orders** lets you swap quick order and mark in the field, restore cycling with the D-pad, require explicit wheel confirmation, disable solo slow time, or adjust vibration. Vibration depends on the controller and browser. See the [controller design notes and playtest checklist](XBOX_COMMANDS.md).

You can switch between controller and keyboard during a mission. If the active pad disconnects, solo play pauses. In co-op the field menu opens and the mission continues. Reconnect and press **Menu** to resume. If controller access is unavailable, open the game directly in a browser that supports the Gamepad API.

## Play with one partner

1. Both leaders should load the same build. Choose **Online co-op** then **Create lobby**. Share your private invitation link or eight-character code directly with your partner.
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
| Quick order in the field | — | Press RS |
| Orders | Q | LB |
| Pair 1 or Pair 2 | 2 or 3 | D-pad left or right |
| All four | 1 | Repeat the selected direction |
| Hold or follow | H | D-pad down |
| Change fire rule | T | D-pad up |
| Mark | F | RB |
| Map | Tab | View |
| Stage highlighted order | Choose Stand by first | RB on the wheel |
| Execute staged orders | G | Y in the field |
| Pause or field menu | Esc or P | Menu |

### Command wheel

Aim first. Opening the wheel captures that target. Solo play runs at quarter speed while the wheel is open by default. Co-op stays live.

- **Hold and release.** Hold **LB**, point with the right stick, then release **LB**. Flick out and back on a category with three dots to open it. For example, on the default wheel, hold LB, flick right and center, then point down and release LB for **Hold fire**.
- **Tap and confirm.** Tap **LB** to keep the wheel open. Point with the right stick or step through all eight slots with **D-pad up/down**. The selection stays highlighted as you move your thumb to **A**. Press **A** or **LB** to select, **B** to go back or cancel, and **Y** to change pages.
- **Change recipients.** On the wheel, flick the left stick left for Pair 1, right for Pair 2 or up for all four. The D-pad still selects pairs. If a stick was already turning or moving when you opened the wheel, center it before pointing.
- **Stage an order.** Press **RB** when the Stage prompt appears. The order waits while you set up the other pair. In the field, **Y** executes all staged orders for both leaders. Use **Coordination → Cancel standby** to discard the selected plan.

On keyboard, hold **Q**, point with the mouse and release, or tap **Q** and click. **R** changes pages and the scroll wheel switches recipients. Open **Command Wheel** or press **X** on the Xbox wheel to reassign slots and apply presets. Existing layouts are preserved.

### Plan a route

1. Open the map with **Tab** or **View**. Select Pair 1 and give **Hold position** if you want them stationary while you plan.
2. **Shift-click** or press **X** at each stop. You can also choose **Add waypoint** on the wheel. Plan up to six stops per pair. Alpha’s pins are mint and Bravo’s are blue. Dashed lines show plans. The pair keeps its current orders until you send it.
3. Choose **Move route**, press **R** on the map or click the left stick. The pair follows the solid line, clears each pin on arrival and holds at the end. **Pause route** keeps the remaining stops. **Hold position** cancels them.
4. To change your plan, choose **Undo last** (**Backspace** or press **RS** on the map) or **Clear draft**. **Move here** sends the pair straight to a marker and leaves its draft intact.

For a coordinated start, highlight **Move route** on the wheel and press **RB**, or choose **Stand by** then **Move route**. This freezes a copy of the route. Either leader can choose **Execute** to send all staged orders together. Editing a draft after staging keeps the new draft separate. **Cancel standby** removes the staged order.

On Xbox, move the map cursor with the left stick and fine-tune it with the right. **LT** and **RT** step through tools in either direction. **Y** also advances to the next tool. **A** uses the selected tool, **RB** marks and **LB** opens all orders at the cursor. The D-pad still selects pairs, changes the fire rule and toggles hold or follow. Press **View** or **B** to close the map.

## Make a mission

Open **Mission Editor**. Edit the village or start a new map, place the start markers, prisoner and extraction, then add cover, patrols and trails. Playtest and return to the editor through the field menu. Save locally to make a mission available in the solo and host selectors. Export JSON to back up or share it. Maps use a fixed 160 m square landscape and a rescue objective. Buildings provide exterior cover.

## Graphics

For the demo, leave **Renderer** on **Automatic** and **Adaptive resolution** enabled. Start on **Balanced**. The game detects software WebGL drivers and can recover from sustained rendering stalls during a mission. Forcing **WebGL 2** with adaptation off disables that safeguard and can be very slow without hardware acceleration. Choose **Performance** for reduced vegetation range, shadow resolution and effect cost. **High** allows up to 1080p in WebGL. The software fallback has a separate, lower pixel budget. Renderer changes apply on your next deployment.

From the main menu, open **Settings**, then **Run 60 s benchmark**. Let the route finish with the tab in front. Choose **Copy results** or **Save JSON**. **Camera views** opens the three fixed inspection angles. Use **Hide UI** and click anywhere to restore the controls. Press **F3** for diagnostics during play.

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
