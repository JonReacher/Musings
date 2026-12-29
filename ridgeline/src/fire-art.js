// One procedural, premultiplied atlas shared by the software renderer and
// WebGL. 48 looping flame frames, eight smoke shapes and a few small masks.
// Rows start at the top on both paths. Generate only in a burning scene.
import {rng} from './world.js'

export const FLAMES=48,SMOKE=48,HALO=56,SPARK=57,ROOFS=58
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>x*x*(3-2*x)
const seed=0xf1a3,noiseStream=rng(seed)
const lattice=Float32Array.from({length:64},()=>noiseStream()*2-1)

// Seamless 8-cell vertical period. Advect each octave by an integral
// number of periods so that the last frame flows into the first one.
function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
  const a=i&7,b=(i+1)&7,c=(j&7)*8,d=((j+1)&7)*8
  return (1-v)*((1-u)*lattice[a+c]+u*lattice[b+c])+v*((1-u)*lattice[a+d]+u*lattice[b+d])
}

let pixels,detailed
export function fireAtlas(high=false){
  if(pixels&&detailed===high)return pixels
  // Keep just one sheet resident. Rewind to the first roll after the
  // lattice so changing quality never rearranges the distant skyline.
  const random=rng(seed)
  for(let i=0;i<lattice.length;i++)random()
  detailed=high
  pixels=new Uint8ClampedArray(1024*1024*4)
  for(let id=0;id<62;id++){
    const origin=(id&7)*128+(id>>3)*128*1024
    const t=id*8/FLAMES
    let eave=0,length=0,start=0,pitch=0,stack=0
    for(let i=1;i<127;i++){
      if(id>=ROOFS&&i>=start+length){
        length=5+Math.floor(random()*13)
        eave=.19+random()*.28
        pitch=random()<.14?.04:.24+random()*.15
        stack=random()<.21?.43:.19+random()*.15
        start=i
      }
      for(let j=1;j<127;j++){
        const x=(i-63.5)/63.5,y=(63.5-j)/63.5,r=x*x+y*y
        let red=1,green=1,blue=1,opacity=0
        if(id<SMOKE){
          const h=y*.5+.5
          const swirl=noise(x*1.9+2,h*4-t)*.34+noise(x*4,h*8-2*t)*.145
          const u=x+swirl*(.19+h)+.077*noise(x*9,h*13-3*t)
          const hot=.67*noise(3.4*u+4,h*4.6-t)+.32*noise(7*u,h*7-2*t)
            +.18*noise(15*u,h*13-3*t)+.106*noise(31*x,h*25-6*t)
          const fuel=.85-.96*h-1.05*Math.abs(u)+(.23+.36*h)*hot
          opacity=clamp(6.5*fuel)*clamp(17*h)*clamp(15*(1-h))*clamp(7*(1-Math.abs(x)))
          green=.095+.86*smooth(clamp(1.87*fuel))+.045*clamp(fuel*6)
          blue=.02+.74*smooth(clamp(2.96*fuel-.81))
          if(high&&opacity>0){
            // Long bright filaments split off at the sides, leaving
            // intermittent pockets of cooler gas between the tongues.
            const filament=noise(u*13+hot*1.4,h*5-t*3)*.59+noise(35*u+hot,h*12-t*6)*.41
            const edge=1-clamp(fuel*3.32)
            opacity*=1-edge*smooth(clamp(.53-filament*1.61))*.87
            green=clamp(green+filament*.274+edge*.045)
            blue=clamp(blue+filament*.182+.091*clamp(1-h*4))
          }
        }else if(id<HALO){
          if(r>1)continue
          const u=x*2.2+id*.83,v=y*2.2+id*.34
          const warp=noise(u,v)*.62+noise(u*3,v*3)*.28
          const soot=.38*noise(u+warp,v-warp)+.19*noise(u*2.7,v*2.7)+.105*noise(u*6,v*6)+.042*noise(u*13,v*13)
          opacity=clamp(1.09-1.3*r+soot)*clamp(3.1*(1-r))
          red=green=blue=.84+.28*soot
          if(high){
            const billow=noise(11*u+warp*5,10*v+soot*4)
            opacity*=clamp(.82+.371*billow+.497*soot)
            red=clamp(red+.076*y+.061*billow)
            green=clamp(green+.044*y)
            blue=clamp(blue-.075+.032*billow)
          }
        }else if(id===HALO||id===SPARK){
          if(r>1)continue
          opacity=(1-r)**2/(1+(id===HALO?7:12)*r)
        }else{
          // Backlit eaves, chimneys and occasional slits of window light.
          const u=(i-start)/length
          const roof=eave+pitch*length/16*(1-Math.abs(2*u-1))
          const chimney=u>.65&&u<.79&&y<eave+stack
          if(y>roof&&!chimney)continue
          opacity=clamp((1-Math.abs(x))*5)*clamp((1+y)*2.8)
          red=.091+.024*eave;green=.083;blue=.098
          if((i-start)%4===2&&j%11<4&&y<eave-.08&&y>-.2){
            const light=noise(i+id,Math.floor(j/11)+id*.13)
            if(light>.08){red=.54+.36*light;green=.21+.27*light;blue=.14}
          }
        }
        const p=(origin+i+j*1024)*4
        pixels[p]=255*red*opacity
        pixels[p+1]=255*green*opacity
        pixels[p+2]=255*blue*opacity
        pixels[p+3]=255*opacity
      }
    }
  }
  return pixels
}

// For each row of a sprite, record the span that can contribute to a
// bilinear sample. Include all four taps, even at the edge of a flame.
// The software renderer caches the table once alongside the atlas.
const spans=new WeakMap()
export function fireRanges(atlas=fireAtlas()){
  if(spans.has(atlas))return spans.get(atlas)
  const src=new Uint32Array(atlas.buffer)
  const ranges=new Uint8Array(64*128*2)
  for(let id=0;id<62;id++)for(let j=0;j<127;j++){
    const row=(id&7)*128+((id>>3)*128+j)*1024
    let lo=127,hi=0
    for(let i=0;i<127;i++){
      const p=row+i
      if(src[p]|src[p+1]|src[p+1024]|src[p+1025]){
        lo=Math.min(lo,i)
        hi=i+1
      }
    }
    const k=(id*128+j)*2
    ranges[k]=lo
    ranges[k+1]=hi
  }
  spans.set(atlas,ranges)
  return ranges
}
