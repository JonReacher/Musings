import {btn,esc} from '../../ridgeline/src/ui.js'
import {forceLimits,forceRanges,garrisonPresets,policies,strength} from '../../ridgeline/src/forces/format.js'
import {fieldOwners,fieldPins,factionNames} from './force-field.js'
import {pins} from './force-guides.js'

export const button=(label,action,attr='',style='')=>btn(label,'ed-force-'+action,'','slim '+style,attr)
export const option=(key,name,active)=>`<option value="${esc(key)}" ${active?'selected':''}>${esc(name)}</option>`
const wide=content=>`<div class="force-wide">${content}</div>`
const field=(path,title,value,attr='')=>`<label>${title}<input data-force="${path}" value="${esc(value)}" required ${attr}></label>`
const number=(path,title,value,[min,max],step=1)=>field(path,title,value,`type="number" min="${min}" max="${max}" step="${step}"`)
const flag=(path,title,v)=>`<label class="bf-switch"><input type="checkbox" data-force="${path}" ${v?'checked':''}>${title}</label>`
const point=(path,p,bound)=>['x','z'].map(k=>number(path+'.'+k,k.toUpperCase()+' · m',p[k],[-bound+1,bound-1],.01)).join('')
const controls=(g,labels)=>Object.entries(labels).map(([key,name])=>
  number(key,name,g[key],forceRanges.common[key]??forceRanges[g.policy][key])).join('')

export function groupList(panel){
  return panel.layer.groups.map((g,i)=>`<div><button data-do="ed-force-group" data-index="${i}" aria-pressed="${i===panel.index}">
    <span>${esc(g.name)}${g.enabled?'':' · Off'}</span>
    <small>${policies[g.policy]} · ${g.faction}</small>
    <small>${strength(g)} starting · ${g.reserve} reserve · ${g.cap} cap</small></button></div>`).join('')||
    '<p>Choose a group to place its sector and assign soldiers. Static guards stay in the Mission tools.</p>'
}

function setup(panel,g){
  const local=g.policy==='garrison'
  const presets=Object.entries(garrisonPresets).map(([id,p])=>option(id,p.name,id===panel.preset)).join('')
  return wide(field('name','Group name',g.name,'maxlength="40"'))+
    wide(field('id','Stable group ID',g.id,'maxlength="48" pattern="[A-Za-z][A-Za-z0-9_\\-]*"'))+
    flag('enabled','Enabled',g.enabled)+flag('director','Director',g.director)+
    (local?'':wide('<label>Faction<select data-force="faction">'+factionNames.map(f=>option(f,f,f===g.faction)).join('')+'</select></label>'))+
    '<h3>'+(local?'Local sector':'Fighting area')+'</h3>'+point('area',g.area,panel.bound)+
    number('area.radius','Radius · m',g.area.radius,forceLimits.area)+
    controls(g,{seed:'Seed'})+
    `<div class="ed-io force-wide">${button('Place centre','move')}${button('Frame','frame')}</div>
    <small>Drag the centre or edge handle. Other markers stay in place.</small>`+
    (local?`<h3>Settlement preset</h3>
    <label class="force-wide">Size<select id="force-preset">${presets}</select></label>
    <small id="force-range"></small>
    ${button('Generate posts and reserves','generate','','force-wide')}
    <small>Uses the group seed and available buildings. You can edit every suggestion.</small>`:
    '<small>Destinations belong inside this area. The gold ring adds the setback for rear gates. A separate white circle marks any control objective.</small>'+
    controls(g,{setback:'Setback · m',clearance:'Clearance · m'})+
    '<small>Clearance and visibility are checked from both commanders before each later arrival.</small>')
}

