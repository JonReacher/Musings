import {ico} from './ui.js'
import {SLOT_NAMES,configure,partLabel} from './arsenal.js'
import {KITS,TOOLS,kitName} from './kits.js'
import {MEDICAL_HP,AMMO_MAGS,SCAN_SECONDS,ARM_SECONDS} from './equipment.js'

export const label=(slot,gun)=>slot==='weapon'?'Weapon':slot==='presets'?'Presets':
  slot==='feed'&&gun.belt?'Belt box':SLOT_NAMES[slot]

export const recognition={
  ak47:'Wooden stock and handguard with a deeply curved steel magazine.',
  ak74:'Dark polymer stock, ribbed handguard and a long muzzle brake.',
  aks:'Short barrel, flared muzzle and triangular folding stock.',
  rpk:'Long barrel, front bipod and an extended curved magazine.',
  pkm:'Belt box, carrying handle and a bipod beneath the barrel.',
  svd:'Open wooden stock, long scope and a short box magazine.'
}

export const roleText={
  rifleman:`Restore ${MEDICAL_HP} HP to yourself and allies within ${TOOLS.medkit.radius} m. Riflemen treat critical wounds when it’s safe.`,
  support:`Share up to ${AMMO_MAGS} spare magazines within ${TOOLS.ammo.radius} m. Support soldiers refill low reserves automatically.`,
  recon:`Tag visible guards up to ${TOOLS.scanner.radius} m away for ${SCAN_SECONDS} s. Order Watch sector for a shared scan.`,
  engineer:'One hit disables a truck. Armor takes two. Order Suppress on a vehicle to request a shot.',
  heavy:'One round disables an armored carrier or a truck. Order Suppress on a vehicle for a shot.',
  grenadier:'Fire an arcing explosive round. On Suppress, grenadiers target visible guards clear of friendlies.',
  miner:`Only guards trigger the mine. It arms in ${ARM_SECONDS} s. Switch to this soldier to place one.`
}

// Fixed equipment follows the role or Engineer specialty. Keep the same
// names, charges and field notes on the roster and in the studio.
const gearTypes={medkit:'Medical',ammo:'Resupply',scanner:'Observation',rocket:'Anti-vehicle launcher',
  heavyrocket:'Recoilless rifle',grenade:'Grenade launcher',mine:'Pursuit munition'}
export const gearChoices=[
  ...Object.values(KITS).map(kit=>({id:kit.tool,name:TOOLS[kit.tool].name,type:gearTypes[kit.tool],
    detail:kitName(kit),kit,note:roleText[kit.id]})),
  {id:'knife',name:'OKC-3S',type:'Combat knife',detail:'All roles',
    note:'Every soldier carries this blade. Watch for the Silent takedown prompt in the field.'},
  {id:'6kh5',name:'6Kh5',type:'Patrol knife',detail:'Enemy patrols',
    note:'A dark ribbed grip, a ring on the guard and a cutout in the blade identify the patrol knife.'}
].map(item=>({...item,gun:{...item,key:item.id,model:item.id}}))

export function gearStats(kit){
  if(!kit)return ''
  const {cool,radius}=TOOLS[kit.tool]
  const reach=kit.role==='engineer'?'Blast radius':kit.role==='recon'?'Scan range':'Radius'
  return [['Charges',kit.charges,''],['Cooldown',cool,'s'],[reach,radius,'m']].map(([name,value,unit])=>
    `<div class="arm-stat"><span>${name}</span><b>${value}<small>${unit}</small></b></div>`).join('')
}

export function trait(gun){
  const issued=configure(gun.id)
  if(!!gun.suppressed!==!!issued.suppressed)return gun.suppressed?'Suppressed':'Unsuppressed'
  return gun.trait
}

