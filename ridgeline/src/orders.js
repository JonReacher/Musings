// Clockwise from twelve o'clock. The tactical map owns all waypoint edits.
export const actions={
  hold:['Hold position','stop','Stop here. Keep any planned stops.','movement'],
  free:['Weapons free','cross','Engage visible enemies within squad skill range.','contact'],
  follow:['Regroup','group','Return to formation and follow me.','movement'],
  silent:['Hold fire','quiet','Fire only in response to an attacker or a numbered sync shot.','contact'],
  roe:['Fire rule','switch','Switch between Hold fire and Weapons free.','contact'],
  cover:['Cover direction','eye','Watch the compass heading you face.','contact'],
  swivel:['Head on a swivel','eye','Scan all around.','contact'],
  move:['Move here','move','Move to the point in your sights.','movement'],
  moveRoute:['Move route','march','Follow the planned stops under the current fire rule.','movement'],
  route:['Add waypoint','route','Plan a stop without moving.','movement'],
  recon:['Recon point','eye','Scan and report sightings at this stop.','movement'],
  undoPoint:['Undo last','undo','Remove the last planned stop.','movement'],
  clearDraft:['Clear draft','bin','Erase planned stops. Active orders continue.','movement']
}
export const defaults={main:['hold','free','follow','silent']}
export const targeted=['move','route','recon']
export function sector(x,y,threshold=.2){
  if(x*x+y*y<threshold*threshold)return -1
  return (Math.round(Math.atan2(x,-y)*2/Math.PI)+4)%4
}

export const MAX_STOPS=6
export const draftEdits=['route','recon','undoPoint','clearDraft']
export const hasRoute=o=>['move','recon'].includes(o.mode)&&o.points.length>0
export const selectedPairs=(teams,group)=>group?[teams[group-1]]:teams

// Keeping the cursor in place lets the player change the most recent
// stop between a pass-through waypoint and a recon stop, even at the cap.
export function canChangeStop(o,id,goal){
  const last=o.draft.at(-1)
  return !!(last&&goal&&!!last.recon!==(id==='recon')&&
    (last.x-goal.x)**2+(last.z-goal.z)**2<.25)
}

export function unavailable(id,pairs,goal=null){
  if(['moveRoute','undoPoint','clearDraft'].includes(id)&&!pairs.some(o=>o.draft.length))return 'Add a waypoint first.'
  if(['route','recon'].includes(id)&&pairs.every(o=>o.draft.length===MAX_STOPS&&!canChangeStop(o,id,goal)))return 'Six waypoints per route.'
  return ''
}

export function sameRoute(a,b){
  return a.length===b.length&&a.every((p,i)=>p.x===b[i].x&&p.z===b[i].z&&!!p.recon===!!b[i].recon)
}

export function routes(o){
  const list=[]
  if(hasRoute(o))list.push({kind:'active',points:o.points,first:o.completed+1})
  if(o.draft.length)list.push({kind:'draft',points:o.draft,first:1})
  return list
}

export function squadRoutes(teams){
  const list=[]
  for(let k=0;k<2;k++)for(const r of routes(teams[k])){
    const shared=list.find(t=>t.kind===r.kind&&t.first===r.first&&sameRoute(t.points,r.points))
    if(shared)shared.pair=0
    else list.push({...r,pair:k+1})
  }
  return list
}
