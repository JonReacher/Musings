import {dist2,rng} from '../world.js'
import {placeSite} from '../environment-sites.js'
import {redirect,reinforce,signal} from './front.js'
import {callBarrage} from './barrage.js'
import {dispatchMotor} from './motor.js'

// The mission host owns the schedule, the history of the line and rewards.
// A guest only needs the current incident, task and remaining blackout.
export function startIncidents(s){
  const b=s.battlefield
  if(!b.config.events?.length)return
  b.scenario={random:rng(b.seed^0x158b,!!s.operation),nextCheck:0,nextEvent:0,nextGoal:4,
    focus:Math.floor(3*rng(Math.imul(b.seed,0x9e3779b1))()),
    rules:b.config.events.map(e=>({...e,next:e.delay})),
    history:b.points.map(()=>({friendly:false,lost:false,owner:-1}))}
  b.task=b.incident=b.outage=null
  b.stats.incidents={}
  b.stats.objectives={secured:0,lost:0}
}
function cue(s,event,kind,point){
  const {x,z}=s.battlefield.points[point]
  signal(s,event,{kind,point,x,z,y:s.world.height(x,z)})
}
function task(s,kind,point,cause='front'){
  const b=s.battlefield
  if(s.territory||b.task)return
  b.task={kind,point,cause,status:'active',progress:0,until:s.time+36}
  cue(s,'objective.started',kind,point)
}
function supply(u){
  // Account for a drawn sidearm without swapping it or interrupting a reload.
  if(u.drop)return
  if(u.drawn)u.spare=u.primary.reserve
  else u.reserve=u.primary.reserve
}
function updateTask(s,dt){
  const b=s.battlefield,t=b.task
  if(!t)return
  if(t.status!=='active'){
    if(s.time>=t.until)b.task=null
    return
  }
  const p=b.points[t.point],local=t.kind==='respond'||t.kind==='resupply'
  const nearby=u=>u.hp>0&&dist2(u,p)<=p.radius**2
  const holding=local?s.friendlies.some(nearby):
    p.owner===0&&p.count[0]>0&&(t.kind==='defend'||p.count[0]>=p.count[1])
  t.progress=holding?Math.min(1,t.progress+dt/(local?3:t.kind==='defend'?12:5)):0
  const secured=t.progress>=1-1e-8
  if(!secured&&s.time<t.until&&!(t.kind==='defend'&&p.owner===1))return
  t.progress=+secured
  t.status=secured?'secured':'lost';t.until=s.time+4
  b.stats.objectives[t.status]++
  b.scenario.nextGoal=t.until+7
  if(secured){
    for(const u of [...s.friendlies,...b.teams[0]])if(nearby(u))supply(u)
    b.nextWave[0]=Math.min(b.nextWave[0],s.time+1)
  }
  cue(s,'objective.'+t.status,t.kind,t.point)
}

function perform(s,kind,point){
  const b=s.battlefield,p=b.points[point],history=b.scenario.history[point]
  const [allies,enemies]=p.count
  switch(kind){
    case 'breakthrough':case 'convoy':case 'crash':
      if(kind==='crash'&&b.task||!dispatchMotor(s,kind,point))return false
      if(kind!=='crash')redirect(s,+(kind==='breakthrough'),point)
      break
    case 'overrun':
      if(!history.lost||p.owner!==1)return false
      history.lost=false
      redirect(s,0,point)
      break
    case 'contested':
      if(p.owner!==0||!enemies||!allies)return false
      redirect(s,0,point)
      break
    case 'emergency':
      // A territorial emergency can divert a wave that just deployed.
      // It cannot borrow from the next interval or create another unit.
      if(enemies<=allies||(s.territory?s.time-b.arrival[0]>2:!reinforce(s,0,undefined,point)))return false
      redirect(s,0,point)
      break
    case 'counterattack':
      if(p.owner===1||!redirect(s,1,point))return false
      if(!s.territory)reinforce(s,1,undefined,point)
      break
    case 'barrage':{
      const battery=b.batteries.find(a=>!a.remaining&&a.config.kind==='artillery'&&!a.config.cosmetic&&
        dist2(a.config,p)<=(a.config.spread+p.radius)**2)
      if(!battery||!callBarrage(s,battery.region))return false
      break
    }
    case 'outage':
      if(b.outage||!s.night)return false
      b.outage={point,until:s.time+30}
      break
    case 'smoke':
      if(!enemies&&!allies)return false
      placeSite(s.environmentFx,'environment.smoke',{x:p.x,z:p.z,y:s.world.height(p.x,p.z)+.3,
        duration:14,radius:6,scale:Math.min(1.6,b.director?.environment??1)})
      break
    case 'resupply':
      if(s.territory||b.task||p.owner===1||![...s.friendlies,...b.teams[0]].some(u=>
        u.hp&&!u.drop&&(u.drawn?u.spare:u.reserve)<u.primary.reserve))return false
      break
    default:return false
  }
  const goal=kind==='resupply'?kind:kind==='crash'||kind==='outage'?'respond':
    p.owner===0?'defend':history.friendly?'recover':kind==='convoy'||kind==='emergency'?'advance':'capture'
  task(s,goal,point,kind)
  return true
}

