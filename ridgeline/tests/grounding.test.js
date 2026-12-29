import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {alpine,checkMission,emptyMap,item,pos,rng,size,World} from '../src/world.js'
import {placement,footprintRange,meshGround} from '../src/grounding.js'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'
import {editorJSON,MapEdits,place,terrainBrush} from '../src/editor-state.js'

test('the highest contact can be inside the footprint or on a clipped diagonal',()=>{
  const crest=meshGround({...alpine,height:(x,z)=>7-Math.abs(x-2)-Math.abs(z+2)})
  const barn=item('barn',.3,-.1,3,1.45)
  assert.equal(placement(barn,crest).y,7)
  const ridge=meshGround({...alpine,height:(x,z)=>-Math.abs(x+z-2)})
  // The ridge crosses only a corner of this tiny hut, between grid points.
  const hut=item('shed',1.2,2.5,0,.5)
  assert.equal(placement(hut,ridge).y,0)
})

test('closed buildings stay level and a solid stone skirt covers the full downhill face',()=>{
  for(const k of ['cabin','barn','shed','chapel'])for(const r of [0,1,2,3])for(const s of [.5,2]){
    const o=item(k,1.4,-.9,r,s),terrain={...alpine,height:(x,z)=>.75*z}
    const map={version:1,seed:1,items:[o],terrain}
    const world=new World(map),{w,d}=size(o)
    const highest=.75*(o.z+d/2),lowest=.75*(o.z-d/2)
    assert(Math.abs(world.solids[0].y-highest)<1e-6)
    // Capture the actual stone course in the render batch.
    const b=new Batch()
    b.use=b.fine=()=>b
    b.solid=b.box
    populate(map,rng(map.seed),()=>b)
    const ys=b.positions.slice(0,72).filter((_,i)=>i%3===1)
    assert(Math.min(...ys)<lowest)
    assert(Math.abs(Math.max(...ys)-highest-.435*s)<1e-6)
    const surface={},p=pos(o.x,o.z-d/2-2*s),q=pos(o.x,o.z-d/2)
    const t=world.trace(p,q,lowest+.1*s,lowest+.1*s,0,false,false,surface)
    assert(t<1&&surface.material==='stone')
    assert(world.blocked(o.x+w/2-.1,q.z+.1))
  }
})

test('changing the paint, heading or scale rebuilds the skirt without baking height into a save',()=>{
  const state=new MapEdits(emptyMap())
  state.change(m=>place(m,'barn',pos(0,8)))
  state.change(terrainBrush(state.map,'r',8,pos(0,0)).apply)
  function floor(){
    const map=checkMission(JSON.parse(editorJSON(state.map))),o=map.items.at(-1)
    const world=new World(map)
    const {min,max}=footprintRange(o,world.meshGround)
    assert.equal(world.solids[0].y,max)
    assert(placement(o,world.meshGround).skirt*o.s>max-min)
    assert.deepEqual(Object.keys(o),['k','x','z','r','s'])
    return max
  }
  const initial=floor()
  state.change(m=>{m.items.at(-1).r=1})
  const rotated=floor()
  assert(rotated>initial)
  state.change(m=>{m.items.at(-1).s=2})
  assert(floor()>rotated)
  state.undo()
  assert.equal(floor(),rotated)
  state.change(terrainBrush(state.map,'.',8,pos(0,0)).apply)
  assert(floor()<initial)
  assert.equal(state.map.terrain,undefined)
})

test('rigid props follow the slope and navigation covers their downhill overhang',()=>{
  const terrain={...alpine,height:(x,z)=>.5*x-.25*z}
  for(const k of ['crate','desk','barrier'])for(const r of [0,1,2,3]){
    const o=item(k,3,6,r,1.5)
    const world=new World({version:1,items:[o],terrain})
    const {matrix}=world.solids[0]
    for(const x of [-.95,.95])for(const z of [-.32,.32]){
      const p=new Vector3(x,0,z).applyMatrix4(matrix)
      assert(Math.abs(p.y-terrain.height(p.x,p.z))<1e-6)
      const q=new Vector3(x,.6,z).applyMatrix4(matrix)
      assert(world.blocked(q.x,q.z,0))
    }
    assert(placement(o,(x,z)=>x+z).steep)
  }
})