// Keep the manufacturer's full name in the rack and tooltips.
export function shortLabel(slot,gun,name){
  if(slot==='feed')return gun.mag+' rounds'
  if(slot==='under')return {bare:'Standard',stop:'Finger stop',angled:'AFG-2',stub:'Gunfighter',
    vertical:'Vertical',bipod:'Bipod'}[gun.slots.under]
  if(slot==='muzzle')return ({rc2:'556-RC2',rc762:'762-RC2',warcomp:'WARCOMP',plain:'Standard',
    tank:'Brake',tirant:'Ti-RANT 45',omega:'Omega 9K',mp7can:'Rotex-II',qdl:'QDL',ultra338:'338 Ultra',ultra:'Ultra 9'})[gun.slots.muzzle]||name
  if(slot==='optic')return name.replace(/^(S&B|Aimpoint|EOTech|Trijicon|Vortex|SIG|ELCAN|Nightforce|Leupold) /,'').replace('DeltaPoint Pro','DeltaPoint')
  if(slot==='rail')return ({scout:'Scout Light',mawl:'MAWL',ngal:'NGAL',x300:'X300U',tlr:'TLR-8',x400:'X400V'})[gun.slots.rail]||name
  return name.replace(/^(Barrett|Steyr|Benelli|Beretta|Mk 17|MCX) /,'')
}

// A preset only chooses parts present on that platform. Applying one goes
// through the same whole-seat validation and undo path as fitting one part.
export function presets(gun){
  const builds=[]
  const add=(id,name,detail,parts)=>{
    const slots={}
    for(const [slot,choices] of Object.entries(parts)){
      const id=choices.find(v=>gun.compatible[slot].includes(v))
      if(id)slots[slot]=id
    }
    const build=configure(gun.id,slots)
    if(!builds.some(row=>row.gun.key===build.key))builds.push({id,name,detail,gun:build})
  }
  add('issue','Standard issue','Original parts and finish',{})
  const cans=gun.compatible.muzzle.filter(muzzle=>configure(gun.id,{muzzle}).suppressed)
  if(cans.length)add('quiet','Low signature','Suppressed · graphite finish',{
    optic:['micro','rmr','mk5','elcan'],muzzle:cans,rail:['bare'],finish:['carbon']
  })
  add('entry','Quick response','Fast handling · flat dark earth',{
    optic:['micro','romeo','rmr','exps','atacr'],under:['stop','stub','bare'],
    muzzle:['flash','plain'],rail:['scout','x300','x400','lam'],feed:['fast'],finish:['fde']
  })
  if(gun.compatible.optic.includes('g33'))add('patrol','Field patrol','Flip magnifier · woodland',{
    optic:gun.role==='support'?['t2pair']:['g33'],under:['stub','stop','vertical'],rail:['ngal','peq'],finish:['woodland']
  })
  if(!gun.pistol)add('watch','Overwatch','Stable fire · ranger finish',{
    optic:['pmii','atacr','acog','comp'],muzzle:['brake','tank','warcomp'],
    under:['bipod','vertical','stub'],rail:['ngal','peq'],feed:['box','extended'],finish:['ranger']
  })
  add('moving','On the move','Mobile fire · bronze finish',{
    optic:['exps','rmr','micro','atacr'],under:['angled','stub','stop'],rail:['ngal','mawl','tlr','x400','lam','scout'],
    muzzle:['warcomp','flash'],feed:['fast'],finish:['bronze']
  })
  return builds
}

