// Authorable presentation cues. The catalog owns runtime IDs, site limits
// and defaults. This adapter adds labels and *only* inputs used by the
// underlying trigger. A launch needs a live owner and is never synthesized.
import {audioCatalog,combatCatalog,environmentCatalog} from './effect-catalog.js'

const number=(label,value,min,max,step)=>({label,value,min,max,step})
const choice=(label,value,options)=>({label,value,options})
const strength=(value=1,min=.1)=>number('Intensity',value,min,2,.1)
const direction=number('Heading (°)',90,0,359,1)
const materials=['stone','wood','metal','glass','dirt']
const pass=jet=>({
  direction,
  duration:number('Duration (s)',jet?9:3,.5,30,.5),
  speed:jet?number('Speed (m/s)',115,40,230,1):number('Speed (m/s)',5,.5,34,.5),
  gain:number('Volume',1,.05,1.25,.05)
})
const registry=new Map()
function add(id,name,category,description,fields={}){
  const site=environmentCatalog[id]
  if(!site&&!Object.hasOwn(combatCatalog,id)&&!Object.hasOwn(audioCatalog,id))return
  if(site?.limit){
    fields.duration=number('Duration (s)',site.duration,.5,240,.5)
    if(site.kind!=='dust')
      fields.radius=number(site.kind==='smoke'?'Radius (m)':'Light radius (m)',site.radius,.35,45,.05)
  }
  registry.set(id,{id,name,category,description,fields})
}

add('combat.blast','Explosion','Combat',
  'A flash, shock wave, fragments and rolling smoke. Ground bursts leave a crater.',
  {scale:strength(combatCatalog['combat.blast'].scale)})
add('combat.round','Tracer and impact','Combat',
  'A horizontal tracer. Pick a surface for the impact at the far end, or air for a flyby.',
  {direction,distance:number('Distance (m)',12,3,300,1),
    material:choice('Impact',combatCatalog['combat.round'].material,['air',...materials]),scale:strength()})
add('combat.muzzle','Muzzle flash','Combat',
  'A brief pulse of light in front of the firing position. Easiest to see at night.',
  {direction,scale:strength()})

add('environment.structure','Building fire','Environment',
  'Flame jets, embers and a tall smoke column. Aim the heading away from the wall.',
  {scale:strength(),direction})
add('environment.wreck','Vehicle fire','Environment',
  'A burning engine and dark plume. Set the origin just above the bonnet.',
  {scale:strength(),direction})
add('environment.sparks','Electrical sparks','Environment',
  'A short arc of hot sparks with a flash of light.',{scale:strength(1,.2)})
add('environment.power','Power outage','Environment',
  'Nearby electric lights flicker and fade before recovering. Requires night lighting.',
  {radius:number('Radius (m)',11,1,32,.5),duration:number('Duration (s)',32,.4,300,.1)})
add('environment.glass','Shattering glass','Environment',
  'Falling shards. Place within 30 cm of a glass panel to leave a fractured pane.',
  {scale:strength(1,.2)})
add('environment.secondary','Secondary explosion','Environment',
  'A smaller fuel burst. Position it near an existing fire or wreck.',
  {scale:strength(environmentCatalog['environment.secondary'].scale)})

add('environment.smoke','Drifting smoke','Atmosphere',
  'A low cloud follows the wind. This visual screen does not block AI sight.')
add('environment.dust','Dust cloud','Atmosphere',
  'A spreading veil of dust that lifts and moves downwind.',{scale:strength()})
add('environment.flare','Illumination flare','Atmosphere',
  'A bright flare rises above the launch point and drifts back down.',{scale:strength()})

add('audio.artillery','Distant artillery','Audio',
  'A low artillery rumble. Horizon gives a deeper report that carries through walls.',
  {source:choice('Source','horizon',['horizon','nearby'])})
add('audio.mortar','Mortar whistle','Audio',
  'A descending shell whistle. Set the time until impact.',{remaining:number('Flight left (s)',.63,.26,.8,.01)})
add('audio.cannon','Tank cannon','Audio','A deep cannon report with distance and cover filtering.')
add('audio.snap','Bullet snap','Audio','A passing round cracks sharply within 2.8 m of the listener.')
add('audio.echo','Gunfire echo','Audio','A reflected gunshot. Place on a wall within 76 m of the listener.')
add('audio.debris','Falling debris','Audio',
  'A scatter of fragments within 36 m. Glass is bright and wood or dirt sound softer.',
  {material:choice('Surface','stone',materials)})
add('audio.flyover','Aircraft flyover','Audio',
  'The origin marks the midpoint of the pass. Requires theatre ambience.',
  {...pass(true),altitude:number('Altitude (m)',75,25,800,1)})
add('audio.tracks','Vehicle tracks','Audio',
  'Metal treads move from the origin along the heading. Requires theatre ambience.',pass(false))
add('audio.concussion','Blast ringing','Audio',
  'Nearby listeners hear ringing and muffled sound when blast hearing is enabled.',
  {scale:strength()})

export const effects=[...registry.values()]
export const effectById=id=>registry.get(id)
export function defaultEffect(id){
  const spec=effectById(id)
  if(!spec)return
  const record={id}
  for(const [key,field] of Object.entries(spec.fields))record[key]=field.value
  return record
}

// Placement, scheduling and editor metadata live outside this contract.
// Never forward arbitrary properties such as a shooter, vehicle or event.
export function validEffect(record){
  const spec=effectById(record?.id)
  if(!spec)return false
  for(const [key,field] of Object.entries(spec.fields)){
    if(!Object.hasOwn(record,key))continue
    const v=record[key]
    if(field.options?!field.options.includes(v):!Number.isFinite(v)||v<field.min||v>field.max)return false
  }
  return true
}
export function triggerEffect(view,sound,record,at){
  if(!validEffect(record)||![at?.x,at?.y,at?.z].every(Number.isFinite))return false
  const {id}=record,spec=effectById(id),p={x:at.x,y:at.y,z:at.z}
  const args={}
  for(const [key,field] of Object.entries(spec.fields))
    args[key]=Object.hasOwn(record,key)?record[key]:field.value
  const {direction,distance,material,source,...params}=args
  const heading=(direction??0)*Math.PI/180
  if(spec.category==='Audio'){
    if(direction!=null)params.heading=heading
    if(source)params.horizon=source==='horizon'
    if(material)params.material=material
    return !!sound?.battle?.trigger(id,{...p,...params})
  }
  if(!view?.inferno)return false
  if(id==='combat.muzzle')return view.inferno.trigger(id,{start:p,yaw:heading,...params})
  if(id==='combat.round'){
    const end={x:p.x+distance*Math.sin(heading),y:p.y,z:p.z-distance*Math.cos(heading)}
    return view.inferno.trigger(id,{start:p,end,solid:material!=='air',material,...params})
  }
  if(direction!=null)params.normal=[Math.sin(heading),0,-Math.cos(heading)]
  return view.inferno.trigger(id,{...p,...params})
}
