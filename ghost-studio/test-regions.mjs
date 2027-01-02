import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {at,bearing,checkMission,dist,pos,World} from '../ridgeline/src/world.js'
import {EXFIL,Mission,neutral} from '../ridgeline/src/sim.js'
import {transferLimit} from '../ridgeline/src/network.js'
import {readMission,exportMission} from './src/files.js'
import {editorJSON} from '../ridgeline/src/editor-state.js'

const examples={country:'fallow-mill',forest:'timber-line',alpine:'high-divide',snow:'last-tram',desert:'salt-yard',
  industry:'foundry-row',tropical:'green-hollow',coast:'north-quay'}

for(const [region,slug] of Object.entries(examples)){
  test(slug+' deploys and a squad can reach every objective, interact and extract',()=>{
    const raw=readFileSync(new URL('./examples/'+slug+'.json',import.meta.url),'utf8')
    const draft=readMission(raw)
    assert.equal(draft.theater.region,region)
    assert.deepEqual(JSON.parse(exportMission(draft)),JSON.parse(raw))
    const map=checkMission(readMission(editorJSON(draft)))
    assert.ok(JSON.stringify(map).length<=transferLimit(map))
    const world=new World(map)
    assert.ok(world.clear(at(map,'alpha'),at(map,'extract'),.4))
    const s=new Mission(map,{squadRange:45}),p=s.players[0]
    assert.ok(s.order(0,0,'free'))
    const tick=n=>{for(let i=0;i<n&&s.status==='live';i++)s.step(1/30)}
    function walk(goal){
      let limit=1800
      while(dist(goal,p)>.16&&s.status==='live'){
        assert.ok(--limit>0,'Stopped at '+p.x+', '+p.z)
        s.inputs[0]={...neutral(),yaw:bearing(p,goal),z:1}
        tick(1)
      }
      s.inputs[0].z=0
    }
    if(slug==='salt-yard')tick(30) // Give the squad time to return fire at spawn.
    if(slug==='high-divide')tick(120)
    const sites=map.collectIntel?map.intel:[at(map,'prisoner')]
    for(const site of sites){
      walk(pos(site.x,site.z+(map.collectIntel?-1.5:1)))
      tick(55)
      assert.equal(s.nextInteraction(0)?.action,map.collectIntel?'intel':'vip')
      s.interact(0)
      tick(92)
    }
    assert.ok(s.saved)
    walk(s.extract)
    tick(195)
    assert.equal(s.status,'won')
    if(s.prisoner)assert.ok(dist(s.prisoner,s.extract)<EXFIL)
  })
}
