import {coverLabel,validHeading} from './awareness.js'
import {groupName} from './squad.js'
import {actions,targeted,draftEdits,MAX_STOPS,canChangeStop} from './orders.js'
import {nearCase} from './intel.js'
import {beginReload} from './firing.js'
import {identify,clearSync} from './sync.js'
import {sanitizePoint,roes,groupOf} from './sim.js'
import {dist2,clamp,PI} from './world.js'
import {waypoint} from './tactics.js'
import {throwGrenade} from './grenades.js'

export function liveSoldiers(sim,side,group){
  return sim.squads[side].filter(a=>a.hp>0&&(!group||groupOf(a)===group-1))
}
export function livePairs(sim,side,group){
  return sim.teams[side].filter((_,k)=>(!group||group===k+1)&&
    sim.squads[side].some(a=>groupOf(a)===k&&a.hp>0))
}
export function holdOrder(sim,side,group){
  const live=liveSoldiers(sim,side,group)
  return live.length&&live.every(a=>sim.teams[side][groupOf(a)].mode==='hold')?'follow':'hold'
}

function reachable(w,actors,points){
  return points.length&&actors.every(a=>w.nav.reachable(a,points[0]))&&
    points.every((p,i)=>i===0||w.nav.reachable(points[i-1],p))
}

function editDraft(w,o,actors,cmd,loc){
  if(cmd==='route'||cmd==='recon'){
    const stop=waypoint(w,loc)
    if(!stop)return 'That position is blocked'
    const prev=o.draft.at(-1)
    if(canChangeStop(o,cmd,stop)){
      if(cmd==='recon')prev.recon=true
      else delete prev.recon
      return ''
    }
    if(o.draft.length>=MAX_STOPS)return 'Six waypoints per route'
    if(prev&&dist2(prev,stop)<.25)return 'Choose a different waypoint'
    if(!reachable(w,prev?[prev]:actors,[stop]))return 'No route to that position'
    if(cmd==='recon')stop.recon=true
    o.draft.push(stop)
  }else if(!o.draft.length)return 'No planned stops'
  else if(cmd==='undoPoint')o.draft.pop()
  else o.draft=[]
  return ''
}

// Resolve intent in the authoritative simulation. A guest can press Down
// twice or change fire rules before the first state update arrives.
export const commandTypes=['reload','ammo','interact','order','quick','awareness','toggleHold','identify','clearSync',
  'swap','switch','vault','takedown','tag','tool','throw']
export function applyCommand(sim,side,type,args){
  const lead=sim.players[side]
  if(!lead||sim.status!=='live'||!Array.isArray(args)||!commandTypes.includes(type))return
  if(lead.transport!=null&&type!=='interact'){
    sim.message('Exit the jeep first',side)
    return false
  }
  if(type==='swap')return !args.length&&sim.swapWeapon(side)
  if(type==='reload'){sim.reload(side);return}
  if(type==='throw')return args.length===3&&throwGrenade(sim,lead,...args)
  if(type==='ammo')return !args.length&&beginReload(sim,lead,true)
  if(type==='tool'){
    const [yaw,pitch]=args
    if(args.length!==2||!Number.isFinite(yaw)||Math.abs(yaw)>2*PI||!Number.isFinite(pitch)||pitch< -1.37||pitch>1.29)return false
    return sim.useTool(side,yaw,pitch)
  }
  if(type==='interact'){sim.interact(side);return}
  if(type==='switch'){
    if(args[0]==null||Number.isSafeInteger(args[0]))return sim.switchSoldier(side,args[0])
    return false
  }
  if(type==='vault'||type==='takedown'||type==='tag'){
    const yaw=Number.isFinite(args[0])?clamp(args[0],-2*PI,2*PI):lead.yaw
    if(type==='vault')return sim.vault(side,yaw)
    if(type==='takedown')return sim.takedown(side,yaw)
    return sim.tag(side,yaw,Number.isFinite(args[1])?clamp(args[1],-1.37,1.29):lead.pitch)
  }
  const [group,id,p]=args
  if(![0,1,2].includes(group))return
  if(type==='awareness'){
    const yaw=args[1]
    if(args.length!==2||!validHeading(yaw))return false
    const pairs=livePairs(sim,side,group)
    return pairs.length&&pairs.every(o=>o.watch!=null)?
      sim.order(side,group,'swivel'):sim.order(side,group,'cover',yaw)
  }
  if(type==='toggleHold')return sim.order(side,group,holdOrder(sim,side,group))
  if(type==='clearSync')return clearSync(sim,side,group)
  if(type==='order'&&id==='cover')return sim.order(side,group,id,p)
  const point=sanitizePoint(p,sim.world.bound)
  if(p?.id!=null){
    if(!point||!Number.isSafeInteger(p.id))return
    point.id=p.id
  }
  if(type==='identify')return identify(sim,side,group,point)

  if(type==='quick'&&id!=='move'&&id!=='moveRoute')return false
  return sim.order(side,group,id,point)
}

