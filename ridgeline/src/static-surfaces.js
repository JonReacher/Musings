import {villageLayer} from './canal-village.js'
// Geometry for static scenery only. Keep the world transform and material
// calculations in double precision until the final vertex is written.
import {BufferGeometry,BufferAttribute,Vector3} from 'three'
import {Batch} from './mesh.js'
import {PAINT,ILLUMINATED} from './high/paint.js'
import {BARK,ROCK,PLANK,TILE,SLATE,FLAT,LAMP,LIT_GLASS,GLASS,STEEL,CARGO,FLAP,TAILGATE,LASHING,CARDON} from './scenery.js'
import {clamp} from './world.js'

// Several thousand tiles can be open at once. Small first pages suit a
// single fir or roadside marker. A busy tile grows without copying earlier
// vertices. Reserve space for an entire primitive before transforming it.
class Page{
  constructor(previous,n,indices){
    this.capacity=Math.max(n,previous?Math.min(1024,previous.capacity*2):64)
    const stride=this.capacity*3
    const buffer=new ArrayBuffer(4*(4*stride+Math.max(indices,this.capacity*2)))
    this.positions=new Float32Array(buffer,0,stride)
    this.normals=new Float32Array(buffer,4*stride,stride)
    this.colors=new Float32Array(buffer,8*stride,stride)
    this.grain=new Float32Array(buffer,12*stride,stride)
    this.indices=new Uint32Array(buffer,16*stride)
    this.size=this.count=0
  }
}

