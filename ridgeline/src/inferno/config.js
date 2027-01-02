import {forceId} from '../forces/format.js'

// A small JSON contract shared by file validation, the lobby and Studio.
// Keep runtime state out of authored data, including after a restart.
export function limit(value,min,max,field){
  if(!Number.isInteger(value)||value<min||value>max)throw Error('Invalid battlefield '+field)
  return value
}
// Omitted lists inherit one assembly ground. An explicit empty list is
// a design error, except for an optional sequence of approach waypoints.
export function territorialRules(zone,bases,xy=p=>({x:p.x,z:p.z})){
  if(zone.sides!==undefined&&(!Array.isArray(zone.sides)||zone.sides.length!==2))
    throw Error('Configure both territorial factions.')
  const resolution=zone.resolution??'draw'
  if(!['draw','majority'].includes(resolution))throw Error('Choose draw or majority for the time limit.')
  const sides=bases.map((base,f)=>{
    const side=zone.sides?.[f]??{}
    if(typeof side!=='object'||Array.isArray(side))throw Error('Invalid faction settings.')
    const positions=(key,max)=>{
      const list=side[key]??(key==='route'?[]:[base])
      if(!Array.isArray(list)||list.length>max||key!=='route'&&!list.length)
        throw Error('Check territorial '+key+' for '+(f?'enemy':'friendly')+' infantry.')
      return list.map(p=>xy(p))
    }
    const cap=limit(side.cap??50,f?1:10,50,'active infantry limit')
    const start=limit(side.start??Math.min(cap,40),f?1:10,cap,'starting infantry')
    if(side.vehicles!==undefined&&typeof side.vehicles!=='boolean')throw Error('Invalid vehicle availability.')
    return {cap,start,reserve:limit(side.reserve??150,0,1000,'infantry reserve'),
      wave:limit(side.wave??10,1,50,'wave size'),interval:limit(side.interval??45,1,600,'wave interval'),
      replacements:limit(side.replacements??4,0,100,'vehicle replacements'),vehicles:side.vehicles??true,
      starts:positions('starts',8),spawns:positions('spawns',8),route:positions('route',12)}
  })
  return {sides,timeLimit:limit(zone.timeLimit??0,0,10800,'time limit'),resolution}
}
export function cleanBattlefield(raw,xy,forces=false){
  if(!Array.isArray(raw?.points)||raw.points.length!==3||!Array.isArray(raw.bases)||raw.bases.length!==2)
    throw Error('Place three battle points and two reinforcement bases.')
  if(raw.preset!==undefined&&!['restrained','frontline','inferno'].includes(raw.preset))
    throw Error('Unknown battlefield preset.')
  const points=raw.points.map(p=>{
    if(typeof p?.name!=='string'||!p.name.trim()||p.name.length>18)throw Error('Name each battlefield position.')
    return {...xy(p),name:p.name.trim(),radius:limit(p.radius,4,30,'radius')}
  })
  const zone=raw.territory
  if(zone!==undefined&&(!zone||!Number.isFinite(zone.ratio??2)||(zone.ratio??2)<=1||(zone.ratio??2)>100))
    throw Error('Territorial superiority ratio must exceed 1 and be at most 100.')
  const territory=zone&&{...xy(zone),radius:limit(zone.radius,4,1000,'territorial radius'),
    ratio:zone.ratio??2,hold:limit(zone.hold??120,1,3600,'territorial hold duration'),
    minimum:limit(zone.minimum??1,1,50,'minimum occupying infantry'),...territorialRules(zone,raw.bases,xy)}
  return {...(territory?{territory}:{}),...(raw.events!==undefined?{events:cleanIncidents(raw.events)}:{}),
    ...(raw.preset?{preset:raw.preset}:{}),...(raw.barrages!==undefined?{barrages:cleanBarrages(raw.barrages,xy)}:{}),
    ...(raw.vehicles?{vehicles:cleanVehicles(raw.vehicles,xy,forces)}:{}),points,bases:raw.bases.map(p=>xy(p)),squads:limit(raw.squads,1,8,'squads'),
    waveSeconds:limit(raw.waveSeconds,6,180,'wave interval')}
}

function cleanVehicles(raw,xy,forces){
  if(!Array.isArray(raw)||raw.length>12)throw Error('Use up to 12 support vehicles or guns.')
  return raw.map(v=>{
    if(!['tank','heli','apc','mg'].includes(v?.kind))throw Error('Unknown support vehicle.')
    const from=xy(v.from),to=xy(v.to)
    if(Math.hypot(from.x-to.x,from.z-to.z)<4)throw Error('Extend the support route to four metres.')
    return {kind:v.kind,f:limit(v.f,0,1,'side'),from,to,
      ...(forces&&Object.hasOwn(v,'force')?{force:forceId(v.force,'battlefield.vehicles.force')}:{}),
      delay:limit(v.delay,0,600,'delay'),
      respawn:limit(v.respawn,12,600,'replacement time')}
  })
}

export const barrageKinds=['mortar','artillery','smoke','flare','distant']
function cleanBarrages(raw,xy){
  if(!Array.isArray(raw)||raw.length>8)throw Error('Use up to eight bombardment regions.')
  return raw.map(r=>{
    if(!barrageKinds.includes(r?.kind)||typeof r.cosmetic!=='boolean')throw Error('Invalid barrage settings.')
    const kind=r.kind
    return {...xy(r),kind,cosmetic:kind==='distant'||r.cosmetic,
      spread:limit(r.spread,0,100,'dispersion'),radius:limit(r.radius,1,kind==='flare'?40:12,'payload radius'),
      delay:limit(r.delay,0,3600,'first strike'),interval:limit(r.interval,0,3600,'repeat interval'),
      rounds:limit(r.rounds,1,12,'salvo size'),spacingMs:limit(r.spacingMs,300,6000,'shot spacing'),
      duration:limit(r.duration,1,20,'duration')}
  })
}

export const incidentKinds=['breakthrough','overrun','emergency','crash','barrage','convoy','counterattack','outage','smoke','resupply','contested']
export const taskKinds=['capture','defend','advance','recover','respond','resupply']
function cleanIncidents(raw){
  if(!Array.isArray(raw)||raw.length>24)throw Error('Use up to 24 battlefield events.')
  return raw.map(e=>{
    if(!incidentKinds.includes(e?.kind))throw Error('Unknown battlefield event.')
    return {kind:e.kind,...(e.point===undefined?{}:{point:limit(e.point,0,2,'event position')}),
      delay:limit(e.delay,0,3600,'event delay'),interval:limit(e.interval,0,3600,'event interval')}
  })
}
