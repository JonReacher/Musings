import test from 'node:test'
import assert from 'node:assert/strict'
import {audioCatalog,combatCatalog,environmentCatalog} from '../ridgeline/src/effect-catalog.js'
import {effects,effectById,defaultEffect,validEffect,triggerEffect} from '../ridgeline/src/studio-effects.js'
import {emptyMap} from '../ridgeline/src/world.js'
import {Mission} from '../ridgeline/src/sim.js'
import {Inferno} from '../ridgeline/src/inferno.js'
import {FieldEffects} from '../ridgeline/src/field-effects.js'
import {BattleAudio} from '../ridgeline/src/battle-audio.js'
import {barrageKinds} from '../ridgeline/src/inferno/config.js'
import {mobileLabel} from '../ridgeline/src/inferno/hulls.js'
import {effectPresets} from './src/effect-presets.js'
import {collection,collectionEntry} from './src/effect-collection.js'

test('every library card resolves to an editable cue, preset or battlefield tool with a valid sample',()=>{
  assert.equal(new Set(collection.map(e=>e.id)).size,collection.length)
  for(const entry of collection){
    assert.equal(collectionEntry(entry.id),entry)
    assert(validEffect(defaultEffect(entry.sample??entry.id)))
    if(entry.preset)assert(entry.preset.cues.some(c=>c.id===entry.sample))
  }
  const kinds=section=>collection.filter(e=>e.section===section).map(e=>e.kind)
  assert.deepEqual(kinds('barrages'),barrageKinds)
  assert.deepEqual(kinds('vehicles'),Object.keys(mobileLabel))
  assert.deepEqual(kinds('director'),['director'])
  assert.deepEqual(kinds('events'),['events'])
  assert.deepEqual(collection.filter(e=>e.preset).map(e=>e.preset),effectPresets)
})

test('the effects library covers the placeable catalog and validates each input',()=>{
  const ids=Object.keys({...audioCatalog,...combatCatalog,...environmentCatalog})
  assert.deepEqual(effects.map(s=>s.id).sort(),ids.filter(id=>id!=='combat.launch').sort())
  for(const spec of effects){
    const {id,fields}=spec
    assert.equal(effectById(id),spec)
    const record=defaultEffect(id)
    assert.notEqual(record,defaultEffect(id))
    assert(validEffect({id})&&validEffect(record))
    for(const [key,f] of Object.entries(fields)){
      assert.equal(record[key],f.value)
      const valid=f.options??[f.min,f.max]
      for(const value of valid)assert(validEffect({id,[key]:value}))
      const invalid=f.options?['bogus',0,[f.value]]:[NaN,Infinity,f.min-1,f.max+1,String(f.value)]
      for(const value of [null,...invalid])assert.equal(validEffect({id,[key]:value}),false)
    }
  }
  for(const id of ['combat.launch','constructor','__proto__',[],null]){
    assert.equal(effectById(id),undefined)
    assert.equal(defaultEffect(id),undefined)
    assert.equal(validEffect({id}),false)
  }
})

test('visual cues reach the actual Inferno pools without firing, damaging or blocking AI',()=>{
  const sim=new Mission(emptyMap()),before=JSON.stringify(sim.map)
  const view={sim,side:0,clock:0,scene:{add(){}},camera:{position:{x:0,z:0}},env:{},effects:new FieldEffects()}
  const fx=view.inferno=new Inferno(view)
  const at={x:2,y:sim.world.meshGround(2,0),z:0}
  for(const {id,category} of effects)if(category!=='Audio')
    assert.equal(triggerEffect(view,null,{id},at),true,id)
  const {bursts,rounds,hits}=view.effects
  assert.equal(bursts.count,2)
  assert.equal(rounds.count,1)
  assert.equal(hits.get(0,0).material,'stone')
  assert.equal(rounds.get(0,0).end.x,at.x+12)
  assert(triggerEffect(view,null,{id:'combat.round',material:'air',direction:0,distance:7},at))
  assert.equal(rounds.get(0,0).end.z,-7)
  assert.equal(hits.count,1)
  const {local,damage}=fx.environment
  assert(damage.shards.count>0)
  assert.equal(damage.outages[0].end,32)
  for(const [id,spec] of Object.entries(environmentCatalog))if(spec.limit){
    const site=local.sites.find(s=>s.kind===spec.kind)
    assert.equal(site.duration,spec.duration)
    assert.equal(site.radius,spec.radius)
  }
  assert.equal(local.smoke.length,1)
  assert.equal(sim.world.smoke?.length??0,0)
  assert.equal(sim.rounds.length,0)
  assert.equal(sim.events.length,0)
  assert.equal(JSON.stringify(sim.map),before)
  fx.reset()
  assert.equal(fx.environment.local.sites.length,0)
  assert.equal(damage.shards.count,0)
  fx.dispose()
})

