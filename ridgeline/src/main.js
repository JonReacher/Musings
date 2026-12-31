import {Campaign} from './campaign.js'
import {CuePlayer} from './cue-player.js'
import {presentBattle,syncOutage} from './inferno/presentation.js'
import {roster,selectedMap} from './roster.js'
import {setSuppression,strengthName} from './suppression.js'
import {windFor} from './scope.js'
import {infernoMap} from './inferno/map.js'
import {showFront} from './inferno/strip.js'
import {siestaMap} from './siesta.js'
import {Editor} from './editor.js'
import {editableMap} from './editor-state.js'
import {deploymentNight} from './environment.js'
import {nextSeed} from './operation-picker.js'
import {retryStage} from './checkpoint.js'
import {Online} from './network.js'
import {MapUI} from './mapui.js'
import {Radial,WheelEditor} from './wheel.js'
import {BindingEditor} from './binding-menu.js'
import {cleanBindings} from './bindings.js'
import {cleanHudParts,validHudMode,hudLevels} from './hud-settings.js'
import {HUD} from './hud.js'
import {$,$$,read,write,ico,btn,head,logo,esc,toast} from './ui.js'
import {defaultMap,checkMission,deploymentWorld,clone} from './world.js'
import {Mission,neutral,groups,leaders,lookPoint} from './sim.js'
import {View,PRESETS} from './view.js'
import {assetQuality,ASSET_QUALITY} from './asset-quality.js'
import {Controls} from './controls.js'
import {loadTuning} from './bodycam-tuning.js'
import {bindFullscreen} from './fullscreen.js'
import {applyCommand} from './commands.js'
import {laptopGraphics,defaults,home,settings,bindPreferences,briefing,drawBrief,pause,debrief,notebookPage} from './menu.js'
import {targeted,validLayout} from './orders.js'
import {Sound} from './sound.js'
import {WeaponFeedback} from './weapon-feedback.js'
import {preload} from './landscape.js'
import {prepareOutfit} from './infantry.js'
import {Benchmark} from './benchmark.js'
import {Diagnostics} from './diagnostics.js'
import {graphicsRecovery} from './recovery.js'
import {practiceMap,depotMap,desertRange} from './practice.js'
import {DEFAULT_SQUAD,validSquad} from './kits.js'
import {SquadSetup} from './setup.js'

