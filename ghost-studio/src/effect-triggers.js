import {esc} from '../../ridgeline/src/ui.js'
import {actors} from '../../ridgeline/src/world.js'
import {editorFields} from '../../ridgeline/src/editor-state.js'
import {VEHICLES} from '../../ridgeline/src/kits.js'

const labels={
  schedule:'On schedule',enter:'Player enters area',alarm:'Alarm raised',
  capture:'Rangers capture a position',loss:'Rangers lose a position',
  destroyed:'Vehicle destroyed',wave:'Reinforcements arrive',
  threshold:'Director intensity rises',impact:'Barrage impact'
}

function available(map,selection){
  const battle=map.battlefield
  return {
    schedule:true,enter:selection.every(c=>c.mode!=='global'),
    alarm:map.items.some(o=>actors.includes(o.k)),
    capture:!!battle,loss:!!battle,wave:!!battle,
    destroyed:map.items.some(o=>Object.hasOwn(VEHICLES,o.k))||!!battle?.vehicles?.length,
    threshold:!!battle?.preset,impact:!!battle?.barrages?.length
  }
}

const option=(key,text,selected,enabled=true)=>
  `<option value="${esc(key)}"${selected?' selected':''}${enabled?'':' disabled'}>${esc(text)}</option>`

export function triggerFields(cue,map,selection=[cue]){
  const enabled=available(map,selection)
  const {kind='schedule',radius,threshold,point}=cue.trigger??{}
  const mixed=selection.some(c=>(c.trigger?.kind??'schedule')!==kind)
  const choices=Object.entries(labels).filter(([k])=>enabled[k]||(!mixed&&kind===k))
  let html=`<h3>Activation</h3>
    <label style="grid-column:1/-1">Trigger<select data-fx-field="trigger.kind">
      ${mixed?option('mixed','Mixed triggers',true,false):''}
      ${choices.map(([k,label])=>option(k,label,!mixed&&k===kind,enabled[k])).join('')}
    </select></label>`
  if(mixed)return html
  if(!enabled[kind])return html+'<small class="orange">Unavailable for this map or selection. Choose another trigger or restore the required mission settings.</small>'
  if(kind==='enter'){
    html+=`<label>Radius (m)<input data-fx-field="trigger.radius" type="number" min="1" max="100" step="any" value="${radius}" required></label>
      <small>The dotted white ring marks the entry area. Starting inside counts as entering.</small>`
  }
  if(kind==='threshold'){
    html+=`<label>Intensity ×<input data-fx-field="trigger.threshold" type="number" min="0.1" max="2" step="any" value="${threshold}" required></label>
      <small>Fires when the director’s artillery multiplier rises to this level, including initial contact.</small>`
  }
  if(kind==='capture'||kind==='loss'){
    html+=`<label style="grid-column:1/-1">Battle position<select data-fx-field="trigger.point">
      ${option('any','Any position',point==null)}
      ${map.battlefield.points.map((p,i)=>option(i,p.name,i===point)).join('')}
    </select></label>`
  }
  return html
}

// Changing the trigger replaces the previous kind's parameters. Never
// mutate a shared nested trigger from a duplicate or reusable preset.
export function editTrigger(cue,key,value){
  if(key==='trigger.kind'){
    if(value==='schedule')delete cue.trigger
    else if(value==='enter')cue.trigger={kind:value,radius:12}
    else if(value==='threshold')cue.trigger={kind:value,threshold:1}
    else cue.trigger={kind:value}
  }else if(key==='trigger.point'){
    cue.trigger={...editorFields('',cue.trigger)}
    if(value==='any')delete cue.trigger.point
    else cue.trigger.point=Number(value)
  }else if(key==='trigger.radius'||key==='trigger.threshold'){
    cue.trigger={...editorFields('',cue.trigger),[key.slice(8)]:value}
  }
}
