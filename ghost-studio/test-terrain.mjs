import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {MapEdits,editorJSON,importMap,move,place} from '../ridgeline/src/editor-state.js'
import {mapSizes,paintString,terrainBases,wallSmoothingLevels} from '../ridgeline/src/landform.js'
import {checkMission,cleanMap,emptyMap,height,item,pos,World} from '../ridgeline/src/world.js'
import {EXFIL,Mission} from '../ridgeline/src/sim.js'
import {configureTerrain,sculptBrush,terrainSettings} from './src/terrain.js'
import {exportMission,readMission} from './src/files.js'

const recipe=(base='flat',size=160)=>({size,base,seed:443,relief:100})
const mission=(...args)=>({...emptyMap(),version:2,landform:recipe(...args)})
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' ≠ '+b)
function paint(state,code,radius=8,from=pos(0,0),to=from,step=1){
  const stroke=sculptBrush(state.map,code,radius,from,step)
  stroke.stroke(to)
  return state.change(stroke.apply)
}

// Measured in af6ee25, including a diagonal cell crossing and both map edges.
test('unmodified alpine and mixed v1 paint keep original height fixtures and file format',()=>{
  const raw={...emptyMap(),terrainPaint:'hrv.'.repeat(1640)+'v'}
  const old=cleanMap(raw)
  assert.equal(cleanMap(emptyMap()).terrain,undefined)
  assert.deepEqual(JSON.parse(exportMission(readMission(JSON.stringify(raw)))),raw)
  const upgraded=importMap(JSON.stringify(raw))
  configureTerrain(upgraded,terrainSettings(upgraded))
  const field=cleanMap(upgraded).terrain
  for(const [x,z,y,painted] of [[-80,-80,11.837982269694846,12.37194538116455],
    [-79.8,47.7,15.110735732554286,16.011976623535155],[0,0,.10638727439808224,1.5937355756759644],
    [45.37,-11.1,-.00039281530941215337,1.4870767390728001],[80,80,16.95352598071225,17.241180419921875]]){
    close(height(x,z),y)
    assert.equal(old.terrain.height(x,z),painted)
    assert.equal(field.height(x,z),painted)
  }
  for(const code of 'fs+-cyb'){
    const state=new MapEdits(raw)
    assert.equal(paint(state,code),true)
    assert.equal(state.map.version,2)
    assert.equal(paintString(state.map)[0],'h')
    state.undo()
    assert.equal(editorJSON(state.map),JSON.stringify(raw))
  }
})

test('only validated versioned recipes, masks and manual runs can become live terrain',()=>{
  const raw=mission()
  for(const landform of [null,undefined,[],{},...[
    {size:2048},{size:161},{size:'160'},{base:'__proto__'},{base:42},{seed:-1},{seed:1.1},
    {seed:2**32},{relief:49},{relief:151},{relief:'90'},{relief:NaN}
  ].map(bad=>({...raw.landform,...bad}))])
    assert.throws(()=>cleanMap({...raw,landform}),/terrain settings/)
  for(const terrainPaint of ['h'.repeat(6561),[],{},[[]],[[0,1,'x']],[[0,1,'.']],[[0,1,'h','v']],
    [[0,1,'r'],[0,2,'c']],[[2,1,'r'],[1,1,'b']],[[6560,2,'y']],[[0,-1,'b']],[[.5,2,'h']],[[1,1.5,'h']]])
    assert.throws(()=>cleanMap({...raw,terrainPaint}),/terrain paint/)
  for(const wallSmoothing of [null,0,{},[],false,'__proto__','high','Natural'])
    assert.throws(()=>cleanMap({...raw,landform:{...raw.landform,wallSmoothing}}),/wall smoothing/)
  for(const edits of [null,1,{},[],[[]],[[0]],[[0,null]],[[0,'0']],[[0,1.1]],[[0,7001]],[[0,-5001]],
    [[1,0],[2,0]],[[0,100,0],[1,25]],[[0,1],[0,1]],[[1.5,0]],[[6560,0,0]],[[6561,0]],[[-1,0]]])
    assert.throws(()=>cleanMap({...raw,landform:{...raw.landform,edits}}),/manual terrain/)
  const data={...raw,landform:{...raw.landform,edits:[[0,-5000],[6560,7000]],height:'ignore'},
    terrainPaint:[[0,6561,'b']],terrain:{bound:Infinity},rooms:[],intel:[{}]}
  const map=checkMission(data)
  assert.equal(map.terrain.height(-80,-80),-50)
  assert.equal(map.terrain.height(80,80),70)
  assert.equal(map.landform.height,undefined)
  assert.equal(map.terrain.bound,80)
  assert.equal(map.intel,undefined)
  assert.equal(map.rooms,undefined)
  assert.equal(Object.hasOwn(JSON.parse(JSON.stringify(map)),'terrain'),false)
})

