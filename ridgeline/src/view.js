import {poseJeeps,drawJeeps,driverCamera} from './jeep-model.js'
import {sightAngles,recoilStrength} from './handling.js'
import {strength} from './suppression.js'
import {chooseRenderer,softwareCanvas} from './software.js'
import {graphicsRecovery} from './recovery.js'
import {FrameBudget,pixels,PRESETS,renderScale,effectiveQuality} from './performance.js'
import {configureMaterials} from './quality.js'
import {assetQuality} from './asset-quality.js'
import * as T from 'three'
import {cullEnvironment} from './visibility.js'
import {environment} from './landscape.js'
import {bakeSun,prepareLight} from './sun.js'
import {createContacts} from './actor-shadows.js'
import {createShade,createShadows,poseActors,drawActorShadows} from './field-actors.js'
import {createResolve} from './resolve.js'
import {infernoFog,missionAir} from './fog.js'
import {weapon,positionWeapon} from './models.js'
import {resetActor,useLaptopModels,soldierModels} from './infantry.js'
import {disposeTree} from './mesh.js'
import {lerp,PI} from './world.js'
import {eye} from './sim.js'
import {weaponFor} from './kits.js'
import {braced} from './arsenal.js'
import {aimCamera,sightFov,glassBounds} from './optic.js'
import {unbatchScenery} from './scenery-gl.js'
import {bodycamLens} from './bodycam.js'
import {Inferno} from './inferno.js'
import {updateVehicles} from './inferno/models.js'
import {FieldEffects} from './field-effects.js'
import {CombatFeedback} from './combat-feedback.js'
import {NORMAL,NIGHT,THERMAL,nightGain} from './vision.js'

