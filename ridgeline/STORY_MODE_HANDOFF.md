# Story Mode · Session A / Prompt 1

Branch `story-mode/01-foundation` from `ce501ad`. **Integration contract for Session B** (implementation and verification in progress). Fetch this branch for the handoff. Integrate from main after the foundation merges. Session B owns the production map and voice assets. Leave shared schema, network and Commander builds to A until integration.

## Authoring contract

Keep the normal **v5 Operations** file. Use `deployment:{index:1,seed:42}` and the existing top-level v4 `battlefield` including `territory` unchanged. Index 0 still plays standalone territory. Select a nonzero operation for a primary assignment alongside the independent battle. For territory supply `posts:[]`, `support:1`, `vehicles:"all"` (armies already own the force budget). Use the usual Alpha/Bravo starts with clear jeep parking. Do not add a second territory goal. Use `createOperation(map,'raid')` from `ridgeline/src/operation-plan.js` or the Level CLI. Set these fields on the operation.

- `story:{}` opts into the notebook, radio and unaided discovery. `brief` is the known local orders (1–140 characters, include landmark directions for search and exit). `exit` is the normal extraction zone. Use two unconditional All stages, required `search` then required `extract`. An optional search in the same stage is missable when the stage advances.
- On a search goal, `intel:{title,source,text}` describes **acquired** evidence (one line per field, max 64/48/320 characters). Required versus optional follows `goal.optional`. Use the ordinary open interaction point `at:{x,z,radius:0,alternates:[{x,z,radius:0},...]}`. The base point counts, so add 3–4 alternates for 4–5 sites. Omit `other` when using `alternates`. Place ordinary desk props or other believable scenery beside the points. Only the selected point is interactive. Leave 1.5 m clear in front of a desk. Keep alternatives distinct and simultaneous goals 5 m apart.
- Level CLI recipe syntax for the same search area is `at:{at:[x,z],alternates:[[x,z],[x,z],[x,z]]}`. Other fields above use identical spelling in recipes and files.
- Optional `story.radio` keys are `briefing`, `context`, `recovered`, `request`, `won`, `lost`, `draw`. Each value is `{text,source?,clip?}` (one line, max 320/48/64, clip is a local symbolic ID). Generic recovery orders and confirmation have text defaults. Context defaults to brief. Request fires once while the battle is active and the enemy has superiority. Outcomes refer to the battle only. Recorded voice playback belongs to the next increment. No URLs or audio bytes in mission files.

A will append source paths, reproducible fixture, controls and verification here before merge.