// A Studio trigger may bring forward a rule by index. Changed conditions
// never synthesize captures, duplicate an active salvo or override a lull.
function protectedMission(s){
  if(s.operation)return false // Independent incidents can run during extraction.
  return s.saved||s.release||s.intel?.some(site=>site.search)||s.intel?.every(site=>site.done)
}
export function triggerIncident(s,index){
  const b=s.battlefield,a=b?.scenario,rule=a?.rules[index]
  if(!Number.isInteger(index)||!rule||!Number.isFinite(rule.next)||s.status!=='live'||
    b.director?.events===0||protectedMission(s)||s.time<a.nextEvent)return false
  const {kind}=rule,rate=b.director?.events??1
  const start=Math.floor(a.random()*3)
  for(let i=0;i<(rule.point===undefined?3:1);i++){
    const point=rule.point??(start+i)%3
    if(!perform(s,kind,point))continue
    b.incident={kind,point,until:s.time+6}
    b.stats.incidents[kind]=(b.stats.incidents[kind]||0)+1
    rule.next=rule.interval?s.time+rule.interval*(.85+.3*a.random())/rate:Infinity
    a.nextEvent=s.time+Math.max(6,(8+4*a.random())/rate)
    cue(s,'incident.'+kind,kind,point)
    return true
  }
  return false
}

export function advanceIncidents(s,dt){
  const b=s.battlefield,a=b.scenario
  if(!a||s.status!=='live')return
  updateTask(s,dt)
  if(s.time<a.nextCheck)return
  a.nextCheck=s.time+.5
  if(s.time>=b.incident?.until)b.incident=null
  if(s.time>=b.outage?.until)b.outage=null
  for(const [i,p] of b.points.entries()){
    const h=a.history[i]
    if(p.owner===0){h.friendly=true;h.lost=false}
    if(h.owner===0&&p.owner===1)h.lost=true
    h.owner=p.owner
  }
  if(b.director?.events===0||protectedMission(s))return
  if(s.time>=a.nextEvent){
    // Oldest eligible rule first. A rule without a matching target yields
    // immediately, so a missing helicopter or daytime cannot stall the front.
    const ready=a.rules.map((rule,i)=>({rule,i})).filter(r=>r.rule.next<=s.time)
    ready.sort((l,r)=>l.rule.next-r.rule.next)
    for(const {i} of ready)if(triggerIncident(s,i))break
  }
  if(!s.territory&&!b.task&&s.time>=a.nextGoal){
    const threatened=b.points.findIndex(p=>p.owner===0&&p.count[1])
    const lost=a.history.findIndex((h,i)=>h.friendly&&b.points[i].owner===1)
    const neutral=[a.focus,(a.focus+1)%3,(a.focus+2)%3].find(i=>b.points[i].owner===-1)
    if(threatened>=0)task(s,'defend',threatened)
    else if(lost>=0)task(s,'recover',lost)
    else if(neutral!==undefined){task(s,'capture',neutral);a.focus=(neutral+1)%3}
    else{
      const i=b.points.findIndex(p=>p.owner===1)
      if(i>=0&&redirect(s,0,i))task(s,'advance',i)
    }
  }
}
