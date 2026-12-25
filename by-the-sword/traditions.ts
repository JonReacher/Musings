import type { Kingdom } from './atlas/roads'
import type { Treatment } from './rare-stock'

// The craft, trading custom and source of stock belong to the town.
// The day and career only change what turns up on the counter.
type Trade = {master:string; craft:string; type:number; slot:number; goods:Treatment}
export const trades:Record<Kingdom,Trade> = {
  Acworth:{master:'osric',craft:'Mill knives',type:5,slot:0,goods:'wire'},
  Wulfhamstead:{master:'othen',craft:'Dyed dagger grips',type:3,slot:2,goods:'horn'},
  Hrafnaburh:{master:'cenric',craft:'Ship axes',type:1,slot:0,goods:'shear'},
  Thornburh:{master:'roan',craft:'Guild sword guards',type:0,slot:1,goods:'bronze'},
  Thorncastel:{master:'fenna',craft:'Leather haft bindings',type:1,slot:2,goods:'bloom'},
  Brackenford:{master:'alys',craft:'Barge hooks',type:2,slot:0,goods:'yew'},
  Stanburh:{master:'salome',craft:'Faceted mace heads',type:4,slot:0,goods:'jet'},
  Oakhaven:{master:'dunstan',craft:'Turned axe shafts',type:1,slot:1,goods:'bog'},
  Dunstanmere:{master:'sigurd',craft:'Carved dagger pommels',type:3,slot:3,goods:'silver'},
  'Ashwold Keep':{master:'enid',craft:'Household swords',type:0,slot:0,goods:'damask'},
  'Bastards Haven':{master:'grim',craft:'Seafarers’ knives',type:5,slot:1,goods:'crucible'},
  Eorlstan:{master:'steward',craft:'Court sword furniture',type:0,slot:3,goods:'garnet'},
}
