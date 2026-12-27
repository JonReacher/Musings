// Counterpart of memory.ts for the JavaScript fallback bundled by esbuild.
let floats, colors
export function bind(buffer) {
  floats=new Float32Array(buffer)
  colors=new Uint32Array(buffer)
}
export const read=i=>floats[i], color=i=>colors[i]
export const write=(i,v)=>{ floats[i]=v }, paint=(i,v)=>{ colors[i]=v }
export const min=Math.min, max=Math.max, abs=Math.abs
export const pixel=v=>Math.ceil(v-.5)
