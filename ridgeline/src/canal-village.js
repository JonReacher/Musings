// Fixed, metrically registered scenery for the Canal Village Studio template.
// The mission selects a bundled site. No paths or geometry come from a save.
import {BufferGeometry,BufferAttribute} from 'three'
import {unzlibSync} from 'fflate'
import {VillageSurface} from './village-traversal.js'
import {villageFrame} from './village-framing.js'
import settlement from '../assets/canal-village/settlement.json' with {type:'json'}
import districts from '../assets/canal-village/districts.json' with {type:'json'}
import site from '../assets/canal-village/site.json' with {type:'json'}

export const hasVillage=map=>map?.landform?.site==='canal-village'
export const villageLayer=18 // modes 24..32, beyond the equipment atlas
const {scale,origin,channels,walls,chart}=site
const metreX=x=>(x-origin[0])*scale,metreZ=z=>(z-origin[2])*scale
// Saved 128 m and 256 m maps retain their original footprint. Only the
// new 512 m template has room for the full settlement and forest.
const district=size=>size>=512?settlement:size>=256?districts:null
const outer=map=>district(map.landform.size)
const {rows,step,origin:[left,top]}=settlement
const block=(x,z)=>rows[Math.floor((z-top)/step)]?.[Math.floor((x-left)/step)]??' '
const wet=kind=>'~|-<>^v'.includes(kind)
export function villageStreet(map,x,z){
  return hasVillage(map)&&(outer(map)===settlement?block(x,z)!==' ':Math.max(Math.abs(x),Math.abs(z))<map.landform.size/2)
}

const outlines=new Map([[null,walls],[districts,walls.concat(districts.walls)]])
function streets(map){
  const area=outer(map)
  if(!outlines.has(area)){
    const boxes=walls.slice()
    for(const [key,u,,v] of area.instances){
      const x=u/1000,z=v/1000
      for(const [a,b,c,d] of area.masks[key])boxes.push([a+x,b+z,c+x,d+z])
    }
    outlines.set(area,boxes)
  }
  return outlines.get(area)
}

// The one-storey squad search crosses the centre of the timber bridges.
// Wading and walking under a bridge remain available to the player.
const banks=[]
for(const [j,row] of rows.entries())for(const [i,ch] of [...row].entries()){
  if(!wet(ch))continue
  const x=left+i*step,z=top+j*step
  if(ch==='-')banks.push([x,z,x+step,z+1.14],[x,z+step-1.14,x+step,z+step])
  else if(ch==='|')banks.push([x,z,x+1.14,z+step],[x+step-1.14,z,x+step,z+step])
  else banks.push([x,z,x+step,z+step])
}
export const villageCost=map=>({
  triangles:parts(outer(map)).reduce((sum,part)=>sum+part.g.index.count/3+12*(villageFrame(part)?.length??0),0),
  boxes:streets(map).length+(outer(map)===settlement?banks.length:0)
})

// Clear the entire 2 m terrain grid cell under each bank, including its
// diagonal, while preserving the sculpted terrain on the jungle approaches.
export function villageBed(x,z,y,size){
  const area=district(size)
  if(area===districts&&x< -86)return Math.min(y,Math.max(-1.24,.31*Math.max(-120-x,x+86,Math.abs(z)-74)))
  if(Math.abs(x)<45&&z> -46&&z<50){
    const u=x/scale+origin[0],v=z/scale+origin[2],margin=2.02/scale
    for(const [a,b,c,d] of channels)
      if(u>a-margin&&u<c+margin&&v>b-margin&&v<d+margin)return -2.1*scale
    return -.065
  }
  if(area===settlement){
    let street=false
    for(const dx of [-2.02,2.02])for(const dz of [-2.02,2.02]){
      const kind=block(x+dx,z+dz)
      if(wet(kind))return -2.1*scale
      if(kind!==' ')street=true
    }
    if(street)return -.065
  }
  return y
}

export function villageWalk(height,size){
  const area=district(size),surface=surfaces(area)
  const water=(x,z)=>Math.max(-1.68,surface.floor(x,z,-1.68,.12))
  return (x,z)=>{
    if(Math.abs(x)<=42.84&&z>=-43.68&&z<=47.04){
      const u=x/scale+origin[0],v=z/scale+origin[2]
      for(const [a,b,c,d] of channels)
        if(u>=a&&u<=c&&v>=b&&v<=d)return water(x,z)
      let y=0
      for(const [a,b,c,d,lo,hi] of site.grade){
        if(x>=a&&x<c&&z>=b&&z<d){y=lo+(hi-lo)*(z-b)/(d-b);break}
      }
      return surface.floor(x,z,y,y+.21)
    }
    if(area===settlement){
      const kind=block(x,z)
      if(wet(kind))return water(x,z)
      if(kind!==' ')return surface.floor(x,z,0,.21)
    }
    const ground=height(x,z)
    return area===districts?surface.floor(x,z,ground,Math.max(.16,ground+.15)):ground
  }
}

