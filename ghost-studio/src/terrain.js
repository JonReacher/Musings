import {alpine,clamp,fieldTypes,mapBound,size} from '../../ridgeline/src/world.js'
import {editorFields,terrainBrush} from '../../ridgeline/src/editor-state.js'
import {EXFIL} from '../../ridgeline/src/sim.js'
import {cleanOperations} from '../../ridgeline/src/operation-format.js'
import {cleanLandform,defaultWallSmoothing,encodePaint,hasLandform,maxGrade,minGrade,paintString} from '../../ridgeline/src/landform.js'
import {cleanWater} from '../../ridgeline/src/water.js'
import {cleanGrassZones} from '../../ridgeline/src/ecology.js'
import {noise2} from '../../ridgeline/src/terrain-noise.js'

export function terrainSettings(map){
  const {base='alpine',size=160,seed=map.seed,relief=100,wallSmoothing,grassDensity}=hasLandform(map)?map.landform:{}
  const settings={size,base,seed,relief}
  if(wallSmoothing)settings.wallSmoothing=wallSmoothing
  if(grassDensity!=null)settings.grassDensity=grassDensity
  return settings
}

function upgrade(draft){
  if(hasLandform(draft))return
  // An old mission can already have a user-defined field with this name.
  if(Object.hasOwn(editorFields('',draft),'landform'))
    throw Error('This mission already has custom “landform” data. Rename that field in a copy before adding new terrain.')
  draft.landform=terrainSettings(draft)
  if(draft.version===1)draft.version=2
  encodePaint(draft,draft.terrainPaint)
}

function manualHeights(recipe){
  const edits=new Map()
  for(const run of recipe.edits??[])for(let i=1;i<run.length;i++)edits.set(run[0]+i-1,run[i])
  return edits
}
function setGrades(recipe,edits){
  const runs=[]
  for(const i of [...edits.keys()].sort((a,b)=>a-b)){
    const last=runs.at(-1)
    if(last&&last[0]+last.length-1===i)last.push(edits.get(i))
    else runs.push([i,edits.get(i)])
  }
  if(runs.length)recipe.edits=runs
  else delete recipe.edits
}

// Map coordinates remain in metres. Re-centre the two vertex layers on the
// new grid without resampling, and refuse any shrink that would lose work.
function resizedIndex(i,from,to){
  const shift=(to-from)/2,x=i%(from+1)+shift,z=Math.floor(i/(from+1))+shift
  if(x<0||x>to||z<0||z>to)throw Error('Terrain edits extend beyond this size. Unpaint the edges or choose a larger map.')
  return x+z*(to+1)
}
function checkShrink(map,bound){
  const outside=({x,z},edge)=>Math.max(Math.abs(x),Math.abs(z))>edge
  for(const o of map.items){
    const {w,d}=size(o)
    const crosses=o.k==='extract'?outside(o,bound-EXFIL):Math.abs(o.x)+w/2>bound||Math.abs(o.z)+d/2>bound
    if(outside(o,bound-1)||crosses)
      throw Error(fieldTypes[o.k][0]+' at '+o.x+', '+o.z+' m would cross the edge. Move it first or choose a larger map.')
    if(o.to&&outside(o.to,bound-1))throw Error('A patrol endpoint would be outside the map. Move it first.')
  }
  for(const line of map.roads)for(const p of line)if(outside(p,bound))
    throw Error('A trail would leave the map at '+p.x+', '+p.z+' m. Move its points first.')
  for(const g of map.forces?.groups??[]){
    if([g.area,...g.gates??[]].some(p=>outside(p,bound-p.radius))||
      [...g.posts??[],...g.starts??[],...g.route??[],...g.destinations??[]].some(p=>outside(p,bound-1)||p.to&&outside(p.to,bound-1)))
      throw Error(g.name+' would cross the edge. Move its markers or reduce its area in AI & Forces first.')
  }
  // Include alternate areas and dormant markers. Reject the shrink while
  // Generate can still show the author which operation needs attention.
  if(map.version===5)cleanOperations(map,bound)
}

