import {ARMORY,readBuild} from './arsenal.js'

// The original four IDs still identify the issued builds in old lineups,
// model overrides, benchmarks and field cue banks.
export const WEAPONS=Object.fromEntries(['carbine','lmg','sniper','pdw'].map(id=>[id,ARMORY[id]]))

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
  rocket:{cool:1.65,name:'M136 AT4',radius:5,vehicleDamage:1},
  heavyrocket:{cool:2.5,name:'M3 MAAWS',radius:6,vehicleDamage:2},
  grenade:{cool:1.2,name:'M32A1 MGL',radius:6},
  mine:{cool:1.5,name:'M86 PDM',radius:4}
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
  grenadier:{id:'grenadier',role:'engineer',weapon:'pdw',tool:'grenade',charges:6,specialty:'Grenadier',short:'GL'},
  miner:{id:'miner',role:'engineer',weapon:'pdw',tool:'mine',charges:3,specialty:'Mines',short:'MIN'}
}
export const DEFAULT_SQUAD=Object.freeze(['rifleman','rifleman','support','recon','engineer'])
// Patrols use the same four field roles with a separate weapon catalog.
// Derive the role from each issued build, including operation reserves and
// replacement sections, so reconnects need no extra fields per enemy.
const guardRoles={ak47:'rifleman',ak74:'rifleman',aks:'engineer',rpk:'support',pkm:'support',svd:'recon'}
export function equipGuard(u,gun){
  u.kit=guardRoles[gun.id]
  u.primary=gun;u.ammo=gun.mag;u.reserve=gun.reserve
}
// Plain kit IDs are the compact form of a default build. Customized seats
// have exactly two validated builds. Only their catalog IDs cross the lobby.
export const validKit=id=>typeof id==='string'&&Object.hasOwn(KITS,id)
export function loadout(value){
  if(typeof value!=='string'||value.length>210)return null
  const [id,a,b,...rest]=value.split('|')
  if(!validKit(id)||rest.length)return null
  const kit=KITS[id]
  const primary=a===undefined?WEAPONS[kit.weapon]:readBuild(a)
  const sidearm=a===undefined?ARMORY.m17:readBuild(b)
  if(primary?.role!==kit.role||sidearm?.role!=='sidearm')return null
  return {kit,primary,sidearm}
}
export function seat(kit,primary=WEAPONS[kit.weapon],sidearm=ARMORY.m17){
  if(primary.role!==kit.role||sidearm.role!=='sidearm')throw Error('Incompatible loadout')
  return primary.key===WEAPONS[kit.weapon].key&&sidearm.key===ARMORY.m17.key?
    kit.id:[kit.id,primary.key,sidearm.key].join('|')
}
export function weaponFor(u,stowed=false){
  if(u?.side===2)return u.primary||ARMORY.ak47
  const role=KITS[u?.kit]
  if(!!u?.drawn!==stowed)return u?.sidearm||ARMORY.m17
  return u?.primary?.role===role?.role&&u?.primary||WEAPONS[role?.weapon]||WEAPONS.carbine
}
export const scopeRadius=(w,h)=>Math.min(w*.43,h*.455)
export const kitName=k=>ROLES[k.role].name+(k.specialty?' · '+k.specialty:'')
export function kitCode(u){
  const kit=KITS[u.kit]
  return kit.short||ROLES[kit.role].short
}
export function validSquad(value){
  if(!Array.isArray(value)||value.length!==DEFAULT_SQUAD.length)return false
  for(const id of value)if(!loadout(id))return false
  return true
}
// An unspecified simulation (e.g. a legacy playtest) uses the original five
// carbines. New players are offered the mixed starting squad in the briefing.
export function normalizeSquad(value){
  return DEFAULT_SQUAD.map((_,i)=>Array.isArray(value)&&loadout(value[i])?value[i]:'rifleman')
}
