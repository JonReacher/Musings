import {COOP_ROSTER_SIZE,groupOf} from './squad.js'
import {validHeading} from './awareness.js'
import {capacity} from './sync.js'
import {driveJeep,placeCrew,topSpeed,reverseSpeed} from './jeeps.js'
import {packSites,readSites,validSites} from './environment-sites.js'
import {packGrenades,readGrenades,validGrenades} from './grenades.js'
import {deflateSync,inflateSync,strFromU8,strToU8} from 'fflate'
import {missionChoice,rosterOptions,selectedMap} from './roster.js'
import {advanceSight,recoil} from './handling.js'
import {recoverPressure,strength,strengthName} from './suppression.js'
import {startCycle,tickCooldown} from './firing.js'
import {windFor} from './scope.js'
import {$,btn,head,esc,ico,toast,key,timeField,fogField,openingVisibility} from './ui.js'
import {isFogPreset} from './fog.js'
import {playWorld} from './approach.js'
import {Scenario,checkMission,clamp,diff,lerp,LEGACY_ITEMS,PI} from './world.js'
import {hasLandform,needsLandscape} from './landform.js'
import {deploymentNight} from './environment.js'
import {packNotebook,readNotebook} from './notebook.js'
import {issuedSquad,squadPlan} from './operation-plan.js'
import {cleanSelection} from './operation-format.js'
import {operationLegend} from './operation-ui.js'
import {operationFields,bindOperationFields,operationBrief,objectiveHint} from './operation-picker.js'
import {LEVELS,neutral,movePlayer,orders,roes,modes,sanitizePoint,BURST_ROUNDS,BURST_RECOVERY} from './sim.js'
import {setLean} from './stance.js'
import {normalizeSquadRange} from './engagement.js'
import {actions,MAX_STOPS} from './orders.js'
import {applyCommand,commandTypes} from './commands.js'
import {REPORT_SECONDS} from './recon.js'
import {SEARCH_SECONDS} from './intel.js'
import {MAX_HP,BLEED_OUT,REVIVE_TIME,OPTICS,TAG_TIME,VAULT_TIME,KNIFE_TIME} from './combat.js'
import {KITS,TOOLS,VEHICLES,normalizeSquad,validSquad,weaponFor} from './kits.js'
import {decodeBuild,encodeBuild} from './arsenal.js'
import {ARM_SECONDS} from './equipment.js'
import {depotMap,depotName} from './practice.js'
import {siestaMap,siestaName} from './siesta.js'
import {infernoMap} from './inferno/map.js'
import {territoryBrief,territoryLegend} from './inferno/strip.js'
import {superior,territoryOutcome} from './inferno/territory.js'
import {packReport,readReport} from './inferno/report.js'
import {presets} from './inferno/director.js'
import {barrageKinds,incidentKinds,taskKinds} from './inferno/config.js'
import {Chart} from './cartography.js'
import {fieldReserves} from './forces/strength.js'
import {FORCE_VERSION} from './forces/format.js'
import {Relay,hasRelay} from './relay.js'

// One host, one invited guest. The signalling service only introduces peers.
// The optional hosted relay implements the same ordered message interface.
// Both peers must agree on watch orders and the ownership of shared marks.
const VERSION=18
// The first terrain build sent boolean true. Its one-cell rock faces have
// different collision, so negotiate the sampler without excluding older
// clients from original missions or Siesta.
const TERRAIN_REVISION=2
const OPERATION_REVISION=1,SQUAD_REVISION=2,STORY_REVISION=1
const hasStory=map=>!!map.operations?.some(op=>op.story)
const INFERNO_REVISION=5
const TERRITORY_REVISION=3
export const ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const ROOM_PREFIX='ridgeline-1-'
const SIESTA='siesta-v2'
const ASH_CROSSING='ash-crossing-v'+INFERNO_REVISION
const MAX_PACKET=15900,CHUNK=5500,MAX_QUEUE=9,MAX_ACTIONS=20
const MAX_BATTLE_STATE=32768
// Preserve the original packet size and limits for older peers. Permit
// extra graded terrain and scenery in negotiated multi-stage campaigns.
const mapChunks=(extended,squad=false)=>squad?60:extended?30:12
export const transferLimit=map=>CHUNK*mapChunks(map.version>=2,squadPlan(map))
// Automatic intervals include the previous tick's fractional remainder.
// A three-round burst has one trigger, then a longer recovery.
const stepsFor=seconds=>Math.ceil(seconds*30-1e-8)
const shotSteps=(gun,shot)=>gun.mode==='burst'?(BURST_ROUNDS-1)*stepsFor(gun.cool)+stepsFor(BURST_RECOVERY):
  stepsFor(gun.automatic&&shot?shot.interval:gun.cool)
