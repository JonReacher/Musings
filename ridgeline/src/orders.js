// Slot identifiers are stable across saves. Angles run clockwise from twelve o'clock.
export const actions={
  move:['Move here','move','Go straight to this marker. Keep any planned stops.','movement'],
  hold:['Hold position','stop','End the active route and hold here. Keep the draft.','movement'],
  follow:['Regroup','group','Return to formation and follow me.','movement'],
  route:['Add waypoint','route','Plan a stop without moving. Use Move route to start.','movement'],
  recon:['Recon point','eye','Observe here. Report sightings and return fire if attacked.','movement'],
  moveRoute:['Move route','march','Follow the planned stops with the chosen travel fire rule.','movement'],
  undoPoint:['Undo last','undo','Remove the last planned stop.','movement'],
  clearDraft:['Clear draft','bin','Erase planned stops. Active orders continue.','movement'],
  pauseRoute:['Pause route','pause','Pause or resume an active route without losing stops.','signals'],
  flankL:['Flank left','left','Approach the marker by a wide arc to the left.','movement'],
  flankR:['Flank right','right','Approach the marker by a wide arc to the right.','movement'],
  slip:['Infiltrate','quiet','Crouch and hold fire while moving to the marker.','movement'],
  push:['Assault','bolt','Advance to the marker with weapons free.','movement'],
  cover:['Take cover','shield','Find nearby cover from the marked direction.','movement'],
  watch:['Watch sector','eye','Stay here and watch a 116° sector. Fire rules still apply.','contact'],
  suppress:['Suppress','burst','Fire toward the marker for seven seconds, then hold.','contact'],
  free:['Weapons free','cross','Fire on visible threats within range.','contact'],
  silent:['Hold fire','quiet','Stay silent even when taking fire.','contact'],
  return:['Return fire','shield','Only shoot after the enemy opens fire.','contact'],
  sync:['On my shot','trigger','Hold fire until I shoot, then engage.','contact'],
  focus:['Focus fire','target','Engage the guard nearest the marker, then hold fire.','contact'],
  roe:['Fire rule','switch','Cycle hold fire, return fire, weapons free and on my shot.','contact'],
  sneak:['Stay low','low','Stay crouched, even when I stand.','formation'],
  match:['Match stance','person','Stand or crouch with me.','formation'],
  wedge:['Wedge','wedge','Form a V behind me when following.','formation'],
  line:['Line','line','Follow side by side for a wide front.','formation'],
  column:['Column','column','Follow in single file through narrow spaces.','formation'],
  tight:['Close up','tight','Use close spacing for routes and formations.','formation'],
  spread:['Spread out','spread','Use wide spacing between soldiers.','formation'],
  normal:['Reset spacing','normal','Use standard spacing between soldiers.','formation'],
  mark:['Mark target','pin','Share this location or tag a visible enemy for both squads.','contact'],
  danger:['Danger','alert','Warn your partner about this position.','signals'],
  rally:['Rally point','flag','Suggest a rendezvous to your partner.','signals'],
  ready:['Ready','check','Tell the other squad you are in position.','signals'],
  stage:['Stand by','pause','Queue your next order for a synchronized start.','signals'],
  go:['Execute','play','Both squads carry out all orders on standby.','signals'],
  clear:['Cancel standby','close','Clear standby for this selection. Keep planned stops.','signals'],
  help:['Medic','med','Send a selected soldier who can reach a downed ally in time.','signals']
}
export const pages={main:'Quick orders',movement:'Movement',contact:'Engagement',formation:'Formation',signals:'Coordination'}
for(const k of Object.keys(pages))if(k!=='main')actions['@'+k]=[pages[k],{movement:'route',contact:'cross',formation:'wedge',signals:'radio'}[k],'Open '+pages[k].toLowerCase()+' orders.','menus']
export const defaults={
  main:['move','route','@contact','@signals','moveRoute','@formation','hold','@movement'],
  movement:['undoPoint','flankR','push','cover','follow','slip','clearDraft','flankL'],
  contact:['free','focus','suppress','sync','silent','return','watch','mark'],
  formation:['wedge','line','spread','match','column','sneak','tight','normal'],
  signals:['go','ready','pauseRoute','rally','stage','clear','help','danger']
}
export const presets={Balanced:defaults.main,Stealth:['slip','watch','sync','@signals','follow','sneak','silent','@movement'],Assault:['push','flankR','suppress','free','follow','cover','help','flankL']}
export const targeted=['move','route','recon','watch','suppress','flankL','flankR','push','slip','cover','focus','mark','danger','rally']
export function validLayout(data){
  return Object.fromEntries(Object.keys(defaults).map(page=>[page,defaults[page].map((id,j)=>{
    const v=data?.[page]?.[j]
    return typeof v==='string'&&Object.hasOwn(actions,v)&&v!=='@'+page?v:id
  })]))
}
export function sector(x,y,threshold=.2){
  if(x*x+y*y<threshold*threshold)return -1
  return (Math.round(Math.atan2(x,-y)*4/Math.PI)+8)%8
}
export function assign(layout,page,slot,id){
  if(!layout[page]||!Number.isInteger(slot)||slot<0||slot>7||!Object.hasOwn(actions,id)||id==='@'+page)return
  const prev=layout[page].indexOf(id)
  if(prev!==-1)layout[page][prev]=layout[page][slot]
  layout[page][slot]=id
}

