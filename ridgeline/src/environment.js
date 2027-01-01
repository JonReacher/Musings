// Only version 3 and above gives these fields meaning. Earlier files may already
// contain an author's unrelated "environment" object.
export const environmentDefaults=Object.freeze({
  time:'day',fixtures:true,visibility:0,sky:'alpine',backdrop:'pines',exposure:100
})

export function cleanEnvironment(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))
    throw Error('Mission versions 3 and later need environment settings.')
  const {time,fixtures,visibility,sky,backdrop,exposure}=raw
  if(time!=='day'&&time!=='night')throw Error('Choose day or night for the mission.')
  if(typeof fixtures!=='boolean')throw Error('Set automatic lights to true or false.')
  if(visibility!==0&&(!Number.isInteger(visibility)||visibility<25||visibility>500))
    throw Error('Use 0 for normal haze or a visibility distance of 25–500 whole metres.')
  if(sky!=='alpine'&&sky!=='desert')throw Error('Choose an alpine or desert sky.')
  if(backdrop!=='pines'&&backdrop!=='open')throw Error('Choose pines or open ground beyond the boundary.')
  if(!Number.isInteger(exposure)||exposure<60||exposure>140)
    throw Error('Use a whole exposure percentage from 60 to 140.')
  const settings={time,fixtures,visibility,sky,backdrop,exposure}
  // Only recognize this preset. Other author metadata stays on the editable file.
  if(raw.colorGrade==='larkspur')settings.colorGrade=raw.colorGrade
  return settings
}

// Respect a player's explicit override when revisiting the same briefing.
// Switching away from an authored night must not darken a legacy mission.
export function deploymentNight(map,previousMap,currentNight){
  if(map===previousMap&&typeof currentNight==='boolean')return currentNight
  if(map?.version>=3)return map.environment.time==='night'
  return !(previousMap?.version>=3)&&currentNight===true
}
