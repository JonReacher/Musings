# Inferno field exercises

Open a template in [Ghost Studio](https://jonragland.com/ghost-studio/) or import its mission JSON. Choose **Playtest → Deploy squad** with the authored time of day. Move with WASD, approach the scout, press **E** once to release them and stay together in the green extraction zone. Let your squad return fire. **Esc → Back to editor** returns to the map. These three missions are Studio examples and stay outside the Commander roster.

### [Ember Square](ember-square.json) · [Recipe](ember-square.recipe.json)

![Flames break through upper windows as soldiers cross the lit avenue](screenshots/ember-square.png)

Look up at the two burning facades along the avenue. Follow the road north past the downed wire, then look left behind the sandbags. After the rescue, double back south through the rear gate. The independent battle can continue without you. For a longer look, stay in cover and watch the two armored approaches either side of the square.

The Inferno director commands up to 32 independent fighters, two tanks, two carriers, two machine guns and two helicopters. Mortar and artillery strikes can injure soldiers. The first impact trips the lamps. Eleven conditional incidents are eligible as the front changes. Victory depends on the rescue regardless of who holds the square.

### [White Quay](white-quay.json) · [Recipe](white-quay.recipe.json)

![Smoke across the freight lane between red and blue containers](screenshots/white-quay.png)

Walk north between the freight containers. Listen for a low flyover and watch the lorry to the left catch fire on approach. Collect the scout at the customs crossing, then continue north to the waterfront. The smoke line is a cosmetic path preset. Use solid cover to avoid the guards.

### [Last Bell](last-bell.json) · [Recipe](last-bell.recipe.json)

![A tracer crosses the snow-covered market below the church](screenshots/last-bell.png)

Head north through the tracer fire to the church steps and take the scout east past the market stalls. The gunfire across the street is an editable group of flashes, tracers and reports. The guards beyond it can raise the alarm and trigger a secondary burst by the rubble. The snow scene uses Studio's reduced daylight exposure for dusk.

## Reproduce and check

From the repository root, with Node 24 and Commander's packages installed, use a new output path for a revision.

```sh
node ghost-studio/level.mjs build ghost-studio/examples/inferno/ember-square.recipe.json -o revised-square.json
node ghost-studio/level.mjs verify revised-square.json
node ghost-studio/level.mjs validate revised-square.json
node --test ghost-studio/test-inferno-missions.mjs
```

All three saved missions reproduced byte for byte and passed static validation with zero warnings. Both co-op starts had a route to the scout and on to extraction. The solo test used ordinary movement and interaction at 30 Hz with threats enabled. The leader fired zero shots. The squad AI remained active.

| Mission | Scenery seed | Solo rescue and extraction |
| --- | ---: | ---: |
| Ember Square | 341 | 21.87 s |
| White Quay | 624 | 24.53 s |
| Last Bell | 741 | 22.23 s |

Ember Square used battle seed 7. Both sides fired, tanks, mounted guns and a helicopter engaged, and four mortar rounds and three artillery shells landed. Normal play rolls a fresh battle. These runs establish a viable route. They do not measure online latency, rendering performance or difficulty over many rolls.
