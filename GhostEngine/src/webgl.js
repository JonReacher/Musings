// A positive match avoids compiling the WebGL programs on emulated drivers.
// Some browsers omit the name. Measure actual frames as a second check.
export function emulated(name){
  return /swiftshader|llvmpipe|lavapipe|softpipe|swrast|software (?:renderer|rasterizer|adapter)|microsoft basic render|\bwarp\b/i.test(name)
}

// The diagnostic probe and the renderer must request the same context.
// An explicit fixed WebGL trial can retry after the browser declines it.
export function webglOptions(forced=false){
  return {antialias:false,powerPreference:'high-performance',alpha:false,
    stencil:false,failIfMajorPerformanceCaveat:!forced}
}