test('generator, seed, relief and scenery are deterministic independent inputs',()=>{
  const points=Array.from({length:161},(_,i)=>pos(i-80,Math.sin(i)*42))
  const samples=m=>{
    const {terrain}=cleanMap(m)
    return points.map(p=>terrain.height(p.x,p.z))
  }
  for(const base of terrainBases){
    const raw=mission(base),a=samples(raw)
    const b=samples({...raw,landform:{...raw.landform,seed:0}})
    if(base==='flat')assert.ok(a.every(y=>y===0))
    if(!['flat','alpine'].includes(base))assert.notDeepEqual(a,b)
    assert.deepEqual(samples({...raw,seed:987654}),a)
    assert.deepEqual(samples(JSON.parse(JSON.stringify(raw))),a)
    // Grid offsets change the last few bits of fractional coordinates.
    const resized=samples(mission(base,224))
    for(let i=0;i<a.length;i++)assert.ok(Math.abs(resized[i]-a[i])<1e-10)
    const raised=samples({...raw,landform:{...raw.landform,relief:150}})
    for(let i=0;i<a.length;i++)close(raised[i],1.5*a[i])
  }
})

test('flat grading holds a common elevation, feathering into the original hillside',()=>{
  const state=new MapEdits(mission('highlands'))
  const pre=state.map.terrain,level=Math.round(pre.height(-18,14)*100)/100
  paint(state,'f',16,pos(-18,14),pos(18,14))
  const after=state.map.terrain
  for(let x=-18;x<=18;x+=.7)for(let z=6;z<=22;z+=.7)close(after.height(x,z),level)
  const y=after.height(0,26),old=pre.height(0,26)
  assert.ok(Math.abs(y-level)>0&&Math.abs(y-level)<Math.abs(old-level))
  assert.equal(after.height(0,32),pre.height(0,32))
  const saved=editorJSON(state.map)
  assert.equal(state.past.length,1)
  state.undo()
  assert.equal(state.map.landform.edits,undefined)
  state.redo()
  assert.equal(editorJSON(state.map),saved)
  const reopened=checkMission(readMission(saved))
  assert.equal(reopened.terrain.height(3,15),after.height(3,15))
})

test('Rimrock Pass keeps a steep canyon beside a level camp and hill town',()=>{
  const raw=JSON.parse(readFileSync(new URL('./examples/rimrock-pass.json',import.meta.url),'utf8'))
  const map=checkMission(raw)
  assert.equal(map.terrain.bound,1000)
  // Compare the same painted hillside before grading, after the author's
  // strokes and after buildings apply their automatic entrance pads.
  const landform={...raw.landform}
  delete landform.edits
  const uneven=cleanMap({...emptyMap(),version:2,landform,terrainPaint:raw.terrainPaint}).terrain
  for(const [site,x0,z0,x1,z1,rise] of [['camp',8,-36,16,-22,3],['town',32,-24,54,2,12]]){
    const before=[],level=map.terrain.height(x0,z0)
    for(let z=z0;z<=z1;z+=2)for(let x=x0;x<=x1;x+=2){
      before.push(uneven.height(x,z))
      close(map.terrain.base.height(x,z),level)
      close(map.terrain.height(x,z),level)
    }
    assert.ok(Math.max(...before)-Math.min(...before)>rise,site)
  }
  // The rise above the approach spans three cells, retaining a steep face
  // but avoiding a fifteen-metre step between neighbouring vertices.
  const {height}=map.terrain
  assert.ok(height(10,50)-height(4,50)>17)
  for(const x of [4,6,8]){
    const rise=height(x+2,50)-height(x,50)
    assert.ok(rise>3&&rise<10)
    close(height(x,50),uneven.height(x,50))
  }
  const original=cleanMap({...raw,landform:{...landform,wallSmoothing:'off'}}).terrain
  assert.ok(original.height(8,50)-original.height(6,50)>15)
})

