import {clamp,dist2,lerp,point,rng,TAU} from './world.js'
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

// Coalesce simultaneous notifications into one activation per cue. Only
// the legacy host emits infantry and territory events. Explicit groups
// activate progressively, so both peers observe the same slot changes.
function signals(state,sim,side,events){
  const b=sim.battlefield,level=b?.director?.artillery??0
  const initial=!state.seen,opening=initial&&sim.time<=.5
  const s={capture:0,loss:0,level,previous:initial&&!opening?level:state.level,opening}
  function territory(point,f,previous){
    if(f===0&&previous!==0)s.capture|=1<<point
    if(f===1&&previous===0)s.loss|=1<<point
  }
  for(const e of events){
    if(e.type==='alarm')s.alarm=true
    if(e.type==='blast'&&(e.kind==='truck'||e.kind==='armor'))s.destroyed=true
    if(e.type!=='battle')continue
    if(e.event==='vehicle.loss')s.destroyed=true
    if(e.event==='barrage.impact')s.impact=true
    if(e.event==='infantry.wave')s.wave=true
    if(e.event==='position.taken')territory(e.point,e.f,e.previous)
  }
  if(b&&(side===1||sim.map?.forces)){
    for(const [i,p] of b.points.entries()){
      if(!initial)territory(i,p.owner,state.owners[i])
      state.owners[i]=p.owner
    }
    for(const [i,u] of b.units.entries()){
      if(!initial&&u.hp>0&&!state.alive[i])s.wave=true
      state.alive[i]=u.hp>0
    }
  }
  state.level=level
  state.seen=true
  return s
}

function observe(row,s,listener,now){
  const {cue}=row,{kind,point,radius,threshold}=cue.trigger
  let match=s[kind]
  if(kind==='enter'){
    const inside=dist2(listener,cue)<=radius*radius
    match=inside&&(row.inside===false||s.opening)
    row.inside=inside
  }
  if(kind==='threshold')match=s.previous<threshold&&s.level>=threshold
  if((kind==='capture'||kind==='loss')&&point!==undefined)match=match&(1<<point)
  if(!match||now+1e-8<row.next||cue.until&&now>cue.until+1e-8)return
  // Delay and stop are round times. Interval is a refractory period.
  // A missed probability roll consumes one eligible event too.
  const seed=cycleSeed(row,row.attempts++)
  row.last=now
  row.next=cue.interval?now+cue.interval*(1+rng(seed^0x7e61)()*cue.jitter/100):Infinity
  const random=rng(seed)
  if(random()*100<cue.chance)row.pending={record:cue,random,at:now}
}

export class CuePlayer {
  constructor(sim){
    this.rows=[]
    this.cursor=this.played=0
    const time=sim.night?'night':'day'
    sim.map.studioEffects.cues.forEach((cue,i)=>{
      if(cue.disabled||cue.time!=='any'&&cue.time!==time)return
      this.rows.push({cue,seed:sim.map.seed^Math.imul(i+1,0x9e3779b9),last:null,next:cue.delay,attempts:0})
    })
    this.watching=this.rows.filter(r=>r.cue.trigger)
    if(this.watching.length)this.state={level:0,owners:[],alive:[]}
  }
  frame({sim,side,view,sound},events=[]){
    if(sim.status!=='live')return
    const now=sim.time+1e-8
    if(this.state){
      const s=signals(this.state,sim,side,events)
      for(const row of this.watching)observe(row,s,sim.players[side],sim.time)
    }
    let left=cueBudget
    // Keep all instances in a single activation together. Resume at the
    // deferred cue next frame to prevent rapid repeats starving later rows.
    for(let i=0;i<this.rows.length;i++){
      const row=this.rows[this.cursor],{cue}=row,count=cue.count??1
      const ready=cue.trigger?row.pending:now>=row.next
      if(ready&&left<count)break
      this.cursor=(this.cursor+1)%this.rows.length
      if(!ready)continue
      const active=cue.trigger?row.pending:activation(row,sim.time)
      row.pending=null
      if(!active||cue.trigger&&sim.time-active.at>.5)continue
      for(let k=0;k<count;k++){
        const at=origin(sim,side,cue,k,active.random)
        if(triggerEffect(view,sound,active.record,at))this.played++
      }
      left-=count
    }
  }
}
