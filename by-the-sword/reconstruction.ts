import type { WorkshopTools } from './workshop-tools'
import * as T from 'three'
import type { ambientField } from './ambient-field'
import { ray } from './floor-light'
import { canvasTex, seeded, workshopImage } from './surfaces'
import { disposeScene } from './room'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

// The sculpted sacks use the same metre-based planar UVs as the stone.
// A small repeating flax weave catches the folds and darkens at the seams.
function sacking() {
  const rng = seeded(729)
  const map = canvasTex(256, 256, (c: CanvasRenderingContext2D) => {
    const pixels = c.createImageData(256, 256)
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        const offset = 4 * (x + y * 256)
        const thread = ((x >> 2) + (y >> 2)) % 2 ? x : y
        const l = 116 + 27 * Math.sin(((thread % 4) * Math.PI) / 2) + 53 * rng()
        pixels.data.set([l, l * 0.91, l * 0.86, 255], offset)
      }
    c.putImageData(pixels, 0, 0)
    for (let i = 0; i < 410; i++) {
      c.fillStyle = i % 3 ? '#55340c33' : '#d7b17e33'
      c.fillRect(256 * rng(), 256 * rng(), 1, 1 + 31 * rng())
    }
  })
  map.repeat.set(2.15, 2.15)
  return new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    map,
    bumpMap: map,
    bumpScale: 0.00091,
  })
}

export function masonry(
  scene: T.Scene,
  fallback: T.Group,
  timber: T.MeshStandardMaterial,
  signal: AbortSignal,
  field: ReturnType<typeof ambientField>,
  finishShadows: (modelLoaded: boolean) => void,
) {
  function tile(name: string, fallback = '#fff') {
    const t = workshopImage(name + '.jpg', fallback)
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 4
    return t
  }
  timber.normalMap = tile('wood_normal', '#8080ff')
  timber.normalScale.setScalar(0.51)
  timber.roughnessMap = tile('wood_rough')
  // Even the polished grain of an old beam stays matte at grazing angles.
  timber.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      '#include <roughnessmap_fragment>\nroughnessFactor = .62 + .38 * roughnessFactor;',
    )
  }
  timber.bumpMap = null
  const aoMap = tile('rock_ao')
  aoMap.channel = 0
  const rock = new T.MeshStandardMaterial({
    vertexColors: true,
    map: tile('rock_diff', '#bcb4ac'),
    normalMap: tile('rock_nor_gl', '#8080ff'),
    roughnessMap: tile('rock_rough'),
    aoMap,
    aoMapIntensity: 0.86,
  })
  rock.map.colorSpace = T.SRGBColorSpace
  const clay = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.44,
  })
  new GLTFLoader().load(
    'textures/workshop.glb',
    ({ scene: model }) => {
      if (signal.aborted) return disposeScene(model)
      const cloth = sacking()
      for (const material of [rock, clay, cloth]) field.shade(material)
      model.traverse(o => {
        if (o instanceof T.Mesh) {
          field.add(o.geometry)
          o.material = o.name === 'Gritstone' ? rock : o.name === 'Clay' ? clay : cloth
        }
      })
      scene.add(model)
      fallback.visible = false
      finishShadows(true)
    },
    undefined,
    () => {
      if (signal.aborted) return
      for (const part of fallback.children) if (part instanceof T.Mesh) field.add(part.geometry)
      finishShadows(false)
      console.warn('Workshop masonry unavailable, retaining iron hood')
    },
  )
}

