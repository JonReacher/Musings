import * as T from 'three'
import { copyPiece } from './exhibits'
import { effigy, gauntlet } from './trialModels'

export const knightMark = [-3.7, 1.45, 6.5, -3.7, 8.12]
const actions = [
  { name: 'Sweep', duration: 760, side: 1, lift: 0 },
  { name: 'Rise', duration: 850, side: -1, lift: -1 },
  { name: 'Drop', duration: 940, side: 0, lift: 1 },
]
export function strawKnight(scene, camera, root, sword, style, player, sound) {
  const stand = new T.Group(),
    rig = new T.Group(),
    pivot = new T.Group(),
    socket = new T.Group()
  stand.position.set(knightMark[0], 0, knightMark[2])
  scene.add(stand, camera)
  camera.add(rig)
  rig.add(pivot)
  pivot.add(socket)
  const fill = new T.PointLight(0xffe5cc, 2.3, 2.7)
  fill.position.set(-0.4, 1.87, 1.34)
  stand.add(fill)
  const body = effigy(stand),
    flex = gauntlet(pivot)
  rig.visible = false
  const chips = new T.Group()
  stand.add(chips)
  const straw = new T.BoxGeometry(0.005, 0.047, 0.006),
    dust = new T.SphereGeometry(0.007, 5, 4)
  const pale = new T.MeshBasicMaterial({ color: 0xffdfa0 }),
    amber = new T.MeshBasicMaterial({ color: 0xca883d })
  for (let i = 0; i < 42; i++)
    chips.add(new T.Mesh(i % 3 ? straw : dust, i % 2 ? pale : amber))
  chips.visible = false
  const hud = document.createElement('div')
  hud.id = 'trial'
  hud.hidden = true
  hud.innerHTML = `<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep · Space</button><button id="rise">Rise · R</button><button id="drop">Drop · F</button><button id="leaveTrial">Leave</button></footer>`
  root.append(hud)
  const button = (id) => hud.querySelector<HTMLButtonElement>('#' + id)!
  const note = hud.querySelector('output')!,
    bar = hud.querySelector('progress')!
  const controls = ['swing', 'rise', 'drop'].map(button)
  let items = [],
    idx = 0,
    count = 0,
    reach = 0,
    start: number | null = null,
    hit = false,
    action = actions[0],
    entered = 0
  function reset() {
    socket.traverse((o) => {
      if (o.isMesh) {
        o.geometry.dispose()
        if (o.material.map?.image instanceof HTMLCanvasElement)
          o.material.map.dispose()
        o.material.dispose()
      }
    })
    socket.clear()
    body.rotation.set(0, 0, 0)
    chips.visible = rig.visible = false
    start = null
    hit = false
  }
  function progress() {
    bar.value = count
    hud.querySelector('b')!.textContent = Math.round((count / 3) * 100) + '%'
  }
  function show() {
    reset()
    const item = items[idx]
    count = 0
    progress()
    button('cycle').hidden = items.length < 2
    controls.forEach((b) => (b.hidden = !item))
    hud.querySelector('.assessment')!.hidden = !item
    hud.querySelector('strong')!.textContent = item
      ? item.name + ' · Tier ' + item.tier + ' · #' + item.id
      : 'The straw knight'
    note.textContent = item
      ? 'Choose an action or tap the scene.'
      : 'Forge a piece and bring it here to test.'
    if (!item) return
    const { frame, size } = copyPiece(item, sword, style)
    const length = [0.83, 0.71, 1, 0.53, 0.72][item.type] ?? 0.78
    frame.scale.setScalar(length / size.x)
    frame.position.x = length * [0.35, 0.29, 0.19, 0.27, 0.29][item.type]
    reach = frame.position.x + length * 0.47
    socket.add(frame)
    entered = performance.now()
    rig.visible = true
  }
  function leave() {
    reset()
    hud.hidden = true
    root.classList.remove('testing')
    items = []
  }
  function swing(index = 0) {
    if (start !== null || !items.length) return
    if (count === 3) {
      count = 0
      progress()
    }
    action = actions[index]
    start = performance.now()
    hit = false
    note.textContent = action.name + '…'
    sound(false, index)
  }
  button('leaveTrial').onclick = leave
  controls.forEach((b, i) => (b.onclick = () => swing(i)))
  button('cycle').onclick = () => {
    if (items.length) {
      idx = (idx + 1) % items.length
      show()
    }
  }
  const smooth = (v) => T.MathUtils.smoothstep(v, 0, 1)
  const pose = new T.Quaternion(),
    rotation = new T.Euler()
  return {
    get active() {
      return !hud.hidden
    },
    leave,
    swing,
    enter() {
      const s = player()
      if (!s) return
      items = s.items.filter((a) => a.id && a.parts)
      idx = Math.max(
        0,
        items.findIndex((a) => a.id === s.equipped),
      )
      hud.hidden = false
      root.classList.add('testing')
      show()
    },
    update(ms) {
      if (hud.hidden || !items.length) return
      const { duration, side, lift, name } = action
      const t = start === null ? 0 : Math.max(0, (ms - start) / duration)
      const wind = smooth(t / 0.22) * (1 - smooth((t - 0.22) / 0.2))
      const contact = smooth((t - 0.22) / 0.2) * (1 - smooth((t - 0.45) / 0.55))
      const follow = Math.sin(Math.PI * smooth((t - 0.42) / 0.53))
      const idle = ms * 0.0023,
        showHand = smooth((ms - entered) / 360)
      const x = Math.min(0.31, 0.31 * camera.aspect)
      pivot.position.set(
        x + 0.006 * Math.sin(idle) + side * 0.14 * wind,
        -0.162 + 0.009 * Math.cos(idle) + lift * 0.21 * wind,
        -0.72 + 0.07 * wind,
      )
      pivot.position.lerp(new T.Vector3(0.035, -0.086, reach - 1.34), contact)
      pivot.position.x -= follow * 0.14 * side
      pivot.position.y -= follow * 0.12 * lift + 0.32 * (1 - showHand)
      pivot.rotation.set(
        0.04,
        0.32 + 0.02 * Math.cos(idle),
        1.54 + 0.025 * Math.sin(idle) + wind * (lift * 0.65 - side * 0.46),
        'YXZ',
      )
      pose.setFromEuler(
        rotation.set(
          0,
          1.62 + follow * side * 0.32,
          -lift * follow * 0.31,
          'YXZ',
        ),
      )
      pivot.quaternion.slerp(pose, contact)
      flex(0.3 + 0.65 * (wind + contact) + 0.05 * Math.sin(idle))
      if (t >= 0.42 && !hit) {
        hit = true
        count++
        progress()
        note.textContent =
          count === 3
            ? 'Assessment complete · ' +
              items[idx].quality +
              ' · Test again anytime'
            : name + ' strike · Assessment in progress…'
        sound(true, actions.indexOf(action))
      }
      if (hit) {
        const f = Math.min(1, (t - 0.42) / 0.58),
          bounce = Math.sin(f * 10) * (1 - f) ** 2
        body.rotation.set(
          -0.105 * bounce,
          -side * 0.16 * bounce,
          side * 0.042 * bounce,
        )
        chips.visible = f < 1
        chips.children.forEach((o, i) => {
          o.position.set(
            f * (0.55 * Math.sin(i * 7) - side * 0.22),
            1.28 + f * (0.98 + Math.cos(i * 7) - lift * 0.26) - 1.64 * f * f,
            0.32 + f * (i % 7) * 0.093,
          )
          o.rotation.set(f * 11, i, i + f * 9)
          o.scale.setScalar(1 - f)
        })
      }
      if (t >= 1) {
        start = null
        hit = false
      }
    },
  }
}
