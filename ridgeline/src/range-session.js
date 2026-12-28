import {rng,lerp} from './world.js'
import {flight,trajectoryAt} from './trajectory.js'
import {countdown,beginReload,advanceReload,shouldFire,discharge} from './firing.js'

export const stations=[8,25,75,100,200]
export const paper=.72
// The lane walls and the hard floor supply the early reflections in the
// existing weapon mixer. There are no terrain, AI or network dependencies.
const gallery={
  height:()=>0,
  roadDistance:()=>0,
  trace:(_,q)=>Math.min(3.5/Math.abs(q.x),q.z>0?4/q.z:2)
}

// A supported weapon points at the centre of a fresh card. Hold the aim
// constant so swapping one part and replaying the same string isolates
// its effect. The random sequence belongs only to this local test.
export class RangeSession{
  constructor(gun,onEvent){
    this.gun=gun
    this.onEvent=onEvent
    this.world=gallery
    const p=this.p={id:0,x:0,z:0,ground:gallery.height,hp:60,side:0,role:'leader',kit:gun.pistol?'rifleman':gun.role,
      primary:gun.pistol?null:gun,sidearm:gun.pistol?gun:null,drawn:!!gun.pistol,
      yaw:0,pitch:0,moving:0,crouch:false,ammo:gun.mag,reserve:Infinity,burst:0,flash:0,reload:0,cool:0}
    this.units=this.players=[p]
    this.rounds=[]
    this.stats={shots:0,hits:0}
    this.holes=[]
    this.newCard(gun.power>=6?2:gun.power>1?1:0)
  }
  newCard(index=this.station){
    this.station=(index+stations.length)%stations.length
    this.distance=stations[this.station]
    this.center=trajectoryAt(this.gun,this.distance)
    this.rounds.length=this.holes.length=0
    this.stats.shots=this.stats.hits=0
    this.random=rng(710)
    this.hitTime=0
    this.revision=(this.revision||0)+1
  }
  emit(type,event){this.onEvent?.({type,...event})}
  reload(){beginReload(this,this.p)}
  step(input,dt){
    const p=this.p
    p.cool=countdown(p.cool,dt)
    p.flash=Math.max(0,p.flash-dt)
    this.hitTime=Math.max(0,this.hitTime-dt)
    if(p.reload)advanceReload(this,p,dt)
    p.aim=input.aim
    if(shouldFire(p,input)){
      const shot=discharge(this,p)
      if(shot&&p.ammo===0)this.reload()
    }
    p.trigger=input.fire
    // Keep actual in-flight time and gravity. Only the finite paper face
    // takes marks. Eight pellets can leave eight holes but score once.
    let keep=0
    for(const shot of this.rounds){
      const {weapon,pos,velocity}=shot
      const next=flight(weapon,pos,velocity,dt)
      if(-next.z<this.distance){shot.pos=next;this.rounds[keep++]=shot;continue}
      const t=(-this.distance-pos.z)/(next.z-pos.z)
      const x=lerp(pos.x,next.x,t),y=shot.start.y+weapon.sightHeight-lerp(pos.y,next.y,t)
      if(Math.abs(x)>paper||Math.abs(y)>paper)continue
      if(this.holes.length>=120)this.holes.shift()
      this.holes.push({x,y})
      this.revision++
      if(!shot.group?.hit){
        this.stats.hits++
        this.hitTime=.15
        if(shot.group)shot.group.hit=true
      }
    }
    this.rounds.length=keep
  }
}
