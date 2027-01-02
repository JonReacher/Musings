import {deploymentIssues} from '../../ridgeline/src/forces/geometry.js'
import {forceBudget,strength} from '../../ridgeline/src/forces/format.js'
import {territoryWarnings} from '../src/territory-draft.js'
import {available} from '../src/trigger-options.js'
import {effectLoad} from '../src/effect-cost.js'
// Static production checks. Use the real import, walking grid, deployment,
// model sampler and collision boxes. Never step a simulation or edit input.
import {actors,at,cleanMap,deploymentWorld,dist,fieldTypes,isSolid,pos,round,singles,World} from '../../ridgeline/src/world.js'
import {editorJSON,fileWarning,move} from '../../ridgeline/src/editor-state.js'
import {transferLimit} from '../../ridgeline/src/network.js'
import {Mission} from '../../ridgeline/src/sim.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {readMission} from '../src/files.js'
import {operationPoints} from '../src/operation-draft.js'
import {areaSide,performanceReview,sheetBytes,highSheetBytes} from '../src/performance.js'
import {approaches,footprint,groundRisk,outside,overlaps,siteGrid,slopeDegrees} from '../src/sites.js'

export const budgetKeys=['assets','triangles','boxes','rooms','bytes','sheetBytes','effectInstances','effectRate','coop']
const textOf=level=>typeof level==='string'?level:editorJSON(level)
const coord=p=>pos(round(p.x),round(p.z))
const itemAt=(index,o)=>({item:index,kind:o.k,...coord(o)})
const directions='Inspect the marked point, clear an approach or move it to open, connected ground.'

export function checkBudget(budget){
  if(!budget||typeof budget!=='object'||Array.isArray(budget))throw Error('Use a budget object.')
  for(const [key,value] of Object.entries(budget)){
    if(!budgetKeys.includes(key))throw Error('Unknown budget '+key+'. Choose '+budgetKeys.join(', ')+'.')
    if(key==='coop'?typeof value!=='boolean':!Number.isSafeInteger(value)||value<0)
      throw Error('budget.'+key+' must be '+(key==='coop'?'true or false.':'a nonnegative integer.'))
  }
  return budget
}

