# River Gate · Session 10

The [first integrated pass](CAMPAIGN_ROADMAP.md#first-playable-check) starts from `main` at `e6452bb`, including the Session 09 timing changes and the two-song score. The campaign still has one playable room. Keep 10 open for a laptop, a physical Xbox controller and player feedback.

## Play the three checks

1. Serve the [development build](../README.md). Open `/recommended.html`, then **Speak to Quartermaster Iven** in the journal. Read the offer, review later, reopen it and accept. Reload. Compare with `/first-light.html` in the same browser. These isolated careers use tab storage. The first contains Mara’s archived recommendation. Both offer 42 silver plus stock value, three days including today, minimum 40 in each stage and the same finish bonus.
2. At 1280 × 720 mute the game and block the Iven image. Repeat with keyboard and mouse and then a physical Xbox controller. Check whether holding the opening button can accept. Try the smaller window and read the terms before deciding.
3. From **Regional map & gifts** choose Wulfhamstead, pause partway, try Close, reload and resume. Skip the remaining miles. Reload once with Nell still speaking. Finish the restored conversation, visit her again from the town marker and travel home to Acworth before closing the map. Check each 68-mile trip adds 204 minutes once. Reopening Nell costs nothing. Compare stock, purse and stamina before and after. Simply visiting grants no standing. A gift requires its own confirmation.

Ask the player which sword Iven meant, why they traveled and what they would make next. Record their answers before explaining the referral. Try a first sword lost to an early quench on the old paid brief and spend the deposit on two worn daggers and a bundle of hardwood after reload. Burn the wood, smelt both and retry after rest. Run the [shortest windows](SKILL_AND_TIMING_BASELINE.md#hardware-playtest) on that same controller.

## First playtest feedback

The player saw Mara’s recommendation twice and could read the entire order before meeting Iven. Check the journal and Commissions board separately. Only the recommended save should show **Recommended by Lady Mara**. Both should withhold the request and price until **Speak to Quartermaster Iven**. Review later should return to the same invitation. Accepting makes the full brief available for reference.

The player liked the report when the patrolman survived. At delivery, two criticisms and a promise to praise the smith sounded contradictory. Try an uneven but long enough blade. Expect one comment at the counter and praise only in the successful report. Try a short blade and listen to the surviving scout. Compare the receipt with Collection after replay.

The player chose stylized 3D from four samples and approved [all four portraits](GAME_DESIGN.md#meeting-someone). On a fresh career use **Ask the master** before and after accepting Osric’s knife. After delivery, speak to Lady Mara, review later and reopen her invitation on the board. Check the deposit and supplies once after accepting. The slower introduction to commissions is [scoped for the apprentice](GAME_DESIGN.md#river-gate-apprenticeship). The timing figures below predate these changes.

## Matched workshop runs

On 20 December 2026 the same Cloud machine ran both builds sequentially in Chromium 156.0.8078.79 on Debian 13. The AMD EPYC 9V74 host exposed five virtual CPUs with a four-CPU quota and a 16 GiB memory limit. WebGL 2 used ANGLE Vulkan SwiftShader. Both runs used Performance, 1280 × 720 CSS pixels, device pixel ratio 1, a 683 × 351 workshop buffer, seed 10 and the same Smithing 12 career with four pieces on display. The test uses scripted button and keyboard events. It cannot measure human response, physical trigger delay or integrated GPU speed.

Build each revision in its own checkout. Serve the baseline `fbd3ec7` on port 3101 and the changed build on port 3000. From the Session 10 directory, run one command at a time with other browser tests stopped. On the laptop set `HEADED=1` and set `CHROMIUM_PATH` if Chromium is outside `/usr/bin/chromium`.

```sh
LEGACY_FORGE=1 MAKERS_URL=http://127.0.0.1:3101 node river-gate.bench.cjs
MAKERS_URL=http://127.0.0.1:3000 node river-gate.bench.cjs
MAKERS_URL=http://127.0.0.1:3000 node contacts.bench.cjs
```

[The workshop check](../river-gate.bench.cjs) enters the current career directly so the title fade and menu dwell do not count. The first animation frame after the workshop’s first WebGL clear estimates when the view becomes usable. Resource Timing counts completed resource transfers at that sample. Both builds deferred the atlas. The new build also deferred both portraits. Neither requested another room.

| Measure | Session 05 · fbd3ec7 | Session 10 · e6452bb plus this change |
| --- | ---: | ---: |
| Cold first frame | 4,267 ms | 4,324 ms |
| Warm first frames | 3,963 / 3,602 / 4,379 ms | 4,646 / 5,595 / 4,732 ms |
| Cold resource transfers | 17,411,284 bytes | 18,099,595 bytes |

Walk gate → Trade → Forge → Display, then return to the Forge. The camera turns to each station on approach. Use the [control trace](SKILL_AND_TIMING_BASELINE.md#repeatable-playtest) with a 600 ms beat and a 3,760 ms quench. The half sweep on the wheel is 1,800 ms on 05 and 1,600 ms on 10. Every attempt scored **100 / 100 / 100**, used 40 stamina and advanced 270 minutes. The [simulation](../proficiency.test.ts) covers offsets and saved timing versions.

The table pools active animation frame intervals from three warm runs. Stalls are intervals longer than 100 ms. Idle menus, hidden tabs, the cold run and the return walk are excluded.

| Activity | 05 p95 | 05 stalls / intervals | 10 p95 | 10 stalls / intervals |
| --- | ---: | ---: | ---: | ---: |
| Walking | 150.0 ms | 230 / 307 | 183.3 ms | 257 / 280 |
| Hammer | 33.4 ms | 1 / 421 | 50.0 ms | 0 / 377 |
| Heat | 50.0 ms | 3 / 326 | 50.1 ms | 5 / 309 |
| Grind | 50.0 ms | 5 / 499 | 50.0 ms | 3 / 422 |

Both builds missed the 33.3 ms target in software. The revisions differ in scenery, forge feedback, music and timing as well as campaign changes. This comparison cannot isolate the cause of a difference. Repeat the [hardware check](CAMPAIGN_ROADMAP.md#performance-check) with the laptop GPU confirmed in the output. If the miss persists, profile background draws, textures and optional effects before reducing detail in work or dialogue. Set loading and memory budgets from the laptop measurements before approving another room.

## Conversations and map lifetime

[The contact check](../contacts.bench.cjs) opens Iven, returns to the journal, opens the atlas, views Woolford’s correspondence, then closes both layers. Ten cycles use a separate fresh browser profile. Time starts at the click and ends on the next animation frame with an enabled visible choice. Text and actions work before image decoding. Cold means the first interaction of the visit. The two WebP portraits load individually at 95,620 bytes for Iven and 94,242 for Nell.

In the first run with other browser checks stopped, Iven’s first choice took 13 ms cold and 7 ms at the median of nine warm opens. The atlas took 59 ms and 44 ms. Workshop draws stopped during each 1.65 second cover check.

An early benchmark kept Playwright element handles and retained the very dialogs it was measuring. A separate probe with weak references released all five closed maps. Locator waits and two frames for teardown before collection removed the apparent listener growth.

Repeat with `CYCLES=50 node contacts.bench.cjs` for a longer sample. In this run other browser checks were active. Iven took 14 ms cold and 8 ms warm. The atlas took 105 ms and 52 ms. Every cycle reported 131 listeners, 30 WebGL textures and two pending frame callbacks after close. Cumulative resource bytes held at 21,831,810. The number of DOM nodes went from 580 to 582. The JavaScript heap after forced collection grew from 21,958,024 to 22,231,036 bytes by visit 10 and 22,468,256 by visit 50. Repeat on hardware before setting a budget. These counters exclude the browser image cache and GPU memory.
