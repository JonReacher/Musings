# Chapter I · Two Departures

[Next session prompt](north-gate/PROMPT.md) · [Story and mission briefs](GAZPRIMOV_STORY_MISSIONS.md#i--two-departures) · [North Gate site plan](north-gate/README.md) · [Current release](CAMPAIGN_INTRO.md)

**The next build succeeds when a first-time player can play the whole opening from the title screen.** Ship both cases, an earned connection between them and a working handoff to First Light. A player should be able to close the game after any victory, come back tomorrow and know exactly what they learned and where to go.

The existing build has the narrated introduction, strategic map and six independent campaign assignments. The four-mission story described here is the next milestone. This brief sets the scope for that build wherever the old map rules or the longer roadmap differ.

## What I see when I press Campaign

1. The approved officer briefing plays on my first visit. Let it finish naturally or let me skip it. Both routes open the same strategic map with **Mexico** and **Romania**. Keep the artwork, voice track, title transition, controls and replay option intact.
2. The notebook gives me two leads. A clinic received fuel in Sonora. The company says the truck never ran. In Romania a dispatch clerk has asked someone to check her night register. I can start either investigation. Let me see the other lead while I finish the local case.
3. Selecting a lead opens the real briefing, squad setup, armory and **Deploy Squad**. Show where to go, what I am trying to learn and how to get out. Let the mission answer the question.
4. After extraction, show the discovery in the debrief. Returning to the map selects the next lead. Give me a visible way to open its orders. I should never need a mission ID, a walkthrough, a separate menu or a preloaded save to find the next deployment.
5. On a return visit, **Campaign** offers to continue at the next orders with a short recap and access to the notebook. Let me replay the briefing by choice. If I left mid-mission, offer that deployment again from its briefing. Saving a live firefight is outside this milestone.

### Both starts must work

| First choice | First deployment | Follow the evidence | Other case | Its follow-up | After the fourth extraction |
| --- | --- | --- | --- | --- | --- |
| Mexico | 01 · Siesta Village | 02 · Third Step | 03 · Night Register | 04 · End of the Line | Match both records → 05 · First Light |
| Romania | 03 · Night Register | 04 · End of the Line | 01 · Siesta Village | 02 · Third Step | Match both records → 05 · First Light |

Numbers identify story missions. Always display the correct local follow-up regardless of which pair went first. Keep both starters available until the first victory. Once a lead is earned, keep the action in that country until its case is complete. Replays may stay available. They cannot replace a recorded outcome.

## What connects the missions

**Siesta Village → Third Step.** Preserve the three existing searches and extraction. The Hacienda ledger pays for a clinic delivery, the Mercado manifest calls it empty and Radio Hill has codes for a replacement fleet. Let Marisol Reyes recognize her father's truck and explain the welded third step. A line for the next briefing could be “Two steps up to the cab. My father welded a third one for me.”

**Third Step at North Quay.** Adapt [North Quay](../ghost-studio/examples/north-quay.json) into an early-morning observation mission. From the shore or the warehouse spur, watch two trucks take the gate. The one with the extra step rides low under its load. Let the player deliberately identify it from cover and hear dispatch call it empty. The relief driver supplies a transfer number. Leave along the water.

- A late arrival can match a loading photo to the gate report in the harbour office. The same essential lead must survive a missed sighting or alarm. Visiting the office is unnecessary after a correct observation.
- A signed clinic ticket in a tin by the gate is a voluntary risk. Record whether it came out with the squad. It affects Reyes's eventual appeal. It cannot block the next case.
- [The current Story format](src/operation-format.js) expects a required search before extraction. Implement a deliberate, verifiable observation with a usable sightline and a second way to earn the same record. Test both with sound off. Avoid automatic credit for elapsed time, walking into a zone or simply aiming through a wall. Support retry and shared evidence.

**Night Register → End of the Line.** Preserve the twin masts, chapel pickup and independent battle. The existing register records Bus 17 twice, seven minutes apart. Only after recovering it and extracting should the officer ask “Did the bus arrive?” Keep Slate's actual result, including an unresolved battle if the squad left early. The town's fate never substitutes for the register.

**End of the Line at North Gate.** Follow the [night build brief](north-gate/README.md#first-playable-night). The fare counter still reads 31, but the paper reel is gone. At the shelter, the 31 bowls and the register confirm that everyone arrived. Varga returned to challenge the entry and is missing. Carry the torn carbon and the audit photograph forward. Save the reel and the proof of forgery for 15.

**Closing the chapter.** After the first pair, summarize only that case and turn to the lead abroad. After the second, put the transfer number and photographed audit form side by side in the notebook. Give them a visible shared prefix, for example **RK24**–891 on Reyes's transfer and **RK24**–316 on Varga's form. The prefix identifies the desk. The destination of Reyes's father remains unknown until Ash Crossing. Let the officer explain why the squad is going to Bosnia.

> “Captain, look at the first four characters. Same desk. Our scout photographed a stack of those forms in Karska Pass. She missed her last two calls. That chapel in the background is where we start.”

Reveal Bosnia and Herzegovina. Select **First Light**, open its real orders and allow deployment and rescue. On return, keep the case record and completed missions available. State plainly where this build ends. Leave the next chapter's unfinished missions off the playable route. No finale, credits or false suggestion that the whole campaign is over.

## Implementation boundaries

- Use stable IDs `siesta`, `third-step`, `cinder-story`, `north-gate` and `first-light`. The [current ledger](src/gazprimov.js) opens countries based on the number of reports. Drive the story from validated completed missions and prerequisites. The number of notebook pages must never unlock a country. Hide future story operations from selection and reject attempts to brief them out of order.
- Keep the original six assignments and existing `ridgeline.gazprimov.v1` saves accessible. Use a separate, versioned story record. Offer existing players a clear route into Chapter I without erasing prior wins or importing outcomes they never earned. A prior Night Register win can keep its Romanian follow-up available in the existing operations view. A fresh story begins with the two leads. Avoid a mandatory mode picker on a first visit.
- Store the completed order, earned evidence IDs and relevant outcomes once per real Campaign victory. Keep the signed ticket and Slate outcome distinct from required evidence. Check the exact selected map, operation, required objectives and extraction. Refuse duplicates, wrong-mission results and invalid sequences. Losing, leaving, practice, Solo, editor playtests and online runs grant no story credit. If storage fails, explain that the current run can only persist in memory.
- Keep the campaign playable with AI squadmates. Keep standalone Solo and online co-op independent. Preserve the controls and current game systems. For the new maps verify authoring, transfer and host-owned objectives with a second leader. The local dawn test at North Gate comes after the opening and stays outside the release.

## Start the build

Use Node 24 at the repo root. Follow [Ghost Studio's guide](../ghost-studio/AGENTS.md). The North Gate starter builds a flat test field. North Quay is a 128 m v4 map with one truck and no Story orders. The source has one co-op spawn overlap warning. In a test copy, moving Bravo from [4, 30] to [6, 35] cleared the warning. Check that item 1 is still Bravo before applying that edit. Validate both starts again after dressing the quay.

```sh
work=$(mktemp -d)
node ghost-studio/level.mjs adopt ghost-studio/examples/north-quay.json -o "$work/quay.json"
node ghost-studio/level.mjs edit "$work/quay.json" --set items.1.x=6 --set items.1.z=35 -o "$work/spaced.json"
node ghost-studio/level.mjs validate "$work/spaced.json" --budget '{"coop":true}'
node ridgeline/north-gate/check-orders.mjs
```

Retain the source, editable exports and reproducible edits for both maps. [Adopted levels](../ghost-studio/docs/production.md) require their original source. Reapply the edits to a fresh copy to verify North Quay. Use `verify` on the generated North Gate recipe. Run the [map checks](north-gate/README.md#checks-before-shipping) against both finished exports with their respective scenarios and seeds. The North Gate orders script is specific to 04. Add equivalent checks for both solutions to 02 and for optional evidence.

Integrate only the finished playable versions. Set `quay` and `gate` to the paths of the two validated story exports. Run `node ghost-studio/level.mjs integrate "$quay" --id third-step` and `node ghost-studio/level.mjs integrate "$gate" --id north-gate`. Keep editable sources and dawn fixtures outside `ridgeline/missions/`. The [build](build.mjs) populates Solo and co-op automatically. Connect the story through [Campaign](src/campaign.js) and the real [briefing and deployment flow](src/main.js).

## Release checks

```sh
npm --prefix ridgeline run build
npm --prefix ridgeline test
npm --prefix ridgeline run test:browser
npm --prefix ridgeline run build -- --commander --site
node ridgeline/tests/campaign-start-browser.mjs
```

The [production start check](tests/campaign-start-browser.mjs) runs against local `dist/` in two clean browser profiles. It covers the full briefing into Romania, a skipped briefing into Mexico, squad setup, actual deployment, field controls and leaving without credit. The browser suite uses `--skip-intro` for faster iteration. Run the last command above for natural playback. The [cinematic checks](tests/cinematic-browser.mjs) measure narration. The [existing Campaign tests](tests/campaign-browser.mjs) position actors to isolate rules. Preserve that coverage and add both complete story routes, including checks of the new story save.

- [ ] From empty storage play each row of the table to First Light. Use real input and normal threats. No preset campaign wins, objective injection, test positioning or mission links in the acceptance runs.
- [ ] Reload between the starter and follow-up, between countries and after both cases. Verify the same next orders, evidence and optional outcomes on that origin. Reopen the notebook. Replay the film without losing the run.
- [ ] Lose, retry, leave early and replay a victory. Check locked missions, old saves and malformed data. Check both first choices with keyboard and controller navigation.
- [ ] Finish both quieter missions without firing. Exercise the missed truck, optional ticket taken and skipped, and dispatch note taken and skipped. Confirm the two cases connect only after all four missions are complete.
- [ ] Deploy the full game through Sites, owner-only. Open the actual published root link from a clean profile in the owner's session. Confirm the real menu, audible briefing, map, deployment, extraction, follow-up and same-origin resume. Test the other opening as well. Report local and hosted results separately.

Push the tested source, release pages, updated docs and tests to `campaign/gazprimov`. Give the player one private link and instructions for starting and continuing. Record the last playable story beat and remaining limits. Then plan the quiet transition after Inferno. Keep Karska Basin and XL in their own workstreams.
