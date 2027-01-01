import * as T from 'three'
import { tongs } from './forge-tongs'
import { shortBlade } from './craft'
import { forgeStation } from './forge-stations'
import type { ForgePiece } from './provenance'
import type { forgeBlade } from './forge-blade'
import { partName } from './partNames'
import { materials, types } from './smithy'
import { treatment } from './rare-stock'
import { disposeScene } from './room'
import { workshopGraphics } from './graphics-scale'
import { quality } from './optics'

// Borrow the weapon viewer only while the modal owns the screen. The gallery
// and both workstations use the same WebGL context, including during lessons.
let renderer: T.WebGLRenderer, makeBlade: typeof forgeBlade
export function bindForgeViewer(viewer: T.WebGLRenderer, model: typeof forgeBlade) {
  renderer = viewer
  makeBlade = model
}

// One draw for all the hot scale. Hammer blows throw it out across the face.
// At the wheel the stream leaves along the tangent of the turning stone.
function sparks(scene: T.Scene, grinding: boolean) {
  const paths = Array.from({length: grinding ? 76 : 46}, () => {
    const a = Math.random() * Math.PI * 2
    const speed = .45 + Math.random() * 1.75
    return {
      x: grinding ? Math.random() - .5 : Math.cos(a) * speed,
      y: grinding ? Math.random() * .74 : .25 + Math.random() * 1.28,
      z: grinding ? 1 + speed : Math.sin(a) * speed,
      life: .08 + Math.random() * .24,
      offset: Math.random(),
    }
  })
  const geometry = new T.BufferGeometry()
  const points = new T.BufferAttribute(new Float32Array(paths.length * 6), 3)
  const colors = new T.BufferAttribute(new Float32Array(paths.length * 6), 3)
  geometry.setAttribute('position', points)
  geometry.setAttribute('color', colors)
  const trails = new T.LineSegments(geometry, new T.LineBasicMaterial({
    transparent: true, vertexColors: true, depthWrite: false, blending: T.AdditiveBlending,
  }))
  trails.frustumCulled = false
  const light = new T.PointLight(0xff7721, 0, .48)
  const glowMap = document.createElement('canvas')
  glowMap.width = glowMap.height = 96
  const ctx = glowMap.getContext('2d')!
  const falloff = ctx.createRadialGradient(48,48,0,48,48,48)
  falloff.addColorStop(0,'#fff0a8')
  falloff.addColorStop(.18,'#ff96164d')
  falloff.addColorStop(1,'#ff490000')
  ctx.fillStyle = falloff
  ctx.fillRect(0,0,96,96)
  const flash = new T.Sprite(new T.SpriteMaterial({
    map: new T.CanvasTexture(glowMap), transparent: true, depthWrite: false, depthTest: false, blending:T.AdditiveBlending,
  }))
  flash.renderOrder = 1
  flash.scale.setScalar(.19)
  scene.add(flash)
  scene.add(trails, light)
  return (height: number, ms: number, still: boolean) => {
    const active = ms >= 0 && (grinding || ms < 320)
    const flare = active ? (grinding ? 1 : Math.exp(-ms / 63)) : 0
    flash.position.y = height
    flash.material.opacity = flare * (grinding ? .84 : 1.5)
    flash.visible = flare > .01
    light.position.set(0, height + .044, .03)
    light.intensity = (grinding ? 0 : .083) + flare * (grinding ? .12 : .35)
    trails.visible = active && !still
    if (!trails.visible) return
    for (const [i, path] of paths.entries()) {
      const {x, y, z, life, offset} = path
      const age = grinding ? (ms / 1000 + offset * life) % life : ms / 1000
      const glow = Math.max(0, 1 - age / life)
      for (let j = 0; j < 2; j++) {
        const t = Math.max(0, age - j * .023)
        const k = 2 * i + j
        points.setXYZ(k, x * t, height + .005 + y * t - 4.9 * t * t, z * t)
        colors.setXYZ(k, glow * (j ? .65 : 2), glow ** 2 * .83, glow ** 4 * .36)
      }
    }
    points.needsUpdate = colors.needsUpdate = true
  }
}

