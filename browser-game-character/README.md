# Browser Game Character

[Playable demo](https://jonragland.com/browser-game-character/) · [Direct GLB](https://jonragland.com/browser-game-character/browser-game-character.glb)

The playable demo loads `browser-game-character.glb` directly. Serve this folder over HTTP and open `index.html`. Use WASD or the arrow keys to walk, hold Shift to run, drag to orbit and scroll to zoom. On touchscreens, use the joystick and the run button.

## Use the character in another Three.js game

The GLB contains the rig, materials, textures and three looping animations. The model faces local −Z with +Y up. One unit is one meter. Play `Idle` on load to leave the bind pose.

| Clip | Duration | Suggested travel speed |
| --- | ---: | ---: |
| `Idle` | 12 s | 0 m/s |
| `Walk` | 1.076 s | 1.44 m/s |
| `Run` | 0.731 s | 3.68 m/s |

All clips play in place. Move the character's parent in your game and update the mixer with elapsed seconds each frame. The demo handles steering, blending and foot placement on uneven ground in `game.js`.

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const { scene: runner, animations } =
  await new GLTFLoader().loadAsync('https://jonragland.com/browser-game-character/browser-game-character.glb');
scene.add(runner);
const mixer = new THREE.AnimationMixer(runner);
const actions = Object.fromEntries(
  animations.map(clip => [clip.name, mixer.clipAction(clip)])
);
actions.Idle.play();

// In your existing frame loop, call mixer.update(deltaSeconds).
// To start walking, call actions.Walk.reset().play().crossFadeFrom(actions.Idle, 0.2, false).
```

## Character credits

Keep the shorts credit in your game's credits. Use the adapted motion in games and other finished projects under [Adobe's Mixamo terms](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html). Do not redistribute the motion as a standalone asset pack.

- Body, skin, hair, eyes, eyebrows and rig weights from [MakeHuman and MPFB](https://www.makehumancommunity.org/) under CC0.
- [M_Swimming_trunks_01](http://www.makehumancommunity.org/node/329) by Mindfront (Sweden), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fitted, recolored, converted and rigged for this character.
- Original idle animation for Browser Game Character. Walk and run adapted from Adobe Mixamo motion via the [Three.js animation example](https://threejs.org/examples/webgl_animation_skinning_blending.html).

## Demo credits

- [Three.js](https://threejs.org/) r180 with GLTFLoader and mergeGeometries, [MIT license](assets/THREE-LICENSE.txt).
- Orbitron under the [SIL Open Font License](assets/OFL.txt).
- Red Sand, Coast Sand 03 and Rock Face 03 textures from [Poly Haven](https://polyhaven.com/) under CC0.
- Moon texture from [Solar System Scope](https://www.solarsystemscope.com/textures/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Converted to WebP, shaded and colorized.
