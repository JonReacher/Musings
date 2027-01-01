// Author a separate editable v5 deployment from the shipped city. Run from
// repo root, then validate the resulting JSON with ghost-studio/level.mjs.
import {writeFileSync} from 'node:fs'
import city from '../missions/cinder-inferno.json' with {type:'json'}
import {checkMission,item,pos} from '../src/world.js'
import {encodePaint} from '../src/landform.js'
import {createOperation,zone} from '../src/operation-plan.js'
import {populationItems,populationSettings} from '../../ghost-studio/src/population.js'

const map=structuredClone(city)
const op=createOperation(map,'raid')
map.name='Cinder Lane · Night Register'
map.version=5
map.landform.size=1000
map.operations=[op]
map.deployment={index:1,seed:1}
const add=(k,x,z,r=0,s=1)=>map.items.push(item(k,x,z,r,s))
const place=(k,points)=>points.forEach(p=>add(k,...p))
const road=(...pairs)=>map.roads.push(pairs.map(([x,z])=>pos(x,z)))
const loc=(x,z)=>zone(pos(x,z))
const exit=loc(0,-450)
const radio=(clip,source,text)=>({clip,source,text})
Object.assign(op,{
  name:'Night Register',time:'map',mist:-1,issue:'personal',posts:[],
  brief:'Jeep behind you. Find the night register near twin masts in Cinder Lane. Battle optional. Chapel truck pickup 450 m north of town center.',
  alpha:loc(-6,450),bravo:loc(6,450),rally:loc(-6,450),exit,
  story:{radio:{
    briefing:radio('intel.brief','Command','Captain, locate and recover the designated intelligence. Then proceed to extraction.'),
    context:radio('cinder.context','Control','Take the north road into Cinder Lane. We need the night register. Look for a yellow terminal near twin radio masts. Check the adjoining rooms and yards.'),
    recovered:radio('cinder.recovered','Control','Copy, Captain. Get that register out. Follow the roads north through enemy lines. Your ride is the truck by the chapel.'),
    request:radio('cinder.request','Slate',"Any friendly units, this is Slate. We're losing Cinder Lane! We need help at the market!"),
    won:radio('cinder.won','Slate',"Slate to Command. We've got Cinder Lane. We're holding the town."),
    lost:radio('cinder.lost','Slate',"Command, this is Slate. We've lost Cinder Lane. We're pulling back."),
    draw:radio('cinder.draw','Slate',"Slate to Command. Neither side controls the town. We're breaking contact.")
  }}
})

// Yard, parish, warehouse, freight hall and tank farm. A paired aerial
// identifies the network. Only the resolved station carries the register.
place('mast',[[-60,90.5],[-114,-14],[-114,-8],[98,34],[6,-46],[13,-46],[-90,-101]])
add('crate',2.8,-65.1,0,1.4)
const stations=[[-63,96],[-108,-21],[105,22.5,2],[3,-61],[-87,-96]]
const [first,...alternates]=stations.map(([x,z,r=0])=>{
  add('desk',x,z+(r?2.1:-2.1),r)
  return loc(x,z)
})
op.stages[0].name='Switch stations'
Object.assign(op.stages[0].goals[0],{name:'Recover night register',seconds:2,at:{...first,alternates},
  intel:{title:'Night register · Seized weapons',source:'Gazprimov regional command',
    text:'01:12 — Cinder Lane reports 84 rifles and six crates of ammunition seized from the resistance. 01:19 — Regional command ordered the stock moved to the reserve armory. The attached radio log identifies the other garrisons on this network.'}})
Object.assign(op.stages[1].goals[0],{name:'Chapel pickup',at:exit})

// Leave the central grid intact. The orchards and sawmill meet either
// outer ring road, the relief roads link up again at the chapel.
road([0,482],[0,450],[0,400],[0,372])
for(const side of [-1,1]){
  const x=72*side
  road([0,372],[30*side,336],[65*side,315],[84*side,275],[84*side,232],[x,194],[x,162])
  road([84*side,232],[24*side,200],[24*side,162])
  road([x,194],[160*side,166],[194*side,61],[194*side,0],[165*side,0])
  road([194*side,0],[192*side,-78],[165*side,-165],[x,-180])
  road([24*side,-162],[24*side,-207],[x,-265])
}
road([-84,275],[-36,258],[28,258],[84,275])
road([-72,-162],[-72,-204],[-100,-238],[-103,-285],[-72,-327],[-24,-370],[0,-403])
road([-72,-204],[-72,-265],[-103,-285])
road([72,-162],[72,-339],[52,-372],[0,-403],[0,-450])
road([-72,-265],[72,-265])

// Existing territorial AI owns every arrival, including the east flanking
// party, north replacement columns and the carrier along the fuel road.
const {territory,vehicles}=map.battlefield
for(const side of territory.sides)side.reserve=150
const [friendly,enemy]=territory.sides
friendly.starts.push(pos(83,231),pos(108,239))
enemy.starts.push(pos(-24,-80),pos(24,-80),pos(72,-80),pos(-72,-80),pos(118,295))
// Use the farms and fuel park behind the city, off the jeep routes.
friendly.spawns=[pos(-105,287),pos(-48,318),pos(108,290)]
enemy.spawns=[pos(-53,-277),pos(33,-300),pos(100,-335),pos(-89,-298),pos(61,-334)]
vehicles.find(v=>v.f&&v.kind==='apc'&&v.from.x>0).from=pos(72,-333)

