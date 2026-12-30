import assert from 'node:assert/strict'
import test from 'node:test'
import {effectPresets,makePreset,stampPreset} from './src/effect-presets.js'
import {exportMission,readMission} from './src/files.js'
import {Mission} from '../ridgeline/src/sim.js'
import {Inferno} from '../ridgeline/src/inferno.js'
import {FieldEffects} from '../ridgeline/src/field-effects.js'
import {CuePlayer} from '../ridgeline/src/cue-player.js'
import {configureEffects,MapEdits} from '../ridgeline/src/editor-state.js'
import {effects} from '../ridgeline/src/studio-effects.js'
import {MAX_CUES} from '../ridgeline/src/studio-cues.js'
import {emptyMap} from '../ridgeline/src/world.js'

const anchor={x:-9,z:40}
test('all ten presets survive export, deployment and playback in Commander',()=>{
  assert.equal(new Set(effectPresets.map(p=>p.name)).size,10)
  const reached=new Set()
  for(const preset of effectPresets){
    const map=emptyMap()
    configureEffects(map,stampPreset(preset,anchor,map))
    const sim=new Mission(readMission(exportMission(map)),{night:true})
    const player=new CuePlayer(sim),cues=sim.map.studioEffects.cues
    assert(cues.every(c=>c.group===preset.name))
    const view={sim,side:0,scene:{add(){}},camera:{position:anchor},env:{},effects:new FieldEffects()}
    const fx=view.inferno=new Inferno(view)
    const visual=fx.trigger.bind(fx)
    fx.trigger=(id,...args)=>{
      const ok=visual(id,...args)
      if(ok)reached.add(id)
      return ok
    }
    const sound={battle:{trigger(id){reached.add(id);return true}}}
    for(let i=0;i<=180;i++){
      view.clock=sim.time
      player.frame({sim,side:0,view,sound})
      sim.step(1/30)
    }
    assert(player.played>=cues.length,preset.name)
    assert.equal(sim.rounds.length,0)
    assert.equal(sim.status,'live')
    fx.dispose()
  }
  assert.deepEqual(reached,new Set(effects.map(e=>e.id)))
})

test('mortar whistles precede each impact, noise and smoke at matching positions',()=>{
  const {cues}=effectPresets.find(s=>s.name==='Heavy Mortar Barrage')
  const warnings=cues.filter(c=>c.id==='audio.mortar')
  assert(warnings.length>=3)
  for(const w of warnings)for(const id of ['combat.blast','environment.smoke','audio.artillery']){
    const hit=cues.find(c=>c.id===id&&c.x===w.x&&c.z===w.z)
    assert.equal(hit.interval,w.interval)
    assert(Math.abs(w.delay+w.remaining-hit.delay)<1e-8)
  }
})

test('save relative offsets, detach props and preserve triggers across reuse and undo',()=>{
  const original=[
    {id:'audio.flyover',mode:'global',trigger:{kind:'wave'}},
    {id:'environment.wreck',mode:'attached',item:7,x:12,z:-14,group:'Old',trigger:{kind:'enter',radius:8}},
    {id:'environment.smoke',mode:'path',x:20,z:-17,to:{x:40,z:-11},count:4,delay:.7}
  ]
  const saved=makePreset('  Column ',original)
  assert.equal(saved.name,'Column')
  assert.equal(saved.cues[1].item,undefined)
  assert.equal(saved.cues[1].mode,'point')
  assert.equal(saved.cues[1].group,undefined)
  assert.equal(original[1].item,7)
  assert.deepEqual(makePreset(saved.name,JSON.parse(JSON.stringify(saved.cues))),saved)
  const state=new MapEdits(emptyMap())
  for(let i=0;i<2;i++)state.change(m=>configureEffects(m,[...m.studioEffects?.cues??[],...stampPreset(saved,anchor,m)]))
  const cues=state.map.studioEffects.cues
  assert.equal(cues[0].group,'Column')
  assert.equal(cues[3].group,'Column 2')
  assert.equal(cues[0].mode,'global')
  assert.deepEqual(cues[1].trigger,original[1].trigger)
  assert.equal(cues[1].x,anchor.x)
  assert.equal(cues[2].z,37)
  assert.deepEqual(cues[2].to,{x:19,z:43})
  assert.notEqual(cues[2].to,cues[5].to)
  assert.equal(cues[5].count,4)
  state.undo()
  assert.equal(state.map.studioEffects.cues.length,3)
  state.redo()
  assert.equal(state.map.studioEffects.cues.length,6)
})

test('reject malformed templates, over-capacity stamps and paths across the edge atomically',()=>{
  const template=effectPresets[0],map=emptyMap()
  for(const name of [null,' ','a\nb','x'.repeat(33)])assert.throws(()=>makePreset(name,template.cues))
  for(const list of [[],null,[null],[{id:'unknown'}],Array(MAX_CUES+1).fill(template.cues[0])])
    assert.throws(()=>makePreset('bad',list))
  assert.throws(()=>stampPreset(template,{x:78,z:2},map))
  assert.throws(()=>stampPreset(template,{x:'0',z:0},map))
  assert.equal(map.studioEffects,undefined)
  configureEffects(map,Array(MAX_CUES-1).fill(template.cues[0]))
  const before=exportMission(map)
  assert.throws(()=>stampPreset(template,anchor,map),/limit/)
  assert.equal(exportMission(map),before)
})
