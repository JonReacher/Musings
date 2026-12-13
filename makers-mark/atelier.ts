import {work,duration,busy} from './shift'
import {types,slots,materials,forge,design,fresh,motifs,grade,level,ready,take,migrate} from './smithy'
import './atelier.css'
const $=id=>document.getElementById(id) as any
const roman=['I','II','III','IV','V']
const key='makers-free-forge-1'
const simple=t=>slots[t].map(()=>1)
const sample=(type,parts=simple(type))=>({type,parts,m:16})
function sandbox(){
 const s=fresh()
 s.practice=1;s.xp=650;s.items=[];s.stock.fill(24)
 s.parts.forEach(set=>set.forEach(row=>row.push(2,3,4,5)))
 return {shop:s,silver:0,signature:{m:3,initials:'RG'}}}
function resource(i){
 const color=['#a8794b','#424140','#8c6350','#6c6053','#948478','#aaa9a4','#b6c2cb','#fce4b6','#d7ccf5'][i]
 return '<svg viewBox="0 0 60 36" width="47"><g fill="'+color+'">'+(i===0?
 '<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':
 i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':
 '<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+'</g></svg>'}
export function atelier(state,save,preview,photo,home,inspect,tone,reset){
 let free
 try{free=JSON.parse(localStorage.getItem(key))}catch{}
 free??=sandbox()
 const root=$('atelier'),stage=document.querySelector('section'),main=document.querySelector('main')
 let demo=false,stock=false,t=0,j=0,idx=0,filter=0,msg='',plans=types.map((_,i)=>simple(i))
 const player=()=>demo?free:state
 function persist(){
 if(!demo)return save()
 try{localStorage.setItem(key,JSON.stringify(free))}catch{msg='Session only · storage unavailable'}}
 function close(){
 if(root.hidden)return
 window.scrollTo(0,0);stage.style.visibility="";root.hidden=true;main.prepend(stage);$('parts').hidden=false
 $('bench').classList.add('active');$('free').classList.remove('active')
 document.body.classList.remove('designing')
 }
 const image=(item,slot=-1)=>'<img alt="" src="'+photo(item,slot)+'">'
 function open(test=true,items=false){
 if(demo!==test){plans=types.map((_,i)=>simple(i));t=j=0}
 demo=test;stock=items;idx=filter=0;msg=''
 migrate(player().shop)
 document.exitPointerLock?.()
 $('shop').hidden=true;main.hidden=true;root.hidden=false
 document.body.classList.add('designing');window.scrollTo(0,0)
 $('bench').classList.remove('active');$('free').classList.add('active')
 $('display').prepend(stage);$('parts').hidden=true
 reset();render()}
 function render(){
 const user=player(),s=user.shop,p=plans[t],d=design(t,p),l=level(s)
 const item=s.items[idx],piece=stock?item:{...sample(t,p),...user.signature}
 const locked=p.some((v,i)=>!s.parts[t][i].includes(grade(v)))
 const reason=!demo&&$('shop').dataset.station!=='3'?'Visit Forge to craft':!ready(s)?'Make nails and reach Smithing 5':!user.signature?'Choose a mark at the Forge':locked?'Learn this tier at Smelt':s.stamina<30?'Rest to recover stamina':!s.stock[1]?'Need charcoal':s.stock[d.mat]<2?'Need 2 '+materials[d.mat]:''
 $('aTop').innerHTML='<div><small>'+(demo?'Free Forge · Separate save':'River Gate · Career')+'</small><strong>'+user.silver+' silver</strong><span>'+s.stamina+' stamina</span></div><div><button id="blueprint" class="'+(!stock?'lit':'')+'">Design</button><button id="stock" class="'+(stock?'lit':'')+'">Stock · '+s.items.length+'</button><button id="leave">Exit ×</button></div>'
 $('families').innerHTML=types.map((n,i)=>'<button data-family="'+i+'" class="'+(!stock&&t===i?'lit':'')+'">'+image(sample(i))+'<span>'+n+'</span></button>').join('')
 $('captionA').innerHTML='<small>'+(stock?(item?'In stock · Tier '+roman[item.tier-1]:'Stockroom'):'Design study · Tier '+roman[d.tier-1])+'</small><h2>'+(stock?item?.name||'Empty rack':motifs[p[0]-1]+' '+types[t])+'</h2>'
 $('stores').innerHTML=materials.map((n,i)=>{
 const cost=stock?0:i===1?1:i===d.mat?2:0
 return '<div class="'+(cost?(s.stock[i]<cost?'short':'used'):'')+'">'+resource(i)+'<b>'+s.stock[i]+(cost?' <em>−'+cost+'</em>':'')+'</b><span>'+n+'</span></div>'}).join('')
 const parts=piece?.parts||simple(piece?.type||0)
 const stats=stock?item?.stats:d.stats
 const list=$('catalog'),old=list.scrollTop
 const row=slots[t]
 list.innerHTML=stock?
 '<div class="eyebrow">Workshop inventory <span>'+s.items.length+' pieces</span></div>'+
 (s.items.map((a,i)=>'<button class="stockRow '+(i===idx?'lit':'')+'" data-stock="'+i+'">'+image(a)+'<div>'+a.name+'<span>Tier '+roman[a.tier-1]+(a.id?' · № '+a.id:' · Salvage')+'</span></div><b>'+(a.value||5)+' silver</b></button>').join('')||'<p>Your rack is empty. Forge a piece to put it up for sale.</p>'):
 '<div class="eyebrow">Choose a part <span>'+row.length+' parts</span></div><div class="slotbar">'+row.map((n,i)=>'<button data-slot="'+i+'" class="'+(j===i?'lit':'')+'">'+n+'<span>'+motifs[p[i]-1]+'</span></button>').join('')+'</div>'+
 '<div class="tierbar">'+['All',...roman].map((label,i)=>'<button data-tier="'+i+'" class="'+(filter===i?'lit':'')+'">'+label+'</button>').join('')+'</div>'+
 '<div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(v=>!filter||grade(v)===filter).map(v=>{
 const q=simple(t);q[j]=v
 const learnt=s.parts[t][j].includes(grade(v))
 return '<button class="'+(p[j]===v?'lit':'')+'" data-pattern="'+v+'" aria-label="'+motifs[v-1]+' '+row[j]+(learnt?'':' locked')+'"><i>'+roman[grade(v)-1]+'</i>'+image(sample(t,q),j)+'<span>'+motifs[v-1]+(learnt?'':' · Locked')+'</span></button>'}).join('')+'</div>'
 list.innerHTML+=(stock&&item?.parts?'<p>'+parts.map((v,i)=>motifs[v-1]+' '+slots[item.type][i]).join(' · ')+'</p>':'')+(stats?
 '<div class="eyebrow">'+(stock?'Appraisal':'Smithing '+l+' / Difficulty '+d.d)+'<span>'+(stock?item.quality:l<d.d?'Rough finish':l>=50?'15% fine chance':'5% fine chance')+'</span></div><div class="ratings">'+['Damage','Speed','Handling','Length','Weight','Balance'].map((n,i)=>'<div>'+n+' <b>'+Number((+stats[i]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*stats[i]/[65,75,70,150,4,70][i])+'%"></div></div></div>').join('')+'</div>':'')
 list.scrollTop=old
 $('purchase').innerHTML='<div role="status">'+(msg||(!stock?(reason||'2 '+materials[d.mat]+' · 1 charcoal · 30 stamina'):item?'After sale · '+(user.silver+(item.value||5))+' silver':'Choose Design to begin'))+'</div>'+
 (stock?item?'<div class="sale">'+(item.id&&item.type===0&&!demo?'<button id="commission">Commission</button>':'')+'<button id="sellA">Sell · '+(item.value||5)+' silver</button></div>':'<button id="newA">New design</button>':'<button id="makeA" '+(reason?'disabled':'')+'>Forge '+types[t]+' · '+duration(s,5+(d.tier-1)*1.25)+'s</button>')+
 (demo?'<button id="refill">Replenish practice supplies & stamina</button>':'')
 stage.style.visibility=piece?'visible':'hidden'
 preview(piece||sample(t))
 }
 root.addEventListener('click',e=>{
 const b=(e.target as HTMLElement).closest('button')
 if(!b||b.closest('section'))return
 const a=b.dataset,s=player().shop
 msg=''
 if(b.id==='leave'){home();return}
 if(b.id==='commission'){const item=s.items[idx];close();inspect(item);return}
 if(b.id==='blueprint'||b.id==='newA')stock=false
 if(b.id==='stock'){idx=0;stock=true}
 if(a.family!=null){t=+a.family;filter=j=0;stock=false}
 if(a.slot!=null){j=+a.slot;filter=0}
 if(a.pattern!=null)plans[t][j]=+a.pattern
 if(a.tier!=null)filter=+a.tier
 if(a.stock!=null)idx=+a.stock
 if(b.id==='makeA'){
 const seconds=duration(s,5+(design(t,plans[t]).tier-1)*1.25)
 work(s,types[t],seconds,tone,()=>{
 const gain=forge(s,t,plans[t],player().signature)
 if(!gain)return
 stock=true;idx=0;msg=s.items[0].name+' · Added to stock · '+gain;tone(620);persist();reset();render()});return}
 if(b.id==='sellA'&&s.items[idx]){
 const item=take(s,idx);player().silver+=item.value||5
 msg='Sold '+item.name+' · +'+(item.value||5)+' silver';idx=Math.max(0,Math.min(idx,s.items.length-1));tone(800);persist()}
 if(b.id==='refill'&&demo){s.stock.fill(24);s.stamina=100;msg='Practice supplies restored';persist()}
 if(a.pattern==null&&a.tier==null)$('catalog').scrollTop=0
 if(stock&&['makeA','stock'].includes(b.id)&&window.innerWidth<=800)window.scrollTo(0,0)
 if(a.family!=null||a.stock!=null||['stock','makeA','sellA','blueprint','newA'].includes(b.id))reset()
 render()})
 document.addEventListener('keydown',e=>{if(!busy&&!root.hidden&&e.key==='Escape'&&!document.querySelector('dialog').open)home()})
 return {open,close,image,refresh(){if(!root.hidden&&!demo)render()}}
}
