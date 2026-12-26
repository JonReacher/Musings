import * as T from 'three'
import { ray, type floorLight } from './floor-light'

// The shed is static. Voxelise its surfaces once, then use two blurred
// neighbourhoods as an approximation to the amount of open space near a
// surface. One byte per cell. It also works behind a prop and off screen.
export function ambientField(floor: ReturnType<typeof floorLight>, outside: T.Color) {
  const width = 192,
    height = 80,
    depth = 176,
    density = 16
  const data = new Uint8Array(width * height * depth)
  for (let z = 0; z < depth; z++) data.fill(255, z * width * height, z * width * height + (width * density) / 2)
  const offset = new T.Vector3(width / 2, density / 2, depth / 2)
  const scale = new T.Vector3(1 / width, 1 / height, 1 / depth)
  const sun = new T.Vector3(-ray.x, 1, -ray.y).normalize()
  const texture = new T.Data3DTexture(data, width, height, depth)
  texture.format = T.RedFormat
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.generateMipmaps = true

  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3()
  const ab = new T.Vector3(),
    ac = new T.Vector3(),
    cross = new T.Vector3()
  function triangle(base: T.Vector3, end: T.Vector3, tip: T.Vector3) {
    // Walk parallel to the longest edge. A long slim triangle on a rafter
    // needs only a couple of scan lines, not a square grid of samples.
    ab.subVectors(end, base)
    ac.subVectors(tip, base)
    const length = ab.length()
    if (length < 0.001) return
    const rows = Math.ceil(cross.crossVectors(ab, ac).length() / length)
    for (let j = 0; j <= rows; j++) {
      const t = j / (rows || 1),
        cols = Math.max(1, Math.ceil(length * (1 - t)))
      let x = base.x + ac.x * t,
        y = base.y + ac.y * t,
        z = base.z + ac.z * t
      const step = (1 - t) / cols
      for (let i = 0; i <= cols; i++) {
        if (x >= 0 && x < width && y >= 0 && y < height && z >= 0 && z < depth)
          data[(x | 0) + width * ((y | 0) + height * (z | 0))] = 255
        x += step * ab.x
        y += step * ab.y
        z += step * ab.z
      }
    }
  }
  function add(g: T.BufferGeometry) {
    const { position: p } = g.attributes,
      index = g.index
    function read(v: T.Vector3, i: number) {
      v.fromBufferAttribute(p, index ? index.getX(i) : i)
        .multiplyScalar(density)
        .add(offset)
    }
    for (let i = 0, n = index?.count ?? p.count; i < n; i += 3) {
      read(a, i)
      read(b, i + 1)
      read(c, i + 2)
      const u = a.distanceToSquared(b),
        v = b.distanceToSquared(c),
        w = a.distanceToSquared(c)
      if (v > u && v > w) triangle(b, c, a)
      else if (w > u) triangle(c, a, b)
      else triangle(a, b, c)
    }
    texture.needsUpdate = true
  }

  function shade(m: T.Material) {
    const setup = m.onBeforeCompile
    const key = m.customProgramCacheKey()
    m.customProgramCacheKey = () => 'shed-ao:' + key
    m.onBeforeCompile = (shader, renderer) => {
      setup.call(m, shader, renderer)
      shader.uniforms.roomField = { value: texture }
      shader.uniforms.fieldOrigin = { value: offset }
      shader.uniforms.fieldScale = { value: scale }
      shader.uniforms.skyPane = { value: floor.texture }
      shader.uniforms.sunDir = { value: sun }
      shader.uniforms.dayTime = { value: outside }
      shader.vertexShader =
        `
        uniform vec3 fieldOrigin, fieldScale, sunDir;
        varying vec3 closeProbe, wideProbe, skyUV;
      ` +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
        #include <begin_vertex>
        vec3 cell = position * ${density.toFixed(1)} + fieldOrigin;
        closeProbe = (cell + normal * 1.86)*fieldScale;
        wideProbe = (cell + normal * 4.62)*fieldScale;
        vec2 floorPoint = position.xz - position.y*sunDir.xz/sunDir.y;
        skyUV = vec3(.5 + floorPoint/${floor.span.toFixed(1)}, max(0.,dot(normal,sunDir)));
      `,
        )
      shader.fragmentShader =
        `
        uniform highp sampler3D roomField;
        uniform sampler2D skyPane;
        uniform vec3 dayTime;
        varying vec3 closeProbe, wideProbe, skyUV;
      ` +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        float nearWall = textureLod(roomField, closeProbe, 1.26).r;
        float underCover = textureLod(roomField, wideProbe, 2.61).r;
        float shade = 1. - smoothstep(.06,1.07,nearWall*1.28 + underCover*.91);
        float shaft = texture2D(skyPane,skyUV.xy).g * skyUV.z * smoothstep(.18,.83,dayTime.g);
        outgoingLight += shaft * diffuseColor.rgb * vec3(1.72,1.62,1.43);
        outgoingLight *= .32+.68*shade;
        #include <opaque_fragment>
      `,
        )
    }
  }
  return { add, shade, dispose: () => texture.dispose() }
}
