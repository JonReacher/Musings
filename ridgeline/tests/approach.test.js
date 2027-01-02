import test from 'node:test'
import assert from 'node:assert/strict'
import {playWorld} from '../src/approach.js'
import {at,dist,emptyMap,item} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {ENEMY_RANGE} from '../src/engagement.js'

test('both squads start clear of exposed sentries on sparse fields without editing the source',()=>{
  const map={...emptyMap(),version:2,landform:{size:320,base:'flat',seed:51,relief:100}}
  map.items.push(item('guard',0,22,2))
  const saved=structuredClone(map)
  const w=playWorld(map,undefined,true)
  assert.deepEqual(map,saved)
  assert.deepEqual(playWorld(map,undefined,true).map,w.map)
  const s=new Mission(w.map,{world:w,coop:true})
  for(const u of s.friendlies){
    assert(dist(u,s.guards[0])>ENEMY_RANGE)
    assert(!w.blocked(u.x,u.z,.36))
    assert(w.nav.reachable(u,at(map,'prisoner')))
  }
  const rocks=w.solids.filter(o=>o.k==='rock'&&o.h>1.2)
  assert(rocks.length>=3)
  for(let i=0;i<150;i++)s.step(1/30)
  assert(!s.seen)
})