// Keep the most severe findings, even on a dense map with many warnings.
export function validate(level,{budget={},limit=12}={}){
  const start=performance.now(),metrics={},kept={error:[],warning:[],info:[]}
  const totals={error:0,warning:0,info:0}
  if(!Number.isSafeInteger(limit)||limit<1)throw Error('Use a positive integer issue limit.')
  function add(severity,code,location,cause,fix){
    totals[severity]++
    if(kept[severity].length<limit)kept[severity].push({severity,code,location,cause,fix})
  }
  const warn=(...args)=>add('warning',...args)
  function report(){
    const {error:errors,warning:warnings,info}=totals
    const issues=Object.values(kept).flat().slice(0,limit)
    return {ok:!errors,mode:'static',errors,warnings,info,issues,
      omitted:errors+warnings+info-issues.length,metrics,ms:round(performance.now()-start)}
  }
  try{checkBudget(budget)}catch(e){
    add('error','budget',{field:'budget'},e.message,'Use the supported budget keys and types.')
    return report()
  }

  let map,world
  try{
    const text=textOf(level)
    metrics.bytes=Buffer.byteLength(text)
    map=readMission(text,{confirmedLarge:true,onNormalize(){
      warn('normalized',{field:'mission'},'Studio changes authored values on import.',
        'Check decimal precision, name length and default fields before exporting.')
    }})
    const transferUnits=JSON.stringify(map).length,max=transferLimit(map)
    Object.assign(metrics,{version:map.version,transferUnits,transferLimit:max,coop:transferUnits<=max,
      operations:map.operations?.length??0})
    // The classic selection checks the entire file (including all alternate
    // operation centers) and returns the navigation world with every vehicle.
    world=deploymentWorld(map,{index:0,seed:0})
  }catch(e){
    if(e.issue){
      for(const {severity,code,location,cause,fix} of e.issues??[e.issue])add(severity,code,location,cause,fix)
      return report()
    }
    const location=e.index?{operation:e.index,marker:e.marker}:{field:map?'layout':'mission'}
    if(e.point){
      Object.assign(location,coord(e.point))
      const i=map.items.findIndex(o=>o===e.point||o.to===e.point)
      if(i>=0)Object.assign(location,{item:i,kind:map.items[i].k,end:map.items[i].to===e.point})
    }
    add('error',map?'layout':'format',location,e.message,e.point?directions:
      'Correct the indicated mission field or required marker and revalidate.')
    return report()
  }

  Object.assign(metrics,{side:world.bound*2,doors:0})
  if(map.forces){
    metrics.forces={...forceBudget(map),groups:map.forces.groups.map(g=>({id:g.id,policy:g.policy,
      faction:g.faction,enabled:g.enabled,start:strength(g),cap:g.cap,reserve:g.reserve}))}
    for(const {severity,code,location,cause,fix} of deploymentIssues(world))add(severity,code,location,cause,fix)
  }
  for(const [i,c] of (map.studioEffects?.cues??[]).entries())if(c.trigger&&!c.disabled&&!available(map,[c])[c.trigger.kind])
    warn('effect.trigger',{field:'studioEffects.cues.'+i+'.trigger',...coord(c)},
      'The '+c.trigger.kind+' trigger has no active source.','Choose a supported trigger or enable the source in the mission.')
  const {all,areas,siteBytes,copies,overlaps:duplicates}=performanceReview(map,at(map,'alpha'),'high')
  const {count:assets,triangles,boxes,rooms,lamps,fires}=all
  Object.assign(metrics,{assets,triangles,boxes,rooms,lamps,fires,sheetBytes:sheetBytes+highSheetBytes+siteBytes})
  if(map.battlefield?.territory){
    const {sides,radius}=map.battlefield.territory
    metrics.territory={radius,...(map.forces?{deployment:'forces'}:{
      starting:sides.map(s=>s.start),reserves:sides.map(s=>s.reserve),caps:sides.map(s=>s.cap)})}
    for(const issue of territoryWarnings(map.battlefield,map.forces))warn('territory',{field:'battlefield.territory'},
      issue,'Review force settings, support schedules and victory conditions in Battlefield.')
  }
  const load=effectLoad(map)
  metrics.effectInstances=load.instances
  metrics.effectRate=load.rate
  if(map.studioEffects||map.battlefield){
    metrics.effects=load
    for(const issue of load.warnings)warn('effects',{field:'studioEffects'},issue,
      'Reduce count, spread starts across the round or lengthen the repeat interval.')
  }
  for(const [key,max] of Object.entries(budget)){
    if(key!=='coop'&&metrics[key]>max)add('error','budget',{field:key},metrics[key]+' exceeds '+max+'.',
      'Adjust the recipe or this budget explicitly. No content was removed.')
  }
  if(!metrics.coop)add(budget.coop?'error':'warning','transfer',{field:'mission'},
    'Co-op needs '+metrics.transferUnits+' code units. Limit is '+metrics.transferLimit+'.',
    'Reduce placement count or painted and manually graded area. Author metadata is already excluded.')
  if(metrics.bytes>fileWarning)add('info','large-file',{field:'mission'},'File exceeds 512 KiB.',
    'Use current builds and confirm the large-file prompt in Studio.')
  if(copies)for(const {first,last,count} of duplicates)warn('duplicate',itemAt(last,map.items[last]),
    count+' identical placements including item '+first+'.','Compare metadata before moving any copy.')
  const hot=areas.reduce((best,{area})=>area.triangles>best.triangles?area:best,areas[0].area)
  metrics.hotspot={...coord(hot),triangles:hot.triangles}
  if(triangles>1e7)warn('memory',{field:'items'},'Over ten million estimated model triangles across the field.',
    'Measure loading time and browser memory, especially on low-memory targets.')
  if(hot.triangles>1e6)warn('density',coord(hot),'Over one million estimated model triangles in a '+areaSide+' m square.',
    'Inspect this view in Chromium and spread dense groups if necessary.')
  inspectAssets(world,metrics,warn)
  inspectRoads(world,warn)
  inspectMarkers(map,world,warn)
  try{
    inspectDeployment(map,world,metrics,warn)
  }catch(e){
    add('error','deployment',{operation:e.index??map.deployment?.index??0,...(e.point?coord(e.point):{})},
      e.message,'Check the selected seed, routes and initial forces in Studio.')
  }
  return report()
}

