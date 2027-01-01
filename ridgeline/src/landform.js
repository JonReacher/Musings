import {villageBed,villageWalk} from './canal-village.js'
import {clamp,gridHeight,height,lerp} from './world.js'
import {uplands} from './terrain-noise.js'
import {basin,cleanWater} from './water.js'
import {cleanGrassZones} from './ecology.js'

// Version 2 stores a recipe, a feature mask and only the vertices that were
// manually graded. The generated height field never enters JSON or a packet.
export const mapSizes=[128,160,192,224,256,320,512,1000,1500,2000]
export const terrainBases=['valley','foothills','alpine','flat','rolling','highlands','canyon']
export const needsLandscape=recipe=>!!recipe?.waterBodies||recipe?.base==='valley'||recipe?.base==='foothills'
export const defaultWallSmoothing='natural'
// The outline filter works in 2 m samples. On the seeded canyon, expand
// each side of the face in metres while keeping the bank centre fixed.
const profiles={
  off:{grit:.83,spread:0,ledge:4},
  light:{kernel:[1,6,15,20,15,6,1],edge:.18,grit:.45,spread:1,ledge:5},
  natural:{kernel:[1,8,28,56,70,56,28,8,1],edge:.1,grit:.22,spread:1.9,ledge:6},
  strong:{kernel:[1,12,66,220,495,792,924,792,495,220,66,12,1],edge:.04,grit:.1,spread:3.2,ledge:8}
}
export const wallSmoothingLevels=Object.keys(profiles)
export const minGrade=-5000,maxGrade=7000 // centimetres
// Version 3 can use either the original 160 m terrain or a v2 recipe.
// A v1 author's field with this name never requests generated terrain.
export const hasLandform=map=>map?.version===2||(map?.version===3||map?.version===4||map?.version===5)&&Object.hasOwn(map,'landform')
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max

export function cleanLandform(raw){
  if(!raw||!mapSizes.includes(raw.size)||!terrainBases.includes(raw.base)||
     !integer(raw.seed,0,4294967295)||!integer(raw.relief,50,150))
    throw Error('Invalid terrain settings. Check map size, terrain type, seed and relief.')
  const {size,base,seed,relief}=raw,recipe={size,base,seed,relief}
  if(raw.site==='canal-village')recipe.site=raw.site
  if(Object.hasOwn(raw,'grassDensity')){
    if(!integer(raw.grassDensity,0,150))throw Error('Choose a grass density from 0 to 150%.')
    recipe.grassDensity=raw.grassDensity
  }
  if(Object.hasOwn(raw,'waterBodies'))recipe.waterBodies=cleanWater(raw.waterBodies,size/2)
  if(Object.hasOwn(raw,'grassZones'))recipe.grassZones=cleanGrassZones(raw.grassZones,size/2)
  if(Object.hasOwn(raw,'wallSmoothing')){
    if(!wallSmoothingLevels.includes(raw.wallSmoothing))throw Error('Invalid wall smoothing level.')
    recipe.wallSmoothing=raw.wallSmoothing
  }
  if(Object.hasOwn(raw,'edits')){
    // Each run is [first vertex, height, ...]. Require ascending, disjoint
    // runs with gaps. No duplicates or unbounded allocation from a file.
    const count=(size/2+1)**2
    const invalid=()=>{throw Error('Invalid manual terrain heights.')}
    if(!Array.isArray(raw.edits)||!raw.edits.length||raw.edits.length>Math.ceil(count/2))invalid()
    recipe.edits=[]
    let end=-1
    for(const run of raw.edits){
      if(!Array.isArray(run)||run.length<2||!integer(run[0],end+1,count-1))invalid()
      end=run[0]+run.length-1
      if(end>count)invalid()
      for(let i=1;i<run.length;i++)if(!integer(run[i],minGrade,maxGrade))invalid()
      recipe.edits.push(run.slice())
    }
  }
  return recipe
}

