import * as T from 'three'
export {Village} from './static-surfaces.js'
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
