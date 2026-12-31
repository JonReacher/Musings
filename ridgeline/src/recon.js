import {groupOf,groupName,groupMembers} from './squad.js'
import {dist2,PI,TAU} from './world.js'
import {eye,focusShot,roes} from './sim.js'
import {assisting} from './combat.js'
import {TOOLS} from './kits.js'

export const RECON_SECONDS=6,REPORT_SECONDS=18,RECON_RANGE=60
const SCAN_INTERVAL=.5,REPLY_SECONDS=5

// Only the host needs the scan clock and incoming fire history. A fresh
// assignment to the same pair starts a new observation, even at the same pin.
const posts=new WeakMap()
const available=(s,a)=>a.hp>0&&a.rescue==null&&a.attending==null&&!assisting(s,a)

// Keep last sightings for radio counts and objective reports. Guard reports
// never set g.known or place an enemy marker on either player's map.
function scan(s,side,k,post,arriving=false){
  const pair=groupMembers(s,side,k).filter(a=>available(s,a))
  post.next=s.time+SCAN_INTERVAL
  if(!pair.length)return
  function report(u,kind,id=u.id){
    const height=kind==='extract'?.55:kind==='intel'?1:eye(u)-.1
    if(!pair.some(a=>dist2(a,u)<=(a.kit==='recon'?TOOLS.scanner.radius:RECON_RANGE)**2&&
      s.world.visible(a,u,eye(a),height)))return false
    let pin=s.reports.find(r=>r.id===id)
    if(!pin){
      pin={kind,id}
      s.reports.push(pin)
      post.fresh=true
    }else if((pin.side!==side||pin.group!==k+1)&&s.time-pin.time<SCAN_INTERVAL*1.5){
      // Two overlapping patrols must not make the source label flicker.
      return true
    }
    Object.assign(pin,{x:u.x,z:u.z,time:s.time,side,group:k+1})
    return true
  }
  let count=0
  for(const g of s.guards)if(g.hp>0&&report(g,'guard'))count++
  const cases=s.intel?.filter(site=>!site.done&&report(site,'intel'))
  const scout=!s.saved&&s.prisoner?.hp>0&&report(s.prisoner,'scout')
  const extract=!s.territory&&!s.notebook&&report(s.extract,'extract',-1)
  if(!arriving&&(!post.fresh||s.time<post.radio))return
  post.fresh=false
  post.radio=s.time+3
  const found=[]
  if(count)found.push(count+(count===1?' guard':' guards'))
  if(cases)for(const site of cases)found.push(site.name)
  if(scout)found.push(s.map.teamRescue?'Scout':'Prisoner')
  if(extract)found.push('Extraction')
  if(!arriving&&!found.length)return
  const duration=arriving&&s.teams[side][k].points.length?' '+RECON_SECONDS+' s':''
  s.message(groupName(s,side,k+1)+' · Recon'+duration+' · '+(found.join(' · ')||'No contacts'),found.length?-1:side)
}

function resetAim(s,side,k){
  for(const a of s.squads[side])if(groupOf(a)===k){
    a.target=null;a.aimTarget=null;a.aim=false;a.settle=0;a.routeTime=0
  }
}

// The reached waypoint has already been removed. Leave the travel fire
// rule, the remaining route, draft and staged orders untouched.
export function beginRecon(s,side,k){
  const o=s.teams[side][k]
  o.mode='recon';o.reconRule=null
  o.reconUntil=o.points.length?s.time+RECON_SECONDS:0
  resetAim(s,side,k)
  const post={start:s.time,heading:groupMembers(s,side,k)[0].yaw,incoming:new Map()}
  posts.set(o,post)
  s.emit('arrive',{side,group:k+1})
  scan(s,side,k,post,true)
}

export function updateRecon(s,side,k,dt){
  const o=s.teams[side][k],post=posts.get(o)
  if(o.mode!=='recon'||!post)return
  // A paused route still observes its surroundings. Stop the departure clock.
  if(o.paused&&o.reconUntil)o.reconUntil+=dt
  if(!o.paused&&o.reconUntil&&s.time+1e-8>=o.reconUntil){
    posts.delete(o)
    o.mode='move';o.reconUntil=0;o.reconRule=null
    resetAim(s,side,k)
    s.message(groupName(s,side,k+1)+' · Route resumed · '+roes[o.roe],side)
  }else if(s.time+1e-8>=post.next)scan(s,side,k,post)
}

// Solo partners split the horizon. A lone observer sweeps the full circle.
export function reconHeading(s,a){
  const post=posts.get(s.teams[a.side][groupOf(a)])
  if(!post)return a.yaw
  const phase=(s.time-post.start)*TAU/RECON_SECONDS
  return post.heading+(a.slot%2?1:-1)*(s.coop?phase:PI*.5*(1-Math.cos(phase)))
}

// Global alarms or a shot at the other pair do not authorize a response.
// Register both the intended victim of a shot and anyone actually struck.
export function recordIncoming(s,guard,victim){
  if(guard.role!=='guard'||victim.role!=='ally')return
  const o=s.teams[victim.side][groupOf(victim)]
  if(o.mode==='recon')posts.get(o)?.incoming.set(guard.id,s.time+REPLY_SECONDS)
}

export function reconTarget(s,a){
  const o=s.teams[a.side][groupOf(a)],post=posts.get(o)
  if(o.mode!=='recon'||!post||!available(s,a))return null
  let best=Infinity,target=null
  for(const [id,until] of post.incoming){
    const g=s.units[id]
    if(s.time>=until||!g?.hp){post.incoming.delete(id);continue}
    const d=dist2(a,g)
    if(d<best&&focusShot(s.world,a,g)){best=d;target=g}
  }
  return target
}

export function expireReports(s){
  for(let i=s.reports.length-1;i>=0;i--){
    const r=s.reports[i]
    if(s.time-r.time>=REPORT_SECONDS||r.kind==='guard'&&!s.units[r.id]?.hp||r.kind==='scout'&&(s.saved||!s.prisoner.hp))
      s.reports.splice(i,1)
  }
}
