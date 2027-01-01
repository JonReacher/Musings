import {inZone,checkpointDuty,linkedSearch} from './operation.js'

// Both leaders read the same resolved plan and live counters. Never derive
// elapsed time or completion locally from a player's own arrival.
export const OPTIONAL='#d9b5ff',LOCKED='#b5c1bc'
export const currentStage=op=>op.stages[op.stage??0]
export const available=g=>!g.done&&(g.active??!g.after)
export const hasExit=op=>op.stages.some(s=>s.goals.some(g=>g.kind==='extract'))
export const goalRadius=g=>g.kind==='survive'?0:g.kind==='search'||g.kind==='disable'?3.35:4.8
function coveredSearch(g,sim){
  if(!g.done||g.kind!=='secure'||!sim?.operation)return
  const search=linkedSearch(currentStage(sim.operation),g)
  if(search?.active)return search
}
export const atGoal=(sim,g,u)=>g.kind==='search'||g.kind==='disable'?sim.inReach(u,g):
  g.kind!=='survive'&&inZone(sim,g,u)
export const remaining=(total,elapsed=0)=>Math.max(0,Math.ceil(total-elapsed-1e-6))
export function operationClock(sim){
  const {limit}=sim.operation
  const seconds=limit?remaining(limit,sim.time):Math.floor(sim.time)
  const pad=v=>String(v).padStart(2,'0')
  return pad(Math.floor(seconds/60))+':'+pad(seconds%60)
}
export const stageRule=stage=>{
  const count=stage.goals.filter(g=>!g.optional).length
  return count===1?'Required':stage.mode==='any'?'Any one':'All '+count
}

export function operationLegend(map){
  if(map.operation.story)return '<div class="legend row wrap"><span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span></div>'
  const op=map.operation,goals=currentStage(op).goals
  return `<div class="legend row wrap op-legend">
    <span class="orange">◇ Objective</span>
    ${goals.some(g=>g.optional)?`<span style="color:${OPTIONAL}">◇ Bonus</span>`:''}
    ${goals.some(g=>g.after)?`<span style="color:${LOCKED}">◇ Later</span>`:''}
    ${hasExit(op)?'<span class="sea">◯ Extraction</span>':''}
    <span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span>
  </div>`
}

// Keep the little counters short enough for a single line alongside a
// 28-character title. The larger map gives the full instruction at the pin.
export function goalStatus(g,sim,side){
  if(g.done){
    const search=coveredSearch(g,sim)
    if(search){
      const duty=checkpointDuty(sim,search,sim.players[search.side])
      return duty.alone?'Manual':duty.contested?'Contested':duty.blocked?'Hold here':'Held'
    }
    return 'Done'
  }
  if(!available(g))return g.after?'After '+'ABCD'[g.after-1]:'Closed'
  if(g.breach>0)return 'Lost in '+remaining(10,g.breach)+'s'
  if(g.contested)return 'Contested'
  const duty=g.holdPoint&&sim&&checkpointDuty(sim,g,sim.players[g.side])
  if(duty?.blocked)return 'Hold '+duty.point.code
  const time=remaining((g.seconds-(g.elapsed??0))*(duty?.alone?3:1))+'s'
  if(g.side>=0)return (g.side===side?'You':g.side?'Bravo':'Alpha')+' · '+time
  if(g.kind==='extract'&&sim.coop){
    const standing=sim.players.filter(p=>p.hp>0)
    const count=standing.filter(p=>inZone(sim,g,p)).length
    if(count<standing.length)return count+'/'+standing.length+' in zone'
  }
  return time
}

export function goalTask(g,sim,side,pad,interact){
  const search=coveredSearch(g,sim)
  if(search){
    const duty=checkpointDuty(sim,search,sim.players[search.side])
    return duty.contested?'Clear guards':duty.alone?'Complete':'Guard the point'
  }
  if(g.done)return 'Complete'
  if(!available(g)&&!g.after)return 'No longer active'
  if(g.breach>0)return 'Retake now'
  if(g.contested)return 'Clear guards'
  if(g.side>=0)return g.side===side?'Stay close':'Cover partner'
  if(g.holdPoint&&available(g)&&sim){
    const duty=checkpointDuty(sim,g,sim.players[g.side])
    if(duty.blocked)return duty.blocked
    if(duty.alone)return 'Copy alone'
  }
  const key='['+(interact||(pad?'A':'E'))+'] '
  switch(g.kind){
    case 'secure':return 'Secure'
    case 'hold':return 'Hold'
    case 'defend':return g.taken?'Defend':'Take and defend'
    case 'survive':return 'Survive anywhere'
    case 'search':return key+'Search'
    case 'disable':return key+'Disable or AT'
    case 'extract':return sim.coop?'Gather leaders':'Extract'
  }
}

export function reserveLabel(op){
  return op.support?'Reserve · Stage '+op.support:'Off'
}

export function goalHint(g,sim,side,pad,interact){
  if(coveredSearch(g,sim))return 'Keep one teammate on this point during the search'
  if(g.done)return 'Complete'
  if(!available(g))return g.after?'Complete '+'ABCD'[g.after-1]+' first':'No longer active'
  if(g.breach>0)return 'Retake the position in '+remaining(10,g.breach)+'s'
  if(g.contested)return 'Clear the zone of guards'
  if(g.side>=0)return g.side===side?'Stay here':(g.side?'Bravo':'Alpha')+' is working here'
  if(g.holdPoint)return 'Keep a teammate at '+'ABCD'[g.after-1]+' while searching'
  const key='['+(interact||(pad?'A':'E'))+']'
  switch(g.kind){
    case 'secure':return 'Occupy the zone and clear all guards'
    case 'hold':return 'Keep a friendly inside the zone'
    case 'defend':return g.taken?'Keep guards from taking the position':'Take the position and defend it'
    case 'survive':return 'Stay alive anywhere'
    case 'search':return key+' at the marker, then stay close'
    case 'disable':return key+' at the marker or hit the vehicle with AT'
    case 'extract':return sim.coop?'Gather all standing leaders in the zone':'Stay inside the extraction zone'
  }
}

// The map and field use the same screen-space convention. Displace labels,
// never the pins. Nearby labels, the reticle and HUD controls all reserve
// boxes using half extents. Try nearby clear positions first.
const shifts=[0,-1,1,-2,2]
export function placeLabel(x,y,half,high,used,frame){
  const {left,right,top,bottom}=frame
  const dx=half+23,dy=2*high+6
  const cx=Math.max(left+half,Math.min(right-half,x))
  const cy=Math.max(top+high,Math.min(bottom-high,y))
  for(let row=0;row<9;row++){
    for(let k=0;k<(row?10:5);k++){
      const u=cx+shifts[k%5]*dx
      const v=cy+(k<5?-1:1)*row*dy
      if(u-half<left||u+half>right||v-high<top||v+high>bottom)continue
      let clear=true
      for(const box of used)if(Math.abs(u-box.x)<half+box.half+4&&Math.abs(v-box.y)<high+box.high+3){
        clear=false
        break
      }
      if(clear){
        const rect={x:u,y:v,half,high}
        used.push(rect)
        return rect
      }
    }
  }
  return null
}
