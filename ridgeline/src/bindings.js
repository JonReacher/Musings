// A binding belongs to an action in one or more input contexts. The same
// gesture can be reused in disjoint contexts. Default controls are also
// the canonical events understood by existing menu, map and editor code.
export const actions=[],byId=Object.create(null)
const all='field ads scope variable tool bin down grenade',rifle='field ads scope variable',ads='ads scope variable'
const field=all+' wheel map',menu='menu layout editor setup arm inspect range rangeAds lobby'
// These states have to survive a simulation sample. A tap or wheel tick
// would turn them on and back off before the game could observe them.
const sustained=new Set(['forward','backward','left','right','lookUp','lookDown','lookLeft','lookRight',
  'aim','rangeAim','sprint','crouch','hud','queue','mapFine','mapFlick','leanLeft','leanRight','grenade','accelerate','reverse'])
let section,context
function group(title,when){section=title;context=when}
function bind(id,name,keys='',pad='',options={}){
  const action={id,name,section,when:context,sustained:sustained.has(id),...options}
  // A leading ~ defers a tap until release, ^ waits for a hold, * for two taps and !
  // latches the state. Unmarked inputs start immediately on depression.
  action.defaults=[keys,pad].map(list=>list?list.split(' ').map(token=>{
    const trigger=({'~':'tap','^':'hold','*':'double','!':'toggle'})[token[0]]||'press'
    return {code:trigger==='press'?token:token.slice(1),trigger}
  }):[])
  action.virtual=action.defaults[1][0]?.code
  actions.push(action);byId[id]=action
}
const arrows=['Up','Down','Left','Right']
function directions(prefix,labels,keys=true,pads=true,options={}){
  arrows.forEach((dir,i)=>bind(prefix+dir,labels[i],keys?'Arrow'+dir:'',pads?'Pad'+(i+12):'',options))
}
group('Movement',all)
bind('forward','Move forward','KeyW')
bind('backward','Move back','KeyS')
bind('left','Strafe left','KeyA')
bind('right','Strafe right','KeyD')
bind('sprint','Sprint','ShiftLeft ShiftRight','!Pad10',{padWhen:'field',toggle:true})
bind('crouch','Crouch','!KeyC !ControlLeft','~Pad1',{padWhen:rifle,toggle:true})
bind('vault','Vault','Space','Pad0',{when:rifle})
bind('leanLeft','Lean left','Comma Mouse3','',{when:rifle})
bind('leanRight','Lean right','Period Mouse4','',{when:rifle})
directions('look',['Look up','Look down','Look left','Look right'],true,false,{when:'field ads tool bin grenade'})
group('Weapons',rifle)
bind('fire','Fire weapon','Mouse0 Enter','Pad7')
bind('aim','Aim down sights','Mouse2','Pad6',{when:rifle+' tool',toggle:true})
bind('reload','Reload','KeyR','~Pad2',{when:rifle+' tool',padWhen:'field'})
bind('ammo','Cycle ammunition','KeyI','Pad2+Pad3',{padWhen:'field'})
bind('swap','Swap weapon','KeyY','~Pad3')
bind('interact','Interact / revive','KeyE','Pad0',{when:rifle+' tool',padWhen:rifle})
bind('knife','Silent takedown','KeyV','Pad11')
bind('power','Change scope power','KeyN','Pad8',{padWhen:'variable'})
bind('powerHigh','Increase magnification','WheelUp','',{when:'variable'})
bind('powerLow','Decrease magnification','WheelDown','',{when:'variable'})
directions('dial',['Raise zero','Lower zero','Windage left','Windage right'],true,true,{when:'scope variable',padWhen:ads})
group('Equipment',all)
bind('vision','Cycle night / thermal vision','KeyO','^Pad13',{padWhen:'field tool bin'})
bind('kit','Ready equipment','KeyX','^Pad2',{when:rifle,padWhen:'field',delay:.45})
bind('kitUse','Use equipment','Mouse0 Enter','Pad7',{when:'tool'})
bind('kitStow','Stow equipment','KeyX','Pad1 Pad2',{when:'tool'})
bind('binos','Raise binoculars','KeyB','^Pad12',{when:rifle+' tool',padWhen:'field tool'})
bind('binTag','Tag guard','Mouse0 KeyF','Pad7 Pad5',{when:'bin'})
bind('binZoom','Cycle zoom','Mouse2','Pad6',{when:'bin'})
bind('binIn','Zoom in','WheelUp','',{when:'bin'})
bind('binOut','Zoom out','WheelDown','',{when:'bin'})
bind('binStow','Stow binoculars','KeyB','Pad1 Pad12',{when:'bin'})
group('Jeep driver','drive')
bind('accelerate','Accelerate (release to brake)','','Pad7')
bind('reverse','Reverse','','Pad6')
group('Hand grenades','grenade')
bind('grenade','Show throwing arc','KeyU','^Pad1',{when:rifle,delay:.35})
bind('grenadeNext','Next grenade','KeyN WheelDown','Pad15')
bind('grenadePrev','Previous grenade','WheelUp','Pad14')
bind('grenadeThrow','Throw grenade early')
bind('grenadeCancel','Cancel throw','Mouse2','Pad2')
group('Squad orders',all)
bind('switch','Next soldier','KeyZ','*Pad3',{when:'field tool bin down',padWhen:rifle+' tool bin down'})
for(let i=0;i<4;i++)bind('soldier'+i,'Switch to squadmate '+(i+1),'Digit'+(i+4))
bind('quick','Quick order','','Pad11',{when:rifle})
bind('mark','Mark target','KeyF Mouse1','Pad5',{when:rifle+' tool'})
bind('identify','Assign / remove ID','KeyZ','Pad10',{when:ads})
bind('clear','Clear sync IDs','Backspace','^Pad10',{padWhen:ads,delay:.55})
bind('hold','Hold / regroup','KeyH','~Pad13',{padWhen:'field'})
bind('roe','Change fire rule','KeyT','~Pad12',{padWhen:'field tool'})
bind('execute','Execute staged orders','KeyG','^Pad3',{padWhen:'field tool bin down'})
bind('all','Select all','Digit1','',{when:field})
bind('pair1','Select pair 1','Digit2','Pad14',{when:field,padWhen:'field tool bin down wheel map'})
bind('pair2','Select pair 2','Digit3','Pad15',{when:field,padWhen:'field tool bin down wheel map'})
group('Field controls',all)
bind('wheel','Command wheel','KeyQ','Pad4',{when:all+' wheel',toggle:true})
bind('map','Tactical map','Tab KeyM','Pad8',{when:all+' map',padWhen:'field ads scope tool bin down map'})
bind('hud','Show full HUD','KeyJ','',{toggle:true})
bind('pause','Pause','KeyP','Pad9',{when:field})
bind('lock','Capture mouse','KeyL')
bind('back','Back / cancel','','Pad1',{when:menu})
bind('stats','Frame timing','F3','',{when:field+' '+menu})
bind('compare','Compare graphics','KeyC','',{when:'camera'})
group('Command wheel','wheel')
bind('wheelConfirm','Confirm','Mouse0 Enter','Pad0')
bind('wheelSelect','Alternate confirm','Space')
bind('wheelBack','Back / cancel','Mouse2','Pad1')
bind('wheelNext','Next page','KeyR','Pad3')
bind('wheelEdit','Configure wheel','KeyV','Pad2')
bind('wheelStage','Stage order','','Pad5')
bind('wheelPrevItem','Previous order','','Pad12')
bind('wheelNextItem','Next order','','Pad13')
bind('wheelPrevPair','Previous group','WheelUp')
bind('wheelNextPair','Next group','WheelDown')
bind('queue','Queue movement','ShiftLeft ShiftRight')
directions('wheel',['Top slot','Bottom slot','Left slot','Right slot'],true,false)
group('Tactical map','map')
bind('mapClose','Close map','','Pad1')
bind('mapNext','Next menu','KeyQ KeyY','Pad3')
bind('mapConfirm','Issue order','Enter Space','Pad0')
bind('mapMove','Move route now','KeyR')
bind('mapRoute','Add waypoint','KeyX Shift+Mouse0','Pad2')
bind('mapAdd','Add waypoint with confirm','Shift+Enter Shift+Space')
bind('mapPoint','Select pair / place point','Mouse0')
bind('mapMark','Mark target','KeyF')
bind('mapPan','Pan or mark','Mouse2 Mouse1')
bind('mapUndo','Undo waypoint','Backspace','Pad11')
bind('mapStage','Stage route','KeyV','Pad5')
bind('mapExecute','Execute staged orders','KeyG')
bind('mapZoom','Zoom map','KeyZ','Pad7')
bind('mapFine','Fine cursor movement','','Pad6')
bind('mapFlick','Hold for quick order','','Pad4')
bind('mapPrevItem','Previous order','WheelUp','Pad12')
bind('mapNextItem','Next order','WheelDown','Pad13')
directions('map',['Top order','Bottom order','Left order','Right order'],true,false)
group('Squad setup','setup')
directions('setup',['Previous soldier','Next soldier','Previous role','Next role'])
bind('specialty','Cycle specialty','KeyE','Pad2')
bind('armory','Open armory','KeyW','Pad7')
bind('setupUndo','Undo squad change','Ctrl+KeyZ','Pad3')
bind('setupAll','Apply to all','','Pad4')
bind('setupReset','Default squad','','Pad5')
bind('setupDone','Done','','Pad0')
group('Armory','arm')
directions('arm',['Previous item','Next item','Previous slot','Next slot'])
bind('armPrev','Previous tab','KeyQ','Pad4')
bind('armNext','Next tab','KeyE','Pad5')
bind('armEquip','Equip','Enter NumpadEnter','Pad0')
bind('armUndo','Undo fitting','Ctrl+KeyZ','Pad3')
bind('armSave','Save preset','KeyS','Pad10')
bind('armDelete','Delete preset','Delete','Pad8')
group('Weapon inspection','arm inspect')
bind('inspect','Inspect / return','KeyF','Pad2')
bind('test','Test fire','KeyT','Pad0',{padWhen:'inspect'})
bind('armReset','Reset view','KeyR','Pad11')
bind('armIn','Zoom in','Equal NumpadAdd','Pad7')
bind('armOut','Zoom out','Minus NumpadSubtract','Pad6')
bind('armScrollIn','Zoom in at pointer','WheelUp')
bind('armScrollOut','Zoom out at pointer','WheelDown')
bind('armPart','View part','KeyV','Pad13',{when:'inspect'})
bind('armPower','Flip magnifier','KeyN','Pad12',{when:'inspect'})
bind('armBipod','Bipod','KeyB','Pad10',{when:'inspect'})
directions('rotate',arrows.map(dir=>'Rotate '+dir.toLowerCase()),true,false,{when:'inspect'})
arrows.forEach(dir=>bind('pan'+dir,'Pan '+dir.toLowerCase(),'Shift+Arrow'+dir,'',{when:'inspect'}))
group('Test range','range rangeAds')
bind('rangeFire','Fire','Mouse0 Space','Pad7')
bind('rangeAim','Aim','Mouse2','Pad6',{toggle:true})
bind('rangeLatch','Toggle aim','KeyA')
bind('rangeReload','Reload','KeyR','Pad2')
bind('rangeClear','Clear target','KeyG','Pad3')
bind('rangeCrouch','Toggle stance','KeyC','Pad10')
bind('rangePower','Scope power','KeyN','Pad8')
bind('rangeHigh','Increase magnification','WheelUp')
bind('rangeLow','Decrease magnification','WheelDown')
bind('rangeFace','Change target','KeyF','Pad0')
bind('rangeLevel','Change level','KeyD','Pad5')
bind('rangeCenter','Center aim','KeyH','Pad11')
bind('rangeVision','Vision mode','KeyO','Pad13',{padWhen:'range'})
bind('rangePrev','Previous station','ArrowLeft','Pad14',{when:'range'})
bind('rangeNext','Next station','ArrowRight','Pad15',{when:'range'})
bind('rangeClose','Leave range','KeyT')
bind('rangeLobby','Co-op lobby','KeyP','Pad9',{when:'range rangeAds lobby'})
directions('rangeDial',['Raise zero','Lower zero','Windage left','Windage right'],true,true,{when:'rangeAds'})
;['BracketRight','BracketLeft','Comma','Period'].forEach((code,i)=>
  bind('wind'+arrows[i],['More wind','Less wind','Wind left','Wind right'][i],code,'Pad4+Pad'+(12+i)))