const screenVec=new T.Vector3()
// Frame sizes refer to a 16:9 canvas. The HUD is always a separate full-DPI canvas.
export {pixels,PRESETS}
export class View {
  // Keep the mechanical cycle independent of the kick seen by the player.
  // Existing resets on weapon swaps and soldier changes clear both.
  get kick(){return this.actionKick*this.kickScale}
  set kick(value){this.actionKick=value;this.kickScale=1}
  constructor(canvas,backend,adaptive=true){
    this.backend=backend
    this.forced=backend==='gpu'&&!adaptive
    this.renderer=chooseRenderer(canvas,backend,adaptive)
    this.canvas=this.renderer.domElement
    if(!this.renderer.software){
      this.onLost=event=>{
        if(event.target!==this.canvas||!this.canvas.isConnected||this.disposed)return
        // A quick restoration cannot make the old shadow atlas valid.
        this.lost=true
        if(this.sim)graphicsRecovery.fail('WebGL context lost')
      }
      this.canvas.addEventListener('webglcontextlost',this.onLost)
      this.renderer.debug.onShaderError=gl=>{
        // Abort this pass before Three tries to draw with an unlinked
        // program. Do not copy shader source or driver logs into storage.
        graphicsRecovery.fail(gl.isContextLost()?'WebGL context lost':'WebGL shader compilation or link failed')
        throw new Error(graphicsRecovery.reason)
      }
    }
    this.renderer.autoClear=false
    this.renderer.info.autoReset=false
    this.scene=new T.Scene();this.hands=new T.Scene()
    this.camera=new T.PerspectiveCamera(67,1,.055,420)
    this.handcam=new T.PerspectiveCamera(53,1,.025,3)
    this.budget=new FrameBudget(this.renderer.namedGPU);this.drawMs=0
    this.ranges={near:0,mid:0}
    this.frame=0;this.fps=0;this._frames=0;this.fpstime=0
    this.quality='medium';this.scale=0
    this.sparks=[];this.kick=0;this.aim=0;this.step=0;this.walk=0;this.crouch=0;this.clock=0
    this.shade=createShade()
    this.feedback=new CombatFeedback()
  }
  load(sim,side,settings){
    // Cache exactly one scene for restarts and editor playtests. The editor
    // mutates maps in place. Compare the full geometry inputs, not map names
    // or object identity. A side change also changes the first-person sleeve.
    const {seed,items,roads,terrainPaint,landform}=sim.map
    this.variableAir=sim.fogOverride==null&&!!sim.operation?.stages.some(stage=>stage.visibility>=0)
    // The software renderer appends each new mesh to its geometry cache.
    // Rebuild the scene when the lobby has supplied a different weapon set.
    const key=JSON.stringify([assetQuality(settings.assetQuality),side,sim.night,this.variableAir,sim.map.version,sim.map.environment,sim.map.theater,sim.map.collectIntel,seed,items,roads,landform,terrainPaint,sim.units.map(u=>
      [u.side,u.primary?.key,u.sidearm?.key])])
    const reuse=!!this.env&&this.sceneKey===key
    if(!reuse)this.clear()
    // The first shot or line of sight can occur in the middle of a turn.
    // Build its detailed geometry at deployment, as in Siesta. The scene
    // key covers the inputs to populate(), including earthworks and roads.
    if(reuse)sim.world.surfaces=this.sim?.world.surfaces
    sim.world.prepareSurfaces()
    this.sim=sim;this.side=side;this.settings=settings
    this.frames=[];this.previousJeeps=[]
    this.vision=NORMAL
    this.feedback.reset()
    this.recoil=0;this.power=weaponFor(sim.players[side]).power;this.drawn=sim.players[side].drawn
    this.scoped=false;this.observer=-1;this.opticKey=null
    this.masked=false
    this.kick=0;this.step=0;this.aim=0;this.walk=0;this.crouch=0;this.clock=0
    if(reuse){
      // A battlefield can share all its geometry with a classic mission.
      const glow=infernoFog(sim.map)
      if(this.env.infernoGlow!==glow)this.visibility=undefined
      this.env.infernoGlow=glow
      this.effects.reset()
      this.inferno.reset()
      this.resetActors()
      this.env.uniforms.handShade.value=1
      Object.assign(this.gun.userData,{sprint:0,previous:0,followX:0,followY:0})
      this.gun.userData.cases.reset()
      this.gun.visible=true
      positionWeapon(this.gun,0,0,0,0,sim.players[side],0,0,0)
      this.budget.resetClock()
    }else{
      this.buildScene(sim,side)
      this.visibility=sim.map.version>=3?sim.map.environment.visibility:0
      this.airOverride=null
      this.sceneKey=key
      this.budget.reset()
    }
    this.updateWeather()
    this.remember()
    this.beacon.visible=false
    this.drawMs=0;this.fpstime=0;this._frames=0;this.fps=0
    if(!this.renderer.software){
      this.checkedPrograms=-1
      graphicsRecovery.begin()
      if(this.lost||graphicsRecovery.reason)return this.recoverWebGL()
    }
    this.resize(!reuse)
  }
  // The host can change visibility at a stage boundary, on a restart
  // or when rejoining. Neither the opaque scene nor the map is modified.
  updateWeather(){
    const {operation,map,night,fogOverride}=this.sim
    const options=map.version>=3?map.environment:null
    const override=fogOverride??(this.variableAir?operation?.visibility:null)
    const visibility=override??options?.visibility??0
    if(visibility===this.visibility&&override===this.airOverride)return
    this.visibility=visibility
    this.airOverride=override
    // A cached deployment can acquire or lose its depth pass without
    // rebuilding scenery. Operations with changing weather already have one.
    if(this.resolve&&!this.variableAir){
      this.resolve.dispose()
      this.resolve=null
    }
    this.env.air=missionAir(map,night,override)
  }
  resetActors(){
    for(const u of this.sim.units){
      const actor=this.people[u.id]
      actor.sim=this.sim
      resetActor(actor,u.id)
    }
  }
  buildScene(sim,side){
    const env=this.env=environment(this.scene,sim,assetQuality(this.settings.assetQuality),!this.renderer.software)
    this.people=soldierModels(sim,env.mobile,!!this.renderer.software)
    this.gun=weapon(env.gun,side,weaponFor(sim.players[side]));this.hands.add(this.gun)
    // Glass, the sight dot and flash blend over the finished world. Put
    // them on their own hand-camera layer, with no duplicate geometry.
    this.gun.traverse(mesh=>{if(mesh.material?.transparent)mesh.layers.set(1)})
    this.shadows=createShadows(this)
    this.matrix=new T.Matrix4()
    for(const p of this.people)this.scene.add(p.root)
    this.contacts=createContacts(this.people.length,this.shade,Math.max(2,sim.world.jeepStarts.length))
    this.scene.add(this.shadows,this.contacts)
    this.beacon=new T.Group()
    const ring=new T.Mesh(new T.RingGeometry(4.68,4.78,54),new T.MeshBasicMaterial({color:0x7ef7cd,side:T.DoubleSide,transparent:true,opacity:.68}))
    ring.rotation.x=-PI/2
    for(const a of [ring.geometry.attributes.position])for(let i=0;i<a.count;i++)a.setZ(i,sim.world.height(sim.extract.x+a.getX(i),sim.extract.z-a.getY(i))+.067)
    this.beacon.position.set(sim.extract.x,0,sim.extract.z)
    this.beacon.add(ring)
    this.scene.add(this.beacon)
    this.effects=new FieldEffects(env.mobile)
    this.inferno=new Inferno(this)
    this.scene.add(this.effects.solids,this.effects.cloud)
  }
  releaseRenderer(){
    if(this.renderer.software)return
    graphicsRecovery.end()
    this.canvas.removeEventListener('webglcontextlost',this.onLost)
    this.renderer.debug.onShaderError=null
    // Cleanup on a failing driver is best effort. Detach listeners first
    // so the intentional loss cannot poison the next launch.
    try{this.renderer.dispose()}catch{}
    try{if(!this.lost&&!this.renderer.getContext().isContextLost())this.renderer.forceContextLoss()}catch{}
  }
  dispose(){
    if(this.disposed)return
    this.disposed=true
    this.clear()
    this.releaseRenderer()
    this.shade.dispose()
  }
  recoverWebGL(){
    try{this.lost||=this.renderer.getContext().isContextLost()}catch{}
    graphicsRecovery.fail(this.lost?'WebGL context lost':'WebGL rendering failed')
    this.useSoftware(graphicsRecovery.reason)
  }
  useSoftware(reason){
    // Keep the mission, animation, timers, camera and inputs.
    const next=softwareCanvas(this.canvas,reason)
    next.previousDriver=this.renderer.driver
    const old=this.shadows
    this.scene.remove(old)
    try{
      old.geometry.dispose();old.material.dispose();old.dispose()
      this.resolve?.dispose();this.env.atlas?.dispose();this.env.casters?.dispose()
    }catch{}
    this.resolve=null;this.env.atlas=null;this.env.shadowBytes=0
    this.env.casters=null;this.env.uniforms.castDepth.value=null
    this.env.uniforms.sunDepth.value=null
    this.releaseRenderer()
    this.lost=false
    this.renderer=next;this.canvas=next.domElement
    unbatchScenery(this.scene,this.env)
    useLaptopModels(this.people)
    this.shadows=createShadows(this);this.scene.add(this.shadows)
    // A failed world pass may already have posed the actors for this frame.
    this.shadows.count=old.count
    this.shadows.instanceMatrix.copyArray(old.instanceMatrix.array)
    this.budget.reset();this.drawMs=0
    // Avoid a second full-resolution spike while the new renderer fills
    // its texture and mesh caches. Fast frames restore the normal ceiling.
    if(this.settings.adaptive)this.budget.factor=.85
    this.resize(true)
  }
  clear(){
    if(!this.env)return
    if(!this.renderer.software)graphicsRecovery.end()
    this.inferno?.dispose();this.inferno=null
    disposeTree(this.scene);disposeTree(this.hands)
    this.env.atlas?.dispose()
    this.env.night?.texture.dispose()
    this.env.fire?.dispose()
    this.env.casters?.dispose()
    this.resolve?.dispose();this.resolve=null
    this.env.shadows.dispose();this.env.detail.dispose();this.env.cover.grassTex.dispose();this.env.cover.scrubTex.dispose()
    this.shadows.dispose();this.contacts.dispose();this.contacts=null
    this.env=null;this.sceneKey=null;this.sim=null;this.people=null;this.gun=null;this.shadows=null
    this.beacon=null;this.effects=null
    this.renderer.renderLists.dispose()
  }
  resize(force=false){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
    const k=effectiveQuality(this.settings?.quality,this.renderer.software)
    if(k!==this.quality)this.budget.reset()
    this.budget.configure(this.settings,this.renderer.software,!!this.renderer.fast)
    const budget=(this.renderer.software?pixels.software:pixels.webgl)[k]
    const scale=renderScale(w,h,devicePixelRatio,budget,this.budget.factor)
    if(!force&&w===this.w&&h===this.h&&Math.abs(scale-this.scale)<.008&&k===this.quality)return
    // Keep the separate scenery worker in the village's low-power mode.
    // Losing the second thread can cost more time than the smaller image saves.
    this.parallelScenery=k==='native'||k==='low'&&!!this.env?.uniforms.villageTex
    if(!this.parallelScenery&&this.renderer.background){
      this.renderer.background.close()
      this.renderer.background=undefined
    }
    this.quality=k;this.scale=scale;this.w=w;this.h=h
    if(!this.renderer.software&&this.env)configureMaterials(this.env,k,this.vision===THERMAL)
    try{
      const enhanced=k==='enhanced'
      if(this.resolve&&(k==='low'||this.resolve.enhanced!==enhanced)){
        this.resolve.dispose();this.resolve=null
      }
      if(k!=='low'&&!this.renderer.software)this.resolve??=createResolve(enhanced,this.env?.night,this.env?.air,this.env?.fire,this.variableAir,false,this.env?.grade)
      this.renderer.setSize(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)),false)
    }catch(error){
      if(this.renderer.software)throw error
      return this.recoverWebGL()
    }
    for(const c of [this.camera,this.handcam]){c.aspect=w/h;c.updateProjectionMatrix()}
    if(this.env)this.env.cover.grass.visible=k!=='low'||!this.renderer.software
  }
  event(e){
    if(!this.sim)return
    this.feedback.event(e.type==='cookoff'?{...e,type:'blast',kind:'grenade'}:e,
      this.sim.players[this.side],this.side,this.sim.world,this.clock,strength(this.sim.humanSuppression))
    const local=e.id===this.sim.players[this.side].id
    if(e.type==='shot'&&local){
      const p=this.sim.players[this.side],gun=weaponFor(p)
      this.actionKick=gun.kick*braced(gun,p)
      this.kickScale=recoilStrength(this.sim,p)
      this.feedback.recoil(this.clock,this.kick*(p.crouch?.8:1))
      if(this.settings.motion)this.gun.userData.cases.fire(gun,p.id,this.clock)
    }
    this.inferno.event(e)
  }
  project(x,y,z){
    const v=screenVec.set(x,y,z).project(this.camera)
    if(v.z>=1||v.z<=-1)return null
    return {x:(v.x+1)*this.w*.5,y:(1-v.y)*this.h*.5}
  }
  // Interpolate positions on fast displays. Angles use the latest input and
  // the simulation retains the authoritative hit and collision positions.
  remember(){
    for(const {id,x,z,yaw} of this.sim.jeeps)this.previousJeeps[id]={x,z,yaw}
    for(const u of this.sim.units){
      const mesh=this.people[u.id]
      if(u.waiting){mesh.root.visible=false;mesh.shadowSlot=-1;mesh.waiting=true}
      mesh.prevX=u.x;mesh.prevZ=u.z
    }
  }
  render(elapsed,input,swayX=0,swayY=0,alpha=1,parallel=false,showGlass=false){
    const dt=Math.min(.2,elapsed)
    if(!this.sim||this.disposed||document.hidden||!this.canvas.isConnected)return
    this.frame++
    const sim=this.sim,p=sim.players[this.side],cam=this.camera
    if(sim.operation)this.updateWeather()
    // Sample at event time first so even a slow frame sees the initial flash.
    this.feedbackTime=this.clock
    this.clock+=dt
    this.fpstime+=elapsed;this._frames++
    if(this.fpstime>.62){
      const rate=this._frames/this.fpstime
      this.fps=rate<10?Math.round(10*rate)/10:Math.round(rate)
      this._frames=0;this.fpstime=0
    }
    const hasWasm=this.renderer.software?!!this.renderer.fast:typeof WebAssembly!=='undefined'
    if(!this.renderer.software&&(this.lost||graphicsRecovery.reason))this.recoverWebGL()
    else if(this.budget.sample(elapsed,this.drawMs,this.settings,this.renderer.software,hasWasm,this.renderer.reusedScene)){
      if(this.forced)graphicsRecovery.fail('Sustained WebGL stalls')
      this.useSoftware('Sustained WebGL stalls')
    }
    const started=performance.now()
    this.resize()
    const alive=p.hp>0,motion=this.settings.motion?1:0
    // Apply to the world only in both renderers. Keep HUD text and
    // sight markings readable even when suppressed inside a scope.
    this.feedback.suppression=Math.min(this.feedback.suppression,alive?strength(sim.humanSuppression):0)
    const blur=alive?Math.round((p.suppression||0)*(this.settings.combatEffects??1)*50)/50:0
    if(blur||this.canvas.style.filter){
      this.canvas.style.filter=blur?'blur('+(blur*2.65).toFixed(2)+'px) saturate('+(1-.52*blur).toFixed(2)+')':''
    }
    const zoom=alive?p.zoom:0
    const treating=sim.friendlies.some(u=>u.reviver===p.id)
    const spec=weaponFor(p),tool=input.tool&&!!p.kit
    const jeep=sim.jeeps[p.transport]
    poseJeeps(this,alpha)
    const ready=alive&&!jeep&&!zoom&&!treating&&!p.melee&&!p.vault&&p.reload<=0
    if(this.env.night)this.env.night.torch=!!(ready&&!tool&&!p.sprinting&&spec.light)
    // A swap event may reach Bravo one frame before its snapshot. Lower
    // the sight when the authoritative weapon changes on this screen.
    if(this.drawn!==p.drawn){this.aim=this.kick=0;this.drawn=p.drawn}
    const raise=input.aim&&ready
    this.aim=lerp(this.aim,raise?1:0,1-Math.exp(-dt*(raise&&!tool?18*spec.handling:18)))
    this.walk=lerp(this.walk,Math.min(1,p.moving*.28),1-Math.exp(-dt*11))
    this.crouch=lerp(this.crouch,alive?(p.crouch?1:0):1.94,1-Math.exp(-dt*14))
    this.step+=dt*p.moving*2.48
    const bob=this.walk*(1-this.aim*.82)*motion/(zoom||1)
    const previous=this.people[p.id]
    const interp=zoom||input.fire||input.aim||p.flash>0||(previous.prevX-p.x)**2+(previous.prevZ-p.z)**2>.25?1:alpha
    const px=lerp(previous.prevX,p.x,interp),pz=lerp(previous.prevZ,p.z,interp)
    // Ease an unscoped stance change in both directions. Vault lift is
    // already a time-dependent curve. Leave the firing origin exact during
    // a shot, ADS, binocular use or a change of controlled soldier.
    const lift=alive?p.lift||0:0,base=eye(p)-lift
    if(this.observer!==p.id||!motion||zoom||input.aim||input.fire||p.flash>0){
      this.eyeHeight=base;this.eyeSpeed=0;this.observer=p.id
    }else{
      // Analytic critically damped spring, stable even on a long frame.
      const speed=alive?20:10,t=Math.exp(-speed*dt)
      const offset=this.eyeHeight-base,rate=this.eyeSpeed+speed*offset
      this.eyeHeight=base+(offset+rate*dt)*t
      this.eyeSpeed=(this.eyeSpeed-rate*speed*dt)*t
      if(Math.abs(this.eyeHeight-base)<.0006){this.eyeHeight=base;this.eyeSpeed=0}
    }
    // Interpolating the ground alone at the lip of a canal adds the
    // entire bank height to the interpolated player for a frame.
    const floor=this.sim.world.village?this.sim.world.height(p.x,p.z):this.sim.world.height(px,pz)
    cam.position.set(px+(p.leanX||0),floor+this.eyeHeight+lift,pz+(p.leanZ||0))
    const {yaw,pitch}=sightAngles(p,input)
    cam.rotation.z=Math.sin(this.step)*.006*bob-.3*Math.max(0,this.crouch-1)-.078*(p.lean||0)*motion
    if(jeep)driverCamera(this,jeep,input)
    const low=!!(spec.sight.low&&input.lowPower)
    let fov=sightFov(this,spec,p,dt,low,ready,tool,motion)
    if(zoom)fov=360/PI*Math.atan(Math.tan((this.settings.fov||67)*PI/360)/zoom)
    const locked=zoom||input.fire||input.aim||p.flash>0
    fov*=1+this.feedback.camera(cam,this.settings,this.feedbackTime,locked)
    if(Math.abs(cam.fov-fov)>.026){cam.fov=fov;cam.updateProjectionMatrix()}
    if(jeep){
      this.aimX=this.aimY=0
      cam.updateMatrixWorld()
    }else if(input.bodycamRoll!=null){
      aimCamera(this,yaw,pitch,bodycamLens(this,p,input),cam.rotation.z+input.bodycamRoll,this.scoped?3:14)
    }else aimCamera(this,yaw,pitch,input,cam.rotation.z)
    if(!this.renderer.software){
      try{bakeSun(this.renderer,this.scene,this.env,this.quality)}
      catch{this.recoverWebGL()}
    }
    const grassRange=this.renderer.software?28:this.quality==='high'||this.quality==='enhanced'?46:this.quality==='low'?19:32
    this.inferno.update()
    prepareLight(this.env,cam,p,this.clock,dt)
    const m=this.matrix
    actorFrustum.setFromProjectionMatrix(m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    cullEnvironment(this.env,cam,actorFrustum,grassRange,this.canvas.height,!this.renderer.software)
    poseActors(this,p,actorFrustum,dt,alpha,zoom||this.scoped)
    this.beacon.visible=sim.saved
    this.effects.update(sim,this.feedbackTime,cam,this.settings.combatEffects??1,this.canvas.height)
    updateVehicles(sim,this.effects,this.clock)
    drawJeeps(this)
    positionWeapon(this.gun,this.aim,this.actionKick,this.walk*motion,this.step,p,this.clock,swayX*motion,swayY*motion,tool,motion,low,this.settings.combatEffects,input,this.kickScale)
    this.gun.visible=alive&&!jeep&&!zoom&&!treating&&!this.scoped
    const rig=this.gun.userData
    rig.cases.update(cam,rig,spec,p.id,this.clock,motion&&this.gun.visible&&!p.melee&&!tool)
    this.recoil=this.kick*motion
    this.actionKick*=Math.exp(-dt*19)
    if(!this.renderer.software){
      try{
        this.drawWebGL(alive,showGlass&&alive?glassBounds(this,zoom):null)
        graphicsRecovery.presented()
      }catch{
        this.recoverWebGL()
        cullEnvironment(this.env,cam,actorFrustum,28,this.canvas.height)
      }
    }
    if(this.renderer.software){
      this.renderer.clear(this.vision)
      const job=this.renderer.renderScene(this,parallel&&this.parallelScenery&&navigator.hardwareConcurrency>=4)
      if(job)return job.then(()=>{if(this.sim===sim)this.drawMs=performance.now()-started})
    }
    this.drawMs=performance.now()-started
  }
  // Pause and the tactical map remove the HUD over the last world frame.
  // Complete its edges once, without advancing the camera or simulation.
  revealWorld(){
    if(!this.masked||!this.sim||this.renderer.software||this.lost)return
    try{this.drawWebGL(true)}catch{this.recoverWebGL()}
  }
  drawWebGL(alive,clip=null){
    const cam=this.camera,uniforms=this.env.uniforms,thermal=this.vision===THERMAL
    if(uniforms.thermal.value!==thermal){
      uniforms.thermal.value=thermal
      configureMaterials(this.env,this.quality,thermal)
    }
    // Reuse one depth attachment from the first flash. Low skips the
    // pass when idle without reallocating the target for every round.
    const {night,air,fire,combatLights,grade}=this.env
    // In thermal mode alpha describes surface heat, not emissive coverage.
    this.effects.traces.material.blending=night&&!thermal?T.CustomBlending:T.NormalBlending
    const flash=!thermal&&combatLights?.active
    const resolve=this.quality!=='low'||this.vision||night||air||fire||flash||grade
    if(flash&&this.resolve&&!this.resolve.target.depthTexture){
      this.resolve.dispose();this.resolve=null
    }
    if(resolve)this.resolve??=createResolve(this.quality==='enhanced',night,air,fire,this.variableAir,flash,grade)
    const pass=resolve?this.resolve:null
    this.renderer.info.reset()
    drawActorShadows(this)
    this.shadowTriangles=this.renderer.info.render.triangles
    pass?.start(this.renderer,this.canvas.width,this.canvas.height,cam,alive?this.handcam:null,this.env)
    this.renderer.clear()
    // The same padded scissor applies to the world target and the final
    // resolve. All shadow passes and unmasked captures retain full coverage.
    this.masked=!!clip
    if(clip){
      this.renderer.setScissor(...clip)
      this.renderer.setScissorTest(true)
    }
    try{
      this.drawWorld(alive,pass)
    }finally{
      if(clip){
        this.renderer.setScissorTest(false)
        this.renderer.setScissor(0,0,this.canvas.width,this.canvas.height)
      }
    }
    // ANGLE can fail when it first compiles a vertex-input variant at
    // draw time, even after a successful link. Only check new programs.
    const count=this.renderer.info.programs.length
    if(this.checkedPrograms!==count){
      this.checkedPrograms=count
      const gl=this.renderer.getContext(),error=gl.getError()
      if(error!==gl.NO_ERROR){
        graphicsRecovery.fail(error===gl.CONTEXT_LOST_WEBGL?'WebGL context lost':
          'WebGL drawing error (0x'+error.toString(16)+')')
        throw Error(graphicsRecovery.reason)
      }
    }
  }
  drawWorld(alive,pass){
    const cam=this.camera
    if(alive){
      // Split depth ranges so the opaque rifle rejects hidden world
      // fragments even when facing a wall. Keep the original FOV of each
      // camera and leave the sight aperture open to the world pass.
      const gl=this.renderer.getContext()
      try{
        gl.depthRange(0,.125)
        this.renderer.render(this.hands,this.handcam)
        gl.depthRange(.125,1)
        this.renderer.render(this.scene,cam)
        gl.depthRange(0,.125)
        this.handcam.layers.set(1)
        this.renderer.render(this.hands,this.handcam)
      }finally{
        this.handcam.layers.set(0)
        gl.depthRange(0,1)
      }
    }else this.renderer.render(this.scene,cam)
    pass?.draw(this.renderer,this.vision,this.clock,this.vision===NIGHT?nightGain(this.env.uniforms,this.env.night):1,this.sim.wind)
  }
}
const actorFrustum=new T.Frustum()
