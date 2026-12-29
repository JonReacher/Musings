// Presentation-only. Units are metres, seconds and normalized intensity.
// Keep stable authoring identifiers independent of simulation/wire event names.
export const budgets=Object.freeze({
  particles:768,traces:48,impacts:48,blasts:12,lights:4,waves:2,craters:20,scars:64,grit:32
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
