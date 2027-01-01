import {dist} from './world.js'
import {groupOf,lookPoint} from './sim.js'
import {actions,unavailable} from './orders.js'
import {waypoint} from './tactics.js'
import {livePairs,liveSoldiers} from './commands.js'

export function orderProblem(sim,side,group,id,point){
  if(!sim.players[side].hp)return 'Wait for a revive.'
  const pairs=livePairs(sim,side,group)
  if(!pairs.length)return 'No soldier available. Change selection.'
  if(point?.offMap&&['move','route','recon'].includes(id))return 'Aim inside the mission area.'
  return unavailable(id,pairs,point&&(id==='route'||id==='recon')?waypoint(sim.world,point):null)
}

// A route can be launched while looking anywhere. Never use the crosshair
// to redirect an unplanned group when a different group has waypoints.
export function quickOrder(sim,side,group,yaw,pitch){
  const p=sim.players[side],live=liveSoldiers(sim,side,group)
  if(!p.hp)return {reason:'Wait for a revive'}
  if(!live.length)return {reason:'No soldier available'}
  const planned=livePairs(sim,side,group).filter(o=>o.draft.length)
  if(planned.length){
    const range=Math.min(...planned.map(o=>dist(p,o.draft[0])))
    return {id:'moveRoute',point:null,label:actions.moveRoute[0],range:Math.round(range)}
  }
  const target=lookPoint(sim,p,yaw,pitch)
  if(target.offMap)return {reason:'Aim at terrain'}
  const goal=waypoint(sim.world,target)
  if(!goal)return {reason:'Position blocked'}
  const blocked=new Set(live.filter(a=>!sim.world.nav.reachable(a,goal)).map(groupOf))
  if(live.every(a=>blocked.has(groupOf(a))))return {reason:'No route'}
  return {id:'move',point:goal,label:actions.move[0],range:Math.round(dist(p,goal))}
}
