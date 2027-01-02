import {coverPlant} from './theater.js'

// Independent fractions of sight contrast and projectile speed retained per
// crossing. Foliage uses contrast per metre, with no projectile surface.
export const materials={
  solid:{label:'Solid cover',sight:0,speed:0},
  glass:{label:'Glass',sight:.72,speed:.90,impact:'glass'},
  sheet:{label:'Thin sheet metal',sight:0,speed:.80,impact:'metal'},
  board:{label:'Thin timber',sight:0,speed:.65,impact:'wood'},
  canvas:{label:'Canvas',sight:0,speed:.96},
  sparse:{label:'Sparse foliage',sight:.67,speed:1},
  brush:{label:'Foliage',sight:.31,speed:1},
  dense:{label:'Dense foliage',sight:.13,speed:1}
}

export const defaultBrush=k=>k==='hedge'?'dense':k==='reeds'||k==='banana'?'sparse':'brush'
export function materialOptions(k,solid){
  return coverPlant(k)?['sparse','brush','dense']:
    solid&&k!=='jeep'?['solid','glass','sheet','board','canvas']:[]
}
export function setCombatMaterial(o,value,solid){
  const options=materialOptions(o.k,solid)
  if(!options.length||value!=='auto'&&!options.includes(value))
    throw Error('Invalid combat material for '+o.k+'.')
  if(value==='auto')delete o.combatMaterial
  else o.combatMaterial=value
}
