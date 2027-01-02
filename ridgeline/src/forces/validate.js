import {forceBudget,inside,MAX_SLOTS,strength} from './format.js'

// Syntax errors stop the reader. Spatial and ownership errors stay
// repairable in an editable draft and block deployment in both clients.
export function forceIssues(map,checkGroup){
  if(!map.forces)return []
  const issues=[],buildings=new Map(),owners=new Set(),posts=[]
  function add(code,field,cause,fix,point,severity='error'){
    const location={field}
    if(point)Object.assign(location,{x:point.x,z:point.z})
    issues.push({severity,code:'force.'+code,location,cause,fix})
  }
  const budget=forceBudget(map)
  if(budget.slots>MAX_SLOTS)add('slots','forces.groups',budget.slots+' fixed slots exceed '+MAX_SLOTS+'.',
    'Reduce caps or dedicated posts, including the largest operation roster.')
  if(budget.initial>budget.cap)add('budget','forces.cap',budget.initial+' opening and authored AI seats exceed '+budget.cap+'.',
    'Raise the map cap or reduce opening strengths.')
  else if(budget.peak>budget.cap)add('queue','forces.cap','Combined demand can reach '+budget.peak+' AI.',
    'Expect queued arrivals when the shared cap is reached.',null,'warning')
  for(const [i,o] of map.items.entries()){
    if(o.k==='guard'||o.k==='patrol')posts.push(o)
    if(!o.forceId)continue
    if(buildings.has(o.forceId))add('owner','items.'+i+'.forceId','Duplicate building ID '+o.forceId+'.',
      'Assign the copy a new building ID.',o)
    buildings.set(o.forceId,o)
  }
  const groups=map.forces.groups
  let squadOwner=false
  for(const [i,g] of groups.entries()){
    const path='forces.groups.'+i
    const issue=(code,key,cause,fix,p,severity)=>add(code,path+(key?'.'+key:''),g.name+' · '+cause,fix,p,severity)
    if(!g.enabled){
      for(const [j,s] of (g.shelters??[]).entries())if(!buildings.has(s.building))
        issue('missing','shelters.'+j,'Missing building '+s.building+'.','Repair this allocation before enabling the group.',null,'warning')
      continue
    }
    if(strength(g)>g.cap)issue('cap','cap','Starting strength exceeds this group’s cap.','Raise the cap or reduce starting strength.')
    if(!strength(g)&&!g.reserve)issue('empty','reserve','This group has no soldiers.','Add soldiers or disable the group.')
    if(g.policy==='garrison'){
      let allocated=0
      for(const [j,s] of g.shelters.entries()){
        const key='shelters.'+j
        const o=buildings.get(s.building)
        if(!o)issue('missing',key,'Missing building '+s.building+'.','Reassign this allocation to a walk-in building.')
        else if(!inside(o,g.area))issue('boundary',key,'Building '+s.building+' is outside the sector.','Move the boundary or select a local building.',o)
        if(owners.has(s.building))issue('owner',key,'Building '+s.building+' has two allocations.','Use one allocation per building.',o)
        owners.add(s.building)
        allocated+=s.count
      }
      if(allocated!==g.reserve)issue('allocation','shelters',allocated+' assigned for '+g.reserve+' reserves.',
        'Allocate the exact reserve total to eligible shelters or adjust the reserve.')
      for(const [j,p] of g.posts.entries()){
        if(!inside(p,g.area)||p.to&&!inside(p.to,g.area))issue('boundary','posts.'+j,'A post or patrol leaves the sector.',
          'Keep both ends inside the boundary.',p)
        if(posts.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<1.15**2))
          issue('owner','posts.'+j,'Overlapping post or duplicate ownership.','Separate the starting posts by 1.15 m.',p)
        posts.push(p)
      }
      if(groups.slice(0,i).some(other=>other.enabled&&other.policy==='garrison'&&
        Math.hypot(other.area.x-g.area.x,other.area.z-g.area.z)<other.area.radius+g.area.radius))
        issue('overlap','area','Garrison boundaries overlap.','Check which shelters can hear the same event.',g.area,'warning')
    }else{
      if(g.includeSquads){
        if(g.faction!=='friendly'||squadOwner||g.start<6)
          issue('owner','includeSquads','Only one friendly formation may include the player squads, with at least six starting seats.',
            'Count player squads once, or set strengths for autonomous soldiers alone.')
        squadOwner=true
      }
      for(const key of ['starts','gates','destinations'])if(!g[key].length)
        issue('missing',key,'No '+key+' assigned.','Place at least one point on the map.')
      for(const [j,p] of g.destinations.entries())if(!inside(p,g.area))
        issue('boundary','destinations.'+j,'Destination outside fighting area.','Move the destination into the assigned area.',p)
      for(const [j,p] of g.gates.entries())if(Math.hypot(g.area.x-p.x,g.area.z-p.z)<g.area.radius+p.radius+g.setback)
        issue('staging','gates.'+j,'The staging area is too close to the fighting area.',
          'Move the entire gate beyond the configured setback.',p)
    }
    checkGroup?.(g,issue,buildings)
  }
  return issues
}
