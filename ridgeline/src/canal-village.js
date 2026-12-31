// Fixed, metrically registered scenery for the Canal Village Studio template.
// The mission selects a bundled site. No paths or geometry come from a save.
import {BufferGeometry,BufferAttribute} from 'three'
import {unzlibSync} from 'fflate'
import {VillageSurface} from './village-traversal.js'
import districts from '../assets/canal-village/districts.json' with {type:'json'}
import site from '../assets/canal-village/site.json' with {type:'json'}

export const hasVillage=map=>map?.landform?.site==='canal-village'
export const villageLayer=18 // modes 24..32, beyond the equipment atlas
const {scale,origin,channels,walls,chart}=site
const metreX=x=>(x-origin[0])*scale,metreZ=z=>(z-origin[2])*scale
const expanded=map=>map.landform.size>=256
const outlines=walls.concat(districts.walls)
export const villageCost=map=>({
  triangles:(site.triangles+(expanded(map)?districts.triangles:0))*2,
  boxes:expanded(map)?outlines.length:walls.length
})

// Lower the backing terrain one grid cell beyond each canal so its diagonal
// triangles never emerge through a bank. The model supplies the actual quays.
export function villageBed(x,z,y,large){
  // A sloped tidal basin. The two long shores and both ends are walkable.
  if(large&&x< -86)return Math.min(y,Math.max(-1.24,.31*Math.max(-120-x,x+86,Math.abs(z)-74)))
  const u=x/scale+origin[0],v=z/scale+origin[2]
  if(u< -42||u>65||v< -11||v>95)return y
  const margin=2.02/scale
  for(const [a,b,c,d] of channels)
    if(u>a-margin&&u<c+margin&&v>b-margin&&v<d+margin)return -2.1*scale
  // Leave a small clearance under the ground sheets, including the side
  // lanes without a floor. Ease the raised district back into the field.
  return villageLevel(u,v)-.065
}

function villageLevel(x,z){
  const ramp=x<2.5?65.5:x<8.5?62.5:x<14.5?68.5:71.5
  const rise=Math.min(1,(z-ramp)/3,(z-62)/6,(24.5-x)/4,(100-z)/7,(x+41)/6)
  return Math.max(0,rise)*scale
}

export function villageWalk(height,large){
  const surface=surfaces(large)
  return (x,z)=>{
    const u=x/scale+origin[0],v=z/scale+origin[2]
    if(u< -42||u>65||v< -11||v>95){
      const ground=height(x,z)
      return large?surface.floor(x,z,ground,Math.max(.16,ground+.15)):ground
    }
    for(const [a,b,c,d] of channels)
      if(u>=a&&u<=c&&v>=b&&v<=d)return surface.floor(x,z,-2*scale,.12)
    const y=villageLevel(u,v)
    return surface.floor(x,z,y,y+.21)
  }
}

export function villageObstacles(solids,height,map){
  for(const [a,b,c,d] of expanded(map)?outlines:walls){
    const x=(a+c)/2,z=(b+d)/2
    // Make even a sheet wall span a nav cell with the usual 40 cm pad.
    // Otherwise A* may send squadmates between two nodes across a fence.
    const u=Math.max(.101,(c-a)/2),v=Math.max(.101,(d-b)/2)
    const left=x-u,right=x+u,top=z-v,bottom=z+v
    solids.push({k:'canalVillage',left,top,right,bottom,x,z,w:right-left,d:bottom-top,
      h:1.8,y:height(x,z),_test:0})
  }
}

export function villagePlan(ctx,X,map){
  if(expanded(map)){
    ctx.fillStyle='#376577'
    ctx.fillRect(X(-118),X(-72),X(-88)-X(-118),X(72)-X(-72))
    for(const [x,z,w,d,c] of districts.plan){
      ctx.fillStyle=c?'#'+c.toString(16).padStart(6,'0')+'b5':'#beb5a0'
      ctx.fillRect(X(x),X(z),X(x+w)-X(x),X(z+d)-X(z))
    }
  }
  function faces(kind,color){
    ctx.fillStyle=color
    ctx.beginPath()
    for(const [type,x,z,u,v,a,b] of chart)if(type===kind){
      ctx.moveTo(X(x),X(z))
      // Consistent winding lets overlaps fill instead of cancelling.
      if((u-x)*(b-z)>(a-x)*(v-z)){ctx.lineTo(X(u),X(v));ctx.lineTo(X(a),X(b))}
      else{ctx.lineTo(X(a),X(b));ctx.lineTo(X(u),X(v))}
      ctx.closePath()
    }
    ctx.fill()
  }
  faces(0,'#bfad90')
  ctx.fillStyle='#376577'
  for(const [a,b,c,d] of channels){
    const x=X(metreX(a)),z=X(metreZ(b))
    ctx.fillRect(x,z,X(metreX(c))-x,X(metreZ(d))-z)
  }
  faces(1,'#ddbc86')
  faces(2,'#897c69')
  ctx.fillStyle='#3a342c'
  for(const [a,b,c,d] of expanded(map)?outlines:walls)ctx.fillRect(X(a),X(b),Math.max(.9,X(c)-X(a)),Math.max(.9,X(d)-X(b)))
  if(expanded(map)){
    ctx.save()
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='700 '+Math.min(24,Math.max(12,4.9*(X(1)-X(0))))+'px sans-serif'
    ctx.lineWidth=4;ctx.strokeStyle='#1d2529';ctx.fillStyle='#fff4d4'
    for(const [name,x,z] of [['WHARF',-104,-35],['MARKET',0,-82],['RAIL WORKS',93,-21],['COURTS',-5,96]]){
      ctx.strokeText(name,X(x),X(z));ctx.fillText(name,X(x),X(z))
    }
    ctx.restore()
  }
}

