import {bearing,clamp,dist2,rng} from './world.js'
import {up} from './combat.js'
import {passWeight} from './suppression.js'
import {blastScale,budgets} from './effect-catalog.js'
import {NIGHT,THERMAL} from './vision.js'
import {emittingHull} from './inferno/hulls.js'

const fade=(age,duration)=>age<0||age>=duration?0:(1-age/duration)**2
const limit=x=>clamp(x,0,1)

// Local presentation only. A shot still travels exactly along sightAngles.
// Keep the strongest pressure front, the recent cracks and the weapon kick
// separate so rapid fire cannot keep restarting the ground tremor.
export class CombatFeedback {
  constructor(){
    this.grit=Array.from({length:budgets.grit},()=>({life:0}))
    this.reset()
  }
  reset(){
    this.shot=this.blast=this.pass=-Infinity
    this.pressure=this.suppression=this.glare=this.kick=0
    this.pan=this.ear=this.cursor=this.delay=0
    this.random=rng(719)
    for(const chip of this.grit)chip.born=-Infinity
    this.lastGrit=-Infinity
  }
  recoil(time,kick){
    this.shot=time
    this.kick=Math.min(2,kick)
  }
  scatter(time,pan,force){
    const draw=this.random
    for(let i=0;i<Math.round(22*force);i++){
      const chip=this.grit[this.cursor++%this.grit.length]
      chip.born=time+draw()*.09
      chip.x=.5+.27*pan+(draw()-.5)*.72
      chip.y=.55+draw()*.52
      chip.vx=(draw()-.5)*1.65-pan*.47
      chip.vy=-.58-draw()*1.78
      chip.dust=i%5===0
      chip.size=chip.dust?.09+.12*draw():.0014+.004*draw()
      chip.life=chip.dust?.83:.33+.34*draw()
      chip.opacity=(chip.dust?.32:.87)*Math.sqrt(force)
      this.lastGrit=Math.max(this.lastGrit,chip.born+chip.life)
    }
  }
  event(e,p,side,world,time,scale=1){
    if(e.type==='tool'&&e.id===p.id){
      if(e.kind==='rocket'||e.kind==='heavyrocket'||e.kind==='grenade')this.recoil(time,blastScale(e.kind)*1.65)
    }else if(e.type==='pass'&&e.id===p.id&&e.side===side){
      // Only the addressed listener gets a flinch. Accumulate a volley,
      // retaining the side of the latest pass and a hard contrast limit.
      const amount=e.weight??passWeight(dist2(e,p)+(e.y-up(p))**2)
      if(!amount||!scale)return
      this.suppression=Math.min(scale,amount*.62*scale+this.suppression*fade(time-this.pass,.68))
      this.ear=Math.sin(bearing(p,e)-p.yaw)
      this.pass=time
    }else if(e.type==='impact'&&e.solid&&dist2(p,e.end)<10){
      const d=Math.hypot(e.end.x-p.x,e.end.y-up(p),e.end.z-p.z)
      if(d<3)this.scatter(time,Math.sin(bearing(p,e.end)-p.yaw),.43*(1-d/3))
    }else if(e.type==='blast'){
      const s=blastScale(e.kind),y=up(p),d=Math.hypot(e.x-p.x,e.y-y,e.z-p.z)
      if(d>=36*s)return
      const angle=bearing(p,e)-p.yaw
      const blocked=d>1&&world.trace(p,e,y,e.y,0,false,true,null,emittingHull(world,e))<.99
      const force=limit(s*(1-d/(36*s))**2)*(blocked?.42:1)
      if(force<this.pressure*fade(time-this.blast,.9))return
      this.blast=time
      this.delay=d/343
      this.pan=Math.sin(angle)
      this.pressure=force
      this.glare=blocked?0:force*(.17+.83*Math.max(0,Math.cos(angle)))
      if(!blocked&&d<18*s)this.scatter(time+this.delay,this.pan,force)
    }
  }
  // Roll about the sight axis and compress the field of view. Lock camera
  // height during firing, aiming and magnification to avoid parallax.
  camera(cam,settings,time,locked){
    const scale=settings.motion?limit(settings.shake??1):0
    if(!scale)return 0
    const t=time-this.blast-this.delay,crack=time-this.pass,shot=time-this.shot
    const front=this.pressure*fade(t,.42),ground=this.pressure*fade(t,1.12)
    const flinch=this.suppression*fade(crack,.24),stock=this.kick*fade(shot,.15)
    if(!(ground||flinch||stock))return 0
    const heave=front?front*Math.cos(t*55):0
    const roll=heave*(.037*this.pan+.008)+(flinch?flinch*this.ear*.018*Math.cos(crack*43):0)
      +(stock?stock*.006*Math.cos(shot*42):0)+(ground?ground*.009*Math.sin(t*32):0)
    cam.rotation.z+=scale*(locked?.52:1)*roll
    if(ground&&!locked)cam.position.y+=scale*(heave*.039+ground*.026*Math.sin(t*32))
    return scale*(stock*.006+heave*.024+flinch*.009)
  }
  draw(c,w,h,time,settings,vision){
    const gain=limit(settings.combatEffects??1)
    const age=time-this.blast,t=time-this.pass
    const stress=this.suppression*fade(t,.68)
    const flash=this.glare*fade(age,.27),recover=this.glare*fade(age-.13,.83)
    if(!gain||!(stress||flash||recover||time<this.lastGrit))return
    c.save()
    // HUD and optics are drawn afterwards and remain legible.
    if(stress){
      const side=this.ear,g=c.createRadialGradient(w*.5,h*.5,h*.18,w*(.5-.18*side),h*.5,w*.6)
      g.addColorStop(0,'#080d1100');g.addColorStop(1,'#080d11')
      c.globalAlpha=gain*stress*.42;c.fillStyle=g;c.fillRect(0,0,w,h)
    }
    if(flash||recover){
      const exposure=.46*flash-.19*recover*limit((age-.13)/.15)
      c.globalAlpha=gain*Math.abs(exposure)
      c.fillStyle=exposure<0?'#100f13':vision===NIGHT?'#daffbf':vision===THERMAL?'#ffffff':'#fff4d6'
      c.fillRect(0,0,w,h)
    }
    if(time<this.lastGrit)for(const chip of this.grit){
      const u=time-chip.born
      if(u<0||u>=chip.life)continue
      const f=u/chip.life,r=h*chip.size*(1+f)
      const x=w*(chip.x+chip.vx*u),y=h*(chip.y+chip.vy*u+(chip.dust?.6:2.5)*u*u)
      if(x<-r||y<-r||x>w+r||y>h+r)continue
      c.globalAlpha=gain*chip.opacity*(1-f)
      if(chip.dust){
        const g=c.createRadialGradient(x,y,0,x,y,r)
        g.addColorStop(0,vision?'#a8aea5':'#d7bf96');g.addColorStop(1,'#d7bf9600')
        c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
      }else{
        c.fillStyle='#30271e';c.beginPath()
        c.moveTo(x,y-r);c.lineTo(x+r,y+r*.3);c.lineTo(x-chip.vx*r,y+r);c.fill()
      }
    }
    c.restore()
  }
}
