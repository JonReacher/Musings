import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bearing,checkMission,dist,pos,World} from '../ridgeline/src/world.js'
import {editorJSON} from '../ridgeline/src/editor-state.js'
import {EXFIL,Mission,neutral} from '../ridgeline/src/sim.js'
import {larkspurPass} from './examples/larkspur-pass/generate.mjs'
import {inspectSite} from './src/sites.js'
import {movableCover} from './src/population.js'
import {readMission} from './src/files.js'

const json=readFileSync(new URL('./examples/larkspur-pass/larkspur-pass.json',import.meta.url),'utf8')
const light=readFileSync(new URL('./examples/larkspur-pass/larkspur-pass-light.json',import.meta.url),'utf8')

test('older Larkspur drafts reopen with the standard environment and keep personal edits',()=>{
  for(const text of [json,light]){
    const draft=JSON.parse(text)
    draft.name='My valley'
    draft.environment.exposure=95
    const expected={...draft.environment}
    draft.environment.colorGrade='larkspur'
    const restored=readMission(JSON.stringify(draft))
    // The editor preserves unknown author metadata when exporting a file.
    // It must have no effect on the environment sent to either renderer.
    assert.equal(restored.name,draft.name)
    assert.deepEqual(restored.environment,expected)
    assert.deepEqual(checkMission(restored).environment,expected)
  }
})

test('Larkspur Pass reproduces exactly with independent batches, walkable doors and valid patrols',()=>{
  assert.equal(editorJSON(larkspurPass()),json.trim())
  const editable=readMission(json),map=checkMission(editable),world=new World(map)
  assert.equal(movableCover(editable).size,422+290+83)
  assert.deepEqual(map.landform.waterBodies.map(p=>p.kind),['lake','creek','pond'])
  assert.deepEqual(map.landform.grassZones.map(p=>p.density),[0,150])
  for(const [index,o] of map.items.entries()){
    if(o.plan){
      const site=inspectSite(map,o,index)
      assert.equal(site.conflicts.length,0)
      assert.ok(!site.doors.some(d=>d.blocked),'Blocked '+o.k+' entrance')
    }
    if(o.to)assert.ok(world.nav.path(o,o.to).length)
  }
})

test('the lighter copy only thins the undergrowth and grass',()=>{
  assert.equal(editorJSON(larkspurPass({light:true})),light.trim())
  const a=checkMission(JSON.parse(json)),b=checkMission(JSON.parse(light))
  const kept=map=>map.items.filter(o=>o.k!=='reeds'&&o.k!=='bush')
  assert.equal(b.items.length,a.items.length-220)
  assert.deepEqual(kept(a),kept(b))
  assert.deepEqual(a.roads,b.roads)
  assert.deepEqual(a.landform.waterBodies,b.landform.waterBodies)
  assert.deepEqual(a.landform.edits,b.landform.edits)
  assert.equal(b.landform.grassDensity,75)
  assert.deepEqual(b.landform.grassZones.map(p=>p.density),[0,100])
})

// Walk the route once in isolation, then on the shipped map with ordinary
// squad AI, guards and patrols. The leaders never shoot. Use the in-game
// 100 m Squad skill range and issue Weapons free for the long village road.
for(const [side,name] of ['Alpha','Bravo'].entries())for(const night of [false,true]){
  const route=name+' follows the lake road and frees the scout in Larkspur Pass by '+(night?'night':'day')
  for(const live of [false,true])test(route+(live?' under fire':' on a clear route'),()=>{
    const map=checkMission(JSON.parse(json))
    if(!live)map.items=map.items.filter(o=>o.k!=='patrol'&&o.k!=='guard')
    const sim=new Mission(map,{coop:!!side,night,difficulty:'regular',squadRange:100})
    assert.equal(sim.guards.length,live?9:0)
    assert.ok(sim.teams.flat().every(o=>o.roe==='hold'))
    if(live)assert.ok(sim.order(side,0,'free'))
    const player=sim.players[side]
    const tick=count=>{for(let i=0;i<count&&sim.status==='live';i++)sim.step(1/30)}
    function walk(goal){
      let budget=1200
      while(dist(goal,player)>.15&&sim.status==='live'){
        assert.ok(--budget>0,'Unable to reach '+JSON.stringify(goal))
        sim.inputs[side]={...neutral(),yaw:bearing(player,goal),z:1}
        tick(1)
      }
      sim.inputs[side].z=0
    }
    for(const p of map.roads[0].slice().reverse())if(p.z<=66&&p.z>=-91){
      walk(p)
      if(live&&side&&p.z===-10)tick(30) // Cover the long straight before advancing.
    }
    walk(pos(0,-105))
    walk(pos(8.35,-105))
    tick(60)
    assert.equal(sim.nextInteraction(side)?.action,'vip')
    sim.interact(side)
    tick(60)
    assert.ok(sim.saved)
    for(const p of [pos(0,-105),pos(0,-122),pos(2,-133),sim.extract])walk(p)
    tick(150)
    assert.equal(sim.status,'won')
    assert.equal(sim.stats.shots,0)
    assert.ok(dist(sim.prisoner,sim.extract)<EXFIL)
    if(live)assert.ok(sim.stats.alarms>0&&sim.stats.neutralized>0)
  })
}
