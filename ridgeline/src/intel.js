import {bearing,diff,dist2} from './world.js'
import {eye} from './combat.js'

// A case belongs to the mission, never to an inventory slot. Two leaders
// may work different sites at once. Handoffs and deaths cannot duplicate it.
export const SEARCH_SECONDS=3
export const intelCount=s=>s.intel.filter(site=>site.done).length
export const intelExit=s=>s.map.collectIntel?'Reach extraction':'Extract north'
export const intelLabel=(s,site,separator=' ')=>site.code+separator+(s.map.collectIntel?site.file:site.name)
export const nearCase=(s,p,r=3.35)=>s.intel?.find(site=>!site.done&&dist2(site,p)<r*r)
export function objectiveSite(s,side){
  const p=s.players[side]
  let target=null
  for(const site of s.intel){
    if(site.done)continue
    if(site.search?.side===side)return site
    if(!target||dist2(p,site)<dist2(p,target))target=site
  }
  return target??s.extract
}
function ready(s,u,site){
  return u?.hp>0&&!u.bandage&&!u.melee&&!u.vault&&u.rescue==null&&u.attending==null&&u.reviver==null&&
    s.world.roomAt(u.x,u.z)===s.world.roomAt(site.x,site.z)&&s.inReach(u,site)&&s.world.clear(u,site,.04)
}
export function searchLabel(s,site){
  const task=site.search
  if(task.blocked)return site.name+' · Clear or suppress the guard'
  return s.units[task.helper].name+' · '+site.file+' '+Math.floor(task.elapsed/SEARCH_SECONDS*100)+'%'
}
export function intelInteraction(s,p){
  const site=nearCase(s,p)
  if(!site)return null
  if(s.world.roomAt(p.x,p.z)!==s.world.roomAt(site.x,site.z))
    return {action:'needHelp',label:'Enter the building to reach the case'}
  if(!ready(s,p,site))return null
  if(site.search)return {action:'busy',label:searchLabel(s,site)}
  let helper=null
  for(const u of s.friendlies){
    if(u!==p&&ready(s,u,site)&&(!helper||dist2(u,site)<dist2(helper,site)))helper=u
  }
  // A lone survivor can still finish after all possible helpers bleed out.
  // Downed squadmates can be revived and do not unlock this fallback.
  if(!helper&&s.friendlies.every(u=>u===p||u.dead))helper=p
  if(!helper)return {action:'needHelp',label:'Bring a teammate to the case'}
  return {action:'intel',site,helper,label:'Copy '+site.file.toLowerCase()+(helper===p?' alone':' with '+helper.name)+' · '+SEARCH_SECONDS+' s'}
}
export function beginSearch(s,site,lead,helper,pair=null){
  site.search={side:lead.side,lead:lead.id,helper:helper.id,pair,elapsed:0,blocked:false}
  s.message(site.name+'  /  Cover '+helper.name+' at the case')
}
export function interruptSearch(s,site){
  const pair=site.search?.pair
  site.search=null
  s.message(site.name+'  /  Search interrupted'+(pair!=null?' · Regroup and resend Recon':''))
}
// A case still takes two soldiers. In co-op the only search pair (0)
// spans two independent orders, so both must remain on final Recon.
const finalRecon=o=>o.mode==='recon'&&!o.points.length&&!o.paused
const onRecon=(s,side,k)=>s.coop?s.teams[side].every(finalRecon):finalRecon(s.teams[side][k])

export function reconArrival(s,side,k,stop){
  const site=nearCase(s,stop)
  if(!site||site.search)return
  const squad=s.squads[side]
  const pair=s.coop?squad:squad.slice(k*2,k*2+2)
  if(pair.some(a=>a.dead)){
    s.message(site.name+'  /  '+(s.coop?'Enter with a teammate':'Send another pair or enter with a teammate'),side)
  }else if(s.coop&&!squad[1-k].hp){
    s.message(site.name+'  /  Revive '+squad[1-k].name+' or enter with a teammate',side)
  }else if(s.coop&&!finalRecon(s.teams[side][1-k])){
    const other=s.teams[side][1-k],last=other.points.at(-1)
    if(!other.paused&&last?.recon&&nearCase(s,last)===site)return
    s.message(site.name+'  /  Send '+squad[1-k].name+' here on Recon',side)
  }else if(!pair.every(a=>ready(s,a,site)))
    s.message(site.name+'  /  Two soldiers needed · Regroup and resend Recon',side)
}
// A final Recon pin commits the whole pair. A passing observation stop
// never starts a search or strands one soldier while the route resumes.
function reconTeam(s,site){
  for(const p of s.players)for(let k=0;k<s.squads[p.side].length/2;k++){
    if(!onRecon(s,p.side,k))continue
    const a=s.squads[p.side][k*2],b=s.squads[p.side][k*2+1]
    if(!ready(s,a,site)||!ready(s,b,site))continue
    const first=dist2(a,site)<dist2(b,site)
    beginSearch(s,site,first?b:a,first?a:b,k)
    return
  }
}
function watched(s,site){
  // Cover, timing the sentry's scan and actual bullet suppression all
  // work. Guards around the far side of a wall cannot contest the case.
  return s.guards.some(g=>g.hp>0&&g.stress<=0&&dist2(site,g)<16**2&&
    (g.phase==='engage'||Math.abs(diff(bearing(g,site),g.yaw))<1.1)&&
    s.world.visible(g,site,eye(g),1.06))
}
export function updateIntel(s,dt,radius){
  if(!s.saved)for(const site of s.intel){
    if(site.done)continue
    if(!site.search)reconTeam(s,site)
    const t=site.search
    if(!t)continue
    const a=s.units[t.lead],b=s.units[t.helper]
    if(!ready(s,a,site)||!ready(s,b,site)||t.pair!=null&&
        (!onRecon(s,t.side,t.pair)||(a.slot>>1)!==t.pair||(b.slot>>1)!==t.pair)){
      interruptSearch(s,site)
      continue
    }
    if(watched(s,site)){
      if(!t.blocked)s.message(site.name+'  /  Case exposed · Clear or suppress')
      t.blocked=true
      continue
    }
    t.blocked=false
    t.elapsed+=dt
    if(t.elapsed<SEARCH_SECONDS-1e-8)continue
    site.done=true;site.search=null
    s.reports=s.reports.filter(r=>r.id!==site.id)
    const count=intelCount(s)
    s.saved=count===s.intel.length
    s.emit('ping',{side:-1})
    s.message(site.file+' copied  /  '+count+' of '+s.intel.length+(s.saved?' · '+intelExit(s):''))
  }
  if(!s.saved)return
  const inZone=s.players.some(p=>p.hp>0&&dist2(p,s.extract)<radius**2)
  s.progress=inZone?s.progress+dt:0
  if(s.progress>=1.5-1e-8)s.status='won'
}
