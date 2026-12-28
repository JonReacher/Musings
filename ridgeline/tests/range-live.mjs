// Optional. Install the same @roamhq/wrtc as tests/network-live.mjs.
// PeerJS runs unmodified with an in-memory signaling service. The ordered
// data channels are native WebRTC with only local ICE candidates.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {setTimeout as wait} from 'node:timers/promises'
import {RangeRoom,benchProfile} from '../src/range-room.js'
import {ARMORY} from '../src/arsenal.js'
import {windFor} from '../src/scope.js'

const require=createRequire(new URL('./network-runtime/package.json',import.meta.url))
const rtc=require('@roamhq/wrtc')
globalThis.window=globalThis
globalThis.location={protocol:'https:',hostname:'range.test'}
globalThis.RTCPeerConnection=class extends rtc.RTCPeerConnection{
  constructor(options){super({...options,iceServers:[]})}
}
globalThis.RTCIceCandidate=rtc.RTCIceCandidate
globalThis.RTCSessionDescription=rtc.RTCSessionDescription
Object.assign(rtc.RTCIceCandidate.prototype,{foundation:null,relayProtocol:null})
Object.defineProperty(globalThis,'navigator',{value:{
  userAgent:'Mozilla/5.0 Chrome/141.0.0.0 Safari/537.36',webkitGetUserMedia(){},mediaDevices:{getUserMedia(){}}
}})
const sockets=new Map()
globalThis.WebSocket=class{
  constructor(url){
    this.id=new URL(url).searchParams.get('id')
    sockets.set(this.id,this)
    setImmediate(()=>{
      this.readyState=1;this.onopen?.()
      this.onmessage?.({data:JSON.stringify({type:'OPEN'})})
    })
  }
  send(raw){
    const m=JSON.parse(raw),target=sockets.get(m.dst)
    if(target)setImmediate(()=>target.onmessage?.({data:JSON.stringify({...m,src:this.id})}))
  }
  close(){sockets.delete(this.id);this.readyState=3}
}
const events=Array.from({length:5},()=>[])
const rooms=events.map(arr=>new RangeRoom(()=>{},e=>arr.push(e)))
async function until(predicate){
  for(let i=0;i<400&&!predicate();i++)await wait(25)
  assert(predicate(),rooms.map(r=>r.status).join(' / '))
}
try{
  const host=rooms[0]
  for(const [i,r] of rooms.entries()){
    await r.open(benchProfile('Operator '+i,ARMORY.m107,1,true),windFor(7,2),i?host.code:null)
    await until(()=>r.ready||!r.active)
    if(i<4)assert.equal(r.seat,i)
    else assert.match(r.status,/occupied/)
  }
  await until(()=>host.links.size===3)
  for(const c of host.links.keys())assert.equal(c.dataChannel.readyState,'open')
  for(const r of rooms.slice(0,4)){
    r.local({t:'shot',face:1})
    r.local({t:'hit',face:1,x:.17,y:.02})
  }
  await until(()=>events.slice(0,4).every(list=>list.filter(e=>e.t==='hit').length===3))
  host.wind=windFor(19,5);host.publish()
  await until(()=>rooms.slice(1,4).every(r=>r.wind.mph===19))
  rooms[2].close()
  await until(()=>host.members[2]===null)
  console.log('Four shooters and three native WebRTC channels exchanged shots, impacts, scores and weather. Fifth shooter refused and departing bench released.')
}finally{
  rooms.forEach(r=>r.close())
  await wait(250)
}
