// Built-in campaigns are selectable but never part of the user's mutable
// library. A library reload or delete cannot shift a roster selection.
import {esc} from './ui.js'
import {editableMap} from './editor-state.js'

export function roster(missions){
  return Object.fromEntries(missions.map((m,i)=>['roster'+i,editableMap(m)]))
}
export const missionChoice=value=>value==='siesta'||value==='inferno'||/^roster\d+$/.test(value)?value:Number(value)
export const selectedMap=app=>app.choice==='siesta'?app.siesta:app.choice==='inferno'?app.inferno:
  app.roster?.[app.choice]??app.library[app.choice]
export const rosterOptions=(app,active)=>Object.entries(app.roster??{}).map(([key,m])=>
  `<option value="${key}" ${active&&key===app.choice?'selected':''}>${esc(m.name)} · ${m.operations?.[m.deployment?.index-1]?.story?'Story':m.battlefield?.territory?'Territorial Supremacy':'Campaign'}</option>`).join('')
