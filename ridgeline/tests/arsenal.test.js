import test from 'node:test'
import assert from 'node:assert/strict'
import {ARMORY,PARTS,SLOTS,SIGHTS,PLATFORMS,platformsFor,partLabel,issueGuard,braced,
  configure,encodeBuild,decodeBuild,readBuild,fovFor,powerFor} from '../src/arsenal.js'
import {KITS,loadout,normalizeSquad,seat,validSquad,weaponFor} from '../src/kits.js'
import {presets,statLine} from '../src/armory-details.js'
import {emptyMap,item} from '../src/world.js'
import {Mission,up} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {advanceRounds} from '../src/ballistics.js'
import {Replica,snapshot} from '../src/network.js'

const roles=['rifleman','support','recon','engineer']
const players=Object.values(ARMORY).filter(w=>w.role!=='guard')
const pistols=platformsFor('sidearm')
const dt=1/30
const order=(s,type)=>applyCommand(s,0,type,[])
function field(primary,secondary=ARMORY.m17,guards=[]){
  const map=emptyMap()
  map.items.push(...guards)
  const squad=[seat(KITS[primary.role],primary,secondary)]
  const s=new Mission(map,{squads:[squad]})
  s.order(0,0,'hold')
  return s
}
function run(s,n,fire=false){
  s.inputs[0].fire=fire
  for(let i=0;i<n;i++)s.step(dt)
}

test('all issue choices have unique names and legal, reachable parts, presets and stats',()=>{
  const guns=Object.values(ARMORY)
  assert.equal(new Set(guns.map(w=>w.name)).size,44)
  assert.deepEqual(roles.map(role=>platformsFor(role).length),[8,8,8,8])
  assert.equal(pistols.length,6)
  assert.equal(players.length,38)
  for(const s of SLOTS){
    const used=new Set()
    for(const gun of guns){
      const options=gun.compatible[s]
      assert(options.length&&options.length<=32&&Object.isFrozen(options))
      assert.equal(options.length,new Set(options).size)
      for(const id of options){
        used.add(id)
        const w=configure(gun.id,{[s]:id})
        const [title,detail]=partLabel(w,s,id)
        assert(title&&detail&&!title.includes('undefined'))
        assert(Object.isFrozen(w)&&Object.isFrozen(w.slots))
        assert.equal(w.slots[s],id)
        if(w.role!=='guard')assert.doesNotMatch(statLine(w,s,gun),/NaN|undefined/)
      }
    }
    assert.deepEqual(used,new Set(Object.keys(PARTS[s])))
  }
  for(const gun of players){
    const choices=presets(gun)
    assert.equal(choices[0].gun,gun)
    assert.equal(new Set(choices.map(p=>p.gun.key)).size,choices.length)
    for(const p of choices)assert.equal(readBuild(p.gun.key).id,gun.id)
  }
})

test('every legal build round-trips uniquely through the save string and numeric co-op encoding',()=>{
  let total=0
  for(const gun of Object.values(ARMORY)){
    const slots={},seen=new Set()
    function visit(i){
      if(i<SLOTS.length){
        const slot=SLOTS[i]
        for(const id of gun.compatible[slot]){
          slots[slot]=id
          visit(i+1)
        }
        return
      }
      const w=configure(gun.id,slots),code=encodeBuild(w)
      assert(!seen.has(code))
      seen.add(code)
      assert.equal(decodeBuild(code),w)
      assert.equal(readBuild(w.key),w)
      assert(w.mag>0&&w.reserve>0&&w.near>=w.far&&w.reload>0&&w.cool>0&&w.aiCool>=w.cool)
      assert(w.fov>0&&w.handling>0&&w.noise>0&&w.ads>0)
      if(gun.role!=='guard')total++
    }
    visit(0)
    assert.equal(configure(gun.id),gun,'eviction preserves issued build identity')
  }
  assert.equal(total,396080)
  assert.equal(ARMORY.carbine.compatible.finish.length,8)
})

