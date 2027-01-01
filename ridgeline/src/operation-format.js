// The portable file is deliberately finite. Every reference is local
// and forward progress never depends on arbitrary code or raw actor IDs.
import {messages} from './notebook.js'
import {templates,goalKinds,issueModes,oppositionModes,motorPools,stageConditions,triggers,times,MAX_POSTS,canHoldPoint} from './operation-plan.js'

const difficulties={scout:1,regular:1,veteran:1}
function record(v,field){
  if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Provide '+field+'.')
  return v
}
function choice(value,options,field){
  if(typeof value!=='string'||!Object.hasOwn(options,value))throw Error('Choose '+field+'.')
  return value
}
function number(value,min,max,field){
  if(!Number.isInteger(value)||value<min||value>max)throw Error('Use a whole number from '+min+' to '+max+' for '+field+'.')
  return value
}
function bool(value,field){
  if(typeof value!=='boolean')throw Error('Use true or false for '+field+'.')
  return value
}
function label(source,field){
  const name=record(source,field).name
  if(typeof name!=='string'||!name.trim()||name.length>28||/[\x00-\x1f\x7f]/.test(name))
    throw Error('Give '+field+' a name of 1–28 characters on one line.')
  return name
}
function list(value,min,max,field,read){
  if(!Array.isArray(value)||value.length<min||value.length>max)throw Error('Use '+min+'–'+max+' '+field+'.')
  return Array.from(value,read)
}
function visibility(v){
  if(v===-1||v===0)return v
  return number(v,25,500,'visibility in metres, 0 for clear or -1 for unchanged')
}
function location(p,bound,field){
  record(p,field)
  const {x,z,radius}=p
  if(!Number.isFinite(x)||!Number.isFinite(z)||Math.max(Math.abs(x),Math.abs(z))>bound-1)
    throw Error('Place '+field+' within the map.')
  return {x:Math.round(x*100)/100,z:Math.round(z*100)/100,radius:number(radius,0,40,field+' radius')}
}
function zone(p,bound,field){
  const here=location(p,bound,field)
  if(Object.hasOwn(p,'other'))here.other=location(p.other,bound,field+' alternate')
  return here
}
export function cleanSelection(value,count){
  record(value,'an operation and seed')
  return {index:number(value.index,0,count,'mission number'),seed:number(value.seed,0,4294967295,'mission seed')}
}

