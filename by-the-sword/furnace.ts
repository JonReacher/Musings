import {protectedPiece,salvageQuote} from './salvage'
import {confirmAction} from './pad-dialog'

import {materials,tiers,types,salvageMetal,level,skill,refiningCosts,type Shop} from './smithy'
import {forecast} from './shift'
import {refiningQuote} from './refining'
import {canStudy} from './metallurgy'
import './furnace.css'

type Action=(label:string,run:()=>void,enabled?:boolean,id?:string,cls?:string)=>string
type Icon=(i:number)=>string
export function amounts(rows:[string,string][]) {
  return '<div class="amounts">'+rows.map(([name,value])=>'<div><small>'+name+'</small>'+value+'</div>').join('')+'</div>'
}

export function furnaceFrame(s:Shop,title:string,body:string,action:Action,close:()=>void,notice:string) {
  return '<div class="furnace"><div class="furnaceHead">'+action('← Workshop',close,true,'shut')+
    '<h2>'+title+'</h2><div class="deskNav">Smithing '+level(s)+'</div></div>'+
    body+(notice?'<div role="status" id="notice">'+notice+'</div>':'')+'</div>'
}

export function refinery(s:Shop,i:number,icon:Icon,action:Action,select:(id:number)=>void,begin:(n:number)=>void,study?:()=>void) {
  const {recipe,stock,stamina,max,limits,yields}=refiningQuote(s,i)
  const {input:[a,n],output:[b,k],charcoal,energy,crude}=recipe
  const name=i===7?'Direct steel':materials[b]
  const total=(count:number)=>amounts([
    [materials[a],n*count+' / '+stock],
    ['Charcoal',charcoal?charcoal*count+' / '+s.stock[1]:'None'],
    ['Stamina',energy*count+' / '+stamina],
    ['Work time',forecast(s,30*count)]
  ])
  const output=(count:number)=>yields[count]+' '+materials[b]+(crude?' + '+count*crude+' Crude iron':'')
  const options=refiningCosts(s).map(({input:[from,x],output:[to,y],crude,min},index)=>
    action(icon(to)+'<span>'+(index===7?'Direct steel':materials[to])+'<em>'+x+' '+materials[from]+' → '+y+' '+materials[to]+
      (crude?' + '+crude+' Crude iron':'')+'</em></span>'+(skill(s)<min?'Smithing '+min:'›'),
      ()=>select(index),true,'ref'+index,index===i?'chosen':'recipe')).join('')
  const product=(id:number,count:number,caption:string)=>'<div><small>'+caption+'</small>'+icon(id)+count+' '+materials[id]+'</div>'
  const stockList=materials.map((material,id)=>
    '<div data-material="'+id+'" class="'+(id===a||id===1&&charcoal?'ingredient':'')+'">'+
    icon(id)+material+'<b>'+s.stock[id]+'</b></div>').join('')
  return '<div class="process"><h2>Refine '+name+'</h2>One batch'+
    '<div class="conversion">'+product(a,n,'Input')+'<span>⟶</span>'+product(b,k,'Output')+'</div>'+
    '<p>'+(crude?'Also returns '+crude+' Crude iron. ':'')+(max?(level(s)>=30?'No Smithing XP at this level.':'Trains Smithing to 30.') :'Limited by '+limits)+'</p>'+
    '<h3>Raw materials · In stock</h3><div class="rawStock">'+stockList+'</div></div>'+
    '<div class="processOptions"><div class="recipeHeading"><h3>Recipes</h3>'+
    (study&&canStudy(s)?action('Proof hearth →',study,true,'openHearth'):'')+'</div>'+options+'</div>'+
    '<div class="production">'+total(1)+action('Refine '+name,()=>quantity(name,max,limits,total,output,begin),max>0,'refineNow','produce')+'</div>'
}

