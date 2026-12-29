import * as T from 'three'
import {coatingMap} from './weapons/coating.js'
import {fieldTexture} from './high/gear.js'

// Unpack the single embedded JPEG into isolated mip chains. Only woodland
// needs team variants. Face, insignia and woven canvas are shared. Both
// renderers sample this same top-left-origin array without network access.
const pages=new Map()
export function fieldAtlas(jpeg,high=false){
  if(pages.has(high))return pages.get(high)
  const initial=new Uint8Array([
    92,105,73,255, 80,94,88,255, 129,104,78,255,
    169,122,92,255, 79,82,59,255, 232,232,232,255, 118,111,85,255
  ])
  const tex=new T.DataArrayTexture(initial,1,1,7)
  pages.set(high,tex)
  tex.name='Ghost Commander · field atlas'
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.magFilter=T.LinearFilter
  tex.generateMipmaps=true
  tex.anisotropy=4
  tex.needsUpdate=true
  const url=URL.createObjectURL(new Blob([jpeg],{type:'image/jpeg'}))
  const image=new Image()
  image.onload=()=>{
    URL.revokeObjectURL(url)
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=512
    const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
    const length=512*512*4,data=new Uint8ClampedArray(length*7)
    for(let i=0;i<4;i++){
      ctx.drawImage(image,i%2*512,(i>>1)*512,512,512,0,0,512,512)
      data.set(ctx.getImageData(0,0,512,512).data,(i?i+2:0)*length)
    }
    for(let i=0;i<length;i+=4){
      const r=data[i],g=data[i+1],b=data[i+2],l=.3*r+.58*g+.12*b
      // Cool spruce and slate for Bravo. Rust and ochre for the patrol.
      const j=i+length,k=j+length
      data[j]=r*.42+l*.37
      data[j+1]=g*.64+l*.31
      data[j+2]=b*.61+l*.47
      data[j+3]=255
      data[k]=r*.52+l*.69+9
      data[k+1]=g*.32+l*.6+5
      data[k+2]=b*.45+l*.34
      data[k+3]=255
    }
    if(high)fieldTexture(data)
    data.set(coatingMap(high),6*length)
    tex.dispose()
    tex.image={width:512,height:512,depth:7,data:new Uint8Array(data.buffer)}
    tex.userData.ready=true
    tex.needsUpdate=true
  }
  image.onerror=()=>{URL.revokeObjectURL(url);tex.userData.failed=true}
  image.src=url
  return tex
}
