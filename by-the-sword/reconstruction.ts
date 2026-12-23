import * as T from 'three'
import { disposeScene } from './room'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export function masonry(
  scene: T.Scene,
  fallback: T.Group,
  timber: T.MeshStandardMaterial,
  signal: AbortSignal,
) {
  const loader = new T.TextureLoader()
  function tile(name: string) {
    const t = loader.load('textures/' + name + '.jpg')
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 4
    return t
  }
  timber.normalMap = tile('wood_normal')
  timber.normalScale.setScalar(0.68)
  timber.roughnessMap = tile('wood_rough')
  timber.bumpMap = null
  const aoMap = tile('rock_ao')
  aoMap.channel = 0
  const rock = new T.MeshStandardMaterial({
    vertexColors: true,
    map: tile('rock_diff'),
    normalMap: tile('rock_nor_gl'),
    roughnessMap: tile('rock_rough'),
    aoMap,
    aoMapIntensity: 0.86,
  })
  rock.map.colorSpace = T.SRGBColorSpace
  const clay = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.44,
  })
  const cloth = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    bumpMap: rock.map,
    bumpScale: 0.002,
  })
  new GLTFLoader().load(
    'textures/workshop.glb',
    ({ scene: model }) => {
      if (signal.aborted) return disposeScene(model)
      model.traverse((o) => {
        if (o instanceof T.Mesh)
          o.material =
            o.name === 'Gritstone' ? rock : o.name === 'Clay' ? clay : cloth
      })
      scene.add(model)
      fallback.visible = false
    },
    undefined,
    () => { if (!signal.aborted) console.warn('Workshop masonry unavailable, retaining iron hood') },
  )
}

export function framing({
  box,
  cyl,
  piece,
  timber,
  metal,
  iron,
  beam,
  oak,
  brick,
  rand,
  software,
  lit,
  halo,
}) {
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
    for (const z of [2]) {
      box(s * 4.94, 1.69, z, 0.185, 3.39, 0.17, timber, beam, 0.012)
      box(s * 4.51, 2.82, z, 0.16, 1.36, 0.14, timber, beam, 0.012, 0, s * 0.78)
    }
    // Planked half doors folded back against the front bays.
    for (let j = 0; j < 8; j++)
      box(
        s * (1.99 + j * 0.178),
        1.21,
        4.47,
        0.173,
        2.34,
        0.081,
        timber,
        j % 3 ? beam : oak,
        0.008,
      )
    for (const y of [0.42, 1.98]) {
      box(s * 2.56, y, 4.53, 1.48, 0.104, 0.052, metal, iron, 0.009)
      cyl(s * 1.82, y, 4.52, 0.048, 0.048, 0.25)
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
    box(4.78, y, 1.64, 0.42, 0.118, 2.91, timber, oak, 0.012)
    for (const z of [0.44, 2.78])
      box(4.81, y - 0.18, z, 0.067, 0.41, 0.088, timber, beam, 0.007, 0, -0.81)
  }
  // Wool coverlet falling away around the mattress edges.
  const quilt = new T.PlaneGeometry(1.74, 1.38, 36, 26)
  const p = quilt.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getY(i),
      drop = Math.max(0, Math.abs(x) - 0.56)
    p.setXYZ(
      i,
      Math.sign(x) * (Math.min(0.56, Math.abs(x)) + 0.09 * Math.sin(drop * 5)) +
        0.009 * Math.cos(27 * z),
      0.74 -
        drop * 0.84 +
        0.015 * Math.sin(21 * x + 2 * Math.sin(z * 5)) +
        0.007 * Math.sin(39 * z + 5 * x),
      -z + 0.022 * Math.sin(9 * x),
    )
  }
  quilt.computeVertexNormals()
  piece(quilt, brick, 0x375052, 4.29, 0, 1.56)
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
        4.11,
        0.09 + i * 0.119,
        2.9 + s * 0.29,
        0.92,
        0.11,
        0.04,
        timber,
        beam,
        0.006,
      )
      box(
        4.11 + s * 0.44,
        0.09 + i * 0.119,
        2.9,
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
        4.11 + s * 0.39,
        0.27,
        2.9 + d * 0.323,
        0.076,
        0.53,
        0.038,
        timber,
        oak,
        0.006,
      )
      for (const h of [0.09, 0.45])
        cyl(
          4.11 + s * 0.39,
          h,
          2.9 + d * 0.345,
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
  for (const x of [3.92, 4.05, 4.17]) {
    const h = 0.11 + rand() * 0.14
    cyl(x, 0.94 + h / 2, -3.4, 0.033, 0.041, h, brick, 0xfbd99c)
    cyl(x, 0.965 + h, -3.4, 0.001, 0.014, 0.057, lit, 0xffd883)
    halo(x, 0.965 + h, -3.4, 0.24, 0xffb658, 0.46)
  }
}

// Soft-edged curtains of light, tapered at the transom. Fade as the
// camera crosses the plane to avoid bright stripes at grazing angles.
export function air(scene: T.Scene, glow: T.Texture, outside: T.Color) {
  const time = { value: 0 }
  for (const [x, width] of [
    [2.18, 0.68],
    [3.26, 1.37],
    [4.5, 0.72],
  ]) {
    const shaft = new T.Mesh(
      new T.PlaneGeometry(1, 1),
      new T.ShaderMaterial({
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { origin: { value: x }, width: { value: width }, time, outside: { value: outside } },
        vertexShader: `uniform float origin,width; varying vec2 v; varying float fade;
       void main(){
         v=uv;
         vec3 p=vec3(origin+(uv.x-.5)*width*(2.-uv.y)-2.4*(1.-uv.y),.04+2.84*uv.y,-.62-3.59*uv.y);
         fade=smoothstep(.0,.8,abs(dot(cameraPosition-p,normalize(vec3(0.,3.59,2.84)))));
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
       }`,
        fragmentShader: `varying vec2 v; varying float fade; uniform float time; uniform vec3 outside;
       void main(){
         float a=sin(3.14159*v.x)*smoothstep(0.,.62,v.y)*(1.-smoothstep(.92,1.,v.y));
         a*=.82+.11*sin(39.*v.x)+.07*sin(11.*v.x+time*.42);
         gl_FragColor=vec4(vec3(.74,.82,1.)*outside,.069*a*fade);
       }`,
      }),
    )
    shaft.frustumCulled = false
    scene.add(shaft)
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
  smoke.frustumCulled = false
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
