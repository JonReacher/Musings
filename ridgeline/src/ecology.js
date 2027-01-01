import {noise2,ramp} from './terrain-noise.js'
import {nearWater} from './water.js'

export const maxGrassZones=128

export function cleanGrassZones(zones,bound){
  if(!Array.isArray(zones)||!zones.length||zones.length>maxGrassZones)
    throw Error('Use at most '+maxGrassZones+' local grass circles. Omit an empty list.')
  return zones.map(raw=>{
    const {x,z,radius,density}=raw??{}
    if(![x,z,radius].every(Number.isFinite)||Math.max(Math.abs(x),Math.abs(z),radius)>bound||radius<1)
      throw Error('Move or resize the grass circle in Features to fit the map.')
    if(!Number.isInteger(density)||density<0||density>150)
      throw Error('Choose a grass density from 0 to 150%.')
    return {x,z,radius,density}
  })
}

// Later circles take precedence. Ease the outer fifth into the surrounding
// vegetation, leaving the habitat and the underlying ground undisturbed.
export function localDensity(density,zones,x,z){
  for(const p of zones){
    const dx=x-p.x,dz=z-p.z,d2=dx*dx+dz*dz
    if(d2>=p.radius*p.radius)continue
    density+=(p.density-density)*ramp(5-5*Math.sqrt(d2)/p.radius)
  }
  return density
}

// Manual grades get shorter, thinner turf. The plan and the streamed
// meadow must agree on which two-metre samples were touched.
export function cutGrass(map,bound){
  const runs=map.landform?.edits
  if(!runs)return
  const marked=new Uint8Array((bound+1)**2)
  for(const r of runs)marked.fill(1,r[0],r[0]+r.length-1)
  return (x,z)=>marked[Math.round((x+bound)*.5)+(bound+1)*Math.round((z+bound)*.5)]
}

// Species are ordinary editable props. Grass remains visual. The two
// layers share moisture, exposure and slope, never a mutable RNG stream.
// Grade is rise/run, timberline is metres above the map's zero elevation.
export const biomes={
  classic: {trees:{fir:8,oak:2},          shrubs:{bush:1},          grade:.78,line:44,fertility:.78,spacing:3.9},
  europe:  {trees:{poplar:6,oak:4},       shrubs:{bush:1},          grade:.55,line:36,fertility:.55,spacing:5.6},
  country: {trees:{oak:6,poplar:4},       shrubs:{bush:1},          grade:.61,line:37,fertility:.92,spacing:5.3},
  forest:  {trees:{fir:6,oak:3,poplar:1}, shrubs:{bush:1},          grade:.85,line:47,fertility:1,  spacing:3.4},
  alpine:  {trees:{fir:1},                shrubs:{bush:1},          grade:.88,line:28,fertility:.70,spacing:4.3},
  snow:    {trees:{fir:1},                shrubs:{bush:1},          grade:.68,line:23,fertility:.35,spacing:5.9},
  desert:  {trees:{cactus:1},             shrubs:{bush:3,cactus:2}, grade:.53,line:40,fertility:.24,spacing:7.2},
  industry:{trees:{poplar:7,oak:3},       shrubs:{bush:1},          grade:.48,line:34,fertility:.37,spacing:6.4},
  tropical:{trees:{palm:1},               shrubs:{banana:5,bush:4},grade:.82,line:49,fertility:1,  spacing:3.1},
  coast:   {trees:{palm:1},               shrubs:{bush:6,banana:2},grade:.60,line:29,fertility:.50,spacing:5.4}
}