// Graded by Studio's smooth paint kernel. Keep roads on the valley floor
// between banks. Higher broken edges interrupt long open flanking runs.
const paint=[]
for(let z=-500;z<=500;z+=2)for(let x=-500;x<=500;x+=2){
  const edge=Math.abs(x)+19*Math.sin(z/43)+8*Math.sin(z/13+x/29)
  const hill=(cx,cz,w,h)=>((x-cx)/w)**2+((z-cz)/h)**2<1
  let brush='.'
  if(edge>277)brush='c'
  else if(hill(-181,320,53,141)||hill(182,-312,48,151))brush='h'
  else if(hill(7,294,31,20)||hill(-25,219,22,22)||hill(-29,-324,24,34)||hill(28,-217,19,28))brush='h'
  else if(hill(-3,-295,12,16)||hill(128,385,51,67)||hill(-138,-397,53,43))brush='v'
  else if(hill(-88,428,43,64)||hill(83,-434,39,39)||hill(155,224,21,45))brush='r'
  paint.push(brush)
}
encodePaint(map,paint.join(''))

// Insertion lay-by, two quite different working farms and a burnt crossing.
place('tent',[[-20,454,1],[21,459,3]])
place('crate',[[-15,458],[-19,448],[16,455],[9,366]])
place('sign',[[6,412],[0,362],[-77,270],[77,265],[-77,178],[16,200]])
place('lampPost',[[-14,450],[11,377],[-76,250],[91,274],[-86,167],[84,167]])
place('barn',[[-106,274,1,1.3],[-126,243,2],[-38,367]])
place('cabin',[[-111,223,1],[79,353,3]])
place('hay',[[-94,278],[-93,263],[-98,262],[-101,233],[-107,237],[-42,352]])
place('shed',[[-121,258],[55,341],[110,247]])
place('logPile',[[96,274,1],[96,279,1],[100,278,1],[103,268],[104,273],[94,232,1]])
place('truck',[[105,282,2]])
place('warehouseHit',[[116,266,1]])
place('wreck',[[40,251,1],[-39,176],[186,-63,1]])
place('blaze',[[41,252],[-38,175],[186,-64]])
for(let i=0;i<7;i++){
  add('poplar',-97,211+i*8,0,1+i%3*.13)
  add('fence',-91,210+i*6,1)
  add('hedge',-24+i*6,326)
  add('oak',50+i*8,302)
}
for(const side of [-1,1]){
  add('shed',side*204,10)
  add('lampPost',side*200,3)
  add('sandbags',side*181,6)
  add('wreck',side*176,-9)
  add('wire',side*170,-6)
}

// Occupied fuel park, a quarry road and the last chapel on the ridge.
place('tank',[[103,-323],[111,-323],[103,-315],[111,-315]])
place('cargo',[[95,-295],[95,-302],[85,-287,1],[-78,-289,1]])
place('warehouseRuin',[[30,-284,1]])
place('gabion',[[62,-306,1],[52,-320],[-92,-274,1],[-90,-281,1],[-109,-258,1]])
place('barrier',[[62,-275],[80,-268],[-88,-233],[-112,-248],[-5,-428],[6,-428]])
place('tent',[[50,-310,1],[-77,-301,3]])
place('lampPost',[[80,-325],[64,-274],[-111,-259],[-80,-185],[-7,-411],[8,-452],[-12,-449]])
place('scree',[[-121,-263],[-119,-276],[-136,-286],[-112,-233],[14,-347]])
place('sign',[[6,-414],[-90,-241],[82,-342],[-50,-260]])
add('chapel',-15,-459,1,1.6)
add('truck',0,-455,2)
place('wall',[[-16,-441],[-22,-441],[-28,-441],[15,-447,1],[15,-453,1]])
place('poplar',[[-9,-440],[-26,-450],[14,-461],[9,-468]])
place('crate',[[5,-457],[8,-458]])

// Apply the editor's spacing, doorway and road exclusions to each grove.
const groves=[
  ['forest',0,429,65,78],['country',-76,339,62,52],['forest',106,300,76,86],
  ['country',-98,227,53,53],['pine',8,270,59,62],['forest',71,219,51,52],
  ['alpine',-104,-278,85,112],['pine',-15,-204,39,38],['forest',84,-207,45,43],
  ['scrub',43,-299,52,35],['pine',49,-381,61,78],['forest',-31,-412,61,78]
]
for(const side of [-1,1]){
  for(const z of [-118,0,118])groves.push(['forest',side*200,z,56,50])
  for(const z of [-330,310])groves.push(['pine',side*245,z,137,73])
}
for(const [i,[biome,x,z,radius,count]] of groves.entries()){
  const work=populationItems({...map},{...populationSettings(map),seed:3101+i,biome,x,z,radius,count:Math.ceil(count*.85)})
  let step
  do step=work.next()
  while(!step.done)
  for(const p of step.value.items){
    if(Math.abs(p.x)<17&&p.z>385||Math.abs(p.x)<13&&p.z< -420)continue
    if(Math.abs(p.x)<161&&Math.abs(p.z)<161)continue
    map.items.push(p)
  }
}
writeFileSync(process.argv[2],JSON.stringify(checkMission(map)))