// The same 2 m lattice now reaches 1,002,001 vertices. Keep unpainted
// space implicit and long brush strokes cheap to save. V1 stays a string.
export function cleanPaint(paint,count){
  const invalid=()=>{throw Error('Invalid terrain paint.')}
  if(!Array.isArray(paint)||!paint.length||paint.length>count)invalid()
  const runs=[]
  let next=0
  for(const run of paint){
    if(!Array.isArray(run)||run.length!==3)invalid()
    const [start,n,code]=run
    if(!integer(start,next,count-1)||!integer(n,1,count-start)||
       typeof code!=='string'||code.length!==1||!Object.hasOwn(lift,code))invalid()
    runs.push([start,n,code])
    next=start+n
  }
  return runs
}
function expand(runs,count){
  if(!runs)return
  const parts=[]
  let next=0
  for(const [start,n,code] of runs){
    parts.push('.'.repeat(start-next),code.repeat(n))
    next=start+n
  }
  parts.push('.'.repeat(count-next))
  return parts.join('')
}
export function paintString(map){
  return hasLandform(map)?expand(map.terrainPaint,(map.landform.size/2+1)**2):map.terrainPaint
}
export function encodePaint(draft,paint){
  if(!paint||!/[^.]/.test(paint)){delete draft.terrainPaint;return}
  if(!hasLandform(draft)){draft.terrainPaint=paint;return}
  const runs=[]
  for(let i=0;i<paint.length;i++)if(paint[i]!=='.'){
    const start=i
    while(paint[i+1]===paint[start])i++
    runs.push([start,i-start+1,paint[start]])
  }
  draft.terrainPaint=runs
}

const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
// Keep the original radius, operation order and float rounding for v1.
// For cliffs and canyons this pass only forms the sloping shoulders.
const lift={h:4,r:7,v:-5,c:3,y:-3,b:-10}
export function paintOffsets(paint,width,margin){
  const side=width+2*margin,elevations=new Float32Array(side*side)
  if(!paint)return elevations
  const radius=6,kernel=[]
  let sum=0
  for(let z=-radius;z<=radius;z++)for(let x=-radius;x<=radius;x++){
    const weight=smooth(1-(x*x+z*z)/(radius*radius))
    if(weight){kernel.push([x+z*side,weight]);sum+=weight}
  }
  for(let i=0;i<paint.length;i++)if(paint[i]!=='.'){
    const k=margin+i%width+(margin+Math.floor(i/width))*side
    const offset=lift[paint[i]]/sum
    for(const [delta,weight] of kernel)elevations[k+delta]+=offset*weight
  }
  return elevations
}

// Reconstruct a continuous outline from the brush samples before looking
// up any heights. Use the same binomial filter along both axes so a stroke
// at an angle has the same cross-section as one along a grid line.
function wallField(paint,width,{kernel}){
  if(!kernel||!paint||!/[cy]/.test(paint))return
  const row=new Int16Array(paint.length),field=new Float32Array(paint.length)
  const r=(kernel.length-1)/2,scale=1/kernel.reduce((a,b)=>a+b)**2
  // Extend the closest sample at the map edge. Work only around marks.
  // Opposite signs allow a cliff and a canyon to share a continuous wall.
  for(let j=0;j<width;j++){
    const start=j*width
    for(let i=-r;i<width+r;i++){
      const code=paint[start+clamp(i,0,width-1)]
      if(code!=='c'&&code!=='y')continue
      const sign=code==='c'?1:-1
      for(let a=Math.max(0,i-r);a<=Math.min(width-1,i+r);a++)
        row[start+a]+=sign*kernel[a-i+r]
    }
  }
  for(let j=-r;j<width+r;j++){
    const start=clamp(j,0,width-1)*width
    for(let i=0;i<width;i++){
      const y=row[start+i]
      if(!y)continue
      for(let b=Math.max(0,j-r);b<=Math.min(width-1,j+r);b++)
        field[b*width+i]+=y*kernel[b-j+r]*scale
    }
  }
  return field
}