// Movement, awareness and fire rules are independent of numbered targets.
// A draft only belongs to its selected group, even if the other group is moving.
export function issue(sim,side,group,cmd,p=null){
  const lead=sim.players[side],loc=sanitizePoint(p,sim.world.bound)
  if(!lead||![0,1,2].includes(group)||typeof cmd!=='string'||!Object.hasOwn(actions,cmd))return false
  if(cmd==='cover'&&!validHeading(p))return false
  if(lead.hp<=0){sim.message('Wait for a revive to issue orders',side);return false}
  const alive=liveSoldiers(sim,side,group),teams=sim.teams[side]
  // Resolve against the latest host state, even if the guest is one frame behind.
  if(cmd==='move'&&alive.some(a=>teams[groupOf(a)].draft.length))cmd='moveRoute'
  if(targeted.includes(cmd)&&!loc)return false
  const selected=group?[group-1]:[0,1]
  // A mixed selection goes to the safer rule on its first toggle.
  const rule=cmd==='roe'?(alive.every(a=>teams[groupOf(a)].roe==='hold')?'free':'hold'):
    cmd==='silent'?'hold':cmd==='free'?'free':null
  const results=[]
  for(const k of selected){
    const o=teams[k],actors=alive.filter(a=>groupOf(a)===k)
    let label=actions[cmd][0]
    const reject=reason=>results.push({k,label:reason})
    if(!actors.length){reject('No soldier available');continue}
    if(cmd==='cover'||cmd==='swivel'){
      if(cmd==='cover'){
        o.watch=p%(2*PI)
        label=coverLabel(o.watch)
      }else delete o.watch
    }else if(draftEdits.includes(cmd)){
      const pin=cmd==='recon'?nearCase(sim,loc,4)??loc:loc
      const error=editDraft(sim.world,o,actors,cmd,pin)
      if(error){reject(error);continue}
      label=o.draft.length?o.draft.length+' planned'+(cmd==='recon'?' · Recon':''):cmd==='undoPoint'?'Last stop removed':'Draft cleared'
    }else if(rule){
      o.roe=rule
      if(o.preSync!=null)o.preSync=rule
      label=roes[rule]
      for(const a of actors){
        a.target=null;a.aimTarget=null;a.aim=false
        if(rule==='hold')a.burst=0
      }
    }else{
      let points=[]
      if(cmd==='move'||cmd==='moveRoute'){
        if(cmd==='moveRoute'){
          if(!o.draft.length){reject('No planned stops');continue}
          points=o.draft
        }else{
          const goal=sim.world.safe(loc)
          if(!goal){reject('That position is blocked');continue}
          points=[goal]
        }
        if(!reachable(sim.world,actors,points)){reject('No route to that position');continue}
        if(cmd==='moveRoute')o.draft=[]
        label+=' · '+roes[o.roe]
      }
      o.mode=points.length?'move':cmd
      o.points=points;o.completed=0;o.reconUntil=0;o.deployed=true
      for(const a of sim.squads[side])if(groupOf(a)===k){
        a.rescue=null;a.shelter=null;a.routeTime=0;a.path=[];a.target=null;a.aimTarget=null;a.aim=false
      }
    }
    results.push({k,label,ok:true})
  }
  const changed=results.filter(r=>r.ok)
  if(changed.length){
    sim.stats.commands++
    const recipient=changed.length===1?changed[0].k+1:group
    sim.emit('order',{side,group:recipient,requested:group,cmd:rule==='hold'?'silent':rule||cmd})
  }
  const text=results.every(r=>r.label===results[0].label)?
    (group?groupName(sim,side,group):'Squad')+'  /  '+results[0].label:
    results.map(r=>groupName(sim,side,r.k+1)+' · '+r.label).join('  /  ')
  sim.message(text,side)
  return !!changed.length
}