group('Menus','menu')
directions('nav',arrows.map(dir=>'Navigate '+dir.toLowerCase()),true,true,{when:'menu layout editor lobby'})
bind('confirm','Select / confirm','Enter NumpadEnter','Pad0',{when:'menu layout editor lobby range rangeAds setup',padWhen:'menu layout editor lobby'})
bind('guide','Controls guide','F1','Pad3')
bind('resume','Resume from pause','','Pad9')
bind('focusNext','Next armory control','Tab','',{when:'arm inspect range rangeAds lobby'})
bind('focusPrev','Previous armory control','Shift+Tab','',{when:'arm inspect range rangeAds lobby'})
group('Wheel editor','layout')
bind('layoutPage','Next page','KeyR','Pad3')
bind('layoutUndo','Undo layout','Ctrl+KeyZ','Pad2')
bind('layoutSelect','Select slot','Space')
bind('layoutPrev','Previous filter','','Pad4')
bind('layoutNext','Next filter','','Pad5')
group('Mission editor','editor')
bind('undo','Undo','Ctrl+KeyZ','Pad2')
bind('redo','Redo','Ctrl+KeyY Ctrl+Shift+KeyZ')
bind('save','Save mission','Ctrl+KeyS')
bind('rotate','Rotate selection','KeyR','Pad3')
bind('erase','Eraser','KeyX')
bind('select','Selection tool','KeyV')
bind('delete','Delete selection','Delete Backspace')
bind('smaller','Smaller brush','BracketLeft')
bind('larger','Larger brush','BracketRight')
bind('zoomIn','Zoom in','Equal NumpadAdd','Pad5')
bind('zoomOut','Zoom out','Minus NumpadSubtract','Pad4')
bind('editScrollIn','Zoom in at pointer','WheelUp')
bind('editScrollOut','Zoom out at pointer','WheelDown')
bind('fit','Fit to map','Digit0')
bind('editTool','Use current tool','','Pad7')
bind('editPick','Pick item','','Pad6')
group('Ghost Studio','editor')
bind('duplicate','Duplicate','Ctrl+KeyD')
bind('frame','Frame selection','KeyF')
bind('search','Search','Slash')
bind('help','Show help','Shift+Slash')
bind('top','Top view','Digit2')
bind('orbit','3D view','Digit3')
bind('markers','Toggle markers','KeyH')
;['KeyW','KeyS','KeyA','KeyD'].forEach((key,i)=>bind('studio'+arrows[i],'Pan '+arrows[i].toLowerCase(),key))

