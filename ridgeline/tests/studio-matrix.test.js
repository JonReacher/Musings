import test from 'node:test'
import assert from 'node:assert/strict'
import {MeshBasicMaterial,PerspectiveCamera,Scene} from 'three'
import {emptyMap,deploymentWorld,item} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {FieldEffects} from '../src/field-effects.js'
import {Inferno} from '../src/inferno.js'
import {infernoMap} from '../src/inferno/map.js'
import {BattleAudio} from '../src/battle-audio.js'
import {CuePlayer} from '../src/cue-player.js'
import {effects} from '../src/studio-effects.js'
import {cueModes,defaultCue} from '../src/studio-cues.js'
import {MapEdits,configureEffects} from '../src/editor-state.js'
import {readMission,exportMission} from '../../ghost-studio/src/files.js'
import {effectPresets,stampPreset} from '../../ghost-studio/src/effect-presets.js'

// Node supplies the output nodes. Use the actual spatial mix, buffer
// generators, listener, voices and hearing processor before that boundary.
function mixer(sim){
  const param=()=>({cancelScheduledValues(){},setValueAtTime(){},setTargetAtTime(){}})
  const node=()=>({gain:param(),frequency:param(),playbackRate:param(),Q:{},
    connect(){},disconnect(){},start(){this.started=true},stop(){}})
  const ctx={sampleRate:48000,currentTime:0,createGain:node,createOscillator:node,
    createBufferSource:node,createBiquadFilter:node,createBuffer(channels,size){
      const data=new Float32Array(size)
      return {getChannelData:()=>data}
    }}
  const sound={ctx,weaponsAudible:true,effects:node(),ringing:node(),app:{sim,side:0,settings:{}},
    sample(id,make,gain,options){
      assert(gain>0&&options.rate>0)
      assert(make(ctx).getChannelData(0).some(n=>Math.abs(n)>.1),id)
      this.sampled=id
      return true
    }}
  sound.battle=new BattleAudio(sound)
  sound.battle.hearing.connect(ctx,node())
  return sound
}

function street(){
  const map=emptyMap()
  Object.assign(map.items[0],{x:0,z:10})
  Object.assign(map.items[1],{x:7,z:10})
  map.items.push(item('crate',4,8))
  return map
}

function deploy(map,cues,battleSeed=8){
  const edits=new MapEdits(map)
  edits.change(m=>configureEffects(m,cues))
  const exported=exportMission(edits.map)
  const world=deploymentWorld(readMission(exported))
  const sim=new Mission(world.map,{world,night:true,battleSeed})
  const camera=new PerspectiveCamera(58,1.6,.1,250)
  camera.position.set(0,2,17)
  camera.updateMatrixWorld()
  const mobile=new MeshBasicMaterial()
  const view={sim,side:0,clock:0,settings:{},env:{mobile},camera,scene:new Scene(),effects:new FieldEffects(mobile)}
  view.inferno=new Inferno(view)
  const sound=mixer(sim),player=new CuePlayer(sim)
  function frame(){
    view.clock=sound.ctx.currentTime=sim.time
    player.frame({sim,side:0,view,sound},sim.events.splice(0))
  }
  function stop(){
    view.inferno.dispose()
    sound.battle.reset()
    mobile.dispose()
  }
  return {sim,view,sound,player,frame,stop}
}

function checkPool({sim,view,sound},cue){
  const {id}=cue,fx=view.inferno,env=fx.environment,particles=view.effects
  if(id==='combat.blast'||id==='environment.secondary'){
    assert.equal(particles.bursts.get(0,sim.time).s,cue.scale)
  }else if(id==='combat.round'){
    const {start,end,s}=particles.rounds.get(0,sim.time)
    assert(Math.abs(end.x-start.x-cue.distance*Math.sin(cue.direction*Math.PI/180))<1e-6)
    assert.equal(s,cue.scale)
    assert.equal(particles.hits.get(0,sim.time)?.material,cue.material==='air'?undefined:cue.material)
  }else if(id==='combat.muzzle'){
    assert.equal(fx.lights.lights[0].radius,5.8*cue.scale)
  }else if(id==='environment.sparks'||id==='environment.glass'){
    assert(env.damage.shards.count>0)
    assert.equal(env.damage.shards.get(0,sim.time).spark,id==='environment.sparks')
  }else if(id==='environment.power'){
    const outage=env.damage.outages[0]
    assert.equal(outage.radius,cue.radius)
    assert.equal(outage.end,sim.time+cue.duration)
  }else if(id.startsWith('environment.')){
    const site=env.local.sites[0]
    assert.equal(site.kind,id.split('.')[1])
    for(const key of ['duration','scale','radius'])if(key in cue)assert.equal(site[key],cue[key])
    if('direction' in cue)assert.equal(site.normal[0],Math.sin(cue.direction*Math.PI/180))
  }else if(id==='audio.tracks'||id==='audio.flyover'){
    const key=id.split('.')[1],machines=sound.battle.machines,pass=machines[key]
    for(const k of ['duration','speed','gain','altitude'])if(k in cue)assert.equal(pass[k],cue[k])
    assert.equal(pass.dx,Math.sin(cue.direction*Math.PI/180))
    machines.frame(sim,sim.players[0],key==='flyover'?cue.duration/2:.2)
    const {source}=machines.voices.get(key)
    assert(source.started&&source.buffer.getChannelData(0).some(n=>Math.abs(n)>.1))
  }else if(id==='audio.concussion'){
    assert(sound.battle.hearing.tone.started&&sound.battle.hearing.until>sim.time)
  }else assert.equal(sound.sampled,id)
}

