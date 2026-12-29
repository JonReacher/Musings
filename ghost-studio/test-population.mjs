import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {MapEdits,editableMap,editorJSON,move,place} from '../ridgeline/src/editor-state.js'
import {checkMission,defaultMap,dist,edgeDist,emptyMap,fieldTypes,item,pos,roadDist,World} from '../ridgeline/src/world.js'
import {wallSmoothingLevels} from '../ridgeline/src/landform.js'
import {isTheaterProp} from '../ridgeline/src/theater.js'
import {isFoundation} from '../ridgeline/src/foundations.js'
import {Online} from '../ridgeline/src/network.js'
import {Mission} from '../ridgeline/src/sim.js'
import {assetGroups,duplicate,toolKeywords} from './src/editing.js'
import {exportMission,readMission} from './src/files.js'
import {biomes,populationBatch,populationSettings,populationSteps,previewPopulation,removePopulation} from './src/population.js'
import {extendSpan,footprint,inspectSite,outside,overlaps,sitePlan,slopeDegrees} from './src/sites.js'

const terrain=(base='flat',size=160)=>({...emptyMap(),version:2,landform:{size,base,seed:443,relief:100}})
const preview=(map,s={})=>previewPopulation(map,{...populationSettings(map),...s})
const example=name=>readMission(readFileSync(new URL('./examples/'+name+'.json',import.meta.url),'utf8'))
const assertValid=result=>{
  assert.ifError(result.error)
  assert.ok(result.items.length>0)
  assert.ok(result.items.length<=result.target)
  checkMission(result.map)
}

test('categories expose each prop and trail once, with searchable roles and original kits',()=>{
  const kinds=assetGroups.flatMap(([,keys])=>keys)
  assert.deepEqual(kinds.sort(),Object.keys(fieldTypes).filter(k=>fieldTypes[k][3]||k==='road').sort())
  for(const k of kinds.filter(isFoundation))assert.match(toolKeywords(k),/enterable/)
  assert.match(toolKeywords('bush'),/ground cover/)
  assert.match(toolKeywords('palm'),/tree .*siesta village/)
})

test('all biome seeds reproduce full previews on old, painted and generated maps without touching the draft',()=>{
  const painted={...emptyMap(),terrainPaint:'h.'.repeat(3280)+'v',landform:{size:20,notes:'legacy'}}
  for(const m of [emptyMap(),painted,terrain('rolling'),defaultMap()]){
    const map=editableMap(m),before=editorJSON(map)
    for(const [biome,{mix}] of Object.entries(biomes)){
      if(Object.keys(mix).some(isTheaterProp))continue // The v4 mixes have dedicated upgrade checks.
      const settings={biome,seed:4294967295,whole:true,count:110}
      const a=preview(map,settings),b=preview(readMission(before),settings)
      assertValid(a)
      assert.equal(editorJSON(a.map),editorJSON(b.map))
      assert.equal(a.map.version,m.version)
      assert.equal(a.map.seed,m.seed)
      assert.equal(editorJSON(map),before)
      assert.deepEqual(JSON.parse(editorJSON(a.map)).items.slice(0,m.items.length),m.items)
      assert.notDeepEqual(a.items,preview(map,{...settings,seed:0}).items)
      const groups=new Set(a.items.map(o=>o.k==='bush'&&o.s<.7?'low':o.k))
      assert.deepEqual(groups,new Set(Object.keys(mix)))
      if(biome!=='low')assert.ok(preview(map,{...settings,cover:false}).items.every(o=>o.k!=='bush'||o.s>=.8))
    }
  }
})

