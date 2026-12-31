# North Gate · One terminus, two visits

[Copy the next session prompt](PROMPT.md) · [Chapter I delivery checklist](../CAMPAIGN_OPENING.md) · [Full story and spoilers](../GAZPRIMOV_STORY_MISSIONS.md) · [Ghost Studio guide](../../ghost-studio/AGENTS.md)

**North Gate is the Romanian follow-up in a playable opening.** Build it alongside Third Step in Mexico. Test both starting orders through First Light. The [opening brief](../CAMPAIGN_OPENING.md) sets the release criteria. This page covers the North Gate location and its checks.

**Ready for level design.** The campaign branch has six playable assignments. This folder contains a proposed layout, a buildable **empty field** with the night orders, and tests. The streets, assets, dawn interaction and campaign unlock still need building. Nothing here is in the roster.

**The first visit pays off one question from Night Register.** Did the bus arrive? **The return asks something of the player.** Will you open the gate for the next one?

| Visit | What the player does | Where it belongs |
| --- | --- | --- |
| 04 · End of the Line | Find Bus 17, check a shelter and leave with the carbon. Target 8–12 minutes on a first visit. | New playable Romanian assignment after Night Register. Also available independently in Solo and online co-op. |
| 16 · The Morning Service, final minute only | Recognize the empty terminus in daylight, work the crank and stand beside the lane as the bus leaves. | Reproducible local playtest on the same terrain. Reserve the full battle, campaign ending and coda for later. |

![North Gate site plan. Amber runs from the south levee to Bus 17, the farm shelter and the pump house. Blue returns from the shelter to the gate and heads north.](site-plan.svg)

The drawing is a **design aid**. Keep the lines and letters off the player's screen. North is −Z. The [recipe](starter.recipe.json) gives positions as [x, z] in metres. Move them together with scenery as playtests dictate. Keep one clear view across the road that includes the clock, the striped arm and the bus. Photograph that view twice.

## First playable night

Open [the actual register](../missions/cinder-story.json) before writing dialogue. At 01:12, Bus 17 cleared the gate with 31 evacuees. At 01:19 the same bus cleared it empty. E. Varga signed the first pass and was already on board when her signature appeared again.