// Use Studio's spatial index, then test real wall/furniture rectangles for
// walk-in buildings. An item inside a clear room is not an intersection.
function inspectAssets(world,metrics,warn){
  const grid=siteGrid(),alpha=at(world.map,'alpha')
  for(const [index,o] of world.map.items.entries()){
    if(!fieldTypes[o.k][3])continue
    const box=footprint(o,world.meshGround),where=itemAt(index,o)
    if(outside(box,world.bound))warn('edge',where,'Footprint extends past the playable edge.',
      'Move the asset inward or enlarge the map.')
    if(!isSolid(o.k))continue
    const parts=o.plan?o.plan.solids.map(({x,z,w,d})=>({x,z,a:w/2,b:d/2})):[box]
    grid.some(box,box.a,box.b,q=>{
      if(!overlaps(box,q.box)||!parts.some(p=>q.parts.some(t=>overlaps(p,t))))return false
      if(o.k!==q.o.k||o.x!==q.o.x||o.z!==q.o.z||o.r!==q.o.r||o.s!==q.o.s)
        warn('intersection',where,'Solid footprint intersects '+q.o.k+' item '+q.index+'.',
          'Separate or rotate these assets unless the overlap is intentional.')
      return true
    })
    grid.add(box,{parts,box,index,o})
    const risk=groundRisk(o,world.meshGround)
    if(risk)warn('grounding',where,risk,'Inspect for floating or buried geometry and level the footprint.')
    if(!o.plan)continue
    const lanes=approaches(o)
    for(const [door,p] of o.plan.doors.entries()){
      metrics.doors++
      const atDoor={...where,door,...coord(p)},end=pos(p.x+p.dx*5,p.z+p.dz*5)
      if(outside({...end,a:.4,b:.4},world.bound)||!world.clear(p,end,.36)||
        !world.nav.reachable(alpha,p)&&!world.nav.reachable(alpha,end))
        warn('door',atDoor,'Door center or its five-metre approach is obstructed or disconnected.',
          'Open the approach and confirm a route through the door from Alpha.')
      const slope=slopeDegrees(lanes[door],world.meshGround)
      if(slope>25)warn('door-slope',atDoor,'Approach reaches '+round(slope)+' degrees.',
        'Blend a gentler grade outside the building pad.')
    }
  }
}

const interpolate=(a,b,t)=>pos(a.x+t*(b.x-a.x),a.z+t*(b.z-a.z))

// Sample the travel direction rather than the cross-slope of a cliff beside
// a path. Trailing road vertices can intentionally leave the playable map.
function steepRun(world,a,b,maxGrade){
  const length=dist(a,b),n=Math.max(1,Math.ceil(length))
  let previous=world.meshGround(a.x,a.z)
  for(let j=1;j<=n;j++){
    const p=interpolate(a,b,j/n),height=world.meshGround(p.x,p.z)
    if(Math.max(Math.abs(p.x),Math.abs(p.z))<=world.bound&&Math.abs(height-previous)>maxGrade*length/n)return p
    previous=height
  }
}

// Follow a representative order, including each required alternative. The
// actual mission can branch or skip stages and players may prefer a detour.
function inspectRoute(sim,warn){
  // The circle may be centered on a building. Walk to the authored positions inside it.
  const zone=sim.map.battlefield?.territory
  const stops=zone&&!sim.operation?sim.map.battlefield.points.filter(p=>dist(p,zone)<zone.radius):
    sim.operation?sim.operation.stages.flatMap(s=>s.goals.filter(g=>!g.optional&&g.kind!=='survive')):
    [...(sim.intel??[sim.prisoner]),sim.extract]
  let prev=sim.players[0]
  for(const goal of stops){
    for(const p of sim.world.nav.path(prev,goal)){
      const steep=steepRun(sim.world,prev,p,1)
      if(steep){
        warn('route-slope',{...coord(steep),toward:goal.name??goal.k},'A sampled Alpha route crosses a grade above 100%.',
          'Check the approach on foot and grade a traversable route or move the objective.')
        break
      }
      prev=p
    }
    prev=goal
  }
}

