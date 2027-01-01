import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {bearing,checkMission,dist,point,pos} from '../ridgeline/src/world.js'
import {Mission,movePlayer,neutral} from '../ridgeline/src/sim.js'
import {driveJeep} from '../ridgeline/src/jeeps.js'
import {parkedJeep} from '../ridgeline/src/jeep-layout.js'
import {transferLimit} from '../ridgeline/src/network.js'
import {missionChoice,roster,rosterOptions,selectedMap} from '../ridgeline/src/roster.js'
import {assetGroups} from './src/editing.js'
import {readMission} from './src/files.js'

const file=name=>readFileSync(new URL('./examples/karska-basin-xl/'+name+'.json',import.meta.url),'utf8')
const source=readMission(file('karska-basin-xl'))
const recipe=JSON.parse(file('recipe'))
const centers=['drevna','ravna','karska','lazovo','veznik'].map(k=>pos(...recipe.landmarks[k]))
const counts=points=>centers.map(c=>points.filter(p=>dist(c,p)<110).length)
const classic=new Mission(source,{selection:{...source.deployment,index:0},coop:true})

test('Commander ships the same two XL scenarios as Studio and selects them independently of saved maps',()=>{
  const runtime=JSON.parse(readFileSync(new URL('../ridgeline/missions/karska-basin-xl.json',import.meta.url),'utf8'))
  assert.ok(isDeepStrictEqual(runtime,JSON.parse(JSON.stringify(checkMission(source)))),'Commander mission is out of sync with Studio')
  assert.equal(runtime.operations.length,2)
  assert.ok(JSON.stringify(runtime).length<=transferLimit(runtime))
  const app={roster:roster([runtime]),choice:missionChoice('roster0'),library:[]}
  assert.match(rosterOptions(app,true),/Karska Basin XL · Campaign/)
  assert.equal(selectedMap(app).name,source.name)
  assert.equal(selectedMap(app).operations[selectedMap(app).deployment.index-1].name,'The Sixth Driver')
})

test('XL preserves all three classic cases and adds two different village layouts',()=>{
  assert.equal(classic.world.bound,500)
  assert.equal(source.deployment.index,1)
  assert.deepEqual(counts(classic.intel),[1,0,1,0,1])
  assert.equal(classic.map.rooms.length,88)
  const buildings=i=>classic.map.rooms.filter(o=>dist(o,centers[i])<110).map(o=>o.k)
  assert.equal(buildings(1).length,17)
  assert.ok(buildings(1).includes('churchHit'))
  assert.equal(buildings(3).length,18)
  assert.ok(buildings(3).includes('bodega'))
  const boards=source.items.map(o=>o.board)
  for(const name of ['CP 01','CP 02','CP 03','CP 04'])assert.ok(boards.includes(name))
  assert.equal(transferLimit(source),330000)
})

test('Both squads have a route to every entrance and can walk through each door in both directions',()=>{
  const {world,map,players}=classic
  const solids=assetGroups.find(([name])=>name==='Solid buildings')[1]
  assert.deepEqual(map.items.filter(o=>solids.includes(o.k)),[])
  let count=0
  for(const room of map.rooms){
    assert.ok(room.plan.doors.length,room.k)
    for(const {x,z,dx,dz} of room.plan.doors){
      const outside=pos(x+dx*5,z+dz*5),inside=pos(x-dx,z-dz)
      const label=room.k+' door '+[x,z]
      for(const leader of players){
        assert.ok(world.nav.reachable(leader,outside),label)
        const walker={...leader,...outside}
        for(const target of [inside,outside]){
          const input={...neutral(),yaw:bearing(walker,target),z:1}
          for(let i=0;i<100&&dist(walker,target)>.1;i++)movePlayer(world,walker,input,1/30)
          assert.ok(dist(walker,target)<=.1,label)
          assert.equal(world.roomAt(walker.x,walker.z)===room,target===inside,label)
        }
      }
      count++
    }
  }
  assert.equal(count,214)
})

test('Checkpoint approaches and detours leave a driveable lane',()=>{
  const {map,world}=classic
  const sim={world,map,jeeps:world.resetJeeps(true),units:[]}
  const roads=Object.keys(recipe.roads)
  for(const [i,road] of map.roads.entries()){
    if(i<roads.indexOf('westSpur')&&!['millLane','radioRoad'].includes(roads[i]))continue
    for(let j=1;j<road.length;j++){
      const a=road[j-1],b=road[j],yaw=bearing(a,b),length=dist(a,b)
      for(let t=0;t<length;t+=.5){
        const p=point(a,yaw,t)
        // The vehicle footprint must stay inside the theater.
        if(Math.max(Math.abs(p.x),Math.abs(p.z))>world.bound-3)continue
        const v={...parkedJeep(200),...p,yaw,speed:5}
        driveJeep(sim,v,{x:0,z:.32},1/30,true)
        assert.ok(v.speed>0,roads[i]+' blocked at '+[p.x,p.z])
      }
    }
  }
})

for(const [i,op] of source.operations.entries())test(op.name+' has eight indoor files, three sight lines and two counterattacks',()=>{
  const sim=new Mission(source,{selection:{...source.deployment,index:i+1}})
  const {world,map,operation,guards}=sim
  const goals=operation.stages.flatMap(s=>s.goals),searches=goals.filter(g=>g.kind==='search')
  assert.deepEqual(counts(searches),[1,1,2,2,2])
  assert.equal(goals.filter(g=>g.holdPoint).length,2)
  const offices=new Set()
  for(const g of searches){
    const room=world.roomAt(g.x,g.z)
    assert.ok(room&&map.items.some(o=>o.k==='desk'&&o.code===g.code&&dist(o,g)<3.35&&world.roomAt(o.x,o.z)===room),g.name)
    if(op.story)assert.ok(g.intel?.text,g.name)
    offices.add(room)
  }
  assert.equal(offices.size,8)
  assert.deepEqual(counts(guards.filter(u=>u.hp>0)),[5,5,4,3,3])
  assert.deepEqual(counts(guards),[5,7,5,8,5])
  assert.equal(guards.filter(g=>dist(g,sim.extract)<75).length,2)
  assert.equal(guards.filter(g=>g.waiting).length,12)
  assert.deepEqual(operation.posts.filter(p=>p.trigger==='secure').map(p=>p.stage),[2,5])
  const snipers=guards.filter(g=>g.primary.id==='svd')
  assert.deepEqual(counts(snipers),[0,1,0,1,1])
  for(const guard of snipers){
    // Test the actual sight check, including the Veznik reserve slot.
    const target=point(guard,guard.heading,54)
    assert.ok(!world.blocked(target.x,target.z,.4))
    Object.assign(guard,{hp:60,waiting:false,dead:false})
    Object.assign(sim.players[0],target)
    sim.perceive(guard,.001)
    assert.ok(guard.sighted,'Obstructed SVD at '+[guard.x,guard.z])
  }
})
