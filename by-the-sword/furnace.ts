import {materials,level,skill,refiningCosts,type Shop} from './smithy'
import {forecast} from './shift'
import {refiningQuote} from './refining'
import './furnace.css'

type Action=(label:string,run:()=>void,enabled?:boolean,id?:string,cls?:string)=>string
type Icon=(i:number)=>string
export function amounts(rows:[string,string][]) {
  return '<div class="amounts">'+rows.map(([name,value])=>'<div><small>'+name+'</small>'+value+'</div>').join('')+'</div>'
}

export function furnaceFrame(s:Shop,title:string,body:string,action:Action,overview:()=>void,close:()=>void,notice:string) {
  return '<div class="furnace"><div class="furnaceHead">'+action('← Workshop',close,true,'shut')+
    '<h2>'+title+'</h2><div class="deskNav">'+action('Overview',overview,true,'overview')+'Smithing '+level(s)+'</div></div>'+
    body+(notice?'<div role="status" id="notice">'+notice+'</div>':'')+'</div>'
}

export function refinery(s:Shop,i:number,icon:Icon,action:Action,select:(id:number)=>void,begin:(n:number)=>void) {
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
  return '<div class="process"><h2>Refine '+name+'</h2>One batch'+
    '<div class="conversion">'+product(a,n,'Input')+'<span>⟶</span>'+product(b,k,'Output')+'</div>'+
    '<p>'+(crude?'Also returns '+crude+' Crude iron. ':'')+(max?(level(s)>=30?'No Smithing XP at this level.':'Trains Smithing to 30.'):'Limited by '+limits)+'</p></div>'+
    '<div class="processOptions"><h3>Recipes</h3>'+options+'</div>'+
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
