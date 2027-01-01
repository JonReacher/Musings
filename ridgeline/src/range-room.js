// One PeerJS host and up to three independent shooters. The host assigns
// seats, time of day, fog and wind. No mission squads, map edits or saves cross this
// channel. Each client runs its own bench physics and reports impacts.
import {callSign,cleanCode,inviteCode,letterCode,peerLib} from './network.js'
import {decodeBuild,encodeBuild} from './arsenal.js'
import {benches,paper,plate,yardLines} from './range-session.js'
import {windFor} from './scope.js'
import {isFogPreset} from './fog.js'

const prefix='ghost-sierra-1-'
const index=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
const target=i=>index(i,2*yardLines.length)
const tint=['#ffab49','#50d7fa','#91e572','#da93fb']
export const benchTint=i=>tint[i]
function member(m,seat){
  const gun=decodeBuild(m?.build)
  if(!gun||gun.role==='guard'||!target(m.face))return null
  return {name:callSign(m.name,'Shooter '+(seat+1)),build:m.build,face:m.face,
    mounted:!!m.mounted,shots:0,hits:0}
}
function validEvent(e){
  if(!e||!target(e.face))return false
  if(e.t==='post')return typeof e.mounted==='boolean'
  if(e.t==='shot'||e.t==='clear')return true
  return e.t==='hit'&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&
    (e.face%2?Math.hypot(e.x,e.y)<=plate:Math.max(Math.abs(e.x),Math.abs(e.y))<=paper)
}
function send(c,data){
  if(!c.open||c.dataChannel?.bufferedAmount>128000)return
  try{c.send(JSON.stringify(data))}catch{c.close()}
}

