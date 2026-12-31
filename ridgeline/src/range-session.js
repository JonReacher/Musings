import {advanceSight,resetSight} from './handling.js'
import {offsetAim} from './aim.js'
import {rng,lerp,clamp} from './world.js'
import {flight,trajectoryAt,MAX_FLIGHT} from './trajectory.js'
import {windFor,dialFor,adjustDial,YARD,CLICK} from './scope.js'
import {tickCooldown,beginReload,advanceReload,shouldFire,discharge} from './firing.js'

export const stations=[8,25,75,100,200]
export const paper=.72,plate=.45,benchSpacing=2.48,benches=4
export const yardLines=Array.from({length:10},(_,i)=>100*(i+1))
// Each pair sits on a 100 yd arc. Stagger the bearings to keep every
// sightline clear from the same bench, even at the nearest station.
function target(index,distance,angle,steel=false){
  return {index,distance,angle,steel,sin:Math.sin(angle),cos:Math.cos(angle),
    holes:[],shots:0,hits:0}
}
function field(){
  return yardLines.flatMap((yards,i)=>{
    const d=yards*YARD,a=(i-4.5)*.047
    return [target(i,d,a-1.15/d),target(i,d,a+1.15/d,true)]
  })
}
const indoorBay={k:'range'}
const gallery={
  height:()=>0,roomAt:()=>indoorBay,
  roadDistance:()=>0,
  trace:(_,q)=>Math.min(3.5/Math.abs(q.x),q.z>0?4/q.z:2)
}
const openAir={...gallery,roomAt:()=>null,roadDistance:()=>60,trace:()=>2}

// Angle and delay are relative to the firing point. Pressure falls as 1/r
// in open air. Remove more of the high partials on the longer returns.
export function plateEcho(distance,angle){
  return {delay:distance/343,gain:.88*(100*YARD/distance),
    cutoff:11000/(1+distance/250),pan:Math.sin(angle)}
}

