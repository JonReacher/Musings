# Larkspur Pass

[Open the full map in 3D](https://jonragland.com/ghost-studio/?mission=larkspur-pass&profile=enhanced&assets=high) · [Interactive field guide](../../guide/index.html) · [Reference PDF](../../guide/Ghost-Studio-Larkspur-Pass.pdf)

A forested valley, a rescue in a tent camp and a second settlement over the ridge. Open **Ghost Studio → Open → Larkspur Pass**, or import the [editable map](larkspur-pass.json) into the matching Studio or Commander.

The full and Light editions blend 80% of the Arma-inspired daylight grade with 20% of the original colors. A selective green adjustment keeps the foliage olive in sun and shade. The preset travels with the exported mission as `environment.colorGrade`. Append `&grade=original` to the launch link to compare the same draft and graphics settings with the grade disabled. The tactical map, night lighting and sensor modes keep their original colors.

![Original lighting across the lake toward the village and surrounding slopes](lake.jpg)

## Explore the valley

Choose **Playtest** in Studio and again in the briefing. Alpha and Bravo start on the southeast shore. Follow the dirt road north through the village to the camp. Enter the east tent, bring a squadmate to the scout and press **E**. Lead the scout north to the extraction marker. Nine guards cover the two roads and the camp. Press **Tab** to check your route.

For a [performance check](../../docs/PERFORMANCE.md#full-quality-webgl-playtests), pause with **P** and select **Save stats**. Include the turn back toward camp near extraction with the squad in view. Use the same graphics settings and window size for each run.

In Studio, press **3** for the 3D view and **2** for the map. The original map spans 320 m. Coordinates below are in metres from the centre, with north toward negative Z.

| Where to look | X, Z | What to try |
| --- | --- | --- |
| Lake | −12, 50 | Inspect the transition from the shallow bed through damp soil and reeds to taller grass. |
| Village | 0, −32 | Follow the street through the graded site and check the slopes behind the houses. |
| Camp | 0, −106 | Choose **Features → Grass**. Select circle 1 and switch between **Bare** and **Native**. |
| Meadow | −22, 72 | Circle 2 grows at 150% density. Try **Bare → Show original** in 3D. |
| Creek | 130, −26 | Follow the east valley south toward the town. |
| Pond | −134, −52 | Try a small circle of **Shrubs** on the bank. |

[Meadow](meadow.jpg) · [Village](village.jpg) · [Camp preview in Studio](studio.jpg)

## Make a variation

Try **Features → Camp**. The preview shows which generated plants need to move. Clear **Include buildings** to leave the clearing open. Use **Show original** to inspect the same hillside, then **Apply** to keep one version or **Cancel** to leave the map alone.

The original uses **Mountain valley**, seed 443, 87% relief and the **Temperate forest** pack. Three planting passes added 422 trees, 290 shrubs and 83 rocks. Select an untouched member of a pass and choose **Remove batch** to clear that layer.

Try **Packs → Alpine pass → Apply**. The two grass circles and 115% field density adapt immediately. Choose **Features → Trees → Replace generated trees** and adjust the quantity to grow a stand of firs under the new biome's rules. Choose **Show original** to compare. Repeat for **Shrubs** or **Rocks**. Each pass has its own undo step.

The 843 assets exceed Studio’s default personal reminder of 640. To try a [lighter version](larkspur-pass-light.json), import it in Studio or Commander. It keeps all 422 trees and leaves 623 assets. Check **Performance** beside the 3D view to compare triangle counts at the same location.

To make it yourself, choose **Features → Shrubs → Whole map → Replace generated shrubs**, set **Quantity** to **70**, use seed **443** and apply. In **Grass**, change the field to **75%** and the second circle to **100%**. The first circle keeps the camp clear.

## Reproduce and check

The [complete reproduction guide](../../docs/LARKSPUR_PASS_REPRODUCTION.md) gives every placement seed, resolved location, road grade, build checksum and repeatable view, plus the full-resolution laptop results.

The [generator](generate.mjs) uses the same Features, road grading and terrain functions as the editor. It also lays out the patrols, rescue, extraction and connecting roads. Run from the repository root with Node 24. Use a fresh output file to keep personal edits.

```sh
node ghost-studio/examples/larkspur-pass/generate.mjs > larkspur-copy.json
node ghost-studio/examples/larkspur-pass/generate.mjs --light > larkspur-light-copy.json
node ghost-studio/level.mjs validate larkspur-copy.json --limit 5
node ghost-studio/level.mjs validate larkspur-light-copy.json --limit 5
node --test ghost-studio/test-larkspur.mjs
```

The tests reproduce the file, check door clearance and patrols, and walk the rescue route from both starts by day and night. Each walk runs with the route cleared, then with all nine enemies on Regular with the 100 m Squad skill range and **Weapons free**. Both squads start on Hold fire. The default skill range is 100 feet. Combat balance still depends on difficulty and how you lead the squads.
