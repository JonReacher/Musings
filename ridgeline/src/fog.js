import {cameraAir} from './atmosphere.js'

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

// All map presets use Larkspur's uniform distance haze. Explicit weather
// orders and Inferno keep the moving, firelit mist. The authored visibility
// still sets density in either case, independently of terrain or map size.
export function missionAir(map,night,override=null){
  const options=map.version>=3?map.environment:null
  const animated=override!=null||infernoFog(map)
  return cameraAir(override==null?options:{...options,visibility:override},night,
    map.version>=4?map.theater:null,animated)
}