export class RangeSession{
  constructor(gun,onEvent){
    this.gun=gun
    this.onEvent=onEvent
    const p=this.p={id:0,x:0,z:0,ground:gallery.height,hp:60,side:0,role:'leader',kit:gun.pistol?'rifleman':gun.role,
      primary:gun.pistol?null:gun,sidearm:gun.pistol?gun:null,drawn:!!gun.pistol,
      yaw:0,pitch:0,moving:0,crouch:false,ammo:gun.mag,reserve:Infinity,burst:0,flash:0,reload:0,cool:0}
    this.units=this.players=[p]
    this.rounds=[]
    this.setRange(false)
  }
  setRange(desert,wind=windFor()){
    this.desert=desert
    this.world=desert?openAir:gallery
    this.p.ground=desert?()=>this.p.crouch?.57:0:gallery.height
    this.wind=desert?wind:windFor()
    this.targets=desert?field():[]
    this.bench=this.p.x=0
    for(const t of this.targets){t.bearing=t.angle;t.range=t.distance}
    this.card=null
    this.p.dial=this.gun.power>1?dialFor(this.gun,undefined,0,desert):null
    this.rounds.length=0
    this.p.burst=0
    this.random=rng(710)
    this.newCard(desert?0:this.gun.power>=6?2:this.gun.power>1?1:0)
  }
  moveBench(index){
    if(!this.desert||!Number.isInteger(index)||index<0||index>=benches)return
    this.bench=index
    this.p.x=index*benchSpacing
    for(const t of this.targets){
      const dx=t.distance*t.sin-this.p.x,dz=t.distance*t.cos
      t.bearing=Math.atan2(dx,dz)
      t.range=Math.hypot(dx,dz)
    }
    this.select(this.station,this.card.steel)
  }
  newCard(index=this.station){
    if(this.desert){
      this.rounds=this.rounds.filter(s=>s.card!==this.card)
      Object.assign(this.card??this.targets[0],{shots:0,hits:0,holes:this.card?.holes.filter(m=>m.seat!=null)??[],last:null})
      return this.select(index,this.card?.steel)
    }
    const n=(index+stations.length)%stations.length
    this.targets=[target(n,stations[n],0)]
    this.rounds.length=0
    this.random=rng(710)
    this.select(n,false)
  }
  select(index,steel=false){
    if(this.desert){
      index=(index+yardLines.length)%yardLines.length
      this.card=this.targets[2*index+Number(steel)]
    }else this.card=this.targets[0]
    this.station=index
    this.distance=this.card.distance
    this.holes=this.card.holes
    this.stats=this.desert?this.card:{shots:0,hits:0}
    this.hitTime=0
    this.revision=(this.revision||0)+1
    this.p.yaw=this.card.bearing??this.card.angle
    this.p.pitch=0
    this.p.freeYaw=this.p.freePitch=0
    resetSight(this.p)
    this.predict()
  }
  predict(){
    const {gun,wind,card,p}=this
    const sin=Math.sin(card.bearing??0),cos=Math.cos(card.bearing??0)
    const local={x:wind.x*cos+wind.z*sin,z:wind.z*cos-wind.x*sin}
    this.center=trajectoryAt(gun,card.range??this.distance,p.dial?.angle,local,(p.dial?.clicks||0)*CLICK)
  }
  dial(direction){
    if(!adjustDial(this.p,this.gun,direction,this.desert))return false
    this.predict()
    return true
  }
  look(dx,dy,deadzone=0,fov=67){
    if(!this.desert)return
    const p=this.p,{yaw,pitch}=p
    p.yaw=clamp(yaw+dx,-.7,.7)
    p.pitch=clamp(pitch+dy,-.28,.35)
    offsetAim(p,p.yaw-yaw,p.pitch-pitch,deadzone,fov)
    this.revision++
  }
  emit(type,event){this.onEvent?.({type,...event})}
  reload(){beginReload(this,this.p)}
  // An impact can arrive after a station change. Score against the actual
  // face crossed by the shot and keep the group on that particular target.
  impact(shot,next){
    const pos=shot.pos
    for(const card of this.targets){
      const {distance,sin,cos,steel}=card
      const a=pos.x*sin-pos.z*cos,b=next.x*sin-next.z*cos
      if(a>=distance||b<distance)continue
      const t=(distance-a)/(b-a)
      const x=lerp(pos.x,next.x,t)*cos+lerp(pos.z,next.z,t)*sin
      const y=shot.start.y+shot.weapon.sightHeight-lerp(pos.y,next.y,t)
      const hit=steel?x*x+y*y<=plate*plate:Math.abs(x)<=paper&&Math.abs(y)<=paper
      if(this.desert&&(hit||card===shot.card))card.last={x,y,hit}
      if(!hit)continue
      if(card.holes.length>=120)card.holes.shift()
      card.holes.push({x,y})
      this.revision++
      if(!shot.group?.hit){
        if(this.desert&&shot.card!==card){shot.card.shots--;card.shots++}
        if(this.desert)card.hits++
        else this.stats.hits++
        if(card===this.card)this.hitTime=.15
        if(shot.group)shot.group.hit=true
        if(this.desert)this.onStrike?.(card,x,y)
        if(steel)this.emit('steel',plateEcho(card.range,card.bearing-this.p.yaw))
      }
      return true
    }
    return false
  }
  step(input,dt){
    const p=this.p
    tickCooldown(p,dt)
    p.flash=Math.max(0,p.flash-dt)
    this.hitTime=Math.max(0,this.hitTime-dt)
    if(p.reload)advanceReload(this,p,dt)
    p.aim=input.aim
    advanceSight(p,input,dt)
    if(shouldFire(p,input)){
      const first=this.rounds.length,shot=discharge(this,p)
      for(let i=first;i<this.rounds.length;i++)this.rounds[i].card=this.card
      if(shot&&p.ammo===0)this.reload()
    }
    p.trigger=input.fire
    let keep=0
    for(const shot of this.rounds){
      const {weapon,pos,velocity,card}=shot
      const next=flight(weapon,pos,velocity,dt,shot.wind)
      shot.age+=dt
      if(this.impact(shot,next))continue
      if(this.desert){
        if(next.y<=0||shot.age>=MAX_FLIGHT){
          if(Math.hypot(next.x,next.z)<card.distance)card.last={short:true}
          continue
        }
        if(Math.hypot(next.x,next.z)>yardLines.at(-1)*YARD)continue
      }else if(-next.z>=this.distance)continue
      shot.pos=next
      this.rounds[keep++]=shot
    }
    this.rounds.length=keep
  }
}
