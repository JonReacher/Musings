import {cleanFirefight} from './firefight.js'
import {setCombatMaterial} from './combat-materials.js'
import {hasVillage,villageObstacles,villageSurface} from './canal-village.js'
import {parkedJeep} from './jeep-layout.js'
import {cleanStudioEffects,trackAttachments} from './studio-cues.js'
import {cleanForces,forceId} from './forces/format.js'
import {checkForces} from './forces/geometry.js'
import {cleanBattlefield} from './inferno/config.js'
import {mobileBlocked,mobileMask,traceMobiles} from './inferno/hulls.js'
import {makeSurfaces,surfaceTrace} from './collision.js'
import {VEHICLES} from './kits.js'
import {planInteriors} from './rooms.js'
import {foundationTerrain,isFoundation} from './foundations.js'
import {meshGround,gridGround,placement} from './grounding.js'
import {crossingHeight} from './wall-ground.js'
import {cleanLandform,cleanPaint,generatedTerrain,hasLandform,paintOffsets} from './landform.js'
import {cleanTheater,coverPlant,isTheaterProp,passable,theaterTypes} from './theater.js'
import {earthworks,reshapesGround} from './earthworks.js'
import {cleanEnvironment} from './environment.js'
import {smokeBlocks} from './environment-smoke.js'
import {cleanOperations} from './operation-format.js'
import {checkOperations,resolveOperation} from './operation-layout.js'

// Ground coordinates are metres. North is -Z, headings increase clockwise.
export const BOUND = 80, GRID = 160, PI = Math.PI, TAU = 2*PI
export const clamp = (x,a,b)=>Math.max(a,Math.min(b,x))
export const lerp = (a,b,u)=>a+(b-a)*u
export const dist2=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2
export const dist=(a,b)=>Math.sqrt(dist2(a,b))
export const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
export const bearing=(a,b)=>Math.atan2(b.x-a.x, a.z-b.z)
export const point=(a,heading,r)=>({x:a.x+Math.sin(heading)*r,z:a.z-Math.cos(heading)*r})
export const round=n=>Math.round(n*100)/100
export const pos=(x,z)=>({x,z})
// The feet stay on the walking grid while the head moves around cover.
// Take ground height at the feet, even when leaning out over a drop.
export const base=u=>(u.ground??height)(u.x,u.z)
export const eye=u=>u.hp<=0?.46:(u.prone?.46:u.mountHeight||(u.crouch?1.05:1.62))+(u.lift||0)-.095*(u.lean||0)**2
export const up=u=>base(u)+eye(u)
export const eyes=u=>({x:u.x+(u.leanX||0),y:up(u),z:u.z+(u.leanZ||0)})
export const vaultable=k=>k==='wall'||k==='fence'||k==='barrier'||k==='sandbags'
export function rng(seed,checkpoint=false){
  let n=seed>>>0
  const draw=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}
  if(checkpoint)draw.state=()=>n
  return draw
}
const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
export function height(x,z){
  const ax=Math.abs(x),border=Math.max(Math.abs(z),ax)
  let y=0.36*Math.sin(0.115*x+0.3)*Math.cos(0.12*z)+0.21*Math.sin(z*0.167+x*.045)
    + 9.3*smooth((z-13)/48) + 6.7*smooth((-z-33)/48) + 6.1*smooth((ax-31)/44)
  // Skip hillside detail where its weight is zero.
  if(ax>20)y+=smooth((ax-20)/36)*(2.3*Math.sin(x*0.103+0.067*z)+.96*Math.cos(z*.168))
  if(z>18)y+=smooth((z-18)/46)*1.6*Math.cos(x*.115+1.1)
  if(border>76)y+=smooth((border-76)/70)*(10+7*Math.sin(x*.051+z*.045))
  return y
}
// Dense contour generation samples almost two million points at fixed x
// coordinates. Use sin(a+b) to reuse the column and row factors rather than
// evaluating every trigonometric term at every pixel. Gameplay uses height()
// directly to keep its operation order and deterministic collision checks.
export function heightRows(count,step,origin,ground=height){
  if(ground.rows)return ground.rows(count,step,origin)
  if(ground!==height){
    const row=new Float64Array(count)
    return z=>{
      for(let i=0;i<count;i++)row[i]=ground(origin+i*step,z)
      return row
    }
  }
  const columns=Array.from({length:count},(_,i)=>{
    const x=origin+i*step,ax=Math.abs(x)
    return {x,ax,wave:.36*Math.sin(.115*x+.3),lift:6.1*smooth((ax-31)/44),
      slope:smooth((ax-20)/36),ridge:Math.cos(x*.115+1.1),
      s:Math.sin(x*.045),c:Math.cos(x*.045),sideSin:Math.sin(x*.103),sideCos:Math.cos(x*.103)}
  })
  const row=new Float64Array(count)
  return z=>{
    const wave=Math.cos(.12*z),s=Math.sin(.167*z),c=Math.cos(.167*z)
    const lift=9.3*smooth((z-13)/48)+6.7*smooth((-z-33)/48)
    const ridge=smooth((z-18)/46)*1.6
    const sideSin=Math.sin(.067*z),sideCos=Math.cos(.067*z),side=.96*Math.cos(z*.168)
    for(let i=0;i<count;i++){
      const q=columns[i],border=Math.max(Math.abs(z),q.ax)
      let h=q.wave*wave+.21*(s*q.c+c*q.s)+lift+q.lift
      h+=q.slope*(2.3*(q.sideSin*sideCos+q.sideCos*sideSin)+side)
      h+=ridge*q.ridge
      if(border>76)h+=smooth((border-76)/70)*(10+7*Math.sin(q.x*.051+z*.045))
      row[i]=h
    }
    return row
  }
}
// [display name, width, depth, height]. Terrain follows hills, roofs are solid.
export const types={
  alpha:['Alpha start',2,2,0],bravo:['Bravo start',2,2,0],prisoner:['Prisoner',1,1,0],extract:['Extraction',8,8,0],
  guard:['Guard',1,1,0],patrol:['Patrol',1,1,0],
  cabin:['Chalet',8,6,5.8],barn:['Barn',11,7,6.8],chapel:['Chapel',7,11,9.5],
  shed:['Hut',4.6,4,3.9],wall:['Stone wall',6,.58,1.51],fence:['Fence',6,.26,1.07],
  jeep:['Jeep',2.06,4.34,2.57],
  crate:['Crates',2.15,1.45,1.42],truck:[VEHICLES.truck.name,2.55,5.8,2.55],armor:[VEHICLES.armor.name,3.25,6.5,2.55],
  fir:['Pine',.62,.62,11],rock:['Boulder',3.5,3.1,2.3],bush:['Thicket',2.9,2.9,1.45],
  road:['Trail',4,4,0]
}
// Studio can place the village kit as ordinary props on the alpine map.
export const fieldTypes={...types,
  casa:['Casa',8,6,4.2],posada:['Posada',9,7,6.52],bodega:['Bodega',11,7,5.3],
  iglesia:['Iglesia',9,14,15],kiosk:['Market stall',3.6,1.15,2.95],
  fountain:['Fountain',4,4,2.2],tent:['Canvas tent',5,4,2.85],
  mast:['Radio tower',3.6,3.6,21],kiln:['Chimney',2.8,2.8,13],
  barrier:['Roadblock',4,.73,1.1],desk:['Intel case',2,1.1,1.3],
  cactus:['Cardón',.53,.53,5],palm:['Palm',.58,.58,9],adobe:['Adobe wall',7,.63,2.55],sign:['Signpost',.22,.22,2.95],
  ...theaterTypes
}
// Only trusted, authored scenarios can supply their own terrain code and objectives.
// Untrusted maps always take the bounded mission validation path.
export const isMission=map=>map?.version===1||map?.version===2||map?.version===3||map?.version===4||map?.version===5
export const mapBound=m=>hasLandform(m)?m.landform.size/2:BOUND
export class Scenario {
  constructor(name,seed,terrain){
    this.name=name;this.seed=seed;this.terrain=terrain
    this.items=[];this.roads=[]
  }
}
export const alpine={bound:BOUND,span:196,sight:145,height}

