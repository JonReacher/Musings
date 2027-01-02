# Ghost Commander — Campaign introduction and intelligence map

Choose **Campaign** on the Ghost Commander title screen. The opening leads straight into the world map. From there, choose a confirmed country, an operation and **Squad Setup & Armory** or **Deploy Squad**. See the [campaign design](GAZPRIMOV_CAMPAIGN.md) for the story and visual references.

This page describes the six operations in the current pre-existing prototype build only. The [corrected twelve-map campaign story and implementation plan](GAZPRIMOV_CAMPAIGN_STORY.md) supersedes that roster for future implementation; preserve the approved cinematic below but do not retain unrelated legacy maps in the planned campaign. The running game has not yet been changed. The Captain chooses among currently available operations. The map expands as the team brings back intelligence.

## Opening cinematic script

The opening uses six approved stills in sequence, with a short title card and a return to the aircraft for the Captain’s orders. The final aircraft image retains the all-male squad and the nearest soldier looking down. The film has no subtitles, on-image captions or score. The following script is the approved text.

### The origins — 1990s

![Post-Soviet industrial district](campaign-preview/assets/origins.jpg)

Following the collapse of the Soviet Union, thousands of experienced military personnel found themselves without a purpose. Many entered the private security industry.

Among them was a former Russian military officer named Yaroslav Maksim.

### Gazprimov — 2008

![Private security protecting an industrial complex](campaign-preview/assets/industry.jpg)

In 2008, Maksim founded Gazprimov, a private security company specializing in the protection of overseas industrial interests.

Its clients included governments, mining corporations and energy producers operating in some of the world's most unstable regions.

### Expansion — Yaroslav Maksim

![Maksim at a press conference and with his troops](campaign-preview/assets/maksim.jpg)

As its influence grew, Gazprimov began accepting payment in mining concessions, manufacturing facilities and rights to critical infrastructure.

Governments that could no longer afford their own security became increasingly dependent on Maksim's organization.

### An international power — present day

![Gazprimov personnel and vehicles](campaign-preview/assets/power.jpg)

Today, Gazprimov maintains thousands of soldiers, armored formations, industrial facilities and an international intelligence network.

In several countries, its authority now exceeds that of the governments that originally employed it.

### Local resistance — present day

![Civilians and aid efforts in a fictional conflict zone](campaign-preview/assets/resistance.jpg)

Reports of political imprisonment, forced displacement and armed suppression have become increasingly difficult to ignore.

Local resistance movements have emerged. Most lack the equipment, training and resources necessary to sustain themselves.

### The deployment

![Special operations team aboard a military aircraft](campaign-preview/assets/deployment.jpg)

With direct military intervention deemed politically unacceptable, the United States has authorized the deployment of special operations teams to affected regions.

Their mandate: gather intelligence, disrupt Gazprimov's operations and assist friendly local forces in restoring their independence.

**Fade to black. GHOST COMMANDER.**

### Initial briefing

> Captain, our understanding of Gazprimov's operations is incomplete. We know they have a considerable presence in the region, but we have limited intelligence on their personnel, facilities and capabilities.
>
> Local forces have established contact with us and are requesting assistance. We're authorizing your team to conduct independent operations in support of their efforts.
>
> Your initial assignments are available for review. Further intelligence will determine where we go from here.
>
> You'll have considerable discretion in the field. Keep us informed.
>
> Good luck, Captain.

The world map opens. The Captain may select any known available operation.

## Playback

The game uses one recorded, synthesized American female intelligence officer throughout the 2:31 briefing. The master at `assets/gazprimov/briefing.mp3` includes all 17 paragraphs, including the authorization from “Local forces have established contact” through “in support of their efforts.” The earlier prototype recordings in `campaign-preview/` are historical references. The playable game only imports its six approved photographs and the country outlines from that directory.

