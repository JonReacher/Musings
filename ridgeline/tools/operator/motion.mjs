// Bake the live controller for GLB viewers. The game solves these poses on
// demand, with a variable gait and per-foot terrain contact. Here the ground
// is level, the walk cycles are in place and the loop boundaries coincide.
import {readFileSync} from 'node:fs'
import {Object3D} from 'three'
import {decodeUniform} from '../../src/rig.js'
import {resetMotion,advanceMotion,solvePose} from '../../src/motion.js'
import {advanceVault,KNIFE_TIME,RELOAD} from '../../src/combat.js'
import {World,defaultMap} from '../../src/world.js'

const rig=decodeUniform(new Uint8Array(readFileSync(process.argv[2])))
const actor={rig,palette:new Float32Array(rig.size),root:{scale:{x:.956}}}
const world=new World(defaultMap())
for(const name of ['blade','binoculars','sling'])actor[name]=new Object3D()
const clips=[]
function bake(name,count,seconds,props={},action=null){
  const u={id:0,role:'leader',side:0,x:0,z:0,hp:60,hit:0,flash:0,moving:0,yaw:0,pitch:0,lift:0,...props}
  const patient={reviver:null}
  const scout=u.side===3,gear=scout?{}:{blade:[],binoculars:[],sling:[]}
  actor.root.scale.x=scout?.937:.956
  actor.sim={world,units:[u],friendlies:[u,patient],saved:!props.waiting}
  resetMotion(actor,0)
  advanceMotion(actor,u,0,0,true,u.x,u.z)
  if(u.moving)seconds=actor.stride*actor.root.scale.x/u.moving
  const fps=count/seconds,frames=[]
  for(let i=0;i<=count;i++){
    const t=i/fps
    action?.(u,t,patient)
    if(i)advanceMotion(actor,u,1/fps,t,false,u.x,u.z)
    if(u.moving)actor.step=i/count
    solvePose(actor,u,u.moving?0:t,0,true)
    for(const [name,states] of Object.entries(gear)){
      const item=actor[name]
      states.push(item.visible?{translation:item.position.toArray(),
        rotation:item.quaternion.toArray(),scale:item.scale.toArray()}:null)
    }
    if(!actor.palette.every(Number.isFinite))throw Error('Invalid '+name+' frame '+i)
    frames.push([...actor.palette])
  }
  if(!action)frames[count]=frames[0]
  clips.push({name,fps,frames,scout,gear})
}

bake('Idle',48,8)
bake('Walk',32,0,{moving:1.34})
bake('Run',24,0,{moving:6.4,sprinting:true})
bake('Crouch',32,8,{crouch:true})
bake('Creep',28,0,{crouch:true,moving:2.25})
bake('Aim',24,4,{aim:true})
bake('Low aim',24,4,{crouch:true,aim:true})
bake('Down',28,.9,{},u=>{u.hp=0})
bake('Reload',44,RELOAD,{},(u,t)=>{u.reload=Math.max(0,RELOAD-t)})
// Sample one pass over the inspector fence. As with the locomotion clips,
// keep the moving root outside the exported joint transforms.
const path=world.vaultPath({x:7.35,z:15.81},0)
bake('Vault',30,1,{...path.start,vault:path},(u,t)=>{
  u.vault={...path}
  advanceVault(u,t)
})
bake('Melee',20,KNIFE_TIME,{},(u,t)=>{u.melee=Math.max(0,KNIFE_TIME-t)})
bake('Optics',22,1.6,{},(u,t)=>{u.zoom=t<1.2?3:0})
bake('Medic',40,2.4,{},(u,t,p)=>{p.reviver=t<1.9?u.id:null})
bake('Scout idle',36,8,{side:3})
bake('Scout waiting',32,8,{side:3,waiting:true,crouch:true})
bake('Scout walk',32,0,{side:3,moving:1.34})
bake('Scout run',24,0,{side:3,moving:5.4,sprinting:true})
process.stdout.write(JSON.stringify(clips))
