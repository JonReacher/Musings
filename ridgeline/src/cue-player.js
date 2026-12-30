import {clamp,lerp,point,rng,TAU} from './world.js'
import {triggerEffect} from './studio-effects.js'

// Presentation runs off mission time. Never enqueue a simulation event,
// draw from Mission.random, or save these cursors in a checkpoint.
export const cueBudget=24
const persistent=new Set(['environment.power','environment.wreck','environment.structure','environment.smoke'])
const cycleSeed=(row,n)=>row.seed^Math.imul(n,0x85ebca6b)
function due(row,n){
  const {delay,interval,jitter}=row.cue
  if(!n)return delay
  if(!interval)return Infinity
  return delay+interval*(n+(jitter?rng(cycleSeed(row,n)^0x7e61)()*jitter/100:0))
}

// Jitter postpones each repeat within its own interval. A fresh guest or
// stage retry can seek directly to the current slot even hours into play.
function activation(row,now){
  const {cue}=row
  const cutoff=Math.min(cue.until||Infinity,now+1e-8)
  let n=cue.interval?Math.max(0,Math.floor((cutoff-cue.delay)/cue.interval)):0
  if(n>0&&due(row,n)>cutoff)n--
  const start=due(row,n)
  row.last=start
  row.next=due(row,n+1)
  if(cue.until&&row.next>cue.until)row.next=Infinity
  const random=rng(cycleSeed(row,n))
  if(random()*100>=cue.chance)return
  // Restore the remaining lifetime of a sustained site on a late join.
  // Skip old audio, flashes, falling flares and missed bursts entirely.
  const age=now-start
  if(age>.5){
    if(!persistent.has(cue.id)||cue.duration-age<.5)return
    return {record:{...cue,duration:cue.duration-age},random}
  }
  return {record:cue,random}
}

function origin(sim,side,cue,i,random){
  let {x,z}=cue
  switch(cue.mode){
    case 'path':{
      const u=cue.count===1?.5:i/(cue.count-1)
      x=lerp(x,cue.to.x,u);z=lerp(z,cue.to.z,u)
      break
    }
    case 'area':{
      const p=point(cue,random()*TAU,cue.spread*Math.sqrt(random()))
      const edge=sim.world.bound-1
      x=clamp(p.x,-edge,edge);z=clamp(p.z,-edge,edge)
      break
    }
    case 'global':({x,z}=sim.players[side]);break
    // Attached origins are resolved during map validation, before a
    // deployment can filter or reorder scenery.
  }
  return {x,z,y:sim.world.meshGround(x,z)+cue.height}
}

export class CuePlayer {
  constructor(sim){
    this.rows=[]
    this.cursor=this.played=0
    const time=sim.night?'night':'day'
    sim.map.studioEffects.cues.forEach((cue,i)=>{
      if(cue.disabled||cue.time!=='any'&&cue.time!==time)return
      this.rows.push({cue,seed:sim.map.seed^Math.imul(i+1,0x9e3779b9),last:null,next:cue.delay})
    })
  }
  frame({sim,side,view,sound}){
    if(sim.status!=='live')return
    const now=sim.time+1e-8
    let left=cueBudget
    // Keep all instances in a single activation together. Resume at the
    // deferred cue next frame to prevent rapid repeats starving later rows.
    for(let i=0;i<this.rows.length;i++){
      const row=this.rows[this.cursor],{cue}=row,count=cue.count??1
      if(now>=row.next&&left<count)break
      this.cursor=(this.cursor+1)%this.rows.length
      if(now<row.next)continue
      const active=activation(row,sim.time)
      if(!active)continue
      for(let k=0;k<count;k++){
        const at=origin(sim,side,cue,k,active.random)
        if(triggerEffect(view,sound,active.record,at))this.played++
      }
      left-=count
    }
  }
}