export const deviceNames=['Mouse & keys','Xbox']
export const gestures={press:'Press',tap:'Tap',double:'Double tap',hold:'Hold',toggle:'Toggle'}
const padNames=['A','B','X','Y','LB','RB','LT','RT','View','Menu','LS','RS','↑','↓','←','→','Guide']
const names={Mouse0:'LMB',Mouse1:'MMB',Mouse2:'RMB',Mouse3:'Mouse 4',Mouse4:'Mouse 5',
  WheelUp:'Wheel ↑',WheelDown:'Wheel ↓',WheelLeft:'Wheel ←',WheelRight:'Wheel →',
  ControlLeft:'Ctrl',ControlRight:'R Ctrl',ShiftLeft:'Shift',ShiftRight:'R Shift',AltLeft:'Alt',AltRight:'R Alt',
  ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',NumpadEnter:'Num Enter',NumpadAdd:'Num +',NumpadSubtract:'Num −',
  Backquote:'`',Minus:'−',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Escape:'Esc'}
export const modifiers={ControlLeft:'Ctrl',ControlRight:'Ctrl',AltLeft:'Alt',AltRight:'Alt',ShiftLeft:'Shift',ShiftRight:'Shift'}
export const padCode=code=>/^Pad([0-9]|[12]\d|3[01])$/.test(code)
export const wheelCode=event=>Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX<0?'WheelLeft':'WheelRight':event.deltaY<0?'WheelUp':'WheelDown'
export function chord(base,held){
  if(padCode(base))return [...held].filter(k=>k!==base&&padCode(k)).sort().concat(base).join('+')
  const mods=new Set([...held].map(k=>modifiers[k]))
  return ['Ctrl','Alt','Shift'].filter(m=>m!==modifiers[base]&&mods.has(m)).concat(base).join('+')
}
export function codeName(code){
  if(!code)return '—'
  return code.split('+').map(k=>padCode(k)?padNames[+k.slice(3)]||'Button '+k.slice(3):names[k]||k.replace(/^(Key|Digit)/,'').replace('Numpad','Num ')).join(' + ')
}
export function bindingName(item,detail=true){
  if(!item)return '—'
  return (detail&&item.trigger!=='press'?gestures[item.trigger]+' ':'')+codeName(item.code)
}
export function allowedTriggers(action,code=''){
  if(action.id==='switch'&&padCode(code.split('+').at(-1)))return ['press','tap','double','hold']
  if(action.id==='crouch'&&padCode(code))return ['press','toggle','hold','tap']
  if(action.sustained){
    if(code.includes('Wheel'))return action.toggle?['toggle']:[]
    return action.toggle?['press','toggle','hold']:['press','hold']
  }
  if(code.includes('Wheel'))return action.toggle?['press','toggle']:['press']
  return action.toggle?['press','toggle','tap','hold']:['press','tap','hold']
}
const safeKey=/^(Key[A-Z]|Digit\d|F([1-9]|1\d|2[0-4])|Numpad[A-Za-z0-9]+|Mouse[0-9]|Wheel(Up|Down|Left|Right)|Arrow(Up|Down|Left|Right)|(?:Control|Alt|Shift)(?:Left|Right)|Tab|Space|Enter|Slash|Comma|Period|Semicolon|Quote|Backquote|Minus|Equal|BracketLeft|BracketRight|Backslash|Intl[A-Za-z]+|Insert|Delete|Backspace|Home|End|PageUp|PageDown|CapsLock|NumLock|ScrollLock|Pause|ContextMenu|Convert|NonConvert|KanaMode|Lang[1-5])$/
export function validCode(code,device){
  if(typeof code!=='string'||code.length>64)return false
  if(device===1){
    const keys=code.split('+')
    return keys.length<=3&&new Set(keys).size===keys.length&&keys.every(padCode)
  }
  return safeKey.test(code.replace(/^(Ctrl\+)?(Alt\+)?(Shift\+)?/,''))
}
export function validSlot(action,device,value){
  return value===null||validCode(value?.code,device)&&allowedTriggers(action,value.code).includes(value.trigger)
}
export function cleanBindings(raw,migrate=false){
  const result={}
  if(!raw||typeof raw!=='object')return result
  for(const action of actions)for(let i=0;i<4;i++){
    const slot=action.id+'.'+i
    if(!Object.hasOwn(raw,slot))continue
    const item=raw[slot]
    if(validSlot(action,i>>1,item))result[slot]=item&&{code:item.code,trigger:item.trigger}
  }
  // Existing profiles may have assigned a newly introduced shortcut.
  // Leave that action intact, including its alternate, across upgrades.
  if(migrate)for(const id of ['leanLeft','leanRight','ammo','grenade','grenadeNext','grenadePrev','grenadeThrow','grenadeCancel','swap','switch','crouch','accelerate','reverse']){
    for(let i=0;i<4;i++){
      const key=id+'.'+i
      if(!Object.hasOwn(result,key)&&conflicts({bindings:result},id,i,slotDefault({},id,i)).length)result[key]=null
    }
  }
  return result
}
export function contexts(action,device){
  const list=(device===1&&action.padWhen||action.when).split(' ')
  if(['forward','backward','left','right','lookUp','lookDown','lookLeft','lookRight',
    'interact','vision','hud','map','pause','lock','stats'].includes(action.id)||!device&&action.id==='fire')list.push('drive')
  return list
}
export function slotDefault(s,id,i){
  // The existing quick-order preference is a preset for these two buttons.
  if(i===2&&s.quickButton==='rb'&&(id==='mark'||id==='quick'))id=id==='mark'?'quick':'mark'
  return byId[id].defaults[i>>1][i&1]||null
}
export function slotValue(s,id,i){
  const slot=id+'.'+i
  return s.bindings&&Object.hasOwn(s.bindings,slot)?s.bindings[slot]:slotDefault(s,id,i)
}
export function slots(s,id,pad){
  const i=pad?2:0
  return [slotValue(s,id,i),slotValue(s,id,i+1)]
}
export function buttonLabel(s,id,pad=false,detail=false){
  const [a,b]=slots(s,id,pad)
  return bindingName(a||b,detail)
}
export function buttonList(s,id,pad){
  return slots(s,id,pad).filter(Boolean).map(value=>bindingName(value)).join(' / ')||'—'
}
export function isCustom(s,id,pad){
  const i=pad?2:0
  return !!s.bindings&&[i,i+1].some(n=>Object.hasOwn(s.bindings,id+'.'+n))
}
function compatible(a,b,device,code){
  const other=contexts(b,device)
  if(!contexts(a,device).some(ctx=>other.includes(ctx)))return true
  // The existing contextual shortcuts have an unambiguous priority.
  // Press A at an action before vaulting, RS at a takedown before a mark,
  // LS on a guard before holding to clear IDs off target.
  const pair=[a.id,b.id].sort().join('/')
  return !!device&&(pair==='interact/vault'&&code==='Pad0'||
    ['knife/quick','knife/mark'].includes(pair)&&code==='Pad11'||
    pair==='clear/identify'&&code==='Pad10')
}
export function conflicts(s,id,i,value){
  if(!value)return []
  const result=[],device=i>>1
  for(const other of actions){
    if(compatible(byId[id],other,device,value.code))continue
    for(let j=2*device;j<2*device+2;j++){
      if(id===other.id&&i===j)continue
      const existing=slotValue(s,other.id,j)
      if(existing?.code!==value.code)continue
      if(id!==other.id&&['tap','double','hold'].includes(existing.trigger)&&['tap','double','hold'].includes(value.trigger)&&existing.trigger!==value.trigger)continue
      result.push({id:other.id,i:j,value:existing})
    }
  }
  return result
}
// Once either base button is explicitly remapped, the two-choice preset
// cannot describe the layout. A tool-only shortcut can also block a swap.
export function canSwapQuick(s){
  const other={...s,quickButton:s.quickButton==='rb'?'rs':'rb'}
  return ['mark','quick'].every(id=>!isCustom(s,id,true)&&!conflicts(other,id,2,slotDefault(other,id,2)).length)
}
// Apply a whole edit at once. A swap can expose a conflict in an additional
// context of the displaced action. Do not silently clear that third binding.
export function editBinding(s,id,i,value,resolve='cancel'){
  if(!byId[id]||![0,1,2,3].includes(i)||!validSlot(byId[id],i>>1,value))return null
  const collisions=conflicts(s,id,i,value)
  if(collisions.length&&resolve!=='replace'&&!(resolve==='swap'&&collisions.length===1))return null
  const copy={...s,bindings:{...s.bindings}}
  const set=(action,slot,item)=>{
    const key=action+'.'+slot,base=slotDefault(s,action,slot)
    if(base?.code===item?.code&&base?.trigger===item?.trigger)delete copy.bindings[key]
    else copy.bindings[key]=item
  }
  set(id,i,value)
  for(const other of collisions){
    let item=null
    if(resolve==='swap'){
      const old=slotValue(s,id,i)
      item=old&&{code:old.code,trigger:other.value.trigger}
      if(!validSlot(byId[other.id],i>>1,item)||conflicts(copy,other.id,other.i,item).length)return null
    }
    set(other.id,other.i,item)
  }
  return copy.bindings
}
export function resetBinding(s,id){
  const copy={...s,bindings:{...s.bindings}}
  for(let i=0;i<4;i++)copy.bindings=editBinding(copy,id,i,slotDefault(s,id,i),'replace')
  return copy.bindings
}

// Keep the original compact wording until a displayed action changes.
export function promptFor(settings,id,pad,original,detail=true){
  const ids=id.split(' ')
  if(original!=null&&!ids.some(k=>isCustom(settings,k,pad)))return original
  return ids.map(k=>buttonLabel(settings,k,pad,detail)).join(' ')
}
export function padLayout(s){
  return {move:s.swapSticks?'RS':'LS',look:s.swapSticks?'LS':'RS',
    select:s.swapMapSticks?'RS':'LS',cursor:s.swapMapSticks?'LS':'RS',
    menu:s.swapMenuSticks?'RS':'LS',scroll:s.swapMenuSticks?'LS':'RS'}
}
export function aimedLabel(s,id,pad){
  const input=buttonLabel(s,id,pad)
  if(input==='—')return input
  const aim=buttonLabel(s,'aim',pad)
  return aim==='—'?input:aim+' + '+input
}
