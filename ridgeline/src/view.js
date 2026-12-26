import {chooseRenderer} from './software.js'
import * as T from 'three'
import {environment,preload} from './landscape.js'
import {bakeSun,prepareLight,footShadows} from './sun.js'
import {createResolve} from './resolve.js'
import {weapon,positionWeapon,soldierModels,pose} from './models.js'
import {makeTexture,disposeTree} from './mesh.js'
import {clamp,lerp,dist2,PI,TAU,height} from './world.js'
import {up,eye,RELOAD} from './sim.js'

const screenVec=new T.Vector3()
export const PRESETS={low:'Performance',medium:'Balanced',high:'High'}
// Frame sizes refer to a 16:9 canvas. The HUD is always a separate full-DPI canvas.
export const pixels={webgl:{low:960*540,medium:1280*720,high:1920*1080},
  software:{low:768*432,medium:960*540,high:1280*720}}
export class View {
  constructor(canvas,backend){
    this.canvas=canvas
    this.renderer=chooseRenderer(canvas,backend);this.backend=backend
    this.renderer.autoClear=false
    this.renderer.info.autoReset=false
    this.scene=new T.Scene();this.hands=new T.Scene()
    this.camera=new T.PerspectiveCamera(67,1,.055,420)
    this.handcam=new T.PerspectiveCamera(53,1,.025,3)
    this.factor=.88;this.average=1/60;this.sample=0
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
    this.clear()
    this.sim=sim;this.side=side;this.settings=settings
    this.kick=0;this.step=0;this.aim=0;this.walk=0;this.crouch=0;this.clock=0
    const env=this.env=environment(this.scene,sim)
    this.people=soldierModels(sim,env.mobile)
    this.remember()
    this.gun=weapon(env.gun,side);this.hands.add(this.gun)
    const cpu=this.renderer.software
    const shadowMaterial=cpu?new T.MeshBasicMaterial({map:this.shade,transparent:true,depthWrite:false,opacity:.8}):footShadows(env.uniforms)
    const shape=new T.PlaneGeometry(1.65,cpu?1.91:4.36);shape.rotateX(-PI/2)
    if(!cpu)shape.translate(0,0,1.18)
    this.shadows=new T.InstancedMesh(shape,shadowMaterial,this.people.length)
    this.shadows.frustumCulled=false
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
    this.factor=1;this.sample=0;this.average=1/60;this.headroom=0
    this.resize(true)
  }
  clear(){
    if(!this.env)return
    disposeTree(this.scene);disposeTree(this.hands)
    this.env.atlas?.dispose()
    this.resolve?.dispose();this.resolve=null
    this.env.shadows.dispose();this.env.detail.dispose();this.env.cover.grassTex.dispose();this.env.cover.scrubTex.dispose()
    this.shadows.dispose()
    this.env=null;this.sim=null;this.people=null;this.gun=null;this.shadows=null
    this.renderer.renderLists.dispose()
  }
  resize(force=false){
    const w=innerWidth,h=innerHeight
    const k=PRESETS[this.settings?.quality]?this.settings.quality:'medium'
    if(k!==this.quality||!this.settings.adaptive)this.factor=1
    const budget=(this.renderer.software?pixels.software:pixels.webgl)[k]*this.factor*this.factor
    const scale=Math.min(devicePixelRatio,Math.sqrt(budget/(w*h)))
    if(!force&&w===this.w&&h===this.h&&Math.abs(scale-this.scale)<.008&&k===this.quality)return
    this.quality=k;this.scale=scale;this.w=w;this.h=h
    if(k==='low'&&this.resolve){this.resolve.dispose();this.resolve=null}
    if(k!=='low'&&!this.renderer.software)this.resolve??=createResolve()
    this.renderer.setSize(Math.round(w*scale),Math.round(h*scale),false)
    for(const c of [this.camera,this.handcam]){c.aspect=w/h;c.updateProjectionMatrix()}
    if(this.env)this.env.cover.grass.visible=k!=='low'||!this.renderer.software
  }
  event(e){
    if(e.type!=='shot'||!this.sim)return
    const who=this.sim.units[e.id]
    if(who===this.sim.players[this.side]){this.kick=1;return}
    if(!who||!e.end)return
    this.particles.push({a:[who.x,up(who)-.25,who.z],b:[e.end.x,e.end.y,e.end.z],ttl:.093})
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
  render(elapsed,input,swayX=0,swayY=0,alpha=1){
    const dt=Math.min(.2,elapsed)
    if(!this.sim)return
    this.frame++
    const sim=this.sim,p=sim.players[this.side],cam=this.camera
    this.clock+=dt
    this.fpstime+=elapsed;this._frames++
    if(this.fpstime>.62){this.fps=Math.round(this._frames/this.fpstime);this.fpstime=0;this._frames=0}
    if(elapsed>.001)this.average=lerp(this.average,Math.min(elapsed,.14),.075)
    this.sample+=dt
    // Bounded, slow changes. Restoring resolution requires two good windows.
    if(this.settings.adaptive&&this.sample>2.4){
      const limit=this.quality==='low'?.023:.0347
      const floor=this.renderer.software?(this.quality==='low'?.82:.67):this.quality==='medium'?.75:.8
      if(this.average>limit)this.factor=Math.max(floor,this.factor-(this.average>.055?.12:.0625))
      this.headroom=this.average<Math.min(.021,limit*.76)?this.headroom+1:0
      if(this.headroom>=2){this.factor=Math.min(1,this.factor+.046875);this.headroom=0}
      this.sample=0
    }
    this.resize()
    const alive=p.hp>0,motion=this.settings.motion?1:0
    this.aim=lerp(this.aim,input.aim&&alive&&p.reload<=0?1:0,1-Math.exp(-dt*18))
    this.walk=lerp(this.walk,Math.min(1,p.moving*.28),1-Math.exp(-dt*11))
    this.crouch=lerp(this.crouch,alive?(p.crouch?1:0):1.94,1-Math.exp(-dt*14))
    this.step+=dt*p.moving*2.48
    const bob=this.walk*(1-this.aim*.82)*motion
    const previous=this.people[p.id]
    const interp=(previous.prevX-p.x)**2+(previous.prevZ-p.z)**2<.25?alpha:1
    const px=lerp(previous.prevX,p.x,interp),pz=lerp(previous.prevZ,p.z,interp)
    const eyeHeight=height(px,pz)+1.62-.57*this.crouch
    cam.position.set(px,eyeHeight+Math.sin(this.step*2)*.021*bob,pz)
    cam.rotation.set(input.pitch+this.kick*.016,input.yaw*-1,Math.sin(this.step)*.006*bob-.3*Math.max(0,this.crouch-1),'YXZ')
    let fov=lerp(this.settings.fov||67,34,this.aim)
    if(this.w<this.h)fov=Math.min(102,fov+19)
    if(Math.abs(cam.fov-fov)>.026){cam.fov=fov;cam.updateProjectionMatrix()}
    cam.updateMatrixWorld()
    const grassRange=this.renderer.software?28:this.quality==='high'?46:this.quality==='low'?19:32
    const grass=this.env.cover.grass
    if(grass.visible)for(const tile of grass.children){
      const dx=Math.max(0,Math.abs(tile.userData.x-px)-11)
      const dz=Math.max(0,Math.abs(tile.userData.z-pz)-11)
      tile.visible=dx*dx+dz*dz<grassRange*grassRange
    }
    if(!this.renderer.software){
      bakeSun(this.renderer,this.scene,this.env,this.quality)
      prepareLight(this.env,cam,p,this.clock,dt)
    }
    const m=this.matrix
    actorFrustum.setFromProjectionMatrix(m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    const lodScale=(this.quality==='low'?.78:1)*(1+this.aim*.95)
    const near=((this.renderer.software?6.1:12)*lodScale)**2
    const mid=((this.renderer.software?15:29)*lodScale)**2
    for(const u of sim.units){
      const obj=this.people[u.id]
      const range2=dist2(p,u)
      const blend=(obj.prevX-u.x)**2+(obj.prevZ-u.z)**2<.25?alpha:1
      const x=lerp(obj.prevX,u.x,blend),z=lerp(obj.prevZ,u.z,blend)
      bounds.center.set(x,height(x,z)+.83,z)
      obj.root.visible=u!==p&&range2<112**2&&actorFrustum.intersectsSphere(bounds)
      if(obj.root.visible){
        pose(obj,u,dt,this.clock,range2<near?0:range2<mid?1:2)
        if(blend!==1)obj.root.position.set(x,height(x,z)+.005,z)
      }
      m.makeRotationZ(Math.atan2(height(x+.5,z)-height(x-.5,z),1))
      m.multiply(tmpRot.makeRotationX(Math.atan2(height(x,z-.5)-height(x,z+.5),1)))
      if(!this.renderer.software)m.multiply(shadowAngle)
      m.setPosition(x,height(x,z)+.065,z)
      this.shadows.setMatrixAt(u.id,m)
    }
    this.shadows.instanceMatrix.needsUpdate=true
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
    positionWeapon(this.gun,this.aim,this.kick,this.walk*motion,this.step,p,this.clock,swayX*motion,swayY*motion)
    this.gun.visible=alive
    this.kick*=Math.exp(-dt*19)
    this.renderer.info.reset?.()
    this.resolve?.start(this.renderer,this.canvas.width,this.canvas.height)
    this.renderer.clear()
    if(this.renderer.software){this.renderer.renderScene(this);return}
    this.renderer.render(this.scene,cam)
    this.renderer.clearDepth()
    if(alive)this.renderer.render(this.hands,this.handcam)
    this.resolve?.draw(this.renderer)
  }
}
const tmpRot=new T.Matrix4()
const shadowAngle=new T.Matrix4().makeRotationY(-.371)
const actorFrustum=new T.Frustum(),bounds=new T.Sphere(new T.Vector3(),1.77)
