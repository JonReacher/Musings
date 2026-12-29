import {smokeCenter} from './environment-smoke.js'
import {THERMAL} from './vision.js'
import {budgets} from './effect-catalog.js'

const {sin,cos}=Math
const unit=x=>Math.min(1,Math.max(0,x))
const wrap=x=>x-Math.floor(x)
const maxSites=18,capacity=budgets.plumes
const soot=[0x201d1e,0x2e2929,0x373337,0x212023]
const ash=[0x979288,0x817f7b,0xa5a29a,0x939291]

// Reserve density for tactical smoke before spending the remaining sprites
// on the most visible columns. Stage in priority order, then composite from
// far to near. The two renderers share the existing transient particle draw.
export class Plumes{
  constructor(view){
    this.view=view
    this.slots=Array.from({length:maxSites},()=>({}))
    this.cloud={}
    this.particles=new Float32Array(6*capacity)
  }
  draw(sites){
    this.count=this.used=0
    if(!sites?.length)return
    const {camera,sim,settings,quality,effects,vision}=this.view
    this.gain=settings?.combatEffects??1
    this.thermal=vision===THERMAL
    this.high=quality!=='low'&&settings?.assetQuality!=='basic'
    this.lens=camera.projectionMatrix.elements[5]
    this.m=camera.matrixWorldInverse.elements
    this.aspect=camera.aspect
    this.far=camera.far
    const {wind}=sim
    const speed=Math.hypot(wind?.x||0,wind?.z||0)
    this.wx=speed?wind.x/(1+.115*speed):-.63
    this.wz=speed?wind.z/(1+.115*speed):-.35
    for(const site of sites)this.offer(site,wind)
    // Projected square area in multiples of canvas area. A few close
    // particles can otherwise cost more than a whole town on fire.
    this.fill=3
    for(let j=0;j<this.used;j++){
      const slot=this.slots[j],{site,detail}=slot
      slot.start=this.count
      const budget=capacity-this.count-6*(this.used-j-1)
      this.limit=this.count+Math.min(budget,detail===2?42:detail?27:12)
      if(site.kind==='smoke')this.screen(slot)
      else if(site.kind==='dust')this.dust(slot)
      else this.burn(slot)
      slot.end=this.count
    }
    for(let i=1;i<this.used;i++){
      const slot=this.slots[i]
      let j=i
      while(j&&this.slots[j-1].depth<slot.depth){
        this.slots[j]=this.slots[j-1]
        j--
      }
      this.slots[j]=slot
    }
    const p=this.particles
    for(let i=0;i<this.used;i++){
      const {start,end}=this.slots[i]
      for(let k=start*6;k<end*6;k+=6)effects.puff(p[k],p[k+1],p[k+2],p[k+3],p[k+4],p[k+5])
    }
  }
  offer(site,wind){
    const {kind,age,duration,scale}=site,smoke=kind==='smoke',dust=kind==='dust'
    if(age<0||age>=duration||!smoke&&!this.gain)return
    if(!smoke&&!dust&&kind!=='structure'&&kind!=='wreck')return
    const cloud=smoke?smokeCenter(site,wind,this.cloud):site
    const drift=dust?.53*age*age/(1+.45*age):0
    const x=cloud.x+drift*this.wx,y=cloud.y,z=cloud.z+drift*this.wz,m=this.m
    const depth=-(x*m[2]+y*m[6]+z*m[10]+m[14])
    const r=smoke?cloud.radius:scale
    const pad=r*(smoke?1.4:dust?5:13)
    if(depth+pad<=0||depth-pad>this.far)return
    const h=Math.max(0,depth)/this.lens
    if(Math.abs(x*m[0]+y*m[4]+z*m[8]+m[12])>this.aspect*h+pad||
      Math.abs(x*m[1]+y*m[5]+z*m[9]+m[13])>h+pad)return
    const size=r/Math.max(.25,h),score=smoke?100+size:size*(dust?.25:1)
    if(this.used===maxSites&&this.slots[maxSites-1].score>=score)return
    const top=Math.min(this.used,maxSites-1),slot=this.slots[top]
    let i=top
    while(i&&this.slots[i-1].score<score){
      this.slots[i]=this.slots[i-1]
      i--
    }
    this.slots[i]=slot
    if(this.used<maxSites)this.used++
    slot.site=site;slot.x=x;slot.y=y;slot.z=z;slot.depth=depth;slot.score=score
    slot.size=size;slot.radius=r;slot.phase=wrap(site.seed*.61803398875)*6.283
    slot.detail=size>.032&&this.high?2:size>.012?1:0
    slot.alpha=smoke?cloud.opacity*(this.thermal?.38:1):this.gain*unit((duration-age)/Math.min(3,duration*.4))
  }
  emit(x,y,z,r,color,opacity){
    if(this.count>=this.limit||opacity<.01||r<=0)return
    const m=this.m,d=-(x*m[2]+y*m[6]+z*m[10]+m[14])
    if(d<.21||d>this.far)return
    const h=d/this.lens
    if(Math.abs(x*m[0]+y*m[4]+z*m[8]+m[12])>this.aspect*h+r||
      Math.abs(x*m[1]+y*m[5]+z*m[9]+m[13])>h+r)return
    const area=Math.min(.72,r/h)**2/this.aspect
    if(area>this.fill||area<.0000006)return
    this.fill-=area
    const i=6*this.count++,p=this.particles
    p[i]=x;p[i+1]=y;p[i+2]=z;p[i+3]=r;p[i+4]=color;p[i+5]=opacity
  }
  screen({x,y,z,radius:r,alpha,phase,detail,site,size}){
    // The first layers cover the AI sight obstruction. Shear the thinner
    // outer lobes around it without changing the simulated centre or radius.
    this.emit(x,y,z,1.32*r,0x73716f,alpha*.97)
    this.emit(x,y+.15*r,z,1.25*r,0x888680,alpha*.94)
    // Near the lens, a handful of broad lobes already covers the view.
    const n=Math.max(3,Math.min(detail===2?16:detail?11:8,Math.floor(.83*this.aspect/(size*size))-3))
    for(let i=0;i<n;i++){
      const angle=phase+i*2.4,roll=site.age*(.49+.22*cos(angle))+i
      const d=r*(.57+.13*sin(roll)),a=angle+.23*sin(roll*.71)
      this.emit(x+d*cos(a),y+r*(.39*sin(i*3.83)+.14*cos(roll)),z+d*sin(a),
        r*(.97+.15*cos(roll*.79)),ash[i&3],alpha*(.79+.14*sin(roll*.57)))
    }
  }
  dust({x,y,z,radius:s,alpha,phase,detail,site}){
    if(this.thermal)return
    const t=site.age,spread=s*(.37+2.76*(1-Math.exp(-1.5*t)))
    const n=detail===2?12:detail?8:5
    const weight=alpha*unit(t*2.1)*(.47-.25*unit(t/site.duration))
    for(let i=0;i<n;i++){
      const a=phase+i*2.4,d=spread*(.61+.33*cos(a*4.37))
      const drift=.25*sin(a+t*.86)*s
      this.emit(x+d*cos(a)+drift,y+s*(.14+.27*t+.21*sin(a+t)),z+d*sin(a),
        s*(.54+.36*cos(a*1.23))+spread*.6,i%2?0xbaa48a:0x917e69,weight)
    }
  }
  burn({x,y,z,radius:s,alpha,phase,detail,site,size}){
    const t=site.age,building=site.kind==='structure'
    const pulse=1+.09*sin(phase+t*7.61)+.08*sin(2*phase+t*13.71)
    const available=this.limit-this.count
    const n=Math.min(detail===2?14:detail?11:7,Math.floor(available*.57))
    // A strong updraft at the base, then a cooling, widening plume. Only
    // release parcels that could have reached this height since ignition.
    const reserve=Math.min(.52,this.fill*.36)
    this.fill-=reserve
    // Order by height, keeping each parcel's identity as new ones enter
    // below. When fill runs short the column thins at its top, not its base.
    const clock=(t*.137+phase)*n,first=Math.floor(clock)
    if(!this.thermal)for(let j=0;j<n;j++){
      const i=j-first,u=(wrap(clock)+j)/n,a=phase+u*10-t*.8
      const drift=u*(.53+3.7*u)*s,r=s*(1.57+u*2.93)*(.96+.13*cos(i*13.3))
      const px=x+drift*this.wx+.22*r*sin(a),pz=z+drift*this.wz+.18*r*cos(a*1.1)
      const level=y+s*(1.18+u*(building?16.2:12.6))
      const weight=unit(u*20)*unit((1-u)*3.4)*unit(1+t*2.7-u*14)
      this.emit(px,level,pz,r,u<.12?0x70351f:soot[i&3],alpha*weight*.93)
      if(detail===2&&i%3===0&&size<.14)this.emit(px+r*.36,level+r*.18,pz-r*.21,r*.77,0x4d4947,alpha*weight*.67)
    }
    this.fill+=reserve
    // Spread several jets along a window sill, or across a tilted bonnet.
    const nx=site.normal?.[0]??sin(phase),nz=site.normal?.[2]??cos(phase)
    const jets=Math.min(detail===2?4:detail?3:1,Math.max(1,Math.floor((available-n)/4)))
    this.emit(x,y+.6*s,z,1.81*s*pulse,0xff4510,.48*alpha)
    for(let i=jets-1;i>=0;i--){
      const a=phase+2.4*i+t*(4.1+i*.19),side=i?1.09*sin(i*2.4):0
      const width=s*(i?.54+.19*sin(a):1),height=(i?.91:1.72)*s*pulse*(1+.31*cos(a))
      const u=x+s*nz*side,v=z-s*nx*side,f=.16*height
      const dx=f*(sin(a)+.24*this.wx),dz=f*(cos(a)+.24*this.wz)
      this.emit(u,y+.38*height,v,width,0xff580e,alpha)
      this.emit(u+dx,y+.72*height,v+dz,width*.65,0xff7615,alpha*.95)
      this.emit(u+.4*dx,y+.26*height,v+.4*dz,width*.69,0xffa421,alpha)
      this.emit(u,y+.14*height,v,width*.48,i?0xffc134:0xffec8d,alpha)
      if(detail===2)this.emit(u+1.44*dx,y+.96*height,v+1.44*dz,width*.38,0xff6818,alpha*.77)
    }
    if(this.thermal||!detail)return
    for(let i=0;i<(detail===2?9:3);i++){
      const a=phase+2.4*i,u=wrap(t*(.32+.08*cos(a))+a*12.3),drift=s*u*u*1.68
      const px=x+drift*this.wx+s*(.78*cos(a)+.35*sin(a+9*u))
      const pz=z+drift*this.wz+s*(.78*sin(a)+.29*cos(a+11*u))
      this.emit(px,y+s*(.69+u*(5.1+2*cos(a*3.4))),pz,s*(.046+.022*sin(a)),
        i%3?0xff7815:0xffc83b,alpha*unit((1-u)*3)*(.81+.19*cos(t*15+a)))
    }
  }
}
