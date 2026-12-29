import * as T from 'three'
import {Batch} from './mesh.js'
import {BARK,ROCK,PLANK,TILE,SLATE,FLAT,LAMP,LIT_GLASS,GLASS,STEEL,CARGO,FLAP,TAILGATE,LASHING,CARDON} from './scenery.js'
import {clamp} from './world.js'
import {PAINT,ILLUMINATED} from './high/paint.js'
import {reliefColor} from './high/materials.js'
import photo from '../assets/surfaces.webp'
import normal from '../assets/relief.webp'

// Texture arrays keep adjacent tiles out of each other's mip chains. Samples
// and vertex colors enter the common lighting shader in display space.
function texture(isNormal){
  const pixel=new Uint8Array(9*4)
  for(let i=0;i<9;i++)pixel.set(isNormal?[128,128,241,255]:[119,115,107,255],4*i)
  const tex=new T.DataArrayTexture(pixel,1,1,9)
  tex.name=isNormal?'Ridge · relief':'Ridge · surfaces'
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
  tex.generateMipmaps=true;tex.anisotropy=isNormal?1:2;tex.needsUpdate=true
  return tex
}
function sheet(url,size,isNormal){
  const tex=texture(isNormal)
  const img=new Image()
  img.onload=()=>{
    const sheet=document.createElement('canvas')
    // Stack the nine flipped tiles in layer order so one canvas read
    // supplies the texture array directly, without nine readbacks and
    // another full-size copy during first deployment.
    sheet.width=size;sheet.height=size*9
    const ctx=sheet.getContext('2d',{alpha:false,willReadFrequently:true})
    ctx.scale(1,-1)
    for(let j=0;j<9;j++){
      ctx.drawImage(img,j%3*size,Math.floor(j/3)*size,size,size,0,-(j+1)*size,size,size)
    }
    const data=new Uint8Array(ctx.getImageData(0,0,size,sheet.height).data.buffer)
    tex.dispose()
    tex.image={width:size,height:size,depth:9,data}
    tex.userData.ready=true;tex.needsUpdate=true
    if(!isNormal&&enhanced)develop()
  }
  img.onerror=()=>{
    tex.userData.failed=true
    if(!isNormal&&enhanced)enhanced.surface.userData.failed=true
  }
  img.src=url
  return tex
}
let library,enhanced
function develop(){
  const tex=enhanced.surface
  tex.dispose()
  tex.image={...library.surface.image,data:reliefColor(library.surface.image.data)}
  tex.userData.ready=true;tex.needsUpdate=true
}
export function materials(high=false){
  library??={surface:sheet(photo,512,false),relief:sheet(normal,256,true)}
  if(!high)return library
  if(!enhanced){
    enhanced={surface:texture(false),relief:library.relief}
    if(library.surface.userData.ready)develop()
    if(library.surface.userData.failed)enhanced.surface.userData.failed=true
  }
  return enhanced
}
// World-space textile directions are in metres. An explicit layer within a
// surface group overrides the usual defaults for timber or painted trim.
const metres=[2,2.15,1.84,3.5,2.14,2.8,3.7,2.5,2.7]
export class Village extends Batch{
  constructor(high=false){super();this.grain=[];this.layer=FLAT;this.high=high}
  use(surface,scale=1,layer=surface){this.layer=layer;this.repeat=scale;return this}
  put(g,...args){
    const first=this.positions.length/3
    super.put(g,...args)
    this.project(first,g,args)
  }
  tri(...args){
    const first=this.positions.length/3
    super.tri(...args)
    this.project(first)
  }
  project(first,geometry,args){
    const a=this.positions,n=this.normals,c=this.colors
    // Extinguish panes and fixtures already built into a model without
    // changing its shape, material for impacts, or seeded variants.
    const dark=this.blackout&&(this.layer===LAMP||this.layer===LIT_GLASS)
    const k=dark?GLASS:this.layer,e=this.location.elements,r=1/((this.repeat||1)*(metres[k]||1))
    const baseX=e[12],baseZ=e[14],baseY=e[13]
    const offset=(.38*baseX+.67*baseZ)%1
    const uv=geometry?.attributes.uv,shade=geometry?.attributes.shade,patina=geometry?.attributes.patina
    // Projecting each smoothed corner onto its own dominant axis can
    // stretch a whole rock face into a stripe. Both boulders and cliffs
    // carry their own UVs. Wrap a whole number of repeats.
    const rock=k===ROCK&&(geometry?.type==='IcosahedronGeometry'||!!shade)
    const wraps=rock?Math.max(1,Math.round(Math.PI*(args[3]+args[5])*e[5]*r)):0
    for(let j=first*3;j<a.length;j+=3){
      const x=a[j]-baseX,y=a[j+1]-baseY,z=a[j+2]-baseZ
      if(shade){
        const t=j/3-first,f=shade.getX(t)
        c[j]*=f;c[j+1]*=f;c[j+2]*=f
        if(patina){
          c[j]*=patina.getX(t);c[j+1]*=patina.getY(t);c[j+2]*=patina.getZ(t)
        }
        if(k===CARDON){
          this.grain.push(uv.getX(t),uv.getY(t)*13,k)
          continue
        }
      }
      const nx=n[j],ny=n[j+1],nz=n[j+2],top=Math.abs(ny)>.755,front=Math.abs(nz)>Math.abs(nx)
      let u=(front?x:z),v=y
      if(top){u=x;v=z}
      if(k===CARGO||k===FLAP||k===TAILGATE){
        // Recover model height along the tilted truck's local up axis.
        // The flap extends behind the gate. Start its hem at the exposed
        // edge and keep the narrow box returns free of duplicated lamps.
        const t=j/3-first,rear=geometry.attributes.normal.getZ(t)>.5
        const face=k===CARGO||rear?k:STEEL
        const height=(x*e[4]+y*e[5]+z*e[6])/(e[4]**2+e[5]**2+e[6]**2)
        const h=k===TAILGATE?uv.getY(t):(height-1.375)/(k===FLAP?1.095:1.125)
        this.grain.push(uv.getX(t),h,face)
        continue
      }
      if(k===GLASS||k===LASHING||k===PAINT||k===ILLUMINATED){
        const t=j/3-first
        if(dark){c[j]=.16;c[j+1]=.22;c[j+2]=.24}
        this.grain.push(uv.getX(t),uv.getY(t),k)
        continue
      }
      if(k===LAMP||k===LIT_GLASS){
        // Project onto the broad face so the narrow edges of a pane
        // remain in shade. The lantern has a continuous curved housing.
        const t=j/3-first,p=geometry.attributes.position
        if(geometry.type==='CylinderGeometry')this.grain.push(.25,.16+.19*uv.getY(t),k)
        else this.grain.push(.5+(args[3]>args[5]?p.getX(t):p.getZ(t)),.5+p.getY(t),k)
        continue
      }
      if(rock){
        const t=j/3-first
        u=uv.getX(t)*wraps/r
        v=uv.getY(t)*Math.PI*args[4]*e[5]
      }else if((k===TILE||k===SLATE)&&top&&args?.[0]){
        // Only the two pitched faces need the slope correction. It
        // collapses the flat ridge and diverges on vertical end caps.
        u=x*e[8]+z*e[10]
        v=-Math.sign(args[0])*(x*e[0]+z*e[2])/Math.abs(ny)
      }else if(k===BARK&&uv){
        const t=j/3-first
        u=uv.getX(t)*Math.max(1,6.28*args[3])
        v=uv.getY(t)*Math.abs(args[4])
      }else if(k===PLANK&&args&&args[4]>Math.max(args[3],args[5])*1.35){const tmp=u;u=v;v=tmp}
      this.grain.push(u*r+offset,v*r,k)
      if(k>=0&&k!==TILE&&k!==SLATE){
        const ao=.64+.36*clamp(y/(k===BARK?1.4:.64),0,1)
        c[j]*=ao;c[j+1]*=ao;c[j+2]*=ao
        if(rock){
          // Damp mineral stain at the ground line, warming toward the
          // exposed crown. Baked in local metres, independent of camera LOD.
          const damp=clamp(1-y+.16*Math.sin(x*3+z*1.7),0,1)
          c[j]*=1.06-.20*damp
          c[j+1]*=1.025-.07*damp
          c[j+2]*=.985-.14*damp
        }
      }
    }
  }
  geometry(){
    const g=super.geometry()
    g.setAttribute('grain',new T.Float32BufferAttribute(this.grain,3))
    return g
  }
}
