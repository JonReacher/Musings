import assert from 'node:assert/strict'
import test from 'node:test'
import {Mission} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {bearing,diff,emptyMap,item,point,pos} from '../src/world.js'
import {settleScale} from '../src/awareness.js'
import {identify} from '../src/sync.js'

const watch=(s,group,yaw)=>applyCommand(s,0,'awareness',[group,yaw])
function ticks(s,n){
  for(let i=0;i<n;i++)s.step(1/30)
}

test('a world bearing survives movement, arrival, a new draft, regroup and handoff',()=>{
  const s=new Mission(emptyMap()),[one,two]=s.teams[0],a=s.squads[0][0]
  assert(s.order(0,1,'route',pos(-16,42)))
  assert(s.order(0,1,'moveRoute'))
  assert(s.order(0,1,'recon',pos(-15,36)))
  assert(s.order(0,1,'free'))
  const before=structuredClone(one)
  assert(watch(s,1,-Math.PI/2))
  assert.deepEqual(one,{...before,watch:-Math.PI/2})
  assert.match(s.events.at(-1).text,/Pair 1 .*Cover W 270°/)
  assert.equal(two.watch,undefined)
  s.inputs[0].yaw=1.8
  ticks(s,10)
  assert(a.moving>0&&Math.abs(diff(a.yaw,bearing(a.previous,a)))<.01)
  ticks(s,180)
  assert.equal(one.mode,'hold')
  assert.equal(one.roe,'free')
  assert.deepEqual(one.draft,before.draft)
  assert(s.squads[0].slice(0,2).every(u=>Math.abs(diff(u.yaw,-Math.PI/2))<.1))
  s.order(0,1,'follow')
  assert(s.switchSoldier(0,a.id))
  assert.equal(one.watch,-Math.PI/2)
  assert(watch(s,0,0)) // mixed selection
  assert.deepEqual(s.teams[0].map(o=>o.watch),[0,0])
  assert(watch(s,0,2))
  assert(s.teams[0].every(o=>o.watch==null))
  assert.match(s.events.at(-1).text,/Head on a swivel/)
})

test('swivel scans different bearings at rest and resumes when cover is released',()=>{
  const s=new Mission(emptyMap(),{coop:true}),[a,b]=s.squads[0]
  s.order(0,0,'hold')
  for(let pass=0;pass<2;pass++){
    const angles=[]
    for(let i=0;i<270;i++){
      ticks(s,1)
      angles.push(diff(a.yaw,a.heading))
    }
    assert(Math.min(...angles)<-1.4&&Math.max(...angles)>1.4)
    if(pass)break
    assert(watch(s,1,0))
    ticks(s,60)
    assert(Math.abs(diff(a.yaw,0))<.1)
    assert(Math.abs(diff(a.yaw,b.yaw))>.4)
    assert(watch(s,1,0))
  }
})

function range(){
  const m=emptyMap()
  m.items.push(item('guard',0,-14),item('guard',0,13))
  const s=new Mission(m,{coop:true}),a=s.squads[0][0]
  s.random=()=>.5
  Object.assign(a,{x:0,z:0,yaw:0})
  s.order(0,0,'hold')
  s.order(0,1,'free')
  return s
}

test('first-shot latency increases continuously to the rear without losing the shot',()=>{
  const s=range(),a=s.squads[0][0],o=s.teams[0][0],[g,other]=s.guards
  other.hp=0
  function delay(angle){
    Object.assign(g,point(a,angle,14))
    Object.assign(a,{yaw:0,cool:0,aimTarget:null,burst:0})
    assert.equal(s.squadTarget(a,o),g)
    const before=a.ammo
    for(let i=1;i<=60;i++){
      assert(s.engage(a,g,1/30,false,null,o))
      if(a.ammo<before)return i
    }
    assert.fail('Target was never engaged')
  }
  const normal=delay(0)
  assert(watch(s,1,0))
  const times=[0,30,60,90,120,150,180].map(deg=>delay(deg*Math.PI/180))
  assert(times[0]<normal&&times.at(-1)>normal+18)
  assert(times.every((n,i)=>!i||n>times[i-1]))
  for(let deg=1;deg<=180;deg++){
    const angle=deg*Math.PI/180
    assert(settleScale(0,angle)>settleScale(0,angle-Math.PI/180))
    assert.equal(settleScale(0,angle),settleScale(0,-angle))
  }
  assert(Math.abs(settleScale(Math.PI,-Math.PI)-settleScale(0,0))<1e-9)
})

test('direction weights visible contacts without overriding cover, Hold fire or a sync volley',()=>{
  const s=range(),a=s.squads[0][0],o=s.teams[0][0],[front,rear]=s.guards
  assert.equal(s.squadTarget(a,o),rear)
  const shelter=a.shelter={phase:'duck'}
  assert(watch(s,1,0))
  assert.equal(a.shelter,shelter)
  assert.equal(s.squadTarget(a,o),front)
  s.order(0,1,'silent')
  assert.equal(s.squadTarget(a,o),null)
  assert.equal(a.attention,front.id)
  assert(identify(s,0,1,rear))
  const plan=structuredClone(s.sync[0])
  assert(watch(s,1,1))
  assert.deepEqual(s.sync[0],plan)
  assert.equal(o.preSync,'hold')
  assert.equal(o.roe,'hold')
})
