import test from 'node:test'
import assert from 'node:assert/strict'
import {movePlayer,neutral} from '../src/sim.js'
import {VillageSurface} from '../src/village-traversal.js'

function sheet(a,b,c,d){
  const body={attributes:{position:{array:new Float32Array([...a,...b,...c,...d])}},
    index:{array:[0,1,2,2,3,0]}}
  return new VillageSurface([{page:1,body}])
}

const ground={height:()=>0,gridGround:()=>0,blocked:()=>false}

test('A wide wall blocks the body between its edges even on a long movement step',()=>{
  const s=sheet([0,0,-5],[0,4,-5],[0,4,5],[0,0,5])
  for(const side of [-1,1]){
    const p={x:side,z:2,lift:0}
    // The wall diagonal and corners are all outside the body interval.
    assert.ok(s.blocked(.2,p.z,.34,1.12))
    assert.ok(!s.blocked(.22,p.z,.34,1.12))
    s.move(ground,p,-side*3,0,1/30)
    assert.ok(p.x*side>=.215)
  }
})

test('Angled walls block only their actual footprint',()=>{
  const s=sheet([-5,0,-5],[-5,4,-5],[5,4,5],[5,0,5])
  assert.ok(s.blocked(2.3,2,.34,1.12))
  assert.ok(!s.blocked(2.31,2,.34,1.12))
  assert.ok(!s.blocked(5.3,5.3,.34,1.12))
})

test('Clipping at head height respects crouch clearance and a ramp underfoot',()=>{
  const lintel=sheet([0,1.3,-5],[0,4,-5],[0,4,5],[0,1.3,5])
  const p={x:-1,z:2,lift:0}
  lintel.move(ground,p,2,0,1/30)
  assert.ok(p.x>.99&&p.crouch)
  const s=sheet([-2,0,-3],[-2,0,3],[2,2,3],[2,2,-3])
  const walker={x:-2,z:1,lift:0}
  s.move(ground,walker,4,0,1/30)
  assert.ok(walker.x>1.99&&walker.lift>1.99)
})

test('A steep face blocks the body even where it cannot serve as a floor',()=>{
  const s=sheet([0,0,-4],[2,4,-4],[2,4,4],[0,0,4])
  assert.equal(s.floor(.5,3,-1,4),-1)
  assert.ok(s.blocked(.5,3,.34,1.68))
  assert.ok(!s.blocked(1.1,3,.34,1.68))
})

test('a prone soldier clears a low lintel but cannot rise through it or pass a lower beam',()=>{
  const lintel=sheet([0,.8,-5],[0,4,-5],[0,4,5],[0,.8,5])
  const p={x:-1,z:2,lift:0,crouch:true}
  lintel.move(ground,p,1,0,1/30)
  assert(p.x<=-.215)
  p.prone=true
  lintel.move(ground,p,-p.x,0,1/30)
  const world={...ground,village:lintel}
  movePlayer(world,p,neutral(),1/30)
  assert(p.prone&&p.crouch&&lintel.lowCeiling(ground,p))
  lintel.move(ground,p,1,0,1/30)
  assert(p.x>.99&&!lintel.lowCeiling(ground,p))
  movePlayer(world,p,neutral(),1/30)
  assert(!p.prone&&!p.crouch)
  p.prone=p.crouch=true
  const beam=sheet([0,.55,-5],[0,4,-5],[0,4,5],[0,.55,5])
  beam.move(ground,p,-2,0,1/30)
  assert(p.x>=.215)
})