type Station = Awaited<ReturnType<typeof forgeStation>>
export type Work = ForgePiece | 'scrap'

export function forgeView(host: HTMLElement, kind: 'anvil' | 'wheel', work: Work) {
  const wheel = kind === 'wheel'
  const canvas = renderer.domElement
  const home = document.createComment('weapon viewer')
  const size = renderer.getSize(new T.Vector2()), ratio = renderer.getPixelRatio()
  canvas.replaceWith(home)
  canvas.inert = true
  host.append(canvas)
  const scene = new T.Scene()
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info')
  const {baked, emulated} = workshopGraphics(quality(), ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '')
  const budget = emulated ? 135000 : baked ? 320000 : 800000
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, .02, 8)
  const key = new T.DirectionalLight(0xe1efff, 2.5)
  key.position.set(-1, 2, 1)
  const fire = new T.DirectionalLight(0xff994d, 3.6)
  fire.position.set(1, .55, -1)
  scene.add(new T.HemisphereLight(0xfff3df, 0x70442d, 1.1), key, fire)
  const spray = sparks(scene, wheel)

  // Only a lesson uses scrap. An incomplete historical record can still be
  // played using the gauges, without substituting a different smith's blade.
  const practice = work === 'scrap'
  const type = practice ? 3 : work.type
  const pattern = practice ? 1 : work.parts?.[0]
  const name = type != null && pattern ? partName(type, 0, pattern) : undefined
  const blade = name ? makeBlade(practice ? undefined : work) : undefined
  const plate = document.createElement('div')
  plate.className = 'forgeLabel'
  if (blade && type != null) {
    scene.add(blade.root)
    if (type === 0 || shortBlade(type)) blade.root.add(tongs(blade.jaw))
    canvas.dataset.type = String(type)
    canvas.dataset.pattern = String(pattern)
    const extra = practice ? undefined : treatment(work.treatment)
    const metal = practice ? 'Scrap' : extra && (extra.use === 'Edge' || extra.use === 'Head')
      ? extra.name : work.material != null && materials[work.material]
    const title = type === 4 ? 'Mace · ' + name : name + ' ' + types[type].toLowerCase()
    plate.textContent = metal ? title + ' · ' + metal : title
  } else plate.textContent = 'Original design unavailable'
  host.append(plate)

  let station: Station | undefined, closed = false, frame = 0
  let aspect = 1
  camera.position.set(wheel ? .6 : -.28, wheel ? .6 : .71, 1).setLength(3)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()
  const bounds = new T.Box3(), middle = new T.Vector3()
  function frameWork() {
    // Slide the frame just enough to keep the ends in sight on a long draw.
    // A fixed projection within each pass keeps the work surface steady.
    const span = blade?.length ?? .65
    const depth = blade?.width ?? .1
    if (blade) {
      blade.root.updateMatrixWorld()
      bounds.setFromObject(blade.metal).applyMatrix4(camera.matrixWorldInverse)
      bounds.getCenter(middle)
    }
    const top = Math.max(bounds.max.y + .036, wheel ? .19 : .235 + (blade?.thickness ?? 0))
    const bottom = Math.min(bounds.min.y - .05, wheel ? -.28 : -.19)
    const height = Math.max(wheel ? .55 : .54, (span + .24) / aspect,
      depth * .8 + .34, top - bottom)
    const width = height * aspect
    const offset = T.MathUtils.clamp(middle.x * .63, -width * .25, width * .25)
    const elevation = T.MathUtils.clamp((wheel ? -.08 : .016) + middle.y * .4,
      top - height / 2, bottom + height / 2)
    camera.left = offset - width / 2
    camera.right = offset + width / 2
    camera.top = elevation + height / 2
    camera.bottom = elevation - height / 2
    camera.updateProjectionMatrix()
  }

  let section = 0, previous = 0, changeAt = -Infinity, strikeAt = -Infinity
  let angle = 0, contact = false, elapsed = 0, feed = 0, rotation = 0
  let liftedAt = -Infinity
  const grip = new T.Vector3(.28, .066, 0)
  const yaw = -.78
  const wrist = grip.clone().applyAxisAngle(new T.Vector3(0, 1, 0), yaw)
  let landed = true
  const clock = () => Number(document.timeline.currentTime ?? performance.now())
  function draw(now: number) {
    frame = 0
    if (!station || closed) return
    const {hammer, rotor} = station
    let moving = false
    if (!wheel && hammer) {
      // Show the point of impact even when the display skipped the downstroke.
      let age = still ? Infinity : now - strikeAt
      if (!landed && age >= 58) {
        age = 79
        landed = true
        changeAt = Math.max(changeAt, now + 21)
      }
      const travel = still ? 1 : T.MathUtils.smoothstep(now - changeAt, 0, 155)
      const zone = T.MathUtils.lerp(previous, section, travel)
      const face = blade?.hammer(zone) ?? 0
      const impact = age - 58
      const rise = Math.max(0, impact - 25)
      const arc = impact < 0 ? 1 - (age / 58) ** 2 :
        .22 * Math.sin(Math.PI * Math.min(1, rise / 87)) + T.MathUtils.smoothstep(rise, 36, 215)
      // Rotate around the grip, keeping the flat striking face parallel to
      // the anvil at the bottom of the arc.
      hammer.rotation.set(0, yaw, -.41 * arc, 'YXZ')
      hammer.position.copy(grip).applyQuaternion(hammer.quaternion).negate().add(wrist)
      hammer.position.y += face
      blade?.heat(.73 + .27 * (impact < 0 ? 0 : Math.exp(-impact / 150)))
      spray(face, impact, still)
      moving = travel < 1 || age < 490
    } else if (wheel && rotor) {
      const coast = T.MathUtils.clamp((now - liftedAt) / 340, 0, 1)
      if (!still) rotor.rotation.x = contact ? rotation + elapsed * .011 : rotation + 1.87 * (2 - coast) * coast
      blade?.grind(section + (still ? 0 : feed), angle)
      if (blade && !contact) blade.root.position.y += .046
      spray(0, contact ? elapsed : -1, still)
      moving = !contact && coast < 1
    }
    frameWork()
    renderer.render(scene, camera)
    if (!canvas.dataset.station) canvas.dataset.station = kind
    if (moving && !still) schedule()
  }
  function schedule() {
    if (!frame && !closed) frame = requestAnimationFrame(draw)
  }
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h || closed) return
    aspect = w / h
    renderer.setDrawingBufferSize(w, h, Math.min(devicePixelRatio, 2, Math.sqrt(budget / (w * h))))
    schedule()
  })
  resize.observe(host)
  void forgeStation(kind).then(model => {
    if (closed) return model.dispose()
    station = model
    scene.add(model.root)
    if (model.hammer) scene.add(model.hammer)
    schedule()
  })
  return {
    select(zone: number) {
      // A quick manual change must not move the steel under a falling hammer.
      const now = clock()
      if (landed && now >= changeAt) {
        previous = section
        changeAt = now
      }
      section = zone
      canvas.dataset.section = String(zone)
      schedule()
    },
    strike(zone: number) {
      previous = zone
      strikeAt = clock()
      landed = still
      // Auto-advance can select the next zone before this blow has landed.
      changeAt = strikeAt + 100
      schedule()
    },
    grind(zone: number, degrees: number, pressing: boolean, ms: number, progress: number) {
      if (pressing !== contact) {
        if (pressing) rotation = station?.rotor?.rotation.x ?? 0
        else {
          rotation += elapsed * .011
          liftedAt = clock()
        }
      }
      if (canvas.dataset.contact !== String(pressing)) canvas.dataset.contact = String(pressing)
      if (zone !== section || !canvas.dataset.section) canvas.dataset.section = String(zone)
      section = zone
      angle = degrees
      contact = pressing
      elapsed = ms
      feed = -.38 + .76 * Math.min(1, progress / 50)
      schedule()
    },
    dispose() {
      closed = true
      resize.disconnect()
      cancelAnimationFrame(frame)
      station?.dispose()
      blade?.dispose()
      disposeScene(scene)
      home.replaceWith(canvas)
      canvas.inert = false
      for (const key of ['type','pattern','station','section','contact']) delete canvas.dataset[key]
      renderer.setDrawingBufferSize(size.x, size.y, ratio)
    },
  }
}
