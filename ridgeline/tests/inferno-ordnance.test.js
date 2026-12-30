import test from 'node:test'
import assert from 'node:assert/strict'
import {presentBattle} from '../src/inferno/presentation.js'
import {BattleAudio} from '../src/battle-audio.js'

function listener(){
  const visual=[],layers=[],feedback=[],reports=[]
  const sim={battlefield:{vehicles:[]},players:[{x:0,z:0},{x:5,z:0}]}
  const view={sim,side:1,inferno:{trigger:(id,at,scale)=>visual.push({id,at,scale})},
    event:e=>feedback.push(e)}
  const battle={sound:{weaponsAudible:true},events:BattleAudio.prototype.events,
    trigger:(id,at,s,p)=>{
      assert.equal(s,sim)
      assert.equal(p,sim.players[1])
      layers.push({id,at})
    }}
  const weapons={sound:{battle},event:e=>reports.push(e)}
  function fire(kind,extra={},mixer=weapons){
    const e=Object.freeze({type:'battle',event:'barrage.impact',kind,x:8,y:.12,z:-4,time:10,
      radius:6,region:0,cosmetic:false,remaining:0,...extra})
    presentBattle(view,mixer,e)
  }
  return {visual,layers,feedback,reports,fire}
}

test('incoming barrage cues respect the local listener, mute state and impact time',()=>{
  const {fire,layers,visual}=listener()
  const incoming={event:'barrage.incoming',remaining:.7}
  fire('mortar',incoming)
  fire('artillery',{...incoming,x:90})
  fire('mortar',{...incoming,silent:true})
  fire('mortar',incoming,null)
  fire('distant',incoming)
  assert.equal(visual.length,0)
  assert.equal(layers.length,1)
  assert.equal(layers[0].id,'audio.mortar')
  assert.equal(layers[0].at.remaining,.7)
})

test('each live barrage impact feeds one catalog blast, feedback impulse and matching sound layers',()=>{
  const {fire,visual,layers,feedback,reports}=listener()
  fire('mortar')
  fire('artillery')
  assert.deepEqual(visual.map(v=>v.id),['combat.blast','combat.blast'])
  assert(visual[0].scale<visual[1].scale)
  assert.deepEqual(feedback.map(f=>f.kind),['grenade','heavyrocket'])
  assert.deepEqual(reports,feedback)
  assert.deepEqual(layers.map(l=>l.id),Array(2).fill(['audio.artillery','audio.debris','audio.concussion']).flat())
})

test('only decorative smoke and flares enter the preview pool, and background fire causes no listener shock',()=>{
  const {fire,visual,layers,feedback,reports}=listener()
  for(const kind of ['smoke','flare'])fire(kind)
  assert.equal(visual.length,0)
  for(const kind of ['smoke','flare','artillery','mortar'])fire(kind,{cosmetic:true})
  fire('distant')
  assert.deepEqual(visual.map(v=>v.id),['environment.smoke','environment.flare',...Array(3).fill('environment.secondary')])
  assert.equal(visual[0].at.radius,6)
  assert.equal(layers.length,3)
  assert(layers.every(l=>l.id==='audio.artillery'&&l.at.horizon))
  assert.equal(feedback.length+reports.length,0)
})
