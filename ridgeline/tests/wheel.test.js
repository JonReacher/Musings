import {test} from 'node:test'
import assert from 'node:assert/strict'
import {dial,slotAt} from '../src/wheel.js'
import {actions,assign,defaults,pages,presets,sector,validLayout} from '../src/orders.js'
import {gridRef,stickMove,previewRoute,friendlyIcon} from '../src/mapui.js'
import {Mission} from '../src/sim.js'
import {defaultMap,pos} from '../src/world.js'

test('Each annular sector, mouse position and controller direction select the same order',()=>{
  const box={width:489,height:489,left:320,top:70}
  const at=(x,y)=>({clientX:box.left+(.5+x)*box.width,clientY:box.top+(.5+y)*box.height})
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4,x=Math.sin(angle),y=-Math.cos(angle)
    assert.equal(sector(x,y),i)
    assert.equal(slotAt(at(.36*x,.36*y),box),i)
    assert.equal(slotAt(at(.12*x,.12*y),box,true),i)
    assert.equal(slotAt(at(.12*x,.12*y),box),-1)
    assert.equal(slotAt(at(.68*x,.68*y),box,true),-1)
  }
  assert.equal(slotAt(at(0,0),box),-1)
  assert.equal(sector(.09,.1,.29),-1)
  for(const layout of [...Object.values(defaults),...Object.values(presets)]){
    const svg=dial(layout,{edit:true})
    assert.doesNotMatch(svg,/undefined|NaN|Infinity/)
    assert.equal(svg.match(/data-do="wh-slot"/g).length,8)
    assert.equal(svg.match(/class="rw-plate"/g).length,8)
    for(const id of layout)assert.ok(svg.includes(' · '+actions[id][0]+'"'))
  }
})

test('The default wheel has no duplicates and all commands are assignable on every page',()=>{
  const commands=Object.keys(actions).filter(id=>!id.startsWith('@'))
  assert.equal(commands.length,38)
  assert.equal(Object.keys(pages).length,5)
  const slots=Object.values(defaults).flat()
  assert.equal(new Set(slots).size,40)
  // Recon lives on the map by default and can be assigned to a field slot.
  assert.deepEqual(new Set(slots),new Set(Object.keys(actions).filter(id=>!['roe','recon'].includes(id))))
  for(const page of Object.keys(pages)){
    for(let slot=0;slot<8;slot++)for(const id of Object.keys(actions)){
      const layout=validLayout(null)
      const prev=layout[page].indexOf(id),old=layout[page][slot]
      assign(layout,page,slot,id)
      if(id==='@'+page){assert.deepEqual(layout,defaults);continue}
      assert.equal(layout[page][slot],id)
      if(prev!==-1&&prev!==slot)assert.equal(layout[page][prev],old)
      assert.equal(new Set(layout[page]).size,8)
      assert.deepEqual(validLayout(JSON.parse(JSON.stringify(layout))),layout)
    }
  }
  for(const preset of Object.values(presets))assert.equal(new Set(preset).size,8)
  assert.deepEqual(validLayout({movement:['@movement',null,'invalid','__proto__',1,[],{},true]}),defaults)
  assert.equal(defaults.main[0],'move')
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

test('Flank and movement previews include the actual nodes used by both squads',()=>{
  const sim=new Mission(defaultMap(),{coop:true})
  const dest=pos(0,32),next=pos(11,22)
  for(const side of [0,1])for(const k of [0,1]){
    const pair=sim.teams[side][k]
    for(const tool of ['move','flankL','flankR','slip','push']){
      const path=previewRoute(sim,side,k,dest,tool)
      assert.ok(path.length>=2)
      sim.order(side,k+1,tool,dest)
      assert.equal(pair.mode,'move')
      assert.deepEqual(path.at(-1),pair.points.at(-1))
      for(const mark of pair.points)assert.ok(path.some(p=>p.x===mark.x&&p.z===mark.z))
    }
    const route=previewRoute(sim,side,k,next,'route')
    const soldier=sim.squads[side][2*k]
    assert.deepEqual(route[0],pos(soldier.x,soldier.z))
    sim.order(side,k+1,'route',next,true)
    assert.deepEqual(route.at(-1),pair.draft.at(-1))
    assert.deepEqual(pair.points.at(-1),dest)
    assert.deepEqual(previewRoute(sim,side,k,dest,'route')[0],pair.draft.at(-1))
  }
  sim.squads[0][0].hp=sim.squads[0][1].hp=0
  assert.deepEqual(previewRoute(sim,0,0,dest,'move'),[])
  const team=sim.teams[1][0]
  while(team.draft.length<6)team.draft.push(next)
  assert.deepEqual(previewRoute(sim,1,0,dest,'route'),[])
  assert.ok(previewRoute(sim,1,0,dest,'move').length)
})

test('A leader icon addresses everyone, numbered icons select a pair and co-op control stays local',()=>{
  const sim=new Mission(defaultMap(),{coop:true})
  for(const side of [0,1]){
    assert.equal(friendlyIcon(sim,side,sim.players[side]),0)
    assert.equal(friendlyIcon(sim,side,sim.players[1-side]),-1)
    for(const soldier of sim.squads[side]){
      assert.equal(friendlyIcon(sim,side,soldier),soldier.slot<2?1:2)
      assert.equal(friendlyIcon(sim,1-side,soldier),-1)
    }
  }
})
