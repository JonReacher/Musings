import {fresh} from './smithy'
import type {Career} from './career'
export const stations=['Refine','Smelt','Trade','Forge','Rest']
const key='makers-practice-v1', seen='makers-intro-v1'
export function training(career:Career){
 let active=false,backup:Career,stage=0,offered=false
 const shop=career.shop
 function swap(next:Career){
 Reflect.deleteProperty(shop,"lots");Reflect.deleteProperty(shop,"shift");Object.assign(shop,next.shop)
 Object.assign(career,next,{shop})}
 function read(){
 try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}}
 function remember(){
 try{localStorage.setItem(key,JSON.stringify({career,stage}));sessionStorage.setItem(key,'playing');return true}catch{return false}}
 function dismiss(){offered=true;try{localStorage.setItem(seen,'yes')}catch{}}
 function start(resume=false){
 if(active)return
 const prior=resume&&read()
 backup=structuredClone(career)
 active=true;stage=prior?prior.stage:0
 swap(prior?prior.career:{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:false,shop:fresh()})
 dismiss();remember()}
 function leave(){
 if(!active)return
 if(stage<8)remember()
 swap(backup);active=false
 try{sessionStorage.removeItem(key);if(stage===8)localStorage.removeItem(key)}catch{}}
 try{offered=!!localStorage.getItem(seen);if(sessionStorage.getItem(key)&&read())start(true)}catch{}
 const tasks=[
 [0,'ref0','Make charcoal','Select the hardwood recipe. Watch the clock as you work. Each batch spends stamina, adds charcoal to your supplies and earns Smithing XP.'],
 [1,'smelt0','Recover metal','Select the river watch relic. It leaves your inventory and gives you metal, experience and a new design.'],
 [3,'openTools','Earn your first silver','Open Tools, make ten nails and sell the batch for 3 silver. This lesson grants Smithing 5. Exit when done. In career, keep batches in stock for orders.'],
 [3,'stamp','Choose your signature','Select Choose your mark. Pick a symbol and trace the numbered points once. Future work will carry your signature.'],
 [3,'craft','Finish your first piece','For this lesson only, borrow Smithing 100. Open the forge, choose all four parts and forge a sword. Choose Commission to inspect it.'],
 [5,'inspect0','Inspect and deliver','Select Inspect to return to the finished piece. Choose a finish, then deliver it to Captain Mara.'],
 [2,'buy0','Buy supplies','Buy four hardwood for 3 silver. Compare your stock and remaining balance before you buy.'],
 [4,'sleep','End your shift','In career the bed also saves games. Rest advances wages and deadlines. This restores stamina and refreshes the free salvage at Trade.']
 ] as const
 function sync(){
 if(!active)return
 if(stage===0&&shop.stock[1])stage++
 if(stage===1&&shop.stock[4]>=2)stage++
 if(stage===2&&shop.practice&&career.silver>=3){shop.xp=Math.max(shop.xp,50);stage++}
 if(stage===3&&career.signature)stage++
 if(stage===4){shop.end=Math.max(4,shop.end);shop.xp=Math.max(1000,shop.xp)}
 if(stage===4&&shop.items.some(a=>a.id&&a.type===0))stage++
 if(stage===5&&career.count)stage++
 if(stage===6&&shop.stock[0]>=10)stage++
 if(stage===7&&shop.day>1)stage++
 }
 return {
 get active(){return active},get intro(){return !offered},get resumable(){return read()?.stage<8},
 get stage(){return stage},get task(){return tasks[stage]},get total(){return tasks.length},
 start,leave,dismiss,save(){sync();return remember()}
 }
}