test('Studio export to Commander covers every placement and each effect control at both limits or every option',t=>{
  let placements=0,settings=0
  for(const {id,fields} of effects){
    const base={...defaultCue(id,{x:.75,z:10}),height:1.5}
    const rows=cueModes(id).map(mode=>({...base,mode,
      ...({attached:{item:4,x:4,z:8},area:{count:1,spread:1},path:{count:1,to:{x:3,z:8}}}[mode]??{})}))
    placements+=rows.length
    for(const [key,field] of Object.entries(fields))for(const value of field.options??[field.min,field.max]){
      rows.push({...base,[key]:value})
      settings++
    }
    rows.forEach((c,i)=>c.delay=4*i)
    const run=deploy(street(),rows),{sim,view,sound,player}=run
    assert.deepEqual(sim.map.studioEffects.cues,rows)
    for(const [i,entry] of rows.entries()){
      // Seek to each independent case. Clear display slots so a prior
      // facade fire, mixer cooldown or outage cannot satisfy this check.
      view.effects.reset();view.inferno.reset();sound.battle.reset();sound.sampled=null
      sim.time=entry.delay
      run.frame()
      assert.equal(player.played,i+1,JSON.stringify(entry))
      checkPool(run,entry)
    }
    assert.equal(sim.world.smoke.length,0)
    assert.equal(sim.rounds.length,0)
    run.stop()
  }
  t.diagnostic(effects.length+' catalog IDs, '+placements+' placements, '+settings+' settings')
})

test('live Ash Crossing events activate exported cues for territory, waves, vehicle loss, impacts, entry and escalation',()=>{
  const triggers=[{kind:'enter',radius:4},{kind:'capture',point:0},{kind:'loss',point:1},
    {kind:'wave'},{kind:'destroyed'},{kind:'impact'},{kind:'threshold',threshold:1.5}]
  // With mixed infantry, seed 8 sends Market straight from neutral to
  // enemy control. Seed 7 captures it for the Rangers before they lose it.
  const run=deploy(infernoMap(),triggers.map(trigger=>({id:'environment.sparks',x:-5,z:50,trigger})),7)
  const {player,sim}=run
  const market=sim.battlefield.points[1]
  let lostMarket=false
  for(let i=0;i<30*100&&player.played<triggers.length;i++){
    const previous=market.owner
    sim.step(1/30)
    if(previous===0&&market.owner===1)lostMarket=true
    run.frame()
  }
  assert.ok(lostMarket,'The live battle must include a friendly-to-enemy change at Market')
  assert.equal(sim.status,'live')
  assert.equal(sim.stats.shots,0)
  for(const row of player.rows)assert.equal(row.attempts,1,row.cue.trigger.kind)
  assert.equal(player.played,triggers.length)
  assert.equal(sim.battlefield.director.phase,'surge')
  run.stop()
})

test('an exported alarm cue fires after a live sentry raises the alarm',()=>{
  const map=street()
  map.items.push(item('guard',0,-8,2))
  const run=deploy(map,[{id:'environment.power',x:0,z:-8,trigger:{kind:'alarm'}}])
  for(let i=0;i<180&&!run.player.played;i++){
    run.sim.step(1/30)
    run.frame()
  }
  assert.equal(run.sim.stats.alarms,1)
  assert.equal(run.player.played,1)
  assert(run.view.inferno.environment.damage.outages[0].end>run.sim.time)
  run.stop()
})

test('all preset groups reach the real presentation and battlefield audio paths after stamping',()=>{
  for(const preset of effectPresets){
    const map=street(),cues=stampPreset(preset,{x:-6,z:4},map)
    const run=deploy(map,cues)
    assert.deepEqual(run.sim.map.studioEffects.cues,cues)
    for(let i=0;i<180;i++){
      run.sim.step(1/30)
      run.frame()
      run.sound.battle.frame(run.sim,run.sim.players[0],1/30)
    }
    assert(run.player.rows.every(row=>row.last!==null),preset.name)
    assert(run.player.played>=cues.length,preset.name)
    assert.equal(run.sim.stats.shots,0)
    assert.equal(run.sim.world.smoke.length,0)
    run.stop()
  }
})