export function configureTerrain(draft,settings,clear=false){
  const {size,base,seed,relief,wallSmoothing,site,waterBodies,grassDensity,grassZones}=cleanLandform(settings)
  const from=mapBound(draft),to=size/2
  if(to<from)checkShrink(draft,to)
  if(!waterBodies&&to<from&&hasLandform(draft)&&draft.landform.waterBodies)cleanWater(draft.landform.waterBodies,to)
  if(!grassZones&&to<from&&hasLandform(draft)&&draft.landform.grassZones)cleanGrassZones(draft.landform.grassZones,to)
  let paint,grades
  if(to!==from&&!clear){
    if(draft.terrainPaint){
      const before=paintString(draft),after=new Uint8Array((to+1)**2).fill('.'.charCodeAt(0))
      for(let i=0;i<before.length;i++)if(before[i]!=='.')after[resizedIndex(i,from,to)]=before.charCodeAt(i)
      paint=new TextDecoder().decode(after)
    }
    if(draft.landform?.edits){
      grades=new Map()
      for(const [i,y] of manualHeights(draft.landform))grades.set(resizedIndex(i,from,to),y)
    }
  }
  upgrade(draft)
  Object.assign(draft.landform,{size,base,seed,relief})
  if(site)draft.landform.site=site
  if(waterBodies)draft.landform.waterBodies=waterBodies
  if(grassZones)draft.landform.grassZones=grassZones
  if(grassDensity===100)delete draft.landform.grassDensity
  else if(grassDensity!=null)draft.landform.grassDensity=grassDensity
  if(wallSmoothing===defaultWallSmoothing)delete draft.landform.wallSmoothing
  else if(wallSmoothing)draft.landform.wallSmoothing=wallSmoothing
  if(clear){delete draft.terrainPaint;delete draft.landform.edits}
  if(paint)encodePaint(draft,paint)
  if(grades)setGrades(draft.landform,grades)
}

// A weighted neighbourhood on the pre-stroke surface retains the general
// slope. Sample every other vertex for wide passes, at a bounded cost.
function soften(ground,x,z,radius){
  const reach=clamp(radius*.8,6,18),step=reach>10?4:2
  let sum=0,total=0
  for(let dz=-4*step;dz<=4*step;dz+=step)for(let dx=-4*step;dx<=4*step;dx+=step){
    const w=1-(dx*dx+dz*dz)/(reach*reach)
    if(w<=0)continue
    sum+=ground(x+dx,z+dz)*w*w
    total+=w*w
  }
  return sum/total
}

// The radius shown for a level site is the usable radius. Include the
// far corner of every intersected 2 m triangle before starting the blend.
export const padMargin=2*Math.SQRT2
export function levelHeight(map,start,radius,mode='start',fixed){
  const terrain=map.terrain??alpine
  const ground=(terrain.undisturbed??terrain.base??terrain).height
  let y=ground(start.x,start.z)
  if(mode==='fixed')y=fixed
  if(mode==='average'){
    let n=0,sum=0
    const step=Math.max(2,radius/8)
    for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){
      const x=start.x+i*step,z=start.z+j*step
      if((i*i+j*j)*step*step>radius*radius||Math.max(Math.abs(x),Math.abs(z))>terrain.bound)continue
      sum+=ground(x,z);n++
    }
    if(n)y=sum/n
  }
  if(!Number.isFinite(y)||y<minGrade/100||y>maxGrade/100)throw Error('Set a height from −50 to 70 m.')
  return Math.round(y*100)/100
}

export function levelBrush(map,radius,start,{mode,fixed,blend=8}={}){
  const level=levelHeight(map,start,radius,mode,fixed)
  const reach=radius+padMargin+blend
  return {...sculptBrush(map,'f',reach,start,1,()=>level,blend/reach),level,pad:{x:start.x,z:start.z,radius}}
}

