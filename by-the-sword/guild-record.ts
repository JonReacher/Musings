import type { Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import { draw } from './discovery'
import { houseWork } from './identity'
import { names } from './marks'
import { sketch } from './sketchwork'

export type Call={
  day:number; through:number; town:Kingdom; no:number; witness:number
  studied?:number
}
export type School={
  began:number; letter:number; stamp:number
  study?:{day:number; ready:number; model?:number}
  graduate?:{day:number; path:'teacher'|'trader'; drawing?:{slot:number; part:number}; last?:number}
}
export type Proof={
  call:Call; day:number; id:number; marks:number[]; focus:number; tested:boolean
  exclusive?:number; school?:School
}
export type Guild={next:number; call?:Call; proofs:Proof[]}
export const entryFee=280, galleryFee=45, privilege=1850, endowment=5600
export const disciplines=['Form','Temper','Finish']
export const term=21, invitationDays=28
export const taughtBonus=12

// At the fair one question is public. The other judges keep their books
// shut until the open session. No roll is made on entry or on inspection.
export function panel(c:Career,call:Call) {
  const seed=c.customers!.seed
  const lead=Math.floor(draw(seed,call.day,6711)*3)
  const marks=disciplines.map((_,i)=>i===lead ?
    92+Math.floor(draw(seed,call.day,6712+i)*5) : 85+Math.floor(draw(seed,call.day,6712+i)*10))
  return {lead,marks}
}
export function verdict(c:Career,p:Proof) {
  const rival=panel(c,p.call).marks
  const margins=p.marks.map((v,i)=>v-rival[i])
  const weakest=margins.indexOf(Math.min(...margins))
  const margin=margins.reduce((n,v)=>n+v,0)+margins[p.focus]+(p.tested?3:0)
  return {rival,margins,margin,weakest,win:margin>=0 && margins[weakest]>=-12}
}

export function proven(c:Career,no?:number) {
  return no && c.house?.guild?.proofs.find(p=>p.call.no===no && verdict(c,p).win) || undefined
}
export function atSchool(c:Career,town:Kingdom) {
  return c.house?.guild?.proofs.find(p=>p.school && p.call.town===town)
}

// This is the guild's extra cash bid in silver. The design still has to
// come from this smith's hands. A shop using the model gets no privilege.
export function premium(c:Career,item:Piece) {
  if (!item.sketch || !item.id || item.m==null || houseWork(item) ||
    (item.quality!=='Fine' && item.quality!=='Masterwork')) return 0
  const proof=proven(c,item.sketch)
  if (!proof || sketch(c.shop!,item.sketch)?.type!==item.type) return 0
  return proof.exclusive ? Math.max(12,Math.round(item.value!*.16)) : Math.max(3,Math.round(item.value!*.04))
}
export function schoolEffect(c:Career,town:Kingdom,type:number) {
  const p=atSchool(c,town)
  if (!p || sketch(c.shop!,p.call.no)?.type!==type) return
  return p.school!.graduate?.path
}
export function letterDay(c:Career,p:Proof,began:number) {
  return began+term+Math.floor(draw(c.customers!.seed,p.day,6731)*14)
}
export function pupilStamp(c:Career,p:Proof) {
  const used=new Set([c.signature!.m,...(c.house?.guild?.proofs??[]).map(f=>f.school?.stamp)])
  let m=Math.floor(draw(c.customers!.seed,p.day,6732)*names.length)
  for(let i=0;i<names.length && used.has(m);i++) m=(m+1)%names.length
  return m
}

// A pupil is first introduced by their own letter. Their background also
// locates the school after the original sponsor has left the workshop.
export const pupils:Record<Kingdom,{name:string; letter:string; answer:string}>={
  Acworth:{name:'Bess',letter:'My mother set the millstones. She says a good wheel tells on you. I can hear the bump in mine once a turn.',answer:'I gave Mother the first one. She put it straight to work and that was all the ceremony I wanted.'},
  Wulfhamstead:{name:'Gytha',letter:'The dyers save me the pieces the size of my hand. I have bound one grip twelve ways. Would you show me how you finish the ends?',answer:'There was a queue round my bench for the scraps on the floor. I have started keeping them for the next class.'},
  Hrafnaburh:{name:'Arve',letter:'I chalked the whole length of the keel on the school wall. I want to leave a mark that lasts as long as our ships.',answer:'They let me put my stamp beside the shipwright’s on the new boat. Very small. You can see it from the water.'},
  Thornburh:{name:'Osgar',letter:'Father says he can tell whose guard it is from the shadow. I took a lamp to yours after supper. I am still here.',answer:'Father knew it was mine before he turned it over. He said I leave a little more room for the thumb.'},
  Thorncastel:{name:'Idis',letter:'My brother lost a head from a haft while trimming a yew. I want to know how the fit will hold when it dries.',answer:'We laid it up by the fire, your way. My brother tried to shake it loose until his arms gave out.'},
  Brackenford:{name:'Leofrun',letter:'I came up on the salt barge. The steersman paid my fare for sharpening his tools. My file is worn smooth.',answer:'The salt boat is back. I have a new file and the steersman insists I keep my fare.'},
  Stanburh:{name:'Wistan',letter:'The bells rattle the scale off the rafters here at noon. I am learning to hear what the iron says in between.',answer:'There is a note I used to miss. The new lad heard it straight away. I wish I had his ears.'},
  Oakhaven:{name:'Mildred',letter:'I cut a handle from the pear tree the storm put down. There is only wood for one. I want to get the fit right first time.',answer:'I set a young pear outside the door. You will know which bench to look for when you come through.'},
  Dunstanmere:{name:'Ebbe',letter:'If I use rushlight I can see a line I missed in daylight. If I work by daylight I can see another. Which one should I trust?',answer:'I put the bench at an angle to the window. It is a fine thing to know when to stop polishing.'},
  'Ashwold Keep':{name:'Elfric',letter:'Every morning I watch the watch change hands. The shorter guard spends half the walk shifting the weight about.',answer:'The little guard tried my work today. Walked the whole wall without moving his grip.'},
  'Bastards Haven':{name:'Svala',letter:'I have tied a row of samples to the end of the pier. In a week I shall know whose polish is worth the trouble.',answer:'I made the master at the pier a present. He asked me out to test it. I was sick the whole way home.'},
  Eorlstan:{name:'Winne',letter:'They sent me the sweepings from the goldsmiths. There is enough for a line round the stamp if I make no mistakes.',answer:'I left the gold off in the end. The lines stand better on their own. I have saved it in a thimble.'},
}
