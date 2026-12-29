// A small JSON contract shared by file validation, the lobby and Studio.
// Keep runtime state out of authored data, including after a restart.
export function limit(value,min,max,field){
  if(!Number.isInteger(value)||value<min||value>max)throw Error('Invalid battlefield '+field)
  return value
}
export function cleanBattlefield(raw,xy){
  if(!Array.isArray(raw?.points)||raw.points.length!==3||!Array.isArray(raw.bases)||raw.bases.length!==2)
    throw Error('Place three battle points and two reinforcement bases.')
  const points=raw.points.map(p=>{
    if(typeof p?.name!=='string'||!p.name.trim()||p.name.length>18)throw Error('Name each battlefield position.')
    return {...xy(p),name:p.name.trim(),radius:limit(p.radius,4,30,'radius')}
  })
  return {points,bases:raw.bases.map(p=>xy(p)),squads:limit(raw.squads,1,8,'squads'),
    waveSeconds:limit(raw.waveSeconds,6,180,'wave interval')}
}
