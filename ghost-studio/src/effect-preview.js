import {Frustum,Matrix4,PerspectiveCamera,Scene} from 'three'
import {deploymentWorld,item} from '../../ridgeline/src/world.js'
import {Mission} from '../../ridgeline/src/sim.js'
import {environmentDefaults} from '../../ridgeline/src/environment.js'
import {theaterDefaults} from '../../ridgeline/src/theater.js'
import {windFor} from '../../ridgeline/src/scope.js'
import {environment} from '../../ridgeline/src/landscape.js'
import {cullEnvironment} from '../../ridgeline/src/visibility.js'
import {Software} from '../../ridgeline/src/software.js'
import {disposeTree} from '../../ridgeline/src/mesh.js'
import {FieldEffects} from '../../ridgeline/src/field-effects.js'
import {Inferno} from '../../ridgeline/src/inferno.js'
import {Sound} from '../../ridgeline/src/sound.js'
import {triggerEffect} from '../../ridgeline/src/studio-effects.js'

const width=512,height=288
// A small isolated world supplies real glass, powered fixtures, surfaces
// and a listener. There are no simulation ticks or player commands here.
function crossroads(){
  const world=deploymentWorld({
    name:'Crossroads',seed:11,version:4,
    environment:{...environmentDefaults,time:'night',exposure:118},
    theater:{...theaterDefaults,region:'europe',roads:'broken',fire:'off'},
    items:[
      item('alpha',0,2),item('bravo',2,4),item('prisoner',1,-27),item('extract',0,-35),item('guard',-5,-26),
      item('terrace',0,-10),item('shopHit',10,-10),item('terraceRuin',-10,-10),
      item('lampPost',4.2,-4.7),item('lampPost',-5.7,3.1,2),
      item('wreck',-5,0,1),item('rubble',-8.4,-3.1),item('sandbags',6,1),item('crate',7,-.3)
    ],
    roads:[[{x:0,z:33},{x:0,z:-2}],[{x:-30,z:-2},{x:30,z:-2}]]
  })
  world.prepareSurfaces()
  return new Mission(world.map,{world})
}

// Use the game's complete software foreground and lighting passes with
// empty actor slots. Hold only one static scenery cache while browsing.
class Stage {
  constructor(canvas,sim,settings){
    this.sim=sim
    this.side=0
    this.settings=settings
    this.scene=new Scene()
    this.camera=new PerspectiveCamera(44,width/height,.09,420)
    this.renderer=new Software(canvas)
    this.renderer.setSize(width,height)
    this.people=[]
    this.contacts={count:0}
    this.beacon={visible:false,children:[]}
    this.gun={visible:false}
    this.env=environment(this.scene,sim,settings.assetQuality)
    this.effects=new FieldEffects(this.env.mobile)
    this.inferno=new Inferno(this)
    this.scene.add(this.effects.solids,this.effects.cloud)
  }
  frame(record){
    const {camera,sim}=this
    const point=(x,z,h=0)=>({x,y:sim.world.meshGround(x,z)+h,z})
    let at=point(0,0,.02),range=10,lift=1.6,angle=.32
    switch(record.id){
      case 'environment.structure':at=point(0,-5.6,3.6);lift=1.5;range=13;break
      case 'environment.wreck':at=point(-3.55,0,1);lift=2;range=11;break
      case 'environment.power':at=point(4.2,-4.7,3.5);lift=0;range=11;break
      case 'environment.glass':at=point(0,-5.82,4.56);lift=-.3;range=4.4;break
      case 'environment.sparks':at=point(4.2,-4.7,3);lift=0;range=6;break
      case 'environment.flare':range=29*Math.max(.6,record.scale);lift=range*.29;angle=.04;break
      case 'combat.muzzle':at=point(0,0,1.2);range=6;lift=0;break
      case 'combat.round':at=point(0,2,1.2);range=Math.max(7,Math.min(record.distance,45));lift=0;break
    }
    camera.position.set(at.x+range*Math.sin(angle),Math.max(3,at.y+.14*range),at.z+range*Math.cos(angle))
    camera.lookAt(at.x,at.y+lift,at.z)
    camera.updateMatrixWorld()
    const frustum=new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    cullEnvironment(this.env,camera,frustum,28,height)
    // The tracer origin is the start of the segment. Frame its midpoint
    // on the crossroads so the impact and streak share the same shot.
    if(record.id==='combat.round'){
      const yaw=record.direction*Math.PI/180
      at.x-=Math.sin(yaw)*record.distance/2
      at.z+=Math.cos(yaw)*record.distance/2
    }
    return at
  }
  draw(){
    this.inferno.update()
    this.effects.update(this.sim,this.clock,this.camera,1,height)
    this.renderer.clear()
    this.renderer.renderScene(this)
  }
  reset(){
    this.clock=0
    this.effects.reset()
    this.inferno.reset()
  }
  dispose(){
    this.inferno.dispose()
    disposeTree(this.scene)
    this.env.shadows.dispose()
    this.env.night?.texture.dispose()
    this.env.fire?.dispose()
    this.env.detail.dispose()
    this.env.cover.grassTex.dispose()
    this.env.cover.scrubTex.dispose()
    this.env.gun.dispose()
    this.renderer.renderLists.dispose()
  }
}

