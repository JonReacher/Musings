// node tests/siesta-run.mjs [regular|scout|veteran] [--verbose]
// Headless field test. Only the normal inputs and orders drive the simulation.
import assert from 'node:assert/strict'
import {bearing,checkMission,clamp,diff,dist,pos} from '../src/world.js'
import {focusShot,LEVELS,Mission,neutral,seesGuard,eye,up} from '../src/sim.js'
import {applyCommand} from '../src/commands.js'
import {clearShot,downed} from '../src/combat.js'
import {aimPitch,trajectoryAt} from '../src/trajectory.js'
import {ARMORY} from '../src/arsenal.js'
import {KITS,seat,weaponFor} from '../src/kits.js'
import {siestaMap} from '../src/siesta.js'

const args=process.argv.slice(2),verbose=args.includes('--verbose')
const difficulty=args.find(a=>a!=='--verbose')??'regular',dt=1/30
assert(Object.hasOwn(LEVELS,difficulty))
const squads=[[seat(KITS.recon,ARMORY.m110),'rifleman','support','rifleman','recon']]
const s=new Mission(checkMission(siestaMap()),{difficulty,squads})
const p=s.players[0],[hacienda,mercado,radio]=s.intel,w=s.world
const log=(...args)=>console.log(s.time.toFixed(1)+'s',...args)
const where=u=>'('+u.x.toFixed(1)+', '+u.z.toFixed(1)+')'
const summary=()=>s.friendlies.map(u=>u.name+':'+u.hp+where(u)).join(' ')
const origins=[],closeContacts=new Set()
let longest=0,assisted=0,kills=0

function order(group,cmd,target,kind='order'){
  assert(applyCommand(s,0,kind,[group,cmd,target]),cmd+' refused: '+s.events.at(-1)?.text)
}

function tick(input){
  const revives=s.stats.revives
  s.inputs[0]={...neutral(),yaw:p.yaw,...input}
  s.step(dt)
  let casualty=false
  for(const e of s.events){
    if(e.type==='msg'&&verbose)log(e.text)
    if(e.type==='shot')origins[e.id]=e.start
    if(e.type!=='damage')continue
    const u=s.units[e.id],a=s.units[e.by],d=dist(u,origins[e.by]??a)
    if(e.down&&u.role==='ally')casualty=true
    if(e.down&&u.role==='guard'){
      if(d<35){
        if(u.z>160)closeContacts.add('camp')
        if(Math.abs(u.x)<32&&Math.abs(u.z)<26)closeContacts.add('plaza')
        if(u.z< -200)closeContacts.add('exit')
      }
      if(a===p){longest=Math.max(d,longest);kills++}
      if(a.role==='ally')assisted=Math.max(d,assisted)
    }
    if(verbose&&(e.down||u.side<2))log(a.name+where(a),e.down?'downed':'hit',u.name+where(u),Math.round(d)+'m')
  }
  s.events.length=0
  if((casualty||s.stats.revives>revives)&&p.hp&&s.squads[0].some(downed))applyCommand(s,0,'order',[0,'help'])
}

function until(label,done,act){
  const limit=s.time+35
  while(!done()&&s.status==='live'&&s.time<limit)act()
  assert(done()||s.status==='won',label+' failed at '+s.time.toFixed(1)+'s '+summary())
}

// Watch the route while walking. At a halt sweep all bearings and prioritize
// incoming fire, then look for longer lanes across the valley.
function target(range,mode='walk'){
  const score=g=>mode==='far'?-dist(p,g):dist(p,g)*(g.firedUntil>s.time?.35:1)
  return s.guards.filter(g=>g.hp&&dist(p,g)<range&&
      (mode!=='walk'||g.known||Math.abs(diff(p.yaw,bearing(p,g)))<1.4)&&
      seesGuard(w,p,g)&&clearShot(s,p,g,up(g)))
    .sort((a,b)=>score(a)-score(b))[0]
}

function cover(g){
  // Request a second cross-valley shot from the squad sniper, then call
  // sync shots on nearby groups when other soldiers have firing lanes.
  if(p.hp&&!s.sync[0].targets.length&&!p.cool&&!p.reload){
    const marks=s.guards.filter(u=>u!==g&&u.hp&&(dist(p,u)<52||assisted<150&&dist(p,u)>150)&&
      seesGuard(w,p,u)&&s.squads[0].some(a=>a.hp&&!a.cool&&!a.reload&&focusShot(w,a,u)&&clearShot(s,a,u,up(u))))
    for(const mark of marks.slice(0,3))assert(applyCommand(s,0,'identify',[0,null,mark]))
  }
  const t=trajectoryAt(weaponFor(p),dist(p,g)).time
  const aim=pos(g.x+(g.x-g.previous.x)*t/dt,g.z+(g.z-g.previous.z)*t/dt)
  const delta=diff(bearing(p,aim),p.yaw),yaw=p.yaw+clamp(delta,-5*dt,5*dt)
  // The M110 can take an exposed chest. Allow for the sight offset and
  // hold on the head only when the upper torso is behind cover.
  const chest=w.visible(p,g,eye(p),eye(g)-.32)&&clearShot(s,p,g,up(g)-.32)
  const pitch=aimPitch(weaponFor(p),dist(p,aim),up(g)-(chest?.32:0)-up(p))
  tick({yaw,pitch,aim:true,fire:!p.trigger&&Math.abs(delta)<.01})
}