[The player](src/cinematic.js) follows the Web Audio sample clock. Each seek replaces the active audio source, reconstructs the camera position and preserves the play or pause state. Hiding the tab pauses the briefing. The [narration channel](src/narration.js) starts with the current game volume and mute preference. It fades the game mix out during the film and restores it on exit. A blocked browser displays a Play prompt. A failed request can be retried or skipped.

| Start in seconds | Picture |
| ---: | --- |
| 0.00 | Industrial district |
| 17.45 | Security detail |
| 35.72 | Yaroslav Maksim |
| 53.15 | Gazprimov forces |
| 69.59 | Local resistance |
| 86.78 | Aircraft |
| 106.46 | Ghost Commander title in silence |
| 109.91 | Aircraft and final orders |

Move the pointer or use the controller to reveal the controls. **Space** toggles playback, **M** toggles narration mute, and **Left / Right** seek five seconds unless the volume slider has focus. **Esc** or controller **B** skips to the map. Use **Replay intro** on the map to start again. The game’s camera motion preference and the system’s reduced motion setting both disable the slow camera moves.

## Strategic world map

Confirmed Gazprimov territory appears in the menu amber `#ffad54` over black land and fine white borders. Select the territory, its callout or its country button. **Europe** enlarges the smaller countries. **World** returns to the full map. The Captain’s notebook lists the reports that have been recovered. The countries are fictional mission assignments for this story.

| Revealed | Country | Operations |
| --- | --- | --- |
| Initially | Mexico | Siesta Village |
| Initially | Romania | Night Register, Cinder Lane, Cinder Lane: Inferno |
| First new report | Bosnia and Herzegovina | First Light |
| Second new report | Bulgaria | Ash Crossing |

**Siesta Village** requires all three files and a successful extraction. **Night Register** requires the dispatch register, completion of the Captain’s orders and extraction. Winning the territorial fight alone does not qualify. The first of these operations won opens Bosnia and Herzegovina. Completing the other opens Bulgaria. The remaining operations earn completion marks. Ash Crossing is the final available intelligence operation. Practice scenarios, the range and custom maps remain in their existing modes.

The campaign uses the existing mission briefing, squad configuration and simulation. Leaving the field or returning from a debrief takes the player to the campaign map. The [campaign ledger](src/gazprimov.js) stores a sequence of distinct completed mission IDs in `ridgeline.gazprimov.v1` in browser local storage. Unknown, duplicate and locked entries are ignored. Progress is local to the browser and game origin. If storage is unavailable, the map keeps progress for that session. Standalone Solo, co-op and editor runs do not write to the ledger.

## Verification

From the repository root, run `npm --prefix ridgeline run build -- --commander --site` and `node ridgeline/tests/campaign-start-browser.mjs`. This [release check](tests/campaign-start-browser.mjs) starts with a fresh browser profile for each country. It lets the briefing finish before Night Register, skips it before Siesta Village, deploys from each briefing and checks that leaving without extraction gives no credit.

Run `npm test` and `npm run test:browser` from `ridgeline/` after [installing the build and browser dependencies](README.md#build-and-measure). The production audio test taps the master feeding the browser’s output and measures the same passage at two gains, during mute and after replay. It also exercises gesture restrictions, scrubbing, automatic completion and the hosted media retry path. The QA game test drives all six deployments and uses the game’s objective logic to check failure, extraction, duplicate wins, controller navigation, reload and Solo isolation.

## Sources and assets

The six cinematic stills, the Maksim diptych within that sequence and the [Gazprimov insignia](campaign-art/gazprimov-insignia.jpg) are the original fictional Ghost Commander artwork. The Romanian and Bulgarian mission images are views captured from Cinder Lane and Ash Crossing. Mexico and Bosnia and Herzegovina reuse the game’s Siesta and First Light artwork. The country outlines come from the public-domain [world.geo.json](https://github.com/johan/world.geo.json) dataset. See the [map license and modifications](campaign-preview/assets/MAP-LICENSE.txt). The simplified borders are illustrative.