const kits=Object.keys(KITS)
const launchesShell=tool=>tool==='grenade'||!!TOOLS[tool].vehicleDamage
const refusals={
  full:'This lobby already has two players or a request in progress.',
  version:'Load the same version of Ghost Commander as the host.',
  timeout:'The request expired. Ask the host to approve a new one.',
  declined:'The host declined the request.'
}
const pad=(x,n=4)=>String(x).padStart(n,'0')
const now=()=>performance.now()
const CITY_LOAD_MS=120000
const num=(v,a,b,d=0)=>Number.isFinite(v)?clamp(v,a,b):d
const eventPoint=(p,limit)=>[p?.x,p?.z].every(v=>Number.isFinite(v)&&Math.abs(v)<=limit)&&Number.isFinite(p.y)&&Math.abs(p.y)<500
const eventNormal=n=>n==null||Array.isArray(n)&&n.length===3&&[0,1,2].every(i=>Number.isFinite(n[i])&&Math.abs(n[i])<=1.001)
const eventMobile=(world,index)=>Number.isSafeInteger(index)&&index>=0&&index<world.mobiles?.length
const oneOf=(v,choices,d)=>typeof v==='string'&&Object.hasOwn(choices,v)?v:d
export const letterCode=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),byte=>ALPHABET[byte&31]).join('')
export const inviteCode=()=>{let code;do{code=letterCode(8)}while(code[0]==='Z');return code}
export const cleanCode=value=>{
  const raw=String(value||'').trim().replace(/^.*#join=/i,'').replace(/[\s-]/g,'').toUpperCase()
  return raw.length===8&&[...raw].every(ch=>ALPHABET.includes(ch))?raw:''
}
export const formatCode=code=>code?code.slice(0,4)+'-'+code.slice(4):''
export const callSign=(raw,otherwise)=>typeof raw==='string'?raw.replace(/[^\p{L}\p{N} _.~-]/gu,'').trim().slice(0,16)||otherwise:otherwise
const notice=(str,ms=3200)=>{if(typeof document!=='undefined'&&$('#notice'))toast(str,ms)}
function send(channel,packet){
  if(!channel?.open)return false
  try{
    let payload=JSON.stringify(packet)
    // Dense imported battlefields plus both squads' full orders and
    // sightings can exceed a relay packet. Keep each state atomic and
    // preserve the relay's normal state coalescing and session checks.
    if(payload.length>MAX_PACKET&&packet.t==='state'&&packet.front&&channel.inferno){
      const bytes=strToU8(payload)
      if(bytes.length>MAX_BATTLE_STATE)return false
      const packed=btoa(String.fromCharCode(...deflateSync(bytes,{level:1})))
      payload=JSON.stringify({t:'state',session:packet.session,packed})
    }
    // Prioritize gameplay smoke over decorative fire in a full relay packet.
    if(payload.length>MAX_PACKET&&packet.t==='state'&&packet.sites){
      const sites=packet.sites.filter(row=>row[0]===0)
      payload=JSON.stringify({...packet,sites})
      if(payload.length>MAX_PACKET)payload=JSON.stringify({...packet,sites:undefined})
    }
    if(payload.length>MAX_PACKET)return false
    channel.send(payload)
    return true
  }catch{return false}
}
function channelFor(dc){
  const wrapper={
    get open(){return dc.readyState==='open'},
    on(name,fn){dc.addEventListener(name==='data'?'message':name,e=>fn(name==='data'?e.data:e))},
    send:msg=>dc.send(msg),
    close:()=>dc.close(),
    dataChannel:dc
  }
  return wrapper
}
export async function peerLib(){
  const library=await import('peerjs')
  return library.Peer?library:library.default
}
// For restrictive networks without a WebSocket connection to the broker,
// the two players can exchange the browser's offer and reply themselves.
function readExchange(text,type){
  const raw=String(text).replace(/\s/g,'')
  if(!raw.startsWith('RG1.')||raw.length>32768)throw Error('Invalid connection text.')
  const desc=JSON.parse(atob(raw.slice(4)))
  if(desc?.type!==type||typeof desc.sdp!=='string'||!/^v=0\r?\n/.test(desc.sdp)||!/^m=application /m.test(desc.sdp)||/^m=(?:video|audio) /m.test(desc.sdp))throw Error('Unexpected connection type.')
  return {type,sdp:desc.sdp}
}
async function makeExchange(pc,desc){
  await pc.setLocalDescription(desc)
  if(pc.iceGatheringState!=='complete'){
    await new Promise(resolve=>{
      const done=()=>{clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',check);resolve()}
      const check=()=>{if(pc.iceGatheringState==='complete'||pc.signalingState==='closed')done()}
      const timer=setTimeout(done,6800)
      pc.addEventListener('icegatheringstatechange',check)
      check()
    })
  }
  if(!pc.localDescription?.sdp.includes('a=candidate:'))throw Error('No route available.')
  return 'RG1.'+btoa(JSON.stringify({type:desc.type,sdp:pc.localDescription.sdp}))
}

function inputPacket(i,seq,actor){
  return [seq,Math.round(i.x*1000),Math.round(i.z*1000),Math.round(i.yaw*10000),Math.round(i.pitch*10000),
    (i.aim?1:0)|(i.fire?2:0)|(i.crouch?4:0)|(i.sprint?8:0)|(i.tool?16:0)|
    (i.lean<0?32:i.lean>0?64:0)|(i.prone?128:0)|(i.bandage?256:0),
    actor,i.revive??-1,i.zoom||0,...(i.zero?[i.zero,i.clicks]:[])]
}
export function decodeInput(data){
  if(!Array.isArray(data)||![6,9,11].includes(data.length)||!data.every(Number.isSafeInteger)||data[0]<=0)return null
  const [seq,x,z,yaw,pitch,b,actor,revive,zoom,zero,clicks]=data
  if(data.length===11&&(zero<50||zero>1000||zero%50||Math.abs(clicks)>200))return null
  return {seq,...(zero?{zero,clicks}:{}),x:clamp(x/1000,-1,1),z:clamp(z/1000,-1,1),yaw:clamp(yaw/10000,-2*PI,2*PI),
    actor,revive:revive>=0&&revive<2*COOP_ROSTER_SIZE?revive:null,zoom:OPTICS.includes(zoom)?zoom:0,
    lean:Number(!!(b&64))-Number(!!(b&32)),
    pitch:clamp(pitch/10000,-1.37,1.29),aim:!!(b&1),fire:!!(b&2),crouch:!!(b&4),prone:!!(b&128),bandage:!!(b&256),sprint:!!(b&8),tool:!!(b&16)}
}
// Keep each trigger or tool sample, including the actions that followed it.
// Shed stale movement first, then samples taken inside a firing interval.
// Even a held trigger can become a valid shot partway through that hold.
function trimInputs(queue,limit,shot,gun){
  while(queue.length>limit){
    const last=queue.length-1
    let j=queue.findIndex((i,k)=>k<last&&!i.fire&&!i.after)
    if(j<0){
      const period=gun.automatic?gun.cool*30:shotSteps(gun)
      let ready=shot?shot.seq+(gun.automatic?shot.interval*30:period):0
      j=queue.findIndex((i,k)=>{
        if(!i.fire)return false
        if(i.seq+1e-8>=ready){
          ready=(i.seq-ready<1?ready:i.seq)+period
          return false
        }
        return k<last&&!i.after
      })
    }
    if(j<0)break
    queue.splice(j,1)
  }
}
const quant=(v,s=100)=>Math.round((v||0)*s)
// Send the same fields for both human and AI soldiers,
// since either may be controlled at the next authoritative snapshot.
const BASIC_FIELDS=12,GUARD_FIELDS=14,SOLDIER_FIELDS=35,VAULT_FIELDS=6,SLOT_INDEX=20,KIT_INDEX=25
const PRIMARY_INDEX=28,SECONDARY_INDEX=29,DRAWN_INDEX=30,STOWED_INDEX=31,SPARE_INDEX=32
const rifleAI=u=>u.side===2||u.battle
// Four loads per firearm, plus a pending reload (zero means no change).
// Only squad soldiers change ammunition. Autonomous units keep map defaults.
const packLoads=u=>u.primaryLoad+4*u.sideLoad+16*((u.nextLoad??-1)+1)
function readLoads(u,value){
  u.primaryLoad=value&3
  u.sideLoad=(value>>2)&3
  u.nextLoad=value<16?null:(value>>4)-1
}
// The immutable builds travel with the soldier. Only a dropped primary
// needs coordinates and its detached ammunition, including on reconnect.
function packMedical(u){
  if(u.blood===100&&!u.drop)return null
  const d=u.drop
  return [u.blood,u.bleeding,u.bandage,quant(u.woundTime,1000),
    ...(d?[d.x,d.z,d.y,d.ammo,d.reserve]:[])]
}
function validMedical(row,bound,vals,primary,rules){
  if(row===null)return true
  if(!Array.isArray(row)||![4,9].includes(row.length)||!row.every(Number.isFinite))return false
  const [blood,rate,progress,clock,x,z,y,ammo,reserve]=row
  if(blood<0||blood>100||rate<0||rate>100||progress<0||progress>=rules.bandageSeconds||
    progress&&(!rate||!vals[3])||!blood&&!(vals[4]&16)||clock<0||!Number.isSafeInteger(clock))return false
  if(row.length===4)return !vals[3]||blood>rules.criticalBlood
  return vals[DRAWN_INDEX]===1&&!vals[STOWED_INDEX]&&!vals[SPARE_INDEX]&&
    Math.max(Math.abs(x),Math.abs(z))<=bound&&Math.abs(y)<=1000&&
    Number.isInteger(ammo)&&ammo>=0&&ammo<=primary.mag&&
    Number.isInteger(reserve)&&reserve>=0&&reserve<=primary.reserve
}
function readMedical(u,row){
  const [blood,bleeding,bandage,clock,x,z,y,ammo,reserve]=row??[100,0,0,0]
  u.blood=blood;u.bleeding=bleeding;u.bandage=bandage;u.woundTime=clock/1000
  u.drop=x==null?null:{x,z,y,ammo,reserve}
}
// Three decisecond clocks fit in the existing numeric contact slot.
// Round live marks up so a replica never drops one before the host.
function packMarks(u){
  if(!u.marks||!u.hp)return 0
  return Math.ceil(u.marks[0]*10)+256*Math.ceil(u.marks[1]*10)+65536*Math.ceil(u.tagged*10)
}
function readMarks(u,value){
  if(u.role!=='guard')return
  const ticks=n=>Math.min(n&255,TAG_TIME*10)/10
  const live=u.hp>0&&Number.isSafeInteger(value)&&value>0&&value<=0xffffff
  u.marks=live?[ticks(value),ticks(value>>8)]:null
  u.known=live?Math.max(...u.marks):0
  u.tagged=live?Math.min(u.known,ticks(value>>16)):0
}
function packUnit(u){
  return [quant(u.x),quant(u.z),quant(u.yaw,1000),u.hp,
    (u.crouch?1:0)|(u.sprinting?2:0)|(u.aim?4:0)|(u.hidden?8:0)|(u.dead?16:0)|(u.waiting?64:0)|(u.prone?128:0),
    quant(u.moving,10),packMarks(u),quant(u.alert),quant(u.flash),quant(u.hit),
    u.target??-1,u.rescue??-1,
    ...(u.side<2?[quant(u.pitch,1000),u.ammo,u.reserve,quant(u.reload,1000),quant(u.cool,1000),quant(u.hurtAngle,1000),
      quant(u.revive),quant(u.down),u.slot,u.reviver??-1,u.zoom,quant(u.melee),quant(u.lift),
      kits.indexOf(u.kit),u.charges,quant(u.toolCool,1000),
      encodeBuild(u.primary),encodeBuild(u.sidearm),+u.drawn,u.stowed,u.spare,
      quant(u.lean,1000),quant(u.mountHeight,1000)]:rifleAI(u)?[u.ammo,quant(u.reload,1000)]:[]),
    ...(u.vault?[quant(u.vault.start.x),quant(u.vault.start.z),quant(u.vault.end.x),quant(u.vault.end.z),quant(u.vault.lift),quant(u.vault.elapsed),
      ...(u.vault.start.y==null?[]:[quant(u.vault.start.y),quant(u.vault.end.y)])]:[])]
}
// Keep active and planned stops compact without rounding their coordinates.
const packStops=points=>points.map(p=>p.recon?[p.x,p.z,1]:[p.x,p.z])
function packOrders(o){
  return {...o,points:packStops(o.points),draft:packStops(o.draft)}
}
function packCase({done,search:t}){
  return done?1:t?[t.side,t.lead,t.helper,t.pair,quant(t.elapsed),+t.blocked]:0
}
// Both peers have validated the same points. Only ownership and pressure
// change. Never take point positions or additional slots from a snapshot.
function validFront(battlefield,front){
  if(!battlefield)return front===undefined
  return Array.isArray(front)&&front.length===battlefield.points.length&&front.every(row=>
    Array.isArray(row)&&row.length===2&&[-1,0,1].includes(row[0])&&Number.isInteger(row[1])&&Math.abs(row[1])<=100)
}
// The map fixes slot order, models and allegiance. Only the host moves or
// damages a platform. Keep the established static vehicle codec separate.
function packMotor(v){
  return [quant(v.x),quant(v.z),quant(v.y),quant(diff(v.yaw,0),1000),quant(diff(v.turret,0),1000),
    v.hp,(v.active?1:0)|(v.crashed?2:0)]
}
function validMotor(sim,rows){
  if(!sim.battlefield)return rows===undefined
  const vehicles=sim.battlefield.vehicles??[],edge=sim.world.bound*100
  return Array.isArray(rows)&&rows.length===vehicles.length&&vehicles.every((v,i)=>{
    const row=rows[i]
    if(!Array.isArray(row)||row.length!==7||!row.every(Number.isSafeInteger))return false
    const [x,z,y,yaw,turret,hp,flags]=row
    return Math.abs(x)<=edge&&Math.abs(z)<=edge&&Math.abs(y)<50000&&
      Math.abs(yaw)<=3142&&Math.abs(turret)<=3142&&hp>=0&&hp<=2&&flags>=0&&flags<=3&&
      (!(flags&2)||v.kind==='heli'&&hp===0)
  })
}
function readMotor(v,[x,z,y,yaw,turret,hp,flags]){
  v.x=x/100;v.z=z/100;v.y=y/100
  // Rounding due south to 3142 mrad must not wrap to the opposite sign.
  v.yaw=clamp(yaw/1000,-PI,PI);v.turret=clamp(turret/1000,-PI,PI)
  v.hp=v.integrity=hp;v.active=!!(flags&1);v.crashed=!!(flags&2)
}
// Craters affect movement. Their lifetime uses the same centisecond
// clock as the authoritative snapshot, independent of presentation cues.
function packCraters(sim){
  const rows=[],time=quant(sim.time)
  for(const {x,z,radius,until} of sim.battlefield.craters){
    const end=quant(until)
    if(end>time)rows.push([quant(x),quant(z),quant(radius),end])
  }
  return rows
}
function validCraters(sim,{craters,time}){
  if(!sim.battlefield)return craters===undefined
  const edge=sim.world.bound*100
  if(!Number.isSafeInteger(time)||time<0||time>1e10||!Array.isArray(craters)||craters.length>12)return false
  for(const row of craters){
    if(!Array.isArray(row)||row.length!==4||!row.every(Number.isSafeInteger))return false
    const [x,z,radius,end]=row
    if(Math.abs(x)>edge||Math.abs(z)>edge||radius<100||radius>1200||end<=time||end>time+2000)return false
  }
  return true
}
function readCraters(craters,rows){
  // Keep World.move's reference intact and apply before replaying inputs.
  craters.length=rows.length
  for(const [i,[x,z,radius,end]] of rows.entries()){
    const zone=craters[i]??={}
    zone.x=x/100;zone.z=z/100;zone.radius=radius/100;zone.until=end/100
  }
}
// Alpha owns the phase clock and decisions. Bravo needs the current levels
// immediately on joining, even if no phase transition has fired yet.
const directorChannels=['infantry','armor','reinforcements','artillery','events','ambient','environment','audio']
function packDirector(d){
  return [d.phase,quant(d.until),...directorChannels.map(key=>d[key])]
}
function validDirector(b,row){
  if(!b?.config.preset)return row===undefined
  return Array.isArray(row)&&row.length===directorChannels.length+2&&
    ['contact','lull','rally','surge'].includes(row[0])&&
    Number.isSafeInteger(row[1])&&row[1]>=0&&row[1]<=1e10&&
    directorChannels.every((_,i)=>Number.isFinite(row[i+2])&&row[i+2]>=0&&row[i+2]<=2)
}
function readDirector(d,row){
  d.phase=row[0];d.until=row[1]/100
  directorChannels.forEach((key,i)=>d[key]=row[i+2])
}
// Counts and hold time come from Alpha's fixed steps. Bravo interpolates
// troops across the boundary, so a local recount could give a different win.
const territoryReasons=['','hold','elimination','time']
function packTerritory(t){
  return [...t.counts,t.leader,quant(t.held),...t.reserves,...t.active,...t.starting,
    ...t.deployed,...t.replacements,territoryReasons.indexOf(t.reason)]
}
// Parse before touching either roster. A different deployment seed on a
// rejoining guest can initially place fewer soldiers than the real host.
function readTerritory(sim,{territory:row,time,state},initial){
  if(!sim.territory)return row===undefined&&state!=='draw'?undefined:null
  if(!Array.isArray(row)||row.length!==15||!row.every(Number.isSafeInteger)||
    time<quant(sim.time)||sim.status!=='live'&&state!==sim.status)return null
  const zone=sim.map.battlefield.territory
  const t={counts:row.slice(0,2),leader:row[2],held:row[3]/100,reserves:row.slice(4,6),
    active:row.slice(6,8),starting:row.slice(8,10),deployed:row.slice(10,12),
    replacements:row.slice(12,14),reason:territoryReasons[row[14]]}
  for(let f=0;f<2;f++){
    const side=(sim.territory.limits??zone.sides)[f]
    const minimum=initial?side.initial??(f?0:sim.friendlies.length):sim.territory.starting[f]
    const regular=t.starting[f]+side.reserve-t.reserves[f]
    if(t.counts[f]<0||t.counts[f]>t.active[f]||t.active[f]>side.cap||t.active[f]>t.deployed[f]||
      t.starting[f]<minimum||t.starting[f]>side.start||t.reserves[f]<0||t.reserves[f]>sim.territory.reserves[f]||
      t.deployed[f]<regular||t.deployed[f]>regular+(side.extra??0)||
      !initial&&t.deployed[f]<sim.territory.deployed[f]||
      t.replacements[f]<0||t.replacements[f]>sim.territory.replacements[f])return null
  }
  if(t.held<0||row[3]>time||t.held>zone.hold||t.leader===-1&&t.held!==0||
    (time||t.leader!==-1)&&t.leader!==superior(t.counts,zone))return null
  const end=time?territoryOutcome(t,zone,time/100,sim.territory.limits):null
  if(sim.operation){
    if(state==='draw'||sim.territory.outcome&&sim.territory.outcome!==end?.status)return null
    if(end)t.outcome=end.status
    return t.reason===(end?.reason??'')?t:null
  }
  return state===(end?.status??'live')&&t.reason===(end?.reason??'')?t:null
}
// These timers can overlap and expire independently. Send the complete
// public state on each update, including nulls that clear an earlier task.
const taskStates=['active','secured','lost'],taskCauses=[...incidentKinds,'front']
function packIncidents({task,outage,incident}){
  return {
    task:task?[task.point,quant(task.until),taskKinds.indexOf(task.kind),taskStates.indexOf(task.status),
      quant(task.progress,1000),taskCauses.indexOf(task.cause)]:null,
    outage:outage?[outage.point,quant(outage.until)]:null,
    incident:incident?[incident.point,quant(incident.until),incidentKinds.indexOf(incident.kind)]:null
  }
}
function validIncidents(b,{task,outage,incident}){
  if(!b?.config.events?.length)return task===undefined&&outage===undefined&&incident===undefined
  const valid=(row,n)=>Array.isArray(row)&&row.length===n&&row.every(Number.isSafeInteger)&&
    row[0]>=0&&row[0]<b.points.length&&row[1]>=0&&row[1]<=1e10
  return (outage===null||valid(outage,2))&&
    (incident===null||valid(incident,3)&&incident[2]>=0&&incident[2]<incidentKinds.length)&&
    (task===null||valid(task,6)&&task[2]>=0&&task[2]<taskKinds.length&&task[3]>=0&&task[3]<taskStates.length&&
      task[4]>=0&&task[4]<=1000&&task[5]>=0&&task[5]<taskCauses.length)
}
function readIncidents(b,{task,outage,incident}){
  b.task=task&&{point:task[0],until:task[1]/100,kind:taskKinds[task[2]],status:taskStates[task[3]],
    progress:task[4]/1000,cause:taskCauses[task[5]]}
  b.outage=outage&&{point:outage[0],until:outage[1]/100}
  b.incident=incident&&{point:incident[0],until:incident[1]/100,kind:incidentKinds[incident[2]]}
}
// Live cues may precede a snapshot. Validate against the map, not transient
// health or activation. Each event family must explicitly copy its payload.
function battleEvent(sim,e){
  const {bound,sight}=sim.world
  const {event,time,x,y,z,sourceMobile}=e,round=event==='vehicle.round'
  if(!sim.battlefield||!eventPoint(e,round?bound+sight:bound)||!Number.isFinite(time)||time<0||time>1e8)return
  const cue={type:'battle',event,time,x,y,z}
  if(sourceMobile!==undefined){
    if(!round&&event!=='vehicle.hit'||!eventMobile(sim.world,sourceMobile))return
    cue.sourceMobile=sourceMobile
  }
  switch(event){
    case 'barrage.incoming':case 'barrage.impact':{
      const {kind,cosmetic,radius,remaining,region}=e
      if(!barrageKinds.includes(kind)||typeof cosmetic!=='boolean'||
        !Number.isSafeInteger(region)||region<0||region>7||!Number.isFinite(radius)||radius<1||radius>40||
        !Number.isFinite(remaining)||remaining<0||remaining>4)return
      return {...cue,kind,cosmetic,radius,remaining,region}
    }
    case 'vehicle.fire':case 'vehicle.round':case 'vehicle.hit':case 'vehicle.loss':{
      const {vehicle,f,end,silent}=e
      if(!eventMobile(sim.world,vehicle))return
      const v=sim.world.mobiles[vehicle]
      if(v.f!==f||![0,1].includes(f))return
      cue.vehicle=vehicle;cue.f=f
      if(round){
        const {start,solid,hit,material,normal}=e
        if(v.kind==='tank'||!eventPoint(start,bound)||typeof solid!=='boolean'||typeof hit!=='boolean'||solid&&hit||
          !eventNormal(normal)||material!=null&&!['wood','glass','metal','stone','dirt'].includes(material)||
          !solid&&(normal!=null||material!=null||sourceMobile!==undefined)||
          sourceMobile!==undefined&&(sourceMobile===vehicle||material!=null&&material!=='metal'))return
        cue.start={x:start.x,y:start.y,z:start.z};cue.solid=solid;cue.hit=hit
        if(material!==undefined)cue.material=material
        if(normal!==undefined)cue.normal=normal&&[...normal]
      }
      if(event==='vehicle.hit'&&sourceMobile!==undefined){
        // A helicopter's ground strike belongs to its own slot. A cannon
        // shell can instead land on a different hull, including a wreck.
        if(v.kind!==(sourceMobile===vehicle?'heli':'tank'))return
      }
      if(event==='vehicle.fire'){
        if(!eventPoint(end,bound+sight))return
        cue.end={x:end.x,y:end.y,z:end.z}
      }else if(end!==undefined)return
      if(silent!==undefined){
        if(event!=='vehicle.loss'||typeof silent!=='boolean')return
        cue.silent=silent
      }
      return cue
    }
  }
}
// Operation names, goal positions and dependencies come from the validated
// map and seed on both machines. Only replicate progress. Each goal uses
// 4 flags, 2 bits for the interacting side, then the two centisecond clocks.
const endings=['','time','team','position','won'],goalOffset=7
function packOperation(op){
  const row=[op.index,op.seed,op.stage,quant(op.since),op.bonus,endings.indexOf(op.reason),op.visibility]
  for(const stage of op.stages)for(const g of stage.goals){
    const flags=(g.done?1:0)|(g.active?2:0)|(g.taken?4:0)|(g.contested?8:0)
    row.push(flags|((g.side+1)<<4)|(quant(g.breach)<<6)|(quant(g.elapsed)<<16))
  }
  return row
}
function validOperation(op,data){
  const row=data.operation
  if(!op)return row===undefined
  if(!Array.isArray(row)||row.length>39||!row.every(Number.isSafeInteger))return false
  const [index,seed,stage,since,bonus,reason,visibility]=row
  if(index!==op.index||seed!==op.seed||stage<op.stage||stage>=op.stages.length||bonus<op.bonus||
    !Number.isSafeInteger(data.time)||since<quant(op.since)||since>data.time||reason<0||reason>=endings.length||
    !Number.isSafeInteger(data.progress)||data.progress<0||data.progress>30000||typeof data.saved!=='boolean'||
    (data.state==='live')!==(reason===0)||(data.state==='won')!==(reason===4)||
    visibility!==0&&(visibility<25||visibility>500))return false
  let i=goalOffset,completed=0
  for(const s of op.stages)for(const g of s.goals){
    const v=row[i++]
    if(v<0||v>0x7fffffff||(v>>>16)>g.seconds*100||((v>>>6)&1023)>1000||
      ((v>>>4)&3)===3||(v&3)===3||(v&2)&&s!==op.stages[stage]||
      (v&48)&&(!(v&2)||g.kind!=='search'&&g.kind!=='disable'))return false
    if(g.optional&&(v&1))completed++
  }
  return row.length===i&&bonus===completed
}
function readOperation(op,row){
  op.stage=row[2];op.since=row[3]/100;op.bonus=row[4];op.reason=endings[row[5]];op.visibility=row[6]
  let i=goalOffset
  for(const stage of op.stages)for(const g of stage.goals){
    const v=row[i++]
    g.done=!!(v&1);g.active=!!(v&2);g.taken=!!(v&4);g.contested=!!(v&8)
    g.side=((v>>>4)&3)-1;g.breach=((v>>>6)&1023)/100;g.elapsed=(v>>>16)/100
  }
}
// Leave room for all 32 objectives and full route plans on vehicle-heavy
// maps. Only negotiated operations use three base-3 durability digits per
// character. Legacy maps retain their original one digit per vehicle.
function packVehicles(vehicles){
  let text=''
  for(let i=0;i<vehicles.length;i+=3){
    const value=vehicles[i].integrity+3*(vehicles[i+1]?.integrity||0)+9*(vehicles[i+2]?.integrity||0)
    text+=value.toString(36)
  }
  return text
}
function readVehicles(sim,text){
  if(typeof text!=='string')return null
  const n=sim.vehicles.length
  if(!sim.operation&&!sim.battlefield)return text.length===n&&!/\D/.test(text)?text:null
  if(text.length!==Math.ceil(n/3)||/[^0-9a-q]/.test(text))return null
  const values=new Uint8Array(n)
  for(let i=0;i<n;i+=3){
    let value=parseInt(text[i/3],36)
    for(let j=i;j<i+3&&j<n;j++){
      values[j]=value%3
      value=Math.floor(value/3)
    }
    if(value)return null
  }
  return values
}
// A crew mask uses the same slots as the squad. Only the host
// assigns seats. Validate the whole manifest before applying any row.
function packJeep(sim,v){
  let mask=0
  if(v.side!==-1)for(const u of sim.rosters[v.side])if(u.transport===v.id)mask|=1<<(u.slot+1)
  return [quant(v.x),quant(v.z),quant(v.yaw,10000),quant(v.speed),quant(v.steer),v.side,mask]
}
function validJeeps(sim,rows,units){
  if(!sim.jeeps.length)return rows===undefined
  const edge=sim.world.bound*100,used=new Set()
  return Array.isArray(rows)&&rows.length===sim.jeeps.length&&rows.every(row=>{
    if(!Array.isArray(row)||row.length!==7||!row.every(Number.isSafeInteger))return false
    const [x,z,yaw,speed,steer,side,mask]=row
    if(Math.abs(x)>edge||Math.abs(z)>edge||Math.abs(yaw)>62832||speed>topSpeed*100||
      speed< -reverseSpeed*100||Math.abs(steer)>100)return false
    if(side===-1)return !mask&&!speed
    if(!sim.players[side]||used.has(side)||mask<1||mask>=(1<<sim.rosters[side].length)||!(mask&1))return false
    used.add(side)
    return sim.rosters[side].every(u=>{
      const values=units[u.id]
      return !(mask & (1<<(values[SLOT_INDEX]+1)))||
        values[3]>0&&!(values[4]&144)&&values.length===SOLDIER_FIELDS
    })
  })
}
function readJeeps(sim,rows){
  for(const u of sim.friendlies)u.transport=null
  for(const v of sim.jeeps){
    const [x,z,yaw,speed,steer,side,mask]=rows[v.id]
    const heading=yaw/10000
    v.travel+=(x/100-v.x)*Math.sin(heading)-(z/100-v.z)*Math.cos(heading)
    Object.assign(v,{x:x/100,z:z/100,yaw:heading,speed:speed/100,steer:steer/100,side,engine:side!==-1})
    v.y=sim.world.meshGround(v.x,v.z)
    if(side!==-1)for(const u of sim.rosters[side])if(mask & (1<<(u.slot+1)))u.transport=v.id
  }
}
export function snapshot(sim,ack){
  // Only Bravo predicts a local firing ray. Correct it at the same
  // acknowledged tick as movement without accepting offsets from the peer.
  const p=sim.players[1]
  const sight=p&&[quant(p.sightTime,1000),quant(p.rise,1e6),quant(p.drift,1e6),
    quant(p.climb,1e6),quant(p.restPitch,1e6),quant(p.follow,1e6),quant(p.cool,1e9),
    quant(p.suppression,1e5),quant(p.pressureHold,1e5),quant(p.pressureTime,1e5),
    quant(p.pressureYaw,1e4),quant(p.pressurePitch,1e4)]
  return {t:'state',ack,sight,squadRange:sim.squadRange,pressure:[sim.humanSuppression,sim.aiSuppression],wind:sim.wind&&[sim.wind.mph,sim.wind.heading],time:quant(sim.time),state:sim.status,units:sim.units.map(packUnit),
    sites:packSites(sim.environmentFx),loads:sim.friendlies.map(packLoads),medical:sim.friendlies.map(packMedical),
    grenades:packGrenades(sim),
    ...(sim.jeeps.length?{jeeps:sim.jeeps.map(v=>packJeep(sim,v))}:{}),
    mines:sim.mines.map(m=>[m.owner,quant(m.x),quant(m.z),quant(m.arm)]),
    shells:sim.shells.map(m=>[m.owner,quant(m.x),quant(m.z),quant(m.y)]),
    vehicles:sim.operation||sim.battlefield?packVehicles(sim.vehicles):sim.vehicles.map(v=>v.integrity).join(''),
    teams:sim.intel||sim.operation||sim.battlefield?sim.teams.map(side=>side.map(packOrders)):sim.teams,intel:sim.intel?.map(packCase),
    ...(sim.operation?{operation:packOperation(sim.operation)}:{}),
    ...(sim.notebook?{notebook:packNotebook(sim.notebook)}:{}),
    ...(sim.battlefield?{front:sim.battlefield.points.map(p=>[p.owner,quant(p.pressure)]),
      motor:sim.battlefield.vehicles?.map(packMotor)??[],craters:packCraters(sim)}:{}),
    ...(sim.battlefield?.config.preset?{director:packDirector(sim.battlefield.director)}:{}),
    ...(sim.battlefield?.config.events?.length?packIncidents(sim.battlefield):{}),
    ...(sim.territory?{territory:packTerritory(sim.territory)}:{}),
    ...(sim.territory&&!sim.operation&&sim.status!=='live'?{report:packReport(sim.territory.report)}:{}),
    pings:sim.pings,stats:sim.stats,saved:sim.saved,escort:sim.escort,progress:quant(sim.progress),release:sim.release,
    sync:sim.sync,reports:sim.reports.map(r=>[r.id,r.x,r.z,r.time,r.side,r.group]),
    execution:sim.execution&&[sim.execution.id,quant(sim.execution.remaining),sim.execution.pinned],
    alert:quant(sim.alertUntil),danger:quant(sim.danger),seen:sim.seen,noise:quant(sim.noise)}
}
// The map owns case IDs, names and positions. Only the copy status and
// participants can change. Check slots from this packet, even on rejoin.
function validCase(sim,row,units){
  if(row===0||row===1)return true
  if(!Array.isArray(row)||row.length!==6)return false
  const [side,lead,helper,pair,elapsed,blocked]=row
  if(![0,1].includes(side)||!Number.isInteger(lead)||!Number.isInteger(helper)||
    sim.units[lead]?.side!==side||!(sim.units[helper]?.side<2)||!Number.isSafeInteger(elapsed)||
    elapsed<0||elapsed>SEARCH_SECONDS*100||![0,1].includes(blocked))return false
  if(pair===null)return units[lead][SLOT_INDEX]===-1
  return [0,1].includes(pair)&&lead!==helper&&sim.units[helper].side===side&&
    [lead,helper].every(id=>(units[id][SLOT_INDEX]>>1)===pair)
}
function readCase(site,row){
  site.done=row===1
  site.search=null
  if(!Array.isArray(row))return
  const [side,lead,helper,pair,elapsed,blocked]=row
  site.search={side,lead,helper,pair,elapsed:elapsed/100,blocked:!!blocked}
}
// Only the host simulates detonation and damage. Recreate the guest's visual
// state from the owner's kit, including mines laid before a soldier handoff.
function readEquipment(sim,rows,mines){
  const out=[]
  if(!Array.isArray(rows)||!rows.length)return out
  const remaining=sim.friendlies.map(u=>KITS[u.kit].charges)
  for(const row of rows.slice(0,remaining.reduce((total,n)=>total+n,0))){
    if(!Array.isArray(row)||row.length!==4||!row.every(Number.isSafeInteger))continue
    const [owner,x,z,value]=row
    if(!remaining[owner]||Math.abs(x)>sim.world.bound*100||Math.abs(z)>sim.world.bound*100)continue
    const kind=KITS[sim.units[owner].kit].tool
    if(mines){
      if(kind!=='mine'||value<0||value>ARM_SECONDS*100)continue
      out.push({owner,x:x/100,z:z/100,arm:value/100})
    }else{
      if(!launchesShell(kind)||Math.abs(value)>30000)continue
      out.push({owner,kind,x:x/100,z:z/100,y:value/100})
    }
    remaining[owner]--
  }
  return out
}
// Send the observed position, never a reference to the moving unit. The
// short rows keep a complete set of sightings and four full route plans
// within a single relay packet. The mission determines each object's kind.
function readReports(sim,rows){
  const reports=[]
  if(!Array.isArray(rows))return reports
  for(const row of rows.slice(0,sim.guards.length+1+(sim.intel?.length??1))){
    if(!Array.isArray(row)||row.length!==6||!row.every(Number.isFinite))continue
    const [id,x,z,time,side,group]=row,u=sim.units[id]
    const kind=id===-1?'extract':sim.intel?.some(site=>site.id===id&&!site.done)?'intel':
      id===sim.prisoner?.id&&!sim.saved&&u.hp>0?'scout':u?.role==='guard'&&u.hp>0?'guard':null
    if(!kind||!sim.players[side]||![1,2].includes(group)||Math.abs(x)>sim.world.bound||Math.abs(z)>sim.world.bound||
      time<0||time>sim.time+.005||time<sim.time-REPORT_SECONDS-.005||reports.some(r=>r.id===id))continue
    reports.push({id,kind,x,z,time,side,group})
  }
  return reports
}
function readSync(sim,side,raw){
  const targets=[],size=sim.rosters[side].length
  if(Array.isArray(raw?.targets))for(const t of raw.targets.slice(0,size)){
    if(!Number.isSafeInteger(t?.id))continue
    const g=sim.units[t.id]
    if(g?.role!=='guard'||g.hp<=0||!Number.isInteger(t.number)||t.number<1||t.number>size||
      ![1,2,3].includes(t.mask)||targets.some(v=>v.id===t.id||v.number===t.number))continue
    if(t.timed===true&&!g.marks?.[side])continue
    targets.push({id:t.id,number:t.number,mask:t.mask,...(t.timed===true?{timed:true}:{})})
  }
  const limit=capacity(sim,side)
  if(targets.length>limit)targets.length=limit
  const player=targets.length>1&&targets.some(t=>t.number===raw.player)?raw.player:0
  const ids=Array.isArray(raw?.assignments)?raw.assignments:[]
  const used=new Set()
  const assignments=sim.squads[side].map((a,i)=>{
    const number=ids[i]
    if(!a.hp||a.transport!=null||number===player||!targets.some(t=>t.number===number&&(t.mask&(1<<groupOf(a)))))return 0
    if(targets.length>1&&(used.has(number)||used.size>=targets.length-1))return 0
    used.add(number)
    return number
  })
  return {targets,assignments,player}
}
const readStops=(v,world)=>Array.isArray(v)?v.slice(0,MAX_STOPS).map(p=>{
  if(Array.isArray(p)){
    if(p.length!==2&&!(p.length===3&&p[2]===1))return null
    p={x:p[0],z:p[1],recon:p[2]===1}
  }
  const stop=sanitizePoint(p,world.bound)
  if(stop&&p.recon===true)stop.recon=true
  return stop
}).filter(Boolean):[]
function readOrders(raw,world){
  const o=orders()
  if(!raw)return o
  if(validHeading(raw.watch))o.watch=raw.watch
  o.mode=oneOf(raw.mode,modes,'hold')
  o.roe=oneOf(raw.roe,roes,o.roe)
  if(oneOf(raw.preSync,roes,null))o.preSync=o.roe
  o.reconUntil=o.mode==='recon'?num(raw.reconUntil,0,1e8):0
  o.deployed=!!raw.deployed
  o.points=readStops(raw.points,world);o.draft=readStops(raw.draft,world)
  o.completed=Math.floor(num(raw.completed,0,MAX_STOPS))
  return o
}
// The host is authoritative for movement, ammo, stealth, AI and objectives.
// Guests predict only their own input and replay unacknowledged steps on correction.
export class Replica {
  constructor(sim){
    this.sim=sim;this.seq=0;this.pending=[];this.targets=[];this.age=0;this.shotAt=-Infinity;this.initial=true
    this.predictedShots=[];this.confirmedShots=0;this.swapSeq=0
    this.correction={x:0,z:0}
  }
  predict(i,dt){
    const p=this.sim.players[1],gun=weaponFor(p)
    // Send a single trigger edge for semi-auto and burst weapons. Otherwise
    // dropped movement samples could turn a held trigger into repeated taps.
    // Until a draw is acknowledged either gun may be in hand on the
    // host. Send fresh presses only and let it supply the shot feedback.
    const held=this.trigger===p&&i.fire&&(this.swapSeq||['semi','burst'].includes(gun.mode))
    this.trigger=i.fire?p:null
    const packet=inputPacket(held?{...i,fire:false}:i,++this.seq,p.id)
    const local=decodeInput(packet)
    const tick={input:local,dt,drawn:p.drawn}
    this.pending.push(tick)
    if(this.pending.length>48)this.pending.shift()
    if(p.transport!=null)driveJeep(this.sim,this.sim.jeeps[p.transport],local,dt,true)
    else if(p.hp>0){
      movePlayer(this.sim.world,p,local,dt)
      const fraction=1-Math.exp(-dt*18)
      this.sim.world.move(p,this.correction.x*fraction,this.correction.z*fraction)
      this.correction.x*=1-fraction;this.correction.z*=1-fraction
    }
    for(const u of this.sim.units){
      if(u!==p&&u.transport==null&&this.targets[u.id]){
        const target=this.targets[u.id],mix=1-Math.exp(-dt*21)
        u.x=lerp(u.x,target.x,mix);u.z=lerp(u.z,target.z,mix)
        u.yaw+=diff(target.yaw,u.yaw)*mix
      }
      if(u.cool||u.carry)tickCooldown(u,dt)
      for(const k of ['flash','hit','reload','melee','toolCool'])if(u[k]>0)u[k]=u[k]<=dt+1e-8?0:u[k]-dt
    }
    recoverPressure(this.sim,p,dt)
    advanceSight(p,local,dt)
    this.age+=dt
    // Reserve each audible round until the host supplies a new ammo count.
    // Shot events can arrive a tick before the corresponding snapshot.
    const roundsLeft=p.ammo-this.predictedShots.length-this.confirmedShots
    if(p.transport==null&&!p.bandage&&!this.swapSeq&&p.hp>0&&roundsLeft>0&&!p.zoom&&!p.melee&&!p.vault&&(p.reload<=0||gun.pellets)&&p.cool<=0&&local.fire&&!local.tool&&(gun.automatic||this.age-this.shotAt+1e-8>=shotSteps(gun)/30)){
      // Recoil and audio happen now. Only server hits, damage and ammo are accepted.
      tick.ammo=roundsLeft-1
      if(gun.automatic)startCycle(p,gun)
      recoil(p,gun,tick.ammo)
      this.shotAt=this.age
      this.predictedShots.push(local.seq)
      if(this.predictedShots.length>12)this.predictedShots.shift()
      this.sim.emit('shot',{id:p.id,predicted:true})
    }
    return packet
  }
  accept(data){
    const sim=this.sim,previous=sim.players[1],wasDrawn=previous.drawn,builds=[]
    if(data.packed!==undefined){
      if(!sim.battlefield||typeof data.packed!=='string'||data.packed.length>MAX_PACKET)return false
      try{
        const bytes=Uint8Array.from(atob(data.packed),c=>c.charCodeAt(0))
        const raw=inflateSync(bytes,{out:new Uint8Array(MAX_BATTLE_STATE+1)})
        if(raw.length>MAX_BATTLE_STATE)return false
        const state=JSON.parse(strFromU8(raw))
        if(state?.t!=='state'||state.session!==data.session||state.packed!==undefined)return false
        data=state
      }catch{return false}
    }
    if(!Array.isArray(data.units)||data.units.length!==sim.units.length||!Number.isSafeInteger(data.ack)||!['won','lost','live','draw'].includes(data.state))return false
    if(!validSites(data.sites,sim)||!validCraters(sim,data)||!validDirector(sim.battlefield,data.director))return false
    const territory=readTerritory(sim,data,this.initial)
    if(!validIncidents(sim.battlefield,data)||territory===null)return false
    const report=readReport(sim,sim.operation?null:territory,data)
    if(report===null)return false
    if(report)territory.report=report
    if(!Array.isArray(data.loads)||data.loads.length!==sim.friendlies.length||
      !data.loads.every(v=>Number.isInteger(v)&&v>=0&&v<80))return false
    if(!Array.isArray(data.medical)||data.medical.length!==sim.friendlies.length)return false
    if(!validGrenades(sim,data.grenades))return false
    // A damaged carrier and an intact truck both send 1, but only a
    // carrier can send 2. Validate all state before changing either squad.
    if(!validOperation(sim.operation,data)||!validFront(sim.battlefield,data.front)||!validMotor(sim,data.motor))return false
    const notebook=readNotebook(sim,data,territory,goalOffset)
    if(notebook===null)return false
    const vehicles=readVehicles(sim,data.vehicles)
    if(vehicles===null||sim.vehicles.some((v,i)=>Number(vehicles[i])>VEHICLES[v.k].integrity))return false
    for(let j=0;j<sim.units.length;j++){
      const vals=data.units[j]
      if(!Array.isArray(vals)||!vals.every(Number.isFinite))return false
      const flags=vals[4]
      if(!Number.isInteger(flags)||flags<0||flags>255)return false
      if(flags&128&&(!(flags&1)||flags&18||!vals[3]||sim.units[j].side===3))return false
      if(sim.units[j].battle){
        // Reinforcements recycle only the fixed autonomous slots. A missed
        // update can span either transition or a complete replacement.
        if(!sim.battlefield||flags&64&&(!(flags&16)||vals[3]!==0))return false
      }else if(flags&64){
        // A reserve can enter the field once, never become the leader
        // while off-map or turn an already deployed soldier back off.
        if(!sim.operation||!sim.units[j].waiting||!(flags&16)||vals[3]!==0||
          sim.units[j].side<2&&vals[SLOT_INDEX]!==sim.units[j].slot)return false
      }else if(sim.units[j].waiting){
        const u=sim.units[j],arrival=u.side<2?sim.operation.support:sim.operation.posts[sim.guards.indexOf(u)].stage
        if(!arrival||arrival>data.operation[2]+1)return false
      }
      if(sim.units[j].side<2){
        if(vals.length!==SOLDIER_FIELDS&&vals.length!==SOLDIER_FIELDS+VAULT_FIELDS&&
          !(sim.world.village&&vals.length===SOLDIER_FIELDS+VAULT_FIELDS+2))return false
        const [lean,mount]=vals.slice(33,35)
        if(flags&128&&(lean||mount||vals.length!==SOLDIER_FIELDS))return false
        if(!Number.isInteger(lean)||Math.abs(lean)>1000||!Number.isInteger(mount)||
          mount&&(mount<990||mount>1770||lean))return false
        if(!Number.isInteger(vals[KIT_INDEX])||!kits[vals[KIT_INDEX]])return false
        const primary=decodeBuild(vals[PRIMARY_INDEX]),sidearm=decodeBuild(vals[SECONDARY_INDEX])
        if(primary?.role!==KITS[kits[vals[KIT_INDEX]]].role||sidearm?.role!=='sidearm'||![0,1].includes(vals[DRAWN_INDEX]))return false
        builds[j]={primary,sidearm,drawn:!!vals[DRAWN_INDEX]}
      }else if(vals.length!==(rifleAI(sim.units[j])?GUARD_FIELDS:BASIC_FIELDS))return false
    }
    // Validate both slot permutations before mutating either squad. A guest
    // may rejoin long after several handoffs, with no intermediate events.
    for(const roster of sim.rosters){
      const slots=roster.map(u=>data.units[u.id][SLOT_INDEX])
      if(new Set(slots).size!==roster.length||!slots.every(slot=>Number.isInteger(slot)&&slot>=-1&&slot<roster.length-1))return false
    }
    for(const [i,u] of sim.friendlies.entries()){
      if(!validMedical(data.medical[i],sim.world.bound,data.units[u.id],builds[u.id].primary,sim.firefight))return false
    }
    if(!validJeeps(sim,data.jeeps,data.units))return false
    if(sim.intel&&(!Array.isArray(data.intel)||data.intel.length!==sim.intel.length||
      !sim.intel.every((_,i)=>validCase(sim,data.intel[i],data.units))))return false
    for(const [index,u] of sim.friendlies.entries()){
      readLoads(u,data.loads[index])
      readMedical(u,data.medical[index])
      Object.assign(u,builds[u.id])
      u.slot=data.units[u.id][SLOT_INDEX]
      u.kit=kits[data.units[u.id][KIT_INDEX]]
      const other=weaponFor(u,true)
      u.stowed=Math.floor(num(data.units[u.id][STOWED_INDEX],0,other.mag))
      u.spare=Math.floor(num(data.units[u.id][SPARE_INDEX],0,other.reserve))
      u.role=u.slot===-1?'leader':'ally'
      if(u.slot===-1)sim.players[u.side]=u
      else sim.squads[u.side][u.slot]=u
    }
    const p=sim.players[1],previousSeats=sim.friendlies.map(u=>u.transport)
    if(sim.jeeps.length)readJeeps(sim,data.jeeps)
    const changed=p!==previous||previousSeats[p.id]!==p.transport
    // Never replay foot movement as throttle or a driving input as
    // movement on foot after the host confirms a seat change.
    if(changed){
      this.trigger=null;this.pending=[];this.correction={x:0,z:0}
    }
    if(changed||wasDrawn!==p.drawn){
      this.predictedShots=[];this.shotAt=-Infinity
    }
    if(changed||data.ack>=this.swapSeq)this.swapSeq=0
    sim.time=num(data.time,0,1e10)/100;sim.status=data.state
    sim.alertUntil=num(data.alert,0,1e10)/100;sim.danger=num(data.danger,0,100)/100;sim.noise=num(data.noise,0,100)/100
    sim.wind=windFor(data.wind?.[0],data.wind?.[1])
    readSites(sim,data.sites)
    readGrenades(sim,data.grenades)
    if(sim.battlefield)readCraters(sim.battlefield.craters,data.craters)
    if(data.director)readDirector(sim.battlefield.director,data.director)
    if(sim.battlefield?.config.events?.length)readIncidents(sim.battlefield,data)
    if(territory)Object.assign(sim.territory,territory)
    sim.squadRange=normalizeSquadRange(data.squadRange)
    sim.humanSuppression=strengthName(data.pressure?.[0])
    sim.aiSuppression=strengthName(data.pressure?.[1])
    sim.seen=!!data.seen
    if(sim.intel)sim.intel.forEach((site,i)=>readCase(site,data.intel[i]))
    if(sim.operation)readOperation(sim.operation,data.operation)
    if(notebook)sim.notebook=notebook
    if(sim.battlefield)sim.battlefield.points.forEach((p,i)=>{
      p.owner=data.front[i][0];p.pressure=data.front[i][1]/100
    })
    sim.saved=sim.intel?sim.intel.every(site=>site.done):!!data.saved
    sim.escort=sim.prisoner&&[0,1].includes(data.escort)?data.escort:null
    sim.progress=sim.intel&&!sim.saved?0:num(data.progress,0,sim.operation?30000:200)/100
    const r=data.release
    sim.release=sim.prisoner&&!sim.saved&&sim.map.teamRescue&&r&&[0,1].includes(r.side)&&Number.isSafeInteger(r.helper)&&
      sim.units[r.helper]?.side<2&&sim.players[r.side].id!==r.helper?
      {side:r.side,helper:r.helper,elapsed:num(r.elapsed,0,2)}:null
    const threat=data.execution
    sim.execution=sim.prisoner&&Array.isArray(threat)&&Number.isInteger(threat[0])&&sim.units[threat[0]]?.role==='guard'?
      {id:threat[0],remaining:num(threat[1],0,1200)/100,pinned:threat[2]===true}:null
    for(const key of Object.keys(sim.stats))sim.stats[key]=num(data.stats?.[key],0,1e9)
    sim.teams=sim.teams.map((side,n)=>side.map((_,j)=>readOrders(data.teams?.[n]?.[j],sim.world)))
    sim.pings=[0,1].map(j=>{
      const ping=data.pings?.[j],loc=sanitizePoint(ping,sim.world.bound)
      if(!loc||!Number.isFinite(ping.life)||ping.life<=0)return null
      return {...loc,kind:['danger','mark','rally'].includes(ping.kind)?ping.kind:'mark',
        life:num(ping.life,0,12),id:Number.isSafeInteger(ping.id)?ping.id:null}
    })
    this.pending=this.pending.filter(item=>item.input.seq>data.ack)
    this.predictedShots=this.predictedShots.filter(seq=>seq>data.ack)
    this.confirmedShots=0
    const edge=sim.world.bound*100
    const point=(x,z)=>({x:num(x,-edge,edge)/100,z:num(z,-edge,edge)/100})
    for(const u of sim.units){
      const [x,z,yaw,hp,b,moving,known,alert,flash,hit,target,rescue,pitch,ammo,reserve,reload,cool,hurt,revive,down,
        ,reviver,zoom,melee,lift,,charges,toolCool]=data.units[u.id]
      const next={...point(x,z),yaw:yaw/1000}
      const joining=(u.waiting||u.battle&&u.dead)&&!(b&64)
      if(sim.operation||u.battle)u.waiting=!!(b&64)
      u.dead=!!(b&16);u.hp=u.dead?0:num(hp,0,MAX_HP)
      u.prone=!!(b&128);u.crouch=!!(b&1);u.sprinting=!!(b&2);u.aim=!!(b&4);u.hidden=!!(b&8)
      u.moving=num(moving,0,90)/10;u.alert=num(alert,0,100)/100
      readMarks(u,known)
      u.flash=num(flash,0,20)/100;u.hit=num(hit,0,55)/100
      u.target=sim.units[target]?.id??null;u.rescue=sim.units[rescue]?.id??null
      const wasVaulting=!!u.vault
      if(u.side<2){
        if(u!==p||this.initial||changed)u.pitch=num(pitch,-1500,1500)/1000
        const gun=weaponFor(u),kit=KITS[u.kit]
        u.ammo=Math.floor(num(ammo,0,gun.mag));u.reserve=Math.floor(num(reserve,0,gun.reserve))
        u.charges=Math.floor(num(charges,0,kit.charges));u.toolCool=num(toolCool,0,TOOLS[kit.tool].cool*1000)/1000
        u.reload=num(reload,0,gun.reload*1000)/1000;u.cool=num(cool,0,4000)/1000;u.hurtAngle=hurt/1000
        u.revive=num(revive,0,REVIVE_TIME*100)/100;u.down=num(down,0,BLEED_OUT*100)/100
        u.reviver=sim.units[reviver]?.side<2&&reviver!==u.id?reviver:null;u.zoom=OPTICS.includes(zoom)?zoom:0
        u.melee=num(melee,0,KNIFE_TIME*100)/100;u.lift=num(lift,sim.world.village?-200:0,sim.world.village?2600:250)/100
        setLean(u,data.units[u.id][33]/1000,next.yaw)
        u.mountHeight=data.units[u.id][34]/1000
        if(data.units[u.id].length>SOLDIER_FIELDS){
          const [sx,sz,ex,ez,peak,elapsed,sy,ey]=data.units[u.id].slice(SOLDIER_FIELDS)
          u.vault={start:point(sx,sz),end:point(ex,ez),lift:num(peak,0,sy==null?250:730)/100,elapsed:num(elapsed,0,VAULT_TIME*100)/100}
          if(sy!=null){u.vault.start.y=num(sy,-200,2600)/100;u.vault.end.y=num(ey,-200,2600)/100}
        }else u.vault=null
      }else if(rifleAI(u)){
        // NPCs are issued deterministically in map order. Keep their
        // magazine and reload pose in sync even for a reconnecting guest.
        const gun=weaponFor(u)
        u.ammo=Math.floor(num(data.units[u.id][12],0,gun.mag))
        u.reload=num(data.units[u.id][13],0,gun.reload*1000)/1000
      }
      if(u!==p){
        // Dismounts move straight to the door, never through the chassis.
        const dismounted=previousSeats[u.id]!=null&&u.transport==null
        if(this.initial||joining||dismounted||u.hp===0||Math.hypot(next.x-u.x,next.z-u.z)>3.2)Object.assign(u,next)
        this.targets[u.id]=next
      }else{
        // Replay the complete pose. The launcher preview depends on eye
        // height and availability as well as position. Only smooth x/z.
        const x=p.x,z=p.z,gun=weaponFor(p)
        p.x=next.x;p.z=next.z
        if(this.initial||changed)p.yaw=next.yaw
        p.sightTime=num(data.sight?.[0],0,1e10)/1000
        p.rise=num(data.sight?.[1],0,48000)/1e6
        p.drift=num(data.sight?.[2],-12000,12000)/1e6
        p.climb=num(data.sight?.[3],0,50000)/1e6
        p.restPitch=num(data.sight?.[4],0,5000)/1e6
        p.follow=num(data.sight?.[5],0,200000)/1e6
        p.carry=0
        p.suppression=num(data.sight?.[7],0,1e5*strength(sim.humanSuppression))/1e5
        p.pressureHold=num(data.sight?.[8],0,32000)/1e5
        p.pressureTime=num(data.sight?.[9],0,1e11)/1e5
        p.pressureYaw=num(data.sight?.[10],-31416,31416)/1e4
        p.pressurePitch=num(data.sight?.[11],-15708,15708)/1e4
        // Millisecond precision alone can postpone an exact tick boundary.
        if(gun.automatic)p.cool=num(data.sight?.[6],0,4e9,p.cool*1e9)/1e9
        if(p.hp>0&&p.transport==null)for(const tick of this.pending){
          movePlayer(sim.world,p,tick.input,tick.dt)
          if(gun.automatic)tickCooldown(p,tick.dt)
          recoverPressure(sim,p,tick.dt)
          advanceSight(p,tick.input,tick.dt)
          if(tick.ammo!=null&&tick.drawn===p.drawn){
            if(gun.automatic)startCycle(p,gun)
            recoil(p,gun,tick.ammo)
          }
        }
        const dx=p.x-x,dz=p.z-z
        if(this.initial||changed||p.transport!=null||wasVaulting||p.vault||!p.hp||Math.abs(dx)+Math.abs(dz)>1.1){
          this.correction={x:0,z:0}
        }else{
          p.x=x;p.z=z;this.correction={x:dx,z:dz}
        }
      }
    }
    // Validate IDs and soldier slots against this snapshot's health values.
    for(const ping of sim.pings)if(ping){
      const g=sim.units[ping.id]
      if(g?.role!=='guard'||!g.hp)ping.id=null
    }
    sim.sync=sim.squads.map((_,side)=>readSync(sim,side,data.sync?.[side]))
    sim.reports=readReports(sim,data.reports)
    sim.mines=readEquipment(sim,data.mines,true)
    sim.shells=readEquipment(sim,data.shells,false)
    sim.vehicles.forEach((v,i)=>v.integrity=Number(vehicles[i]))
    sim.battlefield?.vehicles?.forEach((v,i)=>readMotor(v,data.motor[i]))
    for(const v of sim.jeeps)placeCrew(sim,v)
    if(p.transport!=null)for(const tick of this.pending)driveJeep(sim,sim.jeeps[p.transport],tick.input,tick.dt,true)
    this.initial=false
    return true
  }
}


// Lobby and game use the same channel. A pending request cannot send orders,
// receive a mission, reserve the room after denial, or replace an approved guest.
export class Online {
  constructor(app){
    this.app=app;this.stage='entry';this.role='';this.connected=false;this.approved=false
    this.localName='';this.opponent='';this.code='';this.ticket='';this.latency=0
    this.channels=new Set();this.expiry=new Map();this.denied=new WeakSet()
    this.peer=null;this.partner=null;this.pending=null
    this.generation=0;this.ready=false;this.revision=0;this.lastSeen=0
    this.map=null;this.level='regular';this.night=false;this.lastError='';this.direct=false
    this.selection=null;this.preview=null;this.planSource=null;this.fogOverride=null
    this.invite='';this.requestedCode='';this.session=0;this.suspended=false
    this.squads=[normalizeSquad(app.squad),null];this.edits=[0,0];this.editing=false
    this.partnerSlot=-1
    if(typeof location!=='undefined'&&/^#join=/i.test(location.hash)){
      this.requestedCode=cleanCode(location.hash)
      if(!this.requestedCode)this.lastError='This invite needs the full eight-character lobby code.'
      try{history.replaceState(null,'',location.pathname+location.search)}catch{}
    }
    this.dial=app.pad&&!this.requestedCode
  }
  show(){
    this.render()
  }
  back(){
    if(this.editing){this.editing=false;this.publishSlot();this.render();return}
    if(this.stage!=='entry'){
      if(this.direct&&this.suspended&&this.role==='host'&&this.stage!=='lobby'){
        this.pauseDirect('Offer canceled. The mission is still paused.');return
      }
      if(this.suspended&&this.role==='host'){this.app.leave();return}
      const code=this.role==='guest'?this.code:this.requestedCode
      this.reset();this.requestedCode=code;this.render()
      return
    }
    this.destroy();this.app.net=null
    this.app.show(this.app.history.pop()||'menu')
  }
  destroy(){
    this.generation++
    clearTimeout(this.timeout);clearTimeout(this.reconnect);clearInterval(this.heartbeat)
    for(const handle of this.expiry.values())clearTimeout(handle)
    this.expiry.clear()
    this.app.waiting=false;this.connected=false;this.approved=false
    this.partner=null;this.pending=null
    this.relay?.destroy();this.relay=null
    for(const channel of this.channels){this.channels.delete(channel);try{channel.close()}catch{}}
    this.pc?.close();this.pc=null
    const peer=this.peer;this.peer=null;peer?.destroy()
  }
  reset(){
    this.destroy()
    this.stage='entry';this.role='';this.lastError='';this.opponent='';this.ready=false
    this.map=null;this.depot=false;this.code='';this.direct=false;this.directConfig=null;this.invite='';this.latency=0;this.transit=null;this.ticket=''
    this.selection=null;this.preview=null;this.planSource=null;this.fogOverride=null
    this.suspended=false;this.ticks=0;this.streaming=false;this.signallerDown=false
    this.session=0;this.revision=0;this.busy=false
    this.squads=[normalizeSquad(this.app.squad),null];this.edits=[0,0];this.editing=false
    this.partnerSlot=-1
  }
  fail(message){
    const retry=this.role==='guest'?this.code:''
    if(this.direct&&this.role==='host'&&this.savableOperation()){this.pauseDirect(message);return}
    if(this.connected||this.suspended&&this.role==='host'){
      this.app.leave()
      notice(message,6500)
      return
    }
    this.reset();this.requestedCode=retry;this.lastError=message;this.render()
  }
  arm(ms,message){
    clearTimeout(this.timeout)
    this.timeout=setTimeout(()=>this.fail(message),ms)
  }
  watch(channel,delay,callback){
    clearTimeout(this.expiry.get(channel))
    this.expiry.delete(channel)
    if(!callback)return
    this.expiry.set(channel,setTimeout(()=>{
      this.expiry.delete(channel)
      if(this.channels.has(channel))callback()
    },delay))
  }
  decline(channel,reason){
    if(this.denied.has(channel))return
    this.denied.add(channel)
    // Leave a short window for the peer to receive the reason before closing.
    this.watch(channel,channel.relay?1900:250,()=>channel.close())
    send(channel,{t:'refuse',reason})
  }
  selectTime(){
    const app=this.app
    if(this.map?.version===5){
      this.resolveSelection(this.map.deployment)
      return
    }
    if(this.selection)this.level=oneOf(app.settings.difficulty,LEVELS,'regular')
    this.selection=null;this.preview=null;this.planSource=null
    this.night=app.night=deploymentNight(this.map,app.deploymentMap,app.night)
    app.deploymentMap=this.map
  }
  // Keep the portable map intact. Resolve the host's selection separately
  // with both leaders present, including any co-op-only reinforcements.
  resolveSelection(value){
    const selection=cleanSelection(value,this.map.operations.length)
    const preview=playWorld(this.map,selection,true).map
    this.preview=preview;this.selection=selection;this.planSource=this.map
    this.night=preview.environment.time==='night'
    this.level=preview.operation?.level??oneOf(this.app.settings.difficulty,LEVELS,'regular')
  }
  setOperation(value){
    if(this.map?.version!==5||this.role!=='host'||this.stage!=='lobby'||this.suspended||this.connected)return false
    if(this.sameSelection(value))return false
    const previous=this.selection
    try{this.resolveSelection(value)}
    catch(e){notice('Cannot deploy this selection. '+e.message,6500);this.render();return false}
    if(previous?.index!==this.selection.index)this.fogOverride=null
    this.offerMap();this.render()
    return true
  }
  setFog(value){
    if(this.role!=='host'||this.stage!=='lobby'||this.suspended||this.connected||
      value===this.fogOverride||value!==null&&!isFogPreset(value))return false
    this.fogOverride=value
    this.offerMap();this.render()
    return true
  }
  setIntensity(preset){
    if(this.role!=='host'||this.stage!=='lobby'||this.suspended||this.connected||
      this.app.choice!=='inferno'||this.depot||!this.map?.battlefield||
      typeof preset!=='string'||!Object.hasOwn(presets,preset)||preset===this.map.battlefield.preset)return false
    // Keep the built-in map intact. A non-default preset changes the roster
    // and must go through the full mission transfer and approval path.
    this.map=preset==='frontline'?this.app.inferno:infernoMap(preset)
    this.offerMap();this.render()
    return true
  }
  sameSelection(value){
    return this.selection?this.selection.index===value?.index&&this.selection.seed===value?.seed:value===undefined
  }
  async open(host,code='',direct=false,viaSite=false){
    this.reset()
    if(!host)this.squads.reverse()
    const relayed=!direct&&hasRelay()&&(host?viaSite:code[0]==='Z')
    this.role=host?'host':'guest';this.code=host&&!direct?(relayed?'Z'+letterCode(7):inviteCode()):code
    this.localName=callSign(this.app.settings.callsign,host?'Alpha':'Bravo')
    this.direct=direct
    this.level=oneOf(this.app.settings.difficulty,LEVELS,'regular')
    if(host){
      try{
        if(this.app.studio&&this.app.playtest){
          // Strip the recipe and editor metadata before sending the map.
          this.map=checkMission(this.app.editor.map)
          this.resolveSelection(this.app.selection)
        }else{
          this.map=selectedMap(this.app)
          this.selectTime()
        }
      }
      catch(e){this.fail('Cannot host this mission. '+e.message);return}
    }
    else{this.map=null;this.night=false}
    this.stage=direct?'exchange':'connecting'
    this.ticket=pad(crypto.getRandomValues(new Uint32Array(1))[0]%10000)
    this.render()
    if(!host&&!direct&&code[0]==='Z'&&!relayed){
      this.fail('This code uses the site relay. Open your partner’s hosted game link to join.')
      return
    }
    if(relayed){
      this.relay=new Relay(this,host,this.code)
      await this.relay.start()
      return
    }
    const stamp=this.generation
    if(typeof RTCPeerConnection==='undefined'){
      this.fail(hasRelay()?host?'WebRTC is disabled. Choose Host via site relay.':'WebRTC is disabled. Ask your partner to host via site relay and share the new code.':
        'This browser has WebRTC disabled. Use a current desktop browser with WebRTC enabled.')
      return
    }
    try{
      const {Peer,util}=await peerLib()
      if(this.generation!==stamp)return
      if(direct){await this.createDirect(host,util.defaultConfig,stamp);return}
      // Generate both IDs locally to avoid the broker's extra ID lookup.
      const peer=this.peer=new Peer(host?ROOM_PREFIX+this.code:ROOM_PREFIX+'p-'+letterCode(16),{
        secure:true,debug:0,token:letterCode(30),config:util.defaultConfig
      })
      const retry=hasRelay()?host?'Choose Host via site relay.':'Ask the host to create a site relay lobby.':'Retry or use a manual connection.'
      this.arm(16000,'The lobby service did not respond. '+retry)
      peer.on('open',()=>{
        if(this.peer!==peer)return
        this.signallerDown=false
        if(host){
          if(this.stage==='connecting'){clearTimeout(this.timeout);this.stage='lobby'}
          this.render()
        }else if(this.stage==='connecting'){
          this.stage='joining';this.render()
          const channel=peer.connect(ROOM_PREFIX+code,{serialization:'raw',reliable:true})
          this.bind(channel)
          this.arm(20000,hasRelay()?'No direct route. Ask your partner to host via site relay and share the new code.':'Could not reach that host. Check the code and keep both windows open. You can also connect manually.')
        }
      })
      peer.on('connection',channel=>{
        if(this.peer!==peer||!host||channel.serialization!=='raw'||this.channels.size>=6){channel.close();return}
        this.bind(channel)
      })
      peer.on('error',err=>{
        if(this.peer!==peer)return
        if(this.partner?.open)return // A live data channel does not depend on the broker.
        if(host&&this.stage==='lobby'&&['webrtc','peer-unavailable','connection-closed'].includes(err.type))return
        if(host&&this.stage==='lobby'&&['network','socket-error','socket-closed'].includes(err.type)){
          this.signallerDown=true;this.render()
          return
        }
        const why={
          'peer-unavailable':'No lobby found. Ask the host to open the lobby and check your code.',
          'unavailable-id':'That code was just taken. Create a new lobby to get another one.',
          'browser-incompatible':'This browser cannot open a WebRTC channel.',
          'webrtc':'The two computers could not connect. '+retry
        }[err.type]
        this.fail(why||'The lobby service is unreachable. '+retry)
      })
      peer.on('disconnected',()=>{
        if(this.peer!==peer||!host)return
        this.signallerDown=true;this.render()
        clearTimeout(this.reconnect)
        this.reconnect=setTimeout(()=>{
          if(this.peer===peer&&peer.disconnected&&!peer.destroyed)try{peer.reconnect()}catch{}
        },2300)
      })
    }catch(error){
      if(this.generation===stamp)this.fail(direct?
        error.message==='No route available.'?'No WebRTC route is available. Try another network or browser.':'Could not prepare a direct connection. Check browser WebRTC support and retry.':
        'Could not create the lobby. Check your connection or use the manual option.')
    }
  }
  async createDirect(host,config,stamp){
    if(host)this.directConfig=config
    const pc=this.pc=new RTCPeerConnection(config)
    pc.addEventListener('connectionstatechange',()=>{
      if(this.pc===pc&&pc.connectionState==='failed'&&!this.connected)this.fail('No WebRTC route between these computers. Try another network.')
    })
    if(host){
      const dc=pc.createDataChannel('ridgeline',{ordered:true})
      this.bind(channelFor(dc))
      const invite=await makeExchange(pc,await pc.createOffer())
      if(this.generation===stamp)this.invite=invite
    }else pc.ondatachannel=e=>{if(this.pc===pc&&e.channel.label==='ridgeline')this.bind(channelFor(e.channel))}
    if(this.generation===stamp)this.render()
  }
  // Manual WebRTC has no reusable lobby code. Retain the host simulation
  // and locked kits, close the old connection and require a fresh approval.
  savableOperation(){
    return this.suspended||(this.selection||this.map?.battlefield||this.map?.forces)&&this.app.sim&&this.connected&&!this.provisional
  }
  pauseDirect(message){
    this.destroy()
    this.invite='';this.ticket='';this.opponent='';this.busy=false;this.partnerSlot=-1
    this.returnToLobby(true)
    notice(message,6500)
  }
  async reinvite(){
    if(!this.direct||this.role!=='host'||!this.suspended||this.stage!=='lobby'||this.partner||this.pending)return
    this.stage='exchange';this.render()
    const stamp=this.generation
    try{await this.createDirect(true,this.directConfig,stamp)}
    catch{if(stamp===this.generation)this.pauseDirect('No connection available. Keep this window open and try a new offer.')}
  }
  async acceptExchange(value){
    const host=this.role==='host',pc=this.pc
    if(!pc||this.busy||pc.remoteDescription)return
    this.busy=true
    try{
      const desc=readExchange(value,host?'answer':'offer')
      await pc.setRemoteDescription(desc)
      if(!host){
        const invite=await makeExchange(pc,await pc.createAnswer())
        if(this.pc===pc){this.invite=invite;this.render()}
      }else if(this.pc===pc&&this.stage==='exchange'){
        this.stage='joining';this.render()
        this.arm(22000,'No direct connection. Exchange a fresh offer and reply, or try a different network.')
      }
    }catch{
      if(this.pc===pc){
        if(pc.remoteDescription)this.fail('No WebRTC route could be established. Make a new offer and try again.')
        else notice('Paste the complete '+(host?'reply':'offer')+' from your partner.')
      }
    }finally{if(this.pc===pc)this.busy=false}
  }
  bind(channel){
    if(!channel)return
    this.channels.add(channel)
    if(this.role==='host'&&!this.direct)this.watch(channel,25000,()=>channel.close())
    const open=()=>{
      if(!this.channels.has(channel))return
      if(this.role==='host'){
        if(this.partner||this.pending){this.decline(channel,'full');return}
        this.watch(channel,channel.relay?18000:8000,()=>channel.close())
      }else{
        if(this.partner&&this.partner!==channel){channel.close();return}
        this.partner=channel
        this.stage='requested';this.render()
        this.arm(95000,'The host did not answer. Check with your partner and try again.')
        send(channel,{t:'ask',v:VERSION,who:this.localName,ticket:this.ticket,landform:TERRAIN_REVISION,landscape:1,population:1,jeeps:1,placedJeeps:1,
          environment:1,fog:1,theater:1,combatMaterial:1,story:STORY_REVISION,operations:OPERATION_REVISION,squadOps:SQUAD_REVISION,inferno:INFERNO_REVISION,territory:TERRITORY_REVISION,forces:FORCE_VERSION})
      }
    }
    channel.on('data',raw=>{
      if(!this.channels.has(channel)||this.denied.has(channel)||!channel.open||typeof raw!=='string'||raw.length>MAX_PACKET)return
      let p
      try{p=JSON.parse(raw)}catch{return}
      if(!p||typeof p.t!=='string')return
      this.receive(channel,p)
    })
    channel.on('close',()=>this.closed(channel))
    channel.on('error',()=>{this.closed(channel);channel.close()})
    if(channel.open)open()
    else channel.on('open',open)
  }
  closed(channel){
    if(!this.channels.delete(channel))return
    this.watch(channel)
    if(this.pending===channel){
      this.pending=null;this.opponent='';this.ticket=''
      if(this.direct)this.fail('The requester left. Create a fresh manual invitation.')
      else this.render()
      return
    }
    if(this.partner!==channel)return
    this.partner=null;this.approved=false;this.opponent='';this.ready=false;this.partnerSlot=-1
    clearInterval(this.heartbeat);clearTimeout(this.timeout)
    if(this.direct&&this.role==='host'&&this.savableOperation()){
      this.pauseDirect('Bravo disconnected. Make a fresh offer to resume this mission.')
      return
    }
    if(this.role==='host'&&!this.direct&&(this.peer||this.relay)){
      this.ticket=''
      if(this.connected)this.returnToLobby(!this.provisional)
      else{
        if(!this.suspended)this.squads[1]=null
        this.render()
      }
      notice('Bravo disconnected. Your lobby is open for a new request.')
      return
    }
    this.fail('The connection closed. Return to Online co-op to join a lobby.')
  }
  returnToLobby(suspended){
    this.connected=false;this.streaming=false;this.ready=false;this.suspended=suspended
    this.stage='lobby';this.app.waiting=false;this.app.radial?.close()
    if(!suspended){
      if(!this.partner)this.squads[1]=null
      this.app.sim=null;this.app.view?.clear()
    }
    this.app.show('online')
  }
  receive(channel,p){
    const host=this.role==='host'
    if(host&&p.t==='ask'){
      if(channel===this.partner||channel===this.pending)return
      if(this.partner||this.pending||this.connected){this.decline(channel,'full');return}
      if(p.v!==VERSION||typeof p.ticket!=='string'||!/^\d{4}$/.test(p.ticket)){this.decline(channel,'version');return}
      clearTimeout(this.timeout)
      channel.landform=p.landform===TERRAIN_REVISION
      channel.landscape=p.landscape===1
      channel.population=p.population===1
      channel.jeeps=p.jeeps===1
      channel.placedJeeps=channel.jeeps&&p.placedJeeps===1
      channel.environment=p.environment===1
      channel.fog=p.fog===1
      channel.theater=p.theater===1
      channel.story=p.story===STORY_REVISION
      channel.operations=p.operations===OPERATION_REVISION
      channel.squadOps=p.squadOps===SQUAD_REVISION
      channel.inferno=p.inferno===INFERNO_REVISION
      channel.territory=p.territory===TERRITORY_REVISION
      channel.combatMaterial=p.combatMaterial===1
      channel.forces=p.forces===FORCE_VERSION
      this.pending=channel;this.ticket=p.ticket;this.opponent=callSign(p.who,'Bravo')
      this.editing=false // Bring the request and its check number into view.
      this.stage='lobby';this.render();this.app.sound?.tick(true)
      this.watch(channel,90000,()=>{if(this.pending===channel)this.reject('timeout')})
      return
    }
    if(this.partner!==channel)return
    if(!host&&p.t==='refuse'&&!this.approved){
      this.fail(refusals[oneOf(p.reason,refusals,'declined')])
      return
    }
    if(!host&&p.t==='manifest'&&!this.connected){this.manifest(p);return}
    if(!host&&p.t==='chunk'&&this.transit&&!this.connected){this.receiveMap(p);return}
    if(!this.approved)return
    this.lastSeen=now()
    if(this.streaming)this.app.waiting=false
    if(!host&&p.t==='loading'&&this.streaming&&p.session===this.session&&this.map?.battlefield?.territory){
      // A restart can rebuild the host renderer before the next start packet.
      this.loadingUntil=now()+CITY_LOAD_MS
      return
    }
    if(p.t==='ping'){if(Number.isFinite(p.time))send(channel,{t:'pong',time:p.time});return}
    if(p.t==='pong'&&Number.isFinite(p.time)){this.latency=Math.round(num(now()-p.time,0,9999));return}
    if(p.t==='selecting'&&this.stage==='lobby'&&!this.suspended&&!this.transit&&p.id===this.revision){
      if(Number.isInteger(p.slot)&&p.slot>=-1&&p.slot<COOP_ROSTER_SIZE&&p.slot!==this.partnerSlot){
        this.partnerSlot=p.slot
        if(this.app.screen==='online')this.app.setup?.highlight(this)
      }
      return
    }
    if(p.t==='squad'&&p.id===this.revision&&!this.connected&&!this.suspended&&!this.transit){
      const other=host?1:0
      if(!Number.isSafeInteger(p.seq)||p.seq<=this.edits[other]||!validSquad(p.kits))return
      this.edits[other]=p.seq;this.squads[other]=p.kits.slice()
      this.squadChanged()
      return
    }
    if(host&&p.t==='ready'&&p.id===this.revision&&!this.connected&&this.matches(p)){
      this.ready=p.ready===true;this.refreshLobby();this.app.sound?.tick(true);return
    }
    if(!host&&p.t==='start'&&p.id===this.revision&&Number.isSafeInteger(p.session)&&p.session>this.session){
      // An edit may cross Deploy, even when Bravo readies again immediately.
      // The host ignores edits during launch. Repeat the last one after Cancel.
      if(this.connected&&!this.sameSelection(p.selection))return
      if(!this.connected&&(!this.ready||!this.matches(p)||this.suspended!==p.resume)){
        this.ready=false
        send(channel,{t:'cancel',session:p.session})
        this.publishSquad();this.refreshLobby()
        return
      }
      this.session=p.session;this.launch(1,p.resume===true)
      if(this.connected)send(channel,{t:'loaded',id:this.revision,a:this.edits[0],b:this.edits[1],
        selection:this.selection??undefined,session:this.session})
      return
    }
    if(!this.connected||p.session!==this.session)return
    if(host&&p.t==='cancel'&&!this.streaming){
      clearTimeout(this.timeout)
      this.returnToLobby(this.resuming)
      notice('Bravo canceled ready. Wait for them to ready up again.')
      return
    }
    if(host&&p.t==='loaded'&&!this.streaming){
      if(!this.sameSelection(p.selection))return
      if(this.selection&&(p.id!==this.revision||p.a!==this.edits[0]||p.b!==this.edits[1]))return
      if(this.provisional&&(p.id!==this.revision||!this.matches(p)))return
      clearTimeout(this.timeout);this.provisional=false;this.streaming=true;this.app.waiting=false
      this.sendState();return
    }
    if(host&&this.streaming){
      const sim=this.app.sim,bravo=this.remoteLeader()
      if(p.t==='input'){
        const data=decodeInput(p.i)
        // A movement sample sent before the boarding confirmation still
        // describes walking, even if it arrives after the interact action.
        if(this.jeeps&&(p.transport??null)!==bravo.transport)return
        if(data&&data.actor===bravo.id&&data.seq>this.lastSeq){
          this.lastSeq=data.seq;this.queue.push(data)
          const limit=this.relay?18:MAX_QUEUE
          trimInputs(this.queue,limit,this.remoteShot,weaponFor(bravo))
          this.droppedInput=this.queue.length>limit
          if(this.droppedInput)this.queue.pop() // Hard bound even under sustained overload.
        }
      }else if(p.t==='action'&&p.actor===bravo.id&&commandTypes.includes(p.name)&&Array.isArray(p.args)&&this.allowAction()){
        // A handoff cancels the previous soldier's buffered input immediately.
        // A tool needs the exact preceding movement and stance. Don't use
        // an older pose if overload forced that sample out of the queue.
        const equipment=p.name==='tool'||p.name==='throw'||p.name==='tag'
        if(equipment&&this.droppedInput)return
        const prior=p.name==='switch'?null:equipment?this.queue.at(-1):this.queue.findLast(i=>i.fire||i.after)
        if(!prior)applyCommand(sim,1,p.name,p.args)
        else{
          prior.after??=[]
          if(prior.after.length<MAX_ACTIONS)prior.after.push(p)
        }
      }
    }else if(!host){
      const previous=this.app.sim.players[1]
      if(p.t==='state'&&this.replica.accept(p)){
        if(previous!==this.app.sim.players[1])this.triggerHeld=false
        if(!this.streaming&&this.resuming){
          this.app.input.heading(this.app.sim.players[1])
          if(this.app.sim.notebook&&this.app.sound)this.app.sound.nextNote=this.app.sim.notebook.length
        }
        clearTimeout(this.timeout);this.app.waiting=false;this.streaming=true
      }else if(p.t==='event')this.receiveEvent(p.event,p.ack)
    }
  }
  // Switches can happen on a command or automatically after a bleed-out.
  // Check ownership before both receiving and consuming any guest input.
  remoteLeader(){
    const leader=this.app.sim.players[1]
    if(this.remoteActor!==leader||this.remoteTransport!==leader.transport){
      this.remoteTransport=leader.transport
      this.remoteActor=leader;this.queue=[];this.remoteInput=null;this.remoteShot=null;this.inactive=0;this.droppedInput=false
    }else if(this.remoteShot&&(this.remoteShot.drawn!==leader.drawn||this.remoteShot.burst&&!leader.burst)){
      // A new weapon or an interrupted burst has its own cooldown. Keep
      // movement and orders, but stop filtering taps against the old shot.
      this.remoteShot=null
    }
    return leader
  }
  allowAction(){
    const n=now()
    if(n-this.tokenTime>1000){this.tokens=MAX_ACTIONS;this.tokenTime=n}
    if(this.tokens<=0)return false
    this.tokens--
    return true
  }
  accept(){
    if(!this.pending?.open||this.partner)return
    this.watch(this.pending)
    this.partner=this.pending;this.pending=null;this.approved=true
    this.keepAlive();this.offerMap();this.render()
  }
  reject(reason='declined'){
    if(!this.pending)return
    const channel=this.pending,stamp=this.generation
    this.pending=null;this.ticket='';this.opponent=''
    this.decline(channel,reason)
    if(this.direct){
      setTimeout(()=>{
        if(stamp!==this.generation||this.pending||this.partner||!this.direct)return
        if(this.suspended)this.pauseDirect('Request closed. The mission is still paused.')
        else this.back()
      },300)
    }else this.render()
  }
  keepAlive(){
    this.lastSeen=now()
    clearInterval(this.heartbeat)
    this.heartbeat=setInterval(()=>{
      const silence=now()-this.lastSeen
      // Either renderer can block its JS thread while building a large
      // battlefield. The guest can still be in Ready during the host build.
      const loading=this.map?.battlefield?.territory&&
        (!this.streaming&&(this.ready||this.connected)||this.loadingUntil>now())
      if(this.partner&&silence>(loading?CITY_LOAD_MS:24000)){
        const ch=this.partner;this.closed(ch);ch.close();return
      }
      if(this.connected&&this.streaming)this.app.waiting=silence>3900
      send(this.partner,{t:'ping',time:now()})
    },2100)
  }
  offerMap(){
    if(!this.partner?.open||this.role!=='host')return
    this.ready=false;this.edits=[0,0]
    // A close from Bravo may be in flight under the old revision. The
    // guest republishes their current slot after loading if still editing.
    this.partnerSlot=-1
    // The built-in terrain is code. Send a versioned key, never map
    // objects with special validation privileges or a serialized function.
    const village=this.map instanceof Scenario&&this.map.name===siestaName
    const landform=hasLandform(this.map),environment=this.map.version>=3,theater=this.map.version>=4
    const operations=this.map.version===5
    const squad=squadPlan(this.map)
    if(squad&&!this.partner.squadOps){
      notice('Your partner needs the squad operations update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    const battlefield=!!this.map.battlefield
    const territory=!!this.map.battlefield?.territory
    if(this.suspended&&this.jeeps&&!this.partner.jeeps){
      this.decline(this.partner,'version')
      return
    }
    if(!this.suspended)this.jeeps=!!this.partner.jeeps
    if(!this.partner.combatMaterial&&this.map.items.some(o=>o.combatMaterial)){
      notice('Your partner needs the combat material update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(this.map.forces&&(!this.partner.forces||!this.partner.inferno)){
      notice('Your partner needs the AI & Forces update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(territory&&!this.partner.territory){
      notice('Your partner needs the Territorial Supremacy update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(battlefield&&!this.partner.inferno){
      notice('Your partner needs the Inferno update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(hasStory(this.map)&&!this.partner.story){
      notice('Your partner needs the Story update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(!village&&!this.partner.placedJeeps&&this.map.items.some(o=>o.k==='jeep')){
      notice('Your partner needs the placeable Jeep update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(operations&&!this.partner.operations){
      notice('Your partner needs the operations update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(theater&&!this.partner.theater){
      notice('Your partner needs the environment packs update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(environment&&!this.partner.environment){
      notice('Your partner needs the environment update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(this.fogOverride!==null&&!this.partner.fog){
      notice('Your partner needs the fog update. Choose Mission under Fog to use the original weather.')
      this.decline(this.partner,'version')
      return
    }
    if(landform&&!this.partner.landform){
      notice('Your partner needs the terrain update to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(landform&&needsLandscape(this.map.landform)&&!this.partner.landscape){
      notice('Your partner needs the updated terrain and water features to play this mission.')
      this.decline(this.partner,'version')
      return
    }
    if(!village&&this.map.items.length>LEGACY_ITEMS&&!this.partner.population){
      notice('Your partner needs the scenery update for this many objects.')
      this.decline(this.partner,'version')
      return
    }
    if(this.planSource!==this.map&&(this.selection||operations)){
      try{this.selectTime()}
      catch(e){this.fail('Cannot host this mission. '+e.message);return}
    }
    const builtIn=battlefield&&!territory&&this.map===this.app.inferno&&this.map.battlefield.preset==='frontline'
    const text=JSON.stringify(village?SIESTA:builtIn?ASH_CROSSING:this.map),id=++this.revision,parts=Math.ceil(text.length/CHUNK)
    if(parts>mapChunks(landform||environment,squad)){this.fail('This mission is too large for co-op transfer.');return}
    let sent=send(this.partner,{t:'manifest',v:VERSION,id,level:this.level,night:this.night,parts,landform,environment,theater,who:this.localName,
      fog:this.fogOverride??undefined,
      ...(this.jeeps?{jeeps:1}:{}),
      ...(hasStory(this.map)?{story:STORY_REVISION}:{}),
      ...(operations?{operations:squad?SQUAD_REVISION:OPERATION_REVISION,selection:this.selection}:{}),
      ...(battlefield?{inferno:INFERNO_REVISION}:{}),
      ...(this.map.forces?{forces:FORCE_VERSION}:{}),
      ...(territory?{territory:TERRITORY_REVISION}:{}),
      alpha:this.squads[0],locked:this.suspended?this.squads[1]:null})
    for(let i=0;i<parts&&sent;i++)sent=send(this.partner,{t:'chunk',id,i,data:text.slice(i*CHUNK,(i+1)*CHUNK)})
    if(!sent&&(operations||battlefield||this.map.forces)&&this.partner)this.fail('Could not send the mission. Try a fresh connection.')
  }
  manifest(p){
    const landform=p.landform===true,environment=p.environment===true
    const squad=p.operations===SQUAD_REVISION
    if(p.v!==VERSION||!Number.isSafeInteger(p.id)||p.id<=(this.transit?.id??this.revision)||!Number.isSafeInteger(p.parts)||p.parts<1||p.parts>mapChunks(landform||environment,squad))return
    if(!validSquad(p.alpha)||p.locked!==null&&!validSquad(p.locked))return
    if(p.fog!==undefined&&!isFogPreset(p.fog)){this.fail('The host sent an invalid fog setting.');return}
    if(p.story!==undefined&&p.story!==STORY_REVISION){this.fail('Incompatible Story operation.');return}
    if(p.forces!==undefined&&p.forces!==FORCE_VERSION){this.fail('Incompatible AI & Forces mission.');return}
    if(p.territory!==undefined&&(p.territory!==TERRITORY_REVISION||p.inferno!==INFERNO_REVISION)){
      this.fail('The host sent an incompatible Territorial Supremacy mission. Load the same version of Ghost Commander.')
      return
    }
    if(p.inferno!==undefined&&(p.inferno!==INFERNO_REVISION||!environment||p.theater!==true||
      typeof p.night!=='boolean'||!oneOf(p.level,LEVELS,null))){
      this.fail('The host sent an incompatible battlefield. Load the same version of Ghost Commander.')
      return
    }
    let selection
    if(p.operations!==undefined||p.selection!==undefined){
      if((!squad&&p.operations!==OPERATION_REVISION)||!environment||p.theater!==true||typeof p.night!=='boolean'||!oneOf(p.level,LEVELS,null)){
        this.fail('The host sent an incompatible operation. Load the same version of Ghost Commander.')
        return
      }
      try{selection=cleanSelection(p.selection,8)}
      catch{this.fail('The host sent an invalid mission or seed.');return}
    }
    this.transit={id:p.id,squad,story:p.story===STORY_REVISION,jeeps:p.jeeps,parts:p.parts,landform,environment,theater:p.theater===true,night:p.night===true,index:0,
      who:callSign(p.who,'Alpha'),level:oneOf(p.level,LEVELS,'regular'),fogOverride:p.fog??null,selection,text:'',
      alpha:p.alpha,locked:p.locked,forces:p.forces===FORCE_VERSION,battlefield:p.inferno===INFERNO_REVISION,territory:p.territory===TERRITORY_REVISION}
    this.ready=false
    this.arm(22000,'The mission transfer stopped. Ask the host to re-open the room.')
  }
  receiveMap(p){
    const t=this.transit
    if(t.id!==p.id||p.i!==t.index||typeof p.data!=='string'||p.data.length>CHUNK)return
    t.text+=p.data;t.index++
    if(t.index!==t.parts)return
    this.transit=null
    try{
      const source=JSON.parse(t.text)
      const raw=source===ASH_CROSSING?infernoMap():source
      if(hasLandform(raw)!==t.landform||(raw?.version>=3)!==t.environment||(raw?.version>=4)!==t.theater||
        (raw?.version===5)!==!!t.selection)throw Error('Mission format mismatch.')
      this.map=checkMission(raw===SIESTA?siestaMap():raw)
      if(squadPlan(this.map)!==t.squad)throw Error('Squad operation format mismatch.')
      if(hasStory(this.map)!==t.story)throw Error('Story format mismatch.')
      if(!!this.map.forces!==t.forces)throw Error('Force configuration mismatch.')
      if(!!this.map.battlefield!==t.battlefield||!!this.map.battlefield?.territory!==t.territory)
        throw Error('Battlefield mismatch.')
      if(t.selection){
        this.resolveSelection(t.selection)
        if(this.preview.operation&&this.night!==t.night)throw Error('Operation time mismatch.')
      }else{this.preview=null;this.selection=null;this.planSource=null}
    }catch{this.fail('The host sent an invalid mission. Ask them to check it in the editor.');return}
    this.opponent=t.who;this.level=t.level;this.night=t.night;this.fogOverride=t.fogOverride;this.revision=t.id
    this.jeeps=t.jeeps===1
    this.suspended=!!t.locked
    this.squads=[t.alpha,t.locked||this.squads[1]||normalizeSquad(this.app.squad)]
    this.edits=[0,this.suspended?0:1]
    clearTimeout(this.timeout)
    this.approved=true;this.stage='lobby';this.keepAlive();this.publishSquad();this.render();this.app.sound?.tick(true)
    if(this.editing)this.publishSlot()
  }
  // Selection is ephemeral. Browsing another soldier never changes Ready or
  // a saved lineup. A new map can arrive while Bravo is still browsing.
  publishSlot(){
    if(!this.approved||this.stage!=='lobby'||this.transit||this.suspended)return
    const slot=this.editing?this.app.setup?.slot:-1
    send(this.partner,{t:'selecting',id:this.revision,slot})
  }
  // Both peers can edit at the same time. Order only the sender's five
  // slots, and bind Ready and Deploy to both revisions of the current map.
  publishSquad(){
    if(!this.approved||this.transit||this.suspended||this.connected)return
    const side=this.role==='host'?0:1
    send(this.partner,{t:'squad',id:this.revision,seq:this.edits[side],kits:this.squads[side]})
  }
  matches(p){
    return this.sameSelection(p.selection)&&p.a===this.edits[0]&&p.b===this.edits[1]&&(this.suspended||p.b>0)&&this.squads.every(validSquad)
  }
  setSquad(kits){
    if(this.stage!=='lobby'||this.connected||this.suspended||!validSquad(kits))return false
    const side=this.role==='host'?0:1
    if(kits.every((id,i)=>id===this.squads[side]?.[i]))return false
    this.squads[side]=kits.slice();this.edits[side]++
    this.publishSquad();this.squadChanged()
    return true
  }
  squadChanged(){
    if(this.ready)notice(this.role==='host'?'Squad changed. Waiting for Bravo to ready up again.':'Squad changed. Ready up again to deploy.')
    this.ready=false;this.refreshLobby()
  }
  setReady(){
    if(this.role!=='guest'||!this.approved||this.transit||this.connected||!this.squads.every(validSquad))return
    this.ready=!this.ready
    send(this.partner,{t:'ready',id:this.revision,a:this.edits[0],b:this.edits[1],
      selection:this.selection??undefined,ready:this.ready});this.refreshLobby()
  }
  start(){
    if(this.role!=='host'||!this.approved||!this.partner?.open||!this.ready||this.connected||!this.squads.every(validSquad))return
    const resume=this.suspended
    this.session++;this.launch(0,resume)
    if(this.connected)send(this.partner,{t:'start',id:this.revision,a:this.edits[0],b:this.edits[1],
      selection:this.selection??undefined,session:this.session,resume})
  }
  restart(){
    if(this.role!=='host'||!this.connected||!this.streaming||!this.partner?.open)return
    if(this.map.battlefield?.territory)send(this.partner,{t:'loading',session:this.session})
    this.session++;this.launch(0,false)
    if(this.connected)send(this.partner,{t:'start',id:this.revision,selection:this.selection??undefined,session:this.session,resume:false})
  }
  launch(side,resume){
    const a=this.app,previous=a.sim
    // Only a fresh deployment needs Bravo to confirm both squad revisions.
    // Until then a dropped connection must not lock in a stale roster.
    this.provisional=side===0&&!resume&&!this.connected
    this.resuming=resume;this.suspended=false;this.editing=false;this.partnerSlot=-1
    a.waiting=true;this.connected=true;this.streaming=false;this.stage='playing'
    this.ack=this.lastSeq=this.ticks=0
    this.remoteActor=null;this.triggerHeld=false
    this.tokens=MAX_ACTIONS;this.tokenTime=now()
    a.radial?.close()
    if(side===0&&resume&&previous){
      const bravo=previous.players[1]
      previous.inputs[1]={...neutral(),yaw:bravo.yaw,pitch:bravo.pitch,crouch:bravo.crouch,prone:bravo.prone}
      a.input.heading(previous.players[0]);a.history=[];a.show(previous.status==='live'?'game':'debrief')
      a.last=now();a.acc=0
    }else{
      // A remote message has no browser user activation for pointer lock.
      // The first real click enters mouse look instead of firing a bullet.
      const wasUnlocked=a.input.unlocked
      if(side===1)a.input.unlocked=true
      a.start(this.map,side,true,this.level,this.squads,this.night,this.selection??undefined,this.fogOverride)
      a.input.unlocked=wasUnlocked
      if(!a.sim||a.sim===previous){this.fail('Could not start multiplayer. Check WebGL support and try again.');return}
    }
    // Launch builds local geometry synchronously. Start the peer timeout
    // only when this client is ready to send start/loaded. The second
    // profile may need a full terrain and unit build of its own.
    this.lastSeen=now()
    this.loadingUntil=0
    const loading=this.map.battlefield?.territory?CITY_LOAD_MS:25000
    this.arm(loading,'Your partner did not finish loading. Open a fresh lobby and deploy again.')
    // The HUD tracks waiting and mouse capture live. Timed notices can
    // outlast a fast restart or disappear while a slow partner still loads.
    if(side===1)this.replica=new Replica(a.sim)
    else this.remoteLeader()
  }
  sendInput(i){
    const transport=this.jeeps?this.app.sim.players[1].transport??undefined:undefined
    if(!send(this.partner,{t:'input',i,session:this.session,transport}))return false
    this.lastSeq=i[0]
    return true
  }
  command(type,args){
    if(!this.connected||!this.streaming||this.role!=='guest'||!commandTypes.includes(type))return
    // Movement can be throttled, but never skip the pose a tool was aimed from.
    if(type==='tool'||type==='throw'||type==='tag'){
      const i=this.replica.pending.at(-1)?.input
      if(i&&i.seq>this.lastSeq&&!this.sendInput(inputPacket(i,i.seq,i.actor)))return
    }
    const sent=send(this.partner,{t:'action',name:type,args,actor:this.app.sim.players[1].id,session:this.session})
    // Ordered transport guarantees that an acknowledgement for the next
    // input covers this command, including a rejected or canceled draw.
    if(sent&&(type==='swap'||type==='ammo'))this.replica.swapSeq=this.replica.seq+1
  }
  sendState(){
    const sim=this.app.sim,channel=this.partner
    if(!sim||!channel)return
    if(sim.status==='live'&&(channel.dataChannel?.bufferedAmount||0)>40000)return
    if(!send(channel,{...snapshot(sim,this.ack),session:this.session})&&(sim.operation||sim.battlefield)){
      // A data channel can start closing one tick before its close event.
      // Treat a rejected state like a lost link to preserve the host run.
      this.closed(channel)
      channel.close()
    }
  }
  receiveEvent(e,ack){
    const sim=this.app.sim
    if(!sim||!e||typeof e.type!=='string')return
    if(e.type==='battle'){
      const cue=battleEvent(sim,e)
      if(cue&&sim.events.length<128)sim.events.push(cue)
      return
    }
    const {bound,sight}=sim.world
    if(!['shot','impact','pass','damage','reload','swap','msg','order','arrive','alarm','rescue','revive','ping','tool','blast','armed','cookoff','canister'].includes(e.type))return
    if(e.type==='canister'&&!eventPoint(e,bound))return
    if(e.type==='cookoff'&&!eventPoint(e,bound+8))return
    if(e.type==='rescue'&&!sim.prisoner)return
    if(e.id!=null&&(!Number.isSafeInteger(e.id)||!sim.units[e.id]))return
    if(e.type==='impact'||e.type==='blast'){
      if(!eventNormal(e.normal)||e.sourceMobile!==undefined&&!eventMobile(sim.world,e.sourceMobile))return
    }else if(e.sourceMobile!==undefined)return
    if(e.type==='tool'||e.type==='blast'){
      const owner=sim.units[e.id]
      if(!owner||owner.side>=2)return
      const tool=e.type==='blast'&&e.thrown===true&&e.kind==='grenade'?'grenade':KITS[owner.kit].tool
      const vehicle=e.type==='blast'&&typeof e.kind==='string'&&Object.hasOwn(VEHICLES,e.kind)
      if(vehicle?!TOOLS[tool].vehicleDamage:e.kind!==tool)return
      if(e.type==='blast'&&(tool!=='mine'&&!launchesShell(tool)||!eventPoint(e,bound)))return
    }
    if(e.type==='msg'&&(typeof e.text!=='string'||e.text.length>240))return
    if(e.type==='order'&&e.cmd!=='sync'&&!oneOf(e.cmd,actions,null))return
    if(e.type==='pass'&&(e.side!==1||e.id!==sim.players[1]?.id||!eventPoint(e,bound+3)||
      e.weight!==undefined&&![0,.5,1].includes(e.weight)))return
    if(e.type==='armed'&&(KITS[sim.units[e.id]?.kit]?.tool!=='mine'||!eventPoint(e,bound)))return
    if(e.type==='impact'&&(!sim.units[e.id]||e.tracer!=null&&![0,1,2].includes(e.tracer)||e.material!=null&&typeof e.material!=='string'||
      !eventPoint(e.start,bound)||!eventPoint(e.end,bound+sight)))return
    if(e.type==='shot'){
      if(!sim.units[e.id]||e.start!=null&&!eventPoint(e.start,bound)||e.yaw!=null&&!Number.isFinite(e.yaw))return
      const predicted=this.replica.predictedShots
      if(e.id===sim.players[1].id){
        this.replica.confirmedShots++
        if(Number.isSafeInteger(ack)&&predicted[0]<=ack){
          predicted.shift()
          return
        }
      }
    }
    if(sim.events.length<128)sim.events.push(e)
  }
  flushEvents(){
    if(!this.connected||!this.streaming||this.role!=='host')return
    // Cues are expendable under backpressure. State updates remain authoritative.
    let budget=24
    // A command can arrive between fixed ticks. Also flush just before the HUD
    // consumes events, marking each one once across catch-up and render frames.
    for(const event of this.app.sim.events){
      if(event.sent)continue
      if(event.type==='battle'){
        if(budget&&(this.partner.dataChannel?.bufferedAmount||0)<32000){
          const cue=battleEvent(this.app.sim,event)
          if(cue){send(this.partner,{t:'event',session:this.session,ack:this.ack,event:cue});budget--}
        }
      }else if(event.side!==0||['ping','rescue','tool','blast'].includes(event.type))send(this.partner,{t:'event',session:this.session,ack:this.ack,event})
      event.sent=true
    }
  }
  step(dt,input){
    if(!this.connected||!this.streaming||this.app.waiting||!this.partner?.open)return
    const sim=this.app.sim
    if(sim.status!=='live')return
    if(this.role==='guest'){
      const i=this.replica.predict(input,dt)
      // The host may be ready before a delayed snapshot shows it. Keep every
      // trigger press and predicted shot even when throttling movement.
      const press=input.fire&&!this.triggerHeld
      this.triggerHeld=input.fire
      const shot=this.replica.predictedShots.at(-1)===i[0]
      if(press||shot||this.lastSeq<this.replica.swapSeq||(this.partner.dataChannel?.bufferedAmount||0)<32000)this.sendInput(i)
      return
    }
    // Use at most one remote input per fixed step. Bound jitter backlogs and
    // release a stale fire/movement key rather than walking on after a drop.
    const bravo=this.remoteLeader()
    const gun=weaponFor(bravo),steps=shotSteps(gun,this.remoteShot),burst=bravo.burst
    trimInputs(this.queue,this.relay?10:3,this.remoteShot,gun)
    const cool=bravo.cool,alive=bravo.hp>0,next=this.queue[0],shot=this.remoteShot
    // A legal second tap can arrive just behind the first when intermediate
    // movement was dropped. Wait out the host cooldown without accelerating
    // the weapon or turning a tap made during cooldown into a delayed shot.
    // Only the same shot's lockout counts. A later tool can set a fresh one.
    const early=next?.fire&&shot&&next.seq-shot.seq<steps
    const defer=next?.fire&&shot&&!early&&(burst||cool>dt+1e-8&&Math.abs(sim.time+cool-shot.until)<1e-8)
    if(next&&!defer){
      this.remoteInput=this.queue.shift()
      this.ack=this.remoteInput.seq;this.inactive=0
    }else this.inactive+=dt
    const last=this.remoteInput
    if(last){
      if(defer||this.inactive>.19)sim.inputs[1]={...neutral(),yaw:last.yaw,pitch:last.pitch,crouch:last.crouch,prone:last.prone}
      else if(early&&(!gun.automatic||cool<=dt+1e-8)||this.inactive>0&&last.fire)sim.inputs[1]={...last,fire:false}
      else sim.inputs[1]=last
      // Semi-auto packets already represent a single edge. A throttled
      // movement channel may have omitted the release between legal taps.
      if(sim.inputs[1].fire&&['semi','burst'].includes(weaponFor(bravo).mode))bravo.trigger=false
    }
    sim.inputs[0]=input
    sim.step(dt)
    if(!alive||!bravo.hp)this.remoteShot=null
    else if(last&&bravo.cool>cool){
      // Carry the original trigger sequence across automatic follow-up
      // shots, updating the host deadline through the final recovery.
      const until=sim.time+bravo.cool
      if(burst&&shot){shot.until=until;shot.burst=bravo.burst}
      else if(sim.inputs[1].fire)this.remoteShot={seq:last.seq,until,interval:bravo.cool,drawn:bravo.drawn,burst:bravo.burst}
    }
    if(last?.after&&last.actor===sim.players[1].id){
      for(const p of last.after)applyCommand(sim,1,p.name,p.args)
      last.after=null
    }
    this.flushEvents()
    if(++this.ticks%2===0||sim.status!=='live')this.sendState()
  }


  async copy(text,label){
    try{
      await navigator.clipboard.writeText(text)
      notice(label+' copied')
    }catch{
      const tmp=document.createElement('textarea')
      tmp.value=text;tmp.setAttribute('readonly','');tmp.style.cssText='position:fixed;left:-3000px;top:0'
      document.body.append(tmp);tmp.select()
      let ok=false
      try{ok=document.execCommand('copy')}catch{}
      tmp.remove()
      if(ok)notice(label+' copied')
      else{
        const visible=$('#net-out')||$('#net-code')
        if(visible){
          if(visible.select)visible.select()
          else{
            const range=document.createRange();range.selectNodeContents(visible)
            const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)
          }
        }
        notice('Copy the selected '+(visible?.id==='net-code'?'lobby code':'connection text')+' with Ctrl+C.')
      }
    }
  }
  action(id,button){
    const app=this.app
    const slots=[...document.querySelectorAll('.net-slot')]
    const code=cleanCode(slots.length?slots.map(s=>s.value).join(''):$('#net-join-code')?.value)
    if(this.stage==='entry'){
      app.settings.callsign=callSign($('#net-name')?.value,'')
      app.persist()
    }
    switch(id){
      case 'net-range':
        this.back()
        app.action('range-coop')
        break
      case 'net-host':this.open(true);break
      case 'net-relay':this.open(true,'',false,true);break
      case 'net-manual':{
        const block=$('#net-manual-options')
        block.hidden=!block.hidden
        button.setAttribute('aria-expanded',String(!block.hidden))
        if(!block.hidden)block.scrollIntoView({block:'nearest'})
        break
      }
      case 'net-dial':
        this.requestedCode=code;this.dial=!this.dial;this.render()
        $('#net-join-code, .net-slot')?.focus()
        break
      case 'net-join':
        if(!code){
          notice('Enter the eight-character code from your host.')
          const missing=slots.find(s=>!s.value)||$('#net-join-code')
          missing?.focus()
          return
        }
        this.open(false,code);break
      case 'net-direct-host':this.open(true,'',true);break
      case 'net-direct-join':this.open(false,'',true);break
      case 'net-reinvite':this.reinvite();break
      case 'net-exchange':this.acceptExchange($('#net-in')?.value||'');break
      case 'net-copy-exchange':this.copy(this.invite,this.role==='host'?'Offer':'Reply');break
      case 'net-copy':this.copy(formatCode(this.code),'Lobby code');break
      case 'net-link':{
        const url=new URL(location.href)
        url.hash='join='+formatCode(this.code)
        this.copy(url.href,'Invitation link')
        break
      }
      case 'net-accept':this.accept();break
      case 'net-setup':
        if(this.stage==='lobby'&&!this.suspended){this.editing=true;this.render();this.publishSlot()}
        break
      case 'net-deny':this.reject();break
      case 'net-ready':this.setReady();break
      case 'net-launch':this.start();break
      case 'net-cancel':this.back();break
      case 'net-dismiss':if(this.partner){const c=this.partner;this.closed(c);c.close()}break
      case 'net-reconnect':
        if(this.peer?.disconnected&&!this.peer.destroyed){
          try{this.peer.reconnect()}catch{notice('Close the lobby and create a fresh code.')}
        }else notice('Close the lobby and create a fresh code.')
        break
    }
  }
  entryView(){
    const invite=!!this.requestedCode
    const draft=this.app.studio&&this.app.playtest&&this.app.editor.map
    const dial=this.dial?`<div class="net-slots">${Array.from({length:8},(_,i)=>`<select class="net-slot" aria-label="Code character ${i+1}">
      <option value="">–</option>${[...ALPHABET].map(c=>`<option ${c===this.requestedCode[i]?'selected':''}>${c}</option>`).join('')}
    </select>`).join('')}</div><span class="net-pad-help">← → Change character &nbsp; ↑ ↓ Move to next slot</span>`:''
    return `<section class="net-entry enters">
      <div class="net-intro">
        <div class="stack">
          <div class="eyebrow row">${ico('lock',18)} Invite only &nbsp; / &nbsp; Two players</div>
          <h2 class="hero">Private lobby</h2>
          <p>Each commander leads two soldiers. Plan your approach together and cover each other on the way out.</p>
        </div>
        <label class="field net-name">Callsign <span>Optional</span>
          <input id="net-name" type="text" maxlength="16" value="${esc(callSign(this.app.settings.callsign,''))}" placeholder="Use squad name" autocomplete="off" spellcheck="false">
        </label>
      </div>
      ${draft?`<div class="eyebrow row">${ico('editor',18)} ${esc(draft.name)} · Studio playtest</div>`:btn('Sierra Seca · 4-player range','net-range','target','slim')}
      ${this.lastError?`<div role="alert" class="net-alert row">${ico('alert',21)}<span>${esc(this.lastError)}</span></div>`:''}
      <div class="net-options">
        <section class="pane net-option">
          <div class="row sea">${ico('radio',22)}<span class="cap">Alpha &nbsp; / &nbsp; Host</span></div>
          <h2>Start a mission</h2>
          <p>${draft?'Host this draft. Both players need the squad operations update.':'Pick a mission, share its private code and approve one partner.'}</p>
          <div class="net-push"></div>
          ${hasRelay()?btn('Host via site relay','net-relay','radio','wide slim'):''}
          ${btn('Create lobby','net-host','plus','wide big '+(invite?'':'primary'))}
        </section>
        <section class="pane net-option">
          <div class="row sky">${ico('group',22)}<span class="cap">Bravo &nbsp; / &nbsp; Guest</span></div>
          <h2>Join a partner</h2>
          <div class="field net-push">
            <div class="row between"><span>Lobby code</span>
              <button class="net-mode" data-do="net-dial">${ico(this.dial?'key':'pad',18)} ${this.dial?'Type code':'Use controller'}</button>
            </div>
            ${dial||`<input type="text" id="net-join-code" aria-label="Lobby code" data-enter="net-join" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${formatCode(this.requestedCode)}">`}
          </div>
          ${btn('Request to join','net-join','lock','wide big '+(invite?'primary':''))}
        </section>
      </div>
      <div class="net-fine">
        <p class="muted">${hasRelay()?'Direct play is faster and may share your network address. If blocked, host via site relay. It temporarily stores game updates and callsigns. Guests join by code either way.':'Only share your code with someone you trust. PeerJS pairs the browsers. WebRTC may share your network address with the other player.'}</p>
        <div class="net-manual">
          <button data-do="net-manual" aria-expanded="${!!this.lastError}" aria-controls="net-manual-options">Manual connection</button>
          <div id="net-manual-options" ${this.lastError?'':'hidden'}><div class="row wrap">${btn('Make offer','net-direct-host','radio','slim')+btn('Use offer','net-direct-join','group','slim')}</div></div>
        </div>
      </div>
    </section>`
  }
  waitingView(){
    const waiting=this.stage==='requested'
    const text=waiting?'Waiting for host':this.stage==='joining'?'Contacting partner':'Opening connection'
    return `<section class="net-wait enters">
      <div class="row eyebrow">${ico('radio')} ${this.role==='host'?'Alpha':'Bravo'} &nbsp; / &nbsp; ${this.direct?'Manual connection':formatCode(this.code)}</div>
      <h2 class="hero">${text}</h2>
      ${waiting?`<p>Tell your host to match this number before accepting your request.</p>
        <div class="net-check"><span class="mono">Your check number</span><b>${this.ticket}</b></div>`:
        '<p>Keep both windows open while the browsers connect.</p>'}
      <div>${btn('Cancel','net-cancel','close')}</div>
    </section>`
  }
  exchangeView(){
    const host=this.role==='host',out=!!this.invite
    return `<section class="net-exchange pane stack">
      <div class="row eyebrow">${ico('lock',19)} Manual connection</div>
      <h2>${host?'Create an offer':out?'Send a reply':'Join with an offer'}</h2>
      <p>${host?'Send the offer to your partner, then paste their reply below. Keep this window open.':out?'Send this reply to the host and leave this screen open while you connect.':'Ask your partner to choose Make offer, then paste their offer here.'}</p>
      <p class="muted">Connection text includes network addresses. Only exchange it privately with a trusted partner.</p>
      ${host&&!out?'<p class="sea" role="status">Gathering connection details…</p>':''}
      ${out?`<label class="field">Your ${host?'offer':'reply'}<textarea id="net-out" rows="2" readonly spellcheck="false">${esc(this.invite)}</textarea></label>
        ${btn('Copy '+(host?'offer':'reply'),'net-copy-exchange','copy',host?'':'primary')}`:''}
      ${host&&out||!host&&!out?`<label class="field">Partner’s ${host?'reply':'offer'}
        <textarea id="net-in" rows="2" placeholder="Paste the complete connection text" spellcheck="false"></textarea></label>
        ${btn(host?'Connect':'Make reply','net-exchange','radio','primary')}`:''}
    </section>`
  }
  lobbyLineup(){
    const host=this.role==='host',full=!!this.partner&&this.approved,app=this.app
    // The equipment editor and Ready handshake keep personal choices.
    // Show the field issue in the lobby.
    const op=this.preview?.operation
    const lineup=op?{role:this.role,approved:this.approved,suspended:this.suspended,
      squads:this.squads.map((team,i)=>team&&issuedSquad(op,team,i))}:this
    const manual=host&&this.direct&&this.suspended&&!full&&!this.pending
    const names=host?[this.localName,this.opponent]:[this.opponent,this.localName]
    const roster=(side,sign,status)=>`<div class="net-roster">
        <div class="net-lead ${side?'sky':'sea'}">${side?'B':'A'}</div>
        <div class="grow"><span class="mono muted">${side?'Bravo':'Alpha'} &nbsp; / &nbsp; ${side?'Guest':'Host'}</span><b>${esc(sign)}${host===!side?'<small>YOU</small>':''}</b></div>
        <span class="mono ${status==='Ready'?'sea':'muted'}">${status}</span>
      </div>`
    const approval=host&&this.pending?`<div class="net-request stack" role="status">
      <div class="row between"><strong>${esc(this.opponent)} wants to join</strong><b>${this.ticket}</b></div>
      <p>Confirm this number with your partner.</p>
      <div class="row">${btn('Decline','net-deny','close','slim danger')+btn('Accept','net-accept','check','slim primary grow')}</div>
    </div>`:''
    const controls=manual?btn('Make new offer','net-reinvite','radio','primary big wide'):!full?'':host?btn(this.suspended?'Resume mission':'Deploy squads','net-launch','play','primary big wide',this.ready?'':'disabled')
      :btn(this.ready?'Cancel ready':'Ready up','net-ready',this.ready?'pause':'check',(this.ready?'':'primary ')+'big wide')
    return `<div class="net-ranks">
          ${roster(0,names[0],'Ready')}
          ${full?roster(1,names[1],this.ready?'Ready':'Preparing'):approval||`<p class="row net-open">${ico('group',22)} Waiting for a join request</p>`}
        </div>
        <p class="muted net-status" aria-live="polite">${host?
          full?this.ready?'Both squads are ready. Deploy when you are set.':'Your partner needs to ready up before deployment.':
          this.pending?'Only accept the person you invited.':manual?'Invite Bravo again, then approve their new check number.':'Share the code to invite a Bravo commander.':
          this.ready?'Ready. Your host can now deploy both squads.':'Review the map, then ready up to deploy.'}</p>
        <div class="net-kits">${app.setup.lobby(lineup)}</div>
        ${controls}`
  }
  lobbyView(){
    const host=this.role==='host',full=!!this.partner&&this.approved,app=this.app
    const invitation=host&&!this.direct&&!full&&!this.pending?`<div class="net-invite">
      <div><span class="mono">Private lobby code</span><strong id="net-code">${formatCode(this.code)}</strong></div>
      <div class="row wrap">${btn('Copy code','net-copy','copy','slim')}
      ${/^https?:$/.test(location.protocol)?btn('Copy link','net-link','radio','slim'):''}</div>
    </div>`:''
    const issue=this.signallerDown&&host&&!full?`<div class="net-alert row wrap">Lobby service interrupted. ${btn('Reconnect','net-reconnect','radio','slim')}</div>`:''
    const playtest=app.studio&&app.playtest
    const maps=playtest?`<option>${esc(this.map.name)}</option>`:app.library.map((m,i)=>`<option value="${i}" ${!this.depot&&i===app.choice?'selected':''}>${esc(m.name)}${i?'':' · Original'}</option>`).join('')+
      rosterOptions(app,!this.depot)+
      `<option value="siesta" ${!this.depot&&app.choice==='siesta'?'selected':''}>${siestaName} · Intel</option>`+
      `<option value="inferno" ${!this.depot&&app.choice==='inferno'?'selected':''}>Ash Crossing · Inferno</option>`+
      `<option value="kit" ${this.depot?'selected':''}>${depotName} · Kit practice</option>`
    const levels=Object.entries(LEVELS).map(([id,name])=>`<option value="${id}" ${this.level===id?'selected':''}>${name}</option>`).join('')
    const resolved=this.preview||this.map,{intel,operation:op}=resolved
    const preset=resolved.battlefield?.preset
    const zone=!op&&resolved.battlefield?.territory
    const intensity=app.choice==='inferno'&&!zone&&!this.depot&&preset?`<label class="field">Intensity<select id="net-intensity">${Object.keys(presets).map(id=>
      `<option value="${id}" ${id===preset?'selected':''}>${id[0].toUpperCase()+id.slice(1)}</option>`).join('')}</select></label>`:''
    const label=zone?'Territorial Supremacy':op?op.name:intel?'Intel':'Rescue'
    const time=this.night?'Night':'Day'
    const visibility=openingVisibility(resolved,this.fogOverride)
    const first=op?.stages[0].goals.find(g=>!g.optional&&!g.after)
    const reserves=zone&&fieldReserves(resolved)
    const stock=reserves?`<span class="net-op-hint">Opening reserves · Friendly ${reserves[0]} · Enemy ${reserves[1]}</span>`:''
    const tip=op?.story?operationBrief(resolved,true)+'<span class="net-op-hint">Field menu · Captain’s notebook. Either leader can search. Gather at extraction.</span>':zone?territoryBrief(zone)+stock:op?operationBrief(resolved,true)+'<span class="net-op-hint">'+objectiveHint(first,true)+'</span>':intel?
      `Copy all three cases with a teammate (${key('E','A')}) or send both soldiers to a final Recon point at a case. Cover them, then ${this.map.collectIntel?'reach the green zone':'extract north'}.`:
      (this.map.teamRescue?'Bring a teammate to the scout. Press '+key('E','A')+' and stay close for 2 seconds.':'Free the prisoner with '+key('E','A')+'.')+' Escort them into the green zone.'
    const legend=zone?territoryLegend:op?operationLegend(resolved):`<div class="legend row wrap"><span class="orange">◇ ${intel?'Intel A–C':'Prisoner'}</span><span class="sea">◯ Extraction</span><span class="sea">▲ Alpha</span><span class="sky">▲ Bravo</span></div>`
    return `<div class="brief-layout net-lobby${this.selection?' net-operations':''}">
      <section class="brief-panel">
        <div class="row between"><div class="eyebrow row">${ico('lock',18)} ${this.relay?'Site relay':'Private lobby'}</div><span class="mono">${full?'2 / 2 · Locked':'1 / 2 · Invite only'}</span></div>
        <h2 class="hero${this.map.name.length>12?' net-long-title':''}">${esc(this.map.name)}</h2>
        ${this.suspended?`<p class="orange">The mission is paused. Both squads keep their field kits.${op?' Resume restores the current stage.':''}</p>`:''}
        ${invitation+issue}
        ${host&&!this.suspended?`<div class="formRow mission-options">
          <label class="field grow">Mission<select id="net-map" ${playtest?'disabled':''}>${maps}</select></label>
          <label class="field">Difficulty<select id="net-level">${levels}</select></label>
          ${op?`<div class="field net-op-time">Time<span>${time}</span></div>`:timeField(this.night,'net-time')}
          ${fogField(resolved,this.fogOverride,'net-fog')}
        </div>${intensity}${operationFields(this.map,this.selection,'net-op')}`:`
          ${op?`<div class="net-choice" aria-live="polite"><strong>${esc(label)}</strong><span class="mono">Seed ${this.selection.seed}</span></div>`:''}
          <div class="cap muted">${op?'Operation':label} &nbsp; / &nbsp; ${LEVELS[this.level]} &nbsp; / &nbsp; ${time}${preset?' &nbsp; / &nbsp; '+esc(preset):''} &nbsp; / &nbsp; Fog ${visibility?visibility+' m':'off'}</div>`}
        <div class="net-lineup">${this.lobbyLineup()}</div>
        ${host&&full?btn('Remove guest','net-dismiss','close','slim danger net-remove'):''}
      </section>
      <section class="brief-map">
        <div class="chart-wrap"><canvas id="net-chart" aria-label="Map of the selected mission"></canvas></div>
        ${legend}
        ${op&&!op.story?`<div class="net-first mono">${this.suspended?'Initial orders':'Stage 1'} · ${esc(op.stages[0].name)}</div>`:''}
        <p class="muted net-tip">${tip}</p>
      </section>
    </div>`
  }
  // Keep the chart, map selectors, and other focused controls alive when
  // only a squad or Ready status changes on the partner's screen.
  refreshLobby(){
    if(this.app.screen!=='online'||typeof document==='undefined')return
    const panel=$('.net-lineup')
    if(this.editing||!panel){this.render();return}
    const focus=document.activeElement
    const action=panel.contains(focus)&&focus.dataset.do
    panel.innerHTML=this.lobbyLineup()
    this.app.setup.highlight(this)
    if(action){
      const buttons=[...panel.querySelectorAll('button:not(:disabled)')]
      const next=buttons.find(b=>b.dataset.do===action)||buttons.find(b=>b.dataset.do==='net-setup')
      if(focus.classList.contains('nav'))next?.classList.add('nav')
      next?.focus({preventScroll:true})
    }
  }
  render(){
    if(this.app.screen!=='online'||typeof document==='undefined')return
    const app=this.app,screen=$('#screen')
    app.operation?.(this.stage==='lobby'&&this.map instanceof Scenario&&this.map.intel)
    if(this.stage==='lobby'&&this.editing){app.setup.show(this);return}
    const html=this.stage==='entry'?this.entryView():this.stage==='lobby'?this.lobbyView():this.stage==='exchange'?this.exchangeView():this.waitingView()
    const focus=document.activeElement?.id||'',action=document.activeElement?.dataset.do
    screen.innerHTML=head('Online co-op','Two commanders')+html
    const join=$('#net-join-code')
    if(join){
      join.oninput=()=>{
        const code=cleanCode(join.value)
        if(code)join.value=formatCode(code)
        else join.value=join.value.toUpperCase().slice(0,96)
      }
      if(this.requestedCode&&!app.pad)join.focus({preventScroll:true})
    }
    const map=$('#net-map'),level=$('#net-level')
    if(map)bindOperationFields(this.map,this.selection,'net-op',next=>this.setOperation(next))
    if(map&&!map.disabled)map.onchange=()=>{
      const previous=this.map,choice=app.choice,depot=this.depot
      this.depot=map.value==='kit'
      if(this.depot)this.map=depotMap(app.original)
      else{app.choice=missionChoice(map.value);this.map=selectedMap(app)}
      try{this.selectTime()}
      catch(e){
        this.map=previous;app.choice=choice;this.depot=depot
        notice('Cannot host this mission. '+e.message,6500);this.render();return
      }
      this.fogOverride=null
      this.offerMap();this.render()
    }
    $('#net-fog')?.addEventListener('change',e=>this.setFog(e.target.value==='map'?null:+e.target.value))
    $('#net-intensity')?.addEventListener('change',e=>this.setIntensity(e.target.value))
    $('#net-time')?.addEventListener('change',e=>{
      this.night=e.target.value==='night'
      if(!this.selection)app.night=this.night
      this.offerMap();this.render()
    })
    if(level)level.onchange=()=>{
      this.level=oneOf(level.value,LEVELS,'regular')
      if(!this.selection){app.settings.difficulty=this.level;app.persist()}
      this.offerMap();this.render()
    }
    if($('#net-chart')){
      new Chart($('#net-chart'),this.preview||this.map).draw()
      app.setup.highlight(this)
    }
    if(['net-map','net-level','net-time','net-fog','net-intensity','net-op-index','net-op-seed'].includes(focus))document.getElementById(focus)?.focus({preventScroll:true})
    else if(app.pad){
      const active=action&&[...screen.querySelectorAll('button:not(:disabled)')].find(b=>b.dataset.do===action)
      const next=active||$('[data-do="net-deny"],#screen .primary:not(:disabled),[data-do="net-copy"],[data-do="net-ready"]')||$('[data-do="net-setup"]')
      next?.focus({preventScroll:true})
    }
  }
}
