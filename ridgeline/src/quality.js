import {CustomBlending,NormalBlending,ZeroFactor} from 'three'

// Select variants when the scene or preset changes. Gameplay and diagnostics
// must exercise the same programs, including on a cached mission restart.
export function define(material,name,on){
  if(Boolean(material.defines[name])===on)return
  if(on)material.defines[name]=1
  else delete material.defines[name]
  material.needsUpdate=true
}

export function configureMaterials(env,quality){
  const enhanced=quality==='enhanced'
  for(const mat of [env.terrain.material,env.material,env.mobile,env.gun]){
    define(mat,'HIGH_ASSETS',env.assetQuality==='high')
    define(mat,'NATIVE_FAST',quality==='native')
    define(mat,'ENHANCED',enhanced)
  }
  const {pines,scrub,grass}=env.cover
  // All meadow tiles share a single program.
  for(const mat of [pines.material,scrub.material,grass.children[0]?.material]){
    if(!mat)continue
    define(mat,'ENHANCED',enhanced)
    // Preserve RGB coverage blending, but mark cutouts with zero alpha in
    // the existing colour buffer. Their depth is the whole supporting card,
    // which would otherwise create solid dark outlines around thin blades.
    mat.blending=enhanced?CustomBlending:NormalBlending
    mat.blendSrcAlpha=mat.blendDstAlpha=enhanced?ZeroFactor:null
  }
}
