import { contacts } from './assessment'
import * as T from 'three'
import { copyPiece } from './exhibits'
import { effigy, gauntlet } from './trialModels'

// Poses use camera-space hand positions followed by wrist angles in radians.
// Each clip travels through its own contact orientation and follow-through.
const actions = [
  {
    name: 'Sweep',
    duration: 670,
    side: 1,
    lift: 0,
    impact: 0.39,
    ready: [0.46, -0.04, -0.64, 0.8, 0.35, 0.48],
    touch: [0.92, 2.05, 0.04],
    finish: [-0.29, -0.1, -0.69, 1.4, 2.8, 0.18],
  },
  {
    name: 'Rise',
    duration: 790,
    side: -1,
    lift: -1,
    impact: 0.43,
    ready: [-0.16, -0.35, -0.7, -0.65, 2.35, -0.45],
    touch: [-0.55, 1.31, 0.43],
    finish: [0.28, 0.19, -0.64, -0.44, 0.86, 1.18],
  },
  {
    name: 'Drop',
    duration: 930,
    side: 0,
    lift: 1,
    impact: 0.52,
    ready: [0.12, 0.26, -0.57, 0.08, 0.48, 1.79],
    touch: [0.13, 1.53, -0.39],
    finish: [-0.045, -0.32, -0.68, 0.25, 1.85, -1.04],
  },
]
export function strawKnight(
  scene,
  camera,
  root,
  sword,
  style,
  player,
  sound,
  save,
  knightMark: readonly [number, number, number],
) {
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
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep · Space</button><button id="rise">Rise · R</button><button id="drop">Drop · F</button><button id="leaveTrial">Leave</button></footer>`
  root.append(hud)
  const button = (id) => hud.querySelector<HTMLButtonElement>('#' + id)!
  const note = hud.querySelector('output')!,
    bar = hud.querySelector('progress')!
  const range = hud.querySelector('.range')!
  const completed = () =>
    'Assessment complete · ' + items[idx].quality + ' · Practice freely'
  let resolved = false,
    queued: number | null = null
  const controls = ['swing', 'rise', 'drop'].map(button)
  let padLabels = false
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
    queued = null
    resolved = false
    body.position.y = 0
    body.scale.y = 1
    body.rotation.set(0, 0, 0)
    chips.visible = rig.visible = false
    start = null
    controls.forEach((b) => b.classList.remove('acting'))
    hud.ariaBusy = 'false'
    hit = false
  }
  function progress() {
    bar.value = count
    hud.querySelector<HTMLElement>('.assessment')!.classList.toggle('complete', count === 3)
    hud.querySelector('label')!.textContent =
      count === 3 ? '✓ Tested' : 'Testing progress'
    hud.querySelector('b')!.textContent = Math.round((count / 3) * 100) + '%'
  }
  function show() {
    reset()
    const item = items[idx]
    count = contacts(item)
    range.textContent = ''
    progress()
    button('cycle').hidden = items.length < 2
    controls.forEach((b) => (b.hidden = !item))
    hud.querySelector<HTMLElement>('.assessment')!.hidden = !item
    hud.querySelector('strong')!.textContent = item
      ? item.name + ' · Tier ' + item.tier + ' · #' + item.id
      : 'The straw knight'
    note.textContent = item
      ? count === 3
        ? completed()
        : count
          ? 'Assessment in progress…'
          : 'Choose an action or tap the scene.'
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
    if (!items.length) return
    if (start !== null) {
      if (resolved) queued = index
      return
    }
    queued = null
    action = actions[index]
    start = performance.now()
    controls.forEach((b, i) => b.classList.toggle('acting', i === index))
    hud.ariaBusy = 'true'
    hit = false
    if (count < 3) note.textContent = action.name + '…'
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
  const hand = new T.Vector3(),
    offset = new T.Vector3(),
    target = new T.Vector3(),
    atContact = new T.Quaternion()
  const pose = new T.Quaternion(),
    rotation = new T.Euler()
  return {
    get active() {
      return !hud.hidden
    },
    leave,
    swing,
    enter(itemId) {
      const s = player()
      if (!s) return
      items = s.items.filter((a) => a.id && a.parts)
      idx = Math.max(
        0,
        items.findIndex((a) => a.id === (itemId ?? s.equipped)),
      )
      hud.hidden = false
      root.classList.add('testing')
      show()
    },
    update(ms) {
      if (hud.hidden || !items.length) return
      const { duration, side, lift, name, impact, ready, touch, finish } =
        action
      const distance = Math.hypot(
        camera.position.x - knightMark[0],
        camera.position.z - knightMark[2],
      )
      const inRange = distance <= 1.74 + reach * 0.32
      const usingPad = document.body.classList.contains('usingPad')
      if (usingPad !== padLabels) {
        padLabels = usingPad
        const keys = usingPad ? ['X', 'Y', 'RT'] : ['Space', 'R', 'F']
        controls.forEach((button, i) => button.textContent = actions[i].name + ' · ' + keys[i])
      }
      const hint =
        (inRange ? 'In range' : 'Move closer') +
        ' · ' +
        distance.toFixed(1) +
        ' m · ' +
        (usingPad ? 'Left stick' : matchMedia('(pointer:coarse)').matches ? 'Drag stick' : 'WASD') +
        ' to move'
      if (range.textContent !== hint) range.textContent = hint
      range.classList.toggle('far', !inRange)

      // Briefly hold the contact pose, including on slower frames.
      let t =
        start === null ? 0 : Math.min(1, Math.max(0, (ms - start) / duration))
      if (!resolved && t >= impact) {
        resolved = true
        start = ms - impact * duration
        t = impact
        hit = inRange
        if (hit) {
          const completing = count === 2
          if (count < 3) {
            items[idx].trialHits = ++count
            save()
            progress()
          }
          note.textContent =
            count === 3
              ? completed()
              : name + ' strike · Assessment in progress…'
          sound(true, actions.indexOf(action), completing)
        } else
          note.textContent =
            count === 3 ? completed() : 'Out of range · Move closer'
      }
      const idle = ms * 0.0023,
        showHand = smooth((ms - entered) / 360)
      const x = Math.min(0.31, 0.31 * camera.aspect)
      pivot.position.set(
        x + 0.006 * Math.sin(idle),
        -0.162 + 0.009 * Math.cos(idle),
        -0.72,
      )
      pivot.rotation.set(
        0.04,
        0.32 + 0.02 * Math.cos(idle),
        1.54 + 0.025 * Math.sin(idle),
        'YXZ',
      )
      const wind = smooth(t / (impact - 0.18))
      const drive = smooth((t - impact + 0.18) / 0.18)
      const sweep = smooth((t - impact - 0.045) / 0.205)
      const recovery = smooth((t - impact - 0.25) / (0.75 - impact))
      const weight = wind * (1 - recovery)
      if (weight > 0) {
        const width = Math.min(1, camera.aspect + 0.18)
        hand.set(ready[0] * width, ready[1], ready[2])
        pose.setFromEuler(rotation.set(ready[3], ready[4], ready[5], 'YXZ'))
        atContact.setFromEuler(
          rotation.set(touch[0], touch[1], touch[2], 'YXZ'),
        )
        // Keep the animated tip attached to the cloth as the camera circles.
        target.set(knightMark[0], 1.28, knightMark[2] + 0.31)
        camera.worldToLocal(target)
        target.z = Math.max(target.z, -(1.43 + reach * 0.32))
        offset.set(-reach, 0, 0).applyQuaternion(atContact)
        hand.lerp(target.add(offset), drive)
        pose.slerp(atContact, drive)
        target.set(finish[0] * width, finish[1], finish[2])
        hand.lerp(target, sweep)
        pose.slerp(
          atContact.setFromEuler(
            rotation.set(finish[3], finish[4], finish[5], 'YXZ'),
          ),
          sweep,
        )
        pivot.position.lerp(hand, weight)
        pivot.quaternion.slerp(pose, weight)
      }
      pivot.position.y -= 0.32 * (1 - showHand) * (1 - weight)
      flex(0.3 + 0.65 * weight + 0.05 * Math.sin(idle))
      if (hit) {
        const f = Math.min(1, (t - impact) / (1 - impact))
        const bounce = Math.sin(f * 10) * (1 - f) ** 2
        body.rotation.set(
          -(0.1 + 0.06 * lift) * bounce,
          -side * 0.26 * bounce,
          side * 0.085 * bounce,
        )
        body.position.y = -lift * 0.12 * bounce
        body.scale.y = 1 - Math.max(lift, 0) * 0.045 * bounce
        pivot.position.z += 0.08 * bounce
        chips.visible = f < 1
        chips.children.forEach((o, i) => {
          o.position.set(
            f * (0.55 * Math.sin(i * 7) - side * 0.47),
            1.28 + f * (0.98 + Math.cos(i * 7) - lift * 0.68) - 1.64 * f * f,
            0.32 + f * (i % 7) * 0.093,
          )
          o.rotation.set(f * 11, i, i + f * 9)
          o.scale.setScalar(1 - f)
        })
      }
      if (t >= 1) {
        start = null
        controls.forEach((b) => b.classList.remove('acting'))
        hud.ariaBusy = 'false'
        hit = resolved = false
        if (queued !== null) swing(queued)
      }
    },
  }
}
