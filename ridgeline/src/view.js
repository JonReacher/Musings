import {chooseRenderer,softwareCanvas} from './software.js'
import {graphicsRecovery} from './recovery.js'
import {FrameBudget,pixels,PRESETS,renderScale} from './performance.js'
import * as T from 'three'
import {cullEnvironment} from './visibility.js'
import {environment,preload} from './landscape.js'
import {bakeSun,prepareLight,footShadows} from './sun.js'
import {createResolve} from './resolve.js'
import {weapon,positionWeapon,soldierModels,pose} from './models.js'
import {resetActor} from './infantry.js'
import {makeTexture,disposeTree} from './mesh.js'
import {clamp,lerp,dist2,PI,TAU,height} from './world.js'
import {eye} from './sim.js'
import {weaponFor} from './kits.js'
import {FieldEffects} from './field-effects.js'

const screenVec=new T.Vector3()
// Frame sizes refer to a 16:9 canvas. The HUD is always a separate full-DPI canvas.
export {pixels,PRESETS}
export class View {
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
    this.frame=0;this.fps=0;this._frames=0;this.fpstime=0
    this.quality='medium';this.scale=0
    this.sparks=[];this.kick=0;this.aim=0;this.step=0;this.walk=0;this.crouch=0;this.clock=0
    this.shade=makeTexture(64,64,(ctx)=>{
      const g=ctx.createRadialGradient(32,32,3,32,32,32)
      g.addColorStop(0,'rgba(0,0,0,0.75)');g.addColorStop(1,'rgba(0,0,0,0)')
      ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
    })
    preload()
  }
  load(sim,side,settings){
    // Cache exactly one scene for restarts and editor playtests. The editor
    // mutates maps in place. Compare the full geometry inputs, not map names
    // or object identity. A side change also changes the first-person sleeve.
    const {seed,items,roads}=sim.map
    const key=JSON.stringify([side,seed,items,roads,sim.units.map(u=>u.side)])
    const reuse=!!this.env&&this.sceneKey===key
    if(!reuse)this.clear()
    this.sim=sim;this.side=side;this.settings=settings
    this.scoped=false;this.kick=0;this.step=0;this.aim=0;this.walk=0;this.crouch=0;this.clock=0
    if(reuse){
      this.effects.reset()
      for(const u of sim.units)resetActor(this.people[u.id],u.id)
      this.env.uniforms.handShade.value=1
      Object.assign(this.gun.userData,{sprint:0,previous:0,followX:0,followY:0})
      this.gun.visible=true
      positionWeapon(this.gun,0,0,0,0,sim.players[side],0,0,0)
      this.budget.resetClock()
    }else{
      this.buildScene(sim,side)
      this.sceneKey=key
      this.budget.reset()
    }
    this.remember()
    this.beacon.visible=false
    this.particles.length=0
    this.tracer.setDrawRange(0,0)
    this.drawMs=0;this.fpstime=0;this._frames=0;this.fps=0
    if(!this.renderer.software){
      this.checkedPrograms=-1
      graphicsRecovery.begin()
      if(this.lost||graphicsRecovery.reason)return this.recoverWebGL()
    }
    this.resize(!reuse)
  }
  buildScene(sim,side){
    const env=this.env=environment(this.scene,sim)
    this.people=soldierModels(sim,env.mobile)
    this.gun=weapon(env.gun,side,weaponFor(sim.players[side]).id);this.hands.add(this.gun)
    // Glass, the sight dot and flash blend over the finished world. Put
    // them on their own hand-camera layer, with no duplicate geometry.
    for(const mesh of this.gun.children)if(mesh.material?.transparent)mesh.layers.set(1)
    this.createShadows()
    this.matrix=new T.Matrix4()
    for(const p of this.people)this.scene.add(p.root)
    this.scene.add(this.shadows)
    this.beacon=new T.Group()
    const ring=new T.Mesh(new T.RingGeometry(4.68,4.78,54),new T.MeshBasicMaterial({color:0x7ef7cd,side:T.DoubleSide,transparent:true,opacity:.68}))
    ring.rotation.x=-PI/2
    for(const a of [ring.geometry.attributes.position])for(let i=0;i<a.count;i++)a.setZ(i,height(sim.extract.x+a.getX(i),sim.extract.z-a.getY(i))+.067)
    this.beacon.position.set(sim.extract.x,0,sim.extract.z)
    this.beacon.add(ring)
    this.scene.add(this.beacon)
    this.particles=[]
    this.tracer=new T.BufferGeometry()
    this.lineData=new Float32Array(6*32)
    this.tracer.setAttribute('position',new T.BufferAttribute(this.lineData,3).setUsage(T.DynamicDrawUsage))
    this.paths=new T.LineSegments(this.tracer,new T.LineBasicMaterial({color:0xffdd99,transparent:true,opacity:.59,depthWrite:false}))
    this.paths.frustumCulled=false
    this.scene.add(this.paths)
    this.effects=new FieldEffects(env.mobile)
    this.scene.add(this.effects.solids,this.effects.cloud)
  }
  createShadows(){
    const cpu=this.renderer.software
    const shadowMaterial=cpu?new T.MeshBasicMaterial({map:this.shade,transparent:true,depthWrite:false,opacity:.8}):footShadows(this.env.uniforms)
    const shape=new T.PlaneGeometry(1.65,cpu?1.91:4.36);shape.rotateX(-PI/2)
    if(!cpu)shape.translate(0,0,1.18)
    this.shadows=new T.InstancedMesh(shape,shadowMaterial,this.people.length)
    this.shadows.frustumCulled=false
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
    // Keep the mission, animation, timers, camera, inputs and scene meshes.
    // Only renderer resources and the shape of the foot shadows differ.
    const next=softwareCanvas(this.canvas,reason)
    next.previousDriver=this.renderer.driver
    const old=this.shadows
    this.scene.remove(old)
    try{
      old.geometry.dispose();old.material.dispose();old.dispose()
      this.resolve?.dispose();this.env.atlas?.dispose()
    }catch{}
    this.resolve=null;this.env.atlas=null;this.env.shadowBytes=0
    this.env.uniforms.sunDepth.value=null
    this.releaseRenderer()
    this.lost=false
    this.renderer=next;this.canvas=next.domElement
    this.createShadows();this.scene.add(this.shadows)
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
    disposeTree(this.scene);disposeTree(this.hands)
    this.env.atlas?.dispose()
    this.resolve?.dispose();this.resolve=null
    this.env.shadows.dispose();this.env.detail.dispose();this.env.cover.grassTex.dispose();this.env.cover.scrubTex.dispose()
    this.shadows.dispose()
    this.env=null;this.sceneKey=null;this.sim=null;this.people=null;this.gun=null;this.shadows=null
    this.beacon=null;this.tracer=null;this.paths=null;this.particles=null;this.effects=null
    this.renderer.renderLists.dispose()
  }
  resize(force=false){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
    const k=PRESETS[this.settings?.quality]?this.settings.quality:'medium'
    if(k!==this.quality)this.budget.reset()
    this.budget.configure(this.settings,this.renderer.software,!!this.renderer.fast)
    const budget=(this.renderer.software?pixels.software:pixels.webgl)[k]
    const scale=renderScale(w,h,devicePixelRatio,budget,this.budget.factor)
    if(!force&&w===this.w&&h===this.h&&Math.abs(scale-this.scale)<.008&&k===this.quality)return
    if(k!=='native'&&this.renderer.background){
      this.renderer.background.close()
      this.renderer.background=undefined
    }
    this.quality=k;this.scale=scale;this.w=w;this.h=h
    if(!this.renderer.software&&this.env){
      const env=this.env,fast=k==='native'
      // Index a separate shader program, keeping these branches out of
      // the hot path. A freshly loaded scene may reuse the same quality.
      for(const mat of [env.terrain.material,env.material,env.mobile,env.gun]){
        if(Boolean(mat.defines.NATIVE_FAST)===fast)continue
        if(fast)mat.defines.NATIVE_FAST=1
        else delete mat.defines.NATIVE_FAST
        mat.needsUpdate=true
      }
    }
    try{
      if(k==='low'&&this.resolve){this.resolve.dispose();this.resolve=null}
      if(k!=='low'&&!this.renderer.software)this.resolve??=createResolve()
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
    const local=e.id===this.sim.players[this.side].id
    if(e.type==='shot'&&local)this.kick=weaponFor(this.sim.players[this.side]).kick
    if(e.type==='blast')this.effects.blast(e,this.clock)
    if(e.type!=='impact')return
    const {start,end}=e
    if(local){
      if(!e.solid)return
      // A brief impact fleck at the actual point of contact.
      this.particles.push({a:[end.x-.045,end.y,end.z],b:[end.x+.045,end.y+.15,end.z],ttl:.093})
    }else this.particles.push({a:[start.x,start.y,start.z],b:[end.x,end.y,end.z],ttl:.093})
    if(this.particles.length>32)this.particles.shift()
  }
  project(x,y,z){
    const v=screenVec.set(x,y,z).project(this.camera)
    if(v.z>=1||v.z<=-1)return null
    return {x:(v.x+1)*this.w*.5,y:(1-v.y)*this.h*.5}
  }
  // Interpolate positions on fast displays. Angles use the latest input and
  // the simulation retains the authoritative hit and collision positions.
  remember(){
    for(const u of this.sim.units){
      const mesh=this.people[u.id]
      mesh.prevX=u.x;mesh.prevZ=u.z
    }
  }
  render(elapsed,input,swayX=0,swayY=0,alpha=1,parallel=false){
    const dt=Math.min(.2,elapsed)
    if(!this.sim||this.disposed||document.hidden||!this.canvas.isConnected)return
    this.frame++
    const sim=this.sim,p=sim.players[this.side],cam=this.camera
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
    const zoom=alive?p.zoom:0
    const treating=sim.friendlies.some(u=>u.reviver===p.id)
    this.aim=lerp(this.aim,input.aim&&alive&&!zoom&&!treating&&!p.melee&&!p.vault&&p.reload<=0?1:0,1-Math.exp(-dt*18))
    this.walk=lerp(this.walk,Math.min(1,p.moving*.28),1-Math.exp(-dt*11))
    this.crouch=lerp(this.crouch,alive?(p.crouch?1:0):1.94,1-Math.exp(-dt*14))
    this.step+=dt*p.moving*2.48
    const bob=this.walk*(1-this.aim*.82)*motion/(zoom||1)
    // Keep the reticle on the firing ray through recoil and stance changes.
    // Recoil and step motion still animate the weapon.
    const previous=this.people[p.id]
    const interp=zoom||input.fire||input.aim||p.flash>0||(previous.prevX-p.x)**2+(previous.prevZ-p.z)**2>.25?1:alpha
    const px=lerp(previous.prevX,p.x,interp),pz=lerp(previous.prevZ,p.z,interp)
    cam.position.set(px,height(px,pz)+eye(p),pz)
    cam.rotation.set(input.pitch,input.yaw*-1,Math.sin(this.step)*.006*bob-.3*Math.max(0,this.crouch-1),'YXZ')
    const spec=weaponFor(p),tool=input.tool&&!!p.kit
    this.scoped=spec.id==='sniper'&&this.aim>=.8&&!tool&&!zoom&&alive&&!treating&&!p.melee&&!p.vault&&!p.reload
    let fov=lerp(this.settings.fov||67,tool?44:spec.fov,this.aim)
    if(this.w<this.h)fov=Math.min(102,fov+19)
    if(zoom)fov=360/PI*Math.atan(Math.tan((this.settings.fov||67)*PI/360)/zoom)
    if(Math.abs(cam.fov-fov)>.026){cam.fov=fov;cam.updateProjectionMatrix()}
    cam.updateMatrixWorld()
    if(!this.renderer.software){
      try{bakeSun(this.renderer,this.scene,this.env,this.quality)}
      catch{this.recoverWebGL()}
    }
    const grassRange=this.renderer.software?28:this.quality==='high'?46:this.quality==='low'?19:32
    prepareLight(this.env,cam,p,this.clock,dt)
    const m=this.matrix
    actorFrustum.setFromProjectionMatrix(m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    cullEnvironment(this.env,cam,actorFrustum,grassRange,this.canvas.height,!this.renderer.software)
    // Keep the close uniform and aiming detail. When adaptive software
    // rendering is under pressure, cap model complexity by projected height.
    const scaleByHeight=this.renderer.software&&this.settings.adaptive&&this.budget.factor<.95
    const density=scaleByHeight?Math.min(1,this.canvas.height/540):1
    const lodScale=Math.min(density,this.quality==='low'?.78:1)*(zoom||(this.scoped?3.75:1+this.aim*.95))
    const near=((this.renderer.software?6.1:12)*lodScale)**2
    const mid=((this.renderer.software?15:29)*lodScale)**2
    let shadows=0
    const cpu=this.renderer.software
    const shadowBounds=cpu?shortShadow:longShadow
    for(const u of sim.units){
      const obj=this.people[u.id]
      const range2=dist2(p,u)
      const blend=(obj.prevX-u.x)**2+(obj.prevZ-u.z)**2<.25?alpha:1
      const x=lerp(obj.prevX,u.x,blend),z=lerp(obj.prevZ,u.z,blend)
      const y=height(x,z)
      bounds.center.set(x,y+.83+u.lift,z)
      obj.root.visible=u!==p&&range2<=(zoom||this.scoped?145:112)**2&&actorFrustum.intersectsSphere(bounds)
      if(obj.root.visible){
        pose(obj,u,dt,this.clock,range2<near?0:range2<mid?1:2)
        if(blend!==1)obj.root.position.set(x,y+.005+u.lift,z)
      }
      // A shadow can still cross the screen after its owner has left it.
      // The bounds include its full length and the slope rotations.
      shadowBounds.center.set(x,y+.065,z)
      if(!actorFrustum.intersectsSphere(shadowBounds))continue
      m.makeRotationZ(Math.atan2(height(x+.5,z)-height(x-.5,z),1))
      m.multiply(tmpRot.makeRotationX(Math.atan2(height(x,z-.5)-height(x,z+.5),1)))
      if(!cpu)m.multiply(shadowAngle)
      m.setPosition(x,y+.065,z)
      this.shadows.setMatrixAt(shadows++,m)
    }
    this.shadows.count=shadows
    if(shadows&&!cpu)this.shadows.instanceMatrix.needsUpdate=true
    this.beacon.visible=sim.saved
    let j=0
    for(const part of this.particles){
      part.ttl-=dt
      const u=clamp(1-part.ttl/.093,0,1)
      for(let k=0;k<3;k++){
        this.lineData[j*6+k]=lerp(part.a[k],part.b[k],Math.max(.06,u-.38))
        this.lineData[j*6+3+k]=lerp(part.a[k],part.b[k],Math.min(1,u+.18))
      }
      j++
    }
    if(j){this.tracer.attributes.position.needsUpdate=true;this.particles=this.particles.filter(a=>a.ttl>0)}
    this.tracer.setDrawRange(0,2*j)
    this.effects.update(sim,this.clock)
    positionWeapon(this.gun,this.aim,this.kick,this.walk*motion,this.step,p,this.clock,swayX*motion,swayY*motion,tool)
    this.gun.visible=alive&&!zoom&&!treating&&!this.scoped
    this.kick*=Math.exp(-dt*19)
    if(!this.renderer.software){
      try{
        this.drawWebGL(alive)
        graphicsRecovery.presented()
      }catch{
        this.recoverWebGL()
        cullEnvironment(this.env,cam,actorFrustum,28,this.canvas.height)
      }
    }
    if(this.renderer.software){
      this.renderer.clear()
      const job=this.renderer.renderScene(this,parallel&&this.quality==='native'&&navigator.hardwareConcurrency>=4)
      if(job)return job.then(()=>{if(this.sim===sim)this.drawMs=performance.now()-started})
    }
    this.drawMs=performance.now()-started
  }
  drawWebGL(alive){
    const cam=this.camera
    this.renderer.info.reset()
    this.resolve?.start(this.renderer,this.canvas.width,this.canvas.height)
    this.renderer.clear()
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
    this.resolve?.draw(this.renderer)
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
}
const tmpRot=new T.Matrix4()
const shadowAngle=new T.Matrix4().makeRotationY(-.371)
const actorFrustum=new T.Frustum(),bounds=new T.Sphere(new T.Vector3(),1.77)
const shortShadow=new T.Sphere(new T.Vector3(),1.27),longShadow=new T.Sphere(new T.Vector3(),3.47)
