import assert from 'node:assert/strict'
import test from 'node:test'
import {infernoMap} from '../src/inferno/map.js'
import {at,bearing,checkMission,dist,pos,World} from '../src/world.js'
import {Mission} from '../src/sim.js'

test('Both overlooks see the crossing and all three fronts have open approaches',()=>{
  const map=infernoMap(),world=new World(map)
  const {points,bases}=map.battlefield
  for(const side of ['alpha','bravo']){
    const start=at(map,side)
    assert.equal(start.heading,0)
    for(const front of points){
      assert(world.height(start.x,start.z)>world.height(front.x,front.z)+4)
      assert(world.visible(start,front,1.05,1.05),side+' cannot see '+front.name)
    }
  }
  for(const base of bases)for(const front of points){
    assert(!world.blocked(base.x,base.z))
    assert(!world.blocked(front.x,front.z))
    assert(world.nav.path(base,front).length)
  }
  for(const lane of [-12,12])for(let x=lane-3;x<=lane+3;x+=.5){
    assert(world.clear(pos(x,-40),pos(x,40)),'Obstructed vehicle approach at x='+x)
  }
})

test('Ash Crossing geometry plays through with ordinary version 4 case and extraction rules',()=>{
  const {battlefield,...raw}=infernoMap()
  playCases(new Mission(checkMission(JSON.parse(JSON.stringify(raw)))))
})

test('all cases and extraction remain playable with both armies, barrages and secondary goals live',()=>{
  const sim=new Mission(checkMission(infernoMap()),{battleSeed:2})
  playCases(sim)
  assert.equal(sim.stats.shots,0)
  assert(sim.battlefield.stats.objectives.secured>0)
  assert(sim.battlefield.stats.objectives.lost>0)
  assert(sim.battlefield.stats.shots.every(n=>n>0))
})

function playCases(sim){
  const leader=sim.players[0],input=sim.inputs[0]
  const wait=n=>{for(let j=0;j<n;j++)sim.step(1/30)}
  function walk(stop){
    const route=sim.world.nav.path(leader,stop)
    assert(route.length)
    input.z=1
    for(const point of route){
      for(let n=0;n<700&&dist(leader,point)>.12;n++){
        input.yaw=bearing(leader,point)
        sim.step(1/30)
      }
      assert(dist(leader,point)<=.12)
    }
    input.z=0
    wait(120)
  }
  assert.equal(sim.intel.length,3)
  for(const site of sim.intel){
    // Face the case so a member of the trailing wedge can help copy it.
    walk(pos(site.x,site.z+2.5))
    walk(pos(site.x,site.z-1))
    assert.equal(sim.nextInteraction(0)?.action,'intel')
    sim.interact(0)
    wait(100)
    assert(site.done)
  }
  walk(sim.extract)
  assert.equal(sim.status,'won')
}