class GhostCommander {
  constructor(){
    const saved=read('options',{})
    this.settings={...defaults,...saved}
    this.bodycamDemo=document.documentElement.hasAttribute('data-bodycam')
    this.settings.bodycam=saved.bodycam!==false
    // Import any sliders the player adjusted in the earlier private preview.
    this.settings.cameraMovement=loadTuning(saved.cameraMovement??(this.bodycamDemo?read('bodycam.tuning.v1',{}):{}))
    for(const [key,max] of [['aimExpo',100],['aimDeadzone',8]]){
      const value=this.settings[key]
      this.settings[key]=Number.isFinite(value)?Math.max(0,Math.min(max,value)):0
    }
    for(const key of ['shake','combatEffects']){
      const value=this.settings[key]
      this.settings[key]=Number.isFinite(value)?Math.max(0,Math.min(1,value)):defaults[key]
    }
    this.settings.assetQuality=assetQuality(this.settings.assetQuality)
    this.settings.bindings=cleanBindings(this.settings.bindings,true)
    this.settings.hudMode=validHudMode(this.settings.hudMode)
    this.settings.hudParts=cleanHudParts(this.settings.hudParts)
    for(const k of ['humanSuppression','aiSuppression'])this.settings[k]=strengthName(this.settings[k])
    if(!Object.hasOwn(PRESETS,this.settings.quality))this.settings.quality=defaults.quality
    // Trial links leave saved display preferences alone, even if the
    // player changes unrelated options during a test.
    const params=new URLSearchParams(location.search),profile=params.get('profile')
    this.night=params.get('time')==='night'
    this.graphicsTrial=profile==='enhanced'||profile==='high'
    if(this.graphicsTrial||profile==='native'||profile==='laptop'){
      const trial=profile==='laptop'?laptopGraphics:this.graphicsTrial?
        {quality:profile,adaptive:false,backend:'gpu',fps:true}:
        {quality:'native',adaptive:false,backend:'auto',fps:true}
      this.beforeTrial=Object.fromEntries(Object.keys(trial).map(k=>[k,this.settings[k]]))
      Object.assign(this.settings,trial)
    }
    // The standalone village can inherit a locked 1080p software profile.
    // Start it adaptively without overwriting the player's saved settings.
    if(document.documentElement.hasAttribute('data-village')&&!profile){
      this.setVillageMode(read('villageMode','smooth'))
    }
    const assets=params.get('assets')
    if(Object.hasOwn(ASSET_QUALITY,assets)){
      this.beforeTrial??={}
      this.beforeTrial.assetQuality=this.settings.assetQuality
      this.settings.assetQuality=assets
    }
    if(this.bodycamDemo){
      this.beforeTrial??={}
      this.beforeTrial.hudMode=this.settings.hudMode
      this.settings.hudMode='simple'
    }
    this.layout=validLayout(read('wheel',null))
    const squad=read('squad',null)
    this.squad=validSquad(squad)?squad:DEFAULT_SQUAD.slice()
    this.setup=new SquadSetup(this)
    this.roster=roster(__CAMPAIGNS__)
    this.original=defaultMap();this.choice=0;this.group=0;this.side=0
    this.selected=0;this.pad=false;this.playtest=false;this.history=[]
    this.sound=new Sound(this);this.input=new Controls(this)
    this.bindingEditor=new BindingEditor(this)
    this.weapons=new WeaponFeedback(this)
    this.hud=new HUD(this,$('#hud'))
    this.last=performance.now();this.acc=0
    this.reloadMaps()
    this.radial=new Radial(this);this.wheelEditor=new WheelEditor(this);this.mapUI=new MapUI(this)
    $('#screen').addEventListener('click',e=>{
      const b=e.target.closest('[data-do]');if(!b||b.disabled)return
      if(this.screen!=='intro'){
        this.sound.start()
        if(b.dataset.do!=='campaign'&&b.dataset.do!=='gc-replay')this.sound.tick(true)
      }
      this.action(b.dataset.do,b)
    })
    $('#screen').addEventListener('pointermove',e=>{
      if(this.screen!=='menu')return
      const b=e.target.closest('.menu-option');if(!b||b.classList.contains('active'))return
      if(e.pointerType==='mouse'){
        this.selected=$$('.menu-option').indexOf(b)
        $$('.menu-option').forEach(o=>o.classList.toggle('active',o===b))
        this.sound.tick()
      }
    })
    // Shift and other modifiers can arrive before the browser grants
    // user activation. Keep listening for the first eligible gesture.
    const startAudio=e=>{
      if(navigator.userActivation?.hasBeenActive===false)return
      // After a gamepad launch the first pointer-down may be on Play.
      // Let that button resume the context on click. Resuming here would
      // turn the very same press into a Pause before the click arrives.
      if(e.type==='pointerdown'&&e.target.closest?.('[data-do=gc-play]'))return
      this.sound.start()
      window.removeEventListener('keydown',startAudio)
      window.removeEventListener('pointerdown',startAudio)
    }
    window.addEventListener('pointerdown',startAudio)
    window.addEventListener('keydown',startAudio)
    document.addEventListener('visibilitychange',()=>{
      this.last=performance.now()
      if(document.hidden)this.sound.narration?.pause()
    })
    window.addEventListener('pagehide',()=>{
      this.sound.narration?.pause()
      this.input.stopRumble();this.weapons.reset();this.net?.destroy()
    })
    this.bench=new Benchmark(this)
    this.gpu=new Diagnostics(this)
    this.studio=document.documentElement.hasAttribute('data-studio')
    if(__GAZPRIMOV__&&!this.studio&&!this.bodycamDemo)this.campaign=new Campaign(this,__CAMPAIGN_IDS__)
    this.fullscreen=bindFullscreen(this)
    this.show(this.studio?'editor':'menu')
    this.bench.menuReady()
    preload(null,this.settings.assetQuality)
    prepareOutfit(this.settings)
    if(/^#join=/i.test(location.hash))this.visit('online')
    else if(params.has('diagnostics'))this.gpu.open()
    else if(this.graphicsTrial&&params.has('compare'))this.bench.camera('valley')
    else if((params.get('mission')??document.documentElement.dataset.mission)==='siesta'&&!params.has('practice')){
      this.choice='siesta';this.visit('brief')
    }
    else if(params.get('mission')==='inferno'&&!this.studio&&!params.has('practice')){
      const preset=params.get('intensity')
      if(['restrained','frontline','inferno'].includes(preset))this.intensity=preset
      this.choice='inferno';this.visit('brief')
    }
    else if(__CAMPAIGN_IDS__.includes(params.get('mission'))&&!params.has('practice')){
      this.choice='roster'+__CAMPAIGN_IDS__.indexOf(params.get('mission'));this.visit('brief')
    }
    else if(params.has('practice')){
      this.practice=params.get('practice')==='range'?desertRange:params.get('practice')==='kit'?depotMap(this.original):practiceMap(this.original)
      this.visit('brief')
    }
    else if(this.night&&!this.studio)this.visit('brief')
    if(this.screen==='menu'&&graphicsRecovery.reason&&this.settings.backend!=='cpu')
      toast('Software protection active. Open Settings to allow WebGL again.',6500)
    requestAnimationFrame(t=>this.loop(t))
  }
  get inferno(){return this.crossing??=infernoMap()}
  get siesta(){return this.village??=siestaMap()}
  get map(){
    return this.sim?.map||this.playtest&&this.editor?.map||this.practice||
      selectedMap(this)||this.original
  }
  setVillageMode(mode){
    const {backend,quality,adaptive}=read('options',{})??{}
    this.villageMode=mode==='saved'||mode==='low'?mode:'smooth'
    const saved={backend:backend??defaults.backend,quality:quality??defaults.quality,adaptive:adaptive??defaults.adaptive}
    this.beforeTrial??={}
    if(this.villageMode==='saved'){
      Object.assign(this.settings,saved)
      for(const k of Object.keys(saved))delete this.beforeTrial[k]
    }else{
      Object.assign(this.beforeTrial,saved)
      Object.assign(this.settings,{backend:'auto',quality:this.villageMode==='low'?'low':'native',adaptive:true})
    }
  }
  persist(changed){
    if(this.villageMode&&['quality','backend','adaptive','resetSettings'].includes(changed)){
      // Explicit display edits in the pause menu opt out of the preset.
      this.villageMode='saved'
      write('villageMode','saved')
      if(this.beforeTrial)for(const key of ['quality','backend','adaptive'])delete this.beforeTrial[key]
    }
    if(this.beforeTrial&&changed)delete this.beforeTrial[changed]
    if(changed==='bindings')this.input.backHint()
    if(this.sim&&!this.side){
      this.sim.wind=windFor(this.settings.windSpeed,+this.settings.windDirection)
      setSuppression(this.sim,this.settings.humanSuppression,this.settings.aiSuppression)
    }
    // Studio and Commander may be open side by side. A quality change
    // must preserve the other tab's controls, and vice versa. Keep the
    // current scene and any temporary comparison local to this tab.
    const stored=read('options',{})
    let next={...this.settings,...this.beforeTrial}
    if(changed==='assetQuality')next={...next,...stored,assetQuality:next.assetQuality}
    else if(changed!=='resetSettings'&&Object.hasOwn(stored,'assetQuality'))next.assetQuality=assetQuality(stored.assetQuality)
    write('options',next);this.sound.set()
  }
  reloadMaps(){
    this.library=[this.original]
    const list=read('maps',[])
    if(Array.isArray(list))for(const obj of list){
      try{
        checkMission(obj)
        this.library.push(editableMap(obj))
      }catch{}
    }
    if(this.choice>=this.library.length)this.choice=0
  }
  operation(intel){
    $('#app').dataset.operation=intel?'siesta':''
    $('#app').dataset.assets=this.settings.assetQuality
    this.sound.scene(this.sim,intel)
  }
  show(screen){
    if(this.screen==='intro'||this.screen==='campaign')this.campaign.close()
    if(this.bindingEditor.active)this.bindingEditor.close()
    if(screen!=='game'){
      this.sound.pressure(0)
      if(this.view?.canvas)this.view.canvas.style.filter=''
    }
    if(screen!=='game'&&screen!=='map')this.sound.resetRadio()
    // Let the final report die away naturally under the after-action screen.
    if(screen!=='game'&&screen!=='map'&&screen!=='debrief')this.weapons.reset()
    this.screen=screen;$('#app').dataset.screen=screen
    const map=this.sim?.map??(screen==='brief'?this.map:null)
    this.operation(map?.range||map?.intel&&!map.collectIntel)
    const layer=$('#screen');layer.innerHTML='';layer.scrollTop=0
    if(this.radial.active)this.radial.close()
    if(screen!=='game'){this.input.unlock();this.tapFire=false}
    switch(screen){
      case 'menu':this.view?.clear();this.history=[];this.playtest=false;this.practice=null;this.side=0;layer.innerHTML=home(this);break
      case 'intro':this.campaign.intro();break
      case 'campaign':this.campaign.map();break
      case 'brief':
        // Switching maps picks up the author's default. Returning from
        // Controls or Squad setup keeps the player's explicit choice.
        if(this.map!==this.deploymentMap){this.selection=this.map.deployment;this.operationLevel=null}
        this.briefMap=this.map.version===5?deploymentWorld(this.map,this.selection).map:this.map
        this.night=this.briefMap.operation?this.briefMap.environment.time==='night':deploymentNight(this.map,this.deploymentMap,this.night)
        this.deploymentMap=this.map
        layer.innerHTML=briefing(this);drawBrief(this);preload(this.briefMap,this.settings.assetQuality);break
      case 'setup':this.setup.show();break
      case 'settings':case 'controls':case 'hud':case 'bindings':layer.innerHTML=settings(this,screen);bindPreferences(this);break
      case 'diagnostics':this.gpu.show();break
      case 'layout':this.wheelEditor.show();break
      case 'online':(this.net??=new Online(this)).show();break
      case 'editor':(this.editor??=new Editor(this)).show();break
      case 'map':this.mapUI.show();break
      case 'notebook':
        this.entryCount=this.sim.notebook.length
        layer.innerHTML=notebookPage(this)
        break
      case 'pause':layer.innerHTML=pause(this);break
      case 'debrief':layer.innerHTML=debrief(this);break
      case 'game':
        this.input.keys.clear()
        this.view?.feedback.reset()
        // Map and online menus can keep simulating without advancing the
        // view clock. Preserve marks but never replay a backlog of flashes.
        if(this.hiddenCombat){
          this.view.effects.reset()
          this.view.inferno.lights.reset()
          this.view.kick=0
          this.hiddenCombat=false
        }
        this.view?.budget.resetClock();this.bench.resetInterval();this.input.lock()
        break
    }
    if(screen!=='game')this.input.backHint()
  }
  visit(screen){if(screen!==this.screen)this.history.push(this.screen);this.show(screen)}
  action(id,b){
    if(id.startsWith('gc-'))return this.campaign?.action(id,b)
    if(id.startsWith('gpu-'))return this.gpu.action(id)
    if(id.startsWith('bench-'))return this.bench.action(id)
    if(id.startsWith('ed-'))return this.editor.action(id,b)
    if(id.startsWith('map-'))return this.mapUI.action(id,b)
    if(id.startsWith('net-'))return this.net.action(id,b)
    if(id.startsWith('wh-'))return this.wheelEditor.action(id,b)
    if(id.startsWith('sq-'))return this.setup.action(id,b)
    switch(id){
      case 'campaign':if(this.campaign)this.visit('intro');break
      case 'bodycam-start':
        if(this.bodycamDemo){
          this.playtest=false
          this.practice=null
          this.choice='roster'+__CAMPAIGN_IDS__.indexOf('cinder-lane')
          this.start(this.map)
        }
        break
      case 'toggle-bodycam':
        if(!this.bodycamDemo||this.sim?.coop)break
        this.settings.bodycam=!this.settings.bodycam
        this.persist('bodycam')
        this.input.releaseShoulder()
        if(this.screen==='pause')this.resume()
        toast(this.settings.bodycam?'Bodycam handling':'Classic handling',1400)
        break
      case 'editor':case 'online':case 'layout':case 'setup':this.visit(id);break
      case 'range-coop':this.playtest=false;this.practice=desertRange;this.rangeParty=true;this.visit('brief');break
      case 'solo':this.playtest=false;this.rangeParty=false;this.visit('brief');break
      case 'deploy':{
        if(!this.map.range){
          const plan=this.briefMap?.operation
          const source=this.map.battlefield&&this.map===this.inferno&&this.intensity?infernoMap(this.intensity):this.map
          this.start(source,0,false,plan?this.operationLevel??plan.level:this.settings.difficulty,[this.squad],this.night,this.selection)
          break
        }
        this.rangeSlot=+$('#range-slot').value
        this.visit('setup')
        this.setup.select(this.rangeSlot)
        this.setup.action('sq-armory')
        this.setup.armory.testFire()
        if(this.rangeParty)this.setup.armory.range.lobby.toggle(true)
        break
      }
      case 'notebook':
        if(this.sim?.notebook){
          if(this.entryCount!==this.sim.notebook.length)this.entryIndex=this.sim.notebook.length-1
          this.visit('notebook')
        }
        break
      case 'note-prev':case 'note-next':{
        const i=this.entryIndex+(id==='note-prev'?-1:1)
        if(this.screen==='notebook'&&this.sim.notebook[i]){
          this.entryIndex=i
          this.show('notebook')
          const next=$('[data-do="'+id+'"]:enabled')??$('.field-book button:enabled')
          next.classList.add('nav')
          next.focus({preventScroll:true})
        }
        break
      }
      case 'camera-movement':$('#camera-movement').showModal();break
      case 'resume':this.resume();break
      case 'back':this.back();break
      case 'leave':this.leave();break
      case 'restart':this.restart();break
      case 'op-new':this.restart(true);break
      case 'op-retry':
        if(retryStage(this.sim)){
          this.bench.deployStart()
          this.view.load(this.sim,0,this.settings)
          this.enterGame(this.sim,0)
        }
        break
      case 'op-brief':
        if(this.run&&!this.sim?.coop){
          this.sim=null;this.bench.play=null;this.run=null;this.cuePlayer=null
          if(this.view)this.view.sim=null
          this.history=[this.playtest?'editor':this.campaign?.mission?'campaign':'menu']
          this.show('brief')
        }
        break
      case 'settings':case 'controls':case 'hud':case 'bindings':
        if(['settings','controls','hud','bindings'].includes(this.screen))this.show(id)
        else this.visit(id)
        break
      case 'mute':this.settings.mute=!this.settings.mute;this.persist();this.show('menu');break
      case 'full':this.fullscreen();break
      case 'resetSettings':this.beforeTrial=null;Object.assign(this.settings,defaults);this.persist('resetSettings');this.show('settings');break
    }
  }
  back(){
    const tuning=$('#camera-movement[open]')
    if(tuning)return tuning.close()
    if(this.bindingEditor.active)return this.bindingEditor.close()
    if(this.gpu.active){this.gpu.active.stop();return}
    if(this.bench.active){this.bench.stop();return}
    if(this.radial?.active){this.radial.back();return}
    if(this.screen==='game'&&this.input.zoom){this.input.optics(false);return}
    if(this.screen==='game'&&this.input.tool){this.input.setTool(false);return}
    if(this.setup.active&&this.setup.armory.active)return this.setup.armory.back()
    if(this.screen==='intro'){this.campaign.film.finish();return}
    if(this.screen==='online'){this.net.back();return}
    if(this.screen==='editor'){this.editor.back();return}
    if(this.screen==='game'){this.pause();return}
    if(this.screen==='pause'){this.resume();return}
    if(this.screen==='map'){this.toggleMap();return}
    if(this.screen==='debrief'){this.leave();return}
    if(this.screen==='menu')return
    this.show(this.history.pop()||'menu')
  }
  setGroup(n){
    this.group=(n+3)%3;this.sound.tick()
    if(this.radial?.active)this.radial.paint()
    if(this.screen==='map')this.mapUI.update()
  }
  groupBy(d){this.setGroup(this.group+d)}
  target(){
    if(this.screen==='map')return this.mapUI.cursor
    const {yaw,pitch}=this.input.sight()
    return lookPoint(this.sim,this.sim.players[this.side],yaw,pitch)
  }
  hold(){
    this.command('toggleHold',this.group)
  }
  order(cmd,p=null,queue=false,standby=false){
    if(!this.sim||this.waiting)return
    // One ordered network action. A disconnected or older host must never
    // receive a live order when the player only asked to put it on standby.
    const point=p??(targeted.includes(cmd)?this.target():null)
    this.command(standby?'standby':'order',this.group,cmd,point,queue)
  }
  command(type,...args){
    if(!this.sim||this.sim.status!=='live'||this.waiting)return
    if(this.side===1){this.net?.command(type,args);return}
    applyCommand(this.sim,0,type,args)
  }
  feedback(text){
    if(this.screen==='map')this.mapUI.feedback(text)
    else this.hud.event({type:'msg',text,side:this.side})
  }
  shotTap(){
    if(this.input.tool)this.input.useTool()
    else if(this.input.zoom)this.command('tag',this.input.yaw,this.input.pitch)
    else{
      // One dry click on a fresh pull, never once per frame while held.
      this.weapons.dry(this.sim.players[this.side])
      this.tapFire=true
    }
  }
  checkControl(){
    const p=this.sim.players[this.side]
    if(this.input.actor===p.id&&this.input.transport===p.transport)return false
    this.radial.close();this.tapFire=false
    this.weapons.reset()
    this.input.heading(p)
    this.view.feedback.reset()
    this.view.kick=0;this.view.walk=0;this.view.aim=0;this.view.crouch=p.crouch?1:0
    this.hud.hit=0
    return true
  }
  disposeView(){
    if(!this.view)return
    this.view.dispose()
    this.reportedRenderer=null
    const previous=$('#world')
    previous.replaceWith(previous.cloneNode(false))
    this.view=null
  }
  start(source,side=0,coop=false,difficulty,squads=[this.squad],night,selection=source.deployment){
    this.bench.deployStart()
    try{
      const world=deploymentWorld(source,selection,coop),map=world.map
      if(difficulty===undefined)difficulty=map.operation?.level??this.settings.difficulty
      if(night===undefined)night=map.operation?map.environment.time==='night':deploymentNight(source,this.deploymentMap,this.night)
      const {backend,adaptive}=this.settings
      if(this.view&&(this.view.backend!==backend||this.view.forced!==(backend==='gpu'&&!adaptive))){
        this.disposeView()
      }
      const v=this.view??=new View($('#world'),backend,adaptive)
      const sim=new Mission(map,{world,coop,difficulty,squads,night,jeeps:!coop||!this.net||this.net.jeeps===true})
      if(!side)sim.wind=windFor(this.settings.windSpeed,+this.settings.windDirection)
      v.load(sim,side,this.settings)
      this.run=source.version===5?{source,selection:{...selection}}:null
      this.briefMap=null
      this.enterGame(sim,side)
    }catch(e){console.error(e);toast(e.message.includes('WebGL')?'WebGL 2 is unavailable. Enable hardware acceleration and reopen the game.':e.message,7500)}
  }
  enterGame(sim,side){
    this.sound.nextNote=sim.time>0?sim.notebook?.length??0:0
    this.entryCount=0
    this.cuePlayer=sim.map.studioEffects?.cues.length?new CuePlayer(sim):null
    if(!side)setSuppression(sim,this.settings.humanSuppression,this.settings.aiSuppression)
    this.side=side;this.sim=sim;this.tapFire=false;this.acc=0;this.group=0
    this.sound.resetRadio()
    this.weapons.reset()
    this.hud.reset();this.input.heading(sim.players[side])
    this.history=[];this.show('game');this.last=performance.now()
  }
  restart(roll=false){
    if(this.net?.connected){this.net.restart();return}
    if(this.side!==0)return
    // Re-resolve from the full map. The playable copy contains only the
    // chosen vehicles, positions and mission, and cannot roll a new seed.
    if(this.run&&roll&&this.sim.operation){
      const {source,selection}=this.run
      this.selection={index:selection.index,seed:nextSeed(selection.seed)}
      this.start(source,0,false,this.sim.difficulty,[this.squad],undefined,this.selection)
    }else this.start(this.run?.source??this.sim.map,0,false,this.sim.difficulty,[this.squad],this.sim.night,this.run?.selection)
  }
  pause(){
    if(!this.sim||!['game','map'].includes(this.screen))return
    this.radial?.close();this.input.reset();this.show('pause')
  }
  resume(){
    if(this.sim?.status==='live'){this.history=[];this.show('game')}
  }
  toggleMap(){
    if(!this.sim)return
    if(this.screen==='map')this.resume()
    else if(this.screen==='game')this.show('map')
  }
  leave(){
    this.radial?.close()
    this.net?.destroy();this.net=null
    this.cuePlayer=null
    this.sim=null;this.history=[];this.bench.play=null;this.run=null
    // Keep one reusable scene only for the round trip back to the editor.
    // Returning to the menu or starting a different map disposes it.
    if(this.view)this.view.sim=null
    this.input.unlock()
    this.show(this.playtest?'editor':this.campaign?.mission?'campaign':'menu')
  }
  update(dt,elapsed){
    const sim=this.sim
    if(!sim)return
    this.checkControl()
    if(this.radial.active)this.radial.frame(dt)
    const active=['game','map'].includes(this.screen)
    if(this.screen==='notebook'&&sim.status!=='live'&&this.history.at(-1)==='debrief')return
    if(!active&&(!this.net?.connected||this.screen==='debrief'))return
    let i=this.input.sample(dt)
    this.acc+=this.radial.slow?dt*.25:dt
    const h=1/30
    sim.inputs[this.side]=i
    let sustainedFire=i.fire
    if(this.acc>=h&&this.tapFire){
      if(this.screen==='game'&&!this.radial.active&&!this.waiting&&!i.zoom)i.fire=true
      this.tapFire=false
    }
    while(this.acc>=h){
      if(this.acc<2*h)this.view.remember()
      if(this.net?.connected)this.net.step(h,i)
      else sim.step(h)
      if(this.checkControl()){
        i=sim.inputs[this.side]=this.input.sample(0)
        sustainedFire=false
      }
      i.fire=sustainedFire
      this.acc-=h
    }
    this.net?.flushEvents?.()
    const events=sim.events.splice(0)
    if(this.screen==='game'&&!this.waiting&&!document.hidden)this.cuePlayer?.frame(this,events)
    if(sim.battlefield?.outage)syncOutage(this.view)
    if(this.screen!=='game')this.hiddenCombat=true
    for(const e of events){
      if(e.type==='battle')presentBattle(this.view,active&&!this.waiting?this.weapons:null,e)
      this.view.event(e)
      if(active&&!this.waiting)this.weapons.event(e)
      if(this.pad&&(e.side===this.side||e.side===-1)&&(e.type==='order'||e.type==='ping'))this.input.rumble(true)
      this.hud.event(e)
      if(this.screen==='map'&&e.type==='msg'&&(e.side===-1||e.side===this.side))this.mapUI.feedback(e.text)
    }
    if(active&&!this.waiting){
      this.sound.updateRadio(events)
      this.weapons.frame(sim.players[this.side],this.radial.slow?dt*.25:dt)
    }else this.sound.resetRadio()
    if(this.screen==='map')this.mapUI.frame(dt)
    let job
    if(this.screen==='game'){
      job=this.view.render(elapsed,i,this.input.mouseX,this.input.mouseY,this.acc/h,true)
      const renderer=this.view.renderer
      if(renderer?.fallbackReason&&renderer!==this.reportedRenderer){
        this.reportedRenderer=renderer
        toast(renderer.fallbackReason+'. Using Software.',5500)
      }
      this.sound.frame(sim.players[this.side],dt)
      const finish=()=>{
        if(this.sim!==sim||this.screen!=='game')return
        this.hud.draw(dt)
        showFront(sim,$('#battle-line'),hudLevels(this.settings,this.input.reveal).front)
        this.bench.rendered()
      }
      if(job)job=job.then(finish)
      else finish()
    }else this.hud.advance(dt) // Old map receipts should not reappear in the field.
    if(this.screen==='notebook'&&this.entryCount!==sim.notebook.length)this.show('notebook')
    if(sim.status!=='live'&&this.screen!=='debrief'){
      this.radial?.close()
      this.campaign?.settle(sim)
      this.show('debrief')
    }
    return job
  }
  loop(t){
    // Count the full display interval in the performance HUD. The simulation
    // and controls already apply their own time limits below.
    const dt=Math.max(.001,(t-this.last)/1000)
    this.last=t
    this.input.poll(Math.min(.15,dt))
    if(this.screen==='intro')this.campaign.film.frame()
    const job=this.bench.frame(t)||(this.sim&&this.update(Math.min(.25,dt),dt))
    // Request the next tick immediately, but advance the camera only when
    // the previous job has released the scene. During parallel rendering
    // use actual loop entry time on both moving and cached frames. The
    // animation timestamp can be long out of date by the time a job ends.
    if(job?.then){
      const done=job.catch(e=>console.error(e))
      requestAnimationFrame(()=>done.then(()=>this.loop(performance.now())))
    }else requestAnimationFrame(v=>this.loop(this.view?.renderer.background?.ready?performance.now():v))
  }
}
const game=new GhostCommander()
if(__QA__)globalThis.testGame=game
