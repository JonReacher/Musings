import {rng} from '../world.js'

// At decode, key the relief on the hills and individual gravel ridges to
// the low morning light. Preserve the horizon, solar bearing and texture
// size. The same canvas feeds the GPU and the software mip generator.
export function landscapeImage(image,sky,desert,{alpha=false,horizon=false}={}){
  const canvas=document.createElement('canvas')
  const w=canvas.width=image.width,h=canvas.height=image.height
  const ctx=canvas.getContext('2d',{alpha,willReadFrequently:true})
  ctx.drawImage(image,0,0)
  const pixels=ctx.getImageData(0,0,w,h),data=pixels.data
  const values=new Uint8Array(w*h)
  for(let i=0;i<values.length;i++)values[i]=data[i*4+1]
  const radius=sky?2:3,vertical=radius*w
  for(let y=0,j=0;y<h;y++){
    const top=y<radius?0:vertical,bottom=y+radius>=h?0:vertical
    for(let x=0;x<w;x++,j++){
      const a=values[x<radius?j:j-radius],b=values[x+radius>=w?j:j+radius]
      const c=values[j-top],d=values[j+bottom],value=values[j]
      const crest=value-(a+b+c+d)*.25
      const relief=sky?.38*crest:.39*crest+.22*(b-a)+.24*(c-d)
      const light=relief+(value-(sky?162:desert?164:106))*(sky?.062:.077)
      const i=j*4
      data[i]+=light*1.09;data[i+1]+=light;data[i+2]+=light*.89
    }
  }
  ctx.putImageData(pixels,0,0)
  if(horizon){
    // Air over the distant foothills should be at least as hazy as the
    // last terrain row. Leave the sun and the high summits unobscured.
    const air=ctx.createLinearGradient(0,h*(desert?.72:.806),0,h)
    const dust=desert?'225,185,144':'160,168,184'
    air.addColorStop(0,'rgba('+dust+',0)')
    air.addColorStop(.6,'rgba('+dust+','+(desert?.39:.145)+')')
    air.addColorStop(1,'rgba('+dust+','+(desert?.63:.43)+')')
    ctx.fillStyle=air
    ctx.fillRect(0,0,w,h)
  }
  return canvas
}

// A low grazing key lifts broken stone and wood fibres. Recover small
// edges from the full-size scan before generating the mip chain. Sample
// within each repeating tile, including its four boundaries.
export function reliefColor(raw){
  const size=512,stride=size*4,page=stride*size
  const out=new Uint8ClampedArray(raw.length)
  for(let k=0;k<9;k++){
    const strength=[.52,.56,.53,.22,.39,.43,.46,.65,.54][k]
    const start=k*page
    for(let y=0;y<size;y++){
      const row=start+y*stride
      const north=y?-stride:page-stride,south=y===size-1?stride-page:stride
      for(let x=0,i=row;x<size;x++,i+=4){
        const west=i+(x?-4:stride-4),east=i+(x===size-1?4-stride:4)
        const a=raw[west+1],b=raw[east+1],c=raw[i+north+1],d=raw[i+south+1]
        const ridge=raw[i+1]-(a+b+c+d)*.25
        const light=strength*(ridge+.45*(b-a)+.63*(c-d))
        out[i]=raw[i]+light*1.056
        out[i+1]=raw[i+1]+light
        out[i+2]=raw[i+2]+light*.895
        out[i+3]=255
      }
    }
  }
  return new Uint8Array(out.buffer)
}

// No extra terrain samplers. An octave of broad patches and a second
// layer of gravel modulate the path, light and contact channels during
// the initial bake. Retain alpha (exposed rock) and the Siesta road
// centreline, which needs sub-texel precision for its narrow tyre tracks.
export function verge(samples,width,span,arid){
  const random=rng(14978)
  const grid=Float32Array.from({length:256*256},()=>random()*2-1)
  const rate=Math.min(.37,span/width*.255)
  function noise(x,y){
    const i=x|0,j=y|0,u=x-i,v=y-j
    const a=(j&255)*256,b=((j+1)&255)*256,c=i&255,d=(i+1)&255
    const p=grid[a+c]*(1-u)+grid[a+d]*u,q=grid[b+c]*(1-u)+grid[b+d]*u
    return p+(q-p)*v
  }
  for(let y=0,i=0;y<width;y++)for(let x=0;x<width;x++,i+=4){
    const patch=noise(x*rate,y*rate)+.48*noise(y*rate*4,x*rate*4)
    const grit=random()-.5
    const light=1+.117*patch+.062*grit
    samples[i+1]*=light
    samples[i+2]*=1.011+.156*patch+.047*grit
    if(!arid&&samples[i]){
      samples[i]=samples[i]*(1.03+.17*patch+.248*grit)
    }
  }
}
