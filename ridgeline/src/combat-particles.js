import {up} from './combat.js'
import {budgets} from './effect-catalog.js'

// Entries are chronological. Recycle the oldest on overflow and visit the
// newest first, so an expiring cloud cannot starve a fresh hit.
export class Emitters{
  constructor(limit,life){
    this.pool=Array.from({length:limit},()=>({}))
    this.life=life
    this.reset()
  }
  reset(){this.count=this.next=0}
  add(time){
    const p=this.pool[this.next]
    p.time=time
    this.next=(this.next+1)%this.pool.length
    if(this.count<this.pool.length)this.count++
    return p
  }
  get(index,time){
    if(index>=this.count)return
    const p=this.pool[(this.next+this.pool.length-index-1)%this.pool.length]
    if(time-p.time<this.life)return p
    this.count=index
  }
}

// Use the same material as collision and foley. Emit in the incident
// hemisphere, giving dirt a lofted cone and hard surfaces a flatter fan.
const responses={
  dirt: {dust:0xc1a783,chip:0x624731,size:1.35,lift:3.2,spray:1.7},
  stone:{dust:0xc9c2b6,chip:0x655e58,size:1,lift:1.65,spray:2.8},
  wood: {dust:0xbc9169,chip:0xe2ae69,size:.73,lift:2.2,spray:2.3},
  metal:{dust:0x827e79,chip:0xffb534,size:.44,lift:2.6,spray:5.3},
  glass:{dust:0xbacbd5,chip:0xd6faff,size:.5,lift:.86,spray:2.8}
}
const {sin,cos}=Math
const fraction=x=>x-Math.floor(x)
export function impactCloud(fx,{start,end,material,normal,s},t,lod){
  const {x,y,z}=end
  const mat=Object.hasOwn(responses,material)?material:'dirt'
  const {dust,chip,size,lift,spray}=responses[mat]
  const metal=mat==='metal',glass=mat==='glass',stone=mat==='stone'
  const d=Math.hypot(start.x-x,start.y-y,start.z-z)||1
  const face=Array.isArray(normal)&&normal.length===3&&normal.every(n=>Number.isFinite(n)&&Math.abs(n)<=1.001)
  const nx=face?normal[0]:(start.x-x)/d,ny=face?normal[1]:(start.y-y)/d,nz=face?normal[2]:(start.z-z)/d
  const seed=x*12.32+z*5.76+y
  const u=.057+t*s*.8,a=x+nx*u,b=y+ny*u,c=z+nz*u
  const opacity=.78*(1-t/.84)**2
  for(let j=0;j<(lod===2?4:lod+1);j++){
    const angle=seed+j*2.4,d=(.025+.34*t)*j*s
    fx.puff(a+sin(angle)*d,b+t*(.16+j*.55),c+cos(angle)*d,
      size*s*(.18+1.42*t)*(1-.1*j),dust,opacity)
  }
  if(t>.48||!lod)return
  if(metal||stone)fx.puff(a,b,c,s*(metal?.36:.23),0xffa32a,1-t*7)
  for(let j=0;j<(metal?6:4)*lod;j++){
    const h=seed+j*2.4,noise=fraction(29.8*sin(h*4.1)),v=s*spray*(.43+.64*noise)
    const vx=v*(cos(h)+nx*.86),vz=v*(sin(h)+nz*.86),vy=s*(lift*(1.2-.8*noise)+ny*.93)
    const spark=metal||stone&&j%4===0
    const fade=1-t/(.28+.2*noise)
    if(fade<=0)continue
    const radius=s*(spark?.058:.044)*(.6+.65*noise)
    const px=a+vx*t,py=b+t*(vy-4.9*t),pz=c+vz*t
    const color=spark?0xfff1a1:glass&&sin(h+t*36)>0?0x84b5c4:chip
    fx.puff(px,py,pz,radius,color,fade)
    if(spark||mat==='wood'){
      const dt=spark?.009:.006
      fx.puff(px-vx*dt,py-(vy-9.8*t)*dt,pz-vz*dt,radius*.92,spark?0xff9019:0x855534,fade*.84)
    }
  }
}