// Coherent stands, open meadows, then small irregular clumps. Keep these
// wavelengths independent of map resolution and the player's camera.
export function moisture(seed,x,z){
  return .5+.48*noise2(seed+151,x,z,28)+.29*noise2(seed+73,.8*x+.6*z,.8*z-.6*x,8)
    +.17*noise2(seed+89,z,-x,2.6)
}
export function habitat(map,terrain){
  const region=map.theater?.region??'classic',rules=biomes[region]
  const seed=map.landform?.seed??map.seed,h=terrain.height
  return (x,z)=>{
    const y=h(x,z),dx=h(x+1,z)-h(x-1,z),dz=h(x,z+1)-h(x,z-1)
    const grade=Math.sqrt(dx*dx+dz*dz)*.5
    const bank=!!nearWater(terrain.waters,x,z,5)
    const wet=bank&&nearWater(terrain.waters,x,z,.6)
    const water=moisture(seed,x,z)+(bank?.47:0)-grade*.26
    const slope=1-ramp((grade/rules.grade-.36)/.64)
    const exposure=ramp((y-rules.line+8)/15)
    const lush=ramp((water-.23+(rules.fertility-.78)*.22)/.56)
    const plants=wet?0:slope*(1-exposure)
    const grove=plants*(.09+.91*lush)
    const grass=plants*ramp(.26+water)*(.29+.71*rules.fertility)
    return {bank,wet,water,grade,grove,grass}
  }
}

export function species(region,kind,site){
  if(kind==='rocks')return region==='alpine'||region==='coast'?{scree:4,rock:6}:{rock:1}
  if(kind==='shrubs'&&site.bank&&region!=='snow')return {reeds:7,bush:3}
  if(kind==='trees'&&region==='desert'&&site.bank)return {palm:1}
  if(kind==='trees'&&site.bank&&['europe','country','forest'].includes(region))return {poplar:4,oak:1}
  return biomes[region][kind]
}

export function grassType(region,patch,roll){
  if(patch.bank&&region!=='snow'&&roll<.77)return 3
  if(region==='desert'||region==='industry')return roll<.82?1:0
  if(region==='snow')return roll<.58?1:0
  const blooms=region==='tropical'?.35:region==='country'?.21:region==='coast'?.04:.105
  if(patch.water>.4&&roll<blooms)return 2
  return roll>patch.water+.17?1:0
}

// Sample the same moisture field as the plants at a fixed metric scale,
// then interpolate the sparse grid into the existing light-map resolution.
// A 2 km field still evaluates at most 513² sites.
export function moistureField(seed,span,width){
  const n=Math.min(512,Math.ceil(span/.75)),size=n+1
  const grid=new Float32Array(size*size)
  const step=span/n
  for(let j=0,i=0;j<=n;j++)for(let k=0;k<=n;k++)
    grid[i++]=moisture(seed,k*step-span*.5,j*step-span*.5)
  const field=new Uint8ClampedArray(width*width)
  for(let j=0,i=0;j<width;j++){
    const z=(j+.5)*n/width,row=Math.floor(z),t=z-row
    for(let k=0;k<width;k++,i++){
      const x=(k+.5)*n/width,col=Math.floor(x),s=x-col,p=row*size+col
      const a=grid[p]+s*(grid[p+1]-grid[p])
      const b=grid[p+size]+s*(grid[p+size+1]-grid[p+size])
      field[i]=255*(a+(b-a)*t)
    }
  }
  return field
}

// Work only inside each basin's bounds. The irregular damp strip extends
// just beyond the water, followed by a wider band of lush grass.
export function banks(terrain,soil,field,width=1024){
  if(!terrain.waters?.length)return soil
  soil??=new Uint8Array(width*width)
  const step=terrain.span/width,origin=(step-terrain.span)*.5
  for(const w of terrain.waters){
    const start=a=>Math.max(0,Math.floor((a-w.reach-origin)/step))
    const end=a=>Math.min(width-1,Math.ceil((a+w.reach-origin)/step))
    const right=end(w.x),bottom=end(w.z)
    for(let j=start(w.z);j<=bottom;j++)for(let k=start(w.x);k<=right;k++){
      const x=k*step+origin,z=j*step+origin,i=k+j*width,d=w.shore(x,z)
      if(d>7||d< -4||terrain.height(x,z)>w.level+1.5)continue
      const grit=noise2(79,x,z,2.1)+.5*noise2(21,x,z,.69)
      const edge=1.48+1.1*grit
      soil[i]=Math.max(soil[i],(91+41*grit)*ramp((edge-d)/1.41))
      if(field)field[i]+=108*ramp((6-d+grit)/5)
    }
  }
  return soil
}