test('legacy kits, incompatible parts, malformed saves, enemy substitutions and invalid wire IDs',()=>{
  for(const kit of Object.values(KITS)){
    const w=loadout(kit.id)
    assert.equal(w.primary,ARMORY[kit.weapon])
    assert.equal(w.sidearm,ARMORY.m17)
    assert.equal(seat(kit),kit.id)
  }
  assert.throws(()=>seat(KITS.miner,ARMORY.carbine))
  assert.throws(()=>seat(KITS.support,ARMORY.lmg,ARMORY.ak47))
  const good=seat(KITS.heavy,configure('p90',{finish:'desert'}),ARMORY.mk23)
  for(const value of [null,[],{},5,'','__proto__','constructor','support|'+ARMORY.lmg.key,
    'heavy|'+ARMORY.m110.key+'|'+ARMORY.m17.key,'miner|'+ARMORY.ak47.key+'|'+ARMORY.m17.key,
    'rifleman|'+ARMORY.carbine.key+'|'+ARMORY.lmg.key,good+'|',good.slice(0,-2),'a'.repeat(211)]){
    assert.equal(loadout(value),null)
    assert(!validSquad([good,good,value,good,good]))
    assert.equal(normalizeSquad([value])[0],'rifleman')
  }
  for(const id of ['__proto__','constructor',null,[],'carbine.x'])assert.equal(configure(id),null)
  for(const parts of [null,[],{cost:0},{optic:'pso'},{feed:'box'},{optic:[]},{under:'__proto__'}])assert.equal(configure('carbine',parts),null)
  assert.equal(configure('mk22',{muzzle:'ultra'}),null)
  assert.equal(configure('sniper',{muzzle:'ultra338'}),null)
  assert.equal(configure('m1014',{feed:'extended'}),null)
  assert.equal(configure('sd',{muzzle:'flash'}),null)
  for(const code of [-1,1.1,NaN,Infinity,{},null,'1',31,32**6*44,Number.MAX_SAFE_INTEGER])assert.equal(decodeBuild(code),null)
})

test('each primary and sidearm fires with its own build and retains its supply through swaps',()=>{
  let index=0
  for(const w of players.filter(p=>!p.pistol)){
    const gun=configure(w.id,{feed:w.compatible.feed.at(-1),finish:'woodland'})
    const arm=ARMORY[pistols[index++%pistols.length].id]
    const s=field(gun,arm),p=s.players[0]
    for(const active of [gun,arm]){
      assert.equal(weaponFor(p),active)
      assert.deepEqual([p.ammo,p.reserve],[active.mag,active.reserve])
      s.shoot(0)
      assert.equal(p.ammo,active.mag-1)
      assert.equal(s.rounds.at(-1).weapon,active)
      s.reload(0)
      assert.equal(p.reload,active.reload)
      assert(order(s,'swap'))
      assert.equal(p.reload,0)
      assert.equal(weaponFor(p,true),active)
      assert.deepEqual([p.stowed,p.spare],[active.mag-1,active.reserve])
      run(s,42)
    }
    assert.equal(weaponFor(p),gun)
    assert.deepEqual([p.ammo,p.stowed],[gun.mag-1,arm.mag-1])
    s.reload(0)
    run(s,Math.ceil(gun.reload/dt))
    assert.deepEqual([p.ammo,p.reserve,p.stowed],[gun.mag,gun.reserve-1,arm.mag-1])
    assert.equal(s.stats.shots,2)
  }
})

