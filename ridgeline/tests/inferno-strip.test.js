import test from 'node:test'
import assert from 'node:assert/strict'
import {showFront} from '../src/inferno/strip.js'
import {incidentKinds,taskKinds} from '../src/inferno/config.js'
import {infernoMap} from '../src/inferno/map.js'
import {Mission} from '../src/sim.js'
import {Chart} from '../src/cartography.js'

function front(){
  const b={points:infernoMap().battlefield.points,teams:[[{hp:1},{hp:0}],[{hp:1}]],director:{phase:'lull'}}
  b.task={kind:'respond',point:1,until:20,progress:.55,status:'active'}
  b.incident={kind:'crash',point:1,until:7}
  return b
}
test('field updates keep the army counts, expire independently and leave other missions alone',()=>{
  const battlefield=front(),node={}
  const show=time=>{showFront({time,battlefield},node);return node.textContent.split('\n')}
  const [first,note]=show(1.3)
  assert.match(first,/Regroup.*Rangers 1.*Hostiles 1/)
  assert.match(note,/Helicopter down.*Respond at Market.*Hold 3s with 1 soldier.*55%.*19s left/)
  battlefield.incident={kind:'outage',point:0,until:8}
  assert.match(show(6)[1],/Power outage at West Gate.*Respond at Market/)
  battlefield.task.status='secured'
  assert.match(show(8)[1],/^Respond at Market.*Secured$/)
  battlefield.task.status='lost'
  assert.match(show(9)[1],/Lost$/)
  assert.deepEqual(show(20),[first])
  showFront({time:30},node)
  assert.equal(node.hidden,true)
})
test('all incidents and objectives have labels and authored names stay plain text',()=>{
  const battlefield=front(),node={set innerHTML(_){assert.fail('unsafe markup')}}
  battlefield.points[1].name='<b>Gate\nA</b>'
  for(const [time,kind] of incidentKinds.entries()){
    battlefield.incident={kind,point:1,until:20}
    battlefield.task.kind=taskKinds[time%taskKinds.length]
    showFront({time,battlefield},node)
    assert.doesNotMatch(node.textContent,/undefined|NaN/)
    assert.match(node.textContent.split('\n')[1],/<b>Gate A<\/b>/)
  }
})
test('tactical chart draws the real hold radius and keeps mission labels when a task appears',()=>{
  const sim=new Mission(infernoMap()),b=sim.battlefield
  const chart={map:sim.map,terrain:sim.world.terrain,X:v=>480+6*v,S:6}
  const labels=[],arcs=[]
  const context=new Proxy({
    getTransform:()=>({e:0,f:0}),measureText:t=>({width:t.length*9}),
    fillText:t=>labels.push(t),arc:(x,y,r)=>arcs.push([x,y,r])
  },{get:(t,k)=>t[k]??(()=>{})})
  function plot(){
    labels.length=arcs.length=0
    Chart.prototype.plot.call(chart,context,sim,false,0,0)
  }
  b.task=front().task
  plot()
  assert(labels.includes('RESPOND AT MARKET'))
  assert(labels.includes('EXTRACT'))
  assert(arcs.some(([x,y,r])=>x===480&&y===480&&r===54))
  b.task.status='secured'
  plot()
  assert(!labels.includes('RESPOND AT MARKET'))
  assert(!arcs.some(([x,y,r])=>x===480&&y===480&&r===54))
})
