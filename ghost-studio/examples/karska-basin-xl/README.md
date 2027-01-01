# Karska Basin XL

Six drivers drew pay. Only five trucks crossed the scales. Trace the missing driver through five occupied villages and bring eight records to the north gate.

![The customs checkpoint in Lazovo, with market stalls on the right and an inspection lane through the barricades](studio.jpg)

## Deploy

[Play Karska Basin XL in Ghost Commander](https://jonragland.com/ridgeline/?mission=karska-basin-xl) or choose **Karska Basin XL · Campaign** in **Solo mission**. In **Online co-op**, the host selects the mission for both leaders.

[Open XL in Ghost Studio](https://jonragland.com/ghost-studio/?mission=karska-basin-xl) to start above Lazovo. This link keeps its own autosave. Use the same link to resume an edit. For a fresh copy, choose **Open → Environment packs → Karska Basin XL** or import the [editable mission](karska-basin-xl.json). Select **Playtest**, choose a scenario, then select **Playtest** or **Co-op**.

- **1 · The Sixth Driver** starts on Veteran at dawn with objective pins. The [field map](field-map.jpg) shows the whole route, including the two positions where you need to split the squad.
- **2 · The Sixth Driver · Story** replaces those pins with field notes. Use **P → Captain’s notebook** to read orders and recovered documents. Look for the amber checkpoint boards and twin lamps.
- **Classic · Intel** is a shorter patrol with the original three cases. Choose either numbered scenario for the five-village operation.

## Hold the line

At **Bell Gate** and **Scale House**, clear the twin lamps and hold the point for four seconds. The capture calls in a counterattack. A squadmate or the other leader must stay on foot within 4.8 m of the point while you search inside. If the post is abandoned or contested, clear it and restart the search. When every other soldier has died, the last survivor can make a slower 21-second copy.

1. Open the map with **Tab** and choose Pair 1 or Pair 2 with **2** or **3**. In the marked scenario, select the **A** objective in the list to zoom to the checkpoint.
2. **Shift-click** the point and press **R** to send the pair. Keep your other pair with you. The covering pair holds when it arrives.
3. Close the map. At the **B** terminal press **E** and stay near it for seven seconds. Once the file is safe, select the covering pair and press **H** to regroup. Use **1** to select everyone.

## Route

| Location | Buildings | Enemy posts | Orders |
| --- | ---: | ---: | --- |
| Drevna · B7 | 16 | 5 | Take the sawmill ledger. Two jeeps wait at insertion. |
| Ravna · B2 | 17 | 7 | Approach Bell Gate from the south or flank via the quarry. Copy the triage roll in the damaged hilltop church. |
| Karska · D4 and E4 | 20 | 5 | Read the parish register and the freight notes in either order. |
| Lazovo · G7 | 18 | 8 | Use the orchard for cover. Find the weigh book, disable the carrier by the mast, secure Scale House and copy the seal in the warehouse. |
| Veznik · G2 | 17 | 5 | Pass the southern roadblock or take the western approach. Search the factory and the relay hall. |
| North gate · G1 | 0 | 2 | Defend the bend for 16 seconds, then bring both standing leaders to the extraction truck in co-op. |

The 1,000 × 1,000 m map has 88 enterable buildings, including five field tents, 214 doors and 16 driveable jeeps. Twenty defenders start on the map. Twelve reserve posts activate as the mission progresses, with a ceiling of 20 active enemies. Three SVD marksmen cover the longer approaches. Rolling the mission seed varies selected guard positions while preserving the terrain. Solo play offers a retry at the start of each new stage.

[Bell Gate](bell-gate.jpg) · [Field hospital](infirmary.jpg) · [Lazovo customs yard](customs.jpg) · [Field map](field-map.jpg)

## Rebuild and check

The [recipe](recipe.json) is the editable source for the terrain, villages, roads, signs and both sets of orders. The mission includes the recipe and generation history. Use Node 24 at the repository root with the Ridgeline dependencies installed. Give each revision a fresh output path.

```sh
site=ghost-studio/examples/karska-basin-xl
mission="$site/karska-basin-xl.json"
node ghost-studio/level.mjs verify "$mission"
node ghost-studio/level.mjs validate "$mission"
node --test ghost-studio/test-karska-basin-xl.mjs ridgeline/tests/operation.test.js ridgeline/tests/network.test.js
for scenario in 1 2
do
  node ghost-studio/level.mjs walk "$mission" --operation "$scenario"
  node ghost-studio/level.mjs walk "$mission" --operation "$scenario" --coop
done
npm --prefix ridgeline run build
python3 ghost-studio/test-karska-basin-xl.py
node "$site/standalone.mjs" Karska-Basin-XL.html
npm --prefix ridgeline run build:qa
python3 ghost-studio/headless/browser.py "$mission" --coop --interact
node ridgeline/tests/check-mission-coop.mjs "$mission"
```

The controlled walks disable threats to isolate navigation and interaction. The browser co-op check uses two profiles and an ordered local channel. The editor's general asset-count advisory remains visible on this large terrain. The level validator checks local rendering cost and the negotiated transfer budget.