test('circle placement respects spacing, rotated buildings, every door, graded pads, paths, patrols and squad clearances',()=>{
  const src=terrain()
  src.items.push(item('bodega',-31,-19,1,1.6),item('iglesia',29,10,3,1.5),item('tent',9,30,2),
    item('truck',20,-15,3,1.75),item('fir',10,-16),item('guard',-5,-50),
    {...item('patrol',-45,6),to:pos(15,28)})
  src.roads.push([pos(-79,0),pos(3,0),pos(4,-76)])
  const map=editableMap(src),{sites}=sitePlan(map)
  const settings={radius:74,spacing:5.5,density:100,slope:0}
  const result=preview(map,settings)
  assertValid(result)
  assert.ok(result.items.length>160)
  const patrol=map.items.at(-1)
  for(const [i,o] of result.items.entries()){
    const box=footprint(o),r=Math.hypot(box.a,box.b)
    assert.ok(dist(o,pos(0,0))+r<=74)
    assert.ok(roadDist(map.roads,o.x,o.z)>=2.2+r)
    assert.ok(edgeDist(patrol,patrol.to,o.x,o.z)>=2+r)
    for(const q of [...map.items,...result.items.slice(0,i)]){
      assert.ok(dist(o,q)>=settings.spacing)
      assert.ok(!overlaps(box,footprint(q)))
    }
    for(const {o:prior,box:other,doors} of sites){
      if(isFoundation(prior.k))assert.ok(!overlaps(box,other,3))
      for(const lane of doors)assert.ok(!overlaps(box,lane))
    }
    for(const marker of map.items.slice(0,2))assert.ok(dist(o,marker)>7)
    assert.ok(dist(map.items[3],o)>4.8+Math.min(1,r))
  }
  const world=new World(checkMission(result.map))
  for(const room of world.map.rooms)for(const {x,z,dx,dz} of room.plan.doors)
    for(let i=0;i<=5;i+=.5)assert.equal(world.blocked(x+dx*i,z+dz*i,.36),false)
  assert.ok(world.nav.path(patrol,patrol.to).length>0)
})

test('slope uses both triangle halves and rejects cliff lips at every canyon smoothing level',()=>{
  const peak=(x,z)=>x===2&&z===2?8:0
  assert.equal(slopeDegrees({x:.42,z:.42,a:.2,b:.2},peak),0)
  assert.ok(slopeDegrees({x:.9,z:.9,a:.21,b:.21},peak)>79)
  assert.equal(slopeDegrees({x:4,z:-4,a:5,b:4},(x,z)=>x),45)
  for(const wallSmoothing of wallSmoothingLevels){
    const raw=terrain('canyon',224)
    raw.landform.wallSmoothing=wallSmoothing
    raw.items.push(item('casa',-20,5,1))
    const map=editableMap(raw)
    const settings={radius:52,spacing:2,slope:12,density:60}
    const result=preview(map,settings)
    assertValid(result)
    const world=new World(checkMission(result.map))
    for(const o of result.items)assert.ok(slopeDegrees(footprint(o),world.meshGround)<=12)
    const unrestricted=preview(map,{...settings,slope:60})
    assert.ok(unrestricted.items.some(o=>slopeDegrees(footprint(o),world.meshGround)>12))
  }
})

test('manual heights can be excluded, with clipped circles and exact placement at a 2 km edge',()=>{
  const raw=terrain('flat',2000)
  const i=990*1001+990
  raw.landform.edits=Array.from({length:11},(_,j)=>[i+j*1001,...Array(11).fill(0)])
  const map=editableMap(raw),before=editorJSON(map)
  const settings={x:994,z:994,radius:16,biome:'low',density:100,slope:0,spacing:1}
  assert.match(preview(map,settings).error,/No suitable/)
  const result=preview(map,{...settings,keepGrades:false})
  assertValid(result)
  assert.ok(result.target<Math.PI*16**2/1000*100)
  for(const o of result.items){
    assert.ok(!outside(footprint(o),1000))
    assert.ok(Math.max(Math.abs(o.x),Math.abs(o.z))<=999)
    assert.ok(dist(o,settings)<16)
  }
  assert.equal(editorJSON(map),before)
  assert.equal(editorJSON(result.map.landform),editorJSON(map.landform))
})

