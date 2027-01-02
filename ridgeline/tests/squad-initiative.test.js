import test from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {emptyMap,item,pos,dist,bearing,diff} from '../src/world.js'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {MAX_HP} from '../src/combat.js'
import {applyCommand} from '../src/commands.js'

function field(...guards){
  const m=emptyMap()
  m.items.push(...guards)
  const s=new Mission(m,{squads:[DEFAULT_SQUAD]})
  s.random=()=>.5
  return s
}
const ticks=(s,n)=>{for(let i=0;i<n;i++)s.step(1/30)}
const shots=s=>s.events.filter(e=>e.type==='shot'&&s.units[e.id].role==='ally')
const place=(u,x,z)=>Object.assign(u,pos(x,z))

test('both squads start on Hold fire and wait for permission to engage a quiet sentry',()=>{
  const m=emptyMap()
  m.items.push(item('guard',-9,35))
  const s=new Mission(m,{coop:true})
  s.guards[0].cool=10 // Keep this sentry from firing back.
  assert(s.teams.flat().every(o=>o.roe==='hold'))
  ticks(s,25)
  assert.equal(shots(s).length,0)
  s.order(0,0,'free')
  s.order(1,0,'silent')
  s.order(0,0,'hold')
  ticks(s,19)
  assert(shots(s).length>0)
  assert(shots(s).every(e=>s.units[e.id].side===0))
  assert(!s.events.some(e=>e.type==='shot'&&s.units[e.id].side===2))
  const n=shots(s).length
  s.order(0,0,'silent')
  ticks(s,90)
  assert.equal(shots(s).length,n)
})

test('the squad picks another open lane, then turns to answer a shooter behind it',()=>{
  const s=field(item('guard',0,0),item('guard',8,-4),item('guard',0,42))
  const a=place(s.squads[0][0],0,16),o=s.teams[0][0]
  const [near,open,rear]=s.guards
  s.order(0,0,'free')
  a.yaw=0
  place(s.squads[0][1],-3,16).yaw=0
  place(s.players[0],0,8)
  assert.equal(s.squadTarget(a,o),open)
  place(s.players[0],6,10)
  assert.equal(s.squadTarget(a,o),near)
  s.order(0,0,'hold')
  s.order(0,0,'silent')
  assert.equal(s.squadTarget(a,o),null)
  for(const u of s.squads[0].slice(2))u.cool=2
  s.damage(rear,s.players[0],10)
  assert.equal(s.squadTarget(a,o),rear)
  ticks(s,36)
  assert(shots(s).some(e=>e.id===a.id&&Math.cos(e.yaw)<-.99))
  assert(shots(s).every(e=>Math.cos(e.yaw)<0))
})

test('Hold fire watches the closest visible contact but only shoots an attacker',()=>{
  const s=field(item('guard',-10,39),item('guard',4,38)),[quiet,attacker]=s.guards
  const a=s.squads[0][0],o=s.teams[0][0]
  s.order(0,0,'hold')
  s.inputs[0].yaw=Math.PI
  ticks(s,18)
  assert(Math.abs(diff(a.yaw,bearing(a,quiet)))<.05)
  assert.equal(shots(s).length,0)
  s.damage(attacker,s.players[0],5)
  assert.equal(s.squadTarget(a,o),attacker)
  ticks(s,40)
  assert(shots(s).length)
  assert.equal(quiet.hp,MAX_HP)
  s.time+=8
  assert.equal(s.squadTarget(a,o),null)
})

test('a distant tag changes the direction of attention without granting fire permission',()=>{
  const map=emptyMap()
  map.items.push(item('guard',6,9))
  const s=new Mission(map),g=s.guards[0],a=s.squads[0][0]
  s.order(0,0,'hold');s.order(0,0,'free')
  a.yaw=-1
  s.inputs[0].yaw=-Math.PI/2
  ticks(s,30)
  assert.equal(a.attention,null)
  g.tagged=g.known=3
  ticks(s,36)
  assert(Math.abs(diff(a.yaw,bearing(a,g)))<.05)
  // A sighting alone should not make a soldier backpedal on a new order.
  assert(s.order(0,1,'move',pos(-14,60)))
  ticks(s,10)
  assert.equal(a.attention,g.id)
  assert(a.moving>1&&Math.abs(diff(a.yaw,bearing(a.previous,a)))<.01)
  assert.equal(shots(s).length,0)
})

