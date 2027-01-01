import * as T from 'three'
import {seatActor} from './jeep-model.js'
import {animate} from './infantry.js'
import {makeTexture} from './mesh.js'
import {castOperators,addContacts} from './actor-shadows.js'
import {poseBounds} from './pose-gl.js'
import {footShadows} from './sun.js'
import {operatorRanges,operatorLevel} from './performance.js'
import {dist2,lerp,PI} from './world.js'

export function createShade(){
  return makeTexture(64,64,(ctx)=>{
    const g=ctx.createRadialGradient(32,32,3,32,32,32)
    g.addColorStop(0,'rgba(0,0,0,0.75)');g.addColorStop(1,'rgba(0,0,0,0)')
    ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
  })
}

export function createShadows({renderer,shade,env,people}){
  const cpu=renderer.software
  const shadowMaterial=cpu?new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.8}):footShadows(env.uniforms)
  const shape=new T.PlaneGeometry(1.65,cpu?1.91:4.36);shape.rotateX(-PI/2)
  if(!cpu){
    shape.translate(0,0,1.18)
    shape.setAttribute('direct',new T.InstancedBufferAttribute(new Float32Array(people.length),1))
  }
  const shadows=new T.InstancedMesh(shape,shadowMaterial,people.length)
  shadows.frustumCulled=false
  return shadows
}

const tmpRot=new T.Matrix4()
const shadowAngle=new T.Matrix4().makeRotationY(-.371)
const bounds=new T.Sphere(new T.Vector3(),1.77)
const shortShadow=new T.Sphere(new T.Vector3(),1.27),longShadow=new T.Sphere(new T.Vector3(),3.47)

// Keep diagnostic sweeps and live missions on the same animation, detail
// and shadow paths. Only gameplay interpolates between simulation ticks.
export function poseActors(view,p,frustum,dt,alpha=1,zoomed=false){
  const {sim,people,renderer,camera,quality,ranges,contacts,shadows,matrix:m,clock}=view
  let count=0
  contacts.count=0
  const cpu=renderer.software,{height,sight}=sim.world
  operatorRanges(renderer.domElement.height,camera.fov,cpu,quality,ranges)
  const shadowBounds=cpu?shortShadow:longShadow
  for(const u of sim.units){
    const obj=people[u.id]
    if(u.waiting){
      // A reserve has a stable slot, but no body, feet or shadow yet.
      obj.root.visible=false
      obj.shadowSlot=-1
      obj.waiting=true
      continue
    }
    const range2=dist2(p,u)
    const blend=alpha!==1&&!obj.waiting&&(obj.prevX-u.x)**2+(obj.prevZ-u.z)**2<.25?alpha:1
    if(obj.waiting)obj.waiting=false
    const x=blend===1?u.x:lerp(obj.prevX,u.x,blend),z=blend===1?u.z:lerp(obj.prevZ,u.z,blend)
    const y=height(x,z)
    bounds.center.set(x,y+.83+u.lift,z)
    const seated=u.transport!=null
    // Incoming columns should already be in motion at the far end of the
    // street, including when the player lowers binoculars.
    const fullRange=zoomed||u.battle&&sim.battlefield.longApproach
    obj.root.visible=u!==p&&range2<=(fullRange?sight:Math.max(112,sight-33))**2&&frustum.intersectsSphere(bounds)
    if(obj.root.visible){
      animate(obj,u,dt,clock,operatorLevel(range2,obj.level,ranges),x,z,view.settings?.motion!==false,view.settings?.combatEffects)
      if(seated)seatActor(view,obj,u)
      if(!cpu&&obj.level<2){
        // Only hide the colour mesh. Keep equipment, motion, foot contacts
        // and the independent sun projection live across a window or door.
        const mesh=obj.levels[obj.level],walls=view.env.blockers
        mesh.visible=true
        if(walls.count||walls.streets){
          obj.root.updateMatrix()
          mesh.visible=!walls.hidden(poseBounds(mesh.geometry,obj.palette,obj.root.matrix),true)
        }
      }
    }
    // A shadow can still cross the screen after its owner has left it.
    // The bounds include its full length and the slope rotations.
    obj.shadowSlot=-1
    if(seated)continue
    shadowBounds.center.set(x,y+.065,z)
    if(!frustum.intersectsSphere(shadowBounds))continue
    m.makeRotationZ(Math.atan2(height(x+.5,z)-height(x-.5,z),1))
    m.multiply(tmpRot.makeRotationX(Math.atan2(height(x,z-.5)-height(x,z+.5),1)))
    if(obj.root.visible&&obj.level===0)addContacts(contacts,obj,m.setPosition(x,y,z))
    if(!cpu)m.multiply(shadowAngle)
    m.setPosition(x,y+.065,z)
    obj.shadowSlot=count
    shadows.setMatrixAt(count++,m)
  }
  shadows.count=count
  if(contacts.count&&!cpu)contacts.instanceMatrix.needsUpdate=true
  if(count&&!cpu)shadows.instanceMatrix.needsUpdate=true
}

export function drawActorShadows({renderer,env,people,camera,quality,shadows}){
  castOperators(renderer,env,people,camera,quality)
  // Suppress the long analytic shadow when a posed mesh casts it.
  const direct=shadows.geometry.attributes.direct
  direct.array.fill(1,0,shadows.count)
  for(const obj of people)if(obj.casting&&obj.shadowSlot>=0)direct.array[obj.shadowSlot]=0
  direct.needsUpdate=true
}
