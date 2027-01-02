import test from 'node:test'
import assert from 'node:assert/strict'
import {alpine,emptyMap,item,rng,bearing,dist,up,checkMission,World} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {advanceRounds,launch,contact} from '../src/ballistics.js'
import {aimPitch} from '../src/trajectory.js'
import {assessExposure,targetConfidence} from '../src/exposure.js'
import {theaterDefaults} from '../src/theater.js'
import {environmentDefaults} from '../src/environment.js'
import {setLean} from '../src/stance.js'

function lane(items=[],height=()=>0){
  const map=emptyMap()
  map.terrain={...alpine,height}
  map.items.push(item('guard',0,10),...items)
  const s=new Mission(map,{jeeps:false}),g=s.guards[0],p=s.players[0]
  for(const u of s.friendlies)Object.assign(u,{x:50,z:50})
  Object.assign(p,{x:0,z:-10})
  g.yaw=0
  s.random=()=>.5
  return {s,g,p,w:s.world}
}
const panel=(k,z=0)=>({...item('wall',0,z,0,1.5),combatMaterial:k})
function fire({s,g,p},dt=1/30){
  const first=s.events.length
  launch(s,g,bearing(g,p),aimPitch(g.primary,dist(g,p),up(p)-.32-up(g)))
  for(let n=0;n<150&&s.rounds.length;n++)advanceRounds(s,dt)
  assert.equal(s.rounds.length,0)
  return s.events.slice(first).filter(e=>e.type==='impact').map(e=>e.hit?'hit':e.material)
}

test('solid trunks, walls, concrete and a terrain crest screen the target and stop a real round',()=>{
  for(const [kind,scale=1] of [['fir'],['oak'],['poplar'],['palm'],['wall',1.5],['barrier',1.8],['shed'],['terrain']]){
    const scene=kind==='terrain'?lane([],(_x,z)=>Math.max(0,3-Math.abs(z))):lane([item(kind,0,0,0,scale)])
    const {g,p,w,s}=scene
    assert.equal(targetConfidence(w,g,p),0,kind)
    assert.equal(assessExposure(w,g,p).exposure,0,kind)
    s.perceive(g,2)
    assert(!g.sighted&&!s.fireAI(g,p),kind)
    const impacts=fire(scene)
    assert.equal(impacts.length,1)
    assert.equal(p.hp,60,kind)
    if(kind==='terrain')assert.equal(impacts[0],'dirt')
  }
})

test('intervening brush degrades recognition, masks movement and never becomes a bullet shield',()=>{
  const open=lane(),fringe=lane([item('bush',.85,0)]),dense=lane([item('bush',0,0,0,1.5)])
  for(const {s,p,g,w} of [open,fringe,dense]){
    assert(!w.brush(p))
    s.perceive(g,.15)
    assert.equal(assessExposure(w,g,p).exposure,1)
  }
  assert(open.g.alert>fringe.g.alert&&fringe.g.alert>dense.g.alert)
  assert.equal(dense.g.sighted,false)
  const {s,g,p,w}=dense
  p.x=7;g.yaw=bearing(g,p)
  s.perceive(g,3)
  assert.equal(g.target,p.id)
  const last={...g.last}
  p.x=0
  assert(!s.engage(g,p,1/30))
  assert.equal(g.aimTarget,null)
  s.perceive(g,.15)
  assert.equal(g.target,null)
  assert.deepEqual(g.last,last)
  assert(!s.fireAI(g,p))
  assert.deepEqual(fire(dense),['hit'])
  assert(p.hp<60)
  p.z=0
  assert(w.concealed(p))
  assert(!lane([item('bush',0,0,0,.5)]).w.concealed(p))
})

test('pane, sheet and timber losses compound once across ticks and stop at the nearest solid',()=>{
  const direct=lane(),glass=lane([panel('glass')]),tin=lane([panel('sheet')])
  const layers=[panel('glass',5),panel('sheet'),panel('board',-4)]
  const combined=lane(layers),slow=lane(layers)
  assert.deepEqual(fire(direct),['hit'])
  assert.deepEqual(fire(glass),['glass','hit'])
  assert.deepEqual(fire(tin),['metal','hit'])
  assert.deepEqual(fire(combined),['glass','metal','wood','hit'])
  assert.deepEqual(fire(slow,1/2000),['glass','metal','wood','hit'])
  assert(Math.abs(combined.p.hp-slow.p.hp)<=1)
  assert(direct.p.hp<glass.p.hp&&glass.p.hp<tin.p.hp&&tin.p.hp<combined.p.hp&&combined.p.hp<60)
  assert.equal(targetConfidence(glass.w,glass.g,glass.p),.72)
  assert.equal(targetConfidence(tin.w,tin.g,tin.p),0)
  assert(!tin.s.fireAI(tin.g,tin.p))
  assert.deepEqual(fire(lane([...layers,panel('solid',2)])),['glass','stone'])
})

test('a European window has a clear opening, penetrable transom, solid frame and sill',()=>{
  const map={...emptyMap(),version:4,theater:theaterDefaults,environment:environmentDefaults}
  map.items.push(item('terrace',0,0))
  const m=checkMission(map),w=new World(m),room=m.rooms[0],f=room.plan.faces[0],win=f.windows[0]
  const y=w.height(0,0)
  function probe(x,h){
    const a={x,z:f.z+.5,y:y+h},b={x,z:f.z-f.depth-.1,y:y+h}
    return contact(w,a,b,[],0,false,null,null,true)
  }
  assert(probe(win.x,1.55).t>1)
  assert(probe(win.x,.35).t<1)
  assert(probe(win.x+win.w/2,1.55).t<1)
  const pane=probe(win.x+win.w*.2,win.top-.17)
  assert(pane.t>1)
  assert.deepEqual(pane.sheets.map(q=>q.material),['glass'])
})