const stats={
  near:['Close damage',g=>g.near*(g.pellets||1),85,'','Body damage up to 8 m, all pellets hitting'],
  far:['Min damage',g=>g.far*(g.pellets||1),55,'','Body damage after falloff, all pellets hitting'],
  mag:['Capacity',g=>g.mag,200,'','Rounds loaded'],
  reserve:['Reserve',g=>g.reserve,400,'','Spare rounds carried'],
  reload:['Reload',g=>g.reload,-6,'s','Seconds to reload, per shell for a shotgun'],
  noise:['Noise',g=>g.noise,-50,'m','Shot sound radius'],
  handling:['Handling',g=>g.handling*100,170,'%','Aim speed relative to a bare service rifle'],
  recoil:['Recoil',g=>g.kick*100,-230,'%','Kick relative to a bare service rifle'],
  flash:['Flash',g=>g.flash*100,-120,'%','Muzzle flash compared with a plain barrel'],
  power:['Zoom',g=>g.power,12,'×','Maximum sight magnification'],
  fov:['View angle',g=>Math.round(g.fov),50,'°','Field of view at maximum zoom, nearest degree'],
  hip:['Hip spread',g=>g.spread*1000,-24,'','Hip-fire spread in milliradians, lower is better'],
  move:['Moving',g=>g.motionSpread,-2.4,'×','Moving spread multiplier, lower is better'],
  brace:['Braced',g=>g.brace,-1.2,'×','Extra spread multiplier when crouched and still, lower is better'],
  ads:['Aim spread',g=>g.ads*1000,-4,'','Aimed spread in milliradians, lower is better'],
  falloff:['Falloff',g=>g.falloff,145,'m','Distance where damage reaches its minimum'],
  suppress:['Suppress',g=>g.suppression,6,'m','Near-miss suppression radius']
}
const groups={
  weapon:['near','far','mag','reload','handling','noise'],
  guard:['near','far','falloff','mag','reload','suppress'],
  presets:['mag','reload','handling','noise','recoil','hip'],
  optic:['power','fov','handling','ads','recoil','noise'],
  muzzle:['noise','flash','recoil','handling','near','far'],
  under:['hip','move','brace','handling','recoil','noise'],
  rail:['hip','move','brace','handling','recoil','noise'],
  feed:['mag','reserve','reload','handling','recoil','noise']
}
const round=v=>Math.round(v*100)/100

export function statLine(gun,slot,compare){
  return (groups[slot]||groups.weapon).map(field=>{
    const [name,get,scale,unit,title]=stats[field]
    const value=round(get(gun)),width=Math.min(100,100*value/Math.abs(scale))
    const delta=compare?round(value-round(get(compare))):0
    const sign=delta>0?'+':''
    const color=delta===0?'':delta*scale>0?'sea':'red'
    const label=gun.pellets&&field==='reload'?'Per shell':name
    return `<div title="${title}" class="arm-stat ${color}">
      <span>${label}</span><b>${value}<small>${unit}</small>${delta?`<em>${sign}${delta}</em>`:''}</b>
      <i style="--width:${width}%"></i></div>`
  }).join('')
}

