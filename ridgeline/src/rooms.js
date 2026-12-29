// A positive quarter turn faces west, as on the map.
// Positions, widths and depths stay in building-local metres until placement.
import {fieldTypes,isMission,Scenario} from './world.js'
import {isFoundation} from './foundations.js'
import {europeanForm} from './europe-types.js'
import {europeanPlan} from './europe-plan.js'

const dimensions={
  bed:[1.6,2.1,1],nightstand:[.54,.54,1],wardrobe:[1.45,.61,2.2],kitchen:[2.7,.72,2.35],
  fridge:[.78,.72,1.87],dining:[1.95,1.55,1.05],sofa:[2.1,.88,.93],console:[1.64,.52,1.44],
  counter:[2.68,.76,1.16],stock:[2.35,.54,2.14],basin:[.69,.56,1.9],wc:[.52,.74,.94],plant:[.64,.64,1.13],
  cot:[.86,2.06,.69],radio:[1.97,.77,1.66],locker:[1.16,.6,2.05],supply:[1.45,.88,1.08],
  pew:[2.23,.65,1.07],altar:[2.63,1.02,1.25],candles:[1.21,.67,1.48],font:[.84,.84,1.16],
  barrels:[2.34,1.12,1.56],still:[1.67,1.65,2.76],cold:[2.19,.87,1.89],fruit:[2.33,1.12,1.25],
  cabinet:[1.34,.89,2.47],chart:[2.18,.56,2.11],pallet:[1.8,1.28,1.44]
}
const X=[1,0,-1,0],Z=[0,1,0,-1]
function worldPoint(o,x,z){
  const c=X[o.r],s=Z[o.r]
  return {x:o.x+o.s*(c*x-s*z),z:o.z+o.s*(s*x+c*z)}
}
function planRoom(o,site,variant){
  const tent=o.k==='tent',nave=o.k==='iglesia',shop=o.k==='posada',store=o.k==='bodega'
  const [,w,d]=fieldTypes[o.k],h=tent?2.06:nave?5.5:shop?4.82:store?4.14:3.47
  const plan={w,d,h,variant,site,faces:[],doors:[],solids:[],parts:[]}
  const solid=(kind,x,z,w,d,h,r)=>{
    const turn=(r+o.r)%2
    plan.solids.push({kind,...worldPoint(o,x,z),w:(turn?d:w)*o.s,d:(turn?w:d)*o.s,h:h*o.s})
  }
  function put(kind,x,z,r=0,[width,depth,height]=dimensions[kind]){
    plan.parts.push({kind,x,z,r,w:width,d:depth,h:height,variant:kind==='stock'&&site==='A'?1:variant})
    solid(kind,x,z,width,depth,height,r)
  }
  const form=europeanForm(o.k)
  if(form){
    function door(r,x,z,width){
      const normal=(r+o.r)%4
      plan.doors.push({...worldPoint(o,X[r]*x-Z[r]*z,Z[r]*x+X[r]*z),dx:-Z[normal],dz:X[normal],w:width*o.s})
    }
    function wall(r,x,z,width,depth,height){
      solid('wall',X[r]*x-Z[r]*z,Z[r]*x+X[r]*z,width,depth,height,r)
    }
    europeanPlan(plan,form,o.s,wall,door,put)
    return plan
  }
  const entry=tent?2.06:nave?2.6:shop||store?2.44:2.08
  const loading=site==='B'||!site&&variant%2?3:1
  const exits=nave?[entry,2.16,0,2.16]:store?[entry,loading===1?2.12:0,0,loading===3?2.12:0]:[entry,0,entry,0]
  for(let r=0;r<4;r++){
    const width=r%2?d:w,z=(r%2?w:d)/2,gap=exits[r],depth=tent?.21:.31
    const face={r,width,z,gap,depth,windows:[]}
    plan.faces.push(face)
    if(gap){
      const normal=(r+o.r)%4
      plan.doors.push({...worldPoint(o,-Z[r]*z,X[r]*z),dx:-Z[normal],dz:X[normal],w:gap*o.s})
    }
    const section=(left,right)=>{
      const x=(left+right)*.5,y=z-depth/2
      solid('wall',X[r]*x-Z[r]*y,Z[r]*x+X[r]*y,right-left,depth,h,r)
    }
    if(gap){section(-width/2,-gap/2);section(gap/2,width/2)}
    else section(-width/2,width/2)
    const window=(x,w,bottom,top)=>face.windows.push({x,w,bottom,top})
    if(nave){
      if(r%2)for(const x of [-4.28,-2.31,2.31,4.28])window(x,.88,1.67,4.12)
    }else if(tent){
      if(r%2)window(0,1.51,1.16,1.78)
    }else if(store){
      if(r===0||r===loading)for(const s of [-1,1])window(s*width*.298,1.3,1.06,2.61)
      else if(r%2)window(.29,1.94,2.36,3.35)
      else for(const s of [-1,1])window(s*3.27,1.68,2.43,3.36)
    }else if(shop){
      if(r%2)for(const s of [-1,1])window(s*1.75,1.76,2.69,3.97)
      else for(const s of [-1,1])window(s*2.84,1.44,.96,2.96)
    }else if(r%2)window(0,1.26,1.22,2.51)
    else for(const s of [-1,1]){
      const bath=r===0&&s===(variant%2?1:-1)
      window(s*2.48,1.21,bath?1.83:1,2.53)
    }
  }

  if(tent){
    put('cot',-1.8,-.43)
    put('radio',1.88,-.71,1)
    put('supply',1.68,1.04,1)
  }else if(nave){
    for(const s of [-1,1]){
      put('candles',s*3.41,-5.92)
      put('font',s*3.16,5.56)
      for(const z of [-2.89,-1.75,1.85,3.05,4.25])put('pew',s*2.35,z,2)
    }
    put('altar',0,-4.76)
  }else if(store){
    // Side doors open onto separate, sheltered work areas in each store.
    // Keep the approach to the case and both Recon slots free.
    const open=loading===1?-1:1,side=open>0?1:3
    if(site==='A'||!site&&o.x< -30){
      put('still',-3.89,-2.11)
      put('barrels',-3.51,2.31)
      put('barrels',4.4,-1.67,1)
      put('counter',2.32,1.56,1)
      put('stock',2.51,-2.84)
    }else if(site==='B'||!site&&o.x>0){
      put('cold',-4.61,-1.64,3)
      put('counter',-2.08,-.1,3)
      put('fruit',-3.39,2.19)
      put('stock',3.23,-2.8)
      put('fruit',3.4,2.23)
    }else{
      put('cabinet',4.48,-1.93,1)
      put('cabinet',4.48,-.51,1)
      put('radio',2.49,1.25,1)
      put('chart',-3.46,-2.83)
      put('locker',-4.53,2.44,3)
      put('supply',-2.58,1.82)
    }
    if(!site){
      // Service sheds have additional goods on the rear loading dock.
      put('pallet',0,-2.2)
      if(o.x===-10)put('locker',open*1.5,-2.51,side)
    }
  }else if(shop){
    if(o.x===17||o.x===-37){
      plan.sign=o.x===17?'HOTEL':'POSADA'
      // The street and courtyard doors share a through hall. The desk
      // faces the sleeping alcoves, with space behind it for a flanker.
      put('counter',2.12,.08,1);put('keyRack',4.02,.02,1,[1.92,.24,2.52])
      put('plant',3.45,2.46);put('wardrobe',3.86,-2.16,1)
      put('basin',2.47,-2.85)
      put('partition',-2.75,0,0,[2.84,.21,2.63])
      put('bed',-3.21,-2.06);put('nightstand',-1.95,-2.69)
      if(plan.sign==='HOTEL'){
        put('bed',-3.21,2.06,2);put('nightstand',-1.95,2.69,2)
      }else{
        put('sofa',-3.62,1.65,3);put('console',-2.23,2.78,2)
      }
    }else if(o.x===23||o.x===-12||o.x===-14){
      plan.sign=o.x===23?'CAFE':o.x===-12?'TACOS':'FONDA'
      put('kitchen',-3.71,-1.5,3);put('counter',-1.52,-.48,3)
      put('fridge',-3.69,.38,3);put('plant',-3.48,2.58)
      put('dining',2.64,-1.66);put('dining',2.57,1.63)
    }else{
      plan.sign=o.x===42?'TIENDA':'ABARROTES'
      put('counter',-2.02,-.33,3);put('cold',-3.69,-1.4,3)
      put('stock',3.77,1.46,1);put('stock',3.77,-1.47,1)
      put('fruit',2.17,.17,1);put('plant',-3.16,2.45)
    }
  }else{
    // A through passage connects the street and back patio. Sleeping
    // alcove, washroom and kitchen exchange sides between households.
    const a=variant%2?-1:1,left=a>0?3:1,right=a>0?1:3
    put('partition',-2.45*a,.97,0,[2.48,.21,2.88])
    put('wc',-3.21*a,1.39,left)
    put('basin',-3.33*a,2.19,left)
    put('bed',-2.68*a,-1.637)
    put('nightstand',-1.45*a,-2.28)
    put('wardrobe',-3.32*a,.139,left)
    put('kitchen',3.23*a,-1.2,right)
    put('fridge',2.35*a,-2.22)
    if(variant&2){
      put('sofa',2.29*a,2.12,2)
      put('plant',3.21*a,.81)
    }else put('dining',2.26*a,1.42)
  }
  return plan
}
export function previewRoom(o){
  return planRoom({x:0,z:0,r:0,s:1,...o},undefined,1)
}
export function planInteriors(map){
  const rooms=map.items.filter(o=>isFoundation(o.k))
  if(!rooms.length)return
  // Derived geometry must stay out of mission files and co-op packets.
  const enumerable=!isMission(map)
  Object.defineProperty(map,'rooms',{value:rooms,enumerable})
  // A new kit placed ahead of a Siesta structure in the file mustn't
  // change its doors or shift cover into an existing patrol route.
  let village=0,europe=0
  for(const o of rooms){
    // Only Siesta's built-in sites change the room layout. Moving an
    // editable desk through a room must not move doors or furniture.
    const site=map instanceof Scenario?map.intel?.find(a=>a.x===o.x&&Math.abs(a.z-o.z)<1.1)?.code:undefined
    const i=europeanForm(o.k)?europe++:village++
    Object.defineProperty(o,'plan',{value:planRoom(o,site,(i*3+1)%8),enumerable})
  }
  // Count northward on either side of Calle Real. A co-op callout like
  // "Casa 14" now identifies the same door in the field and on the map.
  const addresses=[11,12]
  for(const house of rooms.filter(o=>o.k==='casa').sort((a,b)=>b.z-a.z)){
    const side=house.x< -3?0:1
    house.plan.address=addresses[side]
    addresses[side]+=2
  }
}