test('dense batches cross the old cap, tiny areas saturate safely and blocked drafts stay repairable',()=>{
  const map=editableMap(terrain('flat',512))
  const dense={density:100,whole:true,spacing:1,count:1350}
  const result=preview(map,dense)
  assertValid(result)
  assert.equal(result.items.length,1350)
  const second=preview(result.map,dense)
  assertValid(second)
  assert.equal(second.map.items.length,2704)
  assert.deepEqual(editorJSON(readMission(exportMission(second.map))),editorJSON(second.map))
  assert.ok(preview(map,{radius:9,count:1000000000}).items.length<20)
  assert.match(preview(map,{radius:1}).error,/density/)
  assert.match(preview(map,{density:0}).error,/density/)
  const smaller=preview(map,{...dense,count:5})
  assert.deepEqual(smaller.items,result.items.slice(0,5))
  for(const bad of [{density:NaN},{spacing:0},{biome:'__proto__'},{radius:257},{slope:61},{x:-300},{count:0},{seed:2**32}]){
    assert.throws(()=>preview(map,bad))
  }
  const blocked=new MapEdits(emptyMap())
  blocked.change(m=>place(m,'crate',m.items[0]))
  const before=editorJSON(blocked.map)
  assert.match(preview(blocked.map).error,/blocked/)
  assert.equal(editorJSON(blocked.map),before)
  blocked.change(m=>move(m,{index:4},pos(5,5)))
  assertValid(preview(blocked.map))
})

test('interrupting a saturated scatter leaves the document and the next seeded preview untouched',()=>{
  const map=editableMap(terrain('rolling',512)),before=editorJSON(map)
  const settings={...populationSettings(map),whole:true,count:1100}
  const expected=previewPopulation(map,settings)
  const interrupted=populationSteps(map,{...settings,count:1000000})
  const first=interrupted.next()
  assert.ok(!first.done&&first.value>0&&first.value<settings.count)
  const resumed=populationSteps(map,settings)
  assert.deepEqual(resumed.next(),first)
  assert.equal(interrupted.return().done,true)
  let step
  do step=resumed.next()
  while(!step.done)
  assert.equal(editorJSON(step.value.map),editorJSON(expected.map))
  assert.equal(editorJSON(map),before)
})

test('apply, undo, redo, reopen and cleanup preserve custom records, hand edits and other batches',()=>{
  for(const source of [emptyMap(),terrain('rolling')]){
    source.studioScatter={v:1,batch:1,notes:['unused']}
    source.items[1].terrain='legacy'
    source.roads=[[{x:-60,z:22,label:'west'},pos(64,24)]]
    const authored={...item('fir',2,5),studioScatter:{v:1,batch:1,biome:{toString:null}}}
    source.items.push(authored,{...item('patrol',50,40),to:{x:51,z:24,speed:.5},plan:'ignored'})
    if(source.landform)source.landform.notes={brush:3}
    const history=new MapEdits(source),before=editorJSON(history.map)
    const first=preview(history.map,{count:18})
    assertValid(first)
    assert.equal(history.past.length,0)
    assert.equal(editorJSON(history.map),before)
    assert.equal(populationBatch(first.map,4),null)
    history.change(()=>first.map)
    const planted=editorJSON(history.map)
    assert.equal(history.past.length,1)
    history.undo()
    assert.equal(editorJSON(history.map),before)
    history.redo()
    assert.equal(editorJSON(history.map),planted)
    const next=preview(history.map,{biome:'low',x:-43,count:20})
    assertValid(next)
    history.change(()=>next.map)
    history.change(m=>move(m,{index:6},pos(40,-34)))
    history.change(m=>{m.items[7].s=1.53})
    history.change(m=>duplicate(m,8))
    history.change(m=>place(m,'bush',pos(2,6)))
    const file=JSON.parse(exportMission(history.map))
    file.items[9].annotation='Keep even if the position is unchanged'
    const reopened=new MapEdits(readMission(JSON.stringify(file)))
    const runtime=checkMission(reopened.map)
    assert.ok(runtime.items.every(o=>!Object.hasOwn(o,'studioScatter')))
    assert.equal(populationBatch(reopened.map,6),null)
    assert.equal(populationBatch(reopened.map,7),null)
    const batch=populationBatch(reopened.map,8)
    assert.equal(batch.indices.length,15)
    assert.equal(populationBatch(reopened.map,24).indices.length,20)
    assert.equal(populationBatch(reopened.map,reopened.map.items.length-2),null)
    reopened.change(m=>removePopulation(m,8))
    const remaining=file.items.filter((o,i)=>!batch.indices.includes(i))
    assert.deepEqual(JSON.parse(editorJSON(reopened.map)),{...file,items:remaining})
    assert.deepEqual(remaining.slice(0,6),source.items)
    reopened.undo()
    assert.deepEqual(JSON.parse(exportMission(reopened.map)),file)
  }
})