test('triggers distinguish burst, automatic, semi and bolt fire, and cancel a burst on weapon changes',()=>{
  for(const [id,n] of [['m16',3],['m110',1],['sniper',2],['carbine',18]]){
    const s=field(ARMORY[id])
    run(s,40,true)
    assert.equal(s.stats.shots,n,id)
    run(s,40)
    run(s,1,true)
    assert.equal(s.stats.shots,n+1)
  }
  for(const cancel of ['zoom','tool','swap']){
    const s=field(ARMORY.m16)
    run(s,1,true)
    if(cancel==='swap')order(s,'swap')
    else s.inputs[0][cancel]=cancel==='zoom'?3:true
    run(s,16)
    assert.equal(s.stats.shots,1,cancel)
  }
  const s=field(ARMORY.m16),p=s.players[0]
  p.ammo=2
  run(s,12,true)
  assert.equal(s.stats.shots,2)
  assert(p.reload>0)
  assert.equal(p.burst,0)
})

test('M1014 reloads one shell at a time, accepts interruption and groups pellet accuracy and reports',()=>{
  const s=field(ARMORY.m1014,ARMORY.g19,[item('guard',-9,52)])
  const p=s.players[0],g=s.guards[0]
  s.order(0,0,'silent')
  p.ammo=2;p.reserve=4
  s.reload(0)
  run(s,18)
  assert.equal(p.ammo,3)
  assert.equal(p.reserve,3)
  assert(p.reload>0)
  s.random=()=>.5
  p.yaw=0;p.pitch=Math.atan2(up(g)-up(p)-.45,p.z-g.z)
  s.shoot(0)
  assert.equal(s.events.filter(e=>e.type==='shot'&&e.id===p.id).length,1)
  assert.equal(p.reload,0)
  assert.equal(p.ammo,2)
  assert.equal(s.rounds.length,8)
  assert.equal(new Set(s.rounds.map(r=>r.group)).size,1)
  assert(order(s,'swap'))
  assert(s.rounds.every(r=>r.weapon===ARMORY.m1014))
  advanceRounds(s,dt)
  assert(g.hp<60)
  assert.equal(s.stats.hits,1)
  assert.equal(s.stats.shots,1)
})

test('suppressors, grips, support, lasers, lights and both styles of variable glass affect play',()=>{
  const bare=configure('carbine',{muzzle:'flash'})
  const agile=configure('carbine',{muzzle:'flash',under:'stop',rail:'scout',feed:'fast'})
  assert(agile.handling>bare.handling&&agile.light&&agile.reload<bare.reload)
  assert(ARMORY.carbine.noise<bare.noise&&ARMORY.carbine.flash<bare.flash)
  const bipod=configure('carbine',{under:'bipod'})
  assert.equal(braced(bipod,{crouch:true,moving:.5}),1)
  assert(braced(bipod,{crouch:true,moving:0})<1)
  assert.equal(braced(bipod,{crouch:false,moving:0}),1)
  const moving=configure('carbine',{rail:'ngal',under:'angled'})
  assert(moving.motionSpread<bare.motionSpread&&moving.laser&&moving.spread<bare.spread)
  assert(configure('carbine',{muzzle:'brake',under:'vertical'}).kick<bare.kick)
  for(const optic of PLATFORMS.carbine.compatible.optic){
    const gun=configure('carbine',{optic}),sight=SIGHTS[optic]
    assert.equal(powerFor(gun,false),sight.power||1)
    if(!sight.low)continue
    assert.equal(powerFor(gun,true),sight.low)
    assert(fovFor(gun,true)>fovFor(gun,false))
    if(sight.flip)assert.equal(fovFor(gun,true),SIGHTS[sight.open].fov)
  }
})

test('guard issue follows map order, covers the patrol catalog and never inherits a player rifle',()=>{
  const map=emptyMap()
  for(let i=0;i<16;i++)map.items.push(item('guard',-40+4*i,-15))
  const s=new Mission(map,{coop:true})
  const ids=s.guards.map((u,i)=>{
    const gun=weaponFor(u)
    if(gun.id!=='svd'&&issueGuard(i).id!=='svd')assert.equal(gun,issueGuard(i))
    assert.equal(gun.role,'guard')
    assert.equal(u.ammo,gun.mag)
    assert.equal(u.reserve,gun.reserve)
    assert(Object.values(gun.compatible).every(list=>list.length===1))
    return gun.id
  })
  assert.equal(ids[0],'ak47')
  assert.equal(ids.filter(id=>id==='svd').length,1)
  assert.deepEqual(new Set(ids),new Set(['ak47','ak74','aks','svd','pkm','rpk']))
})

