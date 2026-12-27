import test from 'node:test'
import assert from 'node:assert/strict'
import {DEFAULT_SQUAD,ROLES,WEAPONS,TOOLS,KITS,kitCode,validSquad,weaponFor} from '../src/kits.js'
import {checkMission,defaultMap,bearing,dist} from '../src/world.js'
import {Mission,up} from '../src/sim.js'
import {toolPreview} from '../src/equipment.js'
import {depotMap,practiceMap} from '../src/practice.js'

test('every kit resolves to a named role, a primary, equipment and a unique HUD code',()=>{
  const all=Object.entries(KITS)
  assert(validSquad(DEFAULT_SQUAD))
  assert.deepEqual(new Set(all.map(([,k])=>k.role)),new Set(Object.keys(ROLES)))
  assert.deepEqual(new Set(all.map(([,k])=>k.weapon)),new Set(Object.keys(WEAPONS)))
  assert.deepEqual(new Set(all.map(([,k])=>k.tool)),new Set(Object.keys(TOOLS)))
  assert.equal(new Set(all.map(([kit])=>kitCode({kit}))).size,all.length)
  for(const [id,k] of all){
    assert.equal(k.id,id)
    assert(validSquad(Array(5).fill(id)))
    assert.equal(weaponFor({kit:id}),WEAPONS[k.weapon])
    assert(TOOLS[k.tool].name&&k.charges>0)
  }
  for(const bad of [null,{},'recon',[],Array(5),[...DEFAULT_SQUAD,'miner'],...[
    '__proto__','constructor','toString','medic',1,{id:'recon'},['rifleman']
  ].map(k=>[...DEFAULT_SQUAD.slice(0,4),k])])assert.equal(validSquad(bad),false)
})

test('Motor Pool starts quietly with a truck and armored carrier in reach of both squads',()=>{
  const original=defaultMap(),copy=structuredClone(original)
  const depot=checkMission(depotMap(original))
  assert.equal(checkMission(practiceMap(original)).name,'Four Pines')
  const s=new Mission(depot,{coop:true,difficulty:'veteran',squads:[['engineer'],['engineer']]})
  assert.deepEqual(s.vehicles.map(v=>[v.k,v.integrity]),[['truck',1],['armor',2]])
  for(const p of s.players)for(const t of s.vehicles){
    const pitch=Math.atan2(t.y+1.45-up(p),dist(p,t))
    const plan=toolPreview(s,p,bearing(p,t),pitch)
    assert.equal(plan.label,t.k==='truck'?'Disable truck':'Damage armor')
    assert(!plan.reason&&!plan.warning)
  }
  for(let i=0;i<30*20;i++)s.step(1/30)
  assert.equal(s.stats.alarms,0)
  assert(s.useTool(0))
  for(let i=0;i<20;i++)s.step(1/30)
  assert.deepEqual(s.vehicles.map(v=>v.integrity),[0,2])
  assert.equal(s.players[0].charges,1)
  assert.equal(s.prisoner.dead,false)
  assert.deepEqual(original,copy)
  assert.deepEqual(defaultMap(),copy)
})