function walk(x,z,range=75,mode='walk'){
  const path=w.nav.path(p,pos(x,z))
  assert(path.length,'No approach to '+where({x,z}))
  for(const next of path){
    until('Move to '+where(next),()=>dist(p,next)<.01,()=>{
      const g=!p.cool&&!p.reload&&target(range,mode)
      if(g)cover(g)
      else tick({yaw:bearing(p,next),z:Math.min(1,dist(p,next)/(3.95*dt))})
    })
  }
}

function overwatch(){
  const limit=s.stats.shots+Math.min(10,weaponFor(p).mag)
  until('Clear firing lane',()=>s.stats.shots>=limit||!p.cool&&!p.reload&&!target(w.sight,'watch'),()=>{
    const g=target(80,'watch')??target(w.sight,'far')
    if(g)cover(g)
    else tick()
  })
  log('Overwatch',where(p),s.stats.neutralized+' guards down')
  applyCommand(s,0,'reload',[])
}

function search(site,pair){
  let retry=s.time
  // Regroup cancels ongoing rescue orders. Wait for the medics first.
  until('Copy '+site.file,()=>site.done&&!s.friendlies.some(downed),()=>{
    // A casualty can miss the last waypoint while their partner arrives.
    if(pair&&s.time>=retry&&!site.search&&!s.friendlies.some(downed)&&s.teams[0][pair-1].mode==='recon'){
      if(s.squads[0].slice(2*pair-2,2*pair).some(u=>u.dead)){
        pair=3-pair
        assert(s.squads[0].slice(2*pair-2,2*pair).every(u=>u.hp),'No intact pair')
      }
      retry=s.time+2
      order(pair,'recon',site)
      order(pair,'moveRoute')
    }
    if(!pair&&s.nextInteraction(0)?.action==='intel')applyCommand(s,0,'interact',[])
    if(site.search)assert.equal(site.search.pair,pair?pair-1:null)
    const g=target(75,'watch')
    if(g)cover(g)
    else tick()
  })
  log(site.name,site.file+' copied by '+(pair?'Recon pair '+pair:'the leader and a teammate'))
  order(0,'follow')
  applyCommand(s,0,'reload',[])
}

log(s.map.name,LEVELS[difficulty])
// Break through West Camp and sweep the road behind the pass.
order(0,'silent')
walk(-24,297)
// On Regular and Veteran, engage the lookouts before reaching the firing line.
walk(-33,278,difficulty==='scout'?55:75)
overwatch()
order(0,'free')
walk(-32,260)
walk(-45,237)
overwatch()
walk(-47,211)
walk(-48,191)
walk(-48,173)
overwatch()
walk(-46,155)
walk(-27,147)
walk(-20,133)
overwatch()
walk(-26,119)
overwatch()
walk(-26,104)
walk(-27,85)
walk(-19,77)
overwatch()

// Execute a staged search and watch order from the loading wall.
walk(-31,60)
walk(-37,41)
overwatch()
walk(-47,21)
until('Regroup',()=>s.friendlies.every(u=>u.hp&&dist(u,p)<12),()=>tick())
order(1,'recon',hacienda)
order(1,'moveRoute',null,'standby')
order(2,'watch',hacienda,'standby')
order(0,'go')
walk(-47,17)
search(hacienda,1)

// Cross the plaza. Send the second pair through the market ahead of us.
walk(-27,19)
walk(-24,-5)
walk(-3,-5)
walk(16,-7)
order(2,'push',mercado)
walk(31,-7,23)
walk(mercado.x,mercado.z,23)
search(mercado)

// Leave by the east door. Split the relay assault across both entrances.
walk(48,-25)
// Cover the loading alley while the rear pair exits. A patrol from the
// east road can wrap around the Mercado after the file is secure.
walk(49,-25)
overwatch()
walk(49,-30)
walk(31,-29)
walk(23,-40)
walk(11,-47)
walk(-6,-49)
order(1,'route',pos(-26,-58))
order(1,'recon',radio)
order(1,'moveRoute')
order(2,'push',pos(-25.5,-75))
walk(-25,-55)
walk(-29,-64)
walk(-24,-75)
search(radio,1)
assert(s.saved)

// Advance in line through both roadblocks and hold the northern LZ.
order(0,'line')
walk(-25,-81)
walk(-20,-85)
overwatch()
walk(0,-91)
walk(8,-101)
walk(7,-111)
walk(15,-122)
overwatch()
walk(-4,-148)
walk(-5,-173)
overwatch()
walk(8,-197)
walk(8,-221)
walk(7,-241)
overwatch()
// Cover the western fork before moving past the last checkpoint.
walk(-12,-261)
overwatch()
walk(-18,-284)
walk(-13,-303)
walk(2,-313)
walk(8,-319)
overwatch()
walk(s.extract.x,s.extract.z,75,'watch')
until('Extract',()=>s.status==='won',()=>tick())
for(const area of ['camp','plaza','exit'])assert(closeContacts.has(area),'Expected close combat at '+area)
assert(longest>150&&assisted>150,'Expected both snipers to connect across the valley')
log('Extracted',summary())
log('Longest shots',Math.round(longest)+' m leader,',Math.round(assisted)+' m squad')
log('Player kills',kills,'· Commands',s.stats.commands,'· Revives',s.stats.revives)
