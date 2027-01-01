// Local plans use metres, -Z north and the editor's quarter turns. Buildings
// face the street or courtyard. Actual doors, grading, road setbacks, patrols,
// objectives and tree clearances belong to Studio's existing placement tools.
import {item,rng,round,size} from '../../ridgeline/src/world.js'
import {europeanForm} from '../../ridgeline/src/europe-types.js'
import {isFoundation} from '../../ridgeline/src/foundations.js'
import {plantingSites} from './population.js'
import {groundRisk,sitePlan} from './sites.js'

// plot = nominal area per building. The first structure is the local
// landmark. Repeating a key later increases its share of the remaining lots.
function recipe(name,layout,plot,buildings,props,story='quiet',damage=0){
  return {name,layout,plot,buildings:buildings.split(' '),props:props.split(' '),story,damage}
}
export const siteTypes={
  town:recipe('European town','square',740,'church shop terrace terrace','fountain kiosk lampPost poplar hedge crate'),
  ruins:recipe('Bombed town','street',740,'church terrace shop terrace','wire lampPost rubble sandbags','battle',.78),
  village:recipe('Rural village','street',1250,'chapel cabin barn terrace','sign oak hay hedge poplar'),
  farm:recipe('Farm and orchard','dispersed',4600,'barn shed cabin','hay logPile hedge poplar'),
  outpost:recipe('Military outpost','compound',1750,'tent shed tent','mast armor sandbags crate','supply'),
  fort:recipe('Fortified position','compound',1400,'bodega tent tent','mast armor gabion sandbags','supply'),
  forest:recipe('Forest relay','compound',2200,'tent cabin shed','mast logPile fir bush','supply'),
  alpine:recipe('Alpine settlement','street',1320,'chapel cabin shed cabin','sign fir logPile scree'),
  pass:recipe('Mountain checkpoint','compound',2100,'tent cabin shed','mast barrier scree sandbags','supply'),
  industry:recipe('Industrial complex','street',1250,'factory warehouse warehouse factory','kiln tank cargo lampPost','supply'),
  desert:recipe('Desert settlement','square',1200,'iglesia casa posada bodega','kiosk adobe cactus gabion'),
  winter:recipe('Winter village','street',1130,'church cabin terrace cabin','lampPost fir logPile fence'),
  tropical:recipe('Tropical hamlet','dispersed',1270,'posada casa shed shed','kiosk palm banana reeds'),
  harbor:recipe('Coastal harbor','street',1600,'warehouse shed bodega','boat bollard cargo crate','supply')
}
const stories={
  supply:['truck','crate','crate','barrier'],
  battle:['wreck','rubble','sandbags','hedgehog'],
  evacuation:['wreck','sign','crate','barrier'],
  quiet:[]
}
const X=[1,0,-1,0],Z=[0,1,0,-1]
const signs=[-1,1]
const features=['mast','lampPost','sign','armor','kiln','fountain','kiosk','boat','bollard']

