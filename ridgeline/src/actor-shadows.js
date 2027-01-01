import * as T from 'three'
import {direction} from './sun.js'
import {skin} from './rig.js'
import {poseDepth} from './pose-gl.js'
import {height} from './world.js'

// The world atlas is baked once and cannot resolve the brim of a helmet.
// Fit a separate, small orthographic projection to the closest visible
// operators. Reuse their already posed positions for one depth-only pass.
const focus=new T.Vector3(),size=new T.Vector2()
function create(posed){
  const scene=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,1,359)
  eye.position.copy(direction).multiplyScalar(180)
  eye.lookAt(0,0,0);eye.updateMatrixWorld()
  const material=posed?poseDepth():new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
  return {eye,material,scene,candidates:[],dispose(){
    this.target?.dispose()
    material.dispose()
    scene.clear()
  }}
}

function surface(w,h){
  const depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
  depthTexture.name='Operator shadows'
  depthTexture.compareFunction=T.LessEqualCompare
  depthTexture.magFilter=depthTexture.minFilter=T.LinearFilter
  return new T.WebGLRenderTarget(w,h,{depthTexture,depthBuffer:true,stencilBuffer:false,
    format:T.RedFormat,type:T.UnsignedByteType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,
    generateMipmaps:false})
}

export function castOperators(renderer,env,actors,camera,quality){
  const u=env.uniforms
  u.castTexel.value.set(0,0,0)
  u.castDepth.value=u.sunDepth.value
  for(const actor of actors)actor.casting=false
  if(quality==='low'){
    env.casters?.dispose()
    env.casters=null
    return
  }
  const high=quality==='high'||quality==='enhanced',limit=high?4:2
  const casters=env.casters??=create(env.mobile?.posed)
  const {scene,eye,material,candidates}=casters
  candidates.length=0
  for(const a of actors){
    if(!a.root.visible||a.level!==0)continue
    a.distance=a.root.position.distanceToSquared(camera.position)
    if(a.distance<(high?16:9)**2)candidates.push(a)
  }
  const count=Math.min(candidates.length,limit)
  if(!count)return
  if(candidates.length>limit)candidates.sort((a,b)=>a.distance-b.distance)
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
  for(let i=0;i<Math.max(scene.children.length,count);i++){
    let proxy=scene.children[i]
    if(i>=count){proxy.visible=false;continue}
    const a=candidates[i],g=a.levels[0].geometry
    a.casting=true
    if(!proxy){
      proxy=new T.Mesh(g,material)
      proxy.frustumCulled=proxy.matrixAutoUpdate=false
      scene.add(proxy)
    }
    proxy.visible=true
    proxy.geometry=g
    if(env.mobile?.posed)proxy.onBeforeRender=a.levels[0].onBeforeRender
    a.root.updateMatrix()
    proxy.matrix.copy(a.root.matrix)
    proxy.matrixWorldNeedsUpdate=true
    focus.copy(a.root.position);focus.y+=.87
    focus.applyMatrix4(eye.matrixWorldInverse)
    x0=Math.min(x0,focus.x);x1=Math.max(x1,focus.x)
    y0=Math.min(y0,focus.y);y1=Math.max(y1,focus.y)
  }
  const w=Math.min(renderer.capabilities.maxTextureSize,high?1152:768),h=high?w*3>>2:w*2/3|0
  if(!casters.target||casters.target.width!==w){
    casters.target?.dispose()
    casters.target=surface(w,h)
  }
  // Snap the origin to the light's texel grid. Walking or turning the
  // observer alone doesn't move the shadow across a stationary face.
  size.set(Math.ceil((x1-x0+3.2)*4)*.25,Math.ceil((y1-y0+2.65)*4)*.25)
  const sx=size.x/w,sy=size.y/h
  eye.left=Math.floor(((x0+x1-size.x)*.5)/sx)*sx;eye.right=eye.left+size.x
  eye.bottom=Math.floor(((y0+y1-size.y)*.5)/sy)*sy;eye.top=eye.bottom+size.y
  eye.updateProjectionMatrix()
  const previous=renderer.getRenderTarget()
  try{
    renderer.setRenderTarget(casters.target)
    renderer.clear(false,true,false)
    renderer.render(scene,eye)
  }finally{
    renderer.setRenderTarget(previous)
  }
  u.castMatrix.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  u.castTexel.value.set(1/w,1/h,Math.max(sx,sy))
  u.castDepth.value=casters.target.depthTexture
}

