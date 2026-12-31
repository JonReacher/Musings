// AudioBufferSourceNodes are one-shot. The only clock is the context that
// actually renders the samples, including after a suspend or a seek.
export class Narration {
  constructor(sound,url,onEnd){
    this.sound=sound
    this.url=url
    this.onEnd=onEnd
    this.offset=0
    this.paused=false
    this.volume=sound.app.settings.volume
    this.mute=sound.app.settings.mute
  }
  async load(){
    if(this.closed||this.loading)return
    this.loading=true
    this.failed=false
    const sound=this.sound
    sound.start()
    const ctx=sound.ctx
    try{
      if(!ctx)throw Error('Web Audio unavailable')
      sound.bus.gain.setTargetAtTime(0,ctx.currentTime,.025)
      sound.set()
      this.request=new AbortController()
      const res=await fetch(this.url,{signal:this.request.signal})
      if(!res.ok)throw Error('Briefing unavailable')
      const buffer=await ctx.decodeAudioData(await res.arrayBuffer())
      if(this.closed)return
      this.buffer=buffer
      if(!this.paused)this.play()
    }catch{
      if(!this.closed){this.failed=true;this.paused=true}
    }finally{this.loading=false}
  }
  get duration(){return this.buffer?.duration||0}
  get time(){
    return this.source?Math.min(this.duration,this.offset+this.sound.ctx.currentTime-this.started):this.offset
  }
  get blocked(){return !this.paused&&this.sound.ctx?.state!=='running'}
  play(){
    if(this.closed)return
    this.paused=false
    if(this.failed)return this.load()
    this.sound.resume()
    if(!this.buffer||this.source)return
    const ctx=this.sound.ctx,source=this.source=ctx.createBufferSource()
    source.buffer=this.buffer
    source.connect(this.sound.master)
    this.started=ctx.currentTime
    source.onended=()=>{
      if(this.source===source&&!this.closed)this.onEnd()
    }
    source.start(this.started,this.offset)
  }
  stop(){
    if(!this.source)return
    this.offset=this.time
    this.source.onended=null
    this.source.stop()
    this.source.disconnect()
    this.source=null
  }
  pause(){this.paused=true;this.stop()}
  seek(time){
    if(!this.buffer||this.closed)return
    this.stop()
    this.offset=Math.max(0,Math.min(this.duration-1/this.buffer.sampleRate,time))
    if(!this.paused)this.play()
  }
  close(){
    if(this.closed)return
    this.closed=true
    this.request?.abort()
    this.stop()
    this.buffer=null
    const {sound}=this
    sound.narration=null
    if(sound.ctx){
      sound.set()
      sound.bus.gain.setTargetAtTime(sound.mixLevel,sound.ctx.currentTime,.06)
    }
  }
}