test('audio controls reach the mixer and obey range, cooldown, mute and hearing settings',()=>{
  const sim=new Mission(emptyMap()),p=sim.players[0],at={x:p.x+2,y:sim.world.height(p.x,p.z)+1,z:p.z}
  const calls=[]
  // Stub only the output nodes. The mixer handles distance, passes and hearing.
  const param=()=>({cancelScheduledValues(){},setTargetAtTime(){},setValueAtTime(){}})
  const node=()=>({gain:param(),frequency:param(),Q:{},connect(){},start(){},stop(){}})
  const ctx={currentTime:0,sampleRate:48000,createGain:node,createOscillator:node,
    createBiquadFilter:node,createBuffer(){},createBufferSource:node}
  const sound={ctx,app:{settings:{},sim,side:0},weaponsAudible:true,effects:{},
    sample:(id,make,gain,opts)=>calls.push({id,gain,opts})}
  const battle=sound.battle=new BattleAudio(sound)
  battle.hearing.connect(ctx,{})
  for(const id of Object.keys(audioCatalog))assert(triggerEffect(null,sound,{id},at),id)
  assert.equal(calls.length,6)
  assert(calls.every(c=>c.gain>0&&Number.isFinite(c.opts.rate)))
  assert(battle.hearing.until>0)
  assert.equal(battle.machines.flyover.dx,1)
  assert.equal(battle.machines.tracks.speed,5)
  assert.equal(triggerEffect(null,sound,{id:'audio.cannon'},at),false)
  ctx.currentTime++
  assert.equal(triggerEffect(null,sound,{id:'audio.debris'},{...at,x:p.x+40}),false)
  sound.app.settings.blastHearing=false
  assert.equal(triggerEffect(null,sound,{id:'audio.concussion'},at),false)
  sound.weaponsAudible=false
  for(const id of Object.keys(audioCatalog))assert.equal(triggerEffect(null,sound,{id},at),false)
  battle.reset()
  assert.equal(battle.machines.flyover,null)
})

test('only whitelisted effect data reaches a trigger',()=>{
  const calls=[],trigger=(id,e)=>{calls.push(e);return true}
  const view={inferno:{trigger}},sound={battle:{trigger}},at={x:3,y:1,z:4,vehicle:1}
  const record={id:'audio.cannon',type:'shot',event:'vehicle.fire',sourceMobile:0}
  assert(triggerEffect(view,sound,record,at))
  assert.deepEqual(calls,[{x:3,y:1,z:4}])
  assert(!triggerEffect(view,sound,record,{...at,y:NaN}))
  assert(!triggerEffect(view,sound,{id:'combat.blast',scale:-2},at))
  assert(!triggerEffect(view,sound,{id:'combat.launch'},at))
  assert.equal(calls.length,1)
})

test('every exposed field changes the trigger and omitted fields preserve the defaults',()=>{
  function dispatch(record){
    let cue
    const trigger=(id,payload)=>{cue={id,payload};return true}
    assert(triggerEffect({inferno:{trigger}},{battle:{trigger}},record,{x:4,y:2,z:-1}))
    return cue
  }
  for(const {id,fields} of effects){
    const start=dispatch({id})
    assert.deepEqual(start,dispatch(defaultEffect(id)))
    for(const [key,field] of Object.entries(fields)){
      for(const value of field.options??[field.min,field.max]){
        if(value===field.value)continue
        assert.notDeepEqual(dispatch({id,[key]:value}),start,id+' '+key)
      }
    }
  }
})