test('preview checks UTF-8 portability separately from compact gameplay co-op data',()=>{
  const v1=emptyMap()
  v1.notes='山'.repeat(174500)
  const map=editableMap(v1)
  const before=exportMission(map)
  const tooLarge=preview(map)
  assertValid(tooLarge)
  assert.match(tooLarge.warning,/512 KiB/)
  assert.equal(exportMission(map),before)
  const v2=terrain('flat',512)
  v2.landform.edits=[[0,...Array(32000).fill(1200)]]
  const result=preview(editableMap(v2),{whole:true,density:5})
  assertValid(result)
  assert.match(result.warning,/co-op/)
  assert.deepEqual(JSON.parse(exportMission(result.map)),JSON.parse(editorJSON(result.map)))
})

test('planned entrances follow rotated, scaled rooms in file order and warn on either side of an obstruction',()=>{
  const raw=terrain()
  raw.items.push(item('bodega',-32,-25,1,1.25))
  const proposed=item('bodega',16,-25,1,1.25)
  const expected=inspectSite(editableMap(raw),proposed)
  raw.items.push(proposed)
  const map=editableMap(raw)
  const existing=inspectSite(map,map.items[5],5)
  assert.deepEqual(existing.doors,expected.doors)
  assert.ok(existing.doors.every(d=>!d.blocked&&!d.steep))
  const loading=existing.doors.find(d=>d.dz)
  assert.equal(loading.dz,-1)
  assert.equal(inspectSite(map,map.items[4],4).doors.find(d=>d.dz).dz,1)
  const crate=item('crate',loading.x,loading.z)
  const site=inspectSite(map,crate)
  assert.equal(site.conflicts.length,0)
  assert.equal(site.doors[0].owner,'bodega')
  assert.equal(site.doors[0].blocked,true)
  const blocked=editableMap({...raw,items:[...raw.items,crate]})
  assert.ok(inspectSite(blocked,blocked.items[5],5).doors.some(d=>d.blocked))
  assert.ok(inspectSite(blocked,{...crate,x:16,z:-25},6).conflicts.length===1)
  assert.equal(inspectSite(map,item('iglesia',76,0,1,1.5)).edge,true)
  const wall=terrain()
  wall.landform.edits=Array.from({length:4},(_,i)=>[(44+i)*81+37,...Array(7).fill(1800)])
  wall.items.push(item('tent',0,0))
  const hill=editableMap(wall)
  assert.ok(inspectSite(hill,hill.items[4],4).doors.some(d=>d.steep))
  assert.ok(!Object.hasOwn(map.items[4],'plan'))
})

test('a prisoner in a walkable tent is clear while an actual wall over the marker is flagged',()=>{
  const map=example('pine-hollow'),tent=map.items[4],prisoner=map.items[2]
  assert.equal(tent.k,'tent')
  assert.equal(dist(tent,prisoner),0)
  assert.equal(inspectSite(map,tent,4).conflicts.length,0)
  const solid=sitePlan(map).sites[4].o.plan.solids[0]
  const moved={...tent,x:tent.x+prisoner.x-solid.x,z:tent.z+prisoner.z-solid.z}
  assert.ok(inspectSite(map,moved,4).conflicts.some(q=>q.index===2))
})