test('features replace one another, smooth eases a rock face and unpaint removes both layers',()=>{
  const state=new MapEdits(mission())
  for(const [code,m] of [['h',4],['r',7],['v',-5],['b',-10]]){
    paint(state,code,16)
    close(state.map.terrain.height(0,0),m)
  }
  const span=()=>Math.abs(state.map.terrain.height(8,0)-state.map.terrain.height(10,0))
  for(const code of ['c','y']){
    paint(state,code)
    const wall=span()
    assert.ok(wall>4&&wall<8)
    assert.ok(Math.abs(state.map.terrain.height(6,0)-state.map.terrain.height(12,0))>12)
    const center=state.map.terrain.height(0,0)
    assert.ok(code==='c'?center>10:center< -10)
    paint(state,'s',8,pos(8,0))
    assert.ok(span()>0&&span()<wall*.7)
    assert.equal(state.map.terrain.height(0,0),center)
    paint(state,'.',18)
    assert.equal(state.map.landform.edits,undefined)
    assert.equal(state.map.terrainPaint,undefined)
    assert.equal(state.map.terrain.height(8,0),0)
  }
})

// Mean absolute second difference at 2 m intervals. A straight contour
// scores zero at any angle. The original mask jumps one cell at a time.
function contourRoughness(edges){
  let change=0
  for(let i=2;i<edges.length;i++)change+=Math.abs(edges[i]-2*edges[i-1]+edges[i-2])
  return change/(edges.length-2)
}

test('slanted cliff and canyon contours lose the stair steps while keeping the full drop',()=>{
  // Locate the 8 m contour along both orientations of the mesh diagonal.
  function roughness(ground,sign,slope){
    const edges=[]
    for(let x=-40;x<=40;x+=2){
      let lo=x*slope,hi=lo+28
      assert.ok(sign*ground(x,lo)>14)
      assert.ok(sign*ground(x,hi)<1)
      for(let i=0;i<16;i++){
        const z=(lo+hi)/2
        if(sign*ground(x,z)>8)lo=z
        else hi=z
      }
      edges.push(lo)
    }
    return contourRoughness(edges)
  }
  for(const [code,sign] of [['c',1],['y',-1]])for(const slope of [-.83,-.4,-.25,.25,.4,.83]){
    const state=new MapEdits(mission())
    paint(state,code,12,pos(-62,-62*slope),pos(62,62*slope))
    const original=editorJSON(state.map),steps={}
    for(const wallSmoothing of wallSmoothingLevels){
      state.change(m=>configureTerrain(m,{...recipe(),wallSmoothing}))
      const h=state.map.terrain.height
      steps[wallSmoothing]=roughness(h,sign,slope)
      const ground=checkMission(readMission(exportMission(state.map))).terrain
      for(const z of [0,9,12.25,16,22])assert.equal(ground.height(.7,z),h(.7,z))
      if(wallSmoothing==='natural')assert.equal(editorJSON(state.map),original)
    }
    assert.ok(steps.natural<.22&&steps.natural<steps.off*.35,JSON.stringify(steps))
    assert.ok(steps.light<steps.off&&steps.strong<steps.light)
  }
})

test('generated canyon banks become smoother across seeds without losing either side',()=>{
  // Trace a contour 7 m above the nominal bed on both banks. Along each
  // grid row the intersection can be read directly from adjacent heights.
  function edge(height,z,bed,direction){
    const level=8+.009*z
    for(let i=0;i<74;i+=2){
      const x=bed+i*direction,a=height(x,z),b=height(x+2*direction,z)
      if(a<level&&b>=level)return x+direction*2*(level-a)/(b-a)
    }
    assert.fail('Missing canyon bank at Z '+z)
  }
  const seeds=[...Array(20).keys(),443,1977,134588,4294967295]
  const steps={}
  for(const wallSmoothing of wallSmoothingLevels){
    let change=0
    for(const seed of seeds){
      const raw=mission('canyon',224)
      Object.assign(raw.landform,{seed,wallSmoothing})
      const {height}=cleanMap(raw).terrain,west=[],east=[]
      for(let z=-92;z<=92;z+=2){
        let bed=-26
        for(let x=-24;x<=26;x+=2)if(height(x,z)<height(bed,z))bed=x
        west.push(edge(height,z,bed,-1))
        east.push(edge(height,z,bed,1))
      }
      change+=contourRoughness(west)+contourRoughness(east)
    }
    steps[wallSmoothing]=change/(2*seeds.length)
  }
  assert.ok(steps.natural<steps.off*.7,JSON.stringify(steps))
  assert.ok(steps.off>steps.light&&steps.light>steps.natural&&steps.natural>steps.strong,JSON.stringify(steps))
})

