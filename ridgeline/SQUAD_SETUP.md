# Ghost Commander squad field guide

Choose **Squad setup** from the title screen, a mission briefing or a co-op lobby. You control the lead and two pairs. Alpha starts with Vega, Pike, Sato and Reed. Bravo starts with Vale, Knox, Moss and Dunn. The top row is the soldier you play first.

## Build a squad

Pick a soldier, then a role. For Engineers, choose Anti-vehicle, Anti-armor, Grenadier or Mines. All five can carry the same kit, even if your partner makes the same choice for all five of theirs. The initial lineup is two Riflemen, one Support, one Recon and one anti-vehicle Engineer. You can finish the rescue with any composition.

| Action in setup | Mouse or keyboard | Xbox |
| --- | --- | --- |
| Choose soldier | Click a name or use ↑ ↓ | D-pad or left stick ↑ ↓ |
| Assign role | Click a role or use ← → | D-pad or left stick ← → |
| Change Engineer equipment | Click a specialty or press E | X |
| Copy the selected kit to all five | Apply to all | LB |
| Restore the initial lineup | Reset squad | RB |
| Undo an edit | Undo or Ctrl+Z | Y |
| Return | Done or Esc | A or B |

Changes take effect immediately. The last lineup stays on this browser and device if local storage is available. If the screen says **Session only**, you can still play. Opening a mission or editor map never changes its saved JSON.

In co-op the host controls Alpha and the guest controls Bravo. Your partner’s column is read-only. A highlight follows their selection, including in the compact lobby summary. Looking at a different soldier leaves Ready intact. Changing a kit, map or difficulty clears it. The guest must ready up again. Use matching v0.6 builds. Old clients cannot join the updated protocol.

A confirmed mission locks both lineups. A returning guest resumes the existing Bravo soldiers with their current health, weapons and supplies. Restarting the mission restores the deployed loadouts and clears placed mines and vehicle damage. Leaving the mission makes setup available again.

## In the field

**Ready equipment with X on the keyboard or hold X on Xbox.** Click, press Enter or pull RT to use it once. It stows after a valid use. Press X again to cancel, or use Esc on keyboard or B on Xbox. Tap Xbox X to reload. You can check a target without spending a charge.

| Role and field code | Weapon | Loaded / reserve | Damage at close range → distance | Reload |
| --- | --- | ---: | --- | ---: |
| Rifleman · RFL | A7 Carbine | 30 / 150 | 25 → 14 at 50 m | 2.15 s |
| Support · SUP | M58 Sentinel | 75 / 225 | 22 → 15 at 62 m | 3.8 s |
| Recon · REC | S90 Alpine | 6 / 42 | 54 → 42 at 105 m | 2.9 s |
| Engineer · AT, HAT, GL or MIN | K12 Compact | 36 / 144 | 19 → 9 at 36 m | 1.75 s |

Body damage falls from the close value after 8 m. Headshots, revives, switching soldiers, binoculars, the knife and rescue actions are available to all roles. Tap Y or press Z without aiming to cycle through standing soldiers. Keys 4–7 switch to a pair member directly. Each soldier keeps their own kit, remaining charges and ammunition. The orders stay with the pair.

### Equipment and orders

- **Rifleman** carries two field dressings. Each restores up to 30 HP to every wounded, standing friendly within 4 m and in reach, including the user. A Rifleman under AI control treats critical wounds at 25 HP or less when safe. Dressing a wound does not revive a downed soldier. Any role can perform the five-second revive.
- **Support** carries two ammo packs. Each adds up to three magazines to the reserve of every eligible friendly within 5 m, using that soldier’s magazine size. AI Support helps when someone has one spare magazine or less. Ammunition cannot refill equipment charges. The light machine gun suppresses a wider area.
- **Recon** carries a scoped rifle and three scans. Each scan tags visible guards in a forward sector up to 100 m away for 18 seconds, shared with both squads. Order **Engagement → Watch sector** to request a scan. On a **Recon point**, a Recon soldier can also observe out to 100 m instead of the usual 60 m. Terrain and buildings still block sight.
- **Engineer · Anti-vehicle** carries two light rockets with a 5 m blast radius. One direct hit disables an unarmored truck or damages a carrier. A second hit disables the carrier.
- **Engineer · Anti-armor** carries one heavy rocket with a 6 m blast radius. A direct hit disables either vehicle.
- **Engineer · Grenadier** carries four explosive rounds with a 6 m blast radius. The dotted arc previews the flight. A moving target or ally can still enter the path after you fire.
- **Engineer · Mines** carries three proximity mines. Switch to that soldier to place a mine. It arms in 1.5 seconds. Only a nearby guard can trigger it. The 4 m blast can still injure friendlies. An M and a ring mark the mine and its blast area on both maps.

