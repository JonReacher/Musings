import test from 'node:test'
import assert from 'node:assert/strict'
import {territoryBrief,territoryForces,territoryStatus,showFront} from '../src/inferno/strip.js'
import {MapUI} from '../src/mapui.js'
import {InputRouter} from '../src/input-router.js'
import {Chart} from '../src/cartography.js'
import {infernoMap} from '../src/inferno/map.js'
import {Mission} from '../src/sim.js'

const territory={x:2,z:0,radius:29,ratio:2.5,hold:125,minimum:3}

test('Supremacy HUD uses both authoritative counts, reserves and the uninterrupted hold',()=>{
  const t={counts:[0,0],reserves:[77,123],held:0,leader:-1}
  const s={map:{battlefield:{territory}},time:0,territory:t,battlefield:{}}
  const node={children:[{},{firstChild:{},lastChild:{}},{style:{}},{},{}]}
  const [state,forces,bar,reserve]=node.children
  assert.match(territoryBrief(territory),/2.5:1.*125 s.*3 soldiers/)
  assert.equal(territoryStatus(s),'Zone empty')
  t.counts=[2,0]
  assert.equal(territoryStatus(s),'Below minimum')
  t.counts=[4,4]
  assert.equal(territoryStatus(s),'City contested')
  Object.assign(t,{leader:0,counts:[12,3],held:4.8})
  showFront(s,node)
  assert.equal(state.textContent,'Friendly superiority · 2:01')
  assert.equal(forces.firstChild.textContent,'Friendly 12')
  assert.equal(forces.lastChild.textContent,'3 Enemy')
  assert.match(bar.style.background,/80%/)
  assert.match(reserve.textContent,/77.*123/)
  Object.assign(t,{leader:1,counts:[0,6],held:124.999})
  s.time=1
  showFront(s,node)
  assert.equal(state.textContent,'Enemy superiority · 0:01')
  showFront(s,node,'simple')
  assert.equal(node.className,'simple zone')
  assert.equal(node.textContent,'Enemy superiority · 0:01   0 / 6')
  showFront(s,node,false)
  assert.equal(node.hidden,true)
  showFront(s,node,'full')
  assert.equal(node.hidden,false)
  assert.equal(node.className,'territory')
  assert.equal(state.textContent,'Enemy superiority · 0:01')
  showFront({},node)
  assert.equal(node.hidden,true)
})

test('the compact front line prioritizes an active task and responds immediately to a HUD change',()=>{
  const node={},s={time:10,battlefield:{teams:[[{hp:55},{hp:0}],[{hp:90},{hp:60}]],
    points:[{name:'Courtyard',owner:0}],task:{kind:'defend',point:0,status:'active',progress:.2,until:17.4}}}
  showFront(s,node,'simple')
  assert.equal(node.textContent,'Defend Courtyard · 8s')
  showFront(s,node,'full')
  assert.match(node.textContent,/Rangers 1.*Courtyard ▲.*Hostiles 2\nDefend Courtyard.*20%/)
  showFront(s,node,false)
  assert(node.hidden)
  s.battlefield.task.status='secured'
  showFront(s,node,'simple')
  assert.equal(node.textContent,'Rangers 1   /   Hostiles 2')
  assert(!node.hidden)
})

test('Supremacy map shows the measured control radius without rescue or file markers',()=>{
  const map=infernoMap()
  map.battlefield.territory=territory
  const sim=new Mission(map),labels=[],arcs=[]
  const chart={map,terrain:sim.world.terrain,X:v=>480+6*v,S:6}
  const c=new Proxy({
    getTransform:()=>({e:0,f:0}),measureText:t=>({width:t.length*9}),
    fillText:t=>labels.push(t),arc:(x,y,r)=>arcs.push([x,y,r])
  },{get:(t,k)=>t[k]??(()=>{})})
  for(const current of [null,sim]){
    arcs.length=labels.length=0
    Chart.prototype.plot.call(chart,c,current,false,0,0)
    assert(arcs.some(([x,y,r])=>x===492&&y===480&&r===174))
    if(!current)assert(labels.includes('CONTROL ZONE'))
    else assert(labels.includes(map.battlefield.points[0].name.toUpperCase()))
    assert.doesNotMatch(labels.join(' '),/PRISONER|EXTRACT|LEDGER/)
  }
  const app={sim,side:0,settings:{},input:{physical:new Set()}}
  app.input.router=new InputRouter({app})
  const ui=new MapUI(app)
  Object.assign(ui,{page:0,slot:0,zoom:1,pointerInside:true,preview:[],chart:{...chart,ctx:c,draw(){}}})
  for(const [z,where] of [[0,'INSIDE ZONE'],[33,'OUTSIDE ZONE']]){
    ui.cursor={x:0,z}
    ui.drawView(sim,0,0,false,sim.teams[0],0,0)
    assert(labels.at(-1).includes(where),labels.at(-1))
  }
})

test('the briefing identifies each side’s own reserves, capacity and wave schedule',()=>{
  const lines=territoryForces({sides:[
    {start:31,reserve:82,cap:36,interval:18,wave:6},
    {start:25,reserve:0,cap:28,interval:20,wave:2}
  ]})
  assert.match(lines,/Friendly · 31 starting \+ 82 reserves.*6 every 18 s.*36 active/)
  assert.match(lines,/Enemy · 25 starting \+ 0 reserves.*No reinforcement waves.*28 active/)
})
