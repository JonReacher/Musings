import {TAU,bearing,clamp,dist,dist2,point,rng} from './world.js'
import {GRAVITY} from './trajectory.js'
import {up} from './combat.js'
import {weaponFor} from './kits.js'
import {spatial} from './weapon-feedback.js'
import {blastScale} from './effect-catalog.js'

// Original mono transients. Sound.sample builds each once, then uses the same
// pooled channels, priority rules, spatial tracking and limiter as the rifles.
const rate=22050
function render(duration,draw){
  return ctx=>{
    const buffer=ctx.createBuffer(1,Math.ceil(rate*duration),rate)
    const data=buffer.getChannelData(0)
    draw(data,rng(7957+data.length))
    let peak=.001
    for(let i=0;i<data.length;i++){
      data[i]*=Math.min(1,i/13,(data.length-i-1)/128)
      peak=Math.max(peak,Math.abs(data[i]))
    }
    for(let i=0;i<data.length;i++)data[i]*=.94/peak
    return buffer
  }
}
const whistleDuration=.63
const whistle=render(whistleDuration,(out,random)=>{
  let phase=0,drift=0,hiss=0
  for(let i=0;i<out.length;i++){
    const t=i/out.length,n=2*random()-1
    drift+=.012*(n-drift)
    hiss+=.45*(n-hiss)
    phase+=TAU/rate*(1550-730*t*t+180*drift+19*Math.sin(52*t))
    out[i]=Math.min(1,t*7)*(1-t**19)*((.12+.48*t)*Math.sin(phase)+
      .13*Math.sin(1.935*phase)+hiss*(.08+.91*t*t))
  }
})
// A short overpressure spike, falling bore resonance and a turbulent
// tail. Use lower, slower bands for the broad return from distant guns.
const cannon=render(.95,(out,random)=>{
  let body=0,air=0
  for(let i=0;i<out.length;i++){
    const t=i/rate,n=2*random()-1
    body+=.034*(n-body);air+=.47*(n-air)
    const pressure=Math.sin(TAU*(45*t+2.27*(1-Math.exp(-71*t))))
    out[i]=Math.tanh(1.1*pressure*Math.exp(-12*t)+
      3.3*body*Math.exp(-5.7*t)+1.45*air*Math.exp(-35*t)+n*Math.exp(-270*t))
  }
})
const rumble=render(2.16,(out,random)=>{
  let low=0,roll=0,dc=0
  for(let i=0;i<out.length;i++){
    const t=i/rate
    low+=.058*(random()*2-1-low);roll+=.032*(low-roll);dc+=.008*(roll-dc)
    const envelope=Math.exp(-t*2.05)*Math.min(1,t*26)*(1+.27*Math.sin(21*t)+.2*Math.sin(33*t))
    out[i]=(roll-dc+.034*Math.sin(302*t+5*Math.sin(9*t)))*envelope
  }
})
const snap=render(.125,(out,random)=>{
  let air=0
  for(let i=0;i<out.length;i++){
    const t=i/rate,n=2*random()-1
    air+=.24*(n-air)
    // The compression and rarefaction fronts precede the slipstream.
    const shock=t<.0019?1-2*t/.0019:0
    out[i]=shock+(n-air)*.49*Math.exp(-105*t)+air*.81*Math.exp(-29*t)
  }
})
const debris=render(.51,(out,random)=>{
  for(let hit=0;hit<9;hit++){
    const at=Math.floor((hit*hit*.005+.014*random())*rate)
    const hz=920+random()*3030,level=(.55+.45*random())/(1+.22*hit)
    for(let i=at;i<Math.min(out.length,at+2400);i++){
      const t=(i-at)/rate,phase=TAU*hz*t
      out[i]+=level*Math.min(1,t*2200)*((random()*2-1)*Math.exp(-188*t)+
        (.29*Math.sin(phase)+.18*Math.sin(1.77*phase))*Math.exp(-53*t))
    }
  }
})
const slap=render(.414,(out,random)=>{
  // Clustered returns from opposing facades arrive after the close
  // recorded reflections in WeaponFeedback. Each bounce loses treble.
  for(const [at,level,band] of [[0,1,.59],[.042,.64,.34],[.121,.48,.27],[.194,.25,.18]]){
    let air=0,body=0
    for(let i=Math.floor(at*rate);i<out.length;i++){
      const t=i/rate-at
      air+=band*(random()*2-1-air);body+=.09*(air-body)
      out[i]+=level*(air*Math.exp(-57*t)+body*Math.exp(-16*t))
    }
  }
})

