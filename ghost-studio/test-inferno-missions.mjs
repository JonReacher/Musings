import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {open,produce,verify} from './headless/produce.mjs'
import {validate} from './headless/validate.mjs'
import {editorJSON} from '../ridgeline/src/editor-state.js'
import {Mission,neutral} from '../ridgeline/src/sim.js'
import {bearing,dist,deploymentWorld} from '../ridgeline/src/world.js'

const read=id=>readFileSync(new URL('./examples/inferno/'+id+'.json',import.meta.url),'utf8')
for(const id of ['ember-square','white-quay','last-bell']){
  test(id+' reproduces from its authoring recipe and passes co-op validation',()=>{
    const source=read(id),map=open(source)
    assert.equal(editorJSON(produce(JSON.parse(read(id+'.recipe'))).map),source)
    assert(verify(map).ok)
    const report=validate(map,{budget:{coop:true}})
    assert(report.ok,JSON.stringify(report.issues))
    assert.equal(report.warnings,0,JSON.stringify(report.issues))
    assert(map.studioEffects.cues.some(c=>c.trigger?.kind==='enter'))
    const world=deploymentWorld(map,undefined,true)
    const sim=new Mission(world.map,{world,coop:true,battleSeed:7})
    for(const p of sim.players){
      assert(world.nav.path(p,sim.prisoner).length)
      assert(world.nav.path(sim.prisoner,sim.extract).length)
    }
  })

  // Navigation supplies only waypoints. The live solo host owns movement,
  // squad fire, injuries, rescue, the scout's route and the extraction timer.
  test(id+' wins a live solo rescue through ordinary movement and interaction',()=>{
    const world=deploymentWorld(open(read(id)))
    const sim=new Mission(world.map,{world,battleSeed:7}),leader=sim.players[0]
    assert.ok(sim.order(0,0,'free'))
    function walk(goal,radius=.2){
      const path=world.nav.path(leader,goal)
      assert(path.length)
      for(const to of path){
        let n=0
        while(dist(leader,to)>.15&&dist(leader,goal)>radius&&sim.status==='live'){
          assert(++n<1200,'Stalled at '+JSON.stringify(to))
          sim.inputs[0]={...neutral(),z:1,yaw:bearing(leader,to)}
          sim.step(1/30)
        }
      }
      sim.inputs[0]=neutral()
    }
    walk(sim.prisoner,1.2)
    sim.interact(0)
    assert(sim.saved)
    walk(sim.extract)
    for(let i=0;i<420&&sim.status==='live';i++)sim.step(1/30)
    assert.equal(sim.status,'won')
    assert.equal(sim.stats.shots,0)
    if(id==='ember-square'){
      const {vehicles,impacts,shots,incidents}=sim.battlefield.stats
      assert(shots.every(n=>n>0))
      assert(vehicles.tank&&vehicles.mg&&vehicles.heli)
      assert(impacts.mortar&&impacts.artillery)
      assert(Object.keys(incidents).length)
    }else assert(sim.stats.alarms>0)
  })
}
