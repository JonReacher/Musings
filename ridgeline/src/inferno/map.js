import {at,checkMission,item,pos} from '../world.js'
import {environmentDefaults} from '../environment.js'
import {theaterDefaults} from '../theater.js'

// The three case searches and extraction use the ordinary Studio rules.
// The southern ridge is a brush stroke on the same 2 m lattice as the editor.
export function infernoMap(preset='frontline'){
  const items=[
    item('alpha',-5,50),item('bravo',5,50),item('extract',0,57),
    item('prisoner',0,-56), // Required legacy marker, dormant in a case mission.
    item('desk',-28,-5),item('desk',4,-5),item('desk',28,-5)
  ]
  const roads=[
    [pos(-84,0),pos(84,0)],
    [pos(-52,29),pos(52,29)],
    [pos(-52,-34),pos(52,-34)]
  ]
  // Keep both boulevards open from the marshalling areas to the crossing.
  // Cover alternates across the central footpath and along the side streets.
  for(const side of [-1,1]){
    roads.push([pos(side*12,-84),pos(side*12,69)],[pos(side*39,-58),pos(side*39,48)])
    for(const [k,x,z,r,s] of [
      ['wall',28,-7],['sandbags',19,-5],['crate',31,-4],
      ['lampPost',16,3],['lampPost',36,-3],['lampPost',16,-28],
      ['wall',6,-17,1],['sandbags',5,12*side],['crate',4,22*side],
      ['shopHit',32,9,2],['terrace',32,20,1],['terraceRuin',32,-14],
      ['wall',25,13,1],['crate',25,18],['sandbags',19,9],['rubble',22,23],
      ['poplar',36,26],['oak',21,36],['hedge',26,34],
      ['terraceHit',48,8,2],['shop',48,-9],['warehouseHit',49,22,3],
      ['cargo',56,31,1],['warehouse',49,-24,3],['truck',59,-22],
      ['oak',44,36],['oak',60,14],['poplar',55,-12],
      ['fir',19,53],['rock',17,46],['bush',15,47],['sandbags',7,58],
      ['gabion',5,-38],['shed',20,-48],['fir',16,-44],['fir',32,-47]
    ])items.push(item(k,x*side,z,r,s))
  }
  for(const row of [
    ['churchHit',-22,-20],['rubble',-23,-10],['factoryRuin',25,-24],
    ['warehouseHit',0,-49],['shopRuin',-25,42,2],['terraceHit',27,43,2],
    ['sandbags',-5,5],['wall',4,-7],['wreck',-6,-5],['rubble',5,5],
    ['wreck',-19,19],['hedgehog',19,16],['wire',-16.4,-23],
    ['blaze',-18,-11],['blaze',22,-16],['blaze',31,4],['blaze',-36,15]
  ])items.push(item(...row))
  const map=checkMission({
    version:4,name:'Ash Crossing',seed:4132,collectIntel:true,initialRoe:'return',
    landform:{size:160,base:'flat',seed:7,relief:100},
    terrainPaint:Array.from({length:11},(_,i)=>[(64+i)*81+30,21,'r']),
    environment:{...environmentDefaults,backdrop:'open'},
    theater:{...theaterDefaults,region:'europe',roads:'broken',skyline:true,fire:'always'},
    items,roads
  })
  at(map,'alpha').heading=at(map,'bravo').heading=0
  map.battlefield={
    points:['West Gate','Market','East Gate'].map((name,i)=>({name,x:(i-1)*24,z:0,radius:9})),
    bases:[pos(0,32),pos(0,-32)],preset,squads:preset==='inferno'?6:3,waveSeconds:18
  }
  map.battlefield.vehicles=[0,1].flatMap(f=>{
    const d=f?-1:1
    return [
      {kind:'tank',f,from:pos(-12,37*d),to:pos(-12,7*d),delay:0,respawn:32},
      {kind:'apc',f,from:pos(12,38*d),to:pos(12,6*d),delay:8,respawn:24},
      {kind:'mg',f,from:pos(8*d,18*d),to:pos(8*d,0),delay:0,respawn:55},
      {kind:'heli',f,from:pos(-56*d,14*d),to:pos(56*d,-9*d),delay:15+17*f,respawn:44}
    ]
  })
  map.battlefield.barrages=[
    {kind:'mortar',x:-19,z:1,spread:10,radius:5,delay:10,interval:43,rounds:4,spacingMs:1100,duration:9,cosmetic:false},
    {kind:'artillery',x:19,z:-5,spread:14,radius:8,delay:32,interval:58,rounds:3,spacingMs:1450,duration:12,cosmetic:false},
    {kind:'smoke',x:0,z:3,spread:5,radius:5,delay:18,interval:55,rounds:2,spacingMs:950,duration:13,cosmetic:false},
    {kind:'flare',x:0,z:-2,spread:8,radius:35,delay:6,interval:60,rounds:1,spacingMs:500,duration:15,cosmetic:false},
    {kind:'distant',x:0,z:-64,spread:26,radius:6,delay:3,interval:25,rounds:2,spacingMs:1700,duration:3,cosmetic:true}
  ]
  // Omit a point to follow the front. Triggers only fire when their
  // prerequisite is met, e.g. a real loss of a friendly position.
  map.battlefield.events=[
    ['contested',0,40],['overrun',0,50],['smoke',7,65],['emergency',12,45],
    ['breakthrough',18,80],['counterattack',22,50],['outage',24,65],
    ['resupply',27,65],['convoy',32,70],['barrage',40,60],['crash',48,130]
  ].map(([kind,delay,interval])=>({kind,delay,interval}))
  return map
}
