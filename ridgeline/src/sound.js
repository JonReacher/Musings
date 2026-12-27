import forest from '../assets/forest.mp3'
import rifle from '../assets/rifle.mp3'
import crack from '../assets/crack.mp3'
import reload from '../assets/reload.mp3'
import foot from '../assets/foot.mp3'
import radio from '../assets/radio.mp3'
import {dist,bearing,diff,clamp} from './world.js'
import {weaponFor} from './kits.js'
const pitch={carbine:1,lmg:.86,sniper:.71,pdw:1.21}
const radioLines={move:0,moveRoute:0,slip:0,push:0,hold:1,follow:2,arrive:3,free:4,silent:5,return:6,sync:7,watch:8,suppress:9,flankL:10,flankR:11,sneak:12,stage:13,go:14,cover:16,help:17,focus:18,rescue:19,alarm:20,revive:21}
const offsets=[.02,.23,.19,.13,.12,.19,.16,.21,.14,.51,.34,.36,.07,.18,.18,.6,.46,.19,.31,.41,.66,.42]
export class Sound {
  constructor(app){this.app=app;this.buffers={};this.walk=0;this.voicing=0}
  start(){
    if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return}
    if(!window.AudioContext)return
    const ctx=this.ctx=new AudioContext()
    this.master=ctx.createGain();this.master.connect(ctx.destination)
    this.set()
    for(const [name,url] of Object.entries({forest,rifle,crack,reload,foot,radio})){
      const raw=atob(url.split(',')[1]),data=new Uint8Array(raw.length)
      for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i)
      ctx.decodeAudioData(data.buffer).then(buffer=>{
        this.buffers[name]=buffer
        if(name==='forest')this.loop=this.play(name,.39,1,0,0,null,true)
      }).catch(()=>{})
    }
  }
  set(){
    const s=this.app.settings
    if(this.ctx)this.master.gain.setTargetAtTime(s.mute||document.hidden?0:s.volume/100,this.ctx.currentTime,.03)
  }
  play(name,gain,rate=1,pan=0,offset=0,duration=null,loop=false){
    const ctx=this.ctx,buf=this.buffers[name]
    if(!buf||!ctx)return
    const source=ctx.createBufferSource(),fader=ctx.createGain()
    fader.gain.value=gain;source.buffer=buf;source.playbackRate.value=rate;source.loop=loop
    source.connect(fader)
    if(pan&&ctx.createStereoPanner){
      const mixer=ctx.createStereoPanner();mixer.pan.value=clamp(pan,-1,1);fader.connect(mixer);mixer.connect(this.master)
    }else fader.connect(this.master)
    if(duration)source.start(0,offset,duration)
    else source.start(0,offset)
    return source
  }
  tick(big=false){
    if(!this.ctx||this.ctx.state!=='running'||this.app.settings.mute)return
    const now=this.ctx.currentTime,osc=this.ctx.createOscillator(),g=this.ctx.createGain()
    osc.type='sine';osc.frequency.setValueAtTime(big?720:1350,now);osc.frequency.exponentialRampToValueAtTime(big?350:810,now+.033)
    g.gain.setValueAtTime(.025,now);g.gain.exponentialRampToValueAtTime(.0001,now+(big?.125:.047))
    osc.connect(g);g.connect(this.master);osc.start(now);osc.stop(now+.14)
  }
  voice(id){
    if(!this.ctx||!this.app.settings.voice)return
    const n=radioLines[id]??15,now=this.ctx.currentTime
    if(now<this.voicing&&(id==='arrive'||id==='revive'||n===15))return
    if(this.speaker){try{this.speaker.stop()}catch{}}
    this.speaker=this.play('radio',.76,1.09,0,n*2+offsets[n],1.63-offsets[n])
    this.voicing=now+1.34
  }
  event(e){
    const {sim,side}=this.app
    if(e.side!=null&&e.side!==-1&&e.side!==side&&e.type!=='ping'&&e.type!=='rescue')return
    if(e.type==='order'){this.tick(true);if(!e.silent&&!['route','recon','undoPoint','clearDraft','pauseRoute'].includes(e.cmd))this.voice(e.cmd);return}
    if(e.type==='ping')this.tick(true)
    if(['arrive','rescue','revive','alarm'].includes(e.type))this.voice(e.type)
    const u=sim.units[e.id],p=sim.players[side]
    if(e.type==='blast'){
      // Place the impact at the shell or mine, even after switching bodies.
      const pan=Math.sin(diff(bearing(p,e),p.yaw)),gain=.85/(1+dist(p,e)*.045)
      this.play('crack',gain,e.kind==='truck'||e.kind==='armor'?.45:.62,pan)
      this.play('foot',gain*.9,.4,pan,.06,.47)
    }else if(e.type==='tool'&&u){
      const pan=u===p?0:Math.sin(diff(bearing(p,u),p.yaw)),gain=.58/(1+dist(p,u)*.1)
      if(['rocket','heavyrocket','grenade'].includes(e.kind))this.play('rifle',gain,e.kind==='grenade'?.79:e.kind==='rocket'?.63:.51,pan)
      else if(e.kind==='scanner'){if(u===p)this.tick(true)}
      else this.play('reload',gain*.75,e.kind==='mine'?.83:1.17,pan,.13,.62)
    }else if(e.type==='shot'&&u){
      const pan=Math.sin(diff(bearing(p,u),p.yaw))
      const rate=pitch[weaponFor(u).id]*(.96+Math.random()*.11)
      this.play(u.side===2?'crack':'rifle',u===p?.62:.51/(1+dist(p,u)*.078),rate,u===p?0:pan)
    }else if(e.type==='reload'&&u===p)this.play('reload',.58,2.34/weaponFor(p).reload)
    else if(e.type==='damage'&&u===p)this.play('foot',.89,.52,0,.1,.34)
    else if(e.type==='damage'&&e.by===p.id)this.tick(false)
  }
  frame(p,dt){
    this.walk+=p.moving*dt
    if(this.walk>(p.sprinting?1.92:1.51)){
      this.walk=0
      this.play('foot',p.crouch?.16:p.sprinting?.4:.26,.9+Math.random()*.22,0,Math.random()>.5?.56:0,.506)
    }
  }
}