// Match PlaneGeometry and the projectile sweep on both halves of each 2 m cell.
export function gridHeight(elevations,half,x,z){
  const side=2*half+1
  x=x*.5+half;z=z*.5+half
  let i=Math.min(side-2,Math.floor(x)),j=Math.min(side-2,Math.floor(z)),u=x-i,v=z-j,d=1
  if(u+v>1){i++;j++;u=1-u;v=1-v;d=-1}
  const k=i+j*side,h=elevations[k]
  return h+u*(elevations[k+d]-h)+v*(elevations[k+d*side]-h)
}

// One feature per mesh vertex, from the NW corner. Spread each contribution
// over 12 m, including beyond the playable edge. A solid patch reaches its
// target offset, while narrow strokes form rounded crests and channels.
export const PAINT_SIDE=BOUND+1
let lastPaint,lastTerrain
function paintedTerrain(paint){
  // Share the contour sheet across prop edits without pinning one per undo.
  if(paint===lastPaint)return lastTerrain
  const radius=6,half=BOUND/2+radius,side=2*half+1
  const elevations=paintOffsets(paint,PAINT_SIDE,radius)
  for(let z=-half;z<=half;z++)for(let x=-half;x<=half;x++)
    elevations[x+half+(z+half)*side]+=height(2*x,2*z)
  lastPaint=paint
  return lastTerrain={...alpine,painted:true,height:(x,z)=>
    Math.max(Math.abs(x),Math.abs(z))>2*half?height(x,z):gridHeight(elevations,half,x,z)}
}
export const singles=['alpha','bravo','prisoner','extract']
export const actors=['guard','patrol']
export const isSolid=k=>!!fieldTypes[k]?.[3]&&k!=='bush'&&!passable(k)
export const item=(k,x,z,r=0,s=1)=>({k,x,z,r,s})
export function size(o) {
  const [,w,d,h]=fieldTypes[o.k], rot=o.r%2===1, s=o.s||1
  return {w:s*(rot?d:w),d:s*(rot?w:d),h:s*h}
}
export function edgeDist(a,b,x,z) {
  const dx=b.x-a.x,dz=b.z-a.z
  const u=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1)
  return Math.hypot(x-a.x-u*dx,z-a.z-u*dz)
}
export function roadDist(roads,x,z) {
  let d=1e3
  for(let i=0;i<roads.length;i++){
    const line=roads[i]
    for(let j=1;j<line.length;j++) d=Math.min(d,edgeDist(line[j-1],line[j],x,z))
  }
  return d
}
export const at=(map,key)=>map.items.find(o=>o.k===key)
export const clone=v=>JSON.parse(JSON.stringify(v))
// Older co-op guests reject larger item arrays. Current editors and
// missions have no scenery count ceiling. Guards occupy simulation slots.
export const LEGACY_ITEMS=640, MAX_GUARDS=20, MAX_JEEPS=32
export function emptyMap(){
  return {version:1,name:'New operation',seed:443,items:[item('alpha',-9,56),item('bravo',12,56),item('prisoner',2,-14),item('extract',-27,45)], roads:[]}
}
export function defaultMap(){
  const m=emptyMap(), list=m.items
  m.name='First Light'
  m.roads=[
    [[-20,89],[-18,71],[-9,56],[-6,43],[-2,36],[-2,23],[1,13],[1,1],[3,-5],[1,-22],[-6,-34],[-19,-48],[-21,-90]],
    [[-90,-1],[-50,1],[-33,5],[-17,5],[0,2],[19,1],[37,6],[64,5],[90,0]],
    [[-22,5],[-24,-11],[-22,-24],[-6,-34],[15,-33],[29,-23],[29,-6],[32,5]],
    [[10,58],[17,46],[29,34],[35,19],[37,6]],
    [[-6,43],[-27,45],[-42,36],[-47,18],[-45,1]]
  ].map(r=>r.map(([x,z])=>pos(x,z)))
  const add=(...args)=>list.push(item(...args))
  // Village centre. The captive is in an open walled court east of the chapel.
  for(const a of [
    ['chapel',-7,-16,0],['barn',12,-20,1],['cabin',-14,-4,0],['cabin',13,-6,2],
    ['shed',-17,-19,3],['cabin',-10,-28,0],['cabin',6,-29,2],['shed',21,-25,1],
    ['cabin',-31,-9,1],['barn',-31,-22,1],['cabin',23,-11,3],['cabin',39,-6,0],
    ['cabin',14,10,2],['shed',25,14,1],['cabin',-12,15,2],['barn',-28,16,0],
    ['shed',-39,11,0],['cabin',-44,-14,1],['shed',41,18,0],['cabin',19,-39,2],
    ['truck',-5,7,0],['truck',26,-3,2],['truck',-21,-30,1],
    ['crate',4,-11],['wall',-2.1,-12.4,1],['wall',1,-19.8],['wall',6,-17.5,1],
    ['wall',-7,-8],['wall',12,-12],['crate',6.1,-8.1,1],['crate',-1.2,-22,1],
    ['wall',-18,10],['wall',-8,10],['wall',7,6],['wall',20,6],
    ['wall',-21,-11,1],['wall',-21,-18,1],['wall',-15,-24],['wall',-4,-26],
    ['crate',-18,1],['crate',-26,8],['crate',3,19],['crate',-5,21],
    ['fence',9,15],['fence',15,15],['fence',18,12,1],['fence',-18,16,1],
    ['fence',-18,22,1],['fence',-15,25],['fence',-9,25],['fence',-25,-4,1],
    ['wall',30,14],['wall',19,-18,1],['wall',37,-14],['wall',-31,-1],
    ['rock',-9,36,1,1.22],['rock',-12,35,0,.78],['rock',6,30,1,1.32],
    ['rock',11,29],['rock',-23,31,1,1.45],['rock',23,21,1,1.5],
    ['rock',-36,28,0,1.7],['rock',-32,25],['rock',-29,0,0,1.3],
    ['rock',-11,49,0,.75],['rock',19,42,0,.93],['rock',31,-16,0,1.1],
    ['bush',-12,37],['bush',5,32],['bush',10,27],['bush',-20,26],['bush',22,23],
    ['bush',7,12],['bush',-8,2],['bush',-19,-17],['bush',18,-13],['bush',-15,23],
    ['fir',-18,49,0,1.37],['fir',-14,43,0,.91],['fir',1,48,0,1.44],['fir',4,45,0,1.14],
    ['fir',-20,29,0,1.23],['fir',-22,32],['fir',14,36,0,1.22],['fir',19,30,0,1.15],
    ['fir',-19,-9,0,.91],['fir',-9,0,0,.73],['fir',8,8,0,.77],['fir',-30,10],
    ['fir',-16,-14],['fir',18,-22,0,.73],['fir',-1,-29],['fir',22,-3,0,.8],
    ['guard',1,16,2],['guard',-13,8,1],['guard',8,-3,2],['guard',-3,-6,3],
    ['guard',1,-17,3],['guard',-17,-26,0],['guard',17,-27,1],['guard',28,9,2]
  ])add(...a)
  for(const [x,z,a,b] of [[-29,5,-10,5],[19,2,4,1],[-24,-7,-22,-24],[30,1,28,-17],[5,-24,1,-8]]){
    list.push({...item('patrol',x,z),to:pos(a,b)})
  }
  const random=rng(m.seed)
  for(let i=0;i<3200&&list.length<487;i++){
    const x=round(random()*156-78),z=round(random()*156-78)
    if(x>-36&&x<41&&z>-37&&z<27||roadDist(m.roads,x,z)<3.1)continue
    if(z>24&&z<60&&x>-16&&x<14)continue
    if(z>18&&z<60&&x>5&&x<24&&random()<.79)continue
    let k=random()<.8?'fir':random()<.55?'bush':'rock'
    if(list.some(o=>dist2(o,{x,z})<(o.k==='fir'?3.1:o.k==='rock'?4.1:o.k==='extract'?7.2:6.5)**2))continue
    add(k,x,z,0,round(.71+random()*.77))
  }
  // Keep the seeded forest stable. The two approaches thread around the
  // rock shelves after the vegetation pass, without changing editor starts.
  m.teamRescue=true
  Object.assign(at(m,'alpha'),pos(-14,63))
  Object.assign(at(m,'bravo'),pos(14,63))
  m.roads[0].splice(2,1,pos(-14,63),pos(-6,60),pos(-.6,57),pos(-.6,51))
  m.roads[3].splice(0,1,pos(14,63),pos(23,59.5),pos(26,54),pos(25,49))
  const scatter=(kind,places)=>{for(const [x,z,s] of places)add(kind,x,z,0,s)}
  scatter('rock',[
    [-19.65,54.1,1.52],[-16.4,53.45,1.72],[-12.1,53.5,2],[-8,53,1.65],[-4.85,55.3,1.48],
    [4.85,54.8,1.61],[8.3,53.4,1.44],[12.5,52.8,1.94],[16.4,54.7,1.72],[20.8,52.5,1.3]
  ])
  scatter('fir',[[-14.7,56.4,1.41],[-19,58,.88],[-6.3,56.55,1.15],[13.5,56.2,1.39],
    [7.65,56.1,1.17],[5.3,57.8,.74],[21,56,1.28]])
  scatter('bush',[[-12.7,57.6,1.23],[-15,57,1.27],[-7.7,56.6,.76],[-19,58.4,1.1],
    [-4.8,57.4,1.17],[13.5,56.6,1.13],[9,56.4,.67],[6.7,57.3,1.24],[19,57.6,1.16]])
  return m
}
// The desk is already solid. Place the interaction point 1.5 m in
// front of its scaled edge. A positive quarter turn sends +Z west.
function caseSite(desk,index,ordinal){
  const code='ABC'[ordinal],offset=fieldTypes.desk[2]*.5*desk.s+1.5
  const x=round(desk.x+[0,-1,0,1][desk.r]*offset)
  const z=round(desk.z+[1,0,-1,0][desk.r]*offset)
  Object.defineProperty(desk,'code',{value:code})
  return {id:-2-ordinal,code,name:'Case '+code,file:['Ledger','Manifest','Codes'][ordinal],x,z,index}
}
export function cleanMap(raw){
  return readMap(raw,MAX_GUARDS)
}
function readMap(raw,guardLimit){
  if(!isMission(raw)||!Array.isArray(raw.items)||!Array.isArray(raw.roads)||raw.roads.length>46)throw Error('Choose a Ghost Commander mission file.')
  const m={version:raw.version,name:String(raw.name||'New operation').trim().slice(0,32)||'New operation',seed:raw.seed>>>0,items:[],roads:[]}
  if(hasLandform(raw))m.landform=cleanLandform(raw.landform)
  if(Object.hasOwn(raw,'firefight'))m.firefight=cleanFirefight(raw.firefight)
  if(m.version>=4)m.theater=cleanTheater(raw.theater)
  if(m.version>=3){
    m.environment=cleanEnvironment(raw.environment)
    if(Object.hasOwn(raw,'collectIntel')){
      if(typeof raw.collectIntel!=='boolean')throw Error('Set collectIntel to true for three cases or false for rescue.')
      m.collectIntel=raw.collectIntel
      // Incomplete sets stay editable. Only checkMission requires all three.
      if(m.collectIntel)Object.defineProperty(m,'intel',{value:[]})
    }
  }
  const bound=mapBound(m)
  if(m.version===5)Object.assign(m,cleanOperations(raw,bound))
  // Recognize only the versioned layer, leaving unrelated legacy metadata alone.
  if(raw.forces?.version!==undefined||raw.forces?.groups!==undefined)m.forces=cleanForces(raw.forces,bound)
  const number=(n,max)=>{if(!Number.isFinite(n)||Math.abs(n)>max)throw Error('A marker is outside the map.');return round(n)}
  const xy=(o,max=bound-1)=>pos(number(o?.x,max),number(o?.z,max))
  // Legacy v5 files may use 'battlefield' for opaque author metadata.
  if((m.version===4||m.version===5&&m.forces||m.operations?.some(op=>op.story))&&Object.hasOwn(raw,'battlefield')){
    m.battlefield=cleanBattlefield(raw.battlefield,xy,!!m.forces)
    if(!m.forces)for(const op of m.operations??[]){
      if(!op.story)throw Error('Use Story operations for a shared battlefield.')
      if(m.battlefield.territory&&(op.posts.length||op.support!==1||op.vehicles!=='all'))
        throw Error('Territorial operations use both pairs, all vehicles and no additional enemy posts.')
    }
  }
  if(Object.hasOwn(raw,'terrainPaint')){
    const paint=raw.terrainPaint
    if(m.landform)m.terrainPaint=cleanPaint(paint,(bound+1)**2)
    else{
      if(typeof paint!=='string'||paint.length!==PAINT_SIDE**2||/[^.hrv]/.test(paint))throw Error('Invalid terrain paint.')
      m.terrainPaint=paint
    }
  }
  if(raw.initialRoe==='return')m.initialRoe='return'
  if(raw.teamRescue===true)m.teamRescue=true
  for(const o of raw.items) {
    if(!o||typeof o.k!=='string'||!Object.hasOwn(fieldTypes,o.k)||o.k==='road'||!Number.isInteger(o.r)||o.r<0||o.r>3||!Number.isFinite(o.s)||o.s<.5||o.s>2)throw Error('Invalid mission object.')
    if(m.version<4&&isTheaterProp(o.k))throw Error('This object needs a version 4 mission. Choose a pack in Studio.')
    let v={k:o.k,...xy(o),r:o.r,s:round(o.s)}
    if(Object.hasOwn(o,'combatMaterial'))setCombatMaterial(v,o.combatMaterial,isSolid(v.k))
    if(m.forces&&Object.hasOwn(o,'forceId'))v.forceId=forceId(o.forceId,'items.'+m.items.length+'.forceId')
    if(v.k==='sign'&&Object.hasOwn(o,'board')){
      if(typeof o.board!=='string'||!/^[A-Z0-9 <>]{1,12}$/.test(o.board)||!o.board.trim())
        throw Error('Use 1–12 capital letters, digits, spaces or arrows (< >) on a road sign.')
      v.board=o.board
    }
    if(o.k==='jeep'&&v.s!==1)throw Error('Drivable jeeps require 100% scale.')
    if(o.k==='patrol')v.to=xy(o.to)
    if(m.collectIntel&&v.k==='desk'&&m.intel.length<3)m.intel.push(caseSite(v,m.items.length,m.intel.length))
    m.items.push(v)
  }
  // The optional extension is independent of the terrain/operation version.
  // Leave older, unrelated author fields with the same name opaque.
  const cues=raw.studioEffects
  if(cues?.version===1||cues&&Object.hasOwn(cues,'cues'))m.studioEffects=cleanStudioEffects(cues,m,bound)
  // Only validated terrain inputs and items travel in files and co-op packets.
  // Derive on demand so undo history doesn't retain old contour canvases.
  if(m.landform||m.terrainPaint||m.items.some(o=>isFoundation(o.k)||reshapesGround(o.k))){
    Object.defineProperty(m,'terrain',{get:()=>{
      const base=m.landform?generatedTerrain(m.landform,m.terrainPaint):m.terrainPaint?paintedTerrain(m.terrainPaint):alpine
      return foundationTerrain(m.theater?earthworks(base,m.items):base,m.items)
    }})
  }
  for(const k of singles)if(m.items.filter(o=>o.k===k).length!==1)throw Error('Place exactly one '+types[k][0].toLowerCase()+'.')
  if(m.items.filter(o=>actors.includes(o.k)).length>guardLimit)throw Error('Limit each map to '+guardLimit+' guards.')
  if(m.items.filter(o=>o.k==='jeep').length>MAX_JEEPS)throw Error('Limit each map to '+MAX_JEEPS+' jeeps.')
  let segments=0
  for(const path of raw.roads){
    if(!Array.isArray(path)||path.length<2||(segments+=path.length)>240)throw Error('Too many trail segments.')
    m.roads.push(path.map(o=>xy(o,bound+16)))
  }
  return m
}
export function makeShape(o,ground=height,fit=null){
  const {w,d,h}=size(o)
  const shape={...o,y:fit?.y??ground(o.x,o.z),w,d,h,left:o.x-w*.5,right:o.x+w*.5,top:o.z-d*.5,bottom:o.z+d*.5,_test:0}
  if(fit?.matrix){
    shape.matrix=fit.matrix
    // Project the tilted body into the walking grid, including its downhill
    // overhang up to head height. The chassis anchor stays at the map point.
    const e=shape.matrix.elements,[,width,depth]=fieldTypes[o.k]
    const head=Math.min(h,1.8)/o.s
    // Normal walking clearance (35 cm) already accommodates slight tilts.
    // Keep familiar paths stable when the whole lean fits inside that margin.
    if(Math.max(Math.abs(e[4]),Math.abs(e[6]))*head<.25)return shape
    const a=(Math.abs(e[0])*width+Math.abs(e[8])*depth)/2
    const b=(Math.abs(e[2])*width+Math.abs(e[10])*depth)/2
    shape.left=o.x-a+Math.min(0,e[4]*head)
    shape.right=o.x+a+Math.max(0,e[4]*head)
    shape.top=o.z-b+Math.min(0,e[6]*head)
    shape.bottom=o.z+b+Math.max(0,e[6]*head)
  }
  return shape
}
// Slab intersection. Return the segment fraction of first contact, or 2 for clear.
function hitBox(a,dx,dz,b,pad) {
  let l=(b.left-pad-a.x)/dx, r=(b.right+pad-a.x)/dx
  if(l>r){const t=l;l=r;r=t}
  if(l>1||r<0)return 2
  let t=(b.top-pad-a.z)/dz, v=(b.bottom+pad-a.z)/dz
  if(t>v){const q=t;t=v;v=q}
  if(t>1||v<0||t>r||l>v)return 2
  return Math.max(l,t,0)
}
const CELL=8
// Index the whole field and allow space for trails and buildings at its
// edge. Keep this per world so a large mission can coexist with a preview.
function spatialGrid(bound){
  const width=Math.max(88,2*Math.ceil((bound+24)/CELL))
  const cell=x=>clamp(Math.floor(x/CELL)+width/2,0,width-1)
  return {width,cell,index:(x,z)=>cell(x)+cell(z)*width}
}
function addToCells({width,cell},index,entry,x0,x1,z0,z1,intersects){
  const endX=cell(x1),endZ=cell(z1)
  for(let z=cell(z0);z<=endZ;z++)for(let x=cell(x0);x<=endX;x++){
    if(intersects&&!intersects(entry,x,z,width))continue
    (index[x+z*width]??=[]).push(entry)
  }
}
const roadMargin=5
// A long diagonal's bounding box may span the map. The half-diagonal of a
// cell bounds how much closer any point in it can be than its centre.
function nearSegment({a,b},x,z,width){
  const cx=(x-width/2+.5)*CELL,cz=(z-width/2+.5)*CELL
  return edgeDist(a,b,cx,cz)<=roadMargin+CELL*Math.SQRT1_2
}
function indexRoads(grid,roads){
  const index=new Array(grid.width**2)
  for(const line of roads)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i]
    addToCells(grid,index,{a,b},Math.min(a.x,b.x)-roadMargin,Math.max(a.x,b.x)+roadMargin,
      Math.min(a.z,b.z)-roadMargin,Math.max(a.z,b.z)+roadMargin,nearSegment)
  }
  return index
}
const safeOffsets=Array.from({length:16},(_,j)=>pos(Math.sin(j*PI/8),Math.cos(j*PI/8)))
export class World {
  constructor(map){
    this.map=map
    this.terrain=map.terrain??alpine
    this.bound=this.terrain.bound
    this.height=this.terrain.walk??this.terrain.height
    this.gridGround=gridGround(this.terrain)
    this.meshGround=meshGround(this.terrain)
    this.sight=this.terrain.sight
    // Shells and furniture replace the outer footprint, so a room and its
    // doors are the same navigable space for the player and for A*.
    this.solids=[]
    if(hasVillage(map)){
      this.village=villageSurface(map)
      villageObstacles(this.solids,this.height,map)
    }
    this.jeepStarts=[]
    for(const o of map.items)if(isSolid(o.k)){
      // The moving hull owns collision. Never bake a permanent obstacle into
      // the walking grid or projectile mesh at a jeep's starting position.
      if(o.k==='jeep'){this.jeepStarts.push(o);continue}
      if(!o.plan)this.solids.push(makeShape(o,this.height,isMission(map)?placement(o,this.meshGround):null))
      else for(const part of o.plan.solids){
        const {x,z,w,d,h}=part
        this.solids.push({k:o.k,x,z,w,d,h,y:this.height(x,z),left:x-w/2,right:x+w/2,top:z-d/2,bottom:z+d/2,_test:0})
      }
    }
    const grid=this.grid=spatialGrid(this.bound)
    if(map.rooms){
      this.rooms=new Array(grid.width**2)
      for(const o of map.rooms){
        const {w,d}=size(o)
        addToCells(grid,this.rooms,o,o.x-w/2-1,o.x+w/2+1,o.z-d/2-1,o.z+d/2+1)
      }
    }
    this.trees=this.solids.filter(o=>o.k==='fir')
    this.bushes=map.items.filter(o=>coverPlant(o.k))
    this.cells=new Array(grid.width**2)
    for(const s of this.solids)addToCells(grid,this.cells,s,s.left-1,s.right+1,s.top-1,s.bottom+1)
    this.brushCells=new Array(grid.width**2)
    for(const b of this.bushes){
      const {w,d}=size(b),rx=b.k==='bush'?1.55*b.s:w/2,rz=b.k==='bush'?rx:d/2
      addToCells(grid,this.brushCells,b,b.x-rx,b.x+rx,b.z-rz,b.z+rz)
    }
    this.seq=1
    this.nav=new Navigation(this)
    this.resetJeeps()
  }
  // Reserve the authored hulls for marker checks and squad deployment. A
  // retry needs fresh poses even if it reuses the validated navigation grid.
  resetJeeps(enabled=true){
    const fleet=enabled?this.jeepStarts.map(({x,z,r},id)=>({
      ...parkedJeep(id),x,z,y:this.meshGround(x,z),yaw:r*PI/2
    })):[]
    this.setJeeps(fleet)
    return fleet
  }
  // Keep the authored motor roster and its event indices separate from squad transport.
  setJeeps(jeeps){
    this.traffic=jeeps.length?[...(this.mobiles??[]),...jeeps]:null
  }
  blocked(x,z,pad=.36,ignore=null,mesh=false) {
    if(Math.max(Math.abs(x),Math.abs(z))>this.bound-pad)return true
    const bodies=this.traffic??this.mobiles
    if(bodies&&mobileBlocked(bodies,x,z,pad,ignore))return true
    return this.staticBlocked(x,z,pad,mesh)
  }
  // Cover generated on demand must never depend on a passing vehicle.
  staticBlocked(x,z,pad,mesh=false){
    const q=this.cells[this.grid.index(x,z)]
    if(!q)return false
    for(let i=0;i<q.length;i++){
      const s=q[i]
      if(mesh&&s.k==='canalVillage')continue
      if(x>s.left-pad&&x<s.right+pad&&z>s.top-pad&&z<s.bottom+pad)return true
    }
    return false
  }
  roomAt(x,z,pad=0){
    const rooms=this.rooms?.[this.grid.index(x,z)]
    if(rooms)for(const o of rooms){
      const {w,d}=size(o)
      if(Math.abs(x-o.x)<w/2+pad&&Math.abs(z-o.z)<d/2+pad)return o
    }
    return null
  }
  concealed(u){
    this.prepareSurfaces()
    const x=u.x+.7*(u.leanX||0),z=u.z+.7*(u.leanZ||0)
    const plants=this.surfaces.plants[this.grid.index(x,z)]
    if(plants)for(const plant of plants)if(plant.contains(x,up(u)-(u.prone?.16:.32),z))return true
    return false
  }
  brush(a){
    const q=this.brushCells[this.grid.index(a.x,a.z)]
    if(q)for(const b of q){
      if(b.k==='bush'){
        if(dist2(a,b)<(1.55*b.s)**2)return true
      }else{
        const {w,d}=size(b)
        if(Math.abs(a.x-b.x)<w/2&&Math.abs(a.z-b.z)<d/2)return true
      }
    }
    return false
  }
  // Grass only needs the nearest trail up to 4.6 m. Defer the index until
  // a scene is built so validating an edited mission never pays for it.
  roadDistance(x,z){
    this.roadCells??=indexRoads(this.grid,this.map.roads)
    const q=this.roadCells[this.grid.index(x,z)]
    let distance=roadMargin
    if(q)for(const segment of q)distance=Math.min(distance,edgeDist(segment.a,segment.b,x,z))
    return distance
  }
  prepareSurfaces(){
    if(this.surfaces)return
    const grid=this.grid,cells=new Array(grid.width**2)
    const plants=new Array(cells.length)
    const insert=list=>(obj,...bounds)=>addToCells(grid,list,obj,...bounds)
    makeSurfaces(this.map,insert(cells),insert(plants))
    this.surfaces={cells,plants,cell:grid.cell,width:grid.width,size:CELL,peaks:new Array(cells.length),seq:0}
  }
  // Shots need the nearest hit. Visibility and path tests may return on any hit.
  trace(a,b,ya=null,yb=null,pad=0,ignoreFence=false,anyHit=false,surface=null,source=null,target=null) {
    const bodies=this.traffic??this.mobiles
    if(ya!==null){
      this.prepareSurfaces()
      const t=surfaceTrace(this,a,b,ya,yb,anyHit,surface)
      if(!bodies)return t
      if(surface)surface.mobile=null
      if(anyHit&&t<=1)return t
      return traceMobiles(bodies,a,b,ya,yb,pad,t,surface,source,target)
    }
    const dx=b.x-a.x||1e-8,dz=b.z-a.z||1e-8
    const n=1+Math.floor(Math.max(Math.abs(dx),Math.abs(dz))/(CELL*.63))
    const stamp=++this.seq
    let last=-1,nearest=2
    for(let j=0;j<=n;j++){
      const u=j/n
      const i=this.grid.index(a.x+dx*u,a.z+dz*u)
      if(last===i)continue
      last=i
      const q=this.cells[i]
      if(!q)continue
      for(let v=0;v<q.length;v++){
        const s=q[v]
        if(s._test===stamp||ignoreFence&&s.k==='fence')continue
        s._test=stamp
        const f=hitBox(a,dx,dz,s,pad)
        if(f<nearest){
          if(anyHit)return f
          nearest=f
        }
      }
    }
    return bodies?traceMobiles(bodies,a,b,null,null,pad,nearest,surface,source,target):nearest
  }
  clear(a,b,pad=.385){return this.trace(a,b,null,null,pad,false,true)>1}
  vaultPath(a,yaw){
    if(this.village){
      const path=this.village.vault(this,a,yaw)
      if(path)return path
    }
    // Approach the broad face of one low obstacle. Check the whole
    // swept corridor, including the landing, against every other solid.
    const x=Math.sin(yaw),z=-Math.cos(yaw)
    // Solids are indexed with a one-metre margin. Sample just ahead so
    // the whole approach range is covered even on a cell boundary.
    const nearby=this.cells[this.grid.index(a.x+x*.4,a.z+z*.4)]
    if(!nearby)return null
    for(const s of nearby){
      if(!vaultable(s.k)||s.h>1.62)continue
      const across=s.w<s.d,dir=across?x:z
      if(Math.abs(dir)<.67)continue
      const half=(across?s.w:s.d)*.5
      const center=(across?s.x-a.x:s.z-a.z)/dir
      const edge=center-half/Math.abs(dir)
      if(edge<0||edge>1.18)continue
      const along=across?a.z+z*center-s.z:a.x+x*center-s.x
      if(Math.abs(along)>(across?s.d:s.w)*.5)continue
      const end=point(a,yaw,center+(half+.68)/Math.abs(dir))
      if(this.blocked(end.x,end.z,.4))continue
      const climb=crossingHeight(this,s,along)+s.h-Math.min(this.height(a.x,a.z),this.height(end.x,end.z))
      if(climb>1.85)continue
      const dx=end.x-a.x||1e-8,dz=end.z-a.z||1e-8
      if(this.mobiles&&traceMobiles(this.mobiles,a,end,null,null,.35,2)<=1)continue
      if(this.solids.some(other=>other!==s&&hitBox(a,dx,dz,other,.35)<=1))continue
      return {start:pos(a.x,a.z),end,lift:Math.max(.8,climb+.2),elapsed:0}
    }
    return null
  }
  // Optical queries share the exact solid, hull and terrain traversal with
  // rounds. Smoke and porous surfaces affect only the contrast channel.
  contrast(a,b,ya,yb,source=null,target=null){
    const sight={contrast:1}
    if(this.trace(a,b,ya,yb,0,true,true,sight,source,target)<=1||
      this.smoke?.length&&smokeBlocks(this.smoke,this.smokeWind,a,b,ya,yb))return 0
    return sight.contrast
  }
  protected(a,b,ya,yb,source=null){
    return this.trace(a,b,ya,yb,0,false,true,{ballistic:true},source)<=1
  }
  visible(a,b,ah=1.55,bh=1.31) {
    const ya=this.height(a.x,a.z)+ah,yb=this.height(b.x,b.z)+bh
    return this.contrast(a,b,ya,yb)>.15
  }
  // Keep the rear of the crawl profile on the same side of solid
  // obstacles as the eyes. Test the shoulder, hips and boots on turns too.
  crawlClear(x,z,yaw){
    const dx=-Math.sin(yaw)*.36,dz=Math.cos(yaw)*.36
    for(let i=1;i<=4;i++){
      if(this.blocked(x+i*dx,z+i*dz,i===1?.31:.24))return false
    }
    return true
  }
  move(a,dx,dz,r=.35){
    // The same non-stacking penalty is used for AI and guest prediction.
    if(this.craters?.some(c=>dist2(c,a)<c.radius**2)){dx*=.68;dz*=.68}
    const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.25)||1
    for(let j=0;j<n;j++){
      if(!this.blocked(a.x+dx/n,a.z,r)&&(!a.prone||this.crawlClear(a.x+dx/n,a.z,a.yaw)))a.x+=dx/n
      if(!this.blocked(a.x,a.z+dz/n,r)&&(!a.prone||this.crawlClear(a.x,a.z+dz/n,a.yaw)))a.z+=dz/n
    }
  }
  safe(p,r=.41){
    const edge=this.bound-1,x=clamp(p.x,-edge,edge),z=clamp(p.z,-edge,edge)
    if(!this.blocked(x,z,r))return pos(x,z)
    for(let d=.6;d<18;d+=.55)for(const angle of safeOffsets){
      const a=x+angle.x*d,b=z+angle.z*d
      if(!this.blocked(a,b,r))return pos(a,b)
    }
    return null
  }
}
// Rasterise padded boxes into the navigation grid. Test the first/last metre
// at its actual centre so a cell on a boundary matches World.blocked exactly.
function navigationMask(solids,width){
  const mask=new Uint8Array(width*width),bound=width/2
  function gridEdge(value,lower){
    const i=clamp(Math.floor(value+bound),0,width)
    const centre=i-bound+.5
    return i<width&&(centre<value||lower&&centre===value)?i+1:i
  }
  for(const s of solids){
    const x0=gridEdge(s.left-.4,true),x1=gridEdge(s.right+.4,false)
    const z0=gridEdge(s.top-.4,true),z1=gridEdge(s.bottom+.4,false)
    for(let row=z0*width;row<z1*width;row+=width)mask.fill(1,row+x0,row+x1)
  }
  return mask
}
// Diagonal steps require both cardinal neighbours to be open. A four-way
// flood fill therefore gives exactly the same reachability as A*, without
// constructing paths for every guard and objective on every editor change.
function connectedAreas(mask,width){
  // Flood whole runs of open ground. A 2 km map still uses one-metre
  // cells but no longer needs a queue of four million individual points.
  const cells=mask.length,Index=cells>65535?Uint32Array:Uint16Array
  const labels=new Index(cells),stack=[]
  let id=0
  function span(i){
    const row=i-i%width
    let left=i,right=i+1
    while(left>row&&!mask[left-1])left--
    while(right<row+width&&!mask[right])right++
    labels.fill(id,left,right)
    stack.push(left,right)
    return right
  }
  function visit(left,right){
    for(let i=left;i<right;){
      if(mask[i]||labels[i])i++
      else i=span(i)
    }
  }
  for(let start=0;start<cells;start++){
    if(mask[start]||labels[start])continue
    id++;span(start)
    while(stack.length){
      const right=stack.pop(),left=stack.pop()
      if(left>=width)visit(left-width,right-width)
      if(right<=cells-width)visit(left+width,right+width)
    }
  }
  return labels
}
// Only expand a cell's eight links when a search visits it. Diagonals
// require both adjacent cardinal steps, in the original tie-break order.
function directions(mask,width,v){
  const x=v%width
  const east=x<width-1&&!mask[v+1],west=x>0&&!mask[v-1]
  const south=v<mask.length-width&&!mask[v+width],north=v>=width&&!mask[v-width]
  let open=(east?1:0)|(west?2:0)|(south?4:0)|(north?8:0)
  if(south&&east&&!mask[v+width+1])open|=16
  if(south&&west&&!mask[v+width-1])open|=32
  if(north&&east&&!mask[v-width+1])open|=64
  if(north&&west&&!mask[v-width-1])open|=128
  return open
}
// Allocate 10 KiB at a time for the parts of the field actually searched.
// A short diversion on a 2 km map used to require 68 MB of search arrays.
const pageBits=10,pageSize=1<<pageBits,pageMask=pageSize-1
function searchPage(pages,i){
  const index=i>>>pageBits
  if(pages[index])return pages[index]
  const data=new ArrayBuffer(pageSize*10)
  return pages[index]={
    cost:new Float32Array(data,0,pageSize),
    mark:new Int32Array(data,4*pageSize,pageSize),
    back:new Uint8Array(data,8*pageSize,pageSize),
    links:new Uint8Array(data,9*pageSize,pageSize)
  }
}
class Navigation {
  constructor(world){
    this.world=world
    const w=this.width=world.bound*2
    this.dirs=[1,-1,w,-w,w+1,w-1,-w+1,-w-1]
    this.mask=navigationMask(world.solids,w)
    this.run=0
  }
  xyOf(i){
    const w=this.width
    return pos(i%w-w/2+.5,Math.floor(i/w)-w/2+.5)
  }
  closest(p) {
    const w=this.width,col=clamp(Math.floor(p.x+w/2),0,w-1),v=col+w*clamp(Math.floor(p.z+w/2),0,w-1)
    if(!this.mask[v]&&this.world.clear(p,this.xyOf(v),.35))return v
    for(let d=1;d<=5;d++)for(let z=-d;z<=d;z++)for(let x=-d;x<=d;x++){
      if(col+x<0||col+x>=w)continue
      const i=v+z*w+x
      if(this.mask[i]===0&&this.world.clear(p,this.xyOf(i),.35))return i
    }
    return -1
  }
  // Some aisles and alleys fit a soldier but have no open metre grid cell.
  // Only when the grid fails, connect the free corners of that room to
  // its doors and outside corners. Build once, backwards, for either endpoint.
  roomLink(p){
    const world=this.world,room=world.roomAt(p.x,p.z,1)
    if(!room)return null
    this.roomLinks??=new Map()
    let links=this.roomLinks.get(room)
    if(!links){
      const {w,d}=size(room),corners=[]
      links=[]
      const connect=(x,z)=>{
        const cell=this.closest(pos(x,z))
        if(cell>=0)links.push({x,z,cell})
      }
      for(const door of room.plan.doors)connect(door.x,door.z)
      for(const s of world.solids){
        if(Math.abs(s.x-room.x)>(s.w+w)/2||Math.abs(s.z-room.z)>(s.d+d)/2)continue
        for(const x of [s.left-.36,s.right+.36])for(const z of [s.top-.36,s.bottom+.36]){
          const dx=Math.abs(x-room.x)-w/2,dz=Math.abs(z-room.z)-d/2
          if(dx>1||dz>1||world.blocked(x,z,.355))continue
          if(dx<0&&dz<0)corners.push(pos(x,z))
          else connect(x,z)
        }
      }
      for(const next of links)for(let i=corners.length-1;i>=0;i--){
        const q=corners[i]
        if(!world.clear(q,next,.354))continue
        links.push({...q,cell:next.cell,next})
        corners.splice(i,1)
      }
      this.roomLinks.set(room,links)
    }
    for(const first of links)if(world.clear(p,first,.35)){
      const points=[]
      for(let q=first;q;q=q.next)points.push(pos(q.x,q.z))
      return {cell:first.cell,points,room}
    }
    return null
  }
  endpoints(a,b){
    const goal=this.world.safe(b)
    if(!goal)return null
    if(this.world.clear(a,goal,.355))return {goal}
    let start=this.closest(a),end=this.closest(goal)
    this.areas??=connectedAreas(this.mask,this.width)
    if(start>=0&&end>=0&&this.areas[start]===this.areas[end])return {start,end,goal}
    if(!this.world.rooms)return null
    const entry=this.roomLink(a),exit=this.roomLink(goal)
    start=entry?.cell??start;end=exit?.cell??end
    if(start<0||end<0||this.areas[start]!==this.areas[end])return null
    return {start,end,goal,entry,exit}
  }
  reachable(a,b){return !!this.endpoints(a,b)}
  path(a,b){
    const endpoints=this.endpoints(a,b)
    if(!endpoints)return []
    const {start,end,goal,entry,exit}=endpoints
    if(start===undefined)return [goal]
    // Allocate the search workspace only for missions that need full paths.
    // Reuse parallel arrays for the frontier to avoid allocating a pair on
    // every relaxation. Keep full-precision scores and the existing tie order.
    const {width,dirs,mask}=this
    const bodies=this.world.traffic??this.world.mobiles
    const moving=bodies&&mobileMask(this,bodies)
    this.search??={pages:[],nodes:[],scores:[]}
    const {pages,nodes,scores}=this.search
    if(this.run===0x7fffffff){
      for(const page of pages)page?.mark.fill(0)
      this.run=0
    }
    const run=++this.run,first=searchPage(pages,start)
    first.cost[start&pageMask]=0;first.mark[start&pageMask]=run
    const ex=end%width,ez=Math.floor(end/width)
    nodes[0]=start;scores[0]=0
    let count=1
    while(count){
      const v=nodes[0]
      if(--count){
        const tail=nodes[count],score=scores[count]
        let j=0
        while(true){
          let c=j*2+1
          if(c>=count)break
          if(c+1<count&&scores[c+1]<scores[c])c++
          if(score<=scores[c])break
          nodes[j]=nodes[c];scores[j]=scores[c];j=c
        }
        nodes[j]=tail;scores[j]=score
      }
      if(v===end){
        const route=[goal]
        if(exit)route.push(...exit.points)
        for(let u=end;;){
          route.push(this.xyOf(u))
          if(u===start)break
          u-=dirs[pages[u>>>pageBits].back[u&pageMask]]
        }
        if(entry)route.push(...entry.points.reverse())
        const path=[]
        let from=a
        for(let i=route.length-1;i>=0;){
          let j=i
          // On a replan inside the destination room, skip the detour back
          // to its door if we can already reach a later corner of the aisle.
          if(exit&&this.world.roomAt(from.x,from.z,.5)===exit.room){
            for(let k=0;k<j&&k<=exit.points.length;k++){
              if(this.world.clear(from,route[k],.35)){j=k;break}
            }
          }
          while(j>0&&this.world.clear(from,route[j-1],.354))j--
          from=route[j];path.push(from);i=j-1
        }
        return path
      }
      // Positive marks are on the frontier, negative marks are closed.
      const page=pages[v>>>pageBits],i=v&pageMask
      if(page.mark[i]===-run)continue
      page.mark[i]=-run
      let links=page.links[i]||(page.links[i]=directions(mask,width,v))
      if(moving)links&=~moving[v]
      for(let k=0;k<8;k++){
        if(!(links&(1<<k)))continue
        const u=v+dirs[k],next=searchPage(pages,u),slot=u&pageMask
        const mark=next.mark[slot]
        if(mark===-run)continue
        const g=page.cost[i]+(k<4?1:1.41421)
        if(mark===run&&next.cost[slot]<=g)continue
        const dx=Math.abs(ex-u%width),dz=Math.abs(ez-Math.floor(u/width))
        const f=g+Math.max(dx,dz)+Math.min(dx,dz)*.41421
        next.back[slot]=k;next.cost[slot]=g;next.mark[slot]=run
        let j=count++
        while(j>0){
          const parent=(j-1)>>1
          if(scores[parent]<=f)break
          nodes[j]=nodes[parent];scores[j]=scores[parent];j=parent
        }
        nodes[j]=u;scores[j]=f
      }
    }
    return []
  }
}
export function checkMission(map){
  return checkedWorld(map).map
}

