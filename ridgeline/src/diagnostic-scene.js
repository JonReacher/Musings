import * as T from 'three'
import {Mission,eye} from './sim.js'
import {height} from './world.js'
import {placeCamera} from './benchmark.js'
import {environment} from './landscape.js'
import {cullEnvironment,fullTerrain} from './visibility.js'
import {syncScenery} from './scenery-gl.js'
import {bakeSun,prepareLight} from './sun.js'
import {createResolve} from './resolve.js'
import {configureMaterials,define} from './quality.js'
import {weapon,positionWeapon} from './models.js'
import {soldierModels,resetActor} from './infantry.js'
import {createContacts} from './actor-shadows.js'
import {createShade,createShadows,poseActors,drawActorShadows} from './field-actors.js'
import {weaponFor} from './kits.js'
import {disposeTree} from './mesh.js'

const stages=['terrain','buildings','foliage','lighting','resolve','full','high','enhanced']

// Wait for actual artwork before timing anything. The game's texture cache
// is shared. Give this renderer private handles over the same decoded pixels
// so disposing a run neither invalidates game textures nor retains GL listeners.
async function artwork(uniforms,sheets,textures,check){
  const deadline=performance.now()+10000
  const files=new Set(uniforms.map(u=>u.value).filter(t=>t?.isTexture))
  while(sheets.some(t=>!t.userData.ready)||[...files].some(t=>!t.image?.width)){
    if(sheets.some(t=>t.userData.failed)||performance.now()>deadline)throw Error('Diagnostic artwork unavailable')
    await new Promise(done=>setTimeout(done,20))
    check()
  }
  for(const t of files)textures.set(t,new t.constructor().copy({...t,source:new T.Source(t.image)}))
  for(const u of uniforms)if(textures.has(u.value))u.value=textures.get(u.value)
}

// The caller owns the renderer and its context. No View, input, UI, adaptive
// scaling, simulation ticks or renderer failover participate in this workload.
export async function createDiagnosticScene(renderer,map,signal,assetQuality){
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
  const env=environment(scene,sim,assetQuality,true),{cover}=env
  const vegetation=[cover.pines.material,cover.scrub.material,cover.grass.children[0]?.material].filter(Boolean)
  const village={...env,cover:{orders:[],grass:{visible:false}}}
  const frustum=new T.Frustum(),matrix=new T.Matrix4()
  const actors={sim,env,renderer,camera,matrix,ranges:{}}
  const textures=new Map(),autoReset=renderer.info.autoReset,autoClear=renderer.autoClear
  let active,previous=0,resolve,gun
  try{
    const materials=[env.terrain.material,env.sky.material,...vegetation]
    const uniforms=materials.flatMap(m=>Object.values(m.uniforms)).filter(u=>u.value!==env.shadows)
    await artwork(uniforms,[env.surface,env.relief],textures,check)
    check()
    renderer.autoClear=renderer.info.autoReset=false
    return {prepare,draw,dispose}
  }catch(error){
    dispose()
    throw error
  }

  async function prepare(id,width,height){
    check()
    const index=stages.indexOf(id)
    if(index<0)throw Error('Unknown diagnostic stage')
    active=Object.fromEntries(stages.map((name,i)=>[name,i<=index]))
    previous=0
    if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
    for(const c of [camera,handcam]){c.aspect=width/height;c.updateProjectionMatrix()}
    if(!active.buildings){
      for(const mesh of env.scenery)mesh.visible=false
      syncScenery(env.pages)
    }
    if(env.wires)env.wires.visible=active.buildings
    cover.pines.visible=cover.scrub.visible=cover.grass.visible=active.foliage
    for(const mat of [env.terrain.material,env.material,...vegetation])define(mat,'NO_SUN',!active.lighting)
    actors.quality=active.enhanced?'enhanced':active.high?'high':'native'
    configureMaterials(env,actors.quality)
    env.uniforms.detailLevel.value=active.high?2:1
    // Allocate the post pass and decode the rig only once the earlier
    // stages have passed the controller's safety checks.
    if(resolve&&resolve.enhanced!==active.enhanced){resolve.dispose();resolve=null}
    if(active.resolve)resolve??=createResolve(active.enhanced)
    if(active.full&&!actors.people){
      gun=weapon(env.gun,0,weaponFor(p).id)
      hands.add(gun)
      gun.traverse(mesh=>{if(mesh.material?.transparent)mesh.layers.set(1)})
      actors.people=soldierModels(sim,env.mobile,false)
      for(const model of actors.people)scene.add(model.root)
      actors.shade=createShade()
      actors.contacts=createContacts(actors.people.length,actors.shade)
      actors.shadows=createShadows(actors)
      scene.add(actors.shadows,actors.contacts)
      const atlas=env.uniforms.fieldAtlas
      await artwork([atlas],[atlas.value],textures,check)
    }
    if(actors.people){
      actors.shadows.visible=actors.contacts.visible=active.full
      for(const u of sim.units){
        const model=actors.people[u.id]
        model.root.visible=false
        resetActor(model,u.id)
      }
    }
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
    if(active.lighting)bakeSun(renderer,scene,env,actors.quality)
    prepareLight(env,camera,p,time,dt)
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    if(active.buildings)cullEnvironment(active.foliage?env:village,camera,frustum,active.high?46:32,renderer.domElement.height,true)
    else fullTerrain(env.terrain)
    if(active.full){
      actors.clock=time
      poseActors(actors,p,frustum,dt)
      drawActorShadows(actors)
      positionWeapon(gun,0,0,.4,time*5,p,time,0,0)
    }else{
      env.uniforms.castDepth.value=env.uniforms.sunDepth.value
      env.uniforms.castTexel.value.set(0,0,0)
    }
    if(active.resolve)resolve.start(renderer,renderer.domElement.width,renderer.domElement.height,camera,active.full?handcam:null,env)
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
    env.casters?.dispose()
    actors.shadows?.dispose()
    actors.contacts?.dispose()
    actors.shade?.dispose()
    disposeTree(scene);disposeTree(hands)
    renderer.renderLists.dispose()
  }
}
