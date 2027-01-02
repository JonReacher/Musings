// Keep a saved mix separate from the three presets. Temporarily checking
// the full display must never change the selected preset or the saved mix.
export const hudGroups={
  'Navigation & objectives':{
    compass:['Compass','Cardinal direction and bearing'],
    objective:['Mission status','Current goal, distance and urgent timers'],
    front:['Battlefield status','Control timer and force counts, or the active field task'],
    goals:['Objective markers','Small diamonds on active goals'],
    routes:['Routes & waypoints','Next stop for the selected team'],
    pings:['Friendly mines','Small diamonds without labels'],
    stealth:['Detection','Only suspicion or contact']
  },
  'Soldier & equipment':{
    weapon:['Weapon & ammunition','Count after firing or swapping, during reloads and when low'],
    secondary:['Stowed weapon','Spare weapon on a swap'],
    kit:['Equipment','Charges while equipped or on cooldown'],
    health:['Health & stance','Health, bleeding and bandage progress'],
    optics:['Optics & vision','Power and range inside the lens'],
    tool:['Equipment targeting','Landing point and safety warnings']
  },
  'Combat & orders':{
    reticle:['Crosshair','Small center dot'],
    hits:['Hit confirmation','Brief center flash'],
    damage:['Incoming damage','Direction of injury'],
    allies:['Friendly markers','Small chevrons and casualties'],
    enemies:['Enemy markers','Spotted diamonds and compact target IDs'],
    sync:['Sync shot','Rifles ready and targets covered']
  },
  'Squad & messages':{
    squad:['Squad status','Status changes and casualties'],
    partner:['Co-op partner','Distance or time left to revive'],
    interact:['Actions & warnings','Nearby actions and urgent alerts'],
    hints:['Control hints','Contextual prompts only'],
    log:['Event log','Most recent message'],
    captions:['Radio captions','Spoken words without call signs'],
    fps:['Performance','Frame rate only']
  }
}
export const hudParts=Object.values(hudGroups).flatMap(group=>Object.keys(group))
export const hudModes=['full','simple','off','custom']
export const validHudMode=mode=>hudModes.includes(mode)?mode:'full'
const layers=['full','simple','off']
export function cleanHudParts(mix){
  return Object.fromEntries(hudParts.flatMap(k=>layers.includes(mix?.[k])?[[k,mix[k]]]:[]))
}

function preset(mode){
  return Object.freeze(Object.fromEntries(hudParts.map(k=>[k,mode==='off'?false:mode])))
}
const presets={full:preset('full'),simple:preset('simple'),off:preset('off')}
const cache=new WeakMap()
export function hudLevels(settings,reveal=false){
  const mode=reveal?'full':validHudMode(settings.hudMode)
  if(mode==='off')return presets.off
  // The existing display and radio switches are the starting preferences
  // for presets. A custom mix can enable each readout independently.
  const fps=settings.fps&&mode!=='simple',captions=!!settings.radioCaptions
  const parts=mode==='custom'?settings.hudParts:null
  const saved=cache.get(settings)
  if(saved&&saved.mode===mode&&saved.parts===parts&&saved.fps===fps&&saved.captions===captions)return saved.levels
  const levels={...(presets[mode]??presets.full)}
  if(!fps)levels.fps=false
  if(!captions)levels.captions=false
  if(parts)for(const [id,level] of Object.entries(cleanHudParts(parts)))levels[id]=level==='off'?false:level
  cache.set(settings,{mode,parts,fps,captions,levels})
  return levels
}

export function changeHudPart(settings,id,level){
  if(!hudParts.includes(id)||!layers.includes(level))return
  const current=hudLevels(settings)
  settings.hudParts=Object.fromEntries(hudParts.map(k=>[k,k===id?level:current[k]||'off']))
  settings.hudMode='custom'
}
