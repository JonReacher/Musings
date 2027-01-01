import {$,btn,esc,ico,key,toast} from './ui.js'
import {issueModes,goalKinds} from './operation-plan.js'
import {mapBound} from './world.js'
import {gridName} from './editor-state.js'

export function nextSeed(seed){
  const roll=Math.floor(Math.random()*4294967296)
  return roll!==seed?roll:(seed+1)>>>0
}
export function operationFields(map,selection=map.deployment,prefix='op'){
  if(map.version!==5)return ''
  const classic='Classic · '+(map.battlefield?.territory?'Territorial Supremacy':map.collectIntel?'Intel':map.teamRescue?'Team rescue':'Rescue')
  const choices=[classic,...map.operations.map((op,i)=>(i+1)+' · '+op.name)]
  return `<div class="op-fields">
    <label class="field">Scenario<select id="${prefix}-index">${choices.map((name,i)=>
      `<option value="${i}" ${selection.index===i?'selected':''}>${esc(name)}</option>`).join('')}</select></label>
    ${selection.index?`<label class="field">Mission seed<input type="text" inputmode="numeric" autocomplete="off"
      id="${prefix}-seed" value="${selection.seed}" title="Press Enter to preview this seed"></label>
    ${btn('Roll',prefix+'-roll','rotate','op-roll','title="Choose another seed"')}`:''}
  </div>`
}
export function bindOperationFields(map,selection,prefix,changed){
  if(map.version!==5)return
  const select=$('#'+prefix+'-index'),input=$('#'+prefix+'-seed')
  if(!select)return
  const apply=(next,field)=>{
    const nav=field.classList.contains('nav')
    changed(next)
    if(!nav)return
    const updated=field.id?$('#'+field.id):$('[data-do="'+prefix+'-roll"]')
    updated?.classList.add('nav')
    updated?.focus({preventScroll:true})
    updated?.scrollIntoView({block:'nearest'})
  }
  select.onchange=()=>apply({index:+select.value,seed:selection.seed},select)
  if(!input)return
  const roll=$('[data-do="'+prefix+'-roll"]')
  input.onkeydown=e=>{
    if(e.key==='Enter'){e.preventDefault();e.stopPropagation();input.blur()}
  }
  input.onchange=()=>{
    const s=input.value.trim()
    if(!/^\d{1,10}$/.test(s)||+s>4294967295){
      input.value=selection.seed
      toast('Use a whole mission seed from 0 to 4294967295.')
    }else if(+s!==selection.seed)apply({...selection,seed:+s},input)
    else input.value=selection.seed
  }
  roll.onclick=e=>{
    e.stopPropagation()
    apply({...selection,seed:nextSeed(selection.seed)},roll)
  }
}

export function operationBrief(map,coop=false){
  const op=map.operation
  if(!op)return ''
  if(op.story)return '<span class="op-orders">'+esc(op.brief)+'</span>'
  const first=op.stages[0],tasks=first.goals.filter(g=>!g.optional&&!g.after)
  const orders=op.brief?esc(op.brief):tasks.map(g=>esc(g.name)+' · '+gridName(g,mapBound(map))).join(first.mode==='any'?' or ':' / ')
  const pair=coop?'Two soldiers each':op.support===1?'Both pairs':op.support===0?'One pair':'Second pair in stage '+op.support
  const time=op.limit?' · '+Math.floor(op.limit/60)+'m '+op.limit%60+'s':''
  const kits=op.issue==='personal'?'Personal kits':issueModes[op.issue]
  return `<span class="op-orders">${orders}</span>${coop&&!op.brief&&tasks.length>1&&first.mode==='all'?'. Split up or move together.':''}
    <span class="op-supply">${op.stages.length} stage${op.stages.length===1?'':'s'}${time} · ${kits} · ${pair}</span>`
}
export function objectiveHint(goal,coop=false){
  if(goal.holdPoint)return 'Keep a teammate on '+'ABCD'[goal.after-1]+' and press '+key('E','A')+' at the case.'
  switch(goal.kind){
    case 'secure':return 'Keep the area clear of guards. Your squad can take it.'
    case 'hold':return 'Stay inside or send soldiers to hold the point.'
    case 'defend':return 'Take the point. Ten seconds of enemy control loses it.'
    case 'search':return 'Press '+key('E','A')+' nearby and stay to search.'
    case 'disable':return 'Use anti-armor fire or press '+key('E','A')+' at the marker and stay.'
    case 'survive':return 'Stay alive. Use any cover on the field.'
    case 'extract':return coop?'Gather the standing leaders at extraction.':'Reach the extraction zone and stay inside.'
  }
}
export function operationOrders(map){
  const {stages}=map.operation,first=stages[0]
  const task=g=>`<div class="op-task"><span class="op-code${g.optional?' bonus':''}">${g.code}</span>
    <div><strong>${esc(g.name)}</strong> <span class="op-type">${goalKinds[g.kind]} · ${g.seconds}s${g.optional?' · Bonus':''}${g.after?' · After '+'ABCD'[g.after-1]:''}</span>
    <p>${objectiveHint(g)}</p></div></div>`
  const required=first.goals.filter(g=>!g.optional).length
  const extra=stages.slice(1).map((s,i)=>`<span>${i+2}. ${esc(s.name)}${s.when==='always'?'':' *'}</span>`)
  return `<div class="op-orders-list">
    <div class="op-brief-title">${ico('flag',17)} ${esc(first.name)}${required>1?' · '+(first.mode==='any'?'Complete one':'Complete all'):''}</div>
    ${first.goals.map(task).join('')}
    ${extra.length?`<div class="op-next">${extra.join(' ')}${stages.some(s=>s.when!=='always')?'<span>* Conditional</span>':''}</div>`:''}
  </div>`
}