// Only this boundary turns a collection into one playable layout.
// Never write rolled positions, actors or transient progress into the file.
export function deploymentWorld(map,selection=map?.deployment,coop=false){
  const w=checkedWorld(map),m=w.map
  if(m.version!==5)return w
  const resolved=resolveOperation(w,selection,coop)
  delete m.operations
  delete m.deployment
  m.version=4
  if(!resolved)return w
  const {items,environment,operation,rebuild}=resolved
  // Ordinary staged orders replace the classic victory rule. Story can
  // explicitly track a side battle for its notebook, as in earlier files.
  if(m.forces&&m.battlefield?.territory&&!operation.story)delete m.battlefield.territory
  trackAttachments(m)?.(items)
  // Only a checked operation can allocate additional, inactive reserve slots.
  const game=readMap({...m,items,environment,collectIntel:false,teamRescue:false},operation.posts.length)
  // Deployment replaces the three classic cases. Match the visible terminal
  // letters to the resolved search pins, without writing back to the draft.
  const searches=operation.stages.flatMap(s=>s.goals).filter(g=>g.kind==='search')
  if(searches.some(g=>g.holdPoint))for(const desk of game.items)if(desk.k==='desk'){
    const site=searches.find(g=>dist2(g,desk)<3.35**2)
    if(site)Object.defineProperty(desk,'code',{value:site.code})
  }
  planInteriors(game)
  Object.defineProperty(game,'operation',{value:operation})
  if(rebuild)return new World(game)
  // Same solid order, interiors, ground and sight. Keep the checked grid.
  w.map=game
  return w
}

