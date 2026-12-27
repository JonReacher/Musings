import * as T from 'three'
import {Mission,eye} from './sim.js'
import {dist2,height} from './world.js'
import {placeCamera} from './benchmark.js'
import {environment} from './landscape.js'
import {cullEnvironment} from './visibility.js'
import {bakeSun,prepareLight,footShadows} from './sun.js'
import {createResolve} from './resolve.js'
import {weapon,positionWeapon,soldierModels,pose} from './models.js'
import {weaponFor} from './kits.js'
import {disposeTree} from './mesh.js'

const stages=['terrain','buildings','foliage','lighting','resolve','full','high']

function define(material,name,on){
  if(Boolean(material.defines[name])===on)return
  if(on)material.defines[name]=1
  else delete material.defines[name]
  material.needsUpdate=true
}

// Wait for actual artwork before timing anything. The game's texture cache
// is shared. Give this renderer private handles over the same decoded pixels
// so disposing a run neither invalidates game textures nor retains GL listeners.
async function artwork(env,materials,textures,check){
  const uniforms=new Set(materials.flatMap(m=>Object.values(m.uniforms)))
  const sheets=[env.surface,env.relief],deadline=performance.now()+10000
  for(const u of uniforms)if(u.value?.isTexture&&u.value!==env.shadows)textures.set(u.value,null)
  const files=[...textures.keys()]
  while(sheets.some(t=>!t.userData.ready)||files.some(t=>!t.image?.width)){
    if(sheets.some(t=>t.userData.failed)||performance.now()>deadline)throw Error('Diagnostic artwork unavailable')
    await new Promise(done=>setTimeout(done,20))
    check()
  }
  for(const t of files)textures.set(t,new t.constructor().copy({...t,source:new T.Source(t.image)}))
  for(const u of uniforms)if(textures.has(u.value))u.value=textures.get(u.value)
}

