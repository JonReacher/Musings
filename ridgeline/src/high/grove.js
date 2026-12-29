import {BufferGeometry,Float32BufferAttribute} from 'three'
import {art,PAINT,region} from './paint.js'
import {FLAT} from '../scenery.js'
import {tint} from '../mesh.js'

// The leaf rows share a profile. The game's original seeded heading and
// length turn each blade into place. The midrib, veins and dry edges come
// from the same small patch of the sheet as the individual palm leaflets.
const blades=[]
function blade(row,tear,far){
  const p=[],uv=[],values=[],tri=[]
  const [x,y,w]=region(art.pinna)
  const height=.11+(row-.65)*.731
  function point(t,z,brightness){
    const k=p.length/3
    p.push(t,height*t+.457*Math.sin(t*Math.PI)-.465*Math.abs(z),z)
    uv.push((x+w*.5+z*(w-9)*1.21)/1024,(y+w-4-t*(w-8))/1024)
    values.push(brightness)
    return k
  }
  // Split opposite margins at different distances along the central vein.
  // A distant leaf has two facets per half and keeps the same outer tip.
  const stops=far?[0,.573,1]:[0,.187,.36,.54,.703,.857,1]
  for(const side of [-1,1])for(const face of [-1,1]){
    const light=face===1?1.12:.947
    const add=(i,j,k)=>side===face?tri.push(i,j,k):tri.push(i,k,j)
    let spine=point(0,0,.77*light),edge=spine
    for(let j=1;j<stops.length;j++){
      const t=stops[j],next=point(t,0,(t===1?1.02:1.22)*light)
      const split=!far&&j>=2&&t<1&&(j+side+tear)%3===0
      const wave=.393+.018*Math.sin(j*2.341+side*1.27+tear)
      const width=side*wave*Math.sin(Math.PI*t)**.64
      const shade=light*(.74+t*.343)
      const tip=t===1?next:point(t-(split?.048:0),width,shade)
      if(spine!==edge)add(spine,edge,next)
      if(tip!==next)add(next,edge,tip)
      spine=next
      edge=split?point(t+.019,width*.91,shade*.88):tip
    }
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(p,3))
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('shade',new Float32BufferAttribute(values,1))
  g.setIndex(tri)
  g.computeVertexNormals()
  return g
}

export function plantain(b,far,x,y,z,angle,length,j,hue){
  const row=j%3,tear=(j/3|0)%3,index=3*row+tear
  // Compensate for the coloured leaf texture. Preserve the mission's
  // regional palette in the shadows and golden tips of the upper row.
  const r=Math.min(255,(hue>>16)+43),g=Math.min(255,(hue>>8&255)+35)
  const color=r<<16|g<<8|Math.min(255,(hue&255)+64)
  const put=(batch,g)=>{
    batch.use(PAINT).put(g,x,y,z,length,1,1,color,0,-angle)
    batch.use(FLAT)
  }
  put(b,blades[index]??=blade(row,tear,false))
  if(far)put(far,blades[row+9]??=blade(row,0,true))
}

// Two crossed silhouettes carry a tuft to the far bank. Follow the
// actual base, lean and height of every stem on sloping ground.
export function rush(f,x,y,z,h,dx,dz,color,head){
  const u=x+dx,v=z+dz
  f.use(FLAT)
  for(const [a,b] of [[.067,0],[0,.067]]){
    f.tri(x-a,y-.059,z-b,x+a,y-.059,z+b,u,y+h,v,color)
    f.tri(x+a,y-.059,z+b,x-a,y-.059,z-b,u,y+h,v,tint(color,.824))
  }
  if(head){
    const a=dz*.23,d=dx*.23
    f.tri(u-a,y+h-.154,v+d,u+a,y+h-.154,v-d,u,y+h+.183,v,0x734828)
    f.tri(u+a,y+h-.154,v-d,u-a,y+h-.154,v+d,u,y+h+.183,v,0x603a25)
  }
}
