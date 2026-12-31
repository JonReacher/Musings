# First Light · Karska Basin

Six trucks left Drevna with a full load on the books. The sawmill never cut any timber that day. Find out what the drivers carried, then get the records out through the north gate.

![Karska’s church and freight shed at sunrise](crossroads.jpg)

## Play in Ghost Studio

Open **First Light · Karska Basin** under **Open → Environment packs** or import [the editable mission](first-light-basin.json). The standalone HTML opens on the chapel crossroads in a separate draft library. Choose **Playtest**, pick a scenario and select **Playtest** in the briefing. Veteran is the default for the two operations.

- **1 · The Missing Convoy** shows the active searches on the map. Press **E** near a case and stay close for three seconds. Search both locations in each of the last two towns in either order. All five searches unlock extraction.
- **2 · The Missing Convoy · Story** follows the same route using written clues. Use **P → Captain’s notebook** to read orders, five recovered documents and the extraction message.
- **Classic · Intel** uses one case in each town in any order. Bring a teammate to copy each one. The editor’s three classic case markers belong to this mode. Use **Operations** to edit the five searches in the other two scenarios.

Both squads start south of Drevna. Six drivable jeeps are parked along the route, including one beside each starting position. The first turn out of Drevna leads northeast toward the rock shelves south of Karska. From the church, the north road comes into Veznik from the west. The east road loops around to its south entrance. Extract in G1 with all standing leaders.

[Field map with search locations](field-map.jpg) · [Insertion](insertion.jpg) · [Church interior](chapel.jpg) · [Studio view](studio.jpg)

## Layout

The 1,000 × 1,000 m map retains First Light’s alpine terrain, seed 443, central crossroads, ring road and two southern approaches. The original town has wider streets for walk-in models. All 53 buildings have accessible interiors. The 20 active defenders include 11 sentries and nine patrols. There is no kill quota or time limit.

| Town | Buildings | Defenders | Required records in both operations |
| --- | ---: | ---: | --- |
| Drevna | 16 | 6 | Sawmill ledger |
| Karska | 20 | 7 | Parish register and freight notes |
| Veznik | 17 | 7 | Route card and radio log |

## Rebuild and verify

The [recipe](recipe.json) owns terrain, roads, scenery, classic markers and operations. The editable JSON includes the same recipe and Studio’s placement history. Use the current Commander for co-op. The original editor’s 640-item advisory is below this map’s scenery count. The current two-player transfer limit is enforced by the recipe.

Run from the repository root with Node 24 and the ridgeline dependencies installed. Build revisions to a fresh filename and review them before updating the template.

```sh
site=ghost-studio/examples/first-light-basin
mission="$site/first-light-basin.json"
node ghost-studio/level.mjs verify "$mission"
node ghost-studio/level.mjs validate "$mission"
node --test ghost-studio/test-first-light-basin.mjs
for op in 1 2
do
  node ghost-studio/level.mjs walk "$mission" --operation "$op"
  node ghost-studio/level.mjs walk "$mission" --operation "$op" --coop
done
npm --prefix ridgeline run build -- --studio
node "$site/standalone.mjs" First-Light-Karska-Basin.html
npm --prefix ridgeline run build:qa
node ridgeline/tests/check-mission-coop.mjs "$mission"
python3 ghost-studio/headless/browser.py "$mission" --coop --interact --out basin-review \
  --views map,spawn,street,objective-1 --camera crossroads,-12,23,36,-1,4,-19 \
  --camera chapel,-10.4,1.61,-12.5,-8,1.5,-21
```

The movement test walks each of 127 doors from five metres outside to one metre inside and back for both leaders. Controlled walks disable enemies. The two-profile check uses a local ordered channel and covers transfer, deployment and guest input.
