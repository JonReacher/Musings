// A preset is a portable list of ordinary cues. No reference to a source
// map, an asset index or a browser library travels into another mission.
import {cleanStudioEffects,MAX_CUES} from '../../ridgeline/src/studio-cues.js'
import {mapSizes} from '../../ridgeline/src/landform.js'
import {round} from '../../ridgeline/src/world.js'
import {uniqueName} from '../../ridgeline/src/editor-state.js'

function shift(cue,dx,dz){
  if(cue.mode==='global')return {...cue,x:0,z:0}
  const move=p=>({x:round(p.x+dx),z:round(p.z+dz)})
  return {...cue,...move(cue),...(cue.to?{to:move(cue.to)}:{})}
}

export function makePreset(name,cues){
  if(typeof name!=='string'||!name.trim()||name.trim().length>32||/[\x00-\x1f\x7f]/.test(name))
    throw Error('Give the preset a name of 1–32 characters on one line.')
  if(!Array.isArray(cues)||!cues.length||cues.length>MAX_CUES)
    throw Error('Select 1–'+MAX_CUES+' effects to save a preset.')
  // A source and its endpoint may be on opposite edges of the largest map.
  const bound=Math.max(...mapSizes)
  const portable=cues.map(c=>c?.mode==='attached'?{...c,mode:'point'}:c)
  const clean=cleanStudioEffects({version:1,cues:portable},{},bound).cues
  const origin=clean.find(c=>c.mode!=='global')??{x:0,z:0}
  const offsets=clean.map(c=>{
    delete c.group
    return shift(c,-origin.x,-origin.z)
  })
  return {name:name.trim(),cues:cleanStudioEffects({version:1,cues:offsets},{},bound).cues}
}

export function stampPreset(preset,{x,z},map){
  if(!Number.isFinite(x)||!Number.isFinite(z))throw Error('Choose a position on the map.')
  const {name,cues}=makePreset(preset?.name,preset?.cues)
  const existing=map.studioEffects?.cues??[]
  if(existing.length+cues.length>MAX_CUES)throw Error('This preset would exceed the '+MAX_CUES+' effect limit.')
  const group=uniqueName(name,existing.filter(c=>c.group).map(c=>({name:c.group})))
  const placed=cues.map(c=>({...shift(c,x,z),group}))
  return cleanStudioEffects({version:1,cues:placed},map).cues
}

const at=(id,x,z,options)=>({id,x,z,...options})
function burst(x,z,direction,delay,interval,distance){
  const shot={mode:'direction',direction,height:1.5,delay,interval}
  return [
    at('combat.muzzle',x,z,shot),
    at('combat.round',x,z,{...shot,distance,material:'stone'}),
    at('audio.echo',x,z,{delay,interval,height:1.5})
  ]
}

// Keep each whistle, burst and sound together across repeats. Scatter the
// debris separately so the audible impact always matches the visible one.
function mortar(x,z,delay){
  const timing={delay,interval:24}
  return [
    at('audio.mortar',x,z,{delay:round(delay-.6),interval:24,remaining:.6,height:3}),
    at('combat.blast',x,z,{...timing,scale:1.2}),
    at('audio.artillery',x,z,{...timing,source:'nearby'}),
    at('environment.smoke',x,z,{...timing,radius:3,duration:9})
  ]
}

export const effectPresets=[
  makePreset('Burning City Block',[
    at('environment.structure',0,0,{mode:'path',to:{x:14,z:0},count:3,height:3.5,direction:180,interval:95}),
    at('environment.wreck',6,6,{height:.8,interval:180}),
    at('environment.glass',7,0,{height:3.5,delay:2}),
    at('audio.debris',7,0,{material:'glass',height:3.5,delay:2}),
    at('environment.sparks',12,3,{height:3,interval:3,jitter:75})
  ]),
  makePreset('Active Urban Firefight',[
    ...burst(0,0,90,0,.8,23),
    ...burst(23,2,270,.4,1.1,23),
    at('audio.snap',12,0,{height:1.5,interval:2,jitter:40}),
    at('audio.debris',23,0,{height:1.5,material:'stone',interval:1.6})
  ]),
  makePreset('Heavy Mortar Barrage',[
    ...mortar(0,0,1),...mortar(7,-4,2.4),...mortar(-5,5,4),
    at('environment.dust',1,0,{mode:'area',spread:8,count:4,delay:2.4,interval:24,duration:6})
  ]),
  makePreset('Distant Battlefield',[
    at('audio.artillery',0,0,{interval:5,jitter:80}),
    at('combat.blast',0,0,{mode:'area',spread:12,count:2,interval:5,jitter:80}),
    at('combat.muzzle',-19,6,{mode:'area',spread:9,height:2,interval:1.3,jitter:60}),
    at('audio.flyover',0,0,{direction:125,altitude:160,interval:63,delay:3})
  ]),
  makePreset('Armored Engagement',[
    at('audio.tracks',0,0,{direction:0,speed:7,duration:8,interval:25}),
    at('audio.cannon',0,0,{height:2,interval:9,delay:4}),
    at('combat.muzzle',0,0,{height:2,scale:2,direction:0,interval:9,delay:4}),
    at('combat.round',0,0,{mode:'direction',height:2,direction:0,distance:28,interval:9,delay:4,material:'metal'}),
    at('combat.blast',0,-28,{scale:1.5,delay:4.1,interval:9}),
    at('audio.debris',0,-28,{material:'metal',delay:4.1,interval:9})
  ]),
  makePreset('Industrial Fire',[
    at('environment.structure',0,0,{height:2,scale:1.5,interval:95}),
    at('environment.sparks',4,0,{height:4,interval:1.8,jitter:80}),
    at('environment.secondary',0,0,{delay:3,interval:27}),
    at('audio.debris',0,0,{delay:3,material:'metal',interval:27}),
    at('environment.power',4,0,{delay:3,time:'night',duration:12,interval:27})
  ]),
  makePreset('Nighttime Offensive',[
    at('environment.flare',0,0,{interval:30}),
    ...burst(-10,5,90,1,1.4,20),
    at('audio.flyover',0,0,{delay:3,direction:20,interval:60})
  ].map(c=>({...c,time:'night'}))),
  makePreset('Smoke-Covered Advance',[
    at('environment.smoke',0,0,{mode:'path',to:{x:18,z:0},count:5,radius:3.5,duration:14,interval:14}),
    at('environment.dust',9,2,{mode:'area',spread:6,count:2,interval:7}),
    at('audio.tracks',9,4,{direction:0,interval:22,duration:7})
  ]),
  makePreset('Battlefield Aftermath',[
    at('environment.wreck',0,0,{height:.8,scale:.8,interval:180}),
    at('environment.dust',3,3,{mode:'area',spread:8,scale:.5,interval:9,jitter:80}),
    at('audio.debris',-3,-1,{material:'wood',interval:14,jitter:90}),
    at('audio.artillery',-20,0,{interval:22,jitter:90})
  ]),
  makePreset('Inferno',[
    at('environment.structure',0,0,{mode:'path',to:{x:18,z:0},height:3,count:3,interval:95,direction:180}),
    at('environment.wreck',14,5,{height:1,interval:180}),
    at('environment.flare',8,10,{interval:32,time:'night'}),
    ...burst(0,9,90,0,.9,20),
    ...mortar(12,6,2),
    at('audio.concussion',12,6,{delay:2,interval:24,scale:.7}),
    at('audio.flyover',9,0,{direction:45,interval:47,delay:5})
  ])
]
