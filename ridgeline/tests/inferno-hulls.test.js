import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission,lookPoint,up} from '../src/sim.js'
import {World,emptyMap,pos,bearing,dist,item,checkMission} from '../src/world.js'
import {toolPreview,vehicleAt,advanceEquipment,supportFire} from '../src/equipment.js'
import {infernoMap} from '../src/inferno/map.js'
import {hullAim,hullContains,mobileMask} from '../src/inferno/hulls.js'

function hull(kind,x,z,yaw=0){
  return {kind,x,z,y:kind==='heli'?20:0,yaw,active:true,hp:2}
}
test('rotated hulls obstruct routes and walking while airborne or inactive vehicles leave streets open',()=>{
  const w=new World(emptyMap()),v=hull('tank',0,0)
  const a=pos(0,10),b=pos(0,-10)
  w.mobiles=[v,hull('heli',0,-6)]
  assert(w.blocked(0,3))
  assert(!w.blocked(0,3,.36,v))
  assert(!w.blocked(3,0))
  assert(!w.blocked(0,-6))
  for(const yaw of [0,Math.PI/2,.7]){
    v.yaw=yaw
    assert(!w.clear(a,b))
    const route=w.nav.path(a,b)
    assert(route.length>1)
    let previous=a
    for(const next of route){
      assert(w.clear(previous,next,.35))
      previous=next
    }
    const walker={...a}
    w.move(walker,0,-20)
    assert(walker.z>0&&!w.blocked(walker.x,walker.z,.35))
  }
  v.hp=0
  assert(w.blocked(0,0))
  v.active=false
  assert.deepEqual(w.nav.path(a,b),[b])
  const heli=w.mobiles[1]
  heli.hp=0
  assert(w.clear(a,b))
  heli.crashed=true
  assert(!w.clear(a,b))
})

test('traces exclude the firing and intended hulls, respect elevation and identify the nearest metal surface',()=>{
  const w=new World(emptyMap()),source=hull('apc',0,12),target=hull('tank',0,-12)
  const face={},crossing=hull('apc',0,0,Math.PI/2)
  w.mobiles=[target,source,hull('heli',0,-7),crossing]
  const ray=y=>w.trace(source,target,y,y,0,false,false,face,source,target)
  assert(Math.abs(ray(2.2)-(12-1.625)/24)<1e-6)
  assert.equal(face.mobile,crossing)
  assert(Math.abs(face.normal[2]-1)<1e-6)
  assert.equal(face.material,'metal')
  assert.equal(face.vehicle,null)
  assert(ray(3)>1)
  assert.equal(face.mobile,null)
  assert(ray(20)<1)
  assert.equal(face.mobile,w.mobiles[2])
  const above=pos(0,-7)
  assert(w.trace(above,above,26,14,0,false,false,face)<1)
  assert.deepEqual(face.normal,[0,1,0])
  crossing.x=9
  assert(ray(2.2)>1)
  assert(w.trace(source,target,2,2,0,false,false,face,source)<1)
  assert.equal(face.mobile,target)
})