function pacing(panel,g){
  return controls(g,{cap:'Active cap',reserve:'Reserve',wave:'Per wave',interval:'Interval · s',delay:'Delay · s',
    alertFor:'Alert time · s',response:'Response · m',clearance:'Clearance · m'})+
    `<small>Response is measured from the combat event to each shelter. Clearance applies to both commanders. Visible entries always wait.</small>
    ${button('Preview event on map','probe','','force-wide')}
    <small>The dashed ring shows the hearing area around your test event. It starts at the sector centre.</small>
    <small>Director participation uses Battlefield pacing when a preset is active.</small>`
}
function posts(panel,g){
  const list=pins(g).slice(1),pin=list.find(v=>v.path===panel.path)
  const count=g.posts.length
  return `<h3>${count} visible soldiers</h3>`+
    number('@visible','Visible',panel.visible,[0,forceLimits.posts])+number('@patrols','Patrols',panel.patrols,[0,forceLimits.posts])+
    button('Generate placements','populate','','force-wide')+
    '<h3>Manual placement</h3>'+button('Add sentry','add','data-kind="sentry"')+button('Add patrol','add','data-kind="patrol"')+
    '<small>Click to place a post. Drag from the start to set a patrol endpoint. Select a marker to refine it.</small>'+
    (list.length?`<label class="force-wide">Marker<select id="force-pin">${list.map(v=>option(v.path,v.label,v===pin)).join('')}</select></label>`:'')+
    (pin?point(pin.path,pin.p,panel.bound)+
      (pin.p.r===undefined||pin.p.to?'':`<label class="force-wide">Facing<select data-force="${pin.path}.r" data-number>${['North','East','South','West'].map((n,i)=>option(i,n,pin.p.r===i)).join('')}</select></label>`)+
      button('Frame','frame')+button('Remove post','remove','','danger'):'')
}
function shelters(panel,g){
  const assigned=g.shelters.reduce((n,s)=>n+s.count,0)
  const total=panel.rooms.reduce((n,r)=>n+(r.used?0:r.capacity),0)
  const show=new Set()
  const rows=panel.rooms.map(room=>{
    const {index,o,id,capacity,used}=room
    if(id)show.add(id)
    const count=g.shelters.find(s=>s.building===id)?.count??0
    const title=id||o.k+' #'+(index+1)
    return `<div class="force-room" data-active="${index===panel.room}">
      <button data-do="ed-force-room" data-index="${index}">${esc(title)}<small>${used?'Already assigned':!capacity?'Unavailable':capacity+' places · '+room.exits.length+' exits'}</small></button>
      <input type="number" aria-label="Allocated to ${esc(title)}" data-room="${index}" min="0" max="${Math.max(count,capacity)}" value="${count}" required ${!count&&(!capacity||used)?'disabled':''}></div>`
  })
  for(const [i,s] of g.shelters.entries())if(!show.has(s.building))
    rows.unshift(`<div class="force-room"><span class="orange">${esc(s.building)} · missing or outside</span>${button('Free','free','data-index="'+i+'"')}</div>`)
  return controls(g,{reserve:'Reserve',cap:'Active cap'})+
    `<small id="force-total">${assigned} of ${g.reserve} assigned · ${total} usable places</small>
    ${button('Allocate across shelters','allocate','','force-wide')}
    <small>Choose a building on the map or in this list. Set the count to zero to release it. White lines mark clear exits.</small>`+
    wide(rows.join('')||'<p>No walk-in buildings in this sector. Move the boundary or add a building to the map.</p>')
}
function schedule(panel,g){
  const others=panel.layer.groups.filter(other=>other!==g&&other.policy==='territorial')
  return controls(g,{start:'Starting',cap:'Active cap',reserve:'Reserve',wave:'Per wave',interval:'Interval · s'})+
    (g.faction==='friendly'||g.includeSquads?wide(flag('includeSquads','Count player squads in starting strength and cap',g.includeSquads)):'')+
    '<small>Only one friendly formation can count player squads. Player orders always take priority.</small>'+
    '<small>Waves start after one interval. Queued arrivals wait for open routes and available seats. Director participation can pause arrivals during a lull.</small>'+
    (others.length?'<h3>Mirror balance</h3><small>Copy strengths, timing, distances and support budgets from another formation. Keep this formation’s markers and faction.</small>'+
      others.map(other=>button('Copy from '+other.name,'mirror','data-from="'+esc(other.id)+'"','force-wide')).join(''):'')
}
function routes(panel,g){
  const list=pins(g).slice(1),pin=list.find(v=>v.path===panel.path)
  const kind=pin?.path.split('.')[0]
  const limit=kind==='gates'?forceLimits.gate:forceLimits.destination
  return '<h3>Place markers</h3>'+
    Object.entries(fieldPins).map(([key,label])=>button('+ '+label,'add','data-kind="'+key+'"')).join('')+
    '<small>A starts on the field. G admits later waves. Soldiers follow W in order toward a D selected by section AI. Dashed lines show intended approaches. The walking grid finds the path.</small>'+
    (list.length?wide('<label>Marker<select id="force-pin">'+list.map(v=>option(v.path,v.label,v===pin)).join('')+'</select></label>'):'')+
    (pin?point(pin.path,pin.p,panel.bound)+
     (pin.p.radius?number(pin.path+'.radius','Radius · m',pin.p.radius,limit):'')+
     (kind==='route'&&g.route.length>1?wide('<div class="ed-io">'+button('Earlier','earlier')+button('Later','later')+'</div>'):'')+
     wide('<div class="ed-io">'+button('Frame','frame')+button('Remove','remove','','danger')+'</div>'):'')
}
function support(panel,g){
  const vehicles=panel.editor.map.battlefield?.vehicles??[]
  const choices=vehicles.map((v,i)=>{
    if(v.f!==+(g.faction==='enemy'))return ''
    const owners=fieldOwners(panel.layer,v),id=panel.links[i],missing=id&&!owners.some(o=>o.id===id)
    return wide('<label>V'+(i+1)+' · '+esc(v.kind)+'<select data-support="'+i+'">'+
      option('',owners.length===1?'Auto · '+owners[0].name:'Choose owner',!id)+
      (missing?option(id,'Missing · '+id,true):'')+owners.map(o=>option(o.id,o.name,o.id===id)).join('')+'</select></label>')
  }).join('')
  return flag('vehicles','Support',g.vehicles)+controls(g,{replacements:'Replacements'})+
    '<small>Each linked route has one first sortie. Later arrivals spend one credit from this formation, including returning carriers. Disabled support keeps the links.</small>'+
    '<h3>Route owners</h3>'+choices+
    '<small>Add or move support routes in Battlefield. Every route needs one formation of its own faction. White lines show these lanes.</small>'
}
const fieldTabs={setup:['Group',setup],schedule:['Timing',schedule],routes:['Routes',routes],support:['Support',support]}
const localTabs={setup:['Group',setup],posts:['Posts',posts],shelters:['Shelters',shelters],pacing:['Timing',pacing]}
export function forceFields(panel){
  const g=panel.group
  if(!g)return '<h2>AI &amp; Forces</h2><p>Add a Reactive Garrison to defend a settlement. Add a Territorial Warfare formation to advance from rear gates. Groups can share the same map.</p><p>Use Mission for objectives and Battlefield for the Director, control zone and vehicle routes.</p>'
  const tabs=g.policy==='garrison'?localTabs:fieldTabs
  return `<h2>${esc(g.name)}</h2><div class="fx-tabs force-tabs">${Object.entries(tabs).map(([key,[title]])=>
    `<button data-do="ed-force-tab" data-tab="${key}" aria-pressed="${key===panel.tab}">${title}</button>`).join('')}</div>
    <div class="fx-fields force-fields">${tabs[panel.tab][1](panel,g)}</div>`
}
