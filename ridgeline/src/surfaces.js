import * as T from 'three'
import {Batch} from './mesh.js'
import {height,clamp} from './world.js'
import photo from '../assets/surfaces.webp'
import normal from '../assets/relief.webp'

// Texture arrays keep adjacent tiles out of each other's mip chains. Samples
// and vertex colors enter the common lighting shader in display space.
function sheet(url,size,isNormal){
  const pixel=new Uint8Array(9*4)
  for(let i=0;i<9;i++)pixel.set(isNormal?[128,128,241,255]:[119,115,107,255],4*i)
  const tex=new T.DataArrayTexture(pixel,1,1,9)
  tex.name=isNormal?'Ridge · relief':'Ridge · surfaces'
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
  tex.generateMipmaps=true;tex.anisotropy=isNormal?1:2;tex.needsUpdate=true
  const img=new Image()
  img.onload=()=>{
    const sheet=document.createElement('canvas')
    sheet.width=sheet.height=size
    const ctx=sheet.getContext('2d',{alpha:false,willReadFrequently:true})
    ctx.translate(0,size);ctx.scale(1,-1)
    const data=new Uint8Array(9*size*size*4)
    for(let j=0;j<9;j++){
      ctx.drawImage(img,j%3*size,Math.floor(j/3)*size,size,size,0,0,size,size)
      data.set(ctx.getImageData(0,0,size,size).data,j*size*size*4)
    }
    tex.dispose()
    tex.image={width:size,height:size,depth:9,data}
    tex.userData.ready=true;tex.needsUpdate=true
  }
  img.onerror=()=>{tex.userData.failed=true}
  img.src=url
  return tex
}
let library
export const materials=()=>library??={surface:sheet(photo,512,false),relief:sheet(normal,256,true)}
// World-space textile directions are in metres. An explicit layer within a
// surface group overrides the usual defaults for timber or painted trim.
export const BARK=0,ROCK=1,PLANK=2,PLASTER=3,STONE=4,TILE=5,SLATE=6
export const FLAT=-1,GLASS=-2,LAMP=-3,STEEL=-4,BEAM=-5
const metres=[2,2.15,1.84,3.5,2.14,2.8,3.7,2.5,2.7]
export class Village extends Batch{
  constructor(){super();this.grain=[];this.layer=FLAT}
  use(layer,scale=1){this.layer=layer;this.repeat=scale;return this}
  put(g,...args){
    const first=this.positions.length/3
    super.put(g,...args)
    this.project(first,g.attributes.uv,args)
  }
  tri(...args){
    const first=this.positions.length/3
    super.tri(...args)
    this.project(first)
  }
  project(first,uv,args){
    const a=this.positions,n=this.normals,c=this.colors
    const k=this.layer,e=this.location.elements,r=1/((this.repeat||1)*(metres[k]||1))
    const baseX=e[12],baseZ=e[14],baseY=e[13]
    const offset=(.38*baseX+.67*baseZ)%1
    for(let j=first*3;j<a.length;j+=3){
      const x=a[j]-baseX,y=a[j+1]-baseY,z=a[j+2]-baseZ
      const nx=n[j],ny=n[j+1],nz=n[j+2],top=Math.abs(ny)>.755,front=Math.abs(nz)>Math.abs(nx)
      let u=(front?x:z),v=y
      if(top){u=x;v=z}
      if(k===TILE||k===SLATE){
        // Orient each pitch independently even on rotated buildings.
        u=x*e[8]+z*e[10]
        v=-Math.abs(x*e[0]+z*e[2])/(Math.abs(ny)+.00001)
      }else if(k===BARK&&uv){
        const t=j/3-first
        u=uv.getX(t)*Math.max(1,6.28*args[3])
        v=uv.getY(t)*Math.abs(args[4])
      }else if(k===PLANK&&args&&args[4]>Math.max(args[3],args[5])*1.35){const tmp=u;u=v;v=tmp}
      this.grain.push(u*r+offset,v*r,k)
      if(k>=0&&k!==TILE&&k!==SLATE){
        const ao=.64+.36*clamp(y/(k===BARK?1.4:.64),0,1)
        c[j]*=ao;c[j+1]*=ao;c[j+2]*=ao
      }
    }
  }
  geometry(){
    const g=super.geometry()
    g.setAttribute('grain',new T.Float32BufferAttribute(this.grain,3))
    return g
  }
}

// Reuse this small collection of creased boulder shapes throughout the valley.
const forms=[]
function outcrop(seed){
  if(forms[seed])return forms[seed]
  const g=new T.IcosahedronGeometry(1,1)
  const v=g.attributes.position
  for(let i=0;i<v.count;i++){
    const x=v.getX(i),y=v.getY(i),z=v.getZ(i)
    const d=1+.105*Math.sin(x*8+z*5+seed*2)+.054*Math.sin(y*13+z*4+seed)
    v.setXYZ(i,x*d+.14*y,Math.min(.79+.11*x-.07*z,y*d),z*d)
  }
  g.computeVertexNormals()
  const normals=g.attributes.normal
  const smooth=new T.Vector3(),face=new T.Vector3()
  for(let j=0;j<v.count;j++){
    face.fromBufferAttribute(normals,j)
    smooth.fromBufferAttribute(v,j).normalize().lerp(face,.63).normalize()
    normals.setXYZ(j,smooth.x,smooth.y,smooth.z)
  }
  forms[seed]=g
  return g
}
export function boulder(b,r,tint){
  const col=[0x9c9689,0x7e8074,0x7d817e,0xa49c8f][Math.floor(r()*4)]
  b.use(ROCK)
  const seed=Math.floor((Math.abs(b.location.elements[12])+71)%6)
  b.put(outcrop(seed),0,.49,0,1.88,1.94,1.51,col,.06+r()*.27,r()*2,.13+r()*.26)
  b.put(outcrop((seed+1)%6),.91,.31,.63,1.03,1.23,.96,tint(col,.88),.15,.31,.63)
  b.put(outcrop((seed+3)%6),-.78,.17,-.71,.99,1.42,.92,tint(col,.95),.4,.8,.1)
  for(let i=0;i<6;i++){
    const a=r()*Math.PI*2
    b.oval(Math.sin(a)*1.7,.04,Math.cos(a)*1.64,.15+r()*.35,.14+r()*.4,.22+r()*.39,tint(col,.7+r()*.5))
  }
  b.use(FLAT)
}