function inspectRoads(world,warn){
  for(const [road,line] of world.map.roads.entries()){
    for(let i=1;i<line.length;i++){
      const a=line[i-1],b=line[i],length=dist(a,b),location={road,segment:i-1}
      if(length<1)warn('short-segment',{...location,...coord(a)},'Trail points are less than 1 m apart.',
        'Move the next bend farther along the road.')
      const hit=world.trace(a,b,null,null,.36)
      if(hit<=1)warn('road',{...location,...coord(interpolate(a,b,hit))},'A solid obstructs the walking line along this trail.',
        'Move the obstruction or add a bend. Review deliberate roadblocks in play.')
      const p=steepRun(world,a,b,.6)
      if(p)warn('road-slope',{...location,...coord(p)},'Trail grade exceeds 60% along the centerline.',
        'Use a switchback or smooth the road bed and check the view on foot.')
    }
  }
}

function inspectMarkers(map,world,warn){
  const alpha=at(map,'alpha')
  const check=(p,location)=>{
    const slope=slopeDegrees({...coord(p),a:.4,b:.4},world.meshGround)
    if(slope>30)warn('marker-slope',{...location,...coord(p)},'Marker touches a '+round(slope)+' degree slope.',
      'Move the marker onto gentler ground or grade a small pad.')
  }
  for(const [index,o] of map.items.entries()){
    if(map.battlefield?.territory&&!['alpha','bravo'].includes(o.k)&&!(map.forces&&actors.includes(o.k)))continue
    if(!singles.includes(o.k)&&!actors.includes(o.k)||map.collectIntel&&o.k==='prisoner')continue
    const where=itemAt(index,o)
    check(o,where)
    if(o.to){
      check(o.to,{...where,end:true})
      if(dist(o,o.to)<1)warn('patrol',where,'Patrol route is under 1 m.','Extend the route or use a guard.')
    }
    if(actors.includes(o.k)&&!world.nav.reachable(alpha,o))
      warn('isolated',where,'Guard is isolated from Alpha.','Open an approach or confirm this is a deliberate lookout.')
  }
  const zone=map.battlefield?.territory
  for(const [i,g] of (map.forces?.groups??[]).entries())if(g.enabled){
    for(const key of ['starts','gates','route','destinations','posts'])for(const [index,p] of (g[key]??[]).entries()){
      const field='forces.groups.'+i+'.'+key+'.'+index
      check(p,{field})
      if(p.to)check(p.to,{field:field+'.to'})
    }
  }
  if(zone&&!map.forces){
    for(const [side,team] of zone.sides.entries()){
      for(const key of ['starts','spawns','route'])for(const [index,p] of team[key].entries())
        check(p,{field:'battlefield.territory.sides.'+side+'.'+key+'.'+index})
    }
  }else for(const target of map.intel??[])check(target,{item:target.index,case:target.code})
  for(const [i,op] of (map.operations??[]).entries()){
    for(const {area,id} of operationPoints(op)){
      check(area,{operation:i+1,marker:id})
      if(area.other)check(area.other,{operation:i+1,marker:id,alternate:true})
      for(const p of area.alternates??[])check(p,{operation:i+1,marker:id,alternate:true})
    }
  }
}

