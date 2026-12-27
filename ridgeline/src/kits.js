// Stable kit IDs travel in the lobby and stay with a soldier through handoffs.
// A role controls equipment. The separate unit.role still controls the AI seat.
export const WEAPONS={
  carbine:{
    id:'carbine',name:'A7 Carbine',type:'Assault rifle',
    mag:30,reserve:150,cool:.128,reload:2.15,speed:800,
    near:25,far:14,falloff:50,range:60,noise:12,
    spread:.006,ads:.00125,aiSpread:.014,aiCool:.49,suppression:2.55,
    fov:34,kick:1
  },
  lmg:{
    id:'lmg',name:'M58 Sentinel',type:'Light machine gun',
    mag:75,reserve:225,cool:.096,reload:3.8,speed:825,
    near:22,far:15,falloff:62,range:72,noise:20,
    spread:.011,ads:.0026,aiSpread:.018,aiCool:.22,suppression:4.5,
    fov:37,kick:1.25
  },
  sniper:{
    id:'sniper',name:'S90 Alpine',type:'Sniper rifle',
    mag:6,reserve:42,cool:1.12,reload:2.9,speed:990,
    near:54,far:42,falloff:105,range:115,noise:18,
    spread:.022,ads:.00035,aiSpread:.0035,aiCool:1.12,suppression:1.8,
    fov:18,kick:1.65
  },
  pdw:{
    id:'pdw',name:'K12 Compact',type:'Personal defense weapon',
    mag:36,reserve:144,cool:.066,reload:1.75,speed:560,
    near:19,far:9,falloff:36,range:48,noise:10,
    spread:.005,ads:.002,aiSpread:.017,aiCool:.34,suppression:1.9,
    fov:39,kick:.72
  }
}

// Temporary balance for parked vehicle targets. Future vehicle types can
// reuse this table without changing saved squads or weapon artwork.
export const VEHICLES={
  truck:{name:'Truck',integrity:1},
  armor:{name:'Armored carrier',integrity:2}
}
export const TOOLS={
  medkit:{cool:2,name:'Field dressing',radius:4},
  ammo:{cool:2,name:'Ammo pack',radius:5},
  scanner:{cool:4,name:'Spotting scope',radius:100},
  rocket:{cool:1.65,name:'AT launcher',radius:5,vehicleDamage:1},
  heavyrocket:{cool:2.5,name:'Heavy AT launcher',radius:6,vehicleDamage:2},
  grenade:{cool:1.2,name:'Grenade launcher',radius:6},
  mine:{cool:1.5,name:'Proximity mine',radius:4}
}
export const ROLES={
  rifleman:{name:'Rifleman',short:'RFL'},
  support:{name:'Support',short:'SUP'},
  recon:{name:'Recon',short:'REC'},
  engineer:{name:'Engineer',short:'ENG'}
}
export const KITS={
  rifleman:{id:'rifleman',role:'rifleman',weapon:'carbine',tool:'medkit',charges:2},
  support:{id:'support',role:'support',weapon:'lmg',tool:'ammo',charges:2},
  recon:{id:'recon',role:'recon',weapon:'sniper',tool:'scanner',charges:3},
  engineer:{id:'engineer',role:'engineer',weapon:'pdw',tool:'rocket',charges:2,specialty:'Anti-vehicle',short:'AT'},
  heavy:{id:'heavy',role:'engineer',weapon:'pdw',tool:'heavyrocket',charges:1,specialty:'Anti-armor',short:'HAT'},
  grenadier:{id:'grenadier',role:'engineer',weapon:'pdw',tool:'grenade',charges:4,specialty:'Grenadier',short:'GL'},
  miner:{id:'miner',role:'engineer',weapon:'pdw',tool:'mine',charges:3,specialty:'Mines',short:'MIN'}
}
export const DEFAULT_SQUAD=Object.freeze(['rifleman','rifleman','support','recon','engineer'])
export const weaponFor=u=>WEAPONS[KITS[u?.kit]?.weapon]||WEAPONS.carbine
export const scopeRadius=(w,h)=>Math.min(w*.43,h*.455)
export const kitName=k=>ROLES[k.role].name+(k.specialty?' · '+k.specialty:'')
export function kitCode(u){
  const kit=KITS[u.kit]
  return kit.short||ROLES[kit.role].short
}
export const validKit=id=>typeof id==='string'&&Object.hasOwn(KITS,id)
export function validSquad(value){
  if(!Array.isArray(value)||value.length!==DEFAULT_SQUAD.length)return false
  for(const id of value)if(!validKit(id))return false
  return true
}
// An unspecified simulation (e.g. a legacy playtest) uses the original five
// carbines. New players are offered the mixed starting squad in the briefing.
export function normalizeSquad(value){
  return DEFAULT_SQUAD.map((_,i)=>Array.isArray(value)&&validKit(value[i])?value[i]:'rifleman')
}