export function framing({
  box,
  atlas,
  cyl,
  piece,
  timber,
  metal,
  iron,
  beam,
  oak,
  brick,
  software,
}: WorkshopTools) {
  const pi = Math.PI
  // Shoulder braces, projecting tenons and drawbore pins.
  for (const s of [-1, 1]) {
    for (const z of [-4.24, 4.26]) {
      for (const x of [s * 1.74, s * 5]) {
        const d = Math.abs(x) > 3 ? -s : s
        box(
          x + d * 0.54,
          2.85,
          z,
          0.168,
          1.42,
          0.156,
          timber,
          beam,
          0.014,
          0,
          -d * 0.79,
        )
        box(x, 3.34, z, 0.154, 0.149, 0.39, timber, oak, 0.012)
        for (const y of [2.48, 3.26])
          cyl(x, y, z, 0.027, 0.027, 0.29, timber, oak, pi / 2, 0, 9)
      }
    }
    const postZ = s < 0 ? 2.61 : 2
    box(s * 4.94, 1.69, postZ, 0.185, 3.39, 0.17, timber, beam, 0.012)
    box(s * 4.51, 2.82, postZ, 0.16, 1.36, 0.14, timber, beam, 0.012, 0, s * 0.78)
    // Planked half doors folded back against the front bays.
    for (let j = 0; j < 8; j++)
      box(
        s * (1.99 + j * 0.178),
        1.21 + .009 * Math.sin(j * 11),
        4.47 + .006 * Math.cos(j * 7),
        0.175,
        2.34 - .017 * Math.cos(j * 5),
        0.081,
        timber,
        [beam,0x825b3f,0x98704d,0xac7c57,beam][j % 5],
        0.008,
      )
    for (const y of [0.42, 1.98]) {
      box(s * 2.56, y, 4.53, 1.48, 0.104, 0.052, metal, iron, 0.009)
      box(s * 3.218, y, 4.54, .123, .123, .045, metal, iron, 0, 0, pi / 4)
      cyl(s * 1.82, y, 4.52, 0.048, 0.048, 0.25)
      for (const t of [-1,1])
        cyl(s * 1.82, y + t*.117, 4.52, .059, .059, .023, metal, 0x806b53, 0, 0, 8)
      for (let i = 0; i < 6; i++)
        cyl(
          s * (1.99 + 0.223 * i),
          y,
          4.57,
          0.023,
          0.023,
          0.036,
          metal,
          0x837467,
          pi / 2,
          0,
          8,
        )
    }
    const pull = 3.103 * s
    box(pull,1.264,4.53,.14,.14,.04,metal,iron,.006,0,pi/4)
    cyl(pull,1.264,4.58,.026,.031,.095,metal,0xad8b60,pi/2,0,8)
    piece(new T.TorusGeometry(.096,.017,6,16),metal,0x94806a,pull,1.171,4.604,.076)
    box(
      s * 2.61,
      1.18,
      4.54,
      0.124,
      1.86,
      0.058,
      timber,
      beam,
      0.009,
      0,
      -s * 0.72,
    )
    // Frame the street-facing counter and cot window.
    if (s < 0)
      for (const y of [1.08, 2.96]) {
        box(3.36, y, -4.29, 3.31, 0.155, 0.28, timber, beam, 0.013)
        box(5, y, -2.14, 0.28, 0.155, 4.12, timber, beam, 0.013)
      }
    box(3.33 + s * 0.87, 2.01, -4.29, 0.093, 1.87, 0.14, timber, beam, 0.008)
    box(5, 2.01, -2.12 + s * 0.96, 0.13, 1.87, 0.105, timber, beam, 0.009)
  }
  for (let i = 0; i < 17; i++) {
    const x = 1.92 + i * 0.18
    box(
      x,
      2.69,
      -4.26,
      0.023,
      0.48,
      0.029,
      metal,
      iron,
      0,
      0,
      i % 2 ? 0.39 : -0.39,
    )
  }
  box(3.35, 2.46, -4.29, 3.28, 0.067, 0.13, timber, beam)
  for (const y of [1.52, 2.12]) {
    box(4.84, y, 1.64, 0.38, 0.126, 2.91, timber, oak, 0.012)
    for (const z of [0.44, 2.78])
      box(4.87, y - 0.18, z, 0.067, 0.41, 0.088, timber, beam, 0.007, 0, -0.71)
  }
  // Two plump panels meet at the turned seam. Tuck the underside into
  // the mattress and pinch each corner up a little.
  const seam: T.Vector3[] = []
  function pillow(u: number, v: number, top: boolean) {
    const centre = Math.max(0, (1 - u * u) * (1 - v * v))
    const crease = (0.006 * Math.cos(21 * u - 3 * v) + 0.004 * Math.cos(25 * v + 4 * u)) * (1 - centre)
    const height = 0.707 + crease + 0.021 * u * u * v * v + (top ? 0.127 : -0.089) * Math.pow(centre, 0.51)
    return new T.Vector3(u * (0.468 + 0.022 * v * v), height, -v * (0.248 + 0.021 * u * u))
  }
  for (const top of [true, false]) {
    const panel = new T.PlaneGeometry(2, 2, 22, 14)
    const { position } = panel.attributes
    for (let i = 0; i < position.count; i++) {
      const point = pillow(position.getX(i), position.getY(i) * (top ? 1 : -1), top)
      position.setXYZ(i, point.x, point.y, point.z)
    }
    panel.computeVertexNormals()
    piece(atlas.wrap(panel, 'ticking'), atlas.material, 0xfffbef, 4.29, 0, 0.421, 0, 0.062)
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 22; i++) seam.push(pillow(s * (1 - i / 11), s, true))
    for (let i = 0; i < 14; i++) seam.push(pillow(-s, s * (1 - i / 7), true))
  }
  const hem = new T.TubeGeometry(new T.CatmullRomCurve3(seam, true), seam.length, 0.004, 4, true)
  piece(hem, brick, 0xc39163, 4.29, 0, 0.421, 0, 0.062)
  // Wool coverlet falling away around the mattress edges.
  const quilt = new T.PlaneGeometry(1.74, 1.38, 36, 26)
  const p = quilt.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getY(i),
      drop = Math.max(0, Math.abs(x) - .58)
    p.setXYZ(
      i,
      Math.sign(x) * (Math.min(.58, Math.abs(x)) + .103 * Math.sin(Math.min(1.57,drop * 11))) +
        0.009 * Math.cos(27 * z),
      0.74 -
        drop * 0.84 +
        0.015 * Math.sin(21 * x + 2 * Math.sin(z * 5)) +
        0.007 * Math.sin(39 * z + 5 * x),
      -z + 0.022 * Math.sin(9 * x),
    )
  }
  quilt.computeVertexNormals()
  piece(atlas.wrap(quilt,'coverlet'), atlas.material, 0xffffff, 4.29, 0, 1.56)
  if (software) return
  // A pair of suspended trammels on the smoke-blackened beam.
  for (const side of [-1, 1]) {
    const x = side * 1.52,
      z = -2.04
    for (let i = 0; i < 12; i++) {
      piece(
        new T.TorusGeometry(0.041, 0.009, 5, 12).scale(0.78, 1.55, 1),
        metal,
        iron,
        x,
        3.17 - i * 0.102,
        z,
        0,
        i % 2 ? 1.48 : 0.14,
      )
    }
    piece(
      new T.TorusGeometry(0.081, 0.014, 7, 18, 4.85),
      metal,
      iron,
      x,
      1.905,
      z,
      0,
      0.33,
      1.57,
    )
  }
  // A slatted delivery crate under the display table.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      box(
        3.73,
        0.09 + i * 0.119,
        2.77 + s * 0.29,
        0.92,
        0.11,
        0.04,
        timber,
        beam,
        0.006,
      )
      box(
        3.73 + s * 0.44,
        0.09 + i * 0.119,
        2.77,
        0.05,
        0.11,
        0.56,
        timber,
        oak,
        0.006,
      )
    }
    for (const d of [-1, 1]) {
      box(
        3.73 + s * 0.39,
        0.27,
        2.77 + d * 0.323,
        0.076,
        0.53,
        0.038,
        timber,
        oak,
        0.006,
      )
      for (const h of [0.09, 0.45])
        cyl(
          3.73 + s * 0.39,
          h,
          2.77 + d * 0.345,
          0.014,
          0.014,
          0.014,
          metal,
          iron,
          pi / 2,
          0,
          7,
        )
    }
  }
  // Woven charcoal hamper under the counter.
  cyl(3.59, .021, -3.45, .226, .218, .027, timber, beam, 0, 0, 24)
  for (let i = 0; i < 18; i++)
    piece(
      new T.TorusGeometry(0.221 + i * 0.003, 0.013, 5, 28),
      timber,
      i % 2 ? oak : beam,
      3.59,
      0.027 + i * 0.023,
      -3.45,
      pi / 2,
    )
  for (let i = 0; i < 16; i++) {
    const a = (i * pi) / 8
    box(
      3.59 + 0.25 * Math.sin(a),
      0.22,
      -3.45 + 0.25 * Math.cos(a),
      0.016,
      0.44,
      0.019,
      timber,
      oak,
      0,
      a,
      0,
      0.13,
    )
  }
}