// World-space value noise. Independent lattice samples keep features in
// place across resizes and decouple relief from prop order and scenery RNG.
function sample(seed,x,z){
  let h=seed^Math.imul(x,0x9e3779b1)^Math.imul(z,0x85ebca77)
  h=Math.imul(h^(h>>>16),0x7feb352d)
  h=Math.imul(h^(h>>>15),0x846ca68b)
  return (h^(h>>>16))/2147483648
}
function noise(seed,x,z,scale){
  x/=scale;z/=scale
  const i=Math.floor(x),j=Math.floor(z),u=smooth(x-i),v=smooth(z-j)
  return lerp(lerp(sample(seed,i,j),sample(seed,i+1,j),u),
    lerp(sample(seed,i,j+1),sample(seed,i+1,j+1),u),v)
}

export function baseHeight({base,seed,wallSmoothing=defaultWallSmoothing},x,z){
  if(base==='alpine')return height(x,z)
  if(base==='flat')return 0
  if(base==='valley'||base==='foothills')return uplands(seed,x,z,base==='valley')
  const hills=noise(seed,x+.37*z,z-.37*x,38)
  const detail=noise(seed+1,x,z,13)
  // Broad ridgelines separate the hills into districts on kilometre-wide
  // fields. Sample by world position so enlarging the map never moves them.
  const region=noise(seed+11,x-12*hills,z+22*hills,184)
  if(base==='rolling')return 7+7*region+4.6*hills+1.15*detail
  const grit=noise(seed+2,x,z,5)
  if(base==='highlands'){
    // Warp a ridge line with smaller spurs and break up the summit.
    const ridge=1-Math.abs(noise(seed+3,x+8*detail,z+6*hills,26))
    return 6+10*region+(14+5*region)*ridge**3+6*hills+2.4*detail+1.1*grit
  }
  // A sinuous channel with independent banks. A broad talus slope leads
  // into a narrow rock face, a ledge and a second, broken rim.
  const reach=smooth((Math.abs(z)-60)/260)
  const channel=16*noise(seed+4,0,z,40)+5*noise(seed+5,0,z,19)+reach*118*noise(seed+9,0,z,200)
  const bank=x-channel,side=bank<0?-1:1
  const width=11+4*noise(seed+6,side*35,z,22)+reach*(14+10*noise(seed+10,side*97,z,77))
  // Two tributaries join the main gorge on opposite banks. Each bed
  // follows the same gentle longitudinal grade through the confluence.
  let distance=Math.abs(bank)-width
  if(Math.abs(z)>140){
    const s=Math.sign(z),branch=s*(370+130*noise(seed+12,x,s*190,230)+24*noise(seed+13,x,0,60))
    distance=Math.min(distance,Math.max(-s*bank,Math.abs(z-branch)-14-5*hills))
  }
  const {grit:roughness,spread,ledge}=profiles[wallSmoothing]
  const d=distance+.83*grit+.8*detail,face=distance+roughness*grit+.8*detail
  const floor=1+.009*z+.48*detail+.16*grit
  const wall=13+2.8*hills+1.3*detail+.65*grit
  const rim=2.3*smooth((d+4)/7)+wall*smooth((face-1+spread)/(2.6+2*spread))
    +(4.8+3*detail)*smooth((face-(8-ledge/2)-4*detail)/ledge)
  const pass=smooth((noise(seed+14,x,z,78)-.43)/.33)
  const mesa=10*region+6*smooth((region+.2*hills-.34)/.1)
  return floor+lerp(rim,19*smooth((d+1)/42),pass)+smooth(d/18)*(5*hills+grit)+smooth(d/75)*mesa
}