test('end-to-end placement obeys turn, scale, overlaps, door access, field edge and single-edit history',()=>{
  for(const k of ['wall','fence','adobe','barrier'])for(const r of [0,1,2,3]){
    const source=terrain('rolling')
    source.items.push({...item(k,15.5,3.5,r,1.25),label:'original'})
    const state=new MapEdits(source)
    const before=editorJSON(state.map)
    state.change(m=>extendSpan(m,4,1))
    const next=state.map.items[5],o=state.map.items[4],span=fieldTypes[k][1]*o.s
    assert.deepEqual(next,item(k,o.x+(r%2?0:span),o.z+(r%2?span:0),r,o.s))
    assert.ok(!overlaps(footprint(o),footprint(next)))
    assert.throws(()=>state.change(m=>extendSpan(m,4,1)),/overlaps/)
    assert.equal(state.past.length,1)
    state.undo()
    assert.equal(editorJSON(state.map),before)
  }
  const door=emptyMap()
  door.items.push(item('tent',0,0),item('wall',-6,4))
  assert.throws(()=>extendSpan(door,5,1),/doorway/)
  assert.throws(()=>extendSpan({...door,items:[...door.items,item('fence',0,-74,1)]},6,-1),/edge/)
})

test('populated files reach the co-op guest as ordinary props with matching ground, collision and concealment',t=>{
  for(const map of [editableMap(emptyMap()),example('pine-hollow')]){
    const result=preview(map,{whole:true,spacing:2,biome:'low',count:975-map.items.length})
    assertValid(result)
    const host=new Online({}),guest=new Online({}),packets=[]
    t.after(()=>{host.destroy();guest.destroy()})
    const saved=readMission(exportMission(result.map))
    Object.assign(host,{map:saved,role:'host',partner:{open:true,landform:true,population:true,send:text=>packets.push(JSON.parse(text))}})
    host.offerMap()
    const [manifest,...chunks]=packets
    assert.ok(chunks.length>1&&chunks.length<=(map.version===2?30:12))
    assert.ok(chunks.every(q=>q.data.length<=5500&&!q.data.includes('studioScatter')))
    guest.manifest(manifest)
    for(const part of chunks)guest.receiveMap(part)
    assert.deepEqual(guest.map,checkMission(saved))
    assert.equal(guest.map.items.length,975)
    const before=new World(checkMission(saved)),after=new World(guest.map)
    for(const o of saved.items){
      assert.equal(before.meshGround(o.x,o.z),after.meshGround(o.x,o.z))
      assert.equal(before.blocked(o.x,o.z),after.blocked(o.x,o.z))
      assert.equal(before.brush(o),after.brush(o))
    }
    assert.ok(guest.map.items.every(o=>!Object.hasOwn(o,'studioScatter')))
  }
})

test('actual scatter props provide solid trunks, permeable brush and working concealment in Commander',()=>{
  const map=editableMap(terrain())
  const result=preview(map,{biome:'pine',spacing:6})
  const sim=new Mission(checkMission(readMission(exportMission(result.map))))
  const w=sim.world
  const tree=result.items.find(o=>o.k==='fir')
  const low=result.items.find(o=>o.k==='bush'&&o.s<.7)
  assert.ok(tree&&low)
  for(const o of [tree,low]){
    const a=pos(o.x-1,o.z),b=pos(o.x+1,o.z)
    const y=w.meshGround(o.x,o.z)+1
    assert.equal(w.blocked(o.x,o.z),o===tree)
    assert.equal(w.visible(a,b),o===low)
    assert.equal(w.trace(a,b,y,y)<1,o===tree)
    assert.equal(w.brush(o),o===low)
  }
  const p=sim.players[0]
  Object.assign(p,pos(low.x,low.z))
  sim.inputs[0].crouch=true
  for(let i=0;i<30;i++)sim.step(1/30)
  assert.equal(p.hidden,true)
})