export const MAX_STOPS=6
export const draftEdits=['route','recon','undoPoint','clearDraft']
export const routeRule=o=>o.draftRoe??o.preSync??o.roe
export const hasRoute=o=>['move','recon'].includes(o.mode)&&o.points.length>0
export const selectedPairs=(teams,group)=>group?[teams[group-1]]:teams
export const stagedLabel=o=>o.cmd==='pauseRoute'&&o.paused===false?'Resume route':actions[o.cmd][0]
// Signals, draft edits and rescue requests take effect immediately. Only
// orders that Stand by can hold may use the wheel's one-press shortcut.
export function canStage(id){
  return typeof id==='string'&&Object.hasOwn(actions,id)&&!id.startsWith('@')&&!draftEdits.includes(id)&&
    !['mark','danger','rally','ready','stage','go','clear','help'].includes(id)
}

// Keeping the cursor in place lets the player change the most recent
// stop between a pass-through waypoint and a recon stop, even at the cap.
export function canChangeStop(o,id,goal){
  const last=o.draft.at(-1)
  return !!(last&&goal&&!!last.recon!==(id==='recon')&&
    (last.x-goal.x)**2+(last.z-goal.z)**2<.25)
}

export function unavailable(id,pairs,goal=null){
  if(['moveRoute','undoPoint','clearDraft'].includes(id)&&!pairs.some(o=>o.draft.length||id==='clearDraft'&&o.draftRoe))return 'Add a waypoint first.'
  if(id==='pauseRoute'&&!pairs.some(hasRoute))return 'No active route to pause.'
  if(['route','recon'].includes(id)&&pairs.every(o=>o.draft.length===MAX_STOPS&&!canChangeStop(o,id,goal)))return 'Six waypoints per route.'
  return ''
}

export function sameRoute(a,b){
  return a.length===b.length&&a.every((p,i)=>p.x===b[i].x&&p.z===b[i].z&&!!p.recon===!!b[i].recon)
}
// Both map and HUD show the same numbered stops. A frozen standby copy
// gets its own markers only once the player changes the working draft.
export function routes(o){
  const list=[]
  if(hasRoute(o))list.push({kind:o.paused?'paused':'active',points:o.points,first:o.completed+1})
  const waiting=o.staged?.points
  if(waiting?.length)list.push({kind:'staged',points:waiting,first:1})
  if(o.draft.length&&(!waiting||!sameRoute(o.draft,waiting)))list.push({kind:'draft',points:o.draft,first:1})
  return list
}

// When All four share a route, draw a single set of pins for both pairs.
export function squadRoutes(teams){
  const list=[]
  for(let k=0;k<2;k++)for(const r of routes(teams[k])){
    const shared=list.find(t=>t.kind===r.kind&&t.first===r.first&&sameRoute(t.points,r.points))
    if(shared)shared.pair=0
    else list.push({...r,pair:k+1})
  }
  return list
}

// A single staged target is a place to watch, attack or move to, not a
// numbered route stop. Keep the pair identifier on split assignments.
export function fieldPins(teams){
  const pins=squadRoutes(teams)
  for(const [k,o] of teams.entries()){
    const order=o.staged
    if(!order?.p)continue
    const points=[order.p]
    const shared=pins.find(pin=>pin.order?.cmd===order.cmd&&sameRoute(pin.points,points))
    if(shared)shared.pair=0
    else pins.push({kind:'staged',points,order,pair:k+1})
  }
  return pins
}
