import { practice } from './identity'
import { knows, learn, draw } from './discovery'
import {designLevels,smithingLevel,smithingXP} from './progression'
import {creditLessons,spareStamina,spareStock} from './opening'
import {reserved, type WeaponSet} from './sets'
import {barsPerBillet,billet,bundles} from './billets'
import {partName} from './partNames'
import {charcoalBatch,knifeType,need,ranks,value} from './craft'
// Fictional game economy. All values are abstract inventory units.
export const materials=['Hardwood','Charcoal','Iron ore','Crude iron','Wrought iron','Iron','Steel','Fine steel','Thamaskene steel']
export const types=['Sword','Axe','Polearm','Dagger','Mace','Knife']
export const slots=[['Blade','Guard','Grip','Pommel'],['Head','Shaft','Binding'],['Head','Shaft','Banner'],['Blade','Guard','Grip','Pommel'],['Crown','Shaft','Binding'],['Blade','Guard','Grip','Pommel']]
export const tiers=['I','II','III','IV','V']
export const grade=(v:number)=>(v-1)%5+1
export function migrate(s:Shop){
 if(!s.xpCurve){
   // Keep the level, partial progress and every previously learnt fitting.
   const old=Math.floor(s.xp/10)
   s.xp=smithingXP(old)+Math.floor((s.xp%10)*(smithingXP(old+1)-smithingXP(old))/10)
   s.xpCurve=1
   s.legacyDesigns=s.parts.some(family=>family.some(slot=>slot.some(t=>t>1)))
   s.handForged=0
 }
 const a=s.apprentice
 if(a?.firstLightDelivered)s.independent??={}
 // A pre-credit smith who already reached dagger skill by local trade
 // keeps access, including when returning to a paid reservation.
 if(a?.nellVisit===0&&!a.lessonCredit&&level(s)>=10)delete a.nellVisit
 creditLessons(s)
 if(a?.training==='sleepFuel')a.training='fuel'
 if(a?.training==='sleepHeat')a.training='quench'
 while(s.parts.length<slots.length)s.parts.push(slots[s.parts.length].map(()=>[1]))
 s.serial=Math.max(s.serial??0,...s.items.map(a=>a.id||0))
 s.pending??=[]
 return s}
export const thamaskeneSkill=100
export const perks: [number,string,string][]=[[10,'Charcoal Burner','Extra charcoal each batch'],[25,'Steel Maker','Direct steel recipe with crude iron returned'],[50,'Journeyman','Mace work becomes possible'],[75,'Curious Smith','Double discovery chance'],[thamaskeneSkill,'Thamaskene','Refine the highest grade'],[125,'Practical Refiner & Smelter','Half stamina for both tasks']]
export function fresh(){
 return {pending:[] as import("./workpiece").Workpiece[],day:1,stamina:120,xp:0,xpCurve:1,handForged:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,helper:false,assistant:false,energy:100,helperXP:0,
 parts:slots.map(row=>row.map(()=>[1])),items:[{type:0,tier:2,name:'River watch relic'},{type:1,tier:2,name:'Abandoned axe'}] as any[],equipped:null as any,serial:0}
}
export type Shop=ReturnType<typeof fresh> & {
 grounds?:import('./works').Grounds
 guildStaff?:import('./guild-staff').GuildStaff
 commerce?:import('./commerce').Commerce
 metallurgy?:import('./metallurgy').Metallurgy
 identity?:import('./identity').Identity
 discovery?:import('./discovery').Discovery
 pressure?:import('./merchant').Pressure
 priorStanding?:number
 legacyDesigns?:boolean
 standingWeek?:{week:number; earned:Record<string,number>}
 seasons?: import('./seasons').Campaign[]
 financing?: import('./venture').Financing
 apprentice?: import('./apprenticeship').Apprenticeship
 independent?: import('./apprenticeship').Independent
 sketches?:import('./sketchwork').Sketch[]
 patterns?: import('./specialists').Pattern[]
 sets?: WeaponSet[]
 setSerial?: number
 lots?: number[][]
 billets?: Record<string, number>
 blackfen?: { day:number; collectedWeek?:number }
 woolfordStock?: import('./supplies').WeeklyStock
 market?: import('./supplies').WeeklyStock
 shift?: ReturnType<typeof import('./shift').init>
 held?: import('./workpiece').Workpiece[][]
 forgeOrder?: string | null
}
export const limit=(s:Shop)=>25+s.end*25
export const level=(s:Shop)=>Math.min(limit(s),s.xpCurve?smithingLevel(s.xp):Math.floor(s.xp/10))
export const points=(s:Shop)=>2+Math.floor(level(s)/15)-s.end
export const ready=(s:Shop)=>(!!s.independent||s.practice>0)&&level(s)>=5
export const skill=(s:Shop)=>s.assistant?Math.floor(s.helperXP/10):level(s)
export const stamina=(s:Shop)=>s.assistant?s.energy:s.stamina
export const cost=(s:Shop,n:number)=>skill(s)>=125?n/2:n
export function spend(s:Shop,n:number,base:number,main=false,ceiling=Infinity){
 if(s.assistant&&!main){
 if(s.energy<n)return ''
 s.energy-=n;s.helperXP+=base
 return 'Mira +'+base+' XP'}
 if(s.stamina<n)return ''
 const gain=Math.max(0,Math.min(smithingXP(Math.min(limit(s),ceiling))-s.xp,Math.round(base*.5*(1+s.end*.1))))
 s.stamina-=n;s.xp+=gain
 return gain?'+'+gain+' Smithing XP':level(s)>=ceiling?'Mastered · No XP':'Raise Endurance for more XP'}
