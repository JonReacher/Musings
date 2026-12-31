import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission,neutral} from '../src/sim.js'
import {actors,at,bearing,dist} from '../src/world.js'
import {siestaMap} from '../src/siesta.js'

// Keep the actual walls, doorways and furniture, with no combat distractions.
function approach(index,coop=false){
  const map=siestaMap(),site=map.intel[index]
  map.items=map.items.filter(o=>!actors.includes(o.k))
  Object.assign(at(map,'alpha'),{x:site.x,z:site.z+9,heading:0})
  return new Mission(map,{coop})
}

function waitFor(s,condition,reason){
  for(let i=0;i<450&&!condition();i++)s.step(1/30)
  assert(condition(),reason)
}

function walk(s,to){
  const p=s.players[0],path=s.world.nav.path(p,to)
  assert(path.length)
  for(const q of path){
    for(let i=0;i<300&&dist(p,q)>.02;i++){
      s.inputs[0]={...neutral(),yaw:bearing(p,q),z:Math.min(1,dist(p,q)*5)}
      s.step(1/30)
    }
    assert(dist(p,q)<=.02)
  }
  s.inputs[0]=neutral()
}

test('The whole squad can follow through every village door in both directions',()=>{
  const map=siestaMap(),lead=at(map,'alpha')
  map.items=map.items.filter(o=>!actors.includes(o.k))
  for(const room of map.rooms)for(const d of room.plan.doors){
    const label=room.k+' at '+d.x+', '+d.z
    const outside=(along,across=0)=>({
      x:d.x+d.dx*along-d.dz*across,z:d.z+d.dz*along+d.dx*across
    })
    const heading=Math.atan2(-d.dx,d.dz)
    Object.assign(lead,outside(2.1),{heading})
    const s=new Mission(map),inside=u=>s.world.roomAt(u.x,u.z)===room
    // Start in two rows between the leader and the threshold. Use the
    // normal Follow order to cross, turn around and come back out.
    for(const [i,u] of s.squads[0].entries()){
      const spot=outside(i<2?.78:1.56,i%2?.58:-.58)
      assert(!s.world.blocked(spot.x,spot.z),label+' approach')
      Object.assign(u,spot,{home:{...spot}})
    }
    assert(!s.friendlies.some(inside),label+' start')
    walk(s,room)
    waitFor(s,()=>s.friendlies.every(inside),label+' entry')
    walk(s,lead)
    s.inputs[0].yaw=heading
    waitFor(s,()=>!s.friendlies.some(inside),label+' exit')
  }
})

test('Follow brings all four inside every intel room and keeps outdoor orders intact',()=>{
  for(const [i,formation] of ['wedge','column','line'].entries()){
    const s=approach(i),site=s.intel[i],squad=s.squads[0],p=s.players[0]
    const room=s.world.roomAt(site.x,site.z)
    assert(room)
    const inside=a=>s.world.roomAt(a.x,a.z)===room
    assert(s.friendlies.every(a=>!inside(a)))
    assert(s.order(0,0,formation))
    assert(s.order(0,0,'spread'))
    const spacing=s.teams[0][0].spacing
    walk(s,site)
    const ready=a=>inside(a)&&dist(a,site)<3.35&&s.world.clear(a,p,.1)
    waitFor(s,()=>squad.every(ready),site.name+' entry')
    assert.equal(s.nextInteraction(0)?.action,'intel')
    s.interact(0)
    waitFor(s,()=>site.done,site.name+' copy')
    walk(s,p.home)
    waitFor(s,()=>squad.every(a=>!inside(a)),site.name+' exit')
    for(const pair of s.teams[0]){
      assert.equal(pair.formation,formation)
      assert.equal(pair.spacing,spacing)
    }
  }
})

test('A final Recon pin sends either pair through the door while the other holds outside',()=>{
  for(let i=0;i<3;i++)for(const group of [1,2]){
    const s=approach(i),site=s.intel[i]
    const room=s.world.roomAt(site.x,site.z)
    assert(room)
    assert(s.order(0,0,'hold'))
    assert(s.order(0,group,'recon',site))
    assert(s.order(0,group,'moveRoute'))
    waitFor(s,()=>site.done,site.name+' pair '+group+' search')
    for(const a of s.squads[0]){
      const inside=s.world.roomAt(a.x,a.z)===room
      assert.equal(inside,Math.floor(a.slot/2)+1===group,a.name)
    }
  }
})

test('A co-op case needs both soldiers on final Recon and stops if either is recalled',()=>{
  const s=approach(0,true),site=s.intel[0]
  const send=group=>{
    assert(s.order(0,group,'recon',site))
    assert(s.order(0,group,'moveRoute'))
  }
  assert(s.order(0,0,'hold'))
  // Pike is already at the case, but has no Recon order.
  Object.assign(s.squads[0][1],{x:site.x+.9,z:site.z+.8})
  send(1)
  waitFor(s,()=>s.teams[0][0].mode==='recon','Vega arrived')
  assert(!site.search&&!site.done)
  assert(s.events.some(e=>e.type==='msg'&&e.text.includes('Send Pike')))
  send(2)
  waitFor(s,()=>site.search?.elapsed>.5,'Pike joined the search')
  assert.equal(site.search.pair,0)
  assert(s.order(0,2,'hold'))
  s.step(1/30)
  assert(!site.search&&!site.done)
  send(2)
  waitFor(s,()=>site.done,'Both soldiers finished copying')
})

test('A pair can round the Hacienda counter and return through the same aisle',()=>{
  const s=approach(0),outside=s.players[0],pair=s.squads[0].slice(0,2)
  // Behind the counter the floor fits a soldier, but its grid cells are
  // disconnected from the cells that lead to the front door.
  const counter={x:-43,z:.7}
  assert(!s.world.clear(outside,counter,.35))
  for(const goal of [counter,outside]){
    const path=s.world.nav.path(pair[0],goal)
    assert(path.length)
    for(const [i,q] of path.entries())assert(s.world.clear(path[i-1]||pair[0],q,.35))
    assert(s.order(0,1,'move',goal))
    waitFor(s,()=>s.teams[0][0].mode==='hold','Return from the aisle')
    assert(pair.every(a=>dist(a,goal)<2.1))
  }
})

test('A lone soldier reaching the case calls for the second member and keeps watch',()=>{
  const s=approach(0),site=s.intel[0],a=s.squads[0][1]
  a.hp=0;a.dead=true
  assert(s.order(0,1,'recon',site))
  assert(s.order(0,1,'moveRoute'))
  waitFor(s,()=>s.teams[0][0].mode==='recon','solo arrival')
  assert(!site.search&&!site.done)
  assert(s.events.some(e=>e.type==='msg'&&e.text.includes('Send another pair')))
})