// Every preview has its own output. Connect just the synthesized weapon
// channels, avoiding ambient loops, bank decodes and the game's listener.
function audition(sound,canvas){
  const {settings}=sound.app
  if(settings.mute||!settings.volume||!settings.weaponVolume)
    throw Error('Enable sound and raise Master and Weapon volume in Settings to listen.')
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)throw Error('Audio previews need a browser with Web Audio.')
  const ctx=sound.ctx=new Audio()
  const meter=ctx.createAnalyser()
  meter.fftSize=2048
  meter.connect(ctx.destination)
  sound.effects=ctx.createGain()
  sound.effects.gain.value=.25*settings.volume*settings.weaponVolume/10000
  sound.effects.connect(sound.battle.hearing.connect(ctx,meter))
  sound.ringing=ctx.createGain()
  sound.ringing.gain.value=sound.effects.gain.value
  sound.ringing.connect(meter)
  canvas.width=width;canvas.height=height
  const paint=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
  const samples=new Float32Array(meter.fftSize),levels=new Float32Array(112)
  return ()=>{
    meter.getFloatTimeDomainData(samples)
    levels.copyWithin(0,4)
    // Sample four parts of the actual waveform per frame. Retain the
    // attack of a short snap while the cursor scrolls across the screen.
    for(let band=0;band<4;band++){
      let peak=0
      for(let i=band*512;i<(band+1)*512;i++)peak=Math.max(peak,Math.abs(samples[i]))
      levels[levels.length-4+band]=Math.min(120,Math.sqrt(peak)*320)
    }
    paint.fillStyle='#0c191b';paint.fillRect(0,0,width,height)
    paint.fillStyle='#1a3134'
    for(let x=0;x<width;x+=32)paint.fillRect(x,0,1,height)
    for(let y=16;y<height;y+=32)paint.fillRect(0,y,width,1)
    for(let i=0;i<levels.length;i++){
      const h=1+levels[i]
      paint.fillStyle=h>1?'#8bead4':'#486b69'
      paint.fillRect(32+i*4,height/2-h,3,2*h)
    }
  }
}

export class EffectPreview {
  constructor(canvas,settings,onStop){
    this.canvas=canvas
    this.settings=settings
    this.onStop=onStop
    this.hide=()=>{if(document.hidden&&this.playing)this.finish()}
    document.addEventListener('visibilitychange',this.hide)
  }
  get playing(){return !!this.run}
  async play(record){
    this.stop()
    const run=this.run={},audio=record.id.startsWith('audio.')
    const {canvas,settings}=this
    try{
      const sim=this.sim??=crossroads()
      let waveform,at
      if(audio){
        if(record.id==='audio.concussion'&&settings.blastHearing===false)
          throw Error('Enable blast ringing in Sound settings to hear this preview.')
        run.sound=new Sound({settings,sim,side:0})
        waveform=audition(run.sound,canvas)
        await run.sound.ctx.resume()
        if(this.run!==run)return false
        at={x:.5,y:1.6,z:1}
      }else{
        sim.wind=windFor(settings.windSpeed,+settings.windDirection)
        run.view=this.stage??=new Stage(canvas,sim,{...settings,combatEffects:1})
        run.view.reset()
        at=run.view.frame(record)
      }
      const fire=()=>triggerEffect(run.view,run.sound,record,at)
      // Give the viewer a lit frame before the first trip. This also
      // allows very short cues to run after the initial terrain upload.
      if(!audio)run.view.draw()
      if(!fire())throw Error('This cue could not start with the current settings.')
      canvas.dataset.playing=record.id
      const short=record.id==='combat.muzzle'||record.id==='combat.round'
      const seconds=audio?(record.duration??(record.id==='audio.snap'?.85:3))+.3:Math.min(9,record.duration??3)
      let last,elapsed=0,next=.8
      const tick=now=>{
        if(this.run!==run)return
        if(!canvas.isConnected||document.hidden)return this.finish()
        try{
          const dt=(now-last)*.001
          if(dt>=.025){
            last=now
            elapsed+=audio?dt:Math.min(.08,dt)
            if(elapsed>=seconds)return this.finish()
            if(audio){
              run.sound.battle.frame(sim,sim.players[0],dt,0)
              waveform()
            }else{
              run.view.clock=elapsed
              if(short&&elapsed>=next){fire();next+=.8}
              run.view.draw()
            }
          }
          run.frame=requestAnimationFrame(tick)
        }catch(error){this.finish(error.message)}
      }
      if(audio)waveform()
      else if(record.id!=='environment.power')run.view.draw()
      last=performance.now()+(record.id==='environment.power'?350:0)
      run.frame=requestAnimationFrame(tick)
      return true
    }catch(error){
      if(this.run===run)this.finish(error.message)
      return false
    }
  }
  finish(message=''){
    this.stop()
    this.onStop?.(message)
  }
  stop(){
    if(!this.run)return
    const {frame,sound,view}=this.run
    this.run=null
    delete this.canvas.dataset.playing
    cancelAnimationFrame(frame)
    view?.reset()
    if(sound?.ctx){
      sound.stopWeapons()
      sound.ctx.close().catch(()=>{})
    }
  }
  dispose(){
    this.stop()
    document.removeEventListener('visibilitychange',this.hide)
    this.stage?.dispose()
    this.stage=this.sim=null
  }
}