test('the muzzle retracts at a close wall and a visible eye does not authorize a blocked bore',()=>{
  const close=lane([item('wall',0,9.45,0,1.05)])
  const {s,p,g,w}=close
  assert(targetConfidence(w,g,p)>0)
  assert.equal(assessExposure(w,g,p).mark,null)
  assert(!s.fireAI(g,p))
  assert.deepEqual(fire(close),['stone'])
  const open=lane()
  launch(open.s,open.g,0,0)
  assert(open.s.rounds[0].pos.z<open.g.z-.5)
  const corner=lane([item('shed',-2.1,-6)])
  setLean(corner.p,1)
  const laneInfo=assessExposure(corner.w,corner.g,corner.p)
  assert(laneInfo.mark?.x>.2&&laneInfo.cover>0)
  assert(corner.s.fireAI(corner.g,corner.p))
  advanceRounds(corner.s,1/30)
  assert(corner.p.hp<60)
})

test('seeded hit frequency follows exposed area with no proximity bonus',t=>{
  function measure(items){
    const {s,g,p,w}=lane(items)
    s.random=rng(902)
    let hits=0
    s.damage=(_,victim)=>{if(victim===p)hits++}
    const info=assessExposure(w,g,p)
    g.cool=60
    for(let i=0;i<360;i++){
      s.time+=1/30
      assert(s.engage(g,p,1/30))
    }
    for(let i=0;i<800;i++){
      g.cool=0;g.ammo=30
      assert(s.fireAI(g,p))
      for(let j=0;j<6&&s.rounds.length;j++)advanceRounds(s,1/30)
      s.rounds.length=s.events.length=0
    }
    return [info.exposure,hits]
  }
  const open=measure([]),beside=measure([item('wall',3.6,-9)]),behind=measure([item('wall',0,-12)])
  const partial=measure([item('barrier',0,-9)]),head=measure([item('wall',0,-9)])
  assert.deepEqual(open,beside)
  assert.deepEqual(open,behind)
  t.diagnostic(JSON.stringify({open,partial,head}))
  assert(open[0]>partial[0]&&partial[0]>head[0]&&head[0]>0)
  assert(open[1]>partial[1]*1.25&&partial[1]>head[1]*2&&head[1]>0)
})

test('a head above a wall gives a near glimpse but cannot attract a distant patrol like an open torso',()=>{
  const {s,g,p,w}=lane([item('wall',0,-9)])
  assert(targetConfidence(w,g,p)>0)
  g.z=50
  assert.equal(targetConfidence(w,g,p),0)
  s.perceive(g,5)
  assert(!g.sighted)
  p.x=6
  assert.equal(targetConfidence(w,g,p),1)
})

test('routine tracking casts one ray in the open and layered foliage multiplies contrast',()=>{
  const open=lane(),bush=z=>({...item('bush',0,z),combatMaterial:'sparse'})
  const one=lane([bush(2)]),two=lane([bush(2),bush(-2)])
  const signal=({w,g,p})=>w.contrast(g,p,1,1)
  const thin=signal(one)
  assert(thin>0&&thin<1)
  assert(Math.abs(signal(two)-thin*thin)<1e-6)
  const {w,g,p}=open
  let count=0
  const trace=w.trace.bind(w)
  w.trace=(...args)=>{count++;return trace(...args)}
  assert.equal(targetConfidence(w,g,p),1)
  assert.equal(count,1)
  assessExposure(w,g,p)
  assert.equal(count,13)
})

test('the same cover protects against frontal fire but leaves a flanking shot open',()=>{
  const scene=lane([item('wall',0,-9,0,1.5)])
  const {g,p,w}=scene
  assert.equal(assessExposure(w,g,p).cover,1)
  assert.deepEqual(fire(scene),['stone'])
  Object.assign(g,{x:20,z:-10})
  assert.equal(assessExposure(w,g,p).cover,0)
  assert.equal(targetConfidence(w,g,p),1)
  assert.deepEqual(fire(scene),['hit'])
})

test('an inclined fence rail costs one crossing even when the next tick starts inside',()=>{
  const map={...emptyMap(),version:4,theater:theaterDefaults,environment:environmentDefaults}
  map.items.push(item('fence',0,0))
  const m=checkMission(map)
  m.terrain={...alpine,height:x=>x*.2}
  const w=new World(m)
  const cross=(z,end)=>contact(w,{x:.75,y:1.03,z},{x:.75,y:1.03,z:end},[],0,false,null,null,true)
  for(const sign of [1,-1]){
    assert.equal(cross(sign,-sign).sheets.length,1)
    assert.equal(cross(sign,-.08).sheets.length,1)
    assert.equal(cross(-.08,-sign).sheets.length,0)
  }
})

test('bracing on a wall exposes the sight above it while shoulders stay below the head cylinder',()=>{
  const {g,p,w}=lane([item('wall',0,-9)])
  p.mountHeight=1.7
  const info=assessExposure(w,g,p)
  assert(info.mark)
  assert.equal(info.exposure,.4)
})