// A pressure front rolls dust outwards. Incandescent lobes then cool to
// rising soot, while a faster set of fragments follows ballistic arcs.
export function blastCloud(fx,{x,y,z,s},t,lod,wind){
  t=Math.max(t,.045)
  const heat=Math.max(0,1-t/.46),rise=t*s
  const head=s*(1-Math.exp(-9*t)),seed=x+z*2.879
  const count=lod===2?12:lod?7:4
  const drift=t*t*.27
  for(let j=0;j<count;j++){
    const angle=seed+j*2.4,dx=sin(angle),dz=cos(angle),noise=fraction(sin(angle*2)*37)
    const r=head*(.62+noise)
    const u=x+dx*r,v=y+rise*(1+noise*2.3),w=z+dz*r
    const size=s*(.33+noise*.4)+head*(1+t*.7)
    fx.puff(u+drift*(wind?.x||0),v,w+drift*(wind?.z||0),size,
      j%2?0x4b4644:0x2b2928,.77*(1-t/2.45))
    if(heat){
      fx.puff(u,v,w,size*1.21,0xff5217,heat)
      fx.puff(u,v,w,size*.75,0xffb729,heat*(.51+.48*noise))
    }
    if(t<1.07){
      const front=s*(.56+3.3*(1-Math.exp(-t*3)))
      fx.puff(x+dx*front,y+.12+rise*.48,z+dz*front,s*(.4+t*2.24),0xc5ae92,(1-t/1.07)*.66)
    }
    if(!lod||t>1.25)continue
    const speed=s*(2+noise*6.1),lift=s*(3+6*noise)
    const dark=j%3===0
    const px=x+dx*t*speed,py=y+t*(lift-4.9*t),pz=z+dz*t*speed
    fx.puff(px,py,pz,s*(dark?.101:.083),dark?0x352b23:0xffdf7f,1-t*.8)
    if(!dark&&t<.7){
      for(let k=1;k<=3;k++){
        const at=t-.014*k
        if(at>0)fx.puff(x+dx*at*speed,y+at*(lift-4.9*at),z+dz*at*speed,
          s*(.083+.031*k),k===1?0xff761a:0x5b5350,(1-t/.7)*(1-k*.17))
      }
    }
  }
  fx.puff(x,y+.38*s,z,s*.86+head*2.33,0xfff5c2,1-t*3.2)
}

// Host flight samples and sparse guest snapshots share the same trail.
// A tool event plus a blast in one frame still leaves a complete wake.
export class ShellTrails{
  constructor(){
    this.shots=new Emitters(budgets.blasts,4.3)
    this.smoke=new Emitters(128,1.09)
    this.frame=0
  }
  reset(){this.shots.reset();this.smoke.reset()}
  launch({id,kind},time,owner){
    Object.assign(this.shots.add(time),{id,kind,x:owner.x,y:up(owner),z:owner.z,done:false,frame:-1})
  }
  advance(pos,id,time,done){
    if(id==null)return
    let near=Infinity,shot
    for(let i=0,p;(p=this.shots.get(i,time));i++){
      if(p.id!==id||p.done||!done&&p.frame===this.frame)continue
      const d=Math.hypot(pos.x-p.x,pos.y-p.y,pos.z-p.z)
      if(d<near){shot=p;near=d}
    }
    if(!shot)return
    shot.done=done;shot.frame=this.frame
    if(near<.36)return
    const {x,y,z,kind}=shot
    const n=Math.min(32,Math.ceil(near/.46))
    for(let i=1;i<=n;i++){
      const p=this.smoke.add(time),u=i/n
      p.x=x+u*(pos.x-x);p.y=y+u*(pos.y-y);p.z=z+u*(pos.z-z)
      p.dx=(pos.x-x)/near;p.dy=(pos.y-y)/near;p.dz=(pos.z-z)/near
      p.s=kind==='grenade'?.55:kind==='heavyrocket'?1.3:1
    }
    shot.x=pos.x;shot.y=pos.y;shot.z=pos.z
  }
  draw(fx,sim,time){
    this.frame++
    for(const p of sim.shells)this.advance(p,p.owner,time,false)
    for(let i=0,p;(p=this.smoke.get(i,time));i++){
      const t=time-p.time,drift=t*t*.24
      // Thin out an end-on column. A shooter looking straight down a
      // 25 m wake otherwise stacks over 50 translucent discs on the hit.
      let alpha=.49
      const eye=fx.camera?.position
      if(eye){
        const x=p.x-eye.x,y=p.y-eye.y,z=p.z-eye.z,d2=x*x+y*y+z*z
        if(d2<1.8)continue
        const dot=x*p.dx+y*p.dy+z*p.dz
        alpha*=Math.min(1,.036+3*Math.max(0,1-dot*dot/d2))
      }
      fx.puff(p.x+drift*(sim.wind?.x||0),p.y+t*.61,p.z+drift*(sim.wind?.z||0),
        (.32+t*.62)*p.s,0xbab7ad,alpha*(1-t/1.09))
    }
  }
}
