// Scripted stick inputs at 30 Hz against the unmodified live simulation.
// The native WebRTC test also uses these waypoints and input helpers.
import assert from 'node:assert/strict'
import {bearing,clamp,diff,dist,pos,round} from '../src/world.js'
import {Mission,neutral} from '../src/sim.js'

export const approach=[pos(0,400),pos(0,372),pos(-30,336),pos(-65,315),pos(-84,275),
  pos(-84,232),pos(-72,194),pos(-72,162),pos(-72,132)]
export function steer(v,target){
  return {...neutral(),x:clamp(2*diff(bearing(v,target),v.yaw),-1,1),z:1}
}
export function walker(sim,side){
  let goal,route
  return target=>{
    const p=sim.players[side]
    if(target!==goal){
      goal=target
      route=sim.world.nav.path(p,target)
      assert.ok(route.length,'No walking path')
    }
    while(route.length&&dist(p,route[0])<.09)route.shift()
    if(!route.length)return neutral()
    const d=dist(p,route[0])
    return {...neutral(),yaw:bearing(p,route[0]),z:Math.min(1,d*4),sprint:d>1}
  }
}

// West bypass with weapons held. East fork with a voluntary push on Machine Works.
// --resolve also lets the armies finish, before search and after it respectively.
function run(map,seed,help,resolve){
  const sim=new Mission(map,{selection:{index:1,seed}})
  const v=sim.jeeps[0],navigate=walker(sim,0),side=help?1:-1
  const goal=sim.operation.stages[0].goals.find(g=>!g.optional)
  function until(done,input=neutral,seconds=120){
    const deadline=sim.time+seconds
    while(!done()){
      assert.equal(sim.status,'live')
      assert.ok(sim.time<deadline,'Route stalled after '+round(sim.time)+' s')
      sim.inputs[0]=input()
      sim.step(1/30)
    }
  }
  const walk=p=>until(()=>dist(sim.players[0],p)<1,()=>navigate(p))
  const waitForBattle=()=>{
    until(()=>sim.territory.outcome,neutral,2400)
    assert.equal(sim.status,'live')
    assert.ok(sim.notebook.some(e=>e.radio===sim.territory.outcome))
  }

  until(()=>sim.nextInteraction(0)?.action==='drive',()=>({...neutral(),z:1,yaw:bearing(sim.players[0],v)}),5)
  sim.interact(0)
  assert.ok(sim.friendlies.every(u=>u.transport===v.id))
  for(const {x,z} of approach){
    const target=pos(-side*x,z)
    until(()=>dist(v,target)<5||v.side<0,()=>steer(v,target),10)
    // A hit on the east road can force the crew out. Treat casualties
    // and reboard before sending more steering inputs to the driver.
    if(v.side<0){
      assert.ok(help,'The western bypass should avoid contact')
      sim.order(0,0,'help')
      until(()=>sim.friendlies.every(u=>u.hp||u.dead),
        ()=>({...neutral(),crouch:true,revive:sim.nextInteraction(0)?.u?.id}),25)
      sim.order(0,0,'follow')
      until(()=>sim.nextInteraction(0)?.action==='drive',()=>navigate(v),6)
      sim.interact(0)
      assert.equal(sim.players[0].transport,v.id)
      until(()=>dist(v,target)<5,()=>steer(v,target),10)
    }
  }
  until(()=>!v.speed)
  sim.interact(0)
  assert.ok(sim.players[0].transport==null&&v.travel>300)
  if(help){
    sim.order(0,0,'push',sim.battlefield.points[2])
    const leave=sim.time+25
    until(()=>sim.time>=leave)
  }else{
    sim.order(0,0,'silent')
    if(resolve)waitForBattle()
  }

  walk(pos(side*120,80))
  walk(goal)
  assert.equal(sim.nextInteraction(0)?.goal,goal)
  sim.interact(0)
  until(()=>goal.done,neutral,goal.seconds+1)
  assert.ok(sim.saved&&sim.status==='live')
  const entries=sim.notebook.filter(e=>e.kind==='Required intelligence')
  assert.deepEqual(entries.map(e=>e.text),[goal.intel.text])
  assert.ok(sim.notebook.some(e=>e.radio==='recovered'))
  if(help)sim.order(0,0,'follow')
  walk(pos(side*120,-80))
  walk(pos(side*165,-165))
  walk(pos(side*155,-350))
  if(help&&resolve)waitForBattle()
  walk(sim.extract)
  until(()=>sim.status==='won',neutral,10)
  const {report,outcome}=sim.territory
  assert.equal(report.presence[0]>0,help)
  assert.equal(sim.stats.neutralized>0,help)
  console.log({seed,help,drove:round(v.travel),ringSeconds:round(report.presence[0]),kills:sim.stats.neutralized,
    radio:sim.notebook.filter(e=>e.radio).map(e=>[e.radio,e.time]),battle:outcome??'active',recovery:entries[0].time,won:round(sim.time)})
}

if(import.meta.main){
  const {default:map}=await import('../missions/cinder-story.json',{with:{type:'json'}})
  const resolve=process.argv.includes('--resolve')
  run(map,1,false,resolve)
  run(map,11,true,resolve)
}