function firingLane(kind,kit='heavy',extra=[]){
  const {theater,environment,landform,battlefield}=infernoMap()
  const map=checkMission({...emptyMap(),version:4,theater,environment,landform,
    battlefield:{...battlefield,squads:1,vehicles:[
      {kind,f:1,from:pos(0,0),to:pos(0,-20),delay:0,respawn:20}
    ]},items:[...emptyMap().items,...extra]})
  const sim=new Mission(map,{battleSeed:7,squads:[[kit,'heavy']]})
  const v=sim.battlefield.vehicles[0],p=sim.players[0]
  assert(v.active)
  Object.assign(p,{x:0,z:25,yaw:bearing(pos(0,25),v)})
  p.pitch=Math.atan2(hullAim(v)-up(p),dist(p,v))
  return {sim,p,v}
}
function finish(sim){
  for(let i=0;i<126&&sim.shells.length;i++)advanceEquipment(sim,1/30)
  assert.equal(sim.shells.length,0)
}
test('AT reticle forecasts ground and aerial hits, with exactly one blast on disable',()=>{
  for(const [kind,label] of [['apc','APC'],['tank','tank'],['heli','helicopter'],['mg','machine gun']]){
    const {sim,p,v}=firingLane(kind)
    const mark=lookPoint(sim,p)
    assert.equal(vehicleAt(sim,mark),v)
    assert.equal(toolPreview(sim,p).label,'Disable '+label)
    assert(sim.useTool(0))
    assert(v.hp>0)
    finish(sim)
    assert.equal(v.hp,0)
    assert.equal(v.integrity,0)
    assert.equal(sim.events.filter(e=>e.type==='blast').length,1)
    if(kind==='heli')assert(!sim.environmentFx.sites.some(site=>site.kind==='wreck'))
    assert(Math.abs(Math.hypot(...sim.events.find(e=>e.type==='blast').normal)-1)<1e-6)
    assert(sim.events.some(e=>e.event==='vehicle.loss'&&e.silent))
    assert.equal(sim.events.find(e=>e.type==='blast').sourceMobile,v.index)
    assert.equal(vehicleAt(sim,mark),undefined)
  }
})
test('light rockets require two contacts, and a moving target or intervening building invalidates a preview',()=>{
  const {sim,p,v}=firingLane('tank','engineer')
  assert.equal(toolPreview(sim,p).label,'Damage tank')
  assert(sim.useTool(0))
  finish(sim)
  assert.equal(v.hp,1)
  p.cool=p.toolCool=0
  assert(sim.useTool(0))
  finish(sim)
  assert.equal(v.hp,0)
  for(const blocked of [false,true]){
    const {sim,p,v}=firingLane('apc','heavy',blocked?[item('shed',0,12)]:[])
    assert.equal(toolPreview(sim,p).label==='Disable APC',!blocked)
    assert(sim.useTool(0))
    v.x=blocked?0:8
    finish(sim)
    assert.equal(v.hp,2)
  }
})
test('squad suppression fires once at a hostile emplacement or helicopter, never at a friendly hull',()=>{
  for(const kind of ['mg','heli']){
    const {sim,p,v}=firingLane(kind)
    Object.assign(p,{x:-8})
    const a=sim.squads[0][0],o=sim.teams[0][0]
    Object.assign(a,{x:0,z:25,yaw:0})
    Object.assign(o,{mode:'suppress',mark:pos(v.x,v.z)})
    v.f=0
    assert(!supportFire(sim,a,o,null))
    v.f=1
    assert(supportFire(sim,a,o,null))
    finish(sim)
    assert.equal(v.hp,0)
    assert.equal(a.charges,0)
  }
})

test('a rifle strike on moving armor throws metal debris without stamping the street',async()=>{
  const {launch,advanceRounds}=await import('../src/ballistics.js')
  const {Inferno}=await import('../src/inferno.js')
  const {sim,p,v}=firingLane('tank')
  launch(sim,p,p.yaw,p.pitch)
  for(let i=0;i<10&&sim.rounds.length;i++)advanceRounds(sim,1/30)
  const e=sim.events.find(e=>e.type==='impact')
  assert(e.solid&&e.material==='metal')
  assert.equal(e.sourceMobile,v.index)
  const debris=[],decals=[]
  const director=Object.create(Inferno.prototype)
  director.view={sim,clock:1,side:0,effects:{impact:e=>debris.push(e)}}
  director.marks={strike:(...args)=>decals.push(args)}
  director.trigger('combat.round',e)
  assert.equal(debris.length,1)
  assert.equal(decals.length,0)
  director.trigger('combat.round',{...e,sourceMobile:undefined})
  assert.equal(decals.length,1)
})

test('Moving masks match direct footprint and corner tests, including at map edges',()=>{
  const {nav}=new World(emptyMap()),w=nav.width,half=w/2
  const tank=hull('tank',0,0),mobiles=[tank,hull('apc',.6,3.2,.31)]
  for(const [x,z,yaw] of [[0,0,0],[1,2,.7],[half-1,-half+1,1.2],[-half,half,.1],[0,0,1]]){
    Object.assign(tank,{x,z,yaw})
    const steps=mobileMask(nav,mobiles)
    const free=(i,j)=>!mobiles.some(v=>hullContains(v,i-half+.5,j-half+.5,.45))
    for(let row=0;row<w;row++)for(let col=0;col<w;col++){
      for(let k=0;k<8;k++){
        const next=row*w+col+nav.dirs[k],c=next%w,r=Math.floor(next/w)
        if(r<0||r>=w||Math.abs(c-col)>1)continue
        const open=free(c,r)&&(k<4||free(c,row)&&free(col,r))
        assert.equal(!!(steps[row*w+col]&(1<<k)),!open)
      }
    }
  }
})