test('active and holstered reserves receive independent supply up to their own limits',()=>{
  const gun=configure('lmg',{feed:'box'})
  const arm=configure('g19',{feed:'extended'})
  const s=field(gun,arm),p=s.players[0]
  p.reserve=1;p.spare=2
  assert(order(s,'swap'))
  run(s,8)
  s.useTool(0,0,0)
  assert.equal(p.spare,gun.reserve)
  assert.equal(p.reserve,arm.reserve)
  assert.equal(s.stats.roundsShared,gun.reserve+arm.reserve-3)
  assert.deepEqual([p.ammo,p.stowed],[arm.mag,gun.mag])
})

test('a reconnect after command handoffs restores ten builds, ammo, specialty and patrol state atomically',()=>{
  const map=emptyMap()
  map.items.push(item('guard',31,9))
  const roster=['rifleman','support','recon','heavy','grenadier','miner','engineer','support','recon','rifleman'].map((k,i)=>{
    const kit=KITS[k],base=platformsFor(kit.role)[i%8]
    const primary=configure(base.id,Object.fromEntries(SLOTS.map(s=>[s,base.compatible[s].at(-1)])))
    const secondary=configure(pistols[i%6].id,{finish:'woodland'})
    return seat(kit,primary,secondary)
  })
  const host=new Mission(map,{coop:true,squads:[roster.slice(0,5),roster.slice(5)]})
  for(const u of host.friendlies){
    if(u.id%2)host.drawOther(u)
    u.ammo-=1;u.reserve-=u.id;u.spare-=u.id;u.stowed-=1
  }
  assert(host.switchSoldier(0))
  assert(host.switchSoldier(1))
  host.guards[0].ammo=0;host.guards[0].reload=1.6
  const guest=new Mission(map,{coop:true})
  const client=new Replica(guest)
  const equipment=u=>[u.kit,u.slot,u.primary.key,u.sidearm.key,u.drawn,u.ammo,u.reserve,u.stowed,u.spare]
  const before=guest.friendlies.map(equipment)
  const last=host.friendlies.at(-1).id
  for(const [i,value] of [[28,encodeBuild(ARMORY.ak47)],[28,encodeBuild(ARMORY.pdw)],
    [29,encodeBuild(ARMORY.carbine)],[29,32**6*100],[30,-1],[30,2],[28,3.25],[29,NaN]]){
    const malformed=snapshot(host,0)
    malformed.units[last][i]=value
    assert(!client.accept(malformed))
    assert.deepEqual(guest.friendlies.map(equipment),before)
  }
  const snap=JSON.parse(JSON.stringify(snapshot(host,0)))
  assert(client.accept(snap))
  assert.deepEqual(guest.friendlies.map(equipment),host.friendlies.map(equipment))
  assert.deepEqual(guest.players.map(u=>u.id),host.players.map(u=>u.id))
  assert.equal(guest.guards[0].ammo,0)
  assert.equal(guest.guards[0].reload,1.6)
  assert.equal(weaponFor(guest.guards[0]).id,'ak47')
})

test('a single shotgun pattern sends at most one warning per friendly struck',()=>{
  const s=field(ARMORY.m1014)
  const p=s.players[0],a=s.squads[0][0],warnings=[]
  Object.assign(a,{x:p.x,z:p.z-3})
  s.message=text=>{if(text.includes('Friendly fire'))warnings.push(text)}
  s.random=()=>.5
  p.yaw=0;p.pitch=Math.atan2(up(a)-up(p)-.45,3)
  s.shoot(0)
  advanceRounds(s,dt)
  assert(a.hp<60)
  assert.equal(warnings.length,1)
  assert.equal(s.stats.hits,0)
})
