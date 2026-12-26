import type { WorkshopTools } from './workshop-tools'
import * as T from 'three'

// Reflect the roof light and the tongs in the slack tub. Projecting a
// reflected ray onto the two handles avoids rendering the room a second time.
function slackWater(scene: T.Scene, clock: { value: number }, daylight: T.Color) {
  const material = new T.ShaderMaterial({
    uniforms: { clock, daylight: { value: daylight } },
    vertexShader: `
      varying vec3 point;
      varying vec2 local;
      void main() {
        point = (modelMatrix*vec4(position,1.)).xyz;
        local = position.xz;
        gl_Position = projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader: `
      uniform float clock;
      uniform vec3 daylight;
      varying vec3 point;
      varying vec2 local;
      float handle(vec2 p, float side) {
        p.x -= .12 + side*.019;
        return (1.-smoothstep(.007,.013,abs(p.x-p.y*(.245+side*.105)))) *
               (1.-smoothstep(.337,.36,abs(p.y)));
      }
      void main() {
        float r = length(local);
        vec2 wave = sin(local*vec2(48.,32.)+clock*.82)*.006;
        wave += cos(local.yx*64.-clock*.53)*.003;
        wave -= .27*local*smoothstep(.264,.284,r);
        vec3 eye = normalize(point-cameraPosition);
        vec3 R = reflect(eye,normalize(vec3(wave.x,1.,wave.y)));
        vec2 roof = R.xz/max(.14,R.y);
        float seam = abs(fract((roof.x + roof.y*.28)*1.5)-.5);
        float light = 1.-smoothstep(.01,.047+fwidth(seam),seam);
        vec3 reflected = vec3(.13,.21,.25)*(.4+light)*daylight;
        reflected += vec3(.4,.18,.055)*smoothstep(.76,.96,R.x);
        vec2 tongs = local + roof*.031;
        reflected *= 1.-.87*max(handle(tongs,1.),handle(tongs,-1.));
        vec3 water = vec3(.011,.024,.032) + reflected*(.33+.51*pow(1.-abs(eye.y),3.));
        water *= 1.-.56*smoothstep(.22,.291,r);
        gl_FragColor = vec4(water,1.);
        #include <colorspace_fragment>
      }`,
  })
  const surface = new T.Mesh(new T.CircleGeometry(0.293, 32).rotateX(-Math.PI / 2), material)
  surface.position.set(-4.34, 0.754, -1.78)
  scene.add(surface)
}

export function buildFurnishings(tools: WorkshopTools, clock: { value: number }) {
  const {
    scene,
    sun,
    shadow,
    log,
    contact,
    piece,
    software,
    box,
    cyl,
    timber,
    beam,
    oak,
    metal,
    iron,
    brick,
    brass,
    lump,
    rand,
  } = tools
  const pi = Math.PI
  // Sawn oak tables with pegs and bracing
  function table(x, z, display = false) {
    const leg = 1.065
    shadow(x, z, 3.6, 1.95)
    for (let s of [-1, 1]) {
      for (let k of [-1, 1]) {
        box(x + leg * s, 0.43, z + k * 0.31, 0.125, 0.86, 0.125, timber, beam, 0.01)
        shadow(x + leg * s, z + k * 0.31, 0.51, 0.51)
      }
      box(x, 0.73, z + s * 0.32, 2.24, 0.17, 0.09, timber, beam)
      box(x + leg * s, 0.28, z, 0.1, 0.12, 0.81)
    }
    for (const side of [-1, 1]) {
      box(x + (leg - 0.23) * side, 0.52, z, 0.082, 0.76, 0.094, timber, beam, 0.009, 0, side * 0.72)
      for (let i = -2; i <= 2; i++)
        cyl(x + leg * side, 0.932, z + i * 0.193, 0.013, 0.014, 0.005, metal, iron, 0, 0, 8)
    }
    // The long stretcher passes behind the sacks and wickerwork. Leave
    // room along the opposite edge for the delivery crate on Display.
    box(x, 0.28, z + (display ? 0.31 : -0.31), 2.16, 0.1, 0.11)
    for (let i = -2; i <= 2; i++) box(x, 0.87, z + i * 0.193, 2.32, 0.125, 0.19, timber, oak, 0.009)
    for (let s of [-1, 1]) cyl(x + leg * s, 0.74, z + 0.38, 0.025, 0.025, 0.04, metal, iron, pi / 2)
  }
  function barrel(x, z, s = 1, open = false) {
    shadow(x, z, 1.46 * s, 1.46 * s)
    if (!software) {
      // Closed radial staves follow a cooper's bulge with flush joins.
      for (let i = 0; i < 20; i++) {
        const shape = new T.Shape()
        shape.moveTo(0.36, 0)
        shape.bezierCurveTo(0.45, 0.28, 0.45, 0.64, 0.36, 0.92)
        shape.lineTo(0.336, 0.92)
        shape.bezierCurveTo(0.426, 0.64, 0.426, 0.28, 0.336, 0)
        shape.closePath()
        const profile = shape.getPoints(5).map(p => p.multiplyScalar(s))
        const stave = new T.LatheGeometry(profile, 2, (i * pi) / 10, pi / 10)
        piece(stave, timber, [0xa47249, 0xb98659, 0x96643d, 0x8a5734, 0xb17c54][i % 5], x, 0, z)
      }
      for (const [y, r] of [
        [0.09, 0.386],
        [0.36, 0.428],
        [0.57, 0.428],
        [0.83, 0.386],
      ]) {
        cyl(x, y * s, z, (r + 0.011) * s, (r + 0.011) * s, 0.048 * s, metal, iron, 0, 0, 40)
        for (let i = 0; i < 10; i++)
          piece(
            new T.IcosahedronGeometry(0.014 * s),
            metal,
            0x847667,
            x + s * (r + 0.01) * Math.cos(0.628 * i),
            y * s,
            z + s * (r + 0.01) * Math.sin(0.628 * i),
          )
      }
      if (open) return
      // Trim each board to the inside of the rim before seating the lid.
      for (let i = -3; i <= 3; i++) {
        const points: T.Vector2[] = []
        for (const side of [-1, 1]) {
          for (let j = 0; j <= 6; j++) {
            const u = i * 0.097 - side * (j / 6 - 0.5) * 0.097
            points.push(new T.Vector2(u * s, side * s * Math.sqrt(0.34 ** 2 - u * u)))
          }
        }
        const board = new T.ShapeGeometry(new T.Shape(points))
        piece(board, timber, i % 2 ? beam : 0xa67d59, x, 0.901 * s, z, -pi / 2)
      }
      return
    }
    cyl(x, 0.23 * s, z, 0.434 * s, 0.369 * s, 0.46 * s, timber, beam, 0, 0, 14)
    piece(new T.CylinderGeometry(0.37 * s, 0.434 * s, 0.46 * s, 14, 1, open), timber, oak, x, 0.69 * s, z)
    for (const y of [0.09, 0.36, 0.57, 0.84]) {
      const r = (y > 0.2 && y < 0.7 ? 0.438 : 0.398) * s
      cyl(x, y * s, z, r, r, 0.062 * s, metal, iron, 0, 0, 14)
    }
    if (open) {
      piece(new T.RingGeometry(0.335 * s, 0.37 * s, 14), timber, beam, x, 0.92 * s, z, -pi / 2, -pi / 2)
      const lining = new T.LatheGeometry([new T.Vector2(0.335 * s, 0.92 * s), new T.Vector2(0.34 * s, 0.88 * s)], 14)
      piece(lining, timber, beam, x, 0, z)
    } else cyl(x, 0.923 * s, z, 0.357 * s, 0.357 * s, 0.02, timber, beam)
  }
  table(-3.25, -3.65)
  contact(-3.75, 0.934, -3.626, 1.31, 0.933, 0.82)
  contact(-2.76, 0.934, -3.64, 1.19, 0.951, 0.84)
  table(3.25, -3.65)
  barrel(-4.45, -2.74)
  // An open slack tub with tongs resting across the rim.
  barrel(-4.34, -1.78, 0.84, true)
  slackWater(scene, clock, sun.windowLight)
  for (const s of [-1, 1]) {
    box(-4.22 + s * 0.019, 0.785, -1.78, 0.017, 0.023, 0.722, metal, 0x5b5b5a, 0.003, 0.24 + s * 0.099)
    box(-4.305 - s * 0.019, 0.791, -2.123, 0.029, 0.033, 0.084, metal, 0x8b7a64, 0.004, 0.24)
  }
  cyl(-4.27, 0.799, -1.98, 0.022, 0.022, 0.017, metal, brass, 0, 0, 8)
  table(3.73, 2.9, true)
  box(3.73, 0.942, 2.9, 2.21, 0.014, 0.85, brick, 0x5d251c)
  for (const z of [2.5, 3.3]) box(3.73, 0.952, z, 2.2, 0.006, 0.014, metal, brass)
  for (const y of [1.52, 2.12]) box(4.99, y, 1.63, 0.1, 0.125, 2.95, timber, beam)
  // A pair of capped pins under each guard. Leave the full width of the
  // blade clear, with a leather keeper on the lower rail.
  for (let i = 0; i < 5; i++) {
    const z = 0.49 + i * 0.57
    for (const s of [-1, 1]) {
      cyl(4.576, 2.119, z + s * 0.103, 0.016, 0.02, 0.198, metal, iron, 0, pi / 2, 8)
      cyl(4.475, 2.119, z + s * 0.103, 0.024, 0.026, 0.019, metal, brass, 0, pi / 2, 8)
      box(4.552, 1.52, z + s * 0.112, 0.211, 0.052, 0.014, brick, 0x61311b, 0, -s * 0.275)
      cyl(4.441, 1.52, z + s * 0.068, 0.01, 0.01, 0.008, metal, brass, 0, pi / 2, 6)
    }
    box(4.451, 1.52, z, 0.014, 0.052, 0.182, brick, 0x74381f, 0.003)
  }
  for (let i = -1; i <= 1; i++) box(-4.57 + i * 0.26, 0.87, 0.54, 0.258, 0.125, 1.24, timber, oak, 0.008)
  contact(-4.586, 0.934, 0.777, 0.607, 0.617, 0.86)
  contact(-4.569, 0.934, 0.23, 0.307, 0.343, 0.77)
  contact(-4.575, 0.934, 0.229, 0.224, 0.223, 0.83)
  for (const x of [-4.83, -4.31]) for (const z of [0.04, 1.05]) box(x, 0.42, z, 0.09, 0.85, 0.09, timber, beam)
  box(-4.57, 0.65, 0.54, 0.75, 0.15, 1.13, timber, beam)
  for (let y = 0; y < 4; y++)
    for (let j = 0; j < 5 - y; j++) {
      let x = -4.1 + j * 0.19 + y * 0.09,
        z = -3.53 + rand() * 0.15
      log(x, 1.025 + y * 0.164, z, 0.096, 0.66)
    }
  for (let k of [-1, 1]) {
    box(-2.76 + k * 0.38, 1.06, -3.61, 0.049, 0.26, 0.74)
    box(-2.76, 1.06, -3.61 + k * 0.36, 0.8, 0.26, 0.045)
  }
  for (let i = 0; i < 35; i++)
    lump(
      -3.03 + rand() * 0.54,
      1.19 + rand() * 0.1,
      -3.87 + rand() * 0.51,
      0.104,
      0.113,
      0.098,
      brick,
      rand() < 0.5 ? 0x323333 : 0x686361,
    )

  pegRail(tools)
  return supper(tools)
}

// Hammers rest between paired pegs rather than floating off the wall.
function pegRail({ cyl, box, timber, oak, beam, metal, iron, brass }: WorkshopTools) {
  const z = -4.146,
    half = Math.PI / 2
  box(-3.27, 2.181, -4.341, 2.38, 0.161, 0.168, timber, beam, 0.013)
  for (const x of [-4.39, -2.15]) cyl(x, 2.18, -4.245, 0.02, 0.026, 0.044, metal, iron, half, 0, 8)
  for (const [x, width, length, head] of [
    [-4.19, 0.293, 0.573, 0.166],
    [-3.825, 0.208, 0.423, 0.11],
    [-3.127, 0.244, 0.616, 0.128],
    [-2.784, 0.166, 0.475, 0.104],
  ]) {
    const y = 2.197 + head * 0.5
    for (const s of [-1, 1]) cyl(x + s * 0.041, 2.18, -4.176, 0.017, 0.016, 0.201, metal, brass, half, 0, 8)
    cyl(x, y - length * 0.5, z, 0.019, 0.028, length, timber, oak, 0, 0, 9)
    box(x, y, z, width * 0.74, head, 0.112, metal, 0x69605a, 0.013)
    box(x - width * 0.399, y, z, width * 0.19, head * 0.93, 0.113, metal, 0x898783, 0.008)
    box(x + width * 0.419, y, z, width * 0.23, head * 0.674, 0.08, metal, iron, 0.008)
    cyl(x, y - head * 0.5 - 0.018, z, 0.028, 0.025, 0.036, metal, 0x97816a, 0, 0, 9)
    cyl(x, y - length + 0.038, z, 0.029, 0.029, 0.016, metal, iron, 0, 0, 9)
  }
  // A pair of tongs on a hook and two cut files with ferruled handles.
  cyl(-3.48, 2.18, -4.18, 0.018, 0.021, 0.24, metal, brass, half, 0, 9)
  for (const s of [-1, 1]) {
    box(-3.48 + s * 0.048, 1.909, z + s * 0.011, 0.019, 0.551, 0.019, metal, 0x8a8580, 0, 0, s * 0.176)
    box(-3.48 + s * 0.024, 2.244, z + s * 0.011, 0.03, 0.131, 0.022, metal, iron, 0, 0, -s * 0.365)
    box(-3.48 + s * 0.023, 2.305, z + s * 0.011, 0.064, 0.022, 0.026, metal, 0x87837f)
    const x = -2.395 + s * 0.066
    cyl(x, 2.18, -4.18, 0.017, 0.016, 0.239, metal, iron, half, 0, 8)
    cyl(x, 2.206, z, 0.028, 0.021, 0.19, timber, beam, 0, 0, 8)
    cyl(x, 2.13, z, 0.026, 0.027, 0.032, metal, brass, 0, 0, 8)
    box(x, 1.905, z, 0.043, 0.436, 0.016, metal, 0x888786, 0.004)
    for (let k = 0; k < 9; k++) box(x, 1.713 + 0.041 * k, z + 0.009, 0.039, 0.005, 0.002, metal, iron, 0, 0, 0.24)
  }
  cyl(-3.48, 2.177, z + 0.02, 0.03, 0.03, 0.041, metal, brass, half, 0, 10)
}

function supper({
  scene,
  piece,
  cyl,
  halo,
  glow,
  light,
  lit,
  flat,
  metal,
  timber,
  brick,
  brass,
  contact,
}: WorkshopTools) {
  // A stoneware cup, a shallow trencher and a scored loaf. The candle
  // takes the place of the old free-floating light beside this bench.
  const pi = Math.PI
  function turn(profile: number[][], material: T.MeshStandardMaterial, colour: number, x: number, z: number) {
    piece(
      new T.LatheGeometry(
        profile.map(([r, h]) => new T.Vector2(r, h)),
        20,
      ),
      material,
      colour,
      x,
      0.934,
      z,
    )
  }
  turn(
    [
      [0, 0],
      [0.066, 0],
      [0.071, 0.014],
      [0.073, 0.041],
      [0.093, 0.127],
      [0.097, 0.169],
      [0.087, 0.175],
      [0.079, 0.163],
      [0.07, 0.092],
      [0, 0.08],
    ],
    brick,
    0xc66e42,
    -4.55,
    0.23,
  )
  for (const y of [1.071, 1.086]) cyl(-4.55, y, 0.23, 0.096, 0.095, 0.007, flat, 0xe0ad70, 0, 0, 20)
  cyl(-4.55, 1.089, 0.23, 0.082, 0.082, 0.002, flat, 0x301712, 0, 0, 20)
  piece(new T.TorusGeometry(0.056, 0.013, 6, 16), brick, 0xc66e42, -4.55, 1.019, 0.12, 0, pi / 2)
  turn(
    [
      [0, 0],
      [0.149, 0],
      [0.192, 0.008],
      [0.226, 0.033],
      [0.226, 0.048],
      [0.21, 0.047],
      [0.179, 0.025],
      [0, 0.021],
    ],
    timber,
    0xd5995c,
    -4.55,
    0.78,
  )
  const loaf = new T.SphereGeometry(1, 28, 15, 0, 2 * pi, 0, pi * 0.539)
  const p = loaf.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i)
    const score = Math.pow(Math.max(0, Math.cos(z * 14 + x * 3.7)), 3)
    p.setXYZ(i, 0.138 * x, y * (0.119 - 0.017 * score) + 0.004 * Math.sin(x * 9 + z * 12), 0.169 * z)
  }
  loaf.computeVertexNormals()
  piece(loaf, brick, 0xe0943b, -4.59, 0.973, 0.759)
  contact(-4.58, 0.962, 0.758, 0.323, 0.368, 0.9)
  for (let i = -1; i <= 1; i++) {
    const scored = new T.QuadraticBezierCurve3(
      new T.Vector3(-0.087, 0.072, i * 0.071 + 0.019),
      new T.Vector3(0, 0.138 - 0.027 * i * i, i * 0.071),
      new T.Vector3(0.074, 0.083, i * 0.071 - 0.014),
    )
    piece(new T.TubeGeometry(scored, 8, 0.007, 4), brick, 0xffd793, -4.59, 0.973, 0.759)
  }
  cyl(-4.431, 0.998, 0.833, 0.079, 0.088, 0.067, brick, 0xffcf68, 0, 0, 3)
  cyl(-4.431, 0.971, 0.833, 0.089, 0.089, 0.013, brick, 0xd77e30, 0, 0, 3)
  const x = -4.798,
    z = 1.033
  contact(x, 0.934, z, 0.228, 0.211, 0.78)
  turn(
    [
      [0, 0],
      [0.082, 0],
      [0.092, 0.026],
      [0.087, 0.03],
      [0.022, 0.011],
      [0, 0.011],
    ],
    metal,
    brass,
    x,
    z,
  )
  cyl(x, 1.059, z, 0.03, 0.036, 0.214, brick, 0xf2cd8a, 0, 0, 12)
  cyl(x, 1.193, z, 0.003, 0.013, 0.064, lit, 0xffe99a, 0.125, 0, 8)
  halo(x, 1.19, z, 0.49, 0xff9630, 0.56)
  light(-4.46, 1.49, 0.788, 0xffbc6d, 1.07, 3.45)

  // Three slowly dispersing wisps share a point batch.
  const steam = new T.BufferGeometry()
  const centres = new T.Float32BufferAttribute(new Float32Array(9), 3)
  const colour = new T.Float32BufferAttribute(new Float32Array(12), 4)
  steam.setAttribute('position', centres)
  steam.setAttribute('color', colour)
  steam.boundingSphere = new T.Sphere(new T.Vector3(-4.55, 1.253, 0.23), 0.36)
  scene.add(
    new T.Points(
      steam,
      new T.PointsMaterial({
        map: glow,
        vertexColors: true,
        size: 0.134,
        transparent: true,
        depthWrite: false,
      }),
    ),
  )
  return (t: number) => {
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.57 + i / 3) % 1
      centres.setXYZ(i, -4.55, 1.095 + 0.27 * u, 0.23 + 0.04 * Math.sin(u * 7 + i))
      colour.setXYZW(i, 1, 0.94, 0.86, 0.31 * (1 - u))
    }
    colour.needsUpdate = centres.needsUpdate = true
  }
}
