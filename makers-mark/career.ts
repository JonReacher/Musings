export const saveVersion=13
import {claimItem,changeReputation,river,type OrderRef,type Shipment} from './transactions'
const patrons=['mara','nera','iven','iven','sella','roan','enid','steward','edric','fen','mara','merel','orren','asa','enid','roan']
export function evaluatePatron(job,item){
 return {accepted:!job.locked&&item.type===0&&!!item.id,bonus:job.finish===item.f?5:0}
}
export const ranks=[
 {name:'Apprentice',skill:0,marks:[16,17,18]},
 {name:'Journeyman',skill:3,marks:[3,5,8,10,11]},
 {name:'Artisan',skill:8,marks:[0,1,6,7,12,14]},
 {name:'Master',skill:15,marks:[2,4,9,13,15]}
]
export const rankAt=(skill:number)=>ranks.filter(r=>skill>=r.skill).length-1

// Each customer remembers the previous introduction.
const letters=[
 ['Last Crossing','Captain Mara',2,'My brother is retiring from the river guard. I’d like to give him something that reminds him of the water.','He turned it over twice to find your mark. I told him whose it was.'],
 ['The Watch Bell','Warden Nera',1,'Mara sent me. Our bell keeper has stood the night watch for forty winters. I want a piece as dark as his sky.','He wants your sign sketched into the watch book. A little immortality for you both.'],
 ['First Light','Quartermaster Iven',0,'The river guard speaks well of you. Give our standard bearer something as bright as the first frost.','I have written your name in the garrison ledger. The next order is yours.'],
 ['Tide Line','Quartermaster Iven',2,'Another favor. The fleet is coming home. Can you capture the color of mist on the estuary?','The admiral asked where she might find you. Expect a letter under blue wax.'],
 ['A Quiet Sea','Admiral Sella',1,'I saw your work on the quay. I need a gift for a friend who sailed by starlight.','Your work will cross the sea tonight. I have kept an impression of your seal.'],
 ['The Winter Hall','Guildmaster Roan',0,'The admiral has nominated you for our winter exhibition. Send a piece that will catch the light of a hundred candles.','Three patrons asked for your address. One wore the royal livery.'],
 ['The Orchard','Lady Enid',2,'I saw your work at the guild. I want the soft gray of the orchard where my sister and I played.','My sister knew the place at once. She will take it to court in spring.'],
 ['Vigil','Royal Steward',1,'The king noticed your mark at supper. His household requests a piece in the colors of the midnight vigil.','His Majesty kept the case open long after the household retired.'],
 ['The King’s Oath','King Edric',0,'A river captain told me where your story began. Bring me a piece bright enough for the oath hall. Let it bear your sign.','I have seen this sign in the watch book. Now it stands beside my name in the royal register.'],
 ['Salt and Silver','Harbormaster Fen',0,'The lighthouse keepers pooled their wages for a retirement gift. Could you give it the shine of their beacon?','The old keeper held it up to the lamp. For a moment there were two lights in the tower.'],
 ['The Reed Beds','Captain Mara',2,'My brother sent his thanks. Now my daughter takes the river oath. Can you echo the gray reeds of her childhood?','She asked to see both marks side by side. She wants to learn your trade one day.'],
 ['The Long Road','Envoy Merel',1,'I leave by moonrise. A dark blue finish would suit the colors of the northern court.','The border lord knew your shop by reputation. He asked for a letter of introduction.'],
 ['The Mirror Hall','Chancellor Orren',0,'We have rebuilt the hall after the floods. Give us something that reflects the silver of the windows.','The townsfolk voted to put your work at the entrance.'],
 ['Morning Ferry','Ferryman Asa',2,'They say you take orders from common folk too. My father wants a keepsake the color of the river fog.','He kept making excuses to show the passengers. Nobody minded the delay.'],
 ['The Eclipse','Lady Enid',1,'A gift for the astronomer who taught me the names of the stars. Something deep as the night between them.','She sent me a chart of the heavens with a little sketch of your seal in the margin.'],
 ['Snowfall','Guildmaster Roan',0,'The apprentices are studying reflections this winter. Show them how bright a piece can be.','One young smith stayed until closing time to sketch it. I remember you doing the same.']
] as const
const thresholds=[0,1,2,3,5,7,10,14,20,2,0,8,12,0,10,7]
export function commission(count:number,skill:number,royal=false,renown=0){
 const index=count<8?count:skill>=15&&!royal?8:9+(count-8-Number(royal))%7
 const required=thresholds[index]
 const ref:OrderRef={patronId:patrons[index],orderId:'letter-'+count,regionId:river}
 if(renown<required)return {...ref,locked:true,required,title:'Patron introduction',client:'',finish:0,brief:'',reply:'',fee:0}
 const [title,client,finish,brief,reply]=letters[index]
 return {...ref,locked:false,required,title,client,finish,brief,reply,fee:15+rankAt(skill)*10}
}
export type Signature={m:number,initials:string}
export type Piece=Signature & Partial<OrderRef> & {f:number,title?:string,client?:string,paid?:number,gain?:number}
export type Career={regions?:Record<string,number>,shipments?:Shipment[],version?:number,shop?:import("./smithy").Shop,signature:Signature|null,skill:number,silver:number,count:number,royal:boolean,archive:Piece[],finish:number}
export function deliver(state:Career,trial:boolean,item:any){
 const job=commission(state.count,state.skill,state.royal,(state.shop as any)?.shift?.rep??0)
 if(job.locked)throw Error('Insufficient renown')
 if(!state.signature)throw Error('Choose a signature first')
 const verdict=evaluatePatron(job,{...item,f:state.finish})
 if(!verdict.accepted)throw Error('Ineligible piece')
 if(!state.shop?.items.includes(item)||!claimItem(state.shop,item.id))throw Error('Piece is no longer in stock')
 changeReputation(state,job.regionId,1)
 const paid=job.fee+verdict.bonus+(item.value||0)
 const gain=trial?2:1
 const piece={...state.signature,...structuredClone(item),orderId:job.orderId,patronId:job.patronId,regionId:job.regionId,f:state.finish,title:job.title,client:job.client,paid,gain}
 return {...state,royal:state.royal||job.client==="King Edric",skill:state.skill+gain,silver:state.silver+paid,count:state.count+1,finish:0,archive:[piece,...state.archive]}
}
