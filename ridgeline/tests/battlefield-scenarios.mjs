// Profiling fixtures. These are ordinary portable maps and player inputs.
// No variant removes an object, freezes AI, or changes renderer quality.
import {readFileSync} from 'node:fs'
import {at,checkMission,emptyMap,item,pos,rng} from '../src/world.js'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {pressureTrial} from './force-pressure.mjs'
import {environmentDefaults} from '../src/environment.js'
import {theaterDefaults} from '../src/theater.js'

const read=name=>JSON.parse(readFileSync(new URL('../../ghost-studio/examples/'+name+'.json',import.meta.url)))
export const cases=['forest','town','fire','battle']
// Keep the four comparison routes unchanged for earlier builds. These
// two additional routes require the version 5 reader in both fixtures.
export const operations=['ledger','blackout']
// Opt-in routes for builds with procedural terrain. Leave the original
// defaults intact for comparisons to clients without the new map format.
export const mixed=['ashbrook','pressure','crossing']
export const landscapes=['larkspur','nightfall','larkspur-light','nightfall-light']

export function battlefield(id){
  if(mixed.includes(id)){
    const {map,kits}=pressureTrial(id!=='ashbrook')
    // A separate camera workload. Bravo stays on the village approach
    // and fires the test shot. Alpha watches the crowded field battle.
    const crossing=id==='crossing'
    if(crossing)Object.assign(at(map,'alpha'),pos(102,42))
    checkMission(map)
    return {id,map,night:false,coop:true,squads:crossing?[DEFAULT_SQUAD,kits]:[kits,DEFAULT_SQUAD]}
  }
  if(landscapes.includes(id)){
    const map=read('larkspur-pass/larkspur-pass'+(id.endsWith('-light')?'-light':''))
    checkMission(map)
    return {id,map,night:id.startsWith('nightfall'),coop:false}
  }
  if(operations.includes(id)){
    const map=read('iron-junction'),night=id==='blackout'
    map.deployment={index:1,seed:night?0:42}
    checkMission(map)
    return {id,map,night,coop:night}
  }
  if(!cases.includes(id))throw Error('Unknown battlefield '+id)
  const map=id==='battle'?battle():read(id==='forest'?'timber-line':'belfry-crossing')
  checkMission(map)
  return {id,map,night:id==='fire',coop:id==='battle'}
}

// Both teams face 20 opponents. The wooded perimeter continues beyond the
// immediate engagement, with a mix of short and long view distances.
function battle(){
  const seed=29513,random=rng(seed)
  const map={...emptyMap(),name:'Crossfire',seed,version:4,
    environment:{...environmentDefaults,backdrop:'open'},
    theater:{...theaterDefaults,region:'forest'},
    landform:{size:2000,base:'rolling',seed:141,relief:56},
    roads:[[pos(0,-770),pos(0,860)],[pos(-670,30),pos(790,30)]]}
  const objects=map.items=[item('alpha',-5,61),item('bravo',6,60),
    item('prisoner',2,-64),item('extract',0,-121)]
  for(let i=0;i<20;i++){
    const x=-27+6*(i%10),z=i<10?22:9
    if(i%3===0)objects.push(item('guard',x,z,2))
    else objects.push({...item('patrol',x,z),to:pos(x,i<10?49:38)})
  }
  for(const side of [-1,1]){
    for(const z of [52,17,-36])objects.push(item('cargo',39*side,z))
    objects.push(item('truck',16*side,34),item('barrier',21*side,53),item('shed',32*side,-9))
  }
  const kinds=['fir','fir','fir','rock','bush','fir','bush','oak','fir','bush']
  for(let i=0;i<4200;){
    const span=i<1400?180:990
    const x=Math.round((2*random()-1)*span*10)/10,z=Math.round((2*random()-1)*span*10)/10
    if(Math.abs(x)<6||Math.abs(z-30)<5||Math.abs(x)<50&&z>-135&&z<84)continue
    objects.push(item(kinds[i++%kinds.length],x,z,Math.floor(random()*4),Math.round(70+random()*55)/100))
  }
  return map
}

// At 30 simulation steps per second the 240-frame reference route covers
// eight seconds. Face the flanks while moving along the same central lane.
export function command(id,frame,side=0){
  if(mixed.includes(id)){
    const crossing=id==='crossing',fire=side===+crossing&&frame===6
    const yaw=side?0:.23*Math.sin(frame/46)
    return {x:0,z:0,yaw,pitch:fire?.65:crossing?-.03:-.1,aim:false,zoom:0,sprint:false,fire,crouch:false,revive:null}
  }
  if(landscapes.includes(id)){
    // Walk north beside the lake, looking across water and back at the
    // approach to the village. Cross several streamed grass boundaries.
    const yaw=-.25+.96*Math.sin(frame/39)
    return {x:-Math.sin(yaw),z:Math.cos(yaw),yaw,pitch:-.15+.1*Math.sin(frame/48),
      aim:false,zoom:0,sprint:true,fire:false,crouch:false,revive:null}
  }
  if(operations.includes(id)){
    // Move exactly 32 m up South Street. Search for three seconds, then
    // approach the warehouse in the new mist. Scan both sides while
    // searching to exercise the worker rather than a cached still view.
    const moving=!side&&(frame<150||frame>=246)
    const yaw=side?Math.PI+.64*Math.sin(frame/35):moving?0:.87*Math.sin((frame-150)*Math.PI/48)
    return {x:0,z:+moving,yaw,pitch:-.065,
      aim:false,zoom:0,sprint:moving,fire:false,crouch:!!side,revive:null,interact:!side&&frame===150}
  }
  const t=frame/30,combat=id==='battle'
  const angle=combat?.24:id==='forest'?1.21:.82
  const yaw=(side?-1:1)*angle*Math.sin(t*1.21)
  const pace=combat?.28:1
  const firing=combat&&frame%53<7
  return {x:-Math.sin(yaw)*pace,z:Math.cos(yaw)*pace,yaw,
    pitch:combat?-.024:-.068+.085*Math.sin(t*.97),aim:false,zoom:0,
    sprint:!combat&&Math.cos(yaw)>.45,fire:firing,crouch:false,revive:null}
}