export function villageObstacles(solids,height,map){
  for(const list of outer(map)===settlement?[streets(map),banks]:[streets(map)])for(const [a,b,c,d] of list){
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
  if(outer(map)===settlement){
    const colors={'~':'#305869','.':'#bfad90','G':'#f4cd91','T':'#867564','h':'#93826c','H':'#6c6359','S':'#ab977d'}
    for(const [j,row] of rows.entries())for(let i=0;i<row.length;i++){
      const kind=row[i]
      if(kind===' '||kind==='O')continue
      const x=left+i*step,z=top+j*step
      ctx.fillStyle=colors[kind]??colors['~']
      ctx.fillRect(X(x),X(z),X(x+step)-X(x)+.3,X(z+step)-X(z)+.3)
      if(kind==='-'||kind==='|'){
        const u=kind==='|'?1.12:0,v=kind==='-'?1.12:0
        ctx.fillStyle='#ffd99b'
        ctx.fillRect(X(x+u),X(z+v),X(x+step-u)-X(x+u),X(z+step-v)-X(z+v))
      }
    }
  }else if(outer(map)===districts){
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
  for(const [a,b,c,d] of streets(map))ctx.fillRect(X(a),X(b),Math.max(.9,X(c)-X(a)),Math.max(.9,X(d)-X(b)))
  if(outer(map)){
    ctx.save()
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='700 '+Math.min(24,Math.max(12,4.9*(X(1)-X(0))))+'px sans-serif'
    ctx.lineWidth=4;ctx.strokeStyle='#1d2529';ctx.fillStyle='#fff4d4'
    for(const [name,x,z] of outer(map)===settlement?settlement.names:[['WHARF',-104,-35],['MARKET',0,-82],['RAIL WORKS',93,-21],['COURTS',-5,96]]){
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
    for(const [a,b,c,d] of streets(map))ctx.rect(a+dx-.11,b+dz-.11,c-a+.22,d-b+.22)
    ctx.fill()
  }
}

let core
const meshes=new Map(),cache=new Map()
function parts(area){
  core??=decode(site)
  if(!area)return core
  if(!meshes.has(area)){
    const kit=decode(area)
    // Reuse the GLB mesh for rendering. Only positions for the movement
    // index and projectile surfaces have to be in world coordinates.
    const extra=area.instances?.map(([key,x,y,z,color])=>{
      const {page,g,body:template,fine}=kit[key]
      x/=1000;y/=1000;z/=1000
      const source=template.attributes.position.array,p=new Float32Array(source.length)
      for(let i=0;i<p.length;i+=3){p[i]=source[i]+x;p[i+1]=source[i+1]+y;p[i+2]=source[i+2]+z}
      const body={attributes:{position:new BufferAttribute(p,3)},index:template.index,sheetMetal:template.sheetMetal}
      return {x,y,z,page,g,body,fine,color}
    })??kit
    meshes.set(area,core.concat(extra))
  }
  return meshes.get(area)
}
function surfaces(area){
  if(!cache.has(area))cache.set(area,new VillageSurface(parts(area)))
  return cache.get(area)
}
export const villageSurface=map=>surfaces(outer(map))

// Atlas page 1 holds both tin and the boards used for ramps and decks.
// The original tin meshes extend into the right half, even when a door
// cut leaves some triangles outside it. Authored panels use the TIN
// swatch at v=.79–.965, mixed with board/plaster faces in legacy batches.
function tinFaces(uv,ix){
  const mask=new Uint8Array(ix.length/3)
  for(let i=0;i<uv.length;i+=2)if(uv[i]>.5)return mask.fill(1)
  for(let i=0;i<ix.length;i+=3)mask[i/3]=uv[ix[i]*2+1]>.75
  return mask
}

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
    // Round to float32 only after translation into world space. Shared
    // paving edges then round alike on both sides of a tile boundary.
    const positions=site.instances?new Float64Array(n*6):new Float32Array(n*6)
    const normals=new Float32Array(n*6),coords=new Float32Array(n*4)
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
    if(page===1)body.sheetMetal=tinFaces(coords.subarray(0,2*n),ix)
    result.push({x:(min.x+max.x)/2,z:(min.z+max.z)/2,page,g,body,fine:!!(tint&32768),color:site.palette?.[tint&32767]??0xffffff})
  }
  return result
}

export function buildVillage(tile,map){
  for(const part of parts(outer(map))){
    const {x,y,z,page,g,body,color,fine}=part
    const group=tile(x,z,'canalVillage')
    if(y===undefined||group.collision)group.at(0,0,0)
    else group.at(x,y,z)
    const batch=fine&&group.fine?group.fine():group
    const material=page===3?2:page===0?-4:4 // timber, metal or masonry
    // The open harbour uses the blue sheet, the smaller drainage
    // channels retain the source's reed-covered surface.
    const layer=page===6&&outer(map)===districts&&x< -80?7:page
    batch.use(material,1,villageLayer+layer).put(batch.collision?body:g,0,0,0,1,1,1,color)
    // Finish the sheets on both faces in the normal close-detail batch.
    // Keep the original cut edges for movement, sight and projectiles.
    if(group.collision)continue
    const frame=villageFrame(part)
    if(frame?.length){
      const trim=(group.fine?.()??group).use(2,1,villageLayer+3)
      for(const beam of frame)trim.put(...beam)
    }
  }
}

// Only a complete, axis-aligned opaque rectangle can hide another tile.
// Match complementary triangles on their shared diagonal. A wall with a
// cut doorway contributes smaller panels on either side of the opening.
export function villagePanels(map,blockers){
  const area=outer(map)
  if(area===settlement){
    // Baked clipped walls include the door jambs even where three or
    // more source triangles meet. Leave clearance at all four edges.
    for(const [key,x,y,z] of area.instances){
      for(const [axis,d,l,r,h] of area.panels[key]){
        const min={x:(x+(axis?l:d))/1000,y:(y+240)/1000,z:(z+(axis?d:l))/1000}
        const max={x:(x+(axis?r:d))/1000,y:(y+h)/1000,z:(z+(axis?d:r))/1000}
        blockers.boxes.push({min,max})
      }
    }
  }
  const pairs=new Map()
  for(const {body,fine} of parts(area===settlement?null:area)){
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
