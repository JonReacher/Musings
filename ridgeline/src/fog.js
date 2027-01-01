// Use the same visibility distances for deployments and authored missions.
// Zero leaves the map's ordinary distance haze and skyline smoke intact.
export const fogPresets=[
  {visibility:0,label:'Off'},
  {visibility:220,label:'Light'},
  {visibility:120,label:'Medium'},
  {visibility:65,label:'Dense'}
]
export const isFogPreset=value=>fogPresets.some(p=>p.visibility===value)

// Battlefield missions include every intensity of Ash Crossing. Studio's
// smaller Inferno scenes pair a burning skyline with scripted fires or
// secondary explosions. A normal rescue can have a skyline on its own.
export function infernoFog(map){
  if(!(map.version>=4))return false
  if(map.battlefield)return true
  return !!(map.theater?.skyline&&map.theater.fire==='always'&&map.studioEffects?.cues?.some(c=>
    !c.disabled&&['environment.structure','environment.wreck','environment.secondary'].includes(c.id)))
}
