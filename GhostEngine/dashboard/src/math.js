export const TAU = Math.PI * 2
export const clamp = (x, low = 0, high = 1) => Math.max(low, Math.min(high, x))
export const lerp = (a, b, k) => a + (b - a) * k
export const scale = (a, k) => [a[0]*k, a[1]*k, a[2]*k]
export const add = (a, b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]]
export const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]]
export const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
export const unit = a => scale(a, 1/(Math.hypot(...a)||1))
export const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export const blend = (a,b,t) => [lerp(a[0],b[0],t), lerp(a[1],b[1],t), lerp(a[2],b[2],t)]
export const rgb = n => [n>>16 & 255,n>>8 & 255,n & 255]
export function random(seed) {
  let n = seed >>> 0
  return () => ((n = (Math.imul(n,1664525)+1013904223)>>>0) / 4294967296)
}
export function hash(x,y) {
  let n = Math.imul(x|0,1136930381) ^ Math.imul(y|0,887887897)
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  return ((n ^ (n >>> 15)) >>> 0) / 4294967296
}
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y)
  let u = x-i, v = y-j
  u *= u*(3-2*u)
  v *= v*(3-2*v)
  return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)
}

export const home = () => ({yaw:0, pitch:.055, radius:48})
export function camera(pose, width, height) {
  const {yaw,pitch,radius} = pose
  const S=Math.sin(yaw), C=Math.cos(yaw), s=Math.sin(pitch), c=Math.cos(pitch)
  const forward = [-S*c,-s,-C*c], right=[C,0,-S], up=[-S*s,c,-C*s]
  // Keep the landmark in frame across wide and portrait layouts.
  const focal = Math.min(height*1.19, width*.82)
  const zoom=clamp((48-radius)/25)
  const origin = sub([12*zoom,18.6+zoom*3.8,0],scale(forward,radius))
  return {right,up,forward,origin,focal,width,height,yaw,pitch}
}
export function route(fraction) {
  const a = fraction*TAU
  // A deterministic flyby at constant elapsed time, independent of FPS.
  return {yaw: .76*Math.sin(a), pitch:.055+.139*(1-Math.cos(a*2))+.042*Math.sin(a),
    radius: 48+10*Math.sin(a*2)-5*(1-Math.cos(a))}
}
