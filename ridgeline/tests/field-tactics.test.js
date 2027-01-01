import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {alpine,bearing,dist,emptyMap,eyes,item,pos,up} from '../src/world.js'
import {setLean} from '../src/stance.js'
import {advanceRounds,contact,launch} from '../src/ballistics.js'
import {aimPitch} from '../src/trajectory.js'
import {clearShot,downed,secondsLeft,seesTarget} from '../src/combat.js'
import {clearMine} from '../src/equipment.js'
import {infernoMap} from '../src/inferno/map.js'
import {Replica,snapshot} from '../src/network.js'
import {ARMORY} from '../src/arsenal.js'

const dt=1/30
const place=(u,x,z,yaw=0)=>Object.assign(u,{x,z,yaw,pitch:0,crouch:false})
function field(props=[],coop=false){
  const map=emptyMap()
  map.terrain={...alpine,height:()=>0}
  map.items.push(...props,...[0,1,2,3].map(i=>item('guard',30+3*i,-32)))
  const s=new Mission(map,{coop})
  s.random=()=>.5
  return s
}
function shot(sim,u,to){
  const gun=u.primary
  launch(sim,u,bearing(u,to),aimPitch(gun,dist(u,to),to.y-up(u)))
  for(let i=0;i<120&&sim.rounds.length;i++)advanceRounds(sim,dt)
  assert.equal(sim.rounds.length,0)
}

test('small patrols favor CQB and limited Inferno marksmen survive a reconnect',()=>{
  const roles=new Set(['rifleman','recon','engineer','support'])
  assert.deepEqual(field().guards.map(g=>g.kit),['rifleman','engineer','rifleman','support'])
  const host=new Mission(infernoMap('inferno'),{coop:true,battleSeed:17})
  const guest=new Mission(infernoMap('inferno'),{coop:true,battleSeed:2})
  const army=host.battlefield.teams[1]
  assert.deepEqual(new Set(army.map(u=>u.kit)),roles)
  assert(army.filter(u=>u.kit==='recon').length<=2)
  for(let i=0;i<10;i++)host.step(dt)
  assert(new Replica(guest).accept(snapshot(host,0)))
  const issue=sim=>sim.guards.map(u=>[u.kit,u.primary.id,u.ammo])
  assert.deepEqual(issue(guest),issue(host))
})

test('recon spots distant standing targets, engineers react quickly and support controls bursts',()=>{
  const s=field(),p=place(s.players[0],0,-40)
  const [rifle,engineer,recon,support]=s.guards
  Object.assign(recon,{kit:'recon',primary:ARMORY.svd})
  for(const g of s.guards){place(g,0,0);s.perceive(g,.1)}
  assert.equal(rifle.sighted,true)
  assert.equal(recon.sighted,true)
  assert(recon.alert>rifle.alert)
  p.crouch=true;s.perceive(recon,.1)
  assert.equal(recon.sighted,true)
  p.hidden=true;s.perceive(recon,.1)
  assert.equal(recon.sighted,false)
  place(p,0,-10)
  for(const g of s.guards)s.engage(g,p,dt)
  assert(engineer.settle<rifle.settle&&rifle.settle<recon.settle)
  for(const left of [2,1,0]){
    support.cool=0
    s.fireAI(support,p)
    assert.equal(support.burst,left)
    if(left)assert.equal(support.cool,support.primary.cool)
    else assert(support.cool>1)
  }
  support.hp=15;support.cool=0;s.fireAI(support,p)
  assert.equal(support.burst,0)
})

test('only an uninterrupted engineer can clear a mine, and only in line of sight',()=>{
  const s=field(),[rifle,engineer]=s.guards
  const mine={owner:0,x:0,z:0,arm:0}
  s.mines.push(mine)
  assert.equal(clearMine(s,place(rifle,0,2.6),dt),false)
  place(engineer,0,2.6)
  for(let i=0;i<35;i++)s.guardAI(engineer,dt)
  assert.equal(engineer.clearing,mine)
  engineer.stress=1
  assert(!clearMine(s,engineer,dt))
  engineer.stress=0
  for(let i=0;i<44;i++)s.guardAI(engineer,dt)
  assert.equal(s.mines.length,1)
  s.guardAI(engineer,dt)
  assert.equal(s.mines.length,0)
  const blocked=field([item('wall',0,1.3)])
  blocked.mines.push(mine)
  assert(!clearMine(blocked,place(blocked.guards[1],0,2.6),dt))
})