export function sculptBrush(map,code,radius,start,step=1,profile,falloff=.38){
  if(!hasLandform(map)&&'.hrv'.includes(code))return terrainBrush(map,code,radius,start)
  const manual='fs+-'.includes(code)
  if(hasLandform(map)&&!manual&&!map.landform.edits)return terrainBrush(map,code,radius,start)
  const terrain=map.terrain??alpine,bound=terrain.bound,width=bound+1
  // Store the closest pass in a stroke. Slow drags and coalesced events
  // have the same effect as a single fast sweep along that path.
  const touched=new Map()
  const brush=terrainBrush(map,code,radius,start,(i,distance)=>{
    touched.set(i,Math.max(touched.get(i)??0,1-distance/radius))
  })
  return {...brush,apply(draft){
    upgrade(draft)
    if(!manual){
      brush.apply(draft)
      if(!draft.landform.edits)return
    }
    const edits=manualHeights(draft.landform)
    // Buildings reapply their foundations after grading. Never imprint a
    // temporary foundation into the hillside when smoothing around a house.
    // A crater is reversible even if the author applies another grade
    // below it. Sample the surface before the craters and raised steps.
    const ground=(terrain.undisturbed??terrain.base??terrain).height
    const level=Math.round((terrain.undisturbed??terrain).height(start.x,start.z)*100)/100
    for(const [i,amount] of touched){
      if(!manual){edits.delete(i);continue}
      if(amount===0)continue
      const x=2*(i%width)-bound,z=2*Math.floor(i/width)-bound
      const before=ground(x,z)
      const goal=code==='f'?(profile?.(x,z)??level):code==='s'?soften(ground,x,z,radius):before+(code==='+'?step:-step)
      // A flat core makes room for a site. Feather the shoulder into the
      // surrounding terrain, even if the stroke crossed several ridgelines.
      const t=Math.min(1,amount/(code==='f'?falloff:code==='s'?.52:1))
      const after=before+(goal-before)*t*t*(3-2*t)
      if(code==='f'||Math.abs(after-before)>1e-8)
        edits.set(i,clamp(Math.round(after*100),minGrade,maxGrade))
    }
    setGrades(draft.landform,edits)
  }}
}

// Resolve a batch against the same pre-edit field. Rebuild the sorted
// centimetre runs just once, even for several villages on a 2 km map.
export function gradeSites(map,draft,sites){
  sites=sites.filter(p=>!p.reuse)
  if(!sites.length)return
  upgrade(draft)
  const terrain=map.terrain??alpine,bound=terrain.bound
  const ground=(terrain.undisturbed??terrain.base??terrain).height
  const edits=manualHeights(draft.landform)
  for(const {x,z,a,b,level,blend} of sites){
    const left=Math.max(-bound,2*Math.ceil((x-a-blend)/2)),right=Math.min(bound,x+a+blend)
    const top=Math.max(-bound,2*Math.ceil((z-b-blend)/2)),bottom=Math.min(bound,z+b+blend)
    for(let v=top;v<=bottom;v+=2)for(let u=left;u<=right;u+=2){
      const d=Math.hypot(Math.max(0,Math.abs(u-x)-a),Math.max(0,Math.abs(v-z)-b))
      if(d>=blend)continue
      // Break up the outline without disturbing the level core or
      // crossing the protected outer boundary.
      const edge=d/blend,t=edge+.44*edge*(1-edge)*noise2(draft.landform.seed,u,v,13)
      const original=ground(u,v)
      const y=level+(original-level)*t*t*(3-2*t)
      edits.set((u+bound)/2+(v+bound)/2*(bound+1),clamp(Math.round(y*100),minGrade,maxGrade))
    }
  }
  setGrades(draft.landform,edits)
}

// Constrain only outlying vertices, using the same sparse centimetre edits
// as hand grading. Foundations and removable earthworks still apply last.
export function limitTerrain(map,draft,min,max){
  const ground=map.terrain,bound=ground.bound
  const edits=manualHeights(draft.landform)
  for(let z=-bound,i=0;z<=bound;z+=2)for(let x=-bound;x<=bound;x+=2,i++){
    const y=(ground.undisturbed??ground).height(x,z)
    if(y<min||y>max)edits.set(i,Math.round(clamp(y,min,max)*100))
  }
  setGrades(draft.landform,edits)
}

// The flat brush can also follow a longitudinal profile. Use the closest
// centreline segment across the entire sweep to avoid seams at bends.
export function roadProfile(map,line,heights){
  const surface=map.terrain
  const levels=heights??line.map(p=>(surface.undisturbed??surface).height(p.x,p.z))
  return (x,z)=>{
    let best=Infinity,level
    for(let i=1;i<line.length;i++){
      const a=line[i-1],b=line[i],dx=b.x-a.x,dz=b.z-a.z
      const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1)
      const d=(x-a.x-t*dx)**2+(z-a.z-t*dz)**2
      if(d<best){best=d;level=levels[i-1]+t*(levels[i]-levels[i-1])}
    }
    return level
  }
}
