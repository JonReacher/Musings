import {fieldOwners} from './force-field.js'
import {esc} from '../../ridgeline/src/ui.js'
import {factions,sidePins} from './territory-draft.js'
import {mapBound} from '../../ridgeline/src/world.js'
import {barrageKinds,incidentKinds} from '../../ridgeline/src/inferno/config.js'
import {presets,startDirector,advanceDirector} from '../../ridgeline/src/inferno/director.js'

const incidents={
  breakthrough:['Tank breakthrough','An enemy tank needs a clear route through the position and beyond it.'],
  overrun:['Overrun','Rangers regroup after losing a position to hostile forces.'],
  emergency:['Emergency relief','Rangers fill vacancies where enemies outnumber them.'],
  crash:['Helicopter crash','A live helicopter must pass over clear ground near the point, away from players.'],
  barrage:['Artillery strike','Overlap the point with a gameplay artillery region. The battery must be idle.'],
  convoy:['Armored convoy','Send a Ranger APC and tank to nearby endpoints. Leave room for both to arrive.'],
  counterattack:['Counterattack','A hostile section attacks neutral or Ranger territory.'],
  outage:['Power outage','At night, lighting fails within 22 m of the point for 30 s.'],
  smoke:['Smoke screen','Shared smoke blocks sight for 14 s at an occupied point.'],
  resupply:['Resupply','An ally needs spare ammunition and the position must be free of hostile control.'],
  contested:['Contested defense','Rangers defend a friendly point occupied by both sides.']
}
const full='style="grid-column:1/-1"'
const title=s=>s[0].toUpperCase()+s.slice(1)
const options=keys=>keys.map(k=>[k,title(k)])
const number=(key,label,value,min,max,step=1)=>
  `<label>${label}<input data-battle-field="${key}" type="number" min="${min}" max="${max}" step="${step}" value="${esc(value)}" required></label>`
const select=(key,label,value,choices,numeric=false,wide=false)=>
  `<label ${wide?full:''}>${label}<select data-battle-field="${key}"${numeric?' data-number':''}>${choices.map(([k,text])=>
    `<option value="${esc(k)}"${k===(value??'')?' selected':''}>${esc(text)}</option>`).join('')}</select></label>`

// Exercise the real phase transitions on a private, empty front, with a
// healthy observer so mission pressure cannot interrupt the phase sequence.
// Cache only display text. No entries refer to editor or game objects.
const readouts=new Map()
function readout(preset,territorial){
  const key=territorial?'territory/'+preset:preset
  if(readouts.has(key))return readouts.get(key)
  const b={config:{preset},seed:0,points:[],groups:[],units:[],vehicles:[],batteries:[],nextWave:[]}
  const sim={battlefield:b,time:0,players:[],friendlies:[{hp:100}],emit(){}}
  startDirector(sim)
  const channels={infantry:'Infantry',armor:'Armor',reinforcements:'Waves',artillery:'Artillery',events:'Events',
    ambient:'Ambience',environment:'Smoke / flare',audio:'Audio'}
  if(territorial){
    delete channels.infantry
    delete channels.reinforcements
  }
  const stages=[]
  for(let i=0;i<4;i++){
    const d=b.director
    stages.push({...d})
    sim.time=d.until
    if(i<3)advanceDirector(sim)
  }
  const row=(name,format)=>`<tr><th scope="row" style="text-align:left">${name}</th>${stages.map(d=>`<td>${format(d)}</td>`).join('')}</tr>`
  const html=`<h3>Phase multipliers</h3>
    <div style="grid-column:1/-1;overflow:auto">
      <table style="width:100%;font:400 .88rem/1.4 var(--body);text-align:right;font-variant-numeric:tabular-nums">
        <thead class="sea"><tr><th></th>${stages.map(d=>`<th scope="col">${title(d.phase)}</th>`).join('')}</tr></thead>
        <tbody>${row('Base time',d=>presets[preset][d.phase]+' s')}
        ${Object.entries(channels).map(([key,name])=>row(name,d=>+d[key].toFixed(2))).join('')}</tbody>
      </table>
    </div>
    <small>Each phase can run up to 30% longer. ${territorial?'Both sides keep the same wave schedule through a lull.':'Heavy losses, searches or extraction can bring a lull forward. Rally favors the weaker side.'} Surge can call a fresh salvo.</small>
    <small>The preset links these rates. ${territorial?'':'Infantry limits replacements. '}Audio scales the background mix. Player volume and combat warnings take priority.</small>`
  readouts.set(key,html)
  return html
}

