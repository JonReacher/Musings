import {playWorld} from '../../ridgeline/src/approach.js'
// One controlled branch through the actual operation. The host simulation
// owns progress, timing, interactions, movement, conditions and extraction.
// Retire hostile slots after deployment so combat cannot mask route issues.
import {bearing,dist,round} from '../../ridgeline/src/world.js'
import {Mission,neutral} from '../../ridgeline/src/sim.js'
import {checkpointDuty} from '../../ridgeline/src/operation.js'

const here=p=>({x:round(p.x),z:round(p.z)})
const tickRate=30

export function walk(source,{index=source?.deployment?.index||1,seed=source?.deployment?.seed,coop=false}={}){
  const start=performance.now(),selection={index,seed}
  const report={ok:false,mode:'controlled',threats:'disabled',...selection,coop,reached:[]}
  let sim,goal,stage,leader,waypoint
  function fail(reason,message){
    throw Object.assign(Error(message),{reason})
  }
  function active(){
    return sim.status==='live'&&stage===sim.operation.stage&&goal.active
  }
  function tick(){
    if(sim.time>=3600||performance.now()-start>60000)
      fail('timeout','Exceeded one simulated hour or 60 seconds of execution. Inspect the current leg.')
    sim.step(1/tickRate)
  }
  function approach(side){
    leader=sim.players[side]
    const route=sim.world.nav.path(leader,goal)
    if(!route.length)fail('no-route','No walking path from '+leader.name+' to '+goal.name+'. Check intervening walls or doors.')
    for(const point of route){
      waypoint=point
      let stalled=0
      while(active()&&dist(leader,point)>.09){
        const d=dist(leader,point)
        sim.inputs[side]={...neutral(),yaw:bearing(leader,point),z:Math.min(1,d*4),sprint:d>1}
        tick()
        stalled=dist(leader,point)<d-.001?0:stalled+1
        if(stalled>=tickRate)fail('blocked',leader.name+' stopped moving toward '+goal.name+'. Inspect clearance at the waypoint.')
      }
      if(!active())break
    }
    sim.inputs[side]=neutral()
    waypoint=null
  }

  try{
    if(source?.version!==5||!index)fail('selection','Select a version 5 operation numbered from 1. Classic has no stages.')
    const world=playWorld(source,selection,coop)
    sim=new Mission(world.map,{world,coop})
    const op=sim.operation
    report.name=op.name
    report.players=sim.players.length
    report.hostileSlots=sim.guards.length
    for(const guard of sim.guards)Object.assign(guard,{hp:0,dead:true,waiting:false})
    if(sim.forces){
      sim.forces.locals.length=0
      sim.forces.fields.length=0
      for(const pool of sim.forces.groups){pool.pending=0;pool.opening=false}
    }
    // A Story battlefield can replace retired guards and fire on the
    // walking route. Stand down its support in this test simulation only.
    if(sim.territory||sim.forces){
      if(sim.territory)sim.territory.reserves[1]=0
      if(sim.battlefield.openingRetry)sim.battlefield.openingRetry[1]=Infinity
      sim.battlefield.batteries.length=0
      sim.battlefield.vehicles.length=0
      sim.world.setJeeps(sim.jeeps)
    }
    let turn=0
    while(sim.status==='live'){
      stage=op.stage
      const goals=op.stages[stage].goals
      // Bonuses expire when required tasks finish. The engine exposes only
      // unlocked tasks and advances Any as soon as one required task succeeds.
      goal=goals.find(g=>g.active&&g.optional)??goals.find(g=>g.active)
      if(!goal)fail('inactive','No unlocked objective in stage '+(stage+1)+'. Check task prerequisites.')
      const side=turn++%sim.players.length
      leader=sim.players[side]
      // Use the normal command path. A second leader can also cover the
      // checkpoint, so leave them in place when alternating co-op turns.
      if(goal.holdPoint){
        const post=goals[goal.after-1]
        if(!sim.order(side,1,'move',post))fail('order','Cannot send a pair to '+post.name+'.')
      }
      if(goal.kind!=='survive')approach(side)
      if(!active())continue // Squadmates can complete an objective on the way.
      if(goal.kind==='search'||goal.kind==='disable'){
        if(goal.holdPoint)while(active()&&checkpointDuty(sim,goal,leader).blocked)tick()
        if(sim.nextInteraction(side)?.goal!==goal)
          fail('interaction','No interaction at '+goal.name+'. Check the marker and sight line.')
        sim.interact(side)
        if(goal.side!==side)fail('interaction','Could not start '+goal.name+'.')
      }
      if(goal.kind==='extract'&&coop)approach(1-side)
      for(let i=0;i<tickRate*(goal.seconds+1)&&active();i++)tick()
      if(goal.holdPoint)sim.order(side,1,'follow')
      if(active())fail('stalled','No completion at '+goal.name+'. Inspect the objective or extraction zone.')
      if(goal.kind==='disable'&&goal.done&&sim.vehicles[goal.vehicle]?.integrity!==0)
        fail('vehicle','The target is still operational after sabotage.')
    }
    report.reason=op.reason
    report.ok=sim.status==='won'
  }catch(e){
    report.reason=e.reason??(sim?'simulation':'deployment')
    report.error=e.message
    if(e.point)report.blocked=here(e.point)
  }
  if(sim){
    report.seconds=round(sim.time)
    report.bonuses=sim.operation.bonus
    for(const [i,s] of sim.operation.stages.entries())for(const g of s.goals)if(g.done)
      report.reached.push({stage:i+1,code:g.code,kind:g.kind,name:g.name})
    if(!report.ok&&goal)report.blocked={stage:stage+1,goal:goal.name,leader:leader.name,
      ...here(leader),target:here(goal),...(waypoint?{waypoint:here(waypoint)}:{})}
  }
  report.ms=round(performance.now()-start)
  return report
}
