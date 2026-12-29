import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission,neutral} from '../src/sim.js'
import {at,bearing,checkMission,dist,emptyMap,item,pos,size,World} from '../src/world.js'
import {theaterDefaults} from '../src/theater.js'
import {environmentDefaults} from '../src/environment.js'
import {europeanTypes} from '../src/europe-types.js'
import {planInteriors} from '../src/rooms.js'
import {foundationLevel,foundationTerrain} from '../src/foundations.js'
import {Batch} from '../src/mesh.js'
import {populate,GLASS,LIT_GLASS} from '../src/scenery.js'
import {NightLights} from '../src/night.js'

const keys=Object.keys(europeanTypes)
function house(k,r=0,s=1,detail='high'){
  const map={...emptyMap(),version:4,theater:{...theaterDefaults,region:'europe',detail},environment:environmentDefaults}
  map.items.push(item(k,.17,-.39,r,s))
  Object.assign(at(map,'prisoner'),pos(0,-33))
  return checkMission(map)
}
function local(o,r,x,z){
  const t=(o.r+r)*Math.PI/2
  return pos(o.x+o.s*(x*Math.cos(t)-z*Math.sin(t)),o.z+o.s*(x*Math.sin(t)+z*Math.cos(t)))
}
function approach(d,along,across=0){
  return pos(d.x+d.dx*along-d.dz*across,d.z+d.dz*along+d.dx*across)
}
function firingPosition(world,o,face,win){
  for(const offset of [0,-.33,.33]){
    const x=win.x+win.w*offset,outside=local(o,face.r,x,face.z+1.25)
    for(let i=2;i<=20;i++){
      const p=local(o,face.r,x,face.z-face.depth-i*.2)
      if(!world.blocked(p.x,p.z,.35)&&world.visible(p,outside,1.62,1.62)&&world.nav.reachable(o,p))return true
    }
  }
  return false
}

test('The five European building families keep their foundation and legacy room ordinals across damage states',()=>{
  assert.equal(keys.length,15)
  const legacy=[item('casa',-20,0),item('bodega',32,3)]
  const before={version:3,items:structuredClone(legacy)}
  planInteriors(before)
  for(const k of keys){
    const map=house(k),room=map.rooms[0],{family,damage}=room.plan
    assert.equal(k,family+['','Hit','Ruin'][damage])
    assert.deepEqual(europeanTypes[k].slice(1,3),europeanTypes[family].slice(1,3))
    const after={version:4,items:[item(k,0,0),...structuredClone(legacy)]}
    planInteriors(after)
    assert.deepEqual(after.rooms.slice(1).map(o=>o.plan),before.rooms.map(o=>o.plan))
    assert(!Object.keys(room).includes('plan'))
    assert(!Object.keys(map).includes('rooms'))
    assert.deepEqual(checkMission(JSON.parse(JSON.stringify(map))).rooms[0].plan,room.plan)
  }
})

test('Every threshold, through aisle and open window works across rotation, scale and detail changes',()=>{
  for(const detail of ['basic','high'])for(const k of keys)for(let r=0;r<4;r++)for(const s of [.5,1,2]){
    const map=house(k,r,s,detail),o=map.rooms[0],world=new World(map),label=[k,r,s,detail].join(' ')
    const floor=world.height(o.x,o.z),plan=o.plan
    const shot=(a,b,y)=>world.trace(a,b,floor+y,floor+y)
    assert(plan.doors.length>=2,label)
    for(const d of plan.doors){
      const a=approach(d,1),b=approach(d,-.7*s)
      assert.equal(floor,world.meshGround(a.x,a.z),label)
      assert(world.clear(a,b,.35),label)
      assert(world.nav.reachable(a,o),label)
      assert(shot(a,b,1.62)>1,label)
    }
    const a=local(o,0,0,plan.d/2+1),b=local(o,2,0,plan.d/2+1)
    assert(world.clear(a,b,.4),label)
    assert(shot(a,b,1.62)>1&&shot(a,b,1.05)>1,label)
    for(const face of plan.faces){
      for(const win of face.windows){
        const near=local(o,face.r,win.x,face.z+.75)
        const far=local(o,face.r,win.x,face.z-face.depth-.12)
        assert(shot(near,far,1.62)>1,label+' window')
        assert(shot(near,far,.35*s)<1,label+' sill')
        assert(!world.clear(near,far),label+' wall')
        if(s===1)assert(firingPosition(world,o,face,win),label+' firing position '+face.r+' '+win.x)
      }
    }
    assert(plan.faces.some(f=>f.windows.length),label)
    for(const [i,u] of plan.solids.entries()){
      assert(u.w>0&&u.h>0&&u.d>0,label)
      assert.equal(floor,world.height(u.x,u.z),label)
      for(const v of plan.solids.slice(0,i)){
        if(u.kind==='wall'&&v.kind==='wall')continue
        const dx=Math.abs(u.x-v.x)-(u.w+v.w)/2,dz=Math.abs(u.z-v.z)-(u.d+v.d)/2
        assert(Math.max(dx,dz)>-.005,label+' overlap '+u.kind+' '+v.kind)
      }
    }
  }
})

