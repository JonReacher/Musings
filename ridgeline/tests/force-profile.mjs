// Run from the repository root with Node 24. No render, transport or AI
// substitutions. Measure game steps separately from wire codec costs.
import assert from 'node:assert/strict'
import {parseArgs} from 'node:util'
import {Mission} from '../src/sim.js'
import {DEFAULT_SQUAD} from '../src/kits.js'
import {Online,Replica} from '../src/network.js'
import {capacity} from '../src/forces/deployment.js'
import {forceBudget,MAX_SLOTS} from '../src/forces/format.js'
import {pressureTrial} from './force-pressure.mjs'

const {values}=parseArgs({options:{seconds:{type:'string',default:'120'}}})
const seconds=Number(values.seconds)
if(!Number.isInteger(seconds)||seconds<12||seconds>3600)throw Error('Use 12–3600 whole seconds.')
function summary(values){
  const n=values.length,round=x=>+x.toFixed(4)
  values.sort((a,b)=>a-b)
  const pct=f=>round(values[Math.ceil(n*f)-1])
  return n?{n,median:pct(.5),mean:round(values.reduce((a,b)=>a+b)/n),p95:pct(.95),p99:pct(.99),max:pct(1)}:{n}
}

function measure(dense){
  const {map,kits,seed}=pressureTrial(dense)
  const run=()=>new Mission(map,{coop:true,battleSeed:seed,selection:{index:0,seed},squads:[kits,DEFAULT_SQUAD]})
  const sim=run(),guest=new Replica(run()),d=sim.forces
  const net=new Online({sim}),budget=forceBudget(map)
  let raw,packed=0
  net.ack=0
  net.partner={open:true,inferno:true,send(s){raw=s}}
  assert.equal(sim.units.length,budget.slots+sim.friendlies.length+1)
  if(dense)assert.equal(budget.slots,MAX_SLOTS)
  sim.world.prepareSurfaces()
  const ticks=[],waves=[],encode=[],decode=[],wire=[],active=[],heated=[]
  const total=()=>d.groups.reduce((sum,p)=>sum+p.deployed,0)
  let last=total()
  for(let i=0;i<30*seconds&&sim.status==='live';i++){
    // After the opening shot, withdraw along two diverging paths and
    // crouch. Standing in the road ends the run in under 30 seconds.
    for(const [side,input] of sim.inputs.entries()){
      input.fire=!side&&i===6
      input.pitch=input.fire?.65:-.1
      input.sprint=i>20&&i<295
      input.crouch=i>=295
      input.z=+input.sprint
      if(i>20)input.yaw=side?Math.PI-.24:Math.PI+.24
    }
    const t=performance.now()
    sim.step(1/30)
    const dt=performance.now()-t
    ticks.push(dt)
    const deployed=total()
    if(deployed>last)waves.push(dt)
    assert(deployed>=last&&deployed-last<=2)
    last=deployed
    if(d.groups.filter(p=>p.pending).length>=2)heated.push(dt)
    const count=d.cap-capacity(sim)
    active.push(count)
    assert(count<=d.cap)
    for(const p of d.groups){
      assert(p.remaining>=0&&p.units.filter(u=>u.hp>0).length<=p.spec.cap)
      assert.equal(p.spec.reserve-p.remaining,p.deployed-p.starting)
    }
    if(i%2||sim.status!=='live'){
      raw=null
      const start=performance.now()
      net.sendState()
      const mid=performance.now()
      const packet=JSON.parse(raw)
      assert(guest.accept(packet),'Rejected state at tick '+i)
      decode.push(performance.now()-mid)
      encode.push(mid-start)
      assert(raw.length<=15900)
      wire.push(raw.length)
      if(packet.packed)packed++
      for(const u of sim.units){
        const replica=guest.sim.units[u.id]
        assert.equal(replica.hp,Math.round(u.hp))
        assert.equal(!!replica.waiting,!!u.waiting)
        assert.equal(replica.force?.spec.id,u.force?.spec.id)
      }
    }
    sim.events.length=0
  }
  assert(sim.stats.shots&&d.locals[0].remaining<d.locals[0].spec.reserve)
  assert(d.fields.every(p=>p.remaining<p.spec.reserve))
  if(dense)assert(active.includes(d.cap))
  return {trial:dense?'pressure':'example',seed,seconds:+sim.time.toFixed(3),status:sim.status,budget,
    active:summary(active),tickMs:summary(ticks),arrivalTickMs:summary(waves),concurrentQueueTickMs:summary(heated),
    sendMs:summary(encode),receiveMs:summary(decode),packetCharacters:summary(wire),packed,
    shots:sim.battlefield.stats.shots,losses:sim.battlefield.stats.losses,
    groups:d.groups.map(p=>({group:p.spec.id,deployed:p.deployed,waves:p.waves,remaining:p.remaining}))}
}
for(const dense of [false,true])console.log(JSON.stringify(measure(dense)))