// Soft-edged curtains of light, tapered at the transom. Fade as the
// camera crosses the plane to avoid bright stripes at grazing angles.
export function air(scene: T.Scene, glow: T.Texture, outside: T.Color, software: boolean) {
  const time = { value: 0 }
  const positions: number[] = [],
    uv: number[] = [],
    indices: number[] = [],
    weight: number[] = []
  const normal = new T.Vector3(0, ray.y, 1).normalize()
  // The top of each sheet sits just inside the open windows. Ordinary mesh
  // bounds let Three skip them entirely when facing away from the counter.
  for (const [left, right] of [
    [1.9, 2.4],
    [2.52, 4.15],
    [4.26, 4.83],
  ]) {
    for (const h of [2.388, 2.874]) {
      const base = positions.length / 3
      for (const v of [0, 1])
        for (const u of [0, 1]) {
          const drop = (1 - v) * h
          positions.push((u ? right : left) + drop * (ray.x + (u - 0.5) * 0.142), v * h, -4.179 + drop * ray.y)
          uv.push(u, v)
          weight.push(h < 2.5 ? 1 : 0.5)
        }
      indices.push(base, base + 1, base + 2, base + 2, base + 1, base + 3)
    }
  }
  const sheets = new T.BufferGeometry()
  sheets.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  sheets.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  sheets.setAttribute('weight', new T.Float32BufferAttribute(weight, 1))
  sheets.setIndex(indices)
  scene.add(
    new T.Mesh(
      sheets,
      new T.ShaderMaterial({
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
        forceSinglePass: true,
        blending: T.AdditiveBlending,
        uniforms: { time, outside: { value: outside }, face: { value: normal } },
        vertexShader: `
      attribute float weight;
      uniform vec3 face;
      varying vec2 v; varying float fade;
      void main(){
        v = uv;
        float distanceToSheet = abs(dot(cameraPosition-position,face));
        fade = weight*smoothstep(.04,1.25,distanceToSheet);
        gl_Position = projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
        fragmentShader: `
      varying vec2 v; varying float fade; uniform float time; uniform vec3 outside;
      void main(){
        float air = smoothstep(0.,.46,v.y)*(1.-smoothstep(.85,1.,v.y));
        air *= smoothstep(.0,.21,min(v.x,1.-v.x));
        air *= .7+.13*sin(17.*v.x)+.1*sin(46.*v.x)+.07*sin(9.*v.x+time*.23);
        float day = smoothstep(.18,.83,outside.g);
        gl_FragColor = vec4(vec3(.36,.328,.288),.126*day*fade*air);
        #include <colorspace_fragment>
      }`,
      }),
    ),
  )
  if (software)
    return (t: number) => {
      time.value = t
    }
  const haze = new T.BufferGeometry()
  const pos = new T.Float32BufferAttribute(new Float32Array(72), 3)
  haze.setAttribute('position', pos)
  const smoke = new T.Points(
    haze,
    new T.PointsMaterial({
      size: 0.59,
      map: glow,
      transparent: true,
      opacity: 0.12,
      color: 0xb3a49a,
      depthWrite: false,
    }),
  )
  haze.boundingSphere = new T.Sphere(new T.Vector3(0, 1.69, -3.23), 1.41)
  scene.add(smoke)
  return (t: number) => {
    time.value = t
    for (let i = 0; i < 24; i++) {
      const f = (t * 0.39 + i * 0.618) % 1
      pos.setXYZ(
        i,
        (1 - f * 0.64) * 0.75 * Math.sin(i * 5) + 0.1 * Math.sin(t + f * 7),
        1.02 + f * 1.34,
        -3.08 - 0.31 * f,
      )
    }
    pos.needsUpdate = true
  }
}
