import * as T from 'three'
import {fullTerrain} from './visibility.js'

// The visible sun in alps.webp is 21.27° east of north, 10.90° above the horizon.
export const direction=new T.Vector3(.3564,.1892,-.9149).normalize()
export function sunUniforms(){
  return {groundSpan:{value:196},lightDir:{value:direction},sunMatrix:{value:new T.Matrix4()},sunDepth:{value:null},
    castMatrix:{value:new T.Matrix4()},castDepth:{value:null},castTexel:{value:new T.Vector3()},
    shadowStep:{value:new T.Vector2()},detailLevel:{value:1},handSun:{value:new T.Vector3()},
    handShade:{value:1},handRight:{value:new T.Matrix3()},frameClock:{value:0}}
}

// Render the fixed part of a user-built map once, including the cut-out pine
// silhouettes. The camera never follows the player, so texels remain stable.
export function bakeSun(renderer,scene,env,quality){
  if(renderer.software)return
  const uniforms=env.uniforms
  const q=quality==='low'?0:quality==='high'||quality==='enhanced'?2:1
  const leaves=env.cover.pines.material.uniforms.map.value
  const ready=!!leaves.image?.width
  if(env.atlas&&env.bake===q&&env.cutouts===ready)return
  const w=Math.min(renderer.capabilities.maxTextureSize,[1536,3072,4096][q]),h=w>>1
  const depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
  depthTexture.name='Karska directional depth'
  depthTexture.magFilter=depthTexture.minFilter=T.LinearFilter
  depthTexture.compareFunction=T.LessEqualCompare
  const atlas=new T.WebGLRenderTarget(w,h,{depthTexture,depthBuffer:true,stencilBuffer:false,
    format:T.RedFormat,type:T.UnsignedByteType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false})
  const ratio=uniforms.groundSpan.value/196
  const eye=new T.OrthographicCamera(-107*ratio,107*ratio,45*ratio,-45*ratio,5,354*ratio)
  eye.position.copy(direction).multiplyScalar(172*ratio)
  eye.position.y+=8
  eye.lookAt(0,8,0);eye.updateMatrixWorld()
  const blockers=new T.Scene()
  const solid=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
  // At this low sun angle a receiver on level ground can see the next
  // two depth texels of the ground itself, especially on wide maps. Bias
  // only the terrain caster by its projected slope during the single bake.
  // Leaves, foundations and walls keep their original contact shadows.
  const ground=solid.clone()
  ground.polygonOffset=true
  ground.polygonOffsetFactor=1.9
  ground.polygonOffsetUnits=2
  const tree=new T.ShaderMaterial({
    colorWrite:false,side:T.DoubleSide,uniforms:{needles:{value:leaves}},
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;uniform sampler2D needles;void main(){if(texture2D(needles,st).a<.47)discard;gl_FragColor=vec4(1.);}`
  })
  for(const node of scene.children){
    if(!node.isMesh||node.userData.distant)continue
    const pine=node===env.cover.pines
    if(pine?!ready:node.material!==env.material&&node!==env.terrain)continue
    if(node===env.terrain){
      fullTerrain(node)
      blockers.add(new T.Mesh(node.geometry,ground))
      for(const tile of node.children)blockers.add(new T.Mesh(tile.geometry,ground))
    }else blockers.add(new T.Mesh(node.geometry,pine?tree:solid))
  }
  // Culling keeps only visible cards in the draw range. A new bake also
  // needs the hidden trees, which are still present at the end of the index.
  const canopy=env.cover.pines.geometry
  const {start,count}=canopy.drawRange
  const old=renderer.getRenderTarget()
  try{
    if(ready&&canopy.index){
      canopy.index.clearUpdateRanges()
      canopy.index.needsUpdate=true
    }
    canopy.setDrawRange(0,Infinity)
    renderer.setRenderTarget(atlas)
    renderer.clear()
    renderer.render(blockers,eye)
  }catch(error){
    atlas.dispose()
    throw error
  }finally{
    canopy.setDrawRange(start,count)
    renderer.setRenderTarget(old)
    solid.dispose();ground.dispose();tree.dispose();blockers.clear()
  }
  uniforms.sunDepth.value=depthTexture
  uniforms.sunMatrix.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  uniforms.shadowStep.value.set(1/w,1/h);uniforms.detailLevel.value=q
  env.atlas?.dispose();env.atlas=atlas;env.bake=q;env.cutouts=ready
  env.shadowBytes=w*h*5
}

export function prepareLight(env,cam,p,clock,dt){
  const u=env.uniforms
  u.frameClock.value=clock
  u.handRight.value.setFromMatrix4(cam.matrixWorld)
  u.handSun.value.copy(direction).transformDirection(cam.matrixWorldInverse)
  const span=u.groundSpan.value
  const ix=Math.floor((p.x/span+.5)*1024),iz=Math.floor((p.z/span+.5)*1024)
  const sunlight=env.shadows.userData.samples?.[(ix+iz*1024)*4+1]??255
  const target=Math.max(.12,sunlight/255)
  u.handShade.value+=(target-u.handShade.value)*(1-Math.exp(-8*dt))
}


// An analytic penumbra, instanced once for all soldiers. Align its footprint
// with the local slope. Use the baked sun to avoid doubling shadows in shade.
export function footShadows(uniforms){
  return new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      uniform mat4 sunMatrix;
      attribute float direct;
      varying vec2 d;varying vec3 sunCoord;varying float strength;
      void main(){
        vec4 foot=instanceMatrix*vec4(0.,0.,0.,1.);
        sunCoord=(sunMatrix*(foot+vec4(0.,.31,0.,0.))).xyz*.5+.5;
        strength=direct;
        d=position.xz;
        gl_Position=projectionMatrix*viewMatrix*(instanceMatrix*vec4(position,1.));
      }`,
    fragmentShader:`
      uniform highp sampler2DShadow sunDepth;
      varying vec2 d;varying vec3 sunCoord;varying float strength;
      void main(){
        float visibility=strength*textureLod(sunDepth,sunCoord,0.);
        vec2 a=d*vec2(1.27,1.09);
        float contact=1.-smoothstep(.013,.94,dot(a,a));
        float s=clamp(d.y/3.32,0.,1.);
        float side=abs(d.x)/(.29+.13*s);
        float lengthShade=(1.-smoothstep(.36,1.39,side))*smoothstep(-.41,.3,d.y)*(1.-smoothstep(.53,1.,s));
        float alpha=max(contact*.63,visibility*lengthShade*.414);
        gl_FragColor=vec4(.037,.051,.083,alpha);
      }`
  })
}
