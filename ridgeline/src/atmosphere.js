// An optional layer over the game's existing haze. For forward distance d,
// transmission is 1 / (1 + density * d²)², leaving 5% of the contrast at
// the author's visibility distance. Sky samples use the panorama radius.
// Thermal optics and simulation queries use the original scene.
export const skyRadius=290
export function cameraAir(options,night,theater){
  const {visibility=0,exposure=100}=options??{}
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
    return {density:density||soot,fog:density,gain:exposure/100,
      color:[19+67*glow,31+17*glow,49-3*glow]}
  }
  return {density,gain:exposure/100,color:night?[19,31,49]:[173,187,197]}
}

// Glare is drawn over the filtered image. Use each light's own distance,
// including the part of its halo that falls over a more distant surface.
export const lampGain=(air,d)=>air?air.gain/(1+air.density*d*d)**2:1

// Apply once to the complete image, after the worker merge and moonlight.
// Keep the cached backdrop and depth untouched. pixels.ts uses this same
// reciprocal-depth expression in the SIMD and scalar kernels.
export function applyAir({rgb,depth,fast},air){
  const {density,gain,color:[r,g,b]}=air
  const sky=1/skyRadius
  if(fast)return fast.atmosphere(density,gain,sky,r,g,b)
  for(let i=0;i<rgb.length;i++){
    const c=rgb[i],q=depth[i]||sky,qq=q*q
    const k=qq/(qq+density),through=gain*k*k,mist=gain-through
    rgb[i]=0xff000000|Math.min(255,(c&255)*through+r*mist+.5)|
      Math.min(255,(c>>8&255)*through+g*mist+.5)<<8|
      Math.min(255,(c>>16&255)*through+b*mist+.5)<<16
  }
}
