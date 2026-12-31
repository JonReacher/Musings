import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Radial,dial,groupButtons,refreshGroupButtons,slotAt} from '../src/wheel.js'
import {wheelDirection} from '../src/gamepad.js'
import {actions,defaults,sector} from '../src/orders.js'
import {MapUI,gridRef,stickMove,previewRoute,friendlyIcon} from '../src/mapui.js'
import {actionLabel} from '../src/control-hints.js'
import {Mission} from '../src/sim.js'
import {defaultMap,pos} from '../src/world.js'

test('Each annular sector, mouse position and controller direction select the same order',()=>{
  const box={width:489,height:489,left:320,top:70}
  const at=(x,y)=>({clientX:box.left+(.5+x)*box.width,clientY:box.top+(.5+y)*box.height})
  for(let i=0;i<4;i++){
    const angle=i*Math.PI/2,x=Math.sin(angle),y=-Math.cos(angle)
    assert.equal(sector(x,y),i)
    assert.equal(wheelDirection(x,y),i)
    assert.equal(slotAt(at(.36*x,.36*y),box),i)
    assert.equal(slotAt(at(.12*x,.12*y),box,true),i)
    assert.equal(slotAt(at(.12*x,.12*y),box),-1)
    assert.equal(slotAt(at(.68*x,.68*y),box,true),-1)
  }
  assert.equal(slotAt(at(0,0),box),-1)
  assert.equal(sector(.09,.1,.29),-1)
  assert.deepEqual(defaults.main,['hold','free','follow','silent'])
  const svg=dial(defaults.main)
  assert.doesNotMatch(svg,/undefined|NaN|Infinity/)
  assert.equal(svg.match(/class="rw-plate"/g).length,4)
  for(const [i,dir] of ['Top','Right','Bottom','Left'].entries()){
    assert.ok(svg.includes('aria-label="'+dir+' · '+actions[defaults.main[i]][0]+'"'))
  }
})

test('a stick flick issues a single selected order and preserves the other mode',()=>{
  const sim=new Mission(defaultMap(),{coop:true})
  const app={sim,side:0,group:2,order:id=>sim.order(0,2,id)}
  const radial=Object.assign(Object.create(Radial.prototype),{
    app,hover(i){this.index=i},close(){this.active=false}
  })
  const send=(x,y,cancel=false)=>{
    radial.clearInput()
    Object.assign(radial,{active:true,held:true,latched:false,source:'pad'})
    radial.pad([x,y],()=>false,()=>false)
    radial.pad([0,0],n=>cancel&&n===1,n=>n===4)
    assert(!radial.active)
  }
  const state=()=>sim.teams[0].map(o=>[o.mode,o.roe])
  send(0,-1)
  send(1,0)
  assert.deepEqual(state(),[['follow','hold'],['hold','free']])
  send(-1,0,true)
  assert.deepEqual(state(),[['follow','hold'],['hold','free']])
  send(0,1)
  assert.deepEqual(state(),[['follow','hold'],['follow','free']])
  send(-1,0)
  assert.deepEqual(state(),[['follow','hold'],['follow','hold']])
  assert.equal(sim.stats.commands,4)
})

test('Map grid coordinates, analog movement and edges match the rendered 160 m square',()=>{
  assert.equal(gridRef(pos(-80,-80)),'A1')
  assert.equal(gridRef(pos(0,0)),'E5')
  assert.equal(gridRef(pos(80,80)),'H8')
  const start=pos(-10,33)
  assert.deepEqual(stickMove(start,0,0,1),start)
  assert.deepEqual(stickMove(pos(78,-78),1,-1,.1),pos(79,-79))
  assert.ok(stickMove(start,1,0,.1).x>stickMove(start,.5,0,.1).x)
})

