# Ghost Commander — Campaign introduction and intelligence map

**Direction approved 2026-12-31.** This is the playable presentation prototype for the Gazprimov campaign, not integration with the live game's mission state. Read [the campaign design](GAZPRIMOV_CAMPAIGN.md) first.

Open [the standalone preview source](campaign-preview/index.html) using a local HTTP server from `ridgeline/campaign-preview/`. This version has no runtime dependencies, no network requests for geometry or art, and does not affect the existing game build. The preview uses Ghost Commander's actual menu amber, `#ffad54`, from `src/style.css`.

## Opening cinematic script

Show documentary-style photorealistic stills with restrained camera motion, fades, and the following narration. No mandatory video or cutscene engine is required. The preview provides play, pause, chapter navigation and skip. The 2:17 narration is delivered in the style of a senior female military intelligence officer. Image changes follow the audio clock and no on-image captions are displayed. The final aircraft scene has an all-male team, with the nearest soldier looking down. The audio is original synthesized speech; no soundtrack has been added.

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

**Recorded version:** The second quoted paragraph of the initial briefing was not rendered by the audio service; the full planned script is preserved above. The remaining eight narrated sections and the silent title card are synchronized via `assets/narration-cues.js`. The source repository contains a compact mono MP3 for efficient delivery. Browser playback, chapter seeking and image timing were checked; pronunciation and performance have not been independently auditioned.

## Strategic world map design

- Black background and land with white country outlines. Overlay confirmed Gazprimov control in Ghost Commander's amber `#ffad54`. Highlight the selected country more brightly; otherwise keep the map restrained.
- Initially show only confirmed areas. Do not mark unknown holdings, suggest undiscovered counts, or provide an omniscient record of Gazprimov's network.
- When recovered intelligence credibly confirms another theater, animate that country's amber fill and make its appropriate missions available. No actual simulation of real-world political control is intended.
- The map represents the growing knowledge of Gazprimov's extent, not automatic increases in territorial ownership caused by the player. Actual change in control is a separate future campaign-state concern.
- Select a highlighted country or the corresponding accessible country button to review available operations. Provide World and Europe views because smaller European countries are difficult to select on a global map.
- The notebook records the reports underpinning the revealed territories. In the actual game, discovery should be validated from mission results and persisted; the preview uses a two-step simulation and browser-local saved state only.

### Provisional world assignments

The current mission source establishes landscapes and fictional locations but not explicit real-world country assignments. This proposal uses recognizable country boundaries in an alternate fictional setting and is **not a statement about real-world governments or military control**. Reassign countries as campaign continuity is developed.

| Reveal stage | Country | Existing map / mission |
|---|---|---|
| Initial | Mexico | Siesta Village · Intel |
| Initial | Romania | Cinder Lane · Night Register; Cinder Lane: Inferno |
| First recovered report | Bosnia and Herzegovina | First Light personnel recovery |
| Second recovered report | Bulgaria | Ash Crossing · Inferno |

The noncombat Ash Crossing District jeep / Parish Circuit practice scenario and shooting-range/practice options should not be presented as campaign combat operations without additional authored objectives. Future theaters must have compatible playable missions before being surfaced.

### Prototype verification

Local browser QA verified the opening slide and Next action, the map rendering all 179 non-Antarctic geography features, two initially highlighted theaters, sequential reveal to three then four, region-specific mission selection, and reset to the initial state. The preview remains separate from the runtime and does not award real campaign intelligence, change saves, or launch missions. The final adjusted Europe framing and split briefing text were syntax-checked.

### Sources and assets

All six cinematic stills are original fictional Ghost Commander artwork (including the existing Maksim diptych). JPEGs are full-resolution reference images encoded for efficient browser delivery. The country outline geometry comes from [world.geo.json](https://github.com/johan/world.geo.json) (public domain; [license and modifications](campaign-preview/assets/MAP-LICENSE.txt)). Treat this low-detail geographic dataset as illustrative, not an authoritative border map.
