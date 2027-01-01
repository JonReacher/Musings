import {alpine,clamp,fieldTypes,mapBound,size} from '../../ridgeline/src/world.js'
import {editorFields,terrainBrush} from '../../ridgeline/src/editor-state.js'
import {EXFIL} from '../../ridgeline/src/sim.js'
import {cleanOperations} from '../../ridgeline/src/operation-format.js'
import {cleanLandform,defaultWallSmoothing,encodePaint,hasLandform,maxGrade,minGrade,paintString} from '../../ridgeline/src/landform.js'

export function terrainSettings(map){
  const {base='alpine',size=160,seed=map.seed,relief=100,wallSmoothing}=hasLandform(map)?map.landform:{}
  return wallSmoothing?{size,base,seed,relief,wallSmoothing}:{size,base,seed,relief}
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
  // Include alternate areas and dormant markers. Reject the shrink while
  // Generate can still show the author which operation needs attention.
  if(map.version===5)cleanOperations(map,bound)
}

export function configureTerrain(draft,settings,clear=false){
  const {size,base,seed,relief,wallSmoothing,site}=cleanLandform(settings)
  const from=mapBound(draft),to=size/2
  if(to<from)checkShrink(draft,to)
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

export function sculptBrush(map,code,radius,start,step=1,profile){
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
      const t=Math.min(1,amount/(code==='f'?.38:code==='s'?.52:1))
      const after=before+(goal-before)*t*t*(3-2*t)
      if(code==='f'||Math.abs(after-before)>1e-8)
        edits.set(i,clamp(Math.round(after*100),minGrade,maxGrade))
    }
    setGrades(draft.landform,edits)
  }}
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
