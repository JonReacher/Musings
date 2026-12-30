// Presentation-only. Units are metres, seconds and normalized intensity.
// Keep stable authoring identifiers independent of simulation/wire event names.
export const budgets=Object.freeze({
  particles:768,traces:48,impacts:48,blasts:12,lights:4,waves:2,craters:20,scars:64,grit:32,voices:48,channels:24,
  circuits:4,panes:32,shards:64,plumes:180,continuousLights:2
})
const sizes=Object.freeze({mine:.8,grenade:.72,rocket:1,heavyrocket:1.28,truck:1.5,armor:1.7})
export const blastScale=kind=>Object.hasOwn(sizes,kind)?sizes[kind]:1
export const combatIDs=Object.freeze({
  shot:'combat.muzzle',impact:'combat.round',blast:'combat.blast',tool:'combat.launch'
})
export const combatCatalog=Object.freeze({
  'combat.muzzle':{origin:'start',scale:1},
  'combat.round':{origin:'end',scale:1,material:'stone'},
  'combat.blast':{origin:'position',scale:1,kind:'rocket',sizes},
  'combat.launch':{origin:'owner',kind:'rocket'}
})

// The authored ID is separate from the network event. New gameplay types can
// bind the same sounds without creating fake actors or changing older maps.
export const audioCatalog=Object.freeze({
  'audio.snap':'ordnance','audio.echo':'ordnance','audio.debris':'ordnance',
  'audio.artillery':'ordnance','audio.mortar':'ordnance','audio.cannon':'ordnance',
  'audio.flyover':'machines','audio.tracks':'machines','audio.concussion':'hearing'
})

// Durations and maximum simultaneous sites. Only smoke, fire and flare
// need to survive a late co-op join. Short local visuals use a view pool.
export const environmentCatalog=Object.freeze({
  'environment.smoke':{kind:'smoke',duration:5,radius:2.25,limit:6},
  'environment.wreck':{kind:'wreck',duration:180,radius:5,limit:4},
  'environment.structure':{kind:'structure',duration:95,radius:6,limit:4},
  'environment.flare':{kind:'flare',duration:14,radius:31,limit:1},
  'environment.dust':{kind:'dust',duration:4,radius:3,limit:6},
  'environment.secondary':{kind:'secondary',scale:.6},
  'environment.power':{kind:'power'},
  'environment.glass':{kind:'glass'},
  'environment.sparks':{kind:'sparks'}
})
