import test from 'node:test'
import assert from 'node:assert/strict'
import {BOUND,GRID,MAX_GUARDS,LEGACY_ITEMS,World,at,checkMission,defaultMap,dist2,emptyMap,height,heightRows,item,pos,rng,roadDist} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {mapStatus} from '../src/editor-state.js'
import {stressMap} from './stress-map.js'

test('navigation mask matches padded collision at every cell, including strict and clipped boundaries',()=>{
  const edges=emptyMap()
  edges.items.push(item('barn',79,-79,1,2),item('rock',-79,79,0,1.5),
    item('wall',.1,.81),item('cabin',-11.9,-12.1,1),item('fence',4.63,-5.1,1))
  for(const map of [edges,defaultMap(),stressMap()]){
    const w=new World(map)
    for(let z=0;z<GRID;z++)for(let x=0;x<GRID;x++){
      const blocked=w.blocked(x-BOUND+.5,z-BOUND+.5,.4)
      assert.equal(w.nav.mask[z*GRID+x],Number(blocked))
    }
  }
})

test('local brush, trail and visibility queries agree with full distance and nearest-hit tests',()=>{
  const map=stressMap()
  map.roads[0]=[pos(-96,-96),pos(96,96),pos(96,96)]
  const w=new World(map),random=rng(178)
  for(let i=0;i<2000;i++){
    const a=i<20?pos(-80+i*8,0):pos(random()*160-80,random()*160-80)
    const b=pos(random()*160-80,random()*160-80)
    assert.equal(w.brush(a),w.bushes.some(o=>dist2(a,o)<(1.55*o.s)**2))
    assert.equal(w.roadDistance(a.x,a.z),Math.min(5,roadDist(map.roads,a.x,a.z)))
    assert.equal(w.clear(a,b),w.trace(a,b,null,null,.385)>1)
    assert.equal(w.visible(a,b),w.trace(a,b,height(a.x,a.z)+1.55,height(b.x,b.z)+1.31,0,true)>1)
  }
})

test('reachability cannot wrap at the edge or cut across blocked diagonals',()=>{
  const map=emptyMap()
  for(let z=-78;z<=78;z+=6)map.items.push(item('wall',0,z,1))
  const guard={...item('patrol',-12,-30),to:pos(12,-30)}
  map.items.push(guard)
  const status=mapStatus(map)
  assert.equal(status.ok,false)
  assert.equal(status.point,guard.to)
  assert.match(status.message,/patrol cannot reach/)
  assert.deepEqual(new World(map).nav.path(guard,guard.to),[])

  const boxed=emptyMap(),from=pos(.5,.5),to=pos(5.5,5.5)
  for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0]])boxed.items.push(item('fir',from.x+dx,from.z+dz))
  assert.equal(new World(boxed).nav.reachable(from,to),false)
  boxed.items.pop()
  assert.ok(new World(boxed).nav.path(from,to).length>0)
})

test('route tie order remains deterministic through repeated searches and waypoint edits',()=>{
  const map=emptyMap()
  map.items.push(item('cabin',0,0))
  const nav=new World(map).nav
  const a=pos(0,10),b=pos(0,-10),expected=[pos(4.5,3.5),pos(4.5,-3.5),b]
  const first=nav.path(a,b)
  assert.deepEqual(first,expected)
  first.shift();first[0].x=0
  for(let x=-8;x<=8;x++)nav.path(pos(x,-11),pos(-x,11))
  assert.deepEqual(nav.path(a,b),expected)
})

test('the editor stress fixture validates and plays with all patrols and both squads',()=>{
  const m=checkMission(stressMap())
  assert.equal(m.items.length,LEGACY_ITEMS)
  assert.equal(m.roads.flat().length,240)
  const sim=new Mission(m,{coop:true})
  assert.equal(sim.guards.length,MAX_GUARDS)
  assert.equal(sim.friendlies.length,10)
  for(const k of ['alpha','bravo','extract'])assert.ok(sim.world.nav.path(at(m,k),sim.prisoner).length)
  for(let i=0;i<60;i++)sim.step(1/30)
  for(const guard of sim.guards){
    assert.ok(dist2(guard,guard.home)>1)
    assert.equal(sim.world.blocked(guard.x,guard.z,.349),false)
  }
})

test('a sound before the first tick overrides the prepared patrol route',()=>{
  const m=emptyMap()
  m.items.push({...item('patrol',-10,0),to:pos(10,0)})
  const sim=new Mission(m),g=sim.guards[0]
  sim.soundAt(pos(-10,-8),10)
  sim.step(1/30)
  assert.equal(g.phase,'search')
  assert.equal(g.x,-10)
  assert.ok(g.z<0)
})

test('fast contour rows match the relief used for gameplay and shadows',()=>{
  for(const [origin,delta] of [[-80,0],[-80.8,-.83]]){
    const sample=heightRows(960,1/6,origin)
    for(let j=0;j<960;j+=17){
      const z=j/6-80+delta,heights=sample(z)
      for(let i=0;i<960;i++)assert(Math.abs(heights[i]-height(origin+i/6,z))<1e-12)
    }
  }
})
