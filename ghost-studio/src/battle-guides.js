import {ALPHA,BRAVO,FOE,GOLD} from '../../ridgeline/src/cartography.js'
import {dist,point,TAU} from '../../ridgeline/src/world.js'

const ink='#0b191b',bright='#fffce1'
const names={tank:'Tank',apc:'APC',heli:'Heli',mg:'MG',artillery:'Artillery',mortar:'Mortar',smoke:'Smoke',distant:'Distant',flare:'Flare'}

// Use CSS pixels even when the chart has a zoomed, translated viewport.
// The translation is already applied by Chart.draw and cancels in picking.
function projection(panel,view){
  if(view)return {c:view.ctx,project:p=>view.project(p),unit:1}
  const {chart}=panel.editor,{X}=chart.viewport??chart
  const unit=chart.canvas.width/(chart.canvas.getBoundingClientRect().width||chart.canvas.width)
  return {c:chart.ctx,project:p=>({x:X(p.x)/unit,y:X(p.z)/unit}),unit}
}

function handles(panel,project){
  const {battle,editor}=panel,pins=[]
  if(!battle)return pins
  const valid=p=>Number.isFinite(p?.x)&&Number.isFinite(p.z)&&Math.max(Math.abs(p.x),Math.abs(p.z))<editor.chart.bound
  for(const section of ['barrages','vehicles','points','bases']){
    const vehicles=section==='vehicles'
    for(const [index,o] of (battle[section]??[]).entries()){
      const active=panel.section===section&&index===panel.index
      const event=panel.section==='events'&&section==='points'&&battle.events?.[panel.index]?.point===index
      const color=vehicles?o?.f?FOE:ALPHA:section==='bases'?index?FOE:ALPHA:section==='points'?GOLD:BRAVO
      function handle(p,end){
        if(!valid(p))return
        const selected=event||active&&(!vehicles||end===!!panel.end)
        pins.push({p,a:project(p),o,section,index,end,color,active:active||event,selected})
      }
      if(vehicles){handle(o?.from,false);handle(o?.to,true)}
      else handle(o,false)
    }
  }
  return pins.sort((a,b)=>Number(a.active)-Number(b.active)||Number(a.selected)-Number(b.selected))
}

export function pickBattle(panel,p){
  const {view}=panel.editor
  if(!p||!panel.battle||view?.markers===false)return null
  const {project}=projection(panel,view),at=project(p)
  if(!at)return null
  let found=null,best=Infinity
  for(const {section,index,end,a} of handles(panel,project)){
    if(!a)continue
    const d=Math.hypot(a.x-at.x,a.y-at.y)
    if(d<=(end?10:14)&&d<=best){
      found={section,index,end}
      best=d
    }
  }
  return found
}

export function battleGuides(panel,view){
  if(!panel.battle)return
  const {c,project,unit}=projection(panel,view),pins=handles(panel,project)
  c.save();c.scale(unit,unit)
  c.lineCap=c.lineJoin='round'
  function stroke(color,width,dash=[]){
    c.setLineDash(dash)
    c.strokeStyle='#091411bf';c.lineWidth=width+2;c.stroke()
    c.strokeStyle=color;c.lineWidth=width;c.stroke()
    c.setLineDash([])
  }
  function line(path,color,w,dash,fill){
    c.beginPath()
    let previous=null
    for(const a of path){
      if(a){
        if(previous)c.lineTo(a.x,a.y)
        else c.moveTo(a.x,a.y)
      }
      previous=a
    }
    if(fill&&path.every(Boolean)){c.fillStyle=color+'25';c.fill()}
    stroke(color,w,dash)
  }
  function ring(p,r,color,active,dash){
    if(!Number.isFinite(r)||r<=0||r>100)return
    const n=view?Math.max(40,Math.ceil(r*2)):64
    line(Array.from({length:n+1},(_,i)=>project(point(p,TAU*i/n,r))),color,active?2:1.25,dash,active)
  }
  function route({p,o,index,color,active}){
    const end=pins.find(b=>b.section==='vehicles'&&b.index===index&&b.end)
    if(!end)return
    const gun=o.kind==='mg',air=o.kind==='heli'
    const n=view?Math.min(512,Math.max(2,Math.ceil(dist(p,end.p)/2))):2
    const path=Array.from({length:n+1},(_,i)=>project({x:p.x+(end.p.x-p.x)*i/n,z:p.z+(end.p.z-p.z)*i/n}))
    line(path,color,active?2.6:1.6,gun?[1.5,5]:air?[10,5]:[])
    // A mounted gun has a facing handle, never a movement corridor.
    const i=Math.floor(n/2),a=path[i],b=path[i+1]
    if(!a||!b)return
    c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(b.x-a.x,a.y-b.y))
    c.beginPath();c.moveTo(-5,4);c.lineTo(0,-4);c.lineTo(5,4)
    if(gun){c.moveTo(-5,-2);c.lineTo(0,-10);c.lineTo(5,-2)}
    stroke(color,2);c.restore()
  }
  // Dim other layers during a focused edit. On overview, keep route
  // arrows visible but reserve full salvo rings for the barrage tab.
  const overview=panel.section==='director'||panel.section==='events'
  for(const pin of pins){
    const {p,o,color,active,section,end}=pin
    c.globalAlpha=active?1:(overview||panel.section===section ? .8 : .34)
    if(section==='points')ring(p,o.radius,color,active,[])
    if(section==='vehicles'&&!end)route(pin)
    if(section==='barrages'&&panel.section==='barrages'){
      ring(p,o.spread,color,active,[6,5])
      if(active)ring(p,o.radius,bright,false,[1.5,4])
    }
  }
  c.textAlign='center';c.textBaseline='middle'
  for(const {a,o,color,active,selected,section,index,end} of pins){
    if(!a)continue
    const objective=section==='points',base=section==='bases',battery=section==='barrages'
    const focus=panel.section===section||active,small=!focus&&!objective&&!base
    const r=end?5:small?6:10
    c.save();c.translate(a.x,a.y)
    c.globalAlpha=overview||focus?1:.67
    if(selected){
      c.beginPath();c.arc(0,0,r+5,0,TAU);stroke(bright,1.8)
    }
    c.beginPath()
    if(battery){
      c.moveTo(0,-r-2);c.lineTo(r+2,0);c.lineTo(0,r+2);c.lineTo(-r-2,0);c.closePath()
    }else if(base||end)c.rect(-r,-r,2*r,2*r)
    else c.arc(0,0,r,0,TAU)
    c.fillStyle=selected?color:ink;c.fill()
    stroke(selected?bright:color,1.6)
    if(!end){
      c.font=small?'600 10px Condensed':'600 14px Condensed'
      c.fillStyle=selected?ink:color
      c.fillText(base?index?'H':'F':objective?'ABC'[index]:index+1,0,.5)
    }
    const label=objective?o.name:base?index?'Hostile base':'Friendly base':
      end?o.kind==='mg'?'Facing':'Route end':names[o.kind]
    if(label&&(focus&&(!end||selected)||(objective||base)&&overview)){
      c.font='600 13px Condensed'
      const w=Math.ceil(c.measureText(label).width)+12
      const below=battery&&index%2===0||base&&index===0
      const y=below?28:-28
      c.fillStyle=ink;c.fillRect(-w/2,y-9,w,18)
      c.fillStyle=selected?bright:color;c.fillText(label,0,y+.5)
    }
    c.restore()
  }
  c.restore()
}