export class RangeRoom{
  constructor(onChange,onEvent,loadPeer=peerLib){
    this.loadPeer=loadPeer
    this.change=onChange
    this.event=onEvent
    this.generation=0
    this.links=new Map()
    this.members=Array(benches).fill(null)
    this.history=[]
    this.seat=0
    this.code=''
    this.status=''
  }
  get active(){return !!this.code}
  close(message=''){
    this.generation++
    clearTimeout(this.timer)
    const peer=this.peer
    this.peer=null
    this.code=''
    this.ready=this.host=false
    this.status=message
    this.members.fill(null)
    this.links.clear()
    this.history=[]
    peer?.destroy()
    this.change()
  }
  async open(profile,wind,code=null,night=false,fogOverride=null){
    if(this.active)return
    const host=this.host=code===null
    this.code=host?inviteCode():cleanCode(code)
    if(!this.code){this.status='Enter the eight characters of the range code.';this.change();return}
    const generation=++this.generation
    this.wind=wind
    this.night=night
    this.fogOverride=fogOverride
    this.profile=profile
    this.status=host?'Opening range…':'Requesting a bench…'
    this.change()
    this.timer=setTimeout(()=>this.close('No connection. Check the code and try again.'),20000)
    try{
      const {Peer,util}=await this.loadPeer()
      if(generation!==this.generation)return
      const peer=this.peer=new Peer(prefix+(host?this.code:'p-'+letterCode(16)),{
        secure:true,debug:0,token:letterCode(30),config:util.defaultConfig
      })
      peer.on('open',()=>{
        if(this.peer!==peer||this.ready)return
        if(host){
          clearTimeout(this.timer)
          this.ready=true
          this.members[this.seat]=member(profile,this.seat)
          this.publish()
        }else this.bind(peer.connect(prefix+this.code,{serialization:'raw',reliable:true}))
      })
      peer.on('connection',c=>{
        if(this.peer!==peer||!host||!this.ready||this.links.size>=6||c.serialization!=='raw')c.close()
        else this.bind(c)
      })
      peer.on('error',err=>{
        if(this.peer!==peer)return
        if(!this.ready)this.close(err.type==='peer-unavailable'?'No host found for that code.':'Unable to open a direct connection. Please retry.')
        else if(peer.disconnected){this.status='Signaling offline. Existing connections remain active.';this.change()}
      })
      peer.on('disconnected',()=>{
        if(this.peer!==peer||!this.ready)return
        this.status='Invite service offline. Connected benches can keep shooting.'
        this.change()
      })
    }catch{if(generation===this.generation)this.close('WebRTC is unavailable. Try a current browser.')}
  }
  bind(c){
    const host=this.host
    this.links.set(c,-1)
    const timeout=setTimeout(()=>{if(this.links.get(c)===-1)c.close()},15000)
    let windowStart=0,count=0
    c.on('open',()=>{if(!host)send(c,{t:'join',...this.profile})})
    c.on('data',raw=>{
      if(!this.links.has(c)||typeof raw!=='string'||raw.length>14000)return
      const now=performance.now()
      if(now-windowStart>1000){windowStart=now;count=0}
      if(++count>(host?100:400))return
      let msg
      try{msg=JSON.parse(raw)}catch{return}
      if(!msg||typeof msg!=='object')return
      if(host)this.accept(c,msg)
      else this.receive(c,msg)
    })
    const drop=()=>{
      clearTimeout(timeout)
      const seat=this.links.get(c)
      if(!this.links.delete(c))return
      if(!host){this.close('Host disconnected. You can continue solo.');return}
      if(seat<0)return
      this.members[seat]=null
      this.history=this.history.filter(e=>e.seat!==seat)
      this.publish()
    }
    c.on('close',drop);c.on('error',drop)
  }
  accept(c,msg){
    const seat=this.links.get(c)
    if(seat<0){
      if(msg.t!=='join')return
      const slot=this.members.indexOf(null)
      if(slot===-1){send(c,{t:'full'});setTimeout(()=>c.close(),350);return}
      const user=member(msg,slot)
      if(!user){c.close();return}
      this.members[slot]=user
      this.links.set(c,slot)
      this.publish()
      for(const e of this.history)send(c,{...e,replay:true})
    }else if(validEvent(msg)){
      this.apply({...msg,seat},false)
    }
  }
  publish(){
    this.status=''
    for(const [c,seat] of this.links)if(seat>=0)
      send(c,{t:'state',seat,members:this.members,night:this.night,fog:this.fogOverride??undefined,wind:[this.wind.mph,this.wind.heading]})
    this.change()
  }
  receive(c,msg){
    if(msg.t==='full'){this.close('All four benches are occupied.');return}
    if(msg.t==='state'){
      if(!index(msg.seat,benches)||!Array.isArray(msg.members)||msg.members.length!==benches)return
      if(msg.fog!==undefined&&!isFogPreset(msg.fog))return
      const members=msg.members.map((m,i)=>{
        const u=member(m,i)
        if(!u)return null
        u.shots=index(m.shots,1e8)?m.shots:0
        u.hits=index(m.hits,u.shots+1)?m.hits:0
        return u
      })
      if(!members[msg.seat])return
      // A weather or roster update can cross a local shot in transit.
      // Keep this bench's current score and selected target in that case.
      if(this.ready&&msg.seat===this.seat)members[this.seat]=this.members[this.seat]
      clearTimeout(this.timer)
      this.links.set(c,msg.seat)
      this.seat=msg.seat
      this.members=members
      this.night=msg.night===true
      this.fogOverride=msg.fog??null
      this.wind=windFor(msg.wind?.[0],msg.wind?.[1])
      this.status='';this.ready=true;this.change()
    }else if(this.ready&&msg.seat!==this.seat&&index(msg.seat,benches)&&validEvent(msg)){
      this.apply(msg,!!msg.replay)
    }
  }
  local(e){
    if(!this.ready)return
    e={...e,seat:this.seat}
    this.apply(e,false)
    if(!this.host)send(this.links.keys().next().value,e)
  }
  apply(e,replay){
    const u=this.members[e.seat]
    if(!u)return
    if(e.t==='shot')u.shots++
    if(e.t==='hit'&&!replay){
      if(u.hits>=u.shots)return
      u.hits++
      if(this.host){
        this.history.push({t:'hit',seat:e.seat,face:e.face,x:e.x,y:e.y})
        if(this.history.length>96)this.history.shift()
      }
    }
    if(e.t==='clear')this.history=this.history.filter(m=>m.seat!==e.seat||m.face!==e.face)
    if(e.t==='post'){u.face=e.face;u.mounted=e.mounted}
    if(e.seat!==this.seat)this.event(e,u,replay)
    if(this.host)for(const [c,seat] of this.links)if(seat>=0&&seat!==e.seat)
      send(c,{t:e.t,face:e.face,x:e.x,y:e.y,mounted:e.mounted,seat:e.seat})
    if(!replay)this.change()
  }
}
export const benchProfile=(name,gun,face,mounted)=>({name,build:encodeBuild(gun),face,mounted})