// Shared silhouettes for the fitting strip and part rows. Optic swatches
// identify the reticle that will actually appear in the player's sight.
const paths={
  weapon:'M2 12h10l2-2h16v3l9 1 5-2v9l-9-4h-8l2 5-4 1-3-6h-4l-1 6-4-1 1-6H8v-2H2zm16-2V7h7v3',
  sidearm:'M6 6h31v6h-5l4 11H25l-2-7h-9v-4H6zm1 6h16v4M12 6V4h3v2m16 0V4h3v2M18 12v2h2',
  recon:'M1 12h15V9h13v3l11 1 5-2v8H34l-4-4h-3l1 5h-4l-2-5h-4l-1 3h-4v-4H1zM17 9V6h-4V3h16v3h-3v3',
  support:'M1 11h10l2-3h17v4l13 1v7l-12-5h-3l2 6h-5l-2-6h-2v8h-9v-9H1zM6 14l-3 9m4-9 3 9M17 8V5h9v3',
  optic:'M6 8h11l3 3h11l7-4h4v14h-4l-7-4H20l-3 3H6zM10 8v12m21-9v6m-10-6V8h5v3m-4 6v4h7v-4m-10 4h13',
  muzzle:'M3 11h8V8h31v12H11v-3H3zm9-3v12m5-12v12m4-12v12m5-12v12m11-12v12',
  under:'M9 3h24v4H9zm4 4v3h4l-2 13h11l1-13 3-3M17 13h7m-7 4h6m-7 3h7',
  rail:'M6 11h6V7h20v3h7v9h-7v2H12v-3H6zm6 0v7m20-8v9m-15-8h5v6h-5zm10 1v4',
  feed:'M16 3h12c0 10-2 16-7 22l-11-5c4-6 6-10 6-17zm4 4q-.5 7-5 13m9-13q-1 9-5 14',
  finish:'M13 21 32 2l5 5-19 18H9zM23 11l5 5M10 9h8m-4-4h8M6 13h8'
}
const colors={issue:'#666962',carbon:'#282c31',fde:'#c3a57a',ranger:'#5f704b',arctic:'#d3d6d2',bronze:'#995f3e'}
const patterns={woodland:['#596344','#dcc599','#8d6841','#242820'],desert:['#cbaa78','#ead6ad','#b3814c','#705036']}
function swatch(id){
  const [base,light,tan,dark]=patterns[id]||[colors[id]]
  const pattern=light?`<svg viewBox="0 0 40 32" aria-hidden="true">
    <path fill="${light}" d="M0 4q3 4 15 1t20 5q2 4-6 5T4 12L0 13zM23 23q7-7 17-2v11H20z"/>
    <path fill="${tan}" d="M0 14Q8 7 15 13T37 16l3 8q-8-1-11 4T12 23L0 29zM23 0h17v8q-10 2-17-8"/>
    <path fill="${dark}" d="M0 0h10Q1 8 17 6t-2 6Q8 7 0 14zM35 7l5-1v12q-9-5-15 2t-8-2l10-6zM2 32l13-8q0 5 14 8z"/>
  </svg>`:''
  return `<i class="arm-paint" style="--paint:${base}">${pattern}</i>`
}
const reticles={
  dot:'M14 14h.1',ring:'M14 14h.1M14 4v3m0 14v3M4 14h3m14 0h3M21 14a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  horseshoe:'M14 14h.1M9 19a7 7 0 1 1 10 0M14 18v6',
  chevron:'M9 16l5-5 5 5M14 16v7m-3-3h6M5 14h2m14 0h2',
  cross:'M14 4v20M4 14h20',
  mil:'M14 4v20M4 14h20M9 12v4m10-4v4M12 9h4m-4 10h4',
  grid:'M14 4v20M4 14h20M11 17h6m-8 3h10m-8-9v3m6-3v3',
  iron:'M5 10v8h18v-8M14 10v8m-2-8h4'
}
export function symbol(slot,id,gun){
  if(slot==='presets')return ico(({quiet:'quiet',issue:'rotate',entry:'bolt',watch:'cross',moving:'march',patrol:'target'})[id]||'layers',24)
  if(slot==='optic'&&gun)return `<svg class="arm-optic" viewBox="0 0 28 28" aria-hidden="true" fill="none">
    <circle cx="14" cy="14" r="13" stroke="currentColor"/><path d="${reticles[gun.sight.style]}" stroke-linecap="round" stroke="var(--red)" stroke-width="1.65"/></svg>`
  if(slot==='finish'&&id)return swatch(id)
  if(id==='bare')return ico('minus')
  const path=slot==='weapon'&&paths[id]||paths[slot]
  return `<svg class="arm-symbol" viewBox="0 0 46 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`
}

export function partChoices(slot,gun){
  if(slot==='presets')return presets(gun)
  return gun.compatible[slot].map(id=>{
    const [name,description]=partLabel(gun,slot,id)
    const fitted=configure(gun.id,{...gun.slots,[slot]:id})
    const detail=slot==='optic'&&fitted.sight.flip?'1 / 3× · Flip magnifier':description
    return {id,name,detail,gun:fitted}
  })
}
export function weaponChoice(gun){
  return {id:gun.id,name:gun.name,detail:trait(gun),gun}
}
export const modeName={auto:'Full auto',semi:'Semi-auto',burst:'3-round burst',bolt:'Bolt action'}
