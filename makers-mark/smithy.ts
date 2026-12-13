// Fictional game economy. All values are abstract inventory units.
export const materials=['Hardwood','Charcoal','Iron ore','Crude iron','Wrought iron','Iron','Steel','Fine steel','Thamaskene steel']
export const types=['Sword','Axe','Polearm','Dagger','Mace']
export const slots=[['Blade','Guard','Grip','Pommel'],['Head','Shaft','Binding'],['Head','Shaft','Banner'],['Blade','Guard','Grip','Pommel'],['Crown','Shaft','Binding']]
export const patterns=['Plain','Reed','Hart','Gilded','Royal']
export const motifs=[...patterns,'Ash','Willow','Raven','Ember','Regent']
export const grade=(v:number)=>(v-1)%5+1
export function migrate(s:Shop){
 while(s.parts.length<slots.length)s.parts.push(slots[s.parts.length].map(()=>[1]))
 return s}
export const perks=[[10,'Charcoal Burner','Extra charcoal each batch'],[25,'Steel Maker','Direct steel recipe with crude iron returned'],[50,'Fine Work','+10% fine chance within skill'],[75,'Curious Smith','Double discovery chance'],[100,'Thamaskene','Refine the highest grade'],[125,'Practical Refiner & Smelter','Half stamina for both tasks']]
export function fresh(){
 return {day:1,stamina:100,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:false,assistant:false,energy:100,helperXP:0,
 parts:slots.map(row=>row.map(()=>[1])),items:[{type:0,tier:2,name:'River watch relic'},{type:1,tier:2,name:'Abandoned axe'}] as any[],equipped:null as any,serial:0}
}
export type Shop=ReturnType<typeof fresh>
export const limit=(s:Shop)=>25+s.end*25
export const level=(s:Shop)=>Math.min(limit(s),Math.floor(s.xp/10))
export const points=(s:Shop)=>2+Math.floor(level(s)/15)-s.end
export const ready=(s:Shop)=>s.practice>0&&level(s)>=5
export const skill=(s:Shop)=>s.assistant?Math.floor(s.helperXP/10):level(s)
export const stamina=(s:Shop)=>s.assistant?s.energy:s.stamina
export const cost=(s:Shop,n:number)=>skill(s)>=125?n/2:n
export function spend(s:Shop,n:number,base:number,main=false){
 if(s.assistant&&!main){
 if(s.energy<n)return ''
 s.energy-=n;s.helperXP+=base
 return 'Mira +'+base+' XP'}
 if(s.stamina<n)return ''
 const gain=Math.min(limit(s)*10-s.xp,Math.round(base*(1+s.end*.1)))
 s.stamina-=n;s.xp+=gain
 return '+'+gain+' Smithing XP'}
export function recipes(s:Shop){
 const l=skill(s)
 return [
 [[0,2],[1,l>=10?4:3],0],
 [[2,1],[3,2],0],
 [[3,2],[4,2],0],
 [[4,2],[5,2],0],
 [[5,2],[6,2],10],
 [[6,2],[7,2],40],
 [[7,2],[8,2],100],
 [[5,1],[6,1],25]] as [number[],number[],number][]}
export function refine(s:Shop,i:number){
 const [[a,n],[b,k],min]=recipes(s)[i]
 if(skill(s)<min||s.stock[a]<n||(i&&!s.stock[1]))return ''
 const result=spend(s,cost(s,10),10+i*2)
 if(!result)return ''
 s.stock[a]-=n;s.stock[b]+=k;if(i)s.stock[1]--;if(i===7)s.stock[3]++
 return result+' · +'+k+' '+materials[b]+(i===7?' · +1 Crude iron':'')}
export function take(s:Shop,i:number){
 const [item]=s.items.splice(i,1)
 if(item===s.equipped||item.id&&item.id===s.equipped)s.equipped=null
 return item}
export function smelt(s:Shop,i:number){
 const item=s.items[i]
 if(!item||!s.stock[1])return ''
 let result=spend(s,cost(s,16),14+item.tier*4)
 if(!result)return ''
 take(s,i);s.stock[1]--
 const mat=item.id?item.tier+3:Math.max(4,item.tier+2)
 s.stock[mat]+=2;result+=' · +2 '+materials[mat]
 const pool=s.parts[item.type]
 function learn(){
 const candidates=pool.flatMap((row,j)=>patterns.map((_,k)=>[j,k+1]).filter(([,v])=>!row.includes(v)))
 if(!candidates.length)return ''
 const low=Math.min(...candidates.map(a=>a[1]))
 const options=candidates.filter(a=>a[1]<=Math.max(low,item.tier))
 const [j,v]=options[Math.floor(Math.random()*options.length)]
 pool[j].push(v);pool[j].sort()
 return ' · Learned '+patterns[v-1]+' '+types[item.type]+' '+slots[item.type][j]}
 if(item.tier>1)result+=learn()
 if(Math.random()<(skill(s)>=75?.4:.2))result+=learn()
 return result}
export function design(t:number,p:number[]){
 const tier=Math.max(...p.map(grade)),d=tier*10,[b,g,h,a=1]=p.map(v=>grade(v)+(v>5?.5:0))
 return {tier,d,mat:tier+3,stats:[12+t*3+b*5,48+g*3+h-b,36+h*4+a,45+t*19+b*4+g,(1+(b+g+t)*.15).toFixed(2),28+a*3+h*2+g]}
}
export function forge(s:Shop,t:number,p:number[],stamp:any){
 const {tier,d,mat,stats}=design(t,p),l=level(s)
 if(!ready(s)||!s.stock[1]||s.stock[mat]<2||p.length!==slots[t].length||!p.every((x,i)=>motifs[x-1]&&s.parts[t][i].includes(grade(x)))||!stamp)return ''
 const result=spend(s,30,28+tier*7,true)
 if(!result)return ''
 s.stock[1]--;s.stock[mat]-=2
 const quality=l<d?'Rough':Math.random()<(l>=50?.15:.05)?'Fine':l<25?'Common':l<60?'Fine workmanship':'Masterwork'
 const wear=quality==='Fine'?.05:Math.min(1,Math.max(0,(28-l)/28,(d-l)*.08))
 const value=Math.floor((12+tier*5)*(quality==='Rough'?.6:quality==='Common'?1:1.5))
 s.items.unshift({id:++s.serial,type:t,tier,name:quality+' '+types[t],quality,wear,value,stats,parts:[...p],...stamp})
 return result}