test('A hit opens the corner to the sky and leaves crouch cover, a ruin loses the ridge too',()=>{
  for(const detail of ['basic','high'])for(const k of keys)for(let r=0;r<4;r++){
    const map=house(k,r,1,detail),world=new World(map),o=map.rooms[0]
    const {w,d,damage,faces}=o.plan,y=world.height(o.x,o.z)
    const roof=(x,z)=>{
      const p=local(o,0,x,z)
      return world.trace(p,p,y+22,y+2.72)<1
    }
    assert.equal(roof(w*.426,d*.414),damage===0,k+' corner')
    assert.equal(roof(0,-d*.286),damage!==2,k+' ridge')
    if(!damage)continue
    const x=faces[0].gap/2+(w-faces[0].gap)*.37
    const a=local(o,0,x,d/2+.64),b=local(o,0,x,d/2-.63)
    assert(world.trace(a,b,y+.33,y+.33)<1,k+' broken wall')
    assert(world.visible(a,b,1.62,1.62),k+' standing sightline')
  }
})

test('The industrial loading lanes clear a truck and escort, even after a roof collapse',()=>{
  for(const k of keys.filter(k=>/warehouse|factory/.test(k)))for(let r=0;r<4;r++){
    const map=house(k,r),o=map.rooms[0],world=new World(map)
    const {w,d,h}=size(item('truck',0,0))
    const margin=o.plan.d*.5+d*.5
    const start=local(o,0,0,margin),end=local(o,0,0,-margin)
    const y=world.height(o.x,o.z)
    assert(world.clear(start,end,w/2+.35),k)
    for(const x of [-w/2,0,w/2])for(const height of [.17,1.62,h]){
      const a=local(o,0,x,margin),b=local(o,0,x,-margin)
      assert(world.trace(a,b,y+height,y+height)>1,k+' load clearance')
    }
  }
})

test('The largest rotated rooms keep graded ground contacts at the playable boundary',()=>{
  const base={height:(x,z)=>x*.035+z*.23,bound:80}
  for(const k of ['warehouse','church','factory'])for(let r=0;r<4;r++){
    const o=item(k,79.91,-79.99,r,2),{w,d}=size(o)
    const level=foundationLevel(base,[o],o),terrain=foundationTerrain(base,[o])
    for(const x of [-1,0,1])for(const z of [-1,0,1])
      assert.equal(terrain.height(o.x+x*(w/2+1),o.z+z*(d/2+1)),level)
  }
})

class Sample extends Batch{
  layers=new Set()
  use(k){this.layers.add(k);return this}
  fine(){return this}
  solid(...args){this.box(...args)}
}
function render(map,night){
  const b=new Sample()
  b.night=night
  populate(map,()=>assert.fail('A new building advanced the legacy prop stream.'),()=>b)
  assert(b.positions.every(Number.isFinite))
  assert(b.normals.every(Number.isFinite))
  assert(b.colors.every(Number.isFinite))
  return b
}
test('Basic and High produce grounded catalog models, visible lamps and optional night panes without consuming legacy random draws',()=>{
  for(const k of keys){
    const map=house(k),room=map.rooms[0],night=new NightLights()
    const high=render(map,night),basic=render(house(k,0,1,'basic'))
    assert(high.indices.length>basic.indices.length,k)
    assert(high.indices.length/3<13000,k+' triangle count')
    const y=map.terrain.height(room.x,room.z),height=size(room).h
    let lo=Infinity,hi=-Infinity
    for(let i=1;i<high.positions.length;i+=3){
      lo=Math.min(lo,high.positions[i]-y);hi=Math.max(hi,high.positions[i]-y)
    }
    assert(lo<0&&lo>-.4&&Math.abs(hi-height)<.4,k)
    if(room.plan.damage===0){
      assert(high.layers.has(LIT_GLASS),k)
      assert(!basic.layers.has(LIT_GLASS)&&basic.layers.has(GLASS),k)
      assert(night.lights.some(l=>l.kind==='window'),k)
      assert(night.lights.some(l=>l.kind===((room.plan.hall)?'strip':'pendant')),k)
    }
    // An uncommitted inspector proxy may not have derived its room yet.
    assert(render({items:[item(k,0,0)]}).indices.length>0,k)
  }
})

function walk(s,to,label){
  const leader=s.players[0],path=s.world.nav.path(leader,to)
  assert(path.length,label)
  for(const waypoint of path){
    for(let i=0;i<320&&dist(leader,waypoint)>.02;i++){
      s.inputs[0]={...neutral(),yaw:bearing(leader,waypoint),z:Math.min(1,dist(leader,waypoint)*5)}
      s.step(1/30)
    }
    assert(dist(leader,waypoint)<=.02,label+' walk')
  }
  s.inputs[0]=neutral()
}
test('Follow takes Alpha and all four squad members in and out of every European doorway',()=>{
  for(const k of keys){
    const map=house(k),room=map.rooms[0],lead=at(map,'alpha')
    for(const door of room.plan.doors){
      const label=k+' door '+door.dx+' '+door.dz
      const heading=Math.atan2(-door.dx,door.dz)
      Object.assign(lead,approach(door,2.1),{heading})
      const s=new Mission(map),inside=a=>s.world.roomAt(a.x,a.z)===room
      for(const [i,a] of s.squads[0].entries()){
        const spot=approach(door,i<2?.78:1.56,i%2?.58:-.58)
        Object.assign(a,spot,{home:{...spot}})
      }
      walk(s,room,label)
      for(let i=0;i<450&&!s.friendlies.every(inside);i++)s.step(1/30)
      assert(s.friendlies.every(inside),label+' entry')
      walk(s,lead,label)
      s.inputs[0].yaw=heading
      for(let i=0;i<450&&s.friendlies.some(inside);i++)s.step(1/30)
      assert(!s.friendlies.some(inside),label+' exit')
    }
  }
})