function quantity(name:string,max:number,limits:string,total:(n:number)=>string,output:(n:number)=>string,begin:(n:number)=>void) {
  if(!max || document.querySelector('dialog[open]'))return
  const d=document.createElement('dialog')
  d.id='refineQuantity'
  d.setAttribute('aria-labelledby','batchTitle')
  d.innerHTML=`<h2 id="batchTitle">Refine ${name}</h2><label for="batchCount">How many batches?</label>
    <div class="counter"><button id="less" aria-label="Decrease">−</button>
    <input id="batchCount" type="number" min="1" max="${max}" step="1" value="1">
    <button id="more" aria-label="Increase">+</button><button id="maxBatch">Max · ${max}</button></div>
    <p>Limited by ${limits}</p><div id="quote" aria-live="polite"></div>
    <div class="row"><button autofocus id="cancelRefine">Cancel</button><button class="produce" id="confirmRefine"></button></div>`
  document.body.append(d)
  const input=d.querySelector('input')!
  const button=(id:string)=>d.querySelector<HTMLButtonElement>('#'+id)!
  const valid=()=>Number.isInteger(input.valueAsNumber)&&input.valueAsNumber>=1&&input.valueAsNumber<=max
  function display(){
    const n=input.valueAsNumber
    button('less').disabled=n<=1
    button('more').disabled=n>=max
    button('confirmRefine').disabled=!valid()
    button('confirmRefine').textContent=valid()?'Refine '+n+(n===1?' batch':' batches'):'Refine'
    d.querySelector('#quote')!.innerHTML=valid()?total(n)+'<p>Receive '+output(n)+'</p>':'Enter a whole number from 1 to '+max
  }
  const set=(n:number)=>{
    input.value=String(Math.min(max,Math.max(1,n||1)))
    display()
    if(document.activeElement===document.body)input.focus()
  }
  input.oninput=display
  button('less').onclick=()=>set(input.valueAsNumber-1)
  button('more').onclick=()=>set(input.valueAsNumber+1)
  button('maxBatch').onclick=()=>set(max)
  button('cancelRefine').onclick=()=>d.close()
  button('confirmRefine').onclick=()=>{
    if(!d.open||!valid())return
    d.close()
    begin(input.valueAsNumber)
  }
  d.onclose=()=>d.remove()
  display()
  d.showModal()
}

function safe(text:string) {
  const el=document.createElement('span')
  el.textContent=text
  return el.innerHTML
}

export function smelting(s:Shop,selected:Shop['items'],current:number,image:(item:any,large?:boolean)=>string,action:Action,begin:(items:Shop['items'])=>void){
  const {valid,energy,stamina,max,recovery}=salvageQuote(s,selected)
  const n=selected.length
  const title=(item:any,i:number)=>(item.honor?.name??item.name)+(item.id?' #'+item.id:' · No. '+(i+1))
  const options=s.items.map((item,i)=>{
    const checked=selected.includes(item)
    const reason=protectedPiece(s,item)||(!checked&&n>=max?(stamina<(n+1)*energy?'Need more stamina':'Need charcoal'):'')
    const equipped=item===s.equipped||item.id&&item.id===(s.equipped?.id??s.equipped)
    return '<label><input type="checkbox" id="smelt'+i+'" data-melt="'+i+'"'+(checked?' checked':'')+(reason?' disabled':'')+'>'+
      image(item)+'<span>'+safe(title(item,i))+'<em>'+(equipped?'Equipped · ':'')+(reason||'Tier '+tiers[item.tier-1]+' · 2 '+materials[salvageMetal(item)])+'</em></span></label>'
  }).join('')
  function preview(i:number){
    const item=s.items[i]
    if(!item)return '<h2>Empty rack</h2><p>Bring a weapon from Trade or the Forge.</p>'
    return '<h2>'+safe(title(item,i))+'</h2>'+types[item.type]+' · Tier '+tiers[item.tier-1]+
      '<div class="meltImage">'+image(item,true)+'</div><p>2 '+materials[salvageMetal(item)]+' · 1 charcoal · '+energy+' stamina · 45 min</p>'
  }
  function confirm(){
    const items=selected.slice()
    const names=items.map(item=>title(item,s.items.indexOf(item))).join(', ')
    confirmAction('Destroy '+names+'? Recover '+recovery+' for '+n+' charcoal, '+energy*n+' stamina and '+45*n+' min. This cannot be undone.',()=>begin(items))
  }
  const html='<div class="process"><div id="meltPreview">'+preview(current)+'</div>'+
    '<small>Each firing trains Smithing to 30. Discover fittings at 50, 70, 80 and 100.</small></div>'+
    '<div class="processOptions salvage"><h3>Weapons · '+n+' selected</h3>'+(options||'No weapons in stock')+'</div>'+
    '<div class="production">'+amounts([['Recovered',recovery||'—'],['Charcoal',n+' / '+s.stock[1]],['Stamina',n*energy+' / '+stamina],['Work time',forecast(s,n*45)]])+
    action(n?'Smelt '+n+(n===1?' weapon':' weapons'):'Select weapons',confirm,valid,'meltNow','produce')+'</div>'
  return {html,preview}
}
