// Compact shared exercise for the lobby, native WebRTC and browser suites.
// The leaders can start work at separate sites. An optional task calls in
// support and a co-op-only enemy before the common extraction.
import {at,emptyMap,item,pos} from '../src/world.js'
import {configureOperations} from '../src/editor-state.js'
import {createOperation,createStage,createGoal,createPost,zone} from '../src/operation-plan.js'

export function cooperativeMap(){
  const m=emptyMap()
  m.name='Kiln Road';m.initialRoe='return'
  Object.assign(at(m,'alpha'),pos(-8,16))
  Object.assign(at(m,'bravo'),pos(8,16))
  Object.assign(at(m,'extract'),pos(0,-12))
  m.items.push(item('truck',14,0),item('armor',29,-28),item('wall',-21,-4))
  const task=(kind,name,x,z,seconds,optional=false)=>({
    ...createGoal(m,kind),name,at:zone(pos(x,z),1),seconds,optional
  })
  const plan=createOperation(m,'cooperative')
  Object.assign(plan,{
    name:'Crossing guard',time:'night',level:'scout',issue:'assault',opposition:'mobile',
    support:2,rally:zone(pos(0,10)),interval:2,recovery:0,jitter:0,cap:2,visibility:135,
    posts:[{...createPost(pos(59,-59)),stage:2,trigger:'bonus',coop:true}],
    stages:[
      {...createStage(m),name:'Split up',goals:[
        task('search','Search the post',-8,6,2),
        task('disable','Disable the truck',8,6,2),
        task('hold','Cover the gate',-8,16,1,true)]},
      {...createStage(m),name:'Regroup',when:'bonus',mode:'any',visibility:72,
        goals:[task('survive','Stay alive',0,0,5),task('hold','Take the crossing',0,-6,2)]},
      {...createStage(m),name:'Withdrawal',goals:[task('extract','Leave together',0,-12,3)]}
    ]
  })
  plan.alpha.radius=plan.bravo.radius=plan.exit.radius=1
  delete plan.brief // exercise the default first-order briefing as well
  plan.authorNote='Not part of the deployment'
  const patrol=createOperation(m,'survival')
  Object.assign(patrol,{name:'Watch <east>',brief:'Hold the <east> approach & keep watch from cover.',
    level:'veteran',time:'day',vehicles:'none',issue:'random',support:0,posts:[]})
  patrol.stages[0].goals[0].seconds=6
  configureOperations(m,[plan,patrol],{index:2,seed:23})
  return m
}
