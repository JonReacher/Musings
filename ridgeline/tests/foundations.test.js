import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Vector3} from 'three'
import {foundationLevel,foundationTerrain} from '../src/foundations.js'
import {alpine,checkMission,emptyMap,heightRows,item,pos,size,World} from '../src/world.js'
import {MapEdits,editorJSON,move,place,remove,terrainBrush} from '../src/editor-state.js'
import {makeTerrain} from '../src/ground.js'

function checkPad(terrain,o){
  const {w,d}=size(o),floor=terrain.height(o.x,o.z)
  for(const u of [-1,0,1])for(const v of [-1,0,1])
    assert.equal(terrain.height(o.x+u*(w/2+1),o.z+v*(d/2+1)),floor)
}
function meshHeight(mesh,x,z){
  const ray=new Raycaster(new Vector3(x,100,z),new Vector3(0,-1,0))
  return ray.intersectObject(mesh)[0].point.y
}

test('each enterable structure has a flat floor and approaches, even past the map edge',()=>{
  const props=[item('cabin',3,42),item('truck',11,42)]
  assert.equal(foundationTerrain(alpine,props),alpine)
  for(const o of [
    item('casa',19.51,43.27,0,1.1),item('bodega',-45.02,26.12,3,.7),
    item('tent',47.5,40.6,2,.5),item('posada',-39,49,0,1.85),item('iglesia',79,-79,1,2)
  ]){
    const terrain=foundationTerrain(alpine,[o])
    checkPad(terrain,o)
    assert.equal(terrain.height(o.x,o.z),Math.fround(alpine.height(o.x,o.z)))
    assert.equal(terrain.height(-.3,1.1),alpine.height(-.3,1.1))
    assert.equal(foundationTerrain(alpine,[...props,o]),terrain)
    if(o.k==='iglesia'){
      const mesh=makeTerrain({},null,terrain)
      assert.ok(Math.abs(meshHeight(mesh,92.8,-87.9)-terrain.height(o.x,o.z))<1e-6)
    }
  }
})

test('touching floors share a terrace and neighbouring grades blend independently of item order',()=>{
  const homes=[0,10,20,40].map(x=>item('casa',x,0))
  const slope={...alpine,height:(x,z)=>x*.5+z*.25}
  const a=foundationTerrain(slope,homes),b=foundationTerrain({...slope},homes.toReversed())
  for(const o of homes)checkPad(a,o)
  assert.equal(a.height(0,0),5)
  assert.equal(a.height(40,0),20)
  assert.ok(a.height(30,0)>5&&a.height(30,0)<20)
  for(let x=-20;x<60;x+=.25){
    assert.equal(a.height(x,.35),b.height(x,.35))
    if(x<=-14||x>=54)assert.ok(Math.abs(a.height(x,.35)-slope.height(x,.35))<1e-10)
  }
  const terrain=foundationTerrain(alpine,homes),row=heightRows(500,.31,-80,terrain.height)
  for(const z of [-11.3,1.2,12.5,38]){
    const samples=row(z)
    for(let i=0;i<samples.length;i++)
      assert.ok(Math.abs(samples[i]-terrain.height(-80+i*.31,z))<1e-10)
  }
})

test('a live building preview far from the origin matches the shared terrace without replacing its cache',()=>{
  const base={bound:1000,height:(x,z)=>x*.02+z*.01}
  const homes=[item('casa',960,-952),item('tent',974,-950),item('bodega',949,-952)]
  const field=foundationTerrain(base,homes)
  const held=item('iglesia',968.35,-954.75,1,.73)
  const all=[...homes,held]
  const preview=foundationLevel(base,all,held)
  assert.equal(field,foundationTerrain(base,homes))
  const after=foundationTerrain(base,all)
  assert.equal(preview,after.height(held.x,held.z))
  for(const o of homes)assert.equal(preview,after.height(o.x,o.z))
})

test('a 2 km field grades only nearby vertices and keeps the full fringe of each terrace',()=>{
  const homes=[item('casa',6.25,-8.25),item('tent',16,-4.5),item('iglesia',-15,13.5,1)]
  // A planar height function must remain exact where a triangle touches
  // the outer coverage mask. A missing neighbour would pull it toward 0.
  const height=(x,z)=>12+x*.125-z*.03125
  const local=foundationTerrain({bound:80,height},homes)
  let reads=0
  const far=homes.map(o=>({...o,x:o.x+928,z:o.z-928}))
  const wide=foundationTerrain({bound:1000,height(x,z){reads++;return height(x-928,z+928)}},far)
  assert.ok(reads<5000,'small sites should not resample the entire landscape')
  for(let z=-41;z<41;z+=.5)for(let x=-41;x<41;x+=.5){
    const y=wide.height(x+928,z-928)
    assert.equal(y,local.height(x,z))
    if(homes.every(o=>{
      const {w,d}=size(o)
      return Math.abs(x-o.x)>w/2+11||Math.abs(z-o.z)>d/2+11
    }))assert.equal(y,height(x,z))
  }
})

test('painting, rotating, moving, undoing and deleting rederive floors from the original paint',()=>{
  const state=new MapEdits(emptyMap())
  state.change(m=>place(m,'bodega',pos(33.2,42.1)))
  const initial=state.map.terrain
  state.change(terrainBrush(state.map,'r',8,pos(27,41)).apply)
  const painted=state.map.terrain,mask=state.map.terrainPaint,base=painted.base
  assert.ok(painted.height(33.2,42.1)>initial.height(33.2,42.1)+1)
  checkPad(painted,state.map.items[4])
  state.change(m=>Object.assign(m.items[4],{r:1,s:1.8}))
  const enlarged=state.map.terrain
  checkPad(enlarged,state.map.items[4])
  assert.notEqual(enlarged.height(33.2,52),painted.height(33.2,52))
  state.change(m=>move(m,{index:4},pos(-45,-22)))
  assert.equal(state.map.terrain.height(29,40),base.height(29,40))
  state.undo()
  assert.equal(state.map.terrain.height(33.2,52),enlarged.height(33.2,52))
  state.change(m=>remove(m,{index:4}))
  assert.equal(state.map.terrainPaint,mask)
  assert.equal(state.map.terrain.height(29,40),base.height(29,40))
  assert.deepEqual(JSON.parse(editorJSON(state.map)),{...emptyMap(),terrainPaint:mask})
})

test('reloaded doorways and slopes agree with walking, rendered triangles and projectile hits',()=>{
  const state=new MapEdits(emptyMap())
  state.change(terrainBrush(state.map,'v',9,pos(30,41)).apply)
  state.change(m=>place(m,'casa',pos(34.3,42.2),1,1.35))
  const map=checkMission(JSON.parse(editorJSON(state.map)))
  const world=new World(map),mesh=makeTerrain({},null,world.terrain),o=map.rooms[0]
  const y=world.height(o.x,o.z)
  assert.equal(y,state.map.terrain.height(o.x,o.z))
  for(const s of world.solids)assert.equal(s.y,y)
  for(const door of o.plan.doors){
    assert.ok(!world.blocked(door.x,door.z))
    for(const d of [.9,6.1,8.45]){
      const p=pos(door.x+d*door.dx,door.z+d*door.dz)
      const h=world.height(p.x,p.z)
      if(d<1)assert.equal(h,y)
      assert.ok(Math.abs(h-meshHeight(mesh,p.x,p.z))<1e-6)
      assert.ok(Math.abs(world.trace(p,p,h+1,h-1)-.5)<1e-6)
    }
  }
})
