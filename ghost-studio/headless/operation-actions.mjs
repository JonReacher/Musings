import {deploymentWorld} from '../../ridgeline/src/world.js'
import {templates,goalKinds,MAX_POSTS} from '../../ridgeline/src/operation-plan.js'
import {OperationDraft,operationPoints,canMoveGoal,changeStage,changeGoal} from '../src/operation-draft.js'
import {choice,flag,index,number,xy} from './action-tools.mjs'

export const operationActions={
  'operation.roll':{fields:['index','seed','coop'],use:'Inspect resolved positions, roster, vehicles, goals and conditions for a seed without changing the mission.'},
  'operation.select':{fields:['index','seed'],use:'Select Classic (0) or one of the operations (1–8) and an optional deployment seed.'},
  'operation.add':{fields:['template'],use:'Append a Studio operation template and select it. See catalog operations.'},
  'operation.duplicate':{fields:['index'],use:'Copy an operation and select the new plan.'},
  'operation.remove':{fields:['index'],use:'Remove the selected operation. Removing the last returns to a classic file.'},
  'operation.stage':{fields:['index','stage','action'],use:'Add, remove or move a stage earlier or later. Preserve linked arrivals.'},
  'operation.goal':{fields:['index','stage','goal','action','kind','at'],use:'Add, remove, move earlier or later, or change kind. Preserve search prerequisites.'},
  'operation.post':{fields:['index','post','action','at','to'],use:'Add a guard or patrol, or remove a post by index.'}
}
function shift(action,list,i){
  if(action==='remove'){
    if(list.length<2)throw Error('Keep at least one entry.')
    return 0
  }
  choice(action,['earlier','later'],'move')
  const step=action==='earlier'?-1:1
  index(list,i+step,'new position')
  return step
}
function roll(map,d,a,result){
  const {seed=map.deployment?.seed??map.seed,coop=false}=a
  const selection={index:d.deployment.index,seed:number(seed,0,4294967295,'seed',true)}
  const m=deploymentWorld(map,selection,flag(coop,'coop')).map
  Object.assign(result,{selection,coop,operation:m.operation,environment:m.environment,
    points:d.op?operationPoints(d.op,m):m.items.filter(o=>['alpha','bravo','prisoner','extract','guard','patrol'].includes(o.k))})
  return map
}

export function operationAction(map,a,result){
  const d=new OperationDraft(map),{action}=a
  const selected=a.index===undefined?d.deployment.index:number(a.index,0,d.operations.length,'operation',true)
  d.select(selected)
  if(a.op==='operation.roll')return roll(map,d,a,result)
  if(a.op==='operation.select'){
    if(!d.operations.length)throw Error('Add an operation before choosing deployment.')
    if(a.seed!==undefined)d.deployment.seed=number(a.seed,0,4294967295,'seed',true)
  }else if(a.op==='operation.add')d.add(choice(a.template,Object.keys(templates),'template'))
  else{
    if(!d.op)throw Error('Select an operation starting at 1.')
    switch(a.op){
      case 'operation.duplicate':d.add(null);break
      case 'operation.remove':d.remove();break
      case 'operation.stage':
        if(action==='add')d.addStage()
        else{
          const {stages}=d.op,i=index(stages,a.stage,'stage')
          changeStage(d.op,i,shift(action,stages,i))
        }
        break
      case 'operation.goal':{
        d.focus.stage=index(d.op.stages,a.stage,'stage')
        if(action==='add')d.addGoal()
        else d.focus.goal=index(d.stage.goals,a.goal,'goal')
        if(action==='add'||action==='kind'){
          if(action==='kind'||a.kind!==undefined)d.kind(choice(a.kind,Object.keys(goalKinds),'goal kind'))
          if(a.at!==undefined){
            if(d.goal.kind==='extract')throw Error('Set the exit marker for extraction.')
            Object.assign(d.goal.at,xy(map,a.at))
          }
        }else{
          const i=d.focus.goal,step=shift(action,d.stage.goals,i)
          if(step&&!canMoveGoal(d.stage,i,step))throw Error('Keep goals after their prerequisites.')
          changeGoal(d.stage,i,step)
        }
        break
      }
      case 'operation.post':
        if(action==='add'){
          if(d.op.posts.length>=MAX_POSTS)throw Error('Post limit reached.')
          d.addPost(xy(map,a.at))
          if(a.to!==undefined){d.patrol(true);Object.assign(d.post.to,xy(map,a.to))}
        }else{
          choice(action,['remove'],'action')
          d.op.posts.splice(index(d.op.posts,a.post,'post'),1)
        }
        break
    }
  }
  result.selection=d.deployment
  return d.candidate()
}