// The caller owns the renderer and its context. No View, input, UI, adaptive
// scaling, simulation ticks or renderer failover participate in this workload.
export async function createDiagnosticScene(renderer,map,signal){
  let disposed=false
  function check(){
    if(signal?.aborted)throw signal.reason||new DOMException('Stopped','AbortError')
    if(disposed)throw Error('Diagnostic scene disposed')
  }
  check()
  const sim=new Mission(map,{difficulty:'scout'}),p=sim.players[0]
  const {yaw,pitch}=placeCamera(sim,'valley',[])
  const origin=p.x,scene=new T.Scene(),hands=new T.Scene()
  const camera=new T.PerspectiveCamera(67,1,.055,420),handcam=new T.PerspectiveCamera(53,1,.025,3)
  const env=environment(scene,sim),{cover}=env
  const vegetation=[cover.pines.material,cover.scrub.material,cover.grass.children[0]?.material].filter(Boolean)
  const village={...env,cover:{orders:[],grass:{visible:false}}}
  const frustum=new T.Frustum(),bounds=new T.Sphere(),matrix=new T.Matrix4(),slope=new T.Matrix4()
  const angle=new T.Matrix4().makeRotationY(-.371)
  const textures=new Map(),autoReset=renderer.info.autoReset,autoClear=renderer.autoClear
  let active,previous=0,resolve,people,feet,gun
  try{
    await artwork(env,[env.terrain.material,env.sky.material,...vegetation],textures,check)
    check()
    renderer.autoClear=renderer.info.autoReset=false
    return {prepare,draw,dispose}
  }catch(error){
    dispose()
    throw error
  }

  function prepare(id,width,height){
    check()
    const index=stages.indexOf(id)
    if(index<0)throw Error('Unknown diagnostic stage')
    active=Object.fromEntries(stages.map((name,i)=>[name,i<=index]))
    previous=0
    if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
    for(const c of [camera,handcam]){c.aspect=width/height;c.updateProjectionMatrix()}
    if(!active.buildings)for(const mesh of env.scenery)mesh.visible=false
    if(env.wires)env.wires.visible=active.buildings
    cover.pines.visible=cover.scrub.visible=cover.grass.visible=active.foliage
    for(const mat of [env.terrain.material,env.material,...vegetation])define(mat,'NO_SUN',!active.lighting)
    for(const mat of [env.terrain.material,env.material,env.mobile,env.gun])define(mat,'NATIVE_FAST',!active.high)
    env.uniforms.detailLevel.value=active.high?2:1
    // Allocate the post pass and decode the rig only once the earlier
    // stages have passed the controller's safety checks.
    if(active.resolve)resolve??=createResolve()
    if(active.full&&!people){
      gun=weapon(env.gun,0,weaponFor(p).id)
      hands.add(gun)
      for(const mesh of gun.children)if(mesh.material?.transparent)mesh.layers.set(1)
      people=soldierModels(sim,env.mobile)
      for(const model of people)scene.add(model.root)
      const plane=new T.PlaneGeometry(1.65,4.36).rotateX(-Math.PI/2).translate(0,0,1.18)
      feet=new T.InstancedMesh(plane,footShadows(env.uniforms),people.length)
      feet.frustumCulled=false
      scene.add(feet)
    }
    if(people){
      feet.visible=active.full
      for(const model of people)model.root.visible=false
    }
  }

  function actors(time,dt){
    let count=0
    for(const u of sim.units){
      const {x,z}=u,y=height(x,z),model=people[u.id],d=dist2(p,u)
      bounds.center.set(x,y+.83+u.lift,z);bounds.radius=1.77
      model.root.visible=u!==p&&d<112**2&&frustum.intersectsSphere(bounds)
      if(model.root.visible)pose(model,u,dt,time,d<12**2?0:d<29**2?1:2)
      bounds.center.set(x,y+.065,z);bounds.radius=3.47
      if(!frustum.intersectsSphere(bounds))continue
      matrix.makeRotationZ(Math.atan2(height(x+.5,z)-height(x-.5,z),1))
      matrix.multiply(slope.makeRotationX(Math.atan2(height(x,z-.5)-height(x,z+.5),1)))
      matrix.multiply(angle).setPosition(bounds.center)
      feet.setMatrixAt(count++,matrix)
    }
    feet.count=count
    feet.instanceMatrix.needsUpdate=true
    positionWeapon(gun,0,0,.4,time*5,p,time,0,0)
  }

  function draw(time){
    check()
    if(!active)throw Error('Prepare a diagnostic stage first')
    const dt=Math.min(.2,Math.max(0,time-previous))
    previous=time
    // Replay the same valley sweep at every resolution and feature level.
    p.x=origin+.7*Math.sin(time*1.6)
    camera.position.set(p.x,height(p.x,p.z)+eye(p),p.z)
    camera.rotation.set(pitch+.035*Math.sin(time*2),-yaw-.32*Math.sin(time*1.5),0,'YXZ')
    camera.updateMatrixWorld()
    renderer.info.reset()
    if(active.lighting)bakeSun(renderer,scene,env,active.high?'high':'native')
    prepareLight(env,camera,p,time,dt)
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    if(active.buildings)cullEnvironment(active.foliage?env:village,camera,frustum,active.high?46:32,renderer.domElement.height,true)
    if(active.full)actors(time,dt)
    if(active.resolve)resolve.start(renderer,renderer.domElement.width,renderer.domElement.height)
    renderer.clear()
    if(!active.full)renderer.render(scene,camera)
    else{
      // Match the game's split-depth weapon, world and sight passes.
      const gl=renderer.getContext()
      try{
        gl.depthRange(0,.125)
        renderer.render(hands,handcam)
        gl.depthRange(.125,1)
        renderer.render(scene,camera)
        gl.depthRange(0,.125)
        handcam.layers.set(1)
        renderer.render(hands,handcam)
      }finally{
        handcam.layers.set(0)
        gl.depthRange(0,1)
      }
    }
    if(active.resolve)resolve.draw(renderer)
  }

  function dispose(){
    if(disposed)return
    disposed=true
    renderer.info.autoReset=autoReset
    renderer.autoClear=autoClear
    renderer.setRenderTarget(null)
    resolve?.dispose()
    env.atlas?.dispose()
    env.shadows.dispose()
    for(const tex of textures.values())tex?.dispose()
    textures.clear()
    feet?.dispose()
    disposeTree(scene);disposeTree(hands)
    renderer.renderLists.dispose()
  }
}