test('both squads wait at the near edge of a partner’s aimed or firing lane and then resume',()=>{
  for(const side of [0,1]){
    const s=field([],true),p=place(s.players[side],0,5),a=place(s.squads[1-side][1],-2,0)
    const cross=()=>s.steer(a,pos(2,0),4,dt)
    p.aim=side===0
    p.trigger=!p.aim
    setLean(p,.5)
    for(let i=0;i<36;i++)cross()
    assert(a.x<eyes(p).x-.6&&a.x>-1)
    assert.equal(a.moving,0)
    p.aim=p.trigger=false
    for(let i=0;i<36;i++)cross()
    assert(a.x>1.6)
  }
})

test('allies move clear if caught in the sights, and can cross behind cover or below the bore',()=>{
  for(const mode of ['inside','cover','low']){
    const s=field(mode==='cover'?[item('shed',0,6)]:[])
    const p=place(s.players[0],0,12),a=place(s.squads[0][1],mode==='inside'?-.1:-2,0)
    p.aim=true;a.crouch=mode==='low'
    for(let i=0;i<40;i++)s.steer(a,pos(2,0),4,dt)
    if(mode==='inside')assert(a.x<-.6)
    else assert(a.x>1.6)
  }
})

test('a peek exposes the moving head and shoulders, while legs stay behind the corner',()=>{
  const s=field(),p=place(s.players[0],0,0)
  setLean(p,1)
  const sweep=(x,y)=>contact(s.world,{x,y,z:-2},{x,y,z:2},[p],0,true)
  assert(sweep(.46,up(p)).head)
  assert.equal(sweep(0,up(p)).hit,null)
  assert.equal(sweep(.46,.25).hit,null)
  assert.equal(sweep(0,.25).hit,p)
  p.previous={x:0,z:0,leanX:-.46,leanZ:0}
  assert(sweep(0,up(p)).head)
  const ally=place(s.squads[0][0],.65,2)
  assert(!clearShot(s,ally,pos(.65,-2),up(ally)))
  const corner=field([item('shed',-2.3,-3)]),g=place(corner.guards[0],0,-9,Math.PI)
  const peeking=place(corner.players[0],0,0)
  assert(!seesTarget(corner.world,g,peeking))
  setLean(peeking,1)
  assert(seesTarget(corner.world,g,peeking))
  g.cool=0;corner.fireAI(g,peeking)
  advanceRounds(corner,dt)
  assert(peeking.hp<60)
})

test('a round hitting a downed ally ends treatment immediately and the death replicates',()=>{
  const s=field([],true),p=place(s.players[0],0,8),a=place(s.squads[1][0],0,0)
  const medic=place(s.squads[1][1],1.7,0)
  s.damage(p,a,60)
  assert(downed(a))
  medic.rescue=medic.attending=a.id
  assert(s.treat(medic,a,1))
  shot(s,p,{x:0,y:1.35,z:0})
  assert(downed(a),'a standing-height round passes overhead')
  shot(s,p,{x:.73,y:.15,z:.1})
  assert(a.dead)
  assert(!downed(a))
  assert.equal(secondsLeft(a),0)
  assert.equal(a.reviver,null)
  assert.equal(medic.attending,null)
  assert(!s.treat(medic,a,5))
  const copy=field([],true)
  assert(new Replica(copy).accept(snapshot(s,0)))
  assert(copy.units[a.id].dead)
  assert.equal(copy.units[a.id].revive,0)
})

test('one shotgun volley can down a standing soldier, a separate hit is lethal, and cover stops it',()=>{
  const s=field(),p=place(s.players[0],0,5),a=place(s.squads[0][0],0,0)
  p.kit='engineer';p.primary=ARMORY.m1014
  shot(s,p,{x:0,y:1.1,z:0})
  assert(downed(a))
  const guard=place(s.guards[0],0,-8)
  shot(s,guard,{x:0,y:.25,z:0})
  assert(a.dead)
  const cover=field([item('wall',0,3)]),b=place(cover.squads[0][0],0,0)
  const shooter=place(cover.players[0],0,6)
  cover.damage(shooter,b,60)
  shot(cover,shooter,{x:0,y:.3,z:0})
  assert(downed(b))
})
