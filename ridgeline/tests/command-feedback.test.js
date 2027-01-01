import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {actions,defaults} from '../src/orders.js'
import {emptyMap,pos} from '../src/world.js'

function field(...items){
  const map=emptyMap()
  map.items.push(...items)
  return new Mission(map,{coop:true})
}
function receipt(s,cmd){
  const events=s.events.splice(0)
  const messages=events.filter(e=>e.type==='msg')
  assert.equal(messages.length,1,'The map shows only the last message')
  const orders=events.filter(e=>e.type==='order')
  assert.deepEqual(orders.map(e=>e.cmd),cmd?[cmd]:[])
  return messages[0].text
}

test('One receipt names each available or unavailable co-op soldier',()=>{
  for(const side of [0,1]){
    const s=field(),[first,second]=s.squads[side]
    first.hp=0
    assert(s.order(side,0,'hold'))
    assert.equal(receipt(s,'hold'),first.name+' · No soldier available  /  '+second.name+' · Hold position')
    assert.equal(s.order(side,1,'follow'),false)
    assert.equal(receipt(s),first.name+'  /  No soldier available')
    assert(s.order(side,2,'free'))
    assert.equal(receipt(s,'free'),second.name+'  /  Weapons free')
    assert(s.order(side,0,'roe'))
    assert.match(receipt(s,'silent'),/Hold fire/)
    assert.equal(s.stats.commands,3)
  }
})

test('The four explicit commands and both toggles act immediately on the selected member',()=>{
  const s=field(),[a,b]=s.teams[1]
  for(const cmd of defaults.main){
    assert(s.order(1,2,cmd))
    assert.equal(receipt(s,cmd),'Knox  /  '+actions[cmd][0])
    assert.equal(a.mode,'follow')
    assert.equal(a.roe,'hold')
  }
  assert.equal(b.mode,'follow')
  assert.equal(b.roe,'hold')
  for(const [type,cmd] of [['toggleHold','hold'],['toggleHold','follow'],['order','free'],['order','silent']]){
    assert(applyCommand(s,1,type,[2,'roe']))
    assert.equal(receipt(s,cmd),'Knox  /  '+actions[cmd][0])
  }
})

test('Retired orders and stale network actions cannot change a route or start an attack',()=>{
  const s=field(),point=pos(4,36)
  assert(s.order(0,1,'route',point))
  receipt(s,'route')
  const before=structuredClone(s.teams)
  for(const cmd of ['sync','focus','watch','suppress','mark','return','stage','go','clear','slip',
    'push','flankL','flankR','column','line','spread','tight','sneak','pauseRoute','__proto__']){
    assert(!s.order(0,1,cmd,point))
    assert(!applyCommand(s,0,'quick',[1,cmd,point]))
  }
  for(const type of ['standby','planRoe'])assert(!applyCommand(s,0,type,[1,'free']))
  assert.deepEqual(s.teams,before)
  assert.deepEqual(s.events,[])
})