// Initialize the engine's actual formation slots, loadouts and patrol
// routes. No input, simulation tick, renderer or network is involved.
function inspectDeployment(map,world,metrics,warn){
  const classic=!map.deployment?.index,reported=new Set()
  for(const coop of [false,true]){
    const sim=classic?new Mission(world.map,{world,coop}):new Mission(map,{coop})
    const side=coop?'coop':'solo',live=sim.combatants.filter(u=>u.hp>0)
    metrics[side+'Spawn']=sim.territory?{friendlies:sim.territory.starting[0],enemies:sim.territory.starting[1]}:{friendlies:sim.friendlies.filter(u=>u.hp>0).length,
      enemies:sim.guards.filter(u=>u.hp>0).length}
    if(sim.forces){
      metrics[side+'Spawn'].friendlies=live.filter(u=>u.side!==2).length
      if(sim.territory)metrics.territory[side]={starting:sim.territory.starting,reserves:sim.territory.reserves,
        replacements:sim.territory.replacements}
      for(const p of sim.forces.fields)if(p.opening)warn('force.deferred',{mode:side,group:p.spec.id},
        'An assembly is occupied. Missing opening soldiers must enter later through screened gates.',
        'Move assembly points away from the player squads or other formations.')
    }else if(sim.territory)for(const [f,side] of map.battlefield.territory.sides.entries()){
      if(sim.territory.starting[f]<side.start)warn('deployment-space',{mode:coop?'coop':'solo',side:f},
        'Some opening troops must wait for a clear deployment.',
        'Add another deployment point or move the existing one into a wider area.')
    }
    // Co-op also includes Alpha's soldiers. Report a shared problem once.
    const alpha=sim.players[0]
    for(const [i,u] of live.entries()){
      const where={mode:side,unit:u.name,id:u.id,...coord(u)}
      const key=[u.role,u.side,u.slot,u.x,u.z].join('/')
      if(!reported.has(key)&&(sim.world.blocked(u.x,u.z,.35)||!sim.world.nav.reachable(alpha,u))){
        reported.add(key)
        warn('spawn',where,'Unit starts blocked or disconnected from Alpha.',
          'Move the leader or enemy post onto a wider connected area.')
      }
      const other=live.find((q,j)=>j<i&&dist(q,u)<.7)
      if(!other)continue
      const pair=key+'/'+[other.side,other.x,other.z].join('/')
      if(reported.has(pair))continue
      reported.add(pair)
      warn('spawn-overlap',where,'Unit overlaps '+other.name+' '+other.id+'.',
        'Separate starts or clear room around the leader for a squad.')
    }
    if(!coop)inspectRoute(sim,warn)
    if(coop&&sim.operation&&sim.operation.limit>map.operations[map.deployment.index-1].limit)
      warn('timer',{operation:map.deployment.index},'Commander extends this seed to '+sim.operation.limit+' seconds.',
        'Allow a longer timer or review travel time on the route.')
  }
}

// Repair one explicitly selected, physically obstructed classic marker.
// Return a new Studio map. Do not move its operation counterpart or remove
// the obstruction. Reject imports that would normalize other author data.
export function repair(level,{item,radius=4,end:forceEnd=false}={}){
  if(!Number.isFinite(radius)||radius<=0||radius>18)throw Error('Choose a repair radius in (0,18] metres.')
  const map=readMission(textOf(level),{confirmedLarge:true,onNormalize(){
    throw Error('Repair needs a lossless Studio import. Review normalization first.')
  }})
  const o=Number.isSafeInteger(item)&&map.items[item]
  if(!o||!singles.includes(o.k)&&!actors.includes(o.k)||map.collectIntel&&o.k==='prisoner')
    throw Error('Select a blocked classic marker by zero-based item index.')
  const copy=cleanMap(map)
  planInteriors(copy)
  const world=new World(copy),blocked=p=>world.blocked(p.x,p.z,.4)
  const end=forceEnd||!blocked(o),target=end?o.to:o
  if(!target||!blocked(target))throw Error('Selected marker is not blocked.')
  const from=coord(target),safe=world.safe(target,.42),to=safe&&coord(safe)
  if(!to||dist(from,to)>radius||Math.max(Math.abs(to.x),Math.abs(to.z))>world.bound-1||
      blocked(to)||map.items.some(q=>q!==o&&(singles.includes(q.k)||actors.includes(q.k))&&dist(q,to)<1))
    throw Error('No safe nearby point within the repair radius. Set a new location explicitly.')
  move(map,{index:item,end},to)
  return {map,change:{item,kind:o.k,end,from,to}}
}