test('idle followers scan independently until the wedge moves after three steady seconds',()=>{
  const s=field(),a=s.squads[0][0],input=s.inputs[0],start=pos(a.x,a.z),initial=a.yaw
  input.yaw=Math.PI/2
  ticks(s,75)
  assert.equal(dist(a,start),0)
  assert.equal(a.heading,initial)
  assert.notEqual(a.yaw,initial)
  input.yaw=-Math.PI/2
  ticks(s,89)
  assert.equal(dist(a,start),0)
  assert.equal(a.heading,initial)
  assert.notEqual(a.yaw,initial)
  ticks(s,20)
  assert(dist(a,start)>1)
  assert(Math.abs(diff(a.yaw,bearing(a.previous,a)))<.01)
})

test('solo and co-op soldiers face their own steps on orders and regroup, then scan around that heading',()=>{
  for(const coop of [false,true]){
    const s=new Mission(emptyMap(),{coop})
    const soldiers=s.squads.flat()
    const forward=s.players.map(p=>p.yaw)
    for(const cmd of ['move','follow']){
      for(const p of s.players){
        s.inputs[p.side].yaw=forward[p.side]
        const goal=cmd==='move'?pos(p.x,p.z-20):null
        assert(s.order(p.side,0,cmd,goal))
      }
      for(let i=0;i<30;i++){
        ticks(s,1)
        for(const a of soldiers){
          assert(a.moving>1)
          assert(Math.abs(diff(a.yaw,bearing(a.previous,a)))<.01)
          if(cmd==='follow')assert(Math.cos(diff(a.yaw,s.players[a.side].yaw))<0)
        }
      }
      ticks(s,150)
      assert(soldiers.every(a=>!a.moving))
      const headings=soldiers.map(a=>a.heading)
      for(const p of s.players)s.inputs[p.side].yaw+=p.side?-1.5:1.5
      ticks(s,cmd==='move'?120:45)
      assert.deepEqual(soldiers.map(a=>a.heading),headings)
      assert(soldiers.some((a,j)=>Math.abs(diff(a.yaw,headings[j]))>.4))
    }
  }
})

test('advancing in the new direction accelerates the turn, while strafing and backing up do not',()=>{
  for(const [x,z] of [[1,0],[0,-1],[0,1]]){
    const s=field(),initial=s.players[0].yaw
    Object.assign(s.inputs[0],{x,z,yaw:Math.PI/2})
    ticks(s,16)
    assert.equal(s.formation[0].heading,z===1?Math.PI/2:initial)
  }
})

test('crouching tightens each wedge independently in solo and co-op',()=>{
  for(const coop of [true,false]){
    const s=new Mission(emptyMap(),{coop}),team=s.squads[0],p=s.players[0]
    const other=s.squads[1].map(a=>pos(a.x,a.z))
    s.inputs[0].crouch=true
    ticks(s,120)
    const tight=team.map(a=>dist(a,p))
    assert(team.every(a=>a.crouch&&a.z>p.z))
    assert(team[0].x<p.x&&team.at(-1).x>p.x)
    if(coop)assert(s.squads[1].every((a,j)=>dist(a,other[j])===0))
    s.inputs[0].crouch=false
    ticks(s,90)
    assert(team.every((a,j)=>!a.crouch&&dist(a,p)>tight[j]+.3))
  }
})

test('Move Here and Move Route keep each fire rule while moving and on arrival',()=>{
  for(const route of [false,true])for(const free of [false,true]){
    const s=field(item('guard',-7,31)),o=s.teams[0][0],g=s.guards[0],pin=pos(-14,42)
    g.cool=20
    s.order(0,0,'hold')
    if(free)assert(s.order(0,1,'free'))
    if(route){
      assert(s.order(0,1,'route',pin))
      assert(s.order(0,1,'moveRoute'))
    }else assert(s.order(0,1,'move',pin))
    ticks(s,32)
    assert.equal(o.mode,'move')
    assert.equal(shots(s).length>0,free)
    assert(shots(s).every(e=>s.units[e.id].slot<2))
    ticks(s,160)
    assert.equal(o.mode,'hold')
    assert.equal(o.roe,free?'free':'hold')
    assert.equal(g.hp===MAX_HP,!free)
  }
})

test('after a route the selected pair follows in formation while holding a numbered volley',()=>{
  const s=field(item('guard',-16,31)),g=s.guards[0],p=s.players[0],o=s.teams[0][0]
  const [a,b]=s.squads[0]
  g.cool=20
  s.order(0,0,'hold')
  assert(s.order(0,1,'free'))
  assert(s.order(0,1,'route',pos(-13,43)))
  assert(applyCommand(s,0,'identify',[1,null,g]))
  assert(s.order(0,1,'moveRoute'))
  ticks(s,160)
  assert.equal(o.mode,'hold')
  assert.equal(o.roe,'free')
  assert(dist(a,p)>10&&dist(b,p)>10)
  assert(s.order(0,1,'follow'))
  s.inputs[0].crouch=true
  ticks(s,240)
  assert([a,b].every(u=>u.crouch&&u.z>p.z&&u.x<p.x&&dist(u,p)<5))
  assert(!shots(s).length)
  assert(s.sync[0].assignments.slice(0,2).includes(1))
  p.pitch=.6;s.shoot(0)
  assert(shots(s).length)
  assert.equal(o.roe,'free')
  assert.equal(o.mode,'follow')
  assert.equal(s.teams[0][1].mode,'hold')
})

