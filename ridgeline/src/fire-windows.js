// A large blaze at a wounded terrace or shop can reach the surviving
// upstairs timbers. Anchor it to that room, never to a screen projection.
import {FLAMES,SMOKE,HALO} from './fire-art.js'
import {THERMAL} from './vision.js'

const {cos,sin}=Math
const unit=x=>x-Math.floor(x)

export function burningSills(world,site,burning,field){
  const {x,z,s,phase,group}=site
  if(s<.9)return
  const house=world.roomAt?.(x,z,Math.min(s*.67,1))
  if(!house?.plan?.home||house.plan.damage!==1)return
  const {plan,s:scale}=house
  // The damaged front loses its right corner. The nearest surviving
  // panes on that facade catch. A rear blaze uses the closer rear bay.
  let wall,best=Infinity
  for(const f of plan.faces){
    if(!f.sashes)continue
    const angle=(house.r+f.r)*Math.PI/2,nx=-sin(angle),nz=cos(angle)
    const offsetX=x-house.x,offsetZ=z-house.z
    const dist=Math.abs(f.z*scale-offsetX*nx-offsetZ*nz)
    if(dist<best){
      wall={f,nx,nz}
      best=dist
    }
  }
  if(!wall)return
  const {f,nx,nz}=wall
  const anchors=[]
  for(const pane of f.sashes){
    if(burning.has(pane))continue
    const px=house.x+scale*(nz*pane.x+nx*(f.z+.335))
    const pz=house.z+scale*(-nx*pane.x+nz*(f.z+.335))
    const y=world.meshGround(house.x,house.z)+pane.lo*scale
    anchors.push({x:px,y,z:pz,nx,nz,s:scale,phase:phase+pane.x*.17,group,pane})
  }
  anchors.sort((a,b)=>(a.x-x)**2+(a.z-z)**2-((b.x-x)**2+(b.z-z)**2))
  const sills=anchors.slice(0,2)
  for(const a of sills){
    burning.add(a.pane)
    field.lights.push({x:a.x,y:a.y+.84*scale,z:a.z,radius:6*scale,power:6.7*scale*scale,
      r:+(group===0),g:+(group===1),b:+(group===2)})
  }
  return sills
}

export function windowFire(fire,{x,y,z,nx,nz,s,phase,group},t){
  const {eye}=fire,dx=eye[12]-x,dz=eye[14]-z
  const facing=(nx*dx+nz*dz)/Math.max(.1,Math.hypot(dx,dz))
  if(facing<=0)return
  const thermal=fire.mode===THERMAL,front=Math.min(1,facing*3.3)
  const pulse=fire.pulses[group],a=t*.33+phase
  if(!thermal){
    // Brown smoke curling out under the lintel. The wall lights are
    // baked into the same three flicker channels as the source below.
    const n=fire.high?2:1
    for(let i=0;i<n;i++){
      const u=unit(a+i*.5),r=s*(1.35+2.35*u),h=s*(1.49+3.3*u),drift=u*u*s
      const opacity=.64*front*Math.min(1,u*7,(1-u)*3)
      fire.emit(x+nx*.45*s+fire.wx*drift,y+h,z+nz*.45*s+fire.wz*drift,r,r*1.2,
        SMOKE+((Math.floor(phase)+i)&7),opacity,0,.5-.38*u,.21-.15*u,.087-.04*u)
    }
    fire.emit(x+nx*.53*s,y+1.1*s,z+nz*.53*s,s*5,s*5.4,HALO,(fire.night?.37:.18)*front,1,pulse,.42,.058)
  }
  for(let i=fire.high?1:0;i>=0;i--){
    const h=s*(i?1.55:2.81)*(.96+.11*sin(t*6+phase+i)+.11*(pulse-1))
    const w=(i?1.25:1.89)*s*(.24+.76*facing)
    const offset=s*(i?.175:-.11),lean=s*(i?.043:-.054)
    fire.emit(x+offset*nz+nx*lean,y+.472*h,z-offset*nx+nz*lean,
      w,h*Math.max(.52,fire.m[5]),Math.floor(FLAMES*unit(t*.54+phase+i*.51)),
      front,thermal?0:.19,1.26,thermal?1.26:1.24,thermal?1.26:1.21)
  }
}