Select a pair with an Engineer and use **Engagement → Suppress** on a visible vehicle for an anti-vehicle shot, or on a group of guards for grenadier support. Soldiers check distance, aim and nearby allies before committing. If both launchers can fire, they prefer heavy AT for intact armor and light AT for trucks or damaged armor. A single Watch or Suppress marker spends at most one specialist charge, even when sent to several soldiers with the same role. AI never places mines automatically.

Player explosives can injure either squad. A red warning flags friendlies in the predicted blast area. The game blocks a launch predicted to hit the captive and holds a mine while the captive is exposed. Blast damage respects cover. Loud blasts attract guards and can put a quiet rescue at risk.

The after-action screen combines both squads’ equipment results. It counts spent charges, actual HP restored, reserve rounds supplied, tags from scans, disabled vehicles and guards killed by blasts. A renewed tag counts again. These results include AI contributions and leave rifle accuracy and mission objectives unchanged.

### Vehicle placeholders

First Light keeps its three parked trucks and original patrols. The mission editor’s **Vehicles** section also offers a parked armored carrier. Rotate and resize either vehicle, then playtest the map. Smoke and an amber **!** on the tactical map indicate damage. A **×** marks a disabled vehicle. The hull still provides cover. Both players see the same state.

Both targets are static placeholders. Driving, crews, moving patrols and detailed armor behavior are left for the vehicle update. The provisional hit values live in [kits.js](src/kits.js) under `VEHICLES` and `TOOLS`. Only direct AT hits reduce vehicle integrity. Grenades and proximity mines target personnel.

## Try Motor Pool

1. Choose **Motor Pool · Kit practice** in Solo mission or as the co-op host. The solo shortcut is `?practice=kit`. Put an anti-vehicle Engineer in Alpha’s lead slot, a Recon in Pair 1 and a grenadier and anti-armor Engineer in Pair 2.
2. Alpha starts facing the truck. Ready the launcher, look for **Disable truck**, clear any friendly warning and fire. Aim to the right at the armored carrier. Compare **Damage armor** with the light launcher and **Disable armor** with the heavy launcher. Fire and check the tactical map.
3. Switch to Recon, aim down sights to inspect the depot, then use a scan or order Watch sector. In co-op, compare the shared contacts. Try the grenadier’s arc from cover.
4. On a replay, assign a mine carrier and approach the patrol behind the barn. Check the marker on both maps. Rescue the prisoner and return to the green zone, or restart to reset the exercise.

## Design references

These reviews informed the equipment and communication choices.

| Source | What the reviewer valued | Application here |
| --- | --- | --- |
| [Battlefield 5, PC Gamer](https://www.pcgamer.com/battlefield-5-review/) | Buddy revives let a squad stay together at critical moments. | Everyone retains revive access. Dressings and resupply reward keeping allies nearby. |
| [Deep Rock Galactic, PC Gamer](https://www.pcgamer.com/deep-rock-galactic-review/) | Distinct class responsibilities invite cooperation. Learning those responsibilities can be difficult for newcomers. | Setup explains each tool and its AI orders. Motor Pool gives players time to practice. |
| [Apex Legends, PC Gamer](https://www.pcgamer.com/apex-legends-review/) | Context-sensitive pings communicate useful information without voice chat. | Shared spotting, live selection highlights, contextual order hints and vehicle labels make intentions visible. |
| [Helldivers 2, PC Gamer](https://www.pcgamer.com/helldivers-2-review/) | Choosing equipment before landing and managing the danger to teammates create memorable co-op moments. | Players can coordinate kits before deploying, preview blast risk and see each other’s mines. |

For editable model files, run `npm run export:equipment`. The [equipment handoff](assets/equipment/README.md) explains how to move the first-person hand and reload markers for each replacement. The third-person character uses a separate rig with a shared carbine.
