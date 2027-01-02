import {actions,byId,chord,contexts,modifiers,padCode,slots} from './bindings.js'

// A single aimed click still resolves after LT is released.
const moveContexts=contexts(byId.quick,0)

// Keep the meaning of a physical down event through its release. A key
// held across a menu, wheel or soldier change can never start a new action.
export class InputRouter{
  constructor(input){
    this.input=input
    this.down=new Map()
  }
  reset(){
    this.down.clear();this.firstTap=this.moveTap=null
  }
  rebuild(s){
    this.bindings=s.bindings
    this.index=new Map();this.prefixes=new Map()
    for(const action of actions)for(const device of [0,1]){
      for(const binding of slots(s,action.id,device)){
        if(!binding)continue
        const {code,trigger}=binding,parts=code.split('+'),key=parts.pop()
        const list=this.index.get(key)||[]
        const when=contexts(action,device)
        list.push({action,device,code,trigger,parts,when})
        this.index.set(key,list)
        for(const part of parts){
          if(!this.prefixes.has(part))this.prefixes.set(part,new Set())
          for(const c of when)this.prefixes.get(part).add(c)
        }
      }
    }
  }
  lookup(key,context,held){
    const s=this.input.app.settings
    if(!this.index||this.bindings!==s.bindings)this.rebuild(s)
    let list=this.index.get(key)
    // Both Ctrl keys crouched in older layouts. Preserve that convenience
    // until the user binds Right Ctrl separately or changes crouch.
    if(!list&&key==='ControlRight'&&!Object.hasOwn(s.bindings||{},'crouch.1'))
      list=this.index.get('ControlLeft')?.filter(c=>c.action.id==='crouch')
    if(!list)return []
    const mods=chord(key,held).split('+').slice(0,-1)
    let matches=[],longest=-1
    for(const command of list){
      const {when,parts}=command
      if(!when.includes(context)||parts.length<longest||!parts.every(part=>mods.includes(part)))continue
      if(parts.length>longest){matches=[];longest=parts.length}
      matches.push(command)
    }
    return matches
  }
  press(key,held,event,context=this.input.context()){
    if(this.down.has(key))return true
    let list=this.lookup(key,context,held)
    if(!list.length)return false
    const input=this.input,active=id=>list.some(c=>c.action.id===id)
    if(active('vault')&&active('interact')){
      const interact=!!input.app.sim.nextInteraction(input.app.side)
      list=list.filter(c=>c.action.id===(interact?'interact':'vault'))
    }
    if(active('identify')&&active('clear')){
      const {app}=input
      const clear=app.target().id==null&&app.sim.sync[app.side].targets.some(t=>t.mask&(app.group||3))
      list=list.filter(c=>c.action.id===(clear?'clear':'identify'))
      if(clear)app.feedback('Keep aiming and hold '+input.label('clear',true)+' off target to clear IDs')
    }
    const entry={context,key,event,pad:padCode(key),time:0,parts:list[0].parts}
    for(const item of list)entry[item.trigger]=item
    // Chord modifiers may have a binding of their own, such as Ctrl for
    // crouch. Wait for their release before sending a one-shot action.
    // Account for simultaneous pad presses arriving in either button order.
    const modifier=modifiers[key]||key
    for(const other of this.down.values()){
      if(entry.parts.includes(modifiers[other.key]||other.key))other.used=true
      if(other.parts.includes(modifier))entry.used=true
    }
    if(entry.double&&this.firstTap?.binding===entry.double){
      entry.second=true
      this.firstTap=null
    }
    this.down.set(key,entry)
    if(entry.tap?.action.id==='crouch'&&entry.pad&&input.aiming()&&Math.abs(input.sticks[0])>.24)
      this.activate(entry,entry.tap)
    const immediate=entry.press||entry.toggle
    if(immediate){
      const {action}=immediate
      const continuous=action.sustained&&entry.press||['fire','rangeFire','interact'].includes(action.id)
      if(!continuous&&this.prefixes.get(modifier)?.has(context))entry.deferred=immediate
      else this.activate(entry,immediate)
    }
    return true
  }
  activate(entry,binding){
    entry.active=binding
    this.input.trigger(entry,true)
  }
  release(key,cancel=false){
    const entry=this.down.get(key)
    if(!entry)return
    this.down.delete(key)
    const pending=entry.tap||entry.deferred
    if(!cancel&&!entry.used&&!entry.active){
      const context=this.input.context()
      if(entry.double?.when.includes(context)){
        if(entry.second)this.activate(entry,entry.double)
        else this.firstTap={entry,binding:entry.double,remaining:.29}
      }else if(pending?.when.includes(context))this.activate(entry,pending)
    }
    if(entry.active&&!this.held(entry.active.action.id))this.input.trigger(entry,false)
  }
  value(id){
    for(const e of this.down.values())if(e.active?.action.id===id){
      return e.pad?this.input.pressure?.[+e.key.slice(3)]??1:1
    }
    return 0
  }
  held(id){
    for(const entry of this.down.values())if(entry.active?.action.id===id)return true
    return false
  }
  repeat(key,event){
    const entry=this.down.get(key)
    if(entry?.active&&entry.context===this.input.context()){
      entry.event=event
      this.input.repeat(entry)
    }
    return !!entry
  }
  // Resolve Move on press so a held RS cannot repeat, and releasing LT
  // before the timeout still sends the original point. Keep Y independent.
  quick(entry){
    const {input,moveTap}=this,{app}=input
    const {group}=app,code=entry.active.code
    if(moveTap&&moveTap.code===code&&moveTap.group===group&&moveTap.actor===input.actor){
      this.moveTap=null
      return app.command('awareness',group,input.yaw%(2*Math.PI))
    }
    this.commitMove()
    this.moveTap={code,group,actor:input.actor,order:input.quick(),remaining:.25}
    if(entry.active.trigger==='hold')this.commitMove()
  }
  commitMove(){
    const tap=this.moveTap
    this.moveTap=null
    if(!tap||tap.actor!==this.input.actor)return
    const {group,order}=tap,{app}=this.input
    if(order.reason)app.feedback(order.reason)
    else app.command('quick',group,order.id,order.point)
  }
  cancelPending(){
    this.firstTap=this.moveTap=null
    for(const [key,entry] of this.down)if(!entry.active)this.down.delete(key)
  }
  advance(dt,buttons,rising){
    if(this.moveTap){
      if(this.input.app.waiting||!moveContexts.includes(this.input.context()))this.moveTap=null
      else if((this.moveTap.remaining-=dt)<=1e-8)this.commitMove()
    }
    const first=this.firstTap
    if(first){
      const {entry,binding}=first
      if(this.input.app.waiting||!binding.when.includes(this.input.context()))this.firstTap=null
      else if((first.remaining-=dt)<=0){
        this.firstTap=null
        if(entry.tap?.when.includes(this.input.context())){
          this.activate(entry,entry.tap)
          this.input.trigger(entry,false)
        }
      }
    }
    for(const [key,e] of this.down){
      if(e.active||e.used)continue
      const pending=e.hold||e.tap||e.double||e.deferred
      if(!pending?.when.includes(this.input.context())||this.input.app.waiting||
        e.pad&&/^Pad1[2-5]$/.test(key)&&buttons?.slice(12,16).some((v,i)=>v&&'Pad'+(i+12)!==key)||
        e.hold?.action.id==='clear'&&(this.input.app.target().id!=null||this.held('fire'))){
        this.down.delete(key)
        continue
      }
      if(e.pad&&(!buttons?.[+key.slice(3)]||rising?.[+key.slice(3)]))continue
      // An aimed sideways peek owns B until release, even after the stick recentres.
      if(e.pad&&e.tap?.action.id==='crouch'&&this.input.aiming()&&Math.abs(this.input.sticks[0])>.24){
        this.activate(e,e.tap)
        continue
      }
      e.time+=dt
      if(e.hold&&e.time+1e-8>=(e.hold.action.delay??.5))this.activate(e,e.hold)
    }
  }
  get pending(){
    for(const entry of this.down.values())if(entry.hold&&!entry.active&&!entry.used&&entry.time>=.08)return entry
  }
}
