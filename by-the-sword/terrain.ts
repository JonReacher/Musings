import * as T from 'three'
import { floorLight } from './floor-light'
import { elevation } from './meadow'
import { village } from './village'
import { workshopView } from './workshop-view'
import { workshopImage } from './surfaces'
export function buildTerrain({
  scene,
  sun,
  software,
  timber,
  glow,
  rand,
  piece,
  flat,
  lump,
  brick,
}) {
  // Packed earth across the threshold and the lane. Bake patches of soot and
  // softer daylight into the ground, including contact shadows under the eaves.
  const maps = new Map<string, T.Texture>()
  function map(name: string, srgb = false, fallback = '#999') {
    // The ground and the weathering shader sample the mud in different
    // colour spaces. Wood and stone can use the same texture throughout.
    const key = name + (srgb ? '-srgb' : '')
    const shared = maps.get(key)
    if (shared) return shared
    const tex = workshopImage(name + '.jpg', fallback)
    if (srgb) tex.colorSpace = T.SRGBColorSpace
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.anisotropy = software ? 1 : 6
    maps.set(key, tex)
    return tex
  }
  timber.map = map('rough_woodDiffuse')

  timber.bumpMap = timber.map
  timber.bumpScale = .003
  const rubble = new T.MeshStandardMaterial({
    roughness: .94,
    map: map('old_stone_wallDiffuse'),
    vertexColors: true,
  })
  rubble.bumpMap = rubble.map
  rubble.bumpScale = .009
  const landscape = new T.Group()
  landscape.name = 'River Gate landscape'
  scene.add(landscape)
  const yard = village(landscape, map, glow, software, sun)
  const mud = map('brown_mud_02Diffuse', true, '#60493b'),
    grass = map('sparse_grassDiffuse', true, '#515734')
  const earth = map('dirt_floorDiffuse', true, '#95765c'),
    relief = map('dirt_floornor_gl', false, '#8080ff')
  earth.repeat.set(13, 13)
  relief.repeat.copy(earth.repeat)
  const soil = soilGeometry(rand)
  const floor = floorLight()
  const ground = new T.MeshBasicMaterial({ vertexColors: true, map: earth })
  // These texture uniforms are invisible to the material map traversal.
  ground.addEventListener('dispose', () => {
    for (const texture of [mud, grass, relief, yard.shade, yard.grit, floor.texture]) texture.dispose()
  })
  const hearthLight = { value: 1 }
  ground.onBeforeCompile = (shader) => {
    shader.uniforms.hearthLight = hearthLight
    shader.uniforms.outside = { value: sun.outside }
    shader.uniforms.grain = { value: relief }
    shader.uniforms.sod = { value: grass }
    shader.uniforms.mud = { value: mud }
    shader.uniforms.localLight = { value: floor.texture }
    shader.uniforms.ao = { value: yard.shade }
    shader.fragmentShader =
      'uniform float hearthLight; uniform vec3 outside; uniform sampler2D grain,mud,sod,ao,localLight;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
  // The overlap extends past the blend zone by at least one ground cell.
  vec2 uv=vMapUv/13.;
  vec2 w=(uv-.5)*vec2(64.,-64.);
  float lane=max(w.y-3.,max(-w.y-4.,abs(w.x)-5.));
  if(lane<2.3) diffuseColor.rgb *= texture2D(map,vMapUv).rgb;
  if(lane>-1.4) {
    vec3 wet=texture2D(mud,vMapUv*.84).rgb;
    vec3 lawn=texture2D(sod,vMapUv*1.4).rgb;
    float field=smoothstep(6.,13.,max(abs(w.x),abs(w.y-3.)));
    float edge=smoothstep(27.,31.8,max(abs(w.x),abs(w.y)));
    // One lookup keeps shadows and tracks on the ground. Vary the
    // wear thresholds with two scales of soil to break up the edges.
    vec3 masks=texture2D(ao,uv).rgb;
    float light=mix(masks.r,1.,edge);
    vec2 road=masks.gb*(1.-edge);
    float meadowNoise=texture2D(sod,vMapUv*.23).g;
    float noise=clamp((wet.g-.054)*3.4+(meadowNoise-.095)*2.7,-.33,.36);
    float rut=smoothstep(.12,.78,road.y+noise*.38);
    float wear=smoothstep(.32,.89,road.x+noise);
    float yard=(1.-smoothstep(2.9,6.7,abs(w.x)))*(1.-smoothstep(6.,12.,w.y))*(1.-smoothstep(4.,7.,-w.y));
    vec3 pasture=(lawn*vec3(2.,2.8,1.56)+vec3(.077,.092,.04))*(.72+2.15*meadowNoise);
    vec3 dirt=wet*1.91+vec3(.122,.088,.055);
    dirt*=.89+noise*.46;
    vec3 track=mix(dirt,wet*1.25+vec3(.032,.023,.014),rut);
    track+=vec3(.048,.053,.058)*smoothstep(.56,.92,road.y)*smoothstep(.05,.1,wet.g);
    vec3 outdoor=mix(pasture,track,max(max(wear,rut),yard*(1.-field*.42)));
    diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,smoothstep(-.84,1.71,lane));
    diffuseColor.rgb*=mix(1.,light,smoothstep(-.64,.9,lane));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.208,.184,.096),smoothstep(29.,47.,length(w))*.7);
  }
  if(max(abs(w.x),abs(w.y))<${(floor.span/2+2).toFixed(1)}) {
    vec3 local = texture2D(localLight,w/${floor.span.toFixed(1)}+.5).rgb;
    vec2 hearth=w-vec2(0.,-2.74);
    float firelight=exp(-.38*dot(hearth,hearth));
    float shelter=1.-smoothstep(-.64,1.,lane);
    // Lantern light spills through the doors onto the worn path.
    vec2 door=(w-vec2(0.,4.9))*vec2(.39,.18);
    float spill=(1.-outside.g)*(1.-smoothstep(0.,1.6,dot(door,door)));
    // The hard shadows stay put on a sloping floor. The sky, lamps and
    // hearth change separately so moonlight never turns the fire blue.
    vec3 bounce = mix(outside, outside*vec3(.71,.90,1.24)+vec3(.06,.061,.08),shelter);
    vec3 lightPool = local.g*vec3(3.85,3.76,3.52)*smoothstep(.18,.83,outside.g);
    lightPool += local.b*vec3(.62,.32,.12);
    lightPool += spill*vec3(.51,.25,.08);
    diffuseColor.rgb *= (mix(bounce, vec3(1.), firelight) + lightPool) * (.03+.97*local.r*local.r);
    diffuseColor.rgb *= 1.+(hearthLight-1.)*firelight*vec3(1.,.73,.42);
  } else {
    diffuseColor.rgb *= outside;
  }
  vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
  diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `,
      )
  }
  const terrain = new T.Mesh(soil, ground)
  terrain.renderOrder = 4
  scene.add(terrain)
  if (software) workshopView(scene, landscape, terrain)
  for (let i = 0; i < 780; i++) {
    const x = rand() * 10 - 5,
      z = rand() * 8.7 - 4.35
    if (Math.abs(x) < 2.8 && Math.abs(z) < 2.8 && rand() < 0.88) continue
    if (rand() < 0.48) {
      // Strands narrower than a pixel only need the upward-facing side.
      const straw = new T.PlaneGeometry(.006 + rand() * .009, .06 + rand() * .18)
      piece(straw, flat, rand() < .5 ? 0xb18b4a : 0x816637, x, .006, z, -Math.PI / 2, rand() * Math.PI)
    } else {
      const r = .009 + rand() ** 3 * 0.055
      lump(
        x,
        0.003,
        z,
        r,
        r * 0.45,
        r * 0.71,
        brick,
        rand() < 0.65 ? 0x685340 : 0x302925,
      )
    }
  }
  return { yard, rubble, hearthLight, floor }
}

export function soilGeometry(rand: () => number) {
  const soil = new T.PlaneGeometry(64, 64, 80, 80)
  soil.rotateX(-Math.PI / 2)
  const attr = soil.attributes.position,
    soilColors = []
  // Keep 44 cm spacing inside the shed. Stretch the field rows out
  // to the same 50 m skyline without tessellating the entire valley.
  const extend = (n: number) => {
    const t = Math.abs(n) / 32
    return Math.sign(n) * (t * 40 * (4 / 9) + (50 - 40 * (4 / 9)) * Math.max(0, (t - .4) / .6) ** 2)
  }
  for (let i = 0; i < attr.count; i++) {
    const x = extend(attr.getX(i)),
      z = extend(attr.getZ(i))
    attr.setX(i, x)
    attr.setZ(i, z)
    soil.attributes.uv.setXY(i, 0.5 + x / 64, 0.5 - z / 64)
    const lane = Math.max(
      Math.min((x - 1.75) * 2, (-z - 3.6) * 1.1),
      Math.min((x - 4) * 1.2, (-z + 0.42) * 2),
    )
    const outside = T.MathUtils.smoothstep(
      Math.max(lane, z - 3.9, Math.abs(x) - 5, -z - 4),
      -1.25,
      1.25,
    )
    const soot = Math.exp(-0.83 * x * x - 0.52 * (z + 2.48) ** 2)
    const l =
      0.64 +
      0.16 * Math.sin(3 * x + z) * Math.cos(2 * z) +
      rand() * 0.16 -
      soot * 0.42
    const fire = Math.exp(-0.44 * x * x - 0.46 * (z + 2.74) ** 2)
    soilColors.push(
      l * (0.169 + outside * 0.59) + fire * 0.74,
      l * (0.146 + outside * 0.66) + fire * 0.22,
      l * (0.133 + outside * 0.71) + fire * 0.06,
    )
    attr.setY(
      i,
      elevation(x, z) -
        0.006 +
        rand() * 0.009 +
        outside * 0.004 * Math.sin(4 * z + x),
    )
  }
  soil.deleteAttribute('normal')
  soil.setAttribute('color', new T.Float32BufferAttribute(soilColors, 3))
  return soil
}