function line(value,max,field){
  if(typeof value!=='string'||!value.trim()||value.length>max||/[\x00-\x1f\x7f]/.test(value))
    throw Error('Use 1–'+max+' characters on one line for '+field+'.')
  return value
}
function readStory(op,stages){
  const {radio={}}=record(op.story,'story settings')
  line(op.brief,140,'local orders')
  const required=(stage,kind)=>stage.when==='always'&&stage.mode==='all'&&stage.goals.some(g=>g.kind===kind&&!g.optional)
  if(!stages.slice(0,-1).some(s=>required(s,'search'))||!required(stages.at(-1),'extract'))
    throw Error('Use an unconditional All stage with required search before a final unconditional All stage with required extraction.')
  for(const stage of stages){
    if(stage.goals.some(g=>g.kind==='search'&&!g.optional)&&
      (!required(stage,'search')||stage===stages.at(-1)))
      throw Error('Keep every required search unconditional and before extraction.')
    if(stage!==stages.at(-1)&&stage.goals.some(g=>g.kind==='extract'))
      throw Error('Place extraction in the last stage.')
  }
  const story={radio:{}}
  for(const [key,cue] of Object.entries(record(radio,'radio messages'))){
    if(!messages.includes(key))throw Error('Unknown radio message '+key+'.')
    const {text,source,clip}=record(cue,key)
    const message=story.radio[key]={text:line(text,320,key)}
    if(source!==undefined)message.source=line(source,48,'radio source')
    if(clip!==undefined){
      if(!/^[a-zA-Z0-9_.-]+$/.test(line(clip,64,'radio clip')))throw Error('Use a local radio clip ID.')
      message.clip=clip
    }
  }
  return story
}
function readStage(s,bound,i,story){
  const field='stage '+(i+1)
  const name=label(s,field),mode=choice(s.mode,{all:1,any:1},'All or Any for '+field)
  const when=choice(s.when,stageConditions,'a condition for '+field)
  if(!i&&when!=='always')throw Error('Start stage 1 unconditionally.')
  const goals=list(s.goals,1,4,'objectives in '+field,(g,j)=>{
    const target=field+' objective '+'ABCD'[j]
    const name=label(g,target),kind=choice(g.kind,goalKinds,'a task for '+target)
    const after=number(g.after,0,j,target+' prerequisite (0 starts immediately)')
    const optional=bool(g.optional,target+' optional setting')
    if(after){
      const previous=s.goals[after-1]
      if(!optional&&previous.optional)throw Error('A required task cannot depend on a bonus in '+field+'.')
      if(mode==='any'&&!previous.optional)
        throw Error('Completing the earlier task would already finish '+field+'. Use All or remove the prerequisite.')
    }
    const at=zone(g.at,bound,target)
    const goal={name,kind,at,seconds:number(g.seconds,1,300,target+' seconds'),optional,after}
    if(Object.hasOwn(g,'holdPoint')&&bool(g.holdPoint,target+' checkpoint duty')){
      if(!canHoldPoint(s,goal))throw Error('For checkpoint duty, set a search to follow a Secure objective.')
      goal.holdPoint=true
    }
    if(story&&kind==='search'){
      const {title,source,text}=record(g.intel,'acquired intelligence for '+target)
      goal.intel={title:line(title,64,'intel title'),source:line(source,48,'intel source'),text:line(text,320,'intel text')}
      if(g.at.alternates!==undefined){
        if(at.other)throw Error('Choose other or alternates for '+target+'.')
        at.alternates=list(g.at.alternates,1,7,'alternate search locations',p=>location(p,bound,target+' alternate'))
      }
    }else if(story&&(g.intel!==undefined||g.at.alternates!==undefined))throw Error('Only search tasks take intelligence or alternate lists.')
    return goal
  })
  const required=goals.filter(g=>!g.optional).length
  if(!required)throw Error('Set at least one required task in '+field+'.')
  // Completing all required tasks advances immediately. A bonus that
  // needs the last one could never be earned, even by two leaders.
  for(const [i,g] of goals.entries())if(g.optional&&g.after){
    let count=0
    for(let n=g.after;n;n=goals[n-1].after)if(!goals[n-1].optional)count++
    if(count===required)throw Error('Bonus '+'ABCD'[i]+' in '+field+' can only start after the stage ends. Change its prerequisite.')
  }
  if(goals.filter(g=>g.kind==='extract').length>1)throw Error('Use one extraction task in '+field+'.')
  return {name,mode,when,visibility:visibility(s.visibility),goals}
}
function readOperation(op,bound,index){
  const name=label(op,'operation '+index)
  if(Object.hasOwn(op,'brief')&&(typeof op.brief!=='string'||op.brief.length>140||/[\x00-\x1f\x7f]/.test(op.brief)))
    throw Error('Keep the briefing to a single line of 140 characters or fewer.')
  const stages=list(op.stages,1,8,'stages',(stage,i)=>readStage(stage,bound,i,op.story!==undefined))
  let bonus=false
  for(const [i,stage] of stages.entries()){
    if(stage.when==='bonus'&&!bonus)throw Error('Add an earlier optional task before the bonus condition in stage '+(i+1)+'.')
    if(stage.goals.some(g=>g.optional))bonus=true
  }
  const cap=number(op.cap,1,20,'enemy limit')
  const posts=list(op.posts,0,MAX_POSTS,'enemy positions',(p,i)=>{
    const field='enemy '+(i+1)
    record(p,field)
    const stage=number(p.stage,0,stages.length,field+' arrival stage')
    const trigger=choice(p.trigger,triggers,'an arrival rule for '+field)
    if(stage&&trigger==='bonus'&&!bonus)throw Error('Add an optional task to trigger '+field+'.')
    if(trigger==='secure'&&!stages[stage-1]?.goals.some(g=>g.kind==='secure'))
      throw Error('Choose an arrival stage with a Secure objective for '+field+'.')
    return {at:zone(p.at,bound,field),to:p.to===null?null:zone(p.to,bound,field+' patrol end'),
      r:number(p.r,0,3,field+' facing'),stage,trigger,delay:number(p.delay,0,180,field+' delay'),
      coop:bool(p.coop,field+' co-op setting')}
  })
  if(posts.filter(p=>!p.stage).length>cap)
    throw Error('Initial enemies including co-op exceed the limit. Use 0–20 at deployment within the cap and schedule the rest.')
  return {name,...(op.brief===undefined?{}:{brief:op.brief}),template:choice(op.template,templates,'a template'),level:choice(op.level,difficulties,'a difficulty'),
    limit:op.limit===0?0:number(op.limit,60,3600,'time limit in seconds or 0 for untimed'),
    cap,interval:number(op.interval,2,90,'reinforcement interval'),jitter:number(op.jitter,0,60,'extra random delay'),
    recovery:number(op.recovery,0,90,'recovery period'),
    time:choice(op.time,times,'a deployment time'),visibility:visibility(op.visibility),mist:visibility(op.mist),
    issue:choice(op.issue,issueModes,'a team loadout'),opposition:choice(op.opposition,oppositionModes,'an enemy mix'),
    vehicles:choice(op.vehicles,motorPools,'vehicle availability'),
    alpha:zone(op.alpha,bound,'Alpha'),bravo:zone(op.bravo,bound,'Bravo'),exit:zone(op.exit,bound,'extraction'),
    support:number(op.support,0,stages.length,'second pair arrival'),rally:zone(op.rally,bound,'support'),
    posts,stages,...(op.story===undefined?{}:{story:readStory(op,stages)})}
}
export function cleanOperations(raw,bound){
  const operations=list(raw.operations,1,8,'operations',(op,i)=>{
    try{return readOperation(op,bound,i+1)}
    catch(e){throw Object.assign(Error('Operation '+(i+1)+' · '+e.message),{index:i+1})}
  })
  return {operations,deployment:cleanSelection(raw.deployment,operations.length)}
}
