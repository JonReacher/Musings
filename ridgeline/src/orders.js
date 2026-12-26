// Slot identifiers are stable across saves. Angles run clockwise from twelve o'clock.
export const actions={
  move:['Move here','move','Move to the marker, then hold.','movement'],
  hold:['Hold position','stop','Stop now. Keep the current fire rule.','movement'],
  follow:['Regroup','group','Return to formation and follow me.','movement'],
  route:['Add waypoint','route','Append a stop to this route. Up to six per pair.','movement'],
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
  mark:['Mark target','pin','Share this location or tag a visible enemy for both squads.','signals'],
  danger:['Danger','alert','Warn your partner about this position.','signals'],
  rally:['Rally point','flag','Suggest a rendezvous to your partner.','signals'],
  ready:['Ready','check','Tell the other squad you are in position.','signals'],
  stage:['Stand by','pause','Queue your next order for a synchronized start.','signals'],
  go:['Execute','play','Both squads carry out all orders on standby.','signals'],
  clear:['Cancel plan','close','Discard staged orders for this selection.','signals'],
  help:['Medic','med','Send the nearest selected soldier to revive a downed ally.','signals']
}
export const pages={main:'Quick orders',movement:'Movement',contact:'Engagement',formation:'Formation',signals:'Coordination'}
for(const k of Object.keys(pages))if(k!=='main')actions['@'+k]=[pages[k],{movement:'route',contact:'cross',formation:'wedge',signals:'radio'}[k],'Open '+pages[k].toLowerCase()+' orders.','menus']
export const defaults={
  main:['move','watch','@contact','@signals','follow','@formation','hold','@movement'],
  movement:['move','flankR','push','cover','follow','slip','route','flankL'],
  contact:['free','focus','suppress','sync','silent','return','watch','roe'],
  formation:['wedge','line','spread','match','column','sneak','tight','normal'],
  signals:['go','ready','mark','rally','stage','clear','help','danger']
}
export const presets={Balanced:defaults.main,Stealth:['slip','watch','sync','@signals','follow','sneak','silent','@movement'],Assault:['push','flankR','suppress','free','follow','cover','help','flankL']}
export const targeted=['move','route','watch','suppress','flankL','flankR','push','slip','cover','focus','mark','danger','rally']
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