// One cached base avoids re-running noise at a million vertices on every
// stroke. Never pin one copy per undo step or per entry in the library.
let lastBase,lastKey,lastTerrain
function baseGrid(recipe,bound){
  const {base,seed}=recipe
  const walls=base==='canyon'?(recipe.wallSmoothing??defaultWallSmoothing):null
  if(lastBase?.bound===bound&&lastBase.base===base&&lastBase.seed===seed&&lastBase.walls===walls)return lastBase.grid
  const grid=new Float64Array((bound+1)**2)
  if(base!=='flat')for(let j=0,k=0;j<=bound;j++)for(let i=0;i<=bound;i++)
    grid[k++]=baseHeight(recipe,2*i-bound,2*j-bound)
  lastBase={base,seed,bound,walls,grid}
  return grid
}
export function generatedTerrain(recipe,runs){
  // A cover preview changes the scene key but can reuse the entire bed.
  const {grassDensity,grassZones,...surface}=recipe
  const key=JSON.stringify([surface,runs])
  if(key===lastKey)return lastTerrain
  const {size,seed,relief}=recipe,bound=size/2,width=bound+1
  const paint=expand(runs,width**2),grid=baseGrid(recipe,bound)
  // Carry the boundary ground beyond props and ease it into the backdrop.
  const margin=12,half=bound/2+margin,side=half*2+1
  const elevations=paintOffsets(paint,width,margin)
  const profile=profiles[recipe.wallSmoothing??defaultWallSmoothing]
  const walls=wallField(paint,width,profile)
  for(let j=0;j<width;j++)for(let i=0;i<width;i++){
    const x=2*i-bound,z=2*j-bound,k=i+j*width,index=i+margin+(j+margin)*side
    let y=grid[k]+elevations[index]
    const cover=walls?walls[k]:paint?.[k]==='c'?1:paint?.[k]==='y'?-1:0
    if(cover){
      // Compress only the transition. The shelf and channel keep their
      // full relief, with a short steep face between rounded lips.
      const amount=walls?smooth((Math.abs(cover)-profile.edge)/(.95-2*profile.edge)):1
      const rim=13+1.6*noise(seed+7,x,z,11)+.65*noise(seed+8,x,z,4)
      y+=Math.sign(cover)*rim*amount
    }
    elevations[index]=clamp(y*(relief/100),minGrade/100,maxGrade/100)
  }
  const waters=recipe.waterBodies?.map(basin)
  // Cut only the local basin, then apply the author's absolute grades.
  // This also keeps a manual bridge of dry land across a lake on reroll.
  if(waters)for(const w of waters){
    for(let z=2*Math.ceil((w.z-w.reach)/2);z<=w.z+w.reach;z+=2)
      for(let x=2*Math.ceil((w.x-w.reach)/2);x<=w.x+w.reach;x+=2){
        const k=x/2+half+(z/2+half)*side
        elevations[k]=w.bed(x,z,elevations[k])
      }
  }
  for(const run of recipe.edits??[])for(let i=1;i<run.length;i++){
    const k=run[0]+i-1
    elevations[k%width+margin+(Math.floor(k/width)+margin)*side]=run[i]/100
  }
  if(recipe.site==='canal-village')for(let j=0;j<width;j++)for(let i=0;i<width;i++){
    const k=i+margin+(j+margin)*side
    elevations[k]=villageBed(2*i-bound,2*j-bound,elevations[k],size)
  }
  for(let j=0;j<side;j++)for(let i=0;i<side;i++){
    const a=clamp(i,margin,side-1-margin),b=clamp(j,margin,side-1-margin)
    if(a===i&&b===j)continue
    const fade=smooth((Math.max(Math.abs(a-i),Math.abs(b-j))-2)/(margin-2))
    elevations[i+j*side]=lerp(elevations[a+b*side],height(2*(i-half),2*(j-half)),fade)
  }
  lastKey=key
  lastTerrain={bound,span:size+36,sight:145,generated:true,painted:true,
    height:(x,z)=>Math.max(Math.abs(x),Math.abs(z))>2*half?height(x,z):gridHeight(elevations,half,x,z)}
  if(waters)lastTerrain.waters=waters
  if(recipe.site==='canal-village'){
    lastTerrain.walk=villageWalk(lastTerrain.height,size)
    lastTerrain.districts=size>=256
  }
  return lastTerrain
}