test('wall smoothing is reversible, retains manual grades and avoids changing other features',()=>{
  const state=new MapEdits(mission('canyon'))
  paint(state,'c',12,pos(-48,-48),pos(-48,48))
  paint(state,'f',12,pos(-36,0))
  paint(state,'h',8,pos(46,-32))
  const initial=editorJSON(state.map),{height}=state.map.terrain
  const before=state.map.landform.edits
  const rises=[]
  for(const wallSmoothing of wallSmoothingLevels){
    const changed=state.change(m=>configureTerrain(m,{...terrainSettings(m),wallSmoothing}))
    const next=state.map.terrain.height
    assert.deepEqual(state.map.landform.edits,before)
    for(const [x,z] of [[-36,0],[-34,2],[46,-32],[0,50]])assert.equal(next(x,z),height(x,z))
    rises.push(next(8,50)-next(6,50))
    const saved=editorJSON(state.map)
    if(wallSmoothing==='natural'){
      assert.equal(changed,false)
      assert.equal(saved,initial)
      continue
    }
    assert.equal(changed,true)
    state.undo()
    assert.equal(editorJSON(state.map),initial)
    state.redo()
    assert.equal(editorJSON(state.map),saved)
    state.undo()
  }
  assert.ok(rises[0]>15&&rises[3]>5)
  for(let i=1;i<rises.length;i++)assert.ok(rises[i]<rises[i-1])
})

test('one pass per drag even when it stops, doubles back or crosses an old grade',()=>{
  const state=new MapEdits(mission()),start=pos(-20,0),end=pos(20,0)
  const stroke=sculptBrush(state.map,'+',8,start,.25)
  for(let i=0;i<20;i++){stroke.stroke(end);stroke.stroke(start)}
  assert.equal(state.map.landform.edits,undefined)
  state.change(stroke.apply)
  for(let x=-20;x<=20;x+=2)assert.equal(state.map.terrain.height(x,0),.25)
  paint(state,'-',8,start,end,.5)
  assert.equal(state.map.terrain.height(0,0),-.25)
  paint(state,'h',8)
  assert.ok(state.map.terrain.height(0,0)>1)
  state.undo()
  assert.equal(state.map.terrain.height(0,0),-.25)
})

test('safe resizing retains paint, manual heights and nested fields by world location',()=>{
  const raw=mission('rolling',128)
  raw.terrain={note:'authored'}
  raw.items[0].team={name:'west'}
  raw.landform.notes={layers:['south']}
  raw.roads=[[pos(1,2),{...pos(2,3),speed:2}]]
  const state=new MapEdits(raw)
  paint(state,'c',6,pos(-56,-56))
  paint(state,'+',7,pos(58,58))
  const first=editorJSON(state.map),field=state.map.terrain
  for(const n of [...mapSizes.slice(1),128]){
    state.change(m=>configureTerrain(m,recipe('rolling',n)))
    const map=checkMission(importMap(exportMission(state.map)))
    assert.equal(map.terrain.height(-56,-56),field.height(-56,-56))
    assert.equal(map.terrain.height(58,58),field.height(58,58))
  }
  assert.equal(editorJSON(state.map),first)
  const file=JSON.parse(first)
  assert.deepEqual(file.terrain,raw.terrain)
  assert.deepEqual(file.landform.notes,raw.landform.notes)
  assert.deepEqual(file.roads,raw.roads)
  assert.deepEqual(file.items,raw.items)
  const legacy=new MapEdits({...emptyMap(),landform:{author:'custom'}})
  assert.throws(()=>paint(legacy,'c'),/custom/)
  assert.equal(JSON.parse(editorJSON(legacy.map)).landform.author,'custom')
  assert.equal(legacy.past.length,0)
})

