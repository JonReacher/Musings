import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Chart} from '../src/cartography.js'
import {MapUI,gridRef,previewRoute,stickMove} from '../src/mapui.js'
import {siestaMap} from '../src/siesta.js'
import {Mission} from '../src/sim.js'
import {pos} from '../src/world.js'

test('Siesta map, stick and pointer agree in overview and at both close scales',()=>{
  const map=siestaMap(),{bound}=map.terrain
  const box={left:73,top:90,width:480,height:480}
  const aim=(u,v,focus,zoom)=>Chart.prototype.fromEvent.call({bound},{
    clientX:box.left+u*box.width,clientY:box.top+v*box.height
  },box,focus,zoom)
  assert.deepEqual(aim(.25,.875),pos(-168,252))
  assert.equal(gridRef(aim(.25,.875),bound),'C8')
  assert.equal(gridRef(aim(0,0),bound),'A1')
  assert.equal(gridRef(aim(1,1),bound),'H8')
  assert.deepEqual(aim(.75,.25,pos(10,-72),3),pos(66,-128))
  assert.deepEqual(aim(.75,.25,pos(10,-72),6),pos(38,-100))
  const corner=stickMove(pos(330,-332),1,-1,.1,bound)
  assert.deepEqual(corner,pos(335,-335))
  assert.deepEqual(aim(1,0,pos(280,-280),6),corner)
  const ui=new MapUI({sim:{guards:[],players:[pos(0,0)]},side:0,pad:true})
  Object.assign(ui,{zoom:6,focus:pos(0,0),chart:{bound},cursorLabel:{}})
  ui.aim(corner)
  assert.deepEqual(ui.focus,pos(280,-280))
  assert.match(ui.cursorLabel.textContent,/H1/)
  // A mouse click immediately after pressing zoom must hit the same
  // world coordinate as the point that was under the cursor beforehand.
  ui.app.pad=false;ui.app.sound={tick(){}}
  Object.assign(ui,{chart:{bound,terrain:map.terrain},zoom:1,focus:pos(0,0),pointerInside:true,zoomLabel(){}})
  const target=aim(.375,.4375)
  ui.aim(target)
  for(const zoom of [3,6,1]){
    ui.toggleZoom()
    assert.equal(ui.zoom,zoom)
    assert.deepEqual(aim(.375,.4375,ui.focus,ui.zoom),target)
  }
})

test('Only Recon snaps to open cases, and the displayed route follows navigation after plotting',()=>{
  const sim=new Mission(siestaMap(),{coop:true})
  const chart=Object.assign(Object.create(Chart.prototype),{legs:new Map()})
  for(const site of sim.intel){
    const point=pos(site.x,site.z+1.5),exact=pos(site.x,site.z)
    assert.deepEqual(previewRoute(sim,0,0,point,'route').at(-1),point)
    const preview=previewRoute(sim,0,0,point,'recon')
    assert.deepEqual(preview.at(-1),exact)
    assert.ok(sim.order(0,1,'recon',point))
    const draft=sim.teams[0][0].draft
    assert.deepEqual(draft.at(-1),{...exact,recon:true})
    const path=chart.plannedPath(sim.world,sim.squads[0][0],draft)
    assert.deepEqual(path.slice(1),preview.slice(1))
    assert.ok(path.every((p,i)=>!i||sim.world.clear(path[i-1],p,.354)))
    assert.ok(sim.order(0,1,'undoPoint'))
    site.done=true
    assert.deepEqual(previewRoute(sim,0,0,point,'recon').at(-1),point)
  }
})

test('Briefing progress on the live map tracks the local objective through extraction',()=>{
  const sim=new Mission(siestaMap(),{coop:true})
  const ui=new MapUI({screen:'map',sim,side:1,group:2,pad:true})
  const output={}
  Object.assign(ui,{chart:{bound:sim.world.bound},cursorLabel:{},timer:0,
    describe(){},drawChart(){},html(k,v){output[k]=v}})
  sim.intel[0].done=true
  sim.intel[2].search={side:1,pair:0,elapsed:1.5}
  ui.frame(.1)
  assert.match(output.objective,/1\/3.*C Radio Hill/)
  assert.match(output.summary,/Select Vale.*Codes.*50%.*Select Knox.*Codes.*50%/s)
  assert.match(output.ally,/Vega.*Pike/s)
  assert.doesNotMatch(output.summary+output.ally,/pair [12]/i)
  sim.intel[2].search.blocked=true
  ui.frame(.1)
  assert.match(output.summary,/Exposed/)
  for(const site of sim.intel){site.done=true;site.search=null}
  sim.saved=true
  ui.frame(.1)
  assert.match(output.objective,/Extract north/)
  assert.doesNotMatch(output.objective,/prisoner|NaN|undefined/i)
})
