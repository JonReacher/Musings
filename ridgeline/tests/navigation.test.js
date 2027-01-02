import test from 'node:test'
import assert from 'node:assert/strict'
import {BOUND,GRID,MAX_GUARDS,LEGACY_ITEMS,World,at,checkMission,cleanMap,defaultMap,deploymentWorld,dist2,emptyMap,height,heightRows,item,pos,rng,roadDist} from '../src/world.js'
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
    // A clear ballistic lane can still cross dense brush. Compare the
    // early-out sight query with a full optical traversal instead.
    const sight={contrast:1}
    const t=w.trace(a,b,height(a.x,a.z)+1.55,height(b.x,b.z)+1.31,0,true,false,sight)
    assert.equal(w.visible(a,b),t>1&&sight.contrast>.15)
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

test('short detours on a 2 km map only allocate local search data, even after rollover',()=>{
  const map=emptyMap()
  map.version=2
  map.landform={size:2000,base:'rolling',seed:141,relief:56}
  map.items.push(item('cabin',0,0))
  const nav=new World(cleanMap(map)).nav
  const a=pos(0,10),b=pos(0,-10),expected=[pos(4.5,3.5),pos(4.5,-3.5),b]
  assert.equal(nav.width,2000)
  assert.equal(nav.search,undefined)
  assert.deepEqual(nav.path(a,b),expected)
  const pages=nav.search.pages.filter(Boolean),bytes=pages.reduce((sum,p)=>sum+p.cost.buffer.byteLength,0)
  assert.ok(pages.length>1&&bytes<500_000)
  nav.run=0x7ffffffe
  assert.deepEqual(nav.path(a,b),expected)
  assert.deepEqual(nav.path(a,b),expected)
  assert.equal(nav.run,1)
  assert.equal(nav.search.pages.filter(Boolean).length,pages.length)
})

test('deployment reuses the validated world only for the same map',()=>{
  const world=deploymentWorld(defaultMap())
  assert.equal(world.surfaces,undefined)
  const sim=new Mission(world.map,{world})
  assert.equal(sim.world,world)
  const changed=deploymentWorld(emptyMap()).map
  const next=new Mission(changed,{world})
  assert.notEqual(next.world,world)
  assert.equal(next.world.map,changed)
  assert.equal(next.world.solids.length,0)
})

test('ray groups keep separate geometry and vehicle identities after the builder advances',()=>{
  const m=emptyMap()
  m.items.push(item('truck',-40,-40),item('fir',0,0),item('armor',40,40))
  const world=new World(m)
  world.prepareSurfaces()
  const surfaces=world.surfaces
  world.prepareSurfaces()
  assert.equal(world.surfaces,surfaces)
  const bodies=[...new Set(surfaces.cells.flat())]
  assert.deepEqual(bodies.map(b=>b.vehicle),[0,undefined,1])
  assert.equal(new Set(bodies.map(b=>b.bounds)).size,3)
  assert.equal(new Set(bodies.map(b=>b.parts)).size,3)
  for(const body of bodies){
    assert.ok(body.parts.length>0)
    assert.ok(body.positions instanceof Float32Array)
    assert.ok(body.indices.every(i=>i<body.positions.length/3))
    assert.equal(body.matrix,undefined)
  }
})

test('the editor stress fixture validates and plays with all patrols and both squads',()=>{
  const m=checkMission(stressMap())
  assert.equal(m.items.length,LEGACY_ITEMS)
  assert.equal(m.roads.flat().length,240)
  const sim=new Mission(m,{coop:true})
  assert.equal(sim.guards.length,MAX_GUARDS)
  assert.equal(sim.friendlies.length,6)
  for(const k of ['alpha','bravo','extract'])assert.ok(sim.world.nav.path(at(m,k),sim.prisoner).length)
  // Keep both squads low so a patrol doesn't stop to engage across the map.
  for(const p of sim.players)sim.inputs[p.side].crouch=true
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

test('Ground bounds preserve exact terrain hits across triangle edges and outside the grid',()=>{
  const world=new World(emptyMap()),random=rng(473)
  world.prepareSurfaces()
  const {surfaces}=world,peaks=surfaces.peaks,exact=Array(peaks.length).fill(Infinity)
  const sample=()=>pos(random()*140-70,random()*140-70)
  for(let i=0;i<1200;i++){
    const a=sample(),b=sample()
    if(i%7===0)a.x=b.x=8
    if(i%5===0)a.z=b.z=-16
    if(i%19===0)b.x+=800
    const y=world.meshGround(a.x,a.z)+random()*4
    const endY=world.meshGround(b.x,b.z)+random()*9-3
    surfaces.peaks=exact
    const before=world.trace(a,b,y,endY)
    surfaces.peaks=peaks
    assert.equal(world.trace(a,b,y,endY),before)
  }
  const a=pos(-8,0),b=pos(8,0)
  world.trace(a,b,500,500)
  let calls=0
  const ground=world.meshGround
  world.meshGround=(x,z)=>{calls++;return ground(x,z)}
  world.trace(a,b,500,500)
  assert.equal(calls,0,'second elevated trace skips ground triangles')
})