// World-space textile directions are in metres. An explicit layer within a
// surface group overrides the usual defaults for timber or painted trim.
const metres=[2,2.15,1.84,3.5,2.14,2.8,3.7,2.5,2.7]
const vertex=new Vector3(),normal=new Vector3(),side=new Vector3()
const triangle=[new Vector3(),new Vector3(),new Vector3()]
export class Village extends Batch{
  constructor(high=false){
    super()
    this.high=high
    this.pages=[]
    this.vertexCount=this.indexCount=0
    this.layer=FLAT
  }
  use(surface,scale=1,layer=surface){this.layer=layer;this.repeat=scale;return this}
  put(g,x,y,z,sx,sy,sz,col,rx=0,ry=0,rz=0,quat=null){
    const matrix=this.compose(x,y,z,sx,sy,sz,rx,ry,rz,quat)
    this.normal.getNormalMatrix(matrix)
    this.project(g,x,sx,sy,sz,col)
  }
  tri(ax,ay,az,bx,by,bz,cx,cy,cz,col){
    const a=triangle[0].set(ax,ay,az).applyMatrix4(this.location)
    const b=triangle[1].set(bx,by,bz).applyMatrix4(this.location)
    const c=triangle[2].set(cx,cy,cz).applyMatrix4(this.location)
    normal.subVectors(b,a).cross(side.subVectors(c,a)).normalize()
    this.project(null,0,0,0,0,col)
  }
  project(geometry,origin,sx,sy,sz,col){
    const attrs=geometry?.attributes,src=attrs?.position,idx=geometry?.index
    const n=src?.count??3,count=idx?.count??n,first=this.vertexCount
    let page=this.pages[this.pages.length-1]
    if(!page||page.size+n>page.capacity||page.count+count>page.indices.length){
      page=new Page(page,n,count)
      this.pages.push(page)
    }
    const a=page.positions,b=page.normals,c=page.colors,grain=page.grain
    const red=(col>>16&255)/255,green=(col>>8&255)/255,blue=(col&255)/255
    // Extinguish panes and fixtures already built into a model without
    // changing its shape, material for impacts, or seeded variants.
    const dark=this.blackout&&(this.layer===LAMP||this.layer===LIT_GLASS)
    const k=dark?GLASS:this.layer,e=this.location.elements,r=1/((this.repeat||1)*(metres[k]||1))
    const baseX=e[12],baseZ=e[14],baseY=e[13]
    const offset=(.38*baseX+.67*baseZ)%1
    const uv=attrs?.uv,shade=attrs?.shade,patina=attrs?.patina
    // Projecting each smoothed corner onto its own dominant axis can
    // stretch a whole rock face into a stripe. Both boulders and cliffs
    // carry their own UVs. Wrap a whole number of repeats.
    const rock=k===ROCK&&(geometry?.type==='IcosahedronGeometry'||!!shade)
    const wraps=rock?Math.max(1,Math.round(Math.PI*(sx+sz)*e[5]*r)):0
    for(let t=0,j=page.size*3;t<n;t++,j+=3){
      const p=src?vertex.fromBufferAttribute(src,t).applyMatrix4(this.matrix):triangle[t]
      if(src)normal.fromBufferAttribute(attrs.normal,t).applyNormalMatrix(this.normal)
      const x=p.x-baseX,y=p.y-baseY,z=p.z-baseZ
      const nx=normal.x,ny=normal.y,nz=normal.z,top=Math.abs(ny)>.755,front=Math.abs(nz)>Math.abs(nx)
      a[j]=p.x;a[j+1]=p.y;a[j+2]=p.z
      b[j]=nx;b[j+1]=ny;b[j+2]=nz
      let u=top?x:(front?x:z),v=top?z:y,layer=k
      let cr=red,cg=green,cb=blue
      if(shade){
        const f=shade.getX(t)
        cr*=f;cg*=f;cb*=f
        if(patina){
          cr*=patina.getX(t);cg*=patina.getY(t);cb*=patina.getZ(t)
        }
      }
      if(k===CARDON&&shade){
        u=uv.getX(t);v=uv.getY(t)*13
      }else if(k===CARGO||k===FLAP||k===TAILGATE){
        // Recover model height along the tilted truck's local up axis.
        // The flap extends behind the gate. Start its hem at the exposed
        // edge and keep the narrow box returns free of duplicated lamps.
        const rear=attrs.normal.getZ(t)>.5
        layer=k===CARGO||rear?k:STEEL
        const height=(x*e[4]+y*e[5]+z*e[6])/(e[4]**2+e[5]**2+e[6]**2)
        u=uv.getX(t)
        v=k===TAILGATE?uv.getY(t):(height-1.375)/(k===FLAP?1.095:1.125)
      }else if(k===GLASS||k===LASHING||k===PAINT||k===ILLUMINATED||k>=villageLayer){
        if(dark){cr=.16;cg=.22;cb=.24}
        u=uv.getX(t);v=uv.getY(t)
      }else if(k===LAMP||k===LIT_GLASS){
        // Project onto the broad face so the narrow edges of a pane
        // remain in shade. The lantern has a continuous curved housing.
        if(geometry.type==='CylinderGeometry'){u=.25;v=.16+.19*uv.getY(t)}
        else{u=.5+(sx>sz?src.getX(t):src.getZ(t));v=.5+src.getY(t)}
      }else{
        if(rock){
          u=uv.getX(t)*wraps/r
          v=uv.getY(t)*Math.PI*sy*e[5]
        }else if((k===TILE||k===SLATE)&&top&&origin){
          // Only the two pitched faces need the slope correction. It
          // collapses the flat ridge and diverges on vertical end caps.
          u=x*e[8]+z*e[10]
          v=-Math.sign(origin)*(x*e[0]+z*e[2])/Math.abs(ny)
        }else if(k===BARK&&uv){
          u=uv.getX(t)*Math.max(1,6.28*sx)
          v=uv.getY(t)*Math.abs(sy)
        }else if(k===PLANK&&sy>Math.max(sx,sz)*1.35){const tmp=u;u=v;v=tmp}
        u=u*r+offset;v*=r
        if(k>=0&&k!==TILE&&k!==SLATE){
          const ao=.64+.36*clamp(y/(k===BARK?1.4:.64),0,1)
          cr*=ao;cg*=ao;cb*=ao
          if(rock){
            // Damp mineral stain at the ground line, warming toward the
            // exposed crown. Baked in local metres, independent of camera LOD.
            const damp=clamp(1-y+.16*Math.sin(x*3+z*1.7),0,1)
            cr*=1.06-.20*damp
            cg*=1.025-.07*damp
            cb*=.985-.14*damp
          }
        }
      }
      grain[j]=u;grain[j+1]=v;grain[j+2]=layer
      c[j]=cr;c[j+1]=cg;c[j+2]=cb
    }
    const indices=page.indices
    for(let i=0;i<count;i++)indices[page.count+i]=first+(idx?idx.array[i]:i)
    page.size+=n;page.count+=count
    this.vertexCount+=n;this.indexCount+=count
  }
  geometry(){
    const g=new BufferGeometry(),n=this.vertexCount*3
    const positions=new Float32Array(n),normals=new Float32Array(n),colors=new Float32Array(n),grain=new Float32Array(n)
    // Match Three's primitive-restart threshold, including indexed shapes
    // whose final vertex is unused. Each renderer sees only the live data.
    const wide=this.vertexCount>65535&&this.pages.some(p=>p.indices.some(i=>i>=65535))
    const index=wide?new Uint32Array(this.indexCount):new Uint16Array(this.indexCount)
    let j=0,i=0
    for(const page of this.pages){
      const end=page.size*3
      positions.set(page.positions.subarray(0,end),j)
      normals.set(page.normals.subarray(0,end),j)
      colors.set(page.colors.subarray(0,end),j)
      grain.set(page.grain.subarray(0,end),j)
      index.set(page.indices.subarray(0,page.count),i)
      j+=end;i+=page.count
    }
    g.setAttribute('position',new BufferAttribute(positions,3))
    g.setAttribute('normal',new BufferAttribute(normals,3))
    g.setAttribute('color',new BufferAttribute(colors,3))
    g.setAttribute('grain',new BufferAttribute(grain,3))
    g.setIndex(new BufferAttribute(index,1))
    return g
  }
}
