import test from 'node:test'
import assert from 'node:assert/strict'
import {BattleVoices} from '../src/battle-voices.js'
import {Mission} from '../src/sim.js'
import {infernoMap} from '../src/inferno/map.js'
import {emptyMap,item,pos} from '../src/world.js'
import {snapshot,Replica} from '../src/network.js'
import {SquadRadio} from '../src/radio.js'
import {ARMORY} from '../src/arsenal.js'
import radio from '../assets/radio-cues.json' with {type:'json'}
import shouts from '../assets/shouts.json' with {type:'json'}

function classic(){
  const map=emptyMap()
  map.items.push(item('guard',6,0))
  const sim=new Mission(map)
  Object.assign(sim.players[0],pos(0,0),{yaw:0})
  Object.assign(sim.squads[0][0],pos(-3,0))
  return sim
}
function listen(sim,side=0){
  const p=sim.players[side],played=[]
  const settings={voice:true,radioVolume:85,radioCaptions:true}
  const caption={firstElementChild:{},lastElementChild:{},classList:{toggle(){}},hidden:true}
  const sound={app:{settings},audible:true,radio:new SquadRadio(sim,side),caption,voicing:0,
    line(offset,length,gain,options){
      const source={offset,length,gain,options,addEventListener(type,end){this.end=end},stop(){this.stopped=true}}
      played.push(source)
      return source
    }}
  const voices=new BattleVoices(sound)
  function tick(time,...events){
    sound.radio.now=time
    for(const e of events)voices.event(e,sim,p)
    voices.frame(sim,p)
  }
  return {tick,p,voices,played,settings,sound,caption}
}
const shot=a=>({type:'shot',id:a.id})

test('world shouts select the threatened or nearest AI and follow its location, independently of command audio',()=>{
  const sim=classic(),a=sim.squads[0][0],g=sim.guards[0]
  const {tick,p,played,caption,sound}=listen(sim)
  a.primary=ARMORY.m16
  sound.shouts=shouts
  tick(0,shot(p),...Array(80).fill(shot(g)),shot(a))
  const [friendly]=played
  assert.equal(played.length,1)
  assert.equal(friendly.offset,shouts['friendly.engage'][0])
  assert.equal(friendly.options.shout,'friendly.engage')
  assert.equal(friendly.options.pan,-1)
  assert.equal(caption.firstElementChild.textContent,a.name)
  assert.equal(caption.lastElementChild.textContent,'Engaging!')
  const hurt={type:'damage',cause:'shot',id:g.id}
  tick(2,hurt)
  assert.equal(played.length,1)
  tick(3,hurt)
  const enemy=played[1]
  assert.equal(enemy.options.shout,'enemy.incoming')
  assert.equal(enemy.options.pan,1)
  assert(enemy.gain<friendly.gain&&enemy.options.delay>friendly.options.delay)
  assert.equal(caption.firstElementChild.textContent,'Enemy')
  assert.equal(caption.lastElementChild.textContent,'Get down!')
  assert.equal(sound.voicing,0)
  tick(6,shot(g),shot(a))
  tick(11,shot(a))
  assert.equal(played.length,2,'per actor and per faction phrase limits')
  tick(19,shot(a))
  assert.equal(played.length,3)
})

test('silent, distant and absent actors stay silent, cover filters speech, and squad priority interrupts it',()=>{
  const sim=classic(),g=sim.guards[0],ally=sim.squads[0][0]
  const {tick,played,sound,caption,voices}=listen(sim)
  assert(ally.primary.suppressed)
  tick(0,shot(ally),shot(sim.prisoner),{type:'reload',id:g.id})
  g.x=40
  tick(1,shot(g))
  g.x=14
  sim.world.trace=()=>.45
  tick(2,shot(g))
  g.x=7
  sound.radio.pending.set('order',{})
  tick(3,shot(g))
  sound.radio.pending.clear()
  tick(4)
  assert.equal(played.length,0)
  tick(5,shot(g))
  assert.equal(played.length,1)
  assert(played[0].options.blocked&&played[0].options.cutoff<=1450)
  assert(Object.values(radio).some(bank=>bank.engage[0]+60===Math.round(played[0].offset*1000)))
  voices.interrupt()
  assert(played[0].stopped&&caption.hidden)
  sound.speaker={}
  tick(30,shot(g))
  assert.equal(played.length,1)
  sound.speaker=null
  tick(31,shot(g))
  assert.equal(played.length,2)
  played[0].end()
  g.hp=0
  tick(31.1)
  assert(played[1].stopped&&caption.hidden)
})

test('caption-only, disabled and urgent-only options cannot leak audio or stale messages',()=>{
  const sim=classic(),g=sim.guards[0],{tick,settings,sound,played,voices,caption}=listen(sim)
  settings.radioBrief=true
  tick(0,shot(g))
  settings.radioBrief=false;settings.voice=false
  tick(1,shot(g))
  assert(caption.hidden)
  settings.voice=true;settings.radioVolume=0
  sound.shoutCues=shouts
  tick(2,shot(g))
  assert(!caption.hidden)
  assert.equal(caption.lastElementChild.textContent,'There they are!')
  voices.reset()
  assert(caption.hidden)
  settings.radioVolume=85;sound.audible=false
  tick(4,shot(g))
  assert(!caption.hidden)
  assert.equal(played.length,0)
})

test('Ranger waves and occupied positions use the radio on both peers, with no replay after joining',()=>{
  const map=infernoMap(),host=new Mission(map,{coop:true,battleSeed:7}),guest=new Mission(map,{coop:true,battleSeed:9})
  const alpha=listen(host),bravo=listen(guest,1),replica=new Replica(guest)
  const sync=t=>{host.time=t;assert(replica.accept(snapshot(host,0)));bravo.tick(t)}
  const soldier=host.battlefield.teams[0][0],point=host.battlefield.points[1]
  point.owner=0
  sync(0)
  assert.equal(bravo.played.length,0)
  point.owner=1
  sync(.5)
  Object.assign(soldier,pos(point.x,point.z),{hp:60,waiting:false,dead:false})
  point.owner=0
  alpha.tick(1,{type:'battle',event:'position.taken',point:1,f:0})
  sync(1)
  for(const listener of [alpha,bravo]){
    assert.equal(listener.played.length,1)
    assert.equal(listener.caption.firstElementChild.textContent,'Rangers · Radio')
    assert.equal(listener.played[0].options.at,undefined)
    assert(Object.values(radio).some(bank=>bank.arrive[0]===Math.round(listener.played[0].offset*1000)))
  }
  const wave={type:'battle',event:'infantry.wave',x:soldier.x,z:soldier.z,f:0}
  alpha.tick(8,wave)
  assert.equal(alpha.played.length,1)
  Object.assign(soldier,{hp:0,dead:true})
  sync(16)
  Object.assign(soldier,{hp:60,dead:false})
  alpha.tick(17,wave)
  sync(17)
  for(const listener of [alpha,bravo]){
    assert.equal(listener.played.length,2)
    assert(Object.values(radio).some(bank=>bank.moveHot[0]===Math.round(listener.played[1].offset*1000)))
  }
  Object.assign(soldier,pos(alpha.p.x+2,alpha.p.z))
  alpha.tick(30,shot(soldier))
  assert.equal(alpha.caption.firstElementChild.textContent,'Ranger')
  assert(alpha.played[2].options.at)
})