test('shrinks refuse outlying objects, footprints, routes, features and manual edits atomically',()=>{
  const shrink=m=>configureTerrain(m,recipe('flat',128))
  for(const setup of [
    s=>s.change(m=>move(m,{index:0},pos(64,0))),
    s=>s.change(m=>move(m,{index:3},pos(60,0))), // extraction circle, radius 4.8 m
    s=>s.change(m=>place(m,'cabin',pos(62,0))),
    s=>s.change(m=>place(m,'patrol',pos(10,0),0,1,pos(0,70))),
    s=>s.change(m=>{m.roads=[[pos(5,6),pos(7,65)]]}),
    s=>paint(s,'c',4,pos(65,0)),
    s=>paint(s,'+',4,pos(0,-64))
  ]){
    const s=new MapEdits(mission())
    setup(s)
    const file=editorJSON(s.map),steps=s.past.length
    assert.throws(()=>s.change(shrink),/edge|outside|extend|trail/)
    assert.equal(editorJSON(s.map),file)
    assert.equal(s.past.length,steps)
  }
})

test('2 km fields retain precise far-edge contacts, obstacles and patrol limits',()=>{
  const state=new MapEdits(mission('flat',2000))
  paint(state,'c',8,pos(912,980),pos(984,980))
  const raw=JSON.parse(exportMission(state.map))
  assert.ok(JSON.stringify(raw).length<1000)
  raw.items.push(item('wall',982,952),{...item('patrol',982,949),to:pos(982,955)})
  raw.roads=[[pos(-1016,-1016),pos(1016,1016)]]
  const map=checkMission(raw),world=new World(map)
  assert.equal(world.roadDistance(978,978),0)
  assert.equal(world.blocked(982,952),true)
  assert.equal(world.blocked(999.8,999.8),true)
  assert.equal(world.nav.width,2000)
  assert.ok(world.nav.path(map.items.at(-1),map.items.at(-1).to).length>1)
  assert.equal(world.visible(pos(960,960),pos(960,999)),false)
  for(const [x,z] of [[960,988],[960.2,988.3],[961.77,989.63],[999.75,999.5]]){
    const y=world.height(x,z)
    close(world.meshGround(x,z),y)
    close(world.trace(pos(x,z),pos(x,z),y+2,y-1),2/3)
  }
  raw.items.at(-1).to.x=999.01
  assert.throws(()=>checkMission(raw),/outside/)
  raw.items.at(-1).to.x=999
  raw.roads[0][1].z=1016.01
  assert.throws(()=>checkMission(raw),/outside/)
})

test('a squad crosses a 2 km operation and escorts the prisoner from the centre to the far edge',()=>{
  const raw=mission('rolling',2000)
  raw.items=[item('alpha',0,990),item('bravo',25,990),item('prisoner',0,0),item('extract',0,-990)]
  const state=new MapEdits(raw)
  paint(state,'f',22,pos(0,0))
  paint(state,'s',20,pos(0,-982))
  const map=checkMission(readMission(exportMission(state.map)))
  const sim=new Mission(map),player=sim.players[0]
  const walk=(z,sprint)=>{
    Object.assign(sim.inputs[0],{z:1,sprint})
    let steps=30*300
    while(player.z>z&&sim.status==='live'){
      assert.ok(--steps>0,'Squad stopped at '+player.z)
      sim.step(1/30)
      if(steps%300===0)close(player.ground(player.x,player.z),sim.world.meshGround(player.x,player.z))
    }
    sim.inputs[0].z=0
  }
  walk(1.5,true)
  assert.equal(sim.nextInteraction(0)?.action,'vip')
  sim.interact(0)
  walk(-990,false)
  for(let i=0;i<90&&sim.status==='live';i++)sim.step(1/30)
  assert.equal(sim.status,'won')
  assert.ok(player.z<=-989&&sim.prisoner.z<-990+EXFIL)
  for(const ally of sim.squads[0])assert.ok(ally.z<-970)
})
