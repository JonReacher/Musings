// The hosted game can use short-lived HTTPS mailboxes when a direct WebRTC
// connection isn't possible. Sequence and cumulative acknowledgment fields
// keep map pieces, approvals and orders in order across retries.
export const hasRelay=()=>typeof document!=='undefined'&&!!document.querySelector('meta[name="ridgeline-relay"]')
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
const errors={
  full:'This lobby already has two players or a request in progress.',
  missing:'Lobby closed or expired. Check the code and try a new room.',
  taken:'That code was just taken. Create a new lobby to get another one.',
  offline:'The site relay is unavailable. Try another lobby or use a direct connection.'
}
class Link{
  constructor(room,tag){
    this.room=room;this.tag=tag;this.open=true;this.relay=true
    this.handlers={};this.queue=[];this.received=0;this.sent=0
    this.dataChannel={bufferedAmount:0}
  }
  on(key,fn){this.handlers[key]=fn}
  send(message){
    if(!this.open||typeof message!=='string'||message.length>15900)return
    // A newer map supersedes all outstanding chunks of the previous choice.
    // Keep every input, command and event, even when swapping snapshots.
    const state=message.startsWith('{"t":"state",')
    if(state||message.startsWith('{"t":"manifest",')){
      this.queue=this.queue.filter(([_,msg])=>{
        const replace=state?msg.startsWith('{"t":"state",'):
          msg.startsWith('{"t":"manifest",')||msg.startsWith('{"t":"chunk",')
        if(!replace)return true
        this.dataChannel.bufferedAmount-=msg.length
        return false
      })
    }
    this.queue.push([++this.sent,message])
    this.dataChannel.bufferedAmount+=message.length
    // The host queues the entire map before the first poll. For negotiated
    // squad operations, 60 × 5,500 characters can double when JSON-escaped.
    // Reserve space for packet headers only while map chunks are outstanding.
    const limit=300000,buffered=this.dataChannel.bufferedAmount
    const mapTransfer=buffered>limit&&this.room.host&&this.squadOps&&
      this.queue.some(([,msg])=>msg.startsWith('{"t":"chunk",'))
    if(this.queue.length>400||buffered>(mapTransfer?700000:limit)){this.close();return}
    if(!this.room.playing())this.room.schedule(20)
  }
  envelope(){
    let size=0
    const list=[]
    for(const m of this.queue){
      if((size+=m[1].length+48)>48000)break
      list.push(m)
    }
    // The body contains a JSON string containing serialized packets. Account
    // for the escaping overhead of editor maps as well as UTF-8 names.
    let box=JSON.stringify({ack:this.received,list})
    while(list.length>1&&box.length>32000&&
      (box.length>90000||new TextEncoder().encode(JSON.stringify(box)).length>104000)){
      list.pop()
      box=JSON.stringify({ack:this.received,list})
    }
    return box
  }
  accept(raw){
    if(!raw||!this.open)return
    let packet
    try{packet=JSON.parse(raw)}catch{return}
    const {ack,list}=packet||{}
    if(!Number.isSafeInteger(ack)||ack>this.sent||ack<0||!Array.isArray(list)||list.length>400)return
    while(this.queue.length&&this.queue[0][0]<=ack)this.dataChannel.bufferedAmount-=this.queue.shift()[1].length
    for(const m of list){
      if(!this.open)break
      if(!Array.isArray(m)||typeof m[1]!=='string'||m[1].length>15900||!Number.isSafeInteger(m[0])||m[0]<=this.received)continue
      this.received=m[0]
      this.handlers.data?.(m[1])
    }
  }
  close(notify=true){
    if(!this.open)return
    this.open=false
    if(notify&&!this.room.stopped)this.room.release(this.tag)
    if(this.room.link===this)this.room.link=null
    this.handlers.close?.()
  }
}
export class Relay{
  // A browser's fetch must run on Window, not as a method of this Relay.
  constructor(net,host,code,transport=globalThis.fetch.bind(globalThis)){
    this.net=net;this.host=host;this.code=code;this.transport=transport
    this.key=token();this.timer=null;this.link=null;this.stopped=false;this.failures=0
  }
  playing(){return this.net.streaming&&this.net.connected}
  async request(op,tag=null,box='',closing=false){
    const control=new AbortController()
    const timer=setTimeout(()=>control.abort(),7500)
    try{
      const reply=await this.transport('/relay',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({op,code:this.code,key:this.key,tag,box}),
        cache:'no-store',credentials:'same-origin',signal:control.signal,keepalive:closing
      })
      if(!reply.ok)throw Error('offline')
      return await reply.json()
    }finally{clearTimeout(timer)}
  }
  async start(){
    try{
      const op=this.host?'create':'join'
      let result
      // The first response can be lost after the database has assigned a seat.
      // Repeating the operation with the same private token is idempotent.
      try{result=await this.request(op)}
      catch(error){
        if(this.stopped)throw error
        result=await this.request(op)
      }
      if(this.stopped){
        if(this.host||result.tag)this.request(this.host?'end':'leave',result.tag,'',true).catch(()=>{})
        return
      }
      if(result.error){this.fail(result.error);return}
      if(this.host){
        if(!result.active)throw Error('offline')
        this.net.stage='lobby'
        this.net.render()
      }else{
        if(!result.tag)throw Error('offline')
        this.net.bind(this.link=new Link(this,result.tag))
      }
      this.schedule(20)
    }catch{if(!this.stopped)this.fail('offline')}
  }
  fail(reason){this.net.fail(errors[reason]||errors.offline)}
  schedule(ms){
    if(this.stopped||this.inFlight)return
    clearTimeout(this.timer)
    this.timer=setTimeout(()=>this.poll(),ms)
  }
  async poll(){
    if(this.stopped||this.inFlight)return
    const start=performance.now(),link=this.link
    this.inFlight=true
    try{
      const result=await this.request(this.host?'host':'guest',link?.tag,link?.envelope())
      if(this.stopped||link!==this.link)return
      if(result.error){this.fail(result.error);return}
      this.failures=0
      if(this.host&&result.tag!==link?.tag){
        link?.close(false)
        if(result.tag&&this.dropping===result.tag){
          // A prior clear may not have reached the worker. Repeating it with
          // the old tag cannot evict the next guest.
          this.release(result.tag)
          return
        }
        this.dropping=null
        if(result.tag&&!this.stopped)this.net.bind(this.link=new Link(this,result.tag))
      }
      if(this.link?.tag===result.tag)this.link?.accept(result.box)
    }catch{
      if(!this.stopped&&++this.failures>4)this.fail('offline')
    }finally{
      this.inFlight=false
      const interval=this.failures?600:this.playing()?70:this.dropping?450:!this.link?950:this.link.queue.length?120:370
      this.schedule(Math.max(10,interval-(performance.now()-start)))
    }
  }
  release(tag){
    if(this.host)this.dropping=tag
    else{this.stopped=true;clearTimeout(this.timer)}
    this.request(this.host?'clear':'leave',tag,'',true).catch(()=>{})
  }
  destroy(){
    if(this.stopped)return
    this.stopped=true;clearTimeout(this.timer)
    if(this.host||this.link)this.request(this.host?'end':'leave',this.link?.tag,'',true).catch(()=>{})
    this.link?.close(false)
  }
}
