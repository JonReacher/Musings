// Standalone build exports use the game's UVs and one half of its paint
// atlas. Encode a lossless RGB image without a browser or native codecs.
import {crc32,deflateSync} from 'node:zlib'
import {coatingMap} from '../src/weapons/coating.js'

function chunk(name,bytes){
  const out=Buffer.alloc(12+bytes.length)
  out.writeUInt32BE(bytes.length)
  out.write(name,4,'ascii')
  out.set(bytes,8)
  out.writeUInt32BE(crc32(out.subarray(4,-4)),out.length-4)
  return out
}

export function paintImage(finish,high=false){
  if(finish!=='woodland'&&finish!=='desert')throw Error('Unknown camouflage finish.')
  const map=coatingMap(high),w=512,h=256
  const rows=Buffer.alloc(h*(w*3+1)),header=Buffer.alloc(13)
  header.writeUInt32BE(w)
  header.writeUInt32BE(h,4)
  header.set([8,2],8)
  let j=finish==='desert'?4*w*h:0,k=0
  for(let y=0;y<h;y++){
    // Sub filter makes small material variations cheaper to store.
    rows[k++]=1
    for(let x=0;x<w;x++,j+=4){
      for(let c=0;c<3;c++)rows[k++]=map[j+c]-(x?map[j+c-4]:0)
    }
  }
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),
    chunk('IDAT',deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))])
}

export function paintPlugin(writer){
  const {json}=writer
  return {async writeMaterialAsync(material,def){
    const finish=material.userData.coating
    if(!finish)return
    if(!json.images){
      const image=paintImage(finish,material.userData.highAssets)
      const bufferView=await writer.processBufferViewImage(new Blob([image],{type:'image/png'}))
      json.images=[{name:finish,mimeType:'image/png',bufferView}]
      json.samplers=[{wrapS:33071,wrapT:33071}]
      json.textures=[{sampler:0,source:0}]
    }
    def.pbrMetallicRoughness.baseColorTexture={index:0}
  }}
}
