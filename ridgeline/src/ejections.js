import {Group,Mesh,Quaternion,Vector3} from 'three'
import {Parts,brass,ink,steel} from './weapons/parts.js'

// Small, open-ended forms with a dark interior and a separate primer.
// The game camera needs a heavier lip than the rack's cartridge artwork.
function casing(type){
  const b=new Parts({slots:{}},1),shell=type==='shell',short=type==='pistol'
  b.finish(.32,.81)
  if(shell){
    b.lathe(0,[[29,8],[29,10,0x8a3323],[27,10,0xcb5040],[-13,10,0x992f23],
      [-14,10,0xda6540],[-14,10.2,brass],[-26,10.2,brass],[-27,11,0xf2cd7a],[-29,11,brass],
      [-29,4,0x976831],[-29,0,steel]],0,12)
    b.lathe(0,[[14,0],[14,8,ink],[29,8,0x5c231a]],0,12)
  }else{
    const l=short?11:21
    b.lathe(0,[[l,3.6],[l,4.5,0xfade8c],[l-5,4.5,0xc38d48],[l-8,5.6,brass],
      [-l+4,5.9,0xdeaa55],[-l+3,5,0x8f653e],[-l+2,5,ink],[-l+2,6,brass],
      [-l,6,brass],[-l,2,0xf0c477],[-l-.1,0,0x806145]],0,10)
    b.lathe(0,[[l-8,0],[l-8,3.6,ink],[l,3.6,0x6a4e31]],0,10)
  }
  return b.geometry()
}

const down=new Set(['p90','m240','mg5'])
const ports={pdw:.19,p90:.155,aug:.117,m1014:.371,m107:.344,ebr:.343}
const inverse=new Quaternion(),rotation=new Quaternion(),spin=new Vector3()

// A local cosmetic effect. The shot event fires once per discharge,
// including one event for a shotgun shell and one per M16 burst round.
// Use presentation time and a separate deterministic sequence. Neither
// gameplay RNG nor the co-op snapshot depends on the camera's frame rate.
export class Ejections{
  constructor(material){
    this.material=material
    this.root=new Group()
    this.root.name='Ejected cases'
    this.slots=[]
    this.reset()
  }
  reset(){
    this.sequence=0
    this.root.visible=false
    for(const s of this.slots){
      s.owner=null
      s.mesh.visible=false
    }
  }
  fire(gun,id,time){
    const type=gun.pellets?'shell':gun.pistol||gun.id==='pdw'||gun.type==='Submachine gun'?'pistol':'rifle'
    let s=this.slots.find(e=>e.type===type&&e.owner===null)
    if(!s){
      const matches=this.slots.filter(e=>e.type===type)
      if(matches.length<4){
        const mesh=new Mesh(matches[0]?.mesh.geometry||casing(type),this.material)
        this.root.add(mesh)
        s={mesh,type,origin:new Vector3(),velocity:new Vector3(),attitude:new Quaternion()}
        this.slots.push(s)
      }else s=matches.reduce((a,b)=>a.at<b.at?a:b)
    }
    s.mesh.visible=false
    s.mesh.scale.setScalar(gun.id==='m107'?1.58:gun.mode==='bolt'?1.22:gun.belt?1.09:1)
    s.owner=id
    s.key=gun.key
    s.at=time+(gun.mode==='bolt'?.405*gun.cool:.017)
    s.phase=++this.sequence*2.4
    this.root.visible=true
  }
  update(camera,rig,gun,id,time,active){
    if(!this.root.visible)return
    if(!active){this.reset();return}
    inverse.copy(camera.quaternion).invert()
    this.root.visible=false
    for(const s of this.slots){
      if(s.owner===null)continue
      const t=time-s.at,m=s.mesh
      if(t>.29||id!==s.owner||gun.key!==s.key||rig.key!==s.key){
        s.owner=null
        m.visible=false
        continue
      }
      this.root.visible=true
      if(t<0)continue
      if(!m.visible){
        const lower=down.has(gun.id),pistol=gun.pistol
        const z=ports[gun.id]||(pistol?.557:gun.belt?.403:.326)
        const y=rig.main.userData.muzzleHeight
        const a=Math.sin(s.phase),b=Math.cos(s.phase)
        s.origin.set(lower?0:gun.belt?.061:pistol?.029:.041,y-(lower?.059:0),-z)
        s.origin.applyQuaternion(rig.rifle.quaternion).add(rig.rifle.position)
        s.origin.applyQuaternion(camera.quaternion).add(camera.position)
        if(lower)s.velocity.set(.23*a,-2.1,.06)
        else s.velocity.set(1.52+.23*a,1.01+.24*b,.29+.12*a)
        s.velocity.applyQuaternion(rig.rifle.quaternion).applyQuaternion(camera.quaternion)
        s.attitude.copy(camera.quaternion).multiply(rig.rifle.quaternion)
        s.speed=27+6*a
        m.visible=true
      }
      // Integrate in the world, then return to the dedicated hand camera.
      // Turning the weapon leaves the cases on their previous trajectory.
      m.position.copy(s.origin).addScaledVector(s.velocity,t)
      m.position.y-=4.905*t*t
      m.position.sub(camera.position).applyQuaternion(inverse)
      spin.set(.56,.79,Math.sin(s.phase)*.5).normalize()
      rotation.setFromAxisAngle(spin,t*s.speed)
      m.quaternion.copy(inverse).multiply(s.attitude).multiply(rotation)
    }
  }
}