export function villageShadows(ao,shade,map){
  // Only cast onto the ground sheet. The WebGL sun uses the actual roofs.
  for(const [ctx,color,dx,dz] of [[ao,'#0006',0,0],[shade,'#0007',-1.4,3.6]]){
    ctx.fillStyle=color
    ctx.beginPath()
    for(const [a,b,c,d] of expanded(map)?outlines:walls)ctx.rect(a+dx-.11,b+dz-.11,c-a+.22,d-b+.22)
    ctx.fill()
  }
}

let core,all
const cache=[]
function parts(large){
  core??=decode(site)
  return large?(all??=core.concat(decode(districts))):core
}
function surfaces(large){
  return cache[+large]??=new VillageSurface(parts(large))
}
export const villageSurface=map=>surfaces(expanded(map))
function decode(site){
  const bytes=unzlibSync(Uint8Array.from(atob(site.geometry),c=>c.charCodeAt(0)))
  const result=[]
  let offset=0
  function take(Type,count){
    const data=new Type(bytes.buffer,bytes.byteOffset+offset,count)
    offset+=Type.BYTES_PER_ELEMENT*count
    return data
  }
  while(offset<bytes.length){
    const [n,count,page,tint]=take(Uint16Array,4)
    const p=take(Int32Array,3*n),uv=take(Int32Array,2*n),normal=take(Int16Array,3*n),ix=take(Uint16Array,count)
    offset=(offset+3)&~3
    // Studio culls back faces. Supply the reverse winding and normal for
    // the source's double-sided sheets, but trace each face just once.
    const g=new BufferGeometry(),index=new Uint16Array(count*2)
    const positions=new Float32Array(n*6),normals=new Float32Array(n*6),coords=new Float32Array(n*4)
    for(let i=0;i<p.length;i++){
      positions[i]=positions[3*n+i]=p[i]/1000
      normals[i]=normal[i]/32767
      normals[3*n+i]=-normals[i]
    }
    for(let i=0;i<uv.length;i++)coords[i]=coords[2*n+i]=uv[i]/4096
    index.set(ix)
    for(let i=0;i<count;i++)index[count+i]=ix[count-i-1]+n
    g.setIndex(new BufferAttribute(index,1))
    g.setAttribute('position',new BufferAttribute(positions,3))
    g.setAttribute('normal',new BufferAttribute(normals,3))
    g.setAttribute('uv',new BufferAttribute(coords,2))
    g.computeBoundingBox()
    const {min,max}=g.boundingBox
    const body=new BufferGeometry()
    body.setAttribute('position',new BufferAttribute(positions.subarray(0,n*3),3))
    body.setIndex(new BufferAttribute(index.subarray(0,count),1))
    result.push({x:(min.x+max.x)/2,z:(min.z+max.z)/2,page,g,body,fine:!!(tint&32768),color:site.palette?.[tint&32767]??0xffffff})
  }
  return result
}

export function buildVillage(tile,map){
  for(const {x,z,page,g,body,color,fine} of parts(expanded(map))){
    const group=tile(x,z,'canalVillage').at(0,0,0)
    const batch=fine&&group.fine?group.fine():group
    const material=page===3?2:page===0?-4:4 // timber, metal or masonry
    // The open harbour uses the blue sheet, the smaller drainage
    // channels retain the source's reed-covered surface.
    const layer=page===6&&x< -80?7:page
    batch.use(material,1,villageLayer+layer).put(batch.collision?body:g,0,0,0,1,1,1,color)
  }
}

// Only a complete, axis-aligned opaque rectangle can hide another tile.
// Match complementary triangles on their shared diagonal. A wall with a
// cut doorway contributes smaller panels on either side of the opening.
export function villagePanels(map,blockers){
  const pairs=new Map()
  for(const {body,fine} of parts(expanded(map))){
    if(fine)continue
    const p=body.attributes.position.array,ix=body.index.array
    for(let i=0;i<ix.length;i+=3){
      const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
      const axis=p[a]===p[b]&&p[b]===p[c]?0:p[a+2]===p[b+2]&&p[b+2]===p[c+2]?2:-1
      if(axis<0)continue
      const s=2-axis
      const l=Math.min(p[a+s],p[b+s],p[c+s]),r=Math.max(p[a+s],p[b+s],p[c+s])
      const low=Math.min(p[a+1],p[b+1],p[c+1]),high=Math.max(p[a+1],p[b+1],p[c+1])
      if(r-l<1.4||high-low<1.45)continue
      let mask=0
      for(const j of [a,b,c]){
        const x=p[j+s],y=p[j+1]
        if((x===l||x===r)&&(y===low||y===high))mask|=1<<((x===r?1:0)+(y===high?2:0))
      }
      if(mask!==7&&mask!==11&&mask!==13&&mask!==14)continue
      const key=[axis,p[a+axis],l,r,low,high].join('/')
      const other=pairs.get(key)
      if(other==null){pairs.set(key,mask);continue}
      if(other===0||(other|mask)!==15||(other&mask)!==6&&(other&mask)!==9)continue
      pairs.set(key,0)
      const d=p[a+axis]
      const min=axis?{x:l+.04,z:d}:{x:d,z:l+.04},max=axis?{x:r-.04,z:d}:{x:d,z:r-.04}
      min.y=low+.04;max.y=high-.04
      blockers.boxes.push({min,max})
    }
  }
}