function director(b,forces){
  const capacity=8*b.squads
  return `<h3>Forces and pacing</h3>
    ${select('preset','Pacing',b.preset,[['','Manual timing'],...options(Object.keys(presets))],false,true)}
    ${forces?'<small>AI &amp; Forces sets deployments and timing. Only participating groups wait for Director lulls. No rally or incident adds soldiers.</small>':b.territory?`<small>Set strength and wave timing in Friendly and Enemy. Pacing shapes combat, armor, ambience and support. It cannot add troops or override the reserve limits.</small>`:`
    ${number('squads','Squads per side',b.squads,1,8)}
    ${number('waveSeconds','Wave interval (s)',b.waveSeconds,6,180)}
    <small>Up to ${capacity} independent soldiers across both sides, including reserves. Wave timing varies by ±25%.</small>`}
    ${Object.hasOwn(presets,b.preset)?readout(b.preset,!!b.territory):'<small>Manual timing keeps your schedules active without automatic lulls or surges. Choose a preset for adaptive pacing.</small>'}
    <small>Set vehicle replacement time, barrage intervals and event frequency in their own sections.</small>`
}

export function battleFields(battle,section,index,map){
  if(section==='director')return director(battle,map.forces)
  const edge=mapBound(map)-1
  const xy=(p,prefix='')=>number(prefix+'x','East X (m)',p.x,-edge,edge,.01)+number(prefix+'z','South Z (m)',p.z,-edge,edge,.01)
  const zone=battle.territory
  if(zone&&section==='zone')return `<h3>Control zone</h3>${xy(zone)}
    ${number('radius','Radius (m)',zone.radius,4,Math.min(edge+1,1000))}
    ${number('ratio','Ratio to 1',zone.ratio,1,100,'any')}
    ${number('hold','Hold (s)',zone.hold,1,3600)}
    ${number('minimum','Minimum troops',zone.minimum,1,50)}
    <small>Hold the ratio continuously. Losing it resets the clock. A lone side still needs the minimum force.</small>
    <h3>Round clock</h3>
    ${number('timeLimit','Time limit (s)',zone.timeLimit,0,10800)}
    ${select('resolution','On timeout',zone.resolution,[['draw','Draw'],['majority','Majority']])}
    <small>Zero disables the limit. Majority counts infantry inside the zone at timeout. A tie is a draw.</small>`
  const f=factions.indexOf(section)
  if(zone&&f!==-1){
    const side=zone.sides[f],pin=sidePins(side)[index],min=f?1:10
    return `<h3>${pin.label}</h3>${xy(pin.p,pin.path)}
      <small>Deployments place the opening force. Reinforcements enter from outside the circle and follow numbered waypoints in order.</small>
      <h3>Infantry</h3>
      ${number('start','Starting force',side.start,min,50)}
      ${number('cap','Active cap',side.cap,min,50)}
      ${number('reserve','Extra reserves',side.reserve,0,1000)}
      ${number('interval','Interval (s)',side.interval,1,600)}
      ${number('wave','Wave size',side.wave,1,50)}
      ${!f?'<small>The friendly total includes Alpha and, in co-op, Bravo. Keep room for both squads.</small>':''}
      <h3>Vehicle support</h3>
      <label class="bf-switch"><input type="checkbox" data-battle-field="vehicles"${side.vehicles?' checked':''}>Enabled</label>
      ${number('replacements','Replacements',side.replacements,0,100)}
      <small>One shared replacement pool for this side. Select Support to set routes and timing.</small>`
  }
  const entry=battle[section]?.[index]
  if(!entry)return ''
  const timing=()=>number('delay','Delay (s)',entry.delay,0,3600)+number('interval','Repeat (s)',entry.interval,0,3600)
  if(section==='points')return `<h3>Capture area</h3>
    <label ${full}>Position name<input data-battle-field="name" type="text" value="${esc(entry.name)}" maxlength="18" required></label>
    ${xy(entry)}${number('radius','Radius (m)',entry.radius,4,30)}
    <small>Numerical advantage shifts control. Keep the center reachable from Alpha.</small>`
  if(section==='bases')return `<h3>${index?'Hostile':'Ranger'} reinforcement base</h3>${xy(entry)}
    <small>${map.forces?'Director reference point. Edit deployment markers in AI &amp; Forces.':zone?'Assembly and regrouping point. Place opening forces and reinforcement gates independently in Friendly and Enemy.':'Allow space for arriving squads. Keep clear of player starts and objectives.'}</small>`
  if(section==='vehicles'){
    const mg=entry.kind==='mg'
    const owners=map.forces?fieldOwners(map.forces,entry):[]
    const choices=[['',owners.length===1?'Auto · '+owners[0].name:'Choose a formation'],...owners.map(g=>[g.id,g.name])]
    if(entry.force&&!owners.some(g=>g.id===entry.force))choices.push([entry.force,'Missing · '+entry.force])
    return `<h3>Support</h3>
      ${select('kind','Unit',entry.kind,[['tank','Tank'],['apc','APC'],['heli','Helicopter'],['mg','Machine gun']])}
      ${select('f','Side',entry.f,[[0,'Rangers'],[1,'Hostile']],true)}
      ${map.forces?select('force','Owner',entry.force,choices,false,true):''}
      ${number('delay','Delay (s)',entry.delay,0,600)}${number('respawn','Replace (s)',entry.respawn,12,600)}
      <h3>${mg?'Gun position':'Start'}</h3>${xy(entry.from,'from.')}
      <h3>${mg?'Aim toward':'Destination'}</h3>${xy(entry.to,'to.')}
      <small>Separate the two points by at least 4 m. ${mg?'The gun stays at the first point.':
        entry.kind==='heli'?'The helicopter flies a low pass and returns.':'Keep the straight lane clear, including space beyond each end.'}</small>`
  }
  if(section==='barrages'){
    const {kind,cosmetic}=entry,distant=kind==='distant',site=kind==='smoke'||kind==='flare'
    return `<h3>Bombardment</h3>
      ${select('kind','Payload',kind,options(barrageKinds),false,true)}
      ${distant?'<small>Distant bursts always play as background effects.</small>':
        `<label style="grid-column:1/-1;display:flex;align-items:center"><input type="checkbox" style="width:auto" data-battle-field="cosmetic"${cosmetic?' checked':''}>Cosmetic only</label>`}
      ${xy(entry)}${number('spread','Spread (m)',entry.spread,0,100)}
      ${!distant&&(!cosmetic||site)?number('radius','Radius (m)',entry.radius,1,kind==='flare'?40:12):''}
      ${!distant&&!cosmetic?number('duration',site?'Duration (s)':'Crater life (s)',entry.duration,1,20):''}
      <h3>Salvo</h3>${timing()}${number('rounds','Rounds',entry.rounds,1,12)}${number('spacingMs','Gap (ms)',entry.spacingMs,300,6000)}
      <small>Set repeat to zero for one salvo. Repeat timing varies by ±15% after the final shot.
      ${distant||cosmetic?'Cosmetic strikes follow the ambience rate and cause no damage.':
        site?'Shared sites use the battlefield environment setting.':'Live shells can harm troops. Blocked strikes may be skipped.'}</small>`
  }
  if(section==='events')return `<h3>Battlefield event</h3>
    ${select('kind','Incident',entry.kind,incidentKinds.map(k=>[k,incidents[k][0]]),false,true)}
    ${select('point','Position',entry.point,[['','Any eligible position'],...battle.points.map((p,i)=>[i,p.name])],true,true)}
    ${timing()}<small>${incidents[entry.kind][1]}</small>
    <small>Delay opens the first attempt. A rule waits for its conditions. Set repeat to zero for one success. All events share a cooldown of at least 6 s.</small>
    <h3>Secondary objectives</h3>
    ${zone?'<small>Incidents can change the battle. Only territorial control decides a win before timeout.</small>':`
    <small>Adding any rule enables one assignment at a time. Within 36 s, hold a point for 5 s, defend for 12 s or send a squad member to respond or resupply for 3 s. The main mission decides victory.</small>`}`
  return ''
}
