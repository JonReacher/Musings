import {cutGrass,habitat,localDensity} from '../../ridgeline/src/ecology.js'
import {fieldCover} from '../../ridgeline/src/regions.js'
import {streetSurface} from '../../ridgeline/src/theater.js'
import {sitePlan} from './sites.js'
import {manualMask} from './population.js'

// A coarse forecast of the actual acceptance probabilities. The exact
// crown, neighbouring plants and mission clearances depend on placement.
// Only the grass view needs to respond to density edits.
export function growthGuide(map,kind){
  const {terrain,rooms}=sitePlan(map),{bound}=terrain
  const grass=kind==='grass'
  const size=Math.min(256,2*bound),step=2*bound/size
  const at=i=>(i+.5)*step-bound
  const region=map.theater?.region??'classic',detail=map.theater?.detail==='basic'?.6:1
  const rate=fieldCover[region][0]/20400*detail
  const read=habitat(map,terrain),cut=grass&&cutGrass(map,bound)
  const graded=!grass&&manualMask(map,bound)
  const weights=new Float32Array(size*size)
  for(let j=0,i=0;j<size;j++)for(let k=0;k<size;k++,i++){
    const x=at(k),z=at(j)
    if(graded&&graded({x,z,a:0,b:0}))continue
    const patch=read(x,z)
    weights[i]=grass?rate*patch.grass*(cut?.(x,z)?.52:1):kind==='trees'?patch.grove:patch.grass
  }
  const image=document.createElement('canvas')
  image.width=image.height=size
  const c=image.getContext('2d'),layer=c.createImageData(size,size)
  const ink=layer.data
  let last
  return (chart,preview=map)=>{
    if(last!==preview){
      const {grassDensity=100,grassZones=[]}=grass?preview.landform??{}:{}
      for(let j=0,i=0;j<size;j++){
        const z=at(j),zones=grassZones.filter(p=>Math.abs(p.z-z)<p.radius)
        for(let k=0;k<size;k++,i++){
          const density=zones.length?localDensity(grassDensity,zones,at(k),z):grassDensity
          const t=Math.sqrt(weights[i]*(grass?density/150:1))
          ink[4*i]=218-123*t
          ink[4*i+1]=177+73*t
          ink[4*i+2]=80+61*t
          ink[4*i+3]=148*t
        }
      }
      c.putImageData(layer,0,0)
      c.save()
      c.globalCompositeOperation='destination-out'
      c.scale(1/step,1/step)
      c.translate(bound,bound)
      c.lineWidth=streetSurface(map)?8.6:grass?3.6:4.4
      c.lineCap=c.lineJoin='round'
      c.beginPath()
      for(const road of map.roads)for(const [i,p] of road.entries()){
        if(i)c.lineTo(p.x,p.z)
        else c.moveTo(p.x,p.z)
      }
      c.stroke()
      for(const {box:{x,z,a,b}} of rooms)c.fillRect(x-a,z-b,2*a,2*b)
      c.restore()
      last=preview
    }
    const span=2*bound*(chart.viewport??chart).S
    chart.ctx.drawImage(image,0,0,span,span)
  }
}