// Ambient occlusion just under each boot. Follow the contact patch from
// heel strike through toe-off instead of pinning a dark oval to the hips.
export function createContacts(count,shade,vehicles=0){
  const geometry=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
  const material=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.76})
  const feet=new T.InstancedMesh(geometry,material,2*count+vehicles)
  feet.frustumCulled=false
  feet.instanceMatrix.setUsage(T.DynamicDrawUsage)
  feet.count=0
  return feet
}
const sole=new T.Matrix4(),heel=new T.Vector3(),toe=new T.Vector3()
const normal=new T.Vector3(),back=new T.Vector3(),right=new T.Vector3(),anchor=new T.Vector3()
function solePoint(a,foot,z,out){
  const {rig,palette:m,root}=a,b=foot*12,x=rig.bind[foot*3]
  z+=rig.bind[foot*3+2]
  return out.set(m[b]*x+m[b+2]*z+m[b+3],m[b+4]*x+m[b+6]*z+m[b+7],
    m[b+8]*x+m[b+10]*z+m[b+11]).applyMatrix4(root.matrix)
}
export function addContacts(contacts,a,ground){
  a.root.updateMatrix()
  normal.setFromMatrixColumn(ground,1)
  anchor.setFromMatrixPosition(ground)
  const plane=normal.dot(anchor)
  for(let j=16;j<=20;j+=4){
    solePoint(a,j,.078,heel)
    solePoint(a,j,-.219,toe)
    const h=normal.dot(heel)-plane,t=normal.dot(toe)-plane
    const weight=1-T.MathUtils.smoothstep(Math.min(t,h),.008,.156)
    if(weight<.03)continue
    const pivot=T.MathUtils.clamp(.5+(t-h)*2.6,.046,.954)
    back.subVectors(heel,toe)
    right.crossVectors(normal,back).normalize()
    back.crossVectors(right,normal)
    right.multiplyScalar(.264*weight)
    back.multiplyScalar((.516-.64*Math.abs(pivot-.5))*weight)
    toe.lerp(heel,pivot)
    toe.addScaledVector(normal,.025+plane-normal.dot(toe))
    sole.makeBasis(right,normal,back).setPosition(toe)
    contacts.setMatrixAt(contacts.count++,sole)
  }
}

// Software projection uses a posed copy of the smallest rig. Fit the
// mask to the silhouette and keep the projected feet on the ground.
const space=new T.Matrix4(),castAxis=new T.Matrix4().makeRotationY(Math.atan2(-direction.x,-direction.z))
const node=new T.Vector3()
const projected=new Float32Array(2048*3),scratchNormals=new Float32Array(projected.length)
export function projectShadow(fast,a,floor,sun,ground,range2){
  const low=a.rig.lods[2],ids=low.indices,n=low.position.length/3
  // The silhouette, blur, xy positions and indices share the first
  // WebAssembly page between the sky pass and the final edge filter.
  const start=fast.shadowAddress()
  if(n*3>projected.length||start+n*8+ids.byteLength>65536)return false
  const xy=new Float32Array(fast.memory.buffer,start,n*2)
  new Uint16Array(xy.buffer,start+xy.byteLength,ids.length).set(ids)
  skin(low,a.palette,projected,scratchNormals)
  a.root.updateMatrix()
  // In this frame +Z lies along the projected sunlight. Shorten the
  // low sun's reach to keep the mask local to the operator.
  floor.multiply(castAxis)
  const m=space.copy(floor).invert().multiply(a.root.matrix).elements
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
  for(let i=0,k=0;i<xy.length;i+=2,k+=3){
    const x=projected[k],y=projected[k+1],z=projected[k+2]
    const h=m[1]*x+m[5]*y+m[9]*z+m[13]+.065
    const u=xy[i]=m[0]*x+m[4]*y+m[8]*z+m[12]
    const v=xy[i+1]=m[2]*x+m[6]*y+m[10]*z+m[14]+h*1.71
    x0=Math.min(x0,u);x1=Math.max(x1,u)
    z0=Math.min(z0,v);z1=Math.max(z1,v)
  }
  // Blend into the usual oval between 5 and 9 metres.
  const fade=T.MathUtils.smoothstep(range2,25,81)
  const radius=.49+.34*fade
  x0=Math.min(x0,-radius);x1=Math.max(x1,radius)
  z0=Math.min(z0,-radius*1.16);z1=Math.max(z1,radius*1.16)
  const w=x1-x0+.28,d=z1-z0+.32
  for(let i=0;i<xy.length;i+=2){
    xy[i]=(xy[i]-x0+.14)*(64/w)
    xy[i+1]=(z1+.16-xy[i+1])*(128/d)
  }
  // Bend the receiving grid along the terrain. A single plane would
  // cut through the uphill half of a long shadow.
  const {position,uv}=ground.geometry.attributes
  for(let i=0;i<uv.count;i++){
    node.set(x0-.14+uv.getX(i)*w,0,z1+.16-uv.getY(i)*d).applyMatrix4(floor)
    position.setXYZ(i,node.x,(a.sim?.world?.height??height)(node.x,node.z)+.037,node.z)
  }
  fast.castShadow(n,ids.length,(46+sun*57)*(1-fade),38+101*fade,
    (x0-.14)/radius,(z1+.16)/(1.16*radius),w/(64*radius),d/(128*1.16*radius))
  return true
}
