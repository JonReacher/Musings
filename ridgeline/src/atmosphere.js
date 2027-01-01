import {daylightSky,gradePixel} from './color-grade.js'
import {mistWidth,mistHeight,mistScale} from './mist.js'

// An optional layer over the game's existing haze. For forward distance d,
// transmission is 1 / (1 + density * d²)², leaving 5% of the contrast at
// the nominal visibility distance.
// Thermal optics and simulation queries use the original scene.
export const skyRadius=290
// The panorama is further away than the illuminated layer of fog. Stop
// accumulating at its far edge to retain cloud detail above the valley.
export const mistHorizon=155
export function cameraAir(options,night,theater,animated=true){
  const {visibility=0,exposure=100}=options??{}
  // Density always uses the real sight distance. Only the optional moving
  // mist grid and its lamp halos need a sampling range of their own.
  const mistRange=animated?visibility:0
  // A burning skyline backlights the airborne soot over the town.
  // Use the existing depth filter. Keep authored fog independent so
  // local firelight and the light sources behind that smoke survive.
  const smoke=night&&theater?.region==='europe'&&theater.skyline&&(theater.fire==='night'||theater.fire==='always')
  // Pale overcast reflected by the existing Alpine panorama. A custom
  // visibility distance or the desert sky takes precedence over the preset.
  if(!night&&!visibility&&theater?.region==='europe'&&options?.sky==='alpine'){
    return {density:.000018,gain:exposure/100,color:[148,168,177]}
  }
  if(!visibility&&exposure===100&&!smoke)return null
  const density=visibility?(Math.sqrt(20)-1)/visibility**2:0
  if(smoke){
    const soot=.000043,glow=soot/(soot+density)
    return {visibility:mistRange,density:density||soot,fog:density,gain:exposure/100,
      color:[19+67*glow,31+17*glow,49-3*glow]}
  }
  return {visibility:mistRange,density,gain:exposure/100,color:night?[19,31,49]:[173,187,197]}
}

// Glare is drawn over the filtered image. Use each light's own distance,
// including the part of its halo that falls over a more distant surface.
export const lampGain=(air,d)=>air?air.gain/(1+air.density*d*d)**2:1

// Apply once to the complete image, after the worker merge and moonlight.
// Keep the cached backdrop and depth untouched. pixels.ts uses this same
// reciprocal-depth expression in the SIMD and scalar kernels.
const clear={density:0,gain:1,color:[0,0,0]}
export function applyAir(frame,air,grid=null,grade=null){
  const table=grade&&frame.fast?frame.gradeAddress(grade):0
  const {rgb,depth,fast,w,h}=frame
  const {density,gain,color:[r,g,b]}=air??clear
  const sky=1/(grid?mistHorizon:grade?daylightSky(density,skyRadius):skyRadius)
  if(grid){
    if(fast){
      new Uint8Array(fast.memory.buffer,fast.mistAddress(),grid.length).set(grid)
      return fast.mist(density/mistScale,gain,sky,mistWidth,mistHeight,table)
    }
    // Bilinear filtering at pixel centres, as in the WebGL texture lookup.
    const stride=4*mistWidth,sx=(mistWidth-1)/w,sy=(mistHeight-1)/h
    for(let row=0,i=0;row<h;row++){
      const y=(row+.5)*sy,v=y-(y|0)
      for(let col=0;col<w;col++,i++){
        const x=(col+.5)*sx,u=x-(x|0),p=(y|0)*stride+4*(x|0)
        const scale=sample(grid,stride,p+3,u,v)/mistScale
        const c=grade?gradePixel(rgb[i],depth[i],grade.colors):rgb[i],q=depth[i]||sky,qq=q*q,k=qq/(qq+density*scale),through=gain*k*k,t=gain-through
        rgb[i]=0xff000000|Math.min(255,(c&255)*through+sample(grid,stride,p,u,v)*t+.5)|
          Math.min(255,(c>>8&255)*through+sample(grid,stride,p+1,u,v)*t+.5)<<8|
          Math.min(255,(c>>16&255)*through+sample(grid,stride,p+2,u,v)*t+.5)<<16
      }
    }
    return
  }
  if(fast)return fast.atmosphere(density,gain,sky,r,g,b,table)
  for(let i=0;i<rgb.length;i++){
    const c=grade?gradePixel(rgb[i],depth[i],grade.colors):rgb[i],q=depth[i]||sky,qq=q*q
    const k=qq/(qq+density),through=gain*k*k,mist=gain-through
    rgb[i]=0xff000000|Math.min(255,(c&255)*through+r*mist+.5)|
      Math.min(255,(c>>8&255)*through+g*mist+.5)<<8|
      Math.min(255,(c>>16&255)*through+b*mist+.5)<<16
  }
}

function sample(grid,stride,i,u,v){
  const a=grid[i]+(grid[i+4]-grid[i])*u
  const b=grid[i+stride]+(grid[i+stride+4]-grid[i+stride])*u
  return a+(b-a)*v
}
