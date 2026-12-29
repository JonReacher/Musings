import * as T from 'three'
import {Batch,tint} from './mesh.js'
import {budgets} from './effect-catalog.js'

// A dark bowl below a ragged, raised lip creates a crater without altering
// terrain or cover. One shared geometry per pool, facing local +Y.
function scar(large){
  const b=new Batch(),segments=large?19:8
  const ring=(r,h)=>Array.from({length:segments},(_,i)=>{
    const a=i*Math.PI*2/segments,d=r*(1+.13*Math.sin(17.7*i)+.08*Math.sin(i*5))
    return [d*Math.sin(a),h*(1+.29*Math.sin(4*i)),d*Math.cos(a)]
  })
  const bowl=ring(.47,.012),lip=ring(.69,large?.105:.046),outer=ring(1,0)
  for(let i=0;i<segments;i++){
    const j=(i+1)%segments,v=.9+.21*Math.sin(i*8)
    b.tri(0,0,0,...bowl[i],...bowl[j],tint(0x231d19,v))
    for(const [inner,edge,color] of [[bowl,lip,0x49362c],[lip,outer,large?0x725742:0x96816d]]){
      b.tri(...inner[i],...edge[i],...edge[j],tint(color,v))
      b.tri(...inner[i],...edge[j],...inner[j],tint(color,v*.94))
    }
  }
  const g=b.geometry()
  return g.setAttribute('bindPoint',g.attributes.position)
}

const axis=new T.Vector3(0,1,0),normal=new T.Vector3(),pose=new T.Object3D()
export class Decals {
  constructor(scene,material,geometry,capacity,range){
    this.mesh=new T.InstancedMesh(geometry,material,capacity)
    this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    this.mesh.frustumCulled=false
    this.range=range
    this.slots=Array.from({length:capacity},()=>new T.Matrix4())
    scene.add(this.mesh)
    this.reset()
  }
  reset(){
    this.next=this.used=this.mesh.count=0
    this.mesh.visible=false
  }
  stamp(x,y,z,r,offset){
    pose.position.set(x,y,z).addScaledVector(normal,offset)
    pose.quaternion.setFromUnitVectors(axis,normal)
    pose.rotateY(x*57+z*13)
    pose.scale.setScalar(r)
    pose.updateMatrix()
    this.slots[this.next].copy(pose.matrix)
    this.next=(this.next+1)%this.slots.length
    if(this.used<this.slots.length)this.used++
  }
  update(camera,intensity){
    const {x,y,z}=camera.position,mesh=this.mesh
    mesh.count=0
    for(let i=0;intensity>0&&i<this.used;i++){
      const m=this.slots[i],a=m.elements
      if((x-a[12])**2+(y-a[13])**2+(z-a[14])**2>this.range**2)continue
      mesh.setMatrixAt(mesh.count++,m)
    }
    if(mesh.visible=mesh.count>0)mesh.instanceMatrix.needsUpdate=true
  }
}
export class ImpactMarks {
  constructor(scene,material){
    this.craters=new Decals(scene,material,scar(true),budgets.craters,115)
    this.scars=new Decals(scene,material,scar(false),budgets.scars,28)
    this.layers=[this.craters,this.scars]
  }
  strike(world,{x,y,z},face,scale,blast){
    const h=world.meshGround(x,z),ground=Math.abs(y-h)<(blast?.35:.045)
    if(ground){
      const d=blast?.52:.06
      normal.set(world.meshGround(x-d,z)-world.meshGround(x+d,z),2*d,
        world.meshGround(x,z-d)-world.meshGround(x,z+d)).normalize()
      y=h
    }else{
      if(!Array.isArray(face)||face.length!==3||!face.every(Number.isFinite))return
      normal.fromArray(face)
      if(Math.abs(normal.lengthSq()-1)>.04)return
      normal.normalize()
    }
    // A shell stops 25 mm before a wall. Keep the char close to that
    // surface and avoid painting a floating crater under a high airburst.
    if(blast&&ground)this.craters.stamp(x,y,z,1.07*scale,.023)
    else this.scars.stamp(x,y,z,(blast?.44:.055)*scale,blast?-.014:.004)
  }
  update(camera,intensity){for(const layer of this.layers)layer.update(camera,intensity)}
  reset(){for(const layer of this.layers)layer.reset()}
  dispose(){for(const layer of this.layers)layer.mesh.dispose()}
}