test('two fallen squadmates get separate rescuers and five full seconds of aid without a Medic order',()=>{
  const s=field(),p=s.players[0],[a,b,c,d]=s.squads[0]
  place(a,-12,52);place(b,-11,52);place(c,-5,53);place(d,-4,53)
  s.damage(p,a,60);s.damage(p,d,60)
  ticks(s,149)
  assert.equal(a.reviver,b.id);assert.equal(d.reviver,c.id)
  assert.equal(s.stats.revives,0)
  ticks(s,1)
  assert.equal(s.stats.revives,2)
  assert.equal(s.stats.commands,0)
  assert.equal(a.hp,MAX_HP);assert.equal(d.hp,MAX_HP)
  ticks(s,1)
  assert(s.squads[0].every(u=>u.attending==null))
})

test('renewed contact breaks off a buddy revive and the squad returns after the fight',()=>{
  const s=field(item('guard',65,-50)),p=s.players[0],g=s.guards[0],[a,b]=s.squads[0]
  place(b,a.x+1,a.z)
  s.damage(p,a,60)
  ticks(s,30)
  assert.equal(a.reviver,b.id)
  place(g,-6,30);s.damage(g,p,5)
  ticks(s,1)
  assert.equal(a.reviver,null)
  assert.equal(a.revive,0)
  ticks(s,24)
  assert(shots(s).length)
  if(g.hp)s.damage(p,g,60)
  ticks(s,30)
  assert.equal(a.revive,0)
  ticks(s,240)
  assert.equal(s.stats.revives,1)
  assert.equal(a.hp,MAX_HP)
})

test('a rifleman goes to a wounded squadmate after a lull, uses a real dressing and regroups',()=>{
  const s=field(item('guard',65,-50)),p=s.players[0],g=s.guards[0],[a,,c]=s.squads[0]
  s.order(0,0,'silent');s.order(0,2,'hold')
  place(c,p.x+10,p.z)
  const home=pos(a.x,a.z)
  s.damage(g,c,21);s.damage(p,g,MAX_HP)
  ticks(s,45)
  assert.equal(a.aid,null);assert.equal(a.charges,2)
  ticks(s,35)
  assert(c.bandage>0&&c.bleeding>0)
  assert.equal(a.charges,2)
  ticks(s,85)
  assert.equal(c.bleeding,0)
  assert.equal(a.aid,c.id)
  ticks(s,90)
  assert.equal(c.hp,MAX_HP);assert.equal(a.charges,1)
  assert.equal(s.stats.healedHP,21)
  assert.equal(s.teams[0][1].mode,'hold')
  ticks(s,135)
  assert(dist(a,home)<1)
  assert.equal(a.aid,null)
})

test('support brings spare magazines and pairs stagger low-magazine reloads',()=>{
  const s=field(),p=s.players[0],[a,b,,d]=s.squads[0]
  s.order(0,2,'hold')
  place(d,p.x+10,p.z)
  d.reserve=0
  ticks(s,130)
  assert.equal(b.charges,1)
  assert(d.reserve>0)
  a.ammo=b.ammo=3
  ticks(s,6)
  assert(a.reload>0&&!b.reload)
  ticks(s,70)
  assert.equal(a.ammo,a.primary.mag)
  assert(b.reload>0)
})

test('automatic aid respects assigned pairs and never takes over a player revival',()=>{
  const s=field(item('guard',-9,30)),[a,b,c,d]=s.squads[0],p=s.players[0]
  s.order(0,0,'silent')
  assert(applyCommand(s,0,'identify',[1,null,s.guards[0]]))
  place(c,p.x+1,p.z);place(d,p.x+8,p.z)
  s.damage(p,c,60)
  s.inputs[0].revive=c.id
  ticks(s,60)
  assert.equal(c.reviver,p.id)
  assert(s.squads[0].every(u=>u.attending==null))
  s.inputs[0].revive=null
  ticks(s,4)
  assert.equal(a.attending,null);assert.equal(b.attending,null)
  assert.equal(d.attending,c.id)
  assert.equal(s.teams[0][0].preSync,'hold')
})