export function recipes(s:Shop){
 const l=skill(s)
 return [
 [[0,charcoalBatch.wood],[1,l>=10?4:3],0],
 [[2,1],[3,2],0],
 [[3,2],[4,2],0],
 [[4,2],[5,2],0],
 [[5,2],[6,2],10],
 [[6,2],[7,2],40],
 [[7,2],[8,2],thamaskeneSkill],
 [[5,1],[6,1],25]] as [number[],number[],number][]}
export function refiningCosts(s:Shop){
 return recipes(s).map(([input,output,min],i)=>({
   input,output,min,energy:cost(s,i===0?charcoalBatch.energy:10),charcoal:i===0?0:1,crude:i===7?1:0,
 }))
}
export function canRefine(s:Shop,recipe:ReturnType<typeof refiningCosts>[number]){
 const {input:[a,n],min,energy,charcoal}=recipe
 const assigned=a===0 && s.apprentice?.training==='charcoal'
 return skill(s)>=min && s.stock[1]>=charcoal &&
   (assigned?s.stock[a]:spareStock(s,a))>=n &&
   (assigned||s.assistant?stamina(s):spareStamina(s))>=energy
}
export function refine(s:Shop,i:number){
 const recipe=refiningCosts(s)[i]
 if(!canRefine(s,recipe))return ''
 const {input:[a,n],output:[b,k],min,energy,charcoal,crude}=recipe
 const result=spend(s,energy,10+i*2,false,30)
 if(!result)return ''
 s.stock[a]-=n;s.stock[b]+=k;s.stock[1]-=charcoal;s.stock[3]+=crude
 return result+' · +'+k+' '+materials[b]+(crude?' · +'+crude+' Crude iron':'')}
export function take(s:Shop,i:number){
 if(!s.items[i]||s.items[i].returnDeal||reserved(s,s.items[i].id))return null
 const [item]=s.items.splice(i,1)
 if(item===s.equipped||item.id&&item.id===(s.equipped?.id??s.equipped))s.equipped=null
 return item}