test('Map previews follow each selected soldier’s waypoints without starting the route',()=>{
  const sim=new Mission(defaultMap(),{coop:true})
  const dest=pos(0,32),next=pos(11,22)
  for(const side of [0,1])for(const k of [0,1]){
    const pair=sim.teams[side][k],soldier=sim.squads[side][k]
    const route=previewRoute(sim,side,k,next,'route')
    assert.deepEqual(route[0],pos(soldier.x,soldier.z))
    sim.order(side,k+1,'route',next)
    assert.deepEqual(route.at(-1),pair.draft.at(-1))
    const recon=previewRoute(sim,side,k,dest,'recon')
    assert.deepEqual(recon[0],pair.draft.at(-1))
    sim.order(side,k+1,'recon',dest)
    assert.deepEqual({...recon.at(-1),recon:true},pair.draft.at(-1))
    assert.equal(pair.mode,'follow')
    assert.deepEqual(pair.points,[])
  }
  sim.squads[0][0].hp=0
  assert.deepEqual(previewRoute(sim,0,0,next,'route'),[])
  assert.ok(previewRoute(sim,0,1,next,'route').length)
  const team=sim.teams[1][0]
  while(team.draft.length<6)team.draft.push(next)
  assert.deepEqual(previewRoute(sim,1,0,dest,'route'),[])
})

test('Only waypoint edits can be issued from the tactical map',()=>{
  const sim=new Mission(defaultMap()),app={sim,side:0,group:2,order:(id,p)=>sim.order(0,2,id,p)}
  const map=new MapUI(app)
  map.aim(pos(0,32))
  map.issue('route')
  map.issue('recon')
  for(const id of ['free','hold','follow','move','moveRoute','stage','go','mark'])map.issue(id)
  assert.equal(sim.stats.commands,2)
  assert.deepEqual(sim.teams[0][1].draft,[{x:0,z:32,recon:true}])
  assert.equal(sim.teams[0][0].draft.length,0)
  map.issue('undoPoint')
  assert.equal(sim.teams[0][1].draft.length,0)
  map.issue('route')
  map.issue('clearDraft')
  assert.equal(sim.teams[0][1].draft.length,0)
})

test('Map icons address both soldiers or one local soldier in co-op and pairs in solo',()=>{
  const sim=new Mission(defaultMap(),{coop:true})
  for(const side of [0,1]){
    assert.equal(friendlyIcon(sim,side,sim.players[side]),0)
    assert.equal(friendlyIcon(sim,side,sim.players[1-side]),-1)
    for(const soldier of sim.squads[side]){
      assert.equal(friendlyIcon(sim,side,soldier),soldier.slot+1)
      assert.equal(friendlyIcon(sim,1-side,soldier),-1)
    }
  }
  const solo=new Mission(defaultMap())
  assert.deepEqual(solo.squads[0].map(u=>friendlyIcon(solo,0,u)),[1,1,2,2])
})

test('Wheel and map selectors use current co-op names across a leader swap and keep solo pair labels',()=>{
  const app={sim:new Mission(defaultMap()),side:0,group:0,settings:{},input:{label:id=>id}}
  const labels=prefix=>[...groupButtons(app,prefix).matchAll(/<span>([^<]+)<\/span>/g)].map(m=>m[1])
  const action={id:'pair2',name:'Select pair 2'}
  assert.equal(actionLabel(app,action),action.name)
  assert.deepEqual(labels('rw'),['All four','Pair 1','Pair 2'])
  const sim=app.sim=new Mission(defaultMap(),{coop:true})
  for(const side of [0,1]){
    app.side=side
    const [one,two]=sim.squads[side],lead=sim.players[side]
    app.pad=false
    assert.deepEqual(labels('rw'),['Both',one.name,two.name])
    app.pad=true
    assert.equal(actionLabel(app,action),'Select '+two.name)
    assert.deepEqual(labels('map'),[one.name,'Both',two.name])
    const buttons=[1,0,2].map(group=>({dataset:{group},lastElementChild:{}}))
    assert(sim.switchSoldier(side,two.id))
    assert.equal(actionLabel(app,action),'Select '+lead.name)
    refreshGroupButtons({querySelectorAll:()=>buttons},sim,side)
    assert.deepEqual(buttons.map(b=>b.lastElementChild.textContent),[one.name,'Both',lead.name])
  }
})