export function planSite(map,s){
  const {type,x=0,z=0,seed=map.seed,width=96,depth=width,density=1,turn=0,slope=15}=s
  const {layout,damage,buildings,props,story,plot}={...siteTypes[type],...s}
  // Changing structural damage preserves the street plan and its setbacks.
  const random=rng(seed),condition=rng(seed^0xe03936f1)
  const pick=list=>list[Math.floor(list.length*random())]
  const jitter=n=>n*(2*random()-1)
  const a=width/2,b=depth/2
  const street=layout!=='dispersed',plaza=layout==='square',fortified=layout==='compound'
  const target=Math.max(1,Math.round(width*depth*density/plot))
  const items=[],warnings=[]
  let accept,ground
  function startPass(draft){
    accept=plantingSites(draft,{spacing:1,slope})
    ground=sitePlan(draft).ground
  }
  // A working planting grid lasts one pass. Keep a longitudinal lane open
  // even where the author has yet to draw a connecting road.
  function put(k,u,v,r=0,scale=1){
    const o=item(k,round(x+X[turn]*u-Z[turn]*v),round(z+Z[turn]*u+X[turn]*v),(turn+r)%4,scale)
    const {w,d}=size({...o,r})
    if(Math.abs(u)+w/2>a||Math.abs(v)+d/2>b||street&&Math.abs(v)-d/2<4.3)return
    if(groundRisk(o,ground)||!accept(o))return
    items.push(o)
    return o
  }

  startPass(map)
  const lots=[],mix=buildings.length>1?buildings.slice(1):buildings
  let attempts=0
  function build(u,v,r){
    if(lots.length>=target)return
    let k=!lots.length&&attempts<10?buildings[0]:pick(mix)
    attempts++
    const form=europeanForm(k)
    if(form&&!form.damage&&condition()<damage)k+=condition()<.6*damage?'Ruin':'Hit'
    const o=put(k,u,v,r,round(1+jitter(.04)))
    if(o)lots.push(o)
  }
  // Try the most useful frontage first. Higher density closes side streets
  // between lots. Non-grid sites have staggered setbacks and rotated yards.
  const pitch=Math.max(18,Math.min(34,Math.sqrt(plot/density)*.83))
  const columns=Math.max(1,Math.floor(width/pitch))
  const front=s.front??(plaza?21:fortified?16:18.5)
  if(street){
    for(let row=0;row*pitch<b&&lots.length<target;row++){
      for(let i=0;i<columns;i++){
        const u=width*((i+.5)/columns-.5)
        for(const side of signs)build(u+jitter(1),side*(front+row*pitch+jitter(s.front!=null&&depth<21?.32:1.1)),side<0?0:2)
      }
      if(plaza)for(const side of signs)for(const end of signs)
        build(side*(front+row*pitch),end*(12+jitter(2)),side<0?3:1)
    }
  }
  for(let n=0;n<target*18&&lots.length<target;n++){
    const u=jitter(a),v=jitter(b)
    if(plaza&&Math.max(Math.abs(u),Math.abs(v))<front)continue
    if(fortified&&(a-Math.abs(u)<10||b-Math.abs(v)<10))continue
    build(u,v,!street?Math.floor(random()*4):plaza&&Math.abs(u)>Math.abs(v)?(u<0?3:1):v<0?0:2)
  }
  if(!lots.length)warnings.push('No buildings fit. Widen or flatten the site and clear its approaches.')
  else if(lots.length<target*.5)warnings.push('Only '+lots.length+' of '+target+' building lots fit. Reduce density or widen the site.')

  // Props are seated on the resulting terraces, with the actual new doors
  // reserved. Without a graded floor, continue using the pending grid.
  if(lots.some(o=>isFoundation(o.k)))startPass({...map,items:[...map.items,...lots]})
  function row(k,count,u,v,du,dv,r=0){
    for(let i=0;i<count;i++)put(k,u+i*du,v+i*dv,r)
  }
  const spacing=Math.max(1,1/Math.sqrt(density))
  if(fortified){
    // Broken runs leave an entrance on each face and room to flank.
    const wall=type==='fort'?'gabion':type==='forest'?'fence':'sandbags'
    const gap=(wall==='fence'?6.7:5)*spacing
    const breach=type==='fort'?.14:.34
    for(const side of signs)for(const end of signs){
      for(let t=8;t<a-6;t+=gap)if(random()>breach)put(wall,t*side,(b-4)*end)
      for(let t=9;t<b-6;t+=gap)if(random()>breach)put(wall,(a-4)*side,t*end,1)
    }
  }
  if(type==='farm'){
    for(const side of signs){
      row('hedge',Math.floor(width/6.5),-a+4,side*(b-3),6.5,0)
      const crop=side<0?'poplar':'hay'
      const gap=(side<0?9:13)*spacing
      for(let v=10;v<b-5;v+=gap)row(crop,Math.floor(width/gap),-a+gap/2+jitter(1),side*v,gap,0)
    }
  }
  if(type==='harbor'){
    // Place this edge near the north coast for the sea backdrop.
    for(let u=-a+6;u<a-4;u+=12*spacing){
      put('boat',u,-b+5+jitter(1))
      put('bollard',u,-b+11)
    }
  }
  if(type==='industry'||type==='harbor'){
    for(const side of type==='harbor'?[1]:signs){
      const load=side>0&&type==='industry'?'tank':'cargo'
      const gap=load==='tank'?7:4
      row(load,Math.floor(width/(gap*spacing)),-a+4,side*(b-5),gap*spacing,0)
    }
  }
  if(street&&props.includes('lampPost')){
    for(let u=-a+6;u<a-3;u+=18*spacing)for(const side of signs)put('lampPost',u,side*5)
  }

  // Work yards, shelters and abandoned convoys use the same street setbacks
  // and planting grid. Fixed attempt limits keep saturated blocks cheap.
  function detail(k){
    for(let n=0;n<12;n++){
      const verge=street&&n<6&&['sign','wreck','barrier','sandbags','truck','hedgehog','kiosk','wire'].includes(k)
      const v=verge?pick(signs)*(6.5+random()*3):jitter(b)
      const r=verge?(['truck','wreck'].includes(k)?1:0):Math.floor(random()*4)
      if(put(k,jitter(a),v,r))break
    }
  }
  const kit=stories[story],accents=props.filter(k=>!features.includes(k))
  for(const k of new Set([...props,...kit])){
    if(street&&k==='lampPost'||k==='boat'||k==='bollard')continue
    detail(k)
  }
  const supplies=kit.filter(k=>!features.includes(k)&&k!=='truck')
  const count=Math.round(width*depth*density/380)
  for(let i=0;i<count;i++)detail(random()<damage*.22?'rubble':pick(supplies.length&&random()<.32?supplies:accents))

  if(story==='battle'){
    // Fire is visual metadata inside the damaged shell or over the hood.
    // Nothing solid is exempted from the placement checks.
    const shells=lots.filter(o=>europeanForm(o.k)?.damage)
    const wreck=items.find(o=>o.k==='wreck')
    const fires=shells.slice(0,Math.min(4,Math.ceil(target/5)))
    if(wreck)fires.push(wreck)
    for(const o of fires){
      const d=o.k==='wreck'?1.22:2
      items.push(item('blaze',round(o.x-Z[o.r]*d),round(o.z+X[o.r]*d),o.r,o.k==='wreck'?.7:1))
    }
  }
  return {items,target,warnings,buildings:lots.length}
}