// Checking markers already builds the walk grid, obstacle cells, room
// links and connected areas. Deploy that exact validated world once.
// An editor check still returns only the portable map and retains no grid.
function checkedWorld(map){
  const m=map instanceof Scenario?map:cleanMap(map)
  if(isMission(m))planInteriors(m)
  const w=new World(m)
  // Preserve the editor's marker reference so Locate needn't validate twice.
  function invalid(message,o,end=false){
    const original=map.items[m.items.indexOf(o)]
    throw Object.assign(Error(message),{point:end?original.to:original})
  }
  const zone=m.battlefield?.territory
  for(const o of m.items){
    if(zone&&o.k!=='alpha'&&o.k!=='bravo'&&!(m.forces&&actors.includes(o.k)))continue
    if(!singles.includes(o.k)&&!actors.includes(o.k))continue
    if(m.collectIntel&&o.k==='prisoner')continue
    const blocked=w.blocked(o.x,o.z,.4)
    if(blocked||o.to&&w.blocked(o.to.x,o.to.z,.4))invalid(types[o.k][0]+' is blocked. Move it onto open ground.',o,!blocked)
    if(o.to&&!w.nav.reachable(o,o.to))invalid('A patrol cannot reach its endpoint.',o,true)
  }
  if(!zone&&m.collectIntel&&m.intel.length<3)
    throw Error('Place three Intel cases from the asset library. '+m.intel.length+' of 3 placed.')
  if(!zone)for(const target of m.intel??[at(m,'prisoner')]){
    const desk=m.collectIntel?m.items[target.index]:null
    if(desk){
      // The two 3.35 m search circles must not overlap. Validate the
      // open metre in front of the case as well as the point itself.
      for(const other of m.intel){
        if(other===target)break
        if(dist(target,other)<=6.7+1e-9)
          invalid('Move or rotate '+target.name+'. Its search point must be more than 6.7 m from '+other.name+'.',desk)
      }
      const approach=point(target,bearing(target,desk),1)
      if(Math.max(Math.abs(target.x),Math.abs(target.z))>w.bound-.4)
        invalid(target.name+' search point is blocked by the map edge. Rotate the case inward or move it away from the boundary.',desk)
      if(w.blocked(target.x,target.z,.4)||!w.clear(target,approach,.35)){
        // On steep ground the tilted lid can project into its own search
        // lane. Clearing nearby props would not fix this placement.
        const shape=makeShape(desk,w.height,placement(desk,w.meshGround))
        if(hitBox(target,approach.x-target.x||1e-8,approach.z-target.z||1e-8,shape,.35)<=1)
          invalid(target.name+' search point is blocked by the tilt of the case. Rotate it, move to flatter ground or level the site.',desk)
        invalid(target.name+' search point is blocked. Move or rotate the case to leave 1.5 m clear in front.',desk)
      }
    }else if(w.blocked(target.x,target.z,.4))throw Error('Intel location is blocked.')
    for(const k of ['alpha','bravo','extract']){
      const start=at(m,k)
      if(!w.nav.reachable(start,target))invalid('No route from '+types[k][0]+' to '+(target.name??'the prisoner')+
        (desk?'. Move the case or clear a path.':'.'),desk??start)
    }
  }
  if(m.battlefield){
    const {points,bases,vehicles=[]}=m.battlefield
    if(zone){
      if(Math.max(Math.abs(zone.x),Math.abs(zone.z))+zone.radius>w.bound)
        throw Error('Keep the entire territorial radius on the map.')
      if(!points.some(p=>dist(p,zone)<zone.radius))
        throw Error('Place a reachable battlefield position inside the control zone.')
      if(!m.forces)for(const [f,side] of zone.sides.entries()){
        const label=f?'Enemy':'Friendly'
        for(const q of side.spawns)if(dist(q,zone)<=zone.radius)
          throw Object.assign(Error(label+' reinforcement spawn must be outside the control zone.'),{point:q})
        for(const q of [...side.starts,...side.spawns,...side.route])
          if(w.blocked(q.x,q.z,.45)||!w.nav.reachable(at(m,'alpha'),q))
            throw Object.assign(Error(label+' deployment and route points need clear access to the city.'),{point:q})
      }
      if(!w.nav.reachable(at(m,'alpha'),at(m,'bravo')))
        throw Error('Bravo needs a clear route to the control zone.')
    }
    for(const v of vehicles){
      if(v.kind==='heli')continue
      const mg=v.kind==='mg',margin=mg?1:2.1
      if(w.blocked(v.from.x,v.from.z,margin)||!mg&&!w.clear(v.from,v.to,margin))
        throw Error('A ground support route is blocked. Move both ends to a clear lane.')
    }
    for(const p of [...points,...bases])if(w.blocked(p.x,p.z,.45)||!w.nav.reachable(at(m,'alpha'),p))
      throw Error('Each battlefield position and base needs a clear route from Alpha.')
  }
  if(m.forces)checkForces(w)
  if(m.version===5)checkOperations(w)
  return w
}
