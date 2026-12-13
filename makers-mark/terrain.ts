import * as T from 'three'
import { village } from './village'
export function buildTerrain({
  scene,
  software,
  timber,
  glow,
  rand,
  box,
  flat,
  lump,
  brick,
}) {
  const pi = Math.PI
  // Packed earth across the threshold and the lane. Bake patches of soot and
  // softer daylight into the ground, including contact shadows under the eaves.
  const loader = new T.TextureLoader()
  function map(name: string) {
    const tex = loader.load('textures/' + name + '.jpg')
    tex.wrapS = tex.wrapT = T.RepeatWrapping
    tex.anisotropy = software ? 1 : 6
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
  const yard = village(scene, map, glow)
  const mud = map('brown_mud_02Diffuse'),
    grass = map('sparse_grassDiffuse')
  mud.colorSpace = grass.colorSpace = T.SRGBColorSpace
  const earth = map('dirt_floorDiffuse'),
    relief = map('dirt_floornor_gl')
  earth.colorSpace = T.SRGBColorSpace
  earth.repeat.set(13, 13)
  relief.repeat.copy(earth.repeat)
  const soil = new T.PlaneGeometry(64, 64, 144, 144)
  soil.rotateX(-pi / 2)
  const attr = soil.attributes.position,
    soilColors = []
  for (let i = 0; i < attr.count; i++) {
    const x = attr.getX(i),
      z = attr.getZ(i)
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
      -0.006 + rand() * 0.009 + outside * 0.004 * Math.sin(4 * z + x),
    )
  }
  soil.computeVertexNormals()
  soil.setAttribute('color', new T.Float32BufferAttribute(soilColors, 3))
  const ground = new T.MeshBasicMaterial({ vertexColors: true, map: earth })
  const hearthLight = { value: 1 }
  ground.onBeforeCompile = (shader) => {
    shader.uniforms.hearthLight = hearthLight
    shader.uniforms.grain = { value: relief }
    shader.uniforms.sod = { value: grass }
    shader.uniforms.mud = { value: mud }
    shader.uniforms.ao = { value: yard.shade }
    shader.fragmentShader =
      'uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
 #include <map_fragment>
 vec2 uv=vMapUv/13.;
 vec2 w=(uv-.5)*vec2(64.,-64.);
 vec3 wet=texture2D(mud,vMapUv*.84).rgb;
 vec3 lawn=texture2D(sod,vMapUv*1.4).rgb;
 float path=abs(w.x+sin(w.y*.47)*.55);
 float verge=max(smoothstep(1.5,5.8,path+wet.r*9.)*smoothstep(4.,5.,w.y),smoothstep(7.,10.,max(abs(w.x),abs(w.y))));
 float lane=max(w.y-3.,max(-w.y-4.,abs(w.x)-5.));
 vec3 marks=texture2D(ao,uv).rgb;
 float rut=1.-smoothstep(.03,.19,abs(path-.76)+.12*wet.r);
 vec3 outdoor=mix(wet*2.24+vec3(.058,.046,.037),lawn*1.85+vec3(.041,.026,.012),verge);
 outdoor*=1.-.32*rut;
 float pool=smoothstep(.04,.085,wet.g)*smoothstep(.3,.76,rut);
 outdoor+=vec3(.19,.2,.22)*pool;
 outdoor*=.82+.18*sin(26.*wet.g+1.14*w.x+1.02*w.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,smoothstep(-.84,1.71,lane));
 diffuseColor.rgb*=mix(vec3(1.),marks,smoothstep(-.64,.9,lane));
 vec2 hearth=w-vec2(0.,-2.74);
 diffuseColor.rgb*=1.+(hearthLight-1.)*exp(-.38*dot(hearth,hearth))*vec3(1.,.73,.42);
 vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
 diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `,
      )
  }
  const terrain = new T.Mesh(soil, ground)
  terrain.renderOrder = 4
  scene.add(terrain)
  for (let i = 0; i < 780; i++) {
    const x = rand() * 10 - 5,
      z = rand() * 8.7 - 4.35
    if (Math.abs(x) < 2.8 && Math.abs(z) < 2.8 && rand() < 0.88) continue
    if (rand() < 0.48)
      box(
        x,
        0.006,
        z,
        0.005 + rand() * 0.008,
        0.004,
        0.06 + rand() * 0.18,
        flat,
        rand() < 0.5 ? 0xb18b4a : 0x816637,
        0,
        rand() * pi,
      )
    else {
      const r = 0.009 + rand() ** 3 * 0.055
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
  return { yard, rubble, hearthLight }
}