export const salvageMetal=(item:{tier:number,id?:number})=>item.id?item.tier+3:Math.max(4,item.tier+2)
export function smelt(s:Shop,i:number){
 const item=s.items[i]
 if(!item||item.returnDeal||reserved(s,item.id)||!s.stock[1]||(!s.assistant&&spareStamina(s)<cost(s,16)))return ''
 let result=spend(s,cost(s,16),14+item.tier*4,false,30)
 if(!result)return ''
 take(s,i);s.stock[1]--
 const mat=salvageMetal(item)
 s.stock[mat]+=2;result+=' · +2 '+materials[mat]
 const book=s.discovery
 const attempt=book ? ++book.studies : 0
 const roll=(stream:number)=>book ? draw(book.seed,attempt,stream) : Math.random()
 function study(stream:number){
   // Only ordinary drawings can be inferred from dismantling. The finest
   // paired styles are taught in person or entrusted with a commission.
   const candidates=s.parts[item.type].flatMap((_,slot)=>[2,3,4,5].filter(v=>
     !knows(s,item.type,slot,v)&&level(s)>=designLevels[v]).map(part=>({slot,part})))
   if(!candidates.length)return ''
   const low=Math.min(...candidates.map(a=>a.part))
   const options=candidates.filter(a=>a.part<=Math.max(low,item.tier))
   const {slot,part}=options[Math.floor(roll(stream)*options.length)]
   learn(s,item.type,slot,part,'Smelt · '+(item.id?'studied #'+item.id:'salvage'))
   return ' · Learned '+partName(item.type,slot,part)+' '+types[item.type]+' '+slots[item.type][slot]
 }
 if(item.tier>1)result+=study(32)
 if(roll(33)<(skill(s)>=75?.4:.2))result+=study(34)
 return result}
// Indexed by weapon family, like types and slots. A named billet covers
// two bars of a single Tier I piece. The rest comes from ordinary stock.
const barsByFamily=[4,3,2,2,3,2]
export function forgeCost(type:number,tier:number,useBillet=false){
 const bars=barsByFamily[type]
 return {
   mat:tier+3, bars:bars-(useBillet && tier===1 ? barsPerBillet : 0),
   charcoal:1, energy:bars*20+(tier-1)*10,
 }
}
export function design(t:number,p:number[],source?:string){
 const tier=Math.max(...p.map(grade)),d=need(t,tier),[b,g,h,a=1]=p.map(v=>grade(v)+(v>5?.5:0))
 // The appended knife ID is unrelated to weapon size. Keep its shorter
 // length and lighter weight separate from the original family ratings.
 const size=t===knifeType?-1:t
 return {tier,d,...forgeCost(t,tier,!!source),stats:[12+size*3+b*5,48+g*3+h-b,36+h*4+a,45+size*19+b*4+g,(1+(b+g+size)*.15).toFixed(2),28+a*3+h*2+g]}
}
export function forgeLevel(s:Shop,type:number,tier:number){
 return Math.max(need(type,tier),s.legacyDesigns?0:designLevels[tier])
}
export function canForge(s:Shop,t:number,p:number[],stamp:any,count:number,source?:string){
 if(!slots[t]||!Number.isInteger(count)||count<1||count>5||s.pending.length)return false
 const {tier,mat,bars,charcoal,energy}=design(t,p,source)
 return !!stamp&&ready(s)&&level(s)>=forgeLevel(s,t,tier)&&spareStamina(s)>=(energy-practice(s,t))*count&&
 s.stock[1]>=charcoal*count&&s.stock[mat]>=bars*count&&
 (!source || (billet(source)?.material===mat&&bundles(s,source)>=count))&&
 p.length===slots[t].length&&p.every((x,i)=>partName(t,i,x)&&knows(s,t,i,x))}
export function finishedItem(t:number,p:number[],stamp:any,q:number,factor:number){
 const {tier,stats}=design(t,p)
 const quality=ranks[q],wear=Math.min(1,[.88,.43,.14,.03][q]+(1-factor)*.25)
 const price=Math.round(value(t,tier,q)*factor)
 return {type:t,tier,name:quality+' '+types[t],quality,wear,value:price,stats,parts:[...p],...stamp}}