1. **Approach from the levee.** A light still burns behind the dispatch glass. Flood posts and wet tyre marks lead to the bay. A loose sign taps the pole. Leave time to see the sentry cross. Give the player a quick exposed road and a slower ditch that brings them past the crank. Allow waiting, sneaking or surviving contact. No reinforcements, territory battle, countdown or compulsory shot.
2. **A · The empty bus.** Read the 17 on the destination board. At the open front step, press Interact and stay near the fare counter for two seconds. It reads 31. The paper reel is gone. A handwritten note points east past dispatch to white doors. Let the player see empty seats through glass.
3. **An optional stop.** Between the bus and the register, a note on the dispatch desk mentions the bell cord. Put it where an inquisitive player can spot it. Skipping the office must work. The longer-term bell exchange is in the [story](../GAZPRIMOV_STORY_MISSIONS.md#the-people-the-player-comes-to-know).
4. **B · The farm kitchen.** Thirty-one bowls are drying by the stove. Three seconds at the register confirm every passenger arrived. The driver left the first slip and its punched carbon. The pen tore both sheets beneath the last letter. Varga went back to challenge the count. Nobody here knows where she is. The photograph of the audit form matters later.
5. **C · Get out.** Let the player choose between recrossing the yard and taking the field edge. A pump house northwest of the clock marks pickup. Give it an unmistakable silhouette and visible pipes. Both standing leaders gather in co-op. Only a successful extraction completes the assignment.

Keep the answer in the earned notebook entries. The reel and proof of copying belong in 15. Varga's rescue belongs in 07. The forty evacuees in Karska are a different group. Keep Six, the hearing and the explanation of the fraud out of this briefing.

## Test the return after the opening works

Reserve the sightline during layout. Once Chapter I is playable, try the reverse walk. Start in the shelter yard facing the clock, cross the forecourt past dispatch and reach the crank on foot. Use the normal remappable Interact action (default **E / Xbox A**). The player chooses when the arm rises. The bus waits until it clears, pulls away, passes the player and continues north. Keep the camera and walking controls live. It should be possible to stand at the desk and watch through the glass.

Use one source layout with a daylight test setup. Put the test entry in a Studio or QA fixture outside `ridgeline/missions/` and outside the release bundle. Document a repeatable launch command. Check a blocked lane, repeated input and restart. Prevent clipping, early success and permanent obstruction. A constrained driving path suffices. Keep room for a second fuel lane. For the later coda, the two signatures are Varga at 06:00 and the Mill Road keeper at 06:07.

**Playtest questions.** After one night visit, can a returning player find the crank without a pin? Can they point to the place they found the carbon? Can they see the bus pass? Check these sightlines at player height before adding more text.

## Build from the repository root

Use Node 24 on `campaign/gazprimov`. Check for local changes before updating. If the checkout tracks one branch, fetch that branch explicitly. Install dependencies with `npm --prefix ridgeline ci` if absent.

```sh
git status -sb
git fetch --no-tags origin refs/heads/campaign/gazprimov:refs/remotes/origin/campaign/gazprimov
git log -3 --oneline origin/campaign/gazprimov
node ridgeline/north-gate/check-orders.mjs
work=$(mktemp -d)
node ghost-studio/level.mjs build ridgeline/north-gate/starter.recipe.json -o "$work/empty.json"
```

Copy the starter to `ghost-studio/examples/north-gate/recipe.json` when starting the location. Keep a validated editable export with recipe history, selected captures and a short README alongside it. Use fresh output paths for revisions. Keep classic scenario 0 valid and separate. Its prisoner is a placeholder for that independent mode. Campaign uses **Story scenario 1**, deployment seed 17. The starter uses the existing `intel.brief` clip and written context and recovery messages. No new recordings are included.

- The Europe pack supplies ordinary scenery. Keep automatic fires and city skyline off. Use surface detail, low lighting and silhouettes to suggest recent rain. For the dawn test, override the operation's forced night as well as the map lighting. See the [time and exposure settings](../../ghost-studio/docs/production.md). Test both Basic and High with sound off.
- Studio's `barrier` is a static roadblock. Make an original bus with a readable route board and a working boom gate. Check render, collision, navigation, serialization and Studio round-trip together. Leave existing assets and maps unchanged. Test the gate and bus at full scale before filling the farm.
- For each search, leave the goal on clear ground within sight of the object. [Interaction](../src/sim.js) needs a living soldier on foot, line of sight and less than 3.35 m. Check the back of every wall. [Story orders](../src/operation-format.js) and [the notebook](../src/notebook.js) handle recovery. Keep the optional note in the shelter stage so it cannot block progression.

## Wire the game deliberately

[Bundling](../build.mjs) discovers mission JSON. [Campaign selection](../src/campaign.js) and [progression](../src/gazprimov.js) are separate. Once the authored map passes checks, integrate **only the finished night export** with `node ghost-studio/level.mjs integrate "$map" --id north-gate`. The command creates a new file and rebuilds Commander. For revisions, review a fresh runtime export against the existing file. Never integrate the empty field.

| Ledger or action | Expected story result |
| --- | --- |
| Fresh | Let the Captain start with Night Register or Siesta Village. Keep both follow-ups locked. |
| Siesta only | Follow Reyes to Third Step. Keep Romania visible as a lead and wait for the Mexican case to close. |
| City control alone, or `north-gate` before `cinder-story` | Reject unearned victories and direct attempts to brief a locked mission. |
| Valid story `cinder-story` win | Keep Romania selected. Offer End of the Line immediately with the 01:12 and 01:19 entries in the notebook. |
| First real `north-gate` victory | Require the correct deployment, both required searches, recovery and extraction. Keep the carbon and photo. Offer Siesta Village if Mexico is pending, otherwise connect the records and offer First Light. |
| Quit, defeat, replay, classic, Solo, editor, online or dawn test | No new campaign credit. Restore the correct menu, selection and saved progress. |

Keep the [original six-operation rules](../CAMPAIGN_INTRO.md#strategic-world-map) available to returning players. Store the story separately from `ridgeline.gazprimov.v1`. Filter a fresh mission list per state. Avoid using `reports.length` as the story trigger. Each Story mission must reject another's result. Extend [ledger tests](../tests/gazprimov.test.js) and [browser coverage](../tests/campaign-browser.mjs) for both follow-ups, reloads, controller focus and small screens.

## Checks before shipping

Set `map` to the new **editable** export. Use a new capture directory. Rebuild after changes to either application.

```sh
map=ghost-studio/examples/north-gate/north-gate.json
node ghost-studio/level.mjs verify "$map"
node ghost-studio/level.mjs validate "$map" --budget '{"coop":true}'
node ridgeline/north-gate/check-orders.mjs "$map"
for seed in 17 0 42; do
  node ghost-studio/level.mjs walk "$map" --operation 1 --seed "$seed"
  node ghost-studio/level.mjs walk "$map" --operation 1 --seed "$seed" --coop
done
npm --prefix ridgeline run build
npm --prefix ridgeline run build:qa
python3 ghost-studio/headless/browser.py "$map" --operation 1 --seed 17 --coop --interact \
  --out "$(mktemp -d)/views" --views aerial,spawn,objective-1,street,map
node ridgeline/tests/check-mission-coop.mjs "$map"
```

The [orders check](check-orders.mjs) isolates stage transitions, interrupted searches, taking or skipping the note, solo retry, a late join, duplicate and stale updates, and shared extraction. The walks disable threats. The two-profile browser check uses an ordered local channel. These all passed on the starter. Repeat them on the finished site. Keep the validated map within the engine's co-op transfer limit.

After integration, rebuild both pages and the QA fixture. Run `npm --prefix ridgeline test` and `npm --prefix ridgeline run test:browser` including the campaign and cinematic checks. Add a live run with the sentry active. Show a no-shot finish without test positioning, a recoverable alarm, an optional detour and both leaders extracting. Verify the bus and arm on the return. Report controlled, local network and live results separately.

Complete the [Chapter I release checks](../CAMPAIGN_OPENING.md#release-checks) before delivery. Verify both opening orders on the full game and test fresh and returning saves. Push only the campaign branch. Record the commit, how to launch the dawn test, links to captures and any unverified behavior here.

## After Chapter I

Test **Inferno → Low Water → A Light Upstairs** next. Cut the battle sound. At a Danube ferry, success means recognizing the archive load and letting it leave. A late team can check the ticket shed. Then guide a witness through laundry yards to an orchard. Both missions should work without a shot. See [the build order](../GAZPRIMOV_STORY_MISSIONS.md#what-to-build-first) for Karska Basin and XL, which live on separate revisions. Leave those projects independent during North Gate.