const layers={
  'audio.mortar':[whistle,.14,3],'audio.cannon':[cannon,.11,3],
  'audio.artillery':[rumble,.78,0],'audio.snap':[snap,.045,3],
  'audio.debris':[debris,.15,1],'audio.echo':[slap,.12,0]
}
const jitter=()=>.94+Math.random()*.12

export class OrdnanceAudio {
  constructor(sound){this.sound=sound;this.reset()}
  reset(){
    this.next={}
    this.flights=[]
    this.contactUntil=-1
    this.horizon=6
    this.walls=null
  }
  // Reuse the local reflection survey. When only remote shooters are
  // active, sample four cardinal directions once per listener position.
  reflection(world,p,returns){
    const y=up(p)
    if(!returns&&(!this.walls||dist2(this.walls,p)>9||Math.abs(y-this.walls.y)>.42)){
      returns=[]
      for(let i=0;i<4;i++){
        const heading=i*TAU/4,surface={}
        const t=world.trace(p,point(p,heading,36),y,y,0,false,false,surface)
        if(t>0&&t<=1&&['stone','metal','glass'].includes(surface.material)){
          returns.push({at:point(p,heading,t*36),d:t*36})
        }
      }
      returns.sort((a,b)=>a.d-b.d)
    }
    if(returns)this.walls={x:p.x,y,z:p.z,returns}
    return this.walls.returns.find(r=>r&&!r.wood&&Number.isFinite(r.d)&&r.d>0&&r.d<=36&&
      Number.isFinite(r.at?.x)&&Number.isFinite(r.at.z)&&dist2(p,r.at)<40**2)
  }
  trigger(id,e,sim,p){
    const sound=this.sound
    if(!sound.weaponsAudible||!Object.hasOwn(layers,id))return
    const now=sound.ctx.currentTime
    if(id==='audio.echo'||id==='audio.cannon')this.contactUntil=now+4
    if(now<this.next[id])return
    const [make,gap,priority]=layers[id],u=sim.units[e.id]
    const source=e.type==='impact'?e.end:e.type==='shot'?e.start??u:
      e.type==='tool'?u:Number.isFinite(e.x)?e:u
    if(!source||!Number.isFinite(source.x)||!Number.isFinite(source.z)||
       source.y!=null&&!Number.isFinite(source.y))return
    const world=sim.world
    if(id==='audio.echo'){
      if(u&&weaponFor(u).suppressed||dist2(p,source)>76**2)return
      // An explicit preview position acts as the reflecting wall.
      const wall=e.type==='shot'?this.reflection(world,p,u===p&&Array.isArray(e.returns)?e.returns:null):
        {at:source,d:dist(source,p)}
      if(!wall)return
      const loc=spatial(world,p,source,true)
      const path=wall.d+dist(wall.at,source)
      const pan=Math.sin(bearing(p,wall.at)-p.yaw)
      this.next[id]=now+gap
      return sound.sample(id,make,(loc.blocked?.073:.21)/(1+.026*path),
        {priority,rate:jitter(),delay:.031+path/343,pan,at:wall.at,cutoff:Math.min(loc.cutoff,4800)})
    }
    if(id==='audio.debris'&&(e.type==='impact'&&!e.solid||dist2(p,source)>36**2))return
    // A metal impact carries the hull index on the event, outside its
    // end point. Muzzle coordinates already identify their own emitter.
    const loc=spatial(world,p,source,id!=='audio.snap'&&!e.horizon,e.type==='impact'?e:source)
    const d=loc.distance,opts={...loc,priority,rate:jitter()}
    let gain
    switch(id){
      case 'audio.cannon':
        gain=.86/(1+.026*d)
        if(source===p){opts.pan=.035;opts.at=null}
        break
      case 'audio.artillery':
        opts.width=.49;opts.pan*=opts.width
        opts.delay+=.13
        opts.cutoff=Math.min(loc.cutoff,850/(1+d*.006))
        opts.rate*=e.horizon?.78:1.03
        gain=(e.horizon?.94:.54*blastScale(e.kind))/(1+d*.012)
        break
      case 'audio.mortar':
        opts.rate*=whistleDuration/clamp(e.remaining??whistleDuration,.26,.8)
        gain=(e.owner===p.id?.19:.38)/(1+d*.042)
        break
      case 'audio.snap':
        gain=.12+.45*clamp(1-d/2.8,0,1)
        opts.delay+=.002
        break
      case 'audio.debris':{
        const blast=e.type==='blast',soft=e.material==='dirt'||e.material==='wood'
        opts.delay+=blast?.145:.052
        opts.rate*=blast?.63:soft?.82:e.material==='glass'?1.29:1
        if(soft)opts.cutoff=Math.min(loc.cutoff,2300)
        gain=(blast?.49:soft?.14:.26)/(1+.095*d)
        break
      }
    }
    // Only the low artillery bed follows the director. Incoming whistles,
    // ballistic cracks and the direct report keep their usual warning level.
    if(id==='audio.artillery')gain*=clamp(sim.battlefield?.director?.audio??1,.35,1)
    this.next[id]=now+gap
    return sound.sample(id,make,gain*(loc.blocked?.44:1),opts)
  }
  // Host shells retain identity and velocity. Guest packets replace every
  // object and carry just owner and position, sometimes several flights
  // from one grenadier. Match by proximity before testing descent.
  track(sim,p){
    const flights=this.flights
    for(const f of flights)f.seen=false
    for(const s of sim.shells){
      if(s.kind!=='grenade')continue
      let f=flights.find(a=>a.shell===s)
      if(!f&&s.age==null){
        let best=26**2
        for(const a of flights)if(!a.seen&&a.owner===s.owner){
          const d=dist2(a,s)+(a.y-s.y)**2
          if(d<best){f=a;best=d}
        }
      }
      if(!f){f={owner:s.owner};flights.push(f)}
      f.seen=true
      if(!f.played){
        const vy=s.vy??(f.shell?(s.y-f.y)/Math.max(.01,sim.time-f.time):0)
        if(vy<-.65&&dist2(p,s)<84**2){
          const h=Math.max(0,s.y-sim.world.height(s.x,s.z))
          const remaining=(Math.sqrt(vy*vy+2*GRAVITY*h)+vy)/GRAVITY
          if(remaining<.82){
            f.played=true
            if(remaining>.1)this.trigger('audio.mortar',{...s,remaining},sim,p)
          }
        }
      }
      f.shell=s;f.time=sim.time;f.x=s.x;f.y=s.y;f.z=s.z
    }
    for(let i=flights.length-1;i>=0;i--)if(!flights[i].seen)flights.splice(i,1)
  }
  frame(sim,p,dt){
    if(!this.sound.weaponsAudible||sim.status!=='live')return
    if(sim.shells&&(sim.shells.length||this.flights.length))this.track(sim,p)
    // Distant fire is a soundscape only, gated by actual combat. No
    // shots, alerts or actors are injected into the authoritative mission.
    if(sim.map?.theater?.ambience===false||!sim.map?.battlefield&&!(sim.world.bound>=150))return
    if(!(sim.alertUntil>sim.time)&&this.sound.ctx.currentTime>this.contactUntil)return
    this.horizon-=dt*clamp(sim.battlefield?.director?.ambient??1,0,2)
    if(this.horizon<=0){
      this.horizon=12+Math.random()*13
      const at=point(p,Math.random()*TAU,175+Math.random()*80)
      this.trigger('audio.artillery',{...at,y:up(p)+24,horizon:true},sim,p)
    }
  }
}
