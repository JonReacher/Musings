// Editable centres and the actual selected deployment use the same pins.
// The chart already carries its large-map translation. Keep pin sizes and
// hit tolerances in CSS pixels, also when zooming on a smaller field.
import {ALPHA,BRAVO,FOE,GOLD} from '../../ridgeline/src/cartography.js'
import {dist,TAU} from '../../ridgeline/src/world.js'

const ink='#0c1b19',highlight='#fffce0'
function tint(pin){
  return pin.focus.tab==='goal'?GOLD:pin.focus.tab==='enemy'?FOE:
    pin.id==='bravo'||pin.id==='rally'?BRAVO:ALPHA
}
function visible(panel,pin){
  const {draft:d}=panel,{focus:f}=d
  if(panel.resolved&&(!pin.resolved||pin.id==='bravo'&&!panel.coop))return false
  // Show only the active step's objectives while working on a stage.
  if(pin.focus.tab==='goal'&&['goal','stage'].includes(f.tab))return pin.focus.stage===f.stage
  return true
}
function projection(panel,view){
  if(view)return {c:view.ctx,project:p=>view.project(p),unit:1}
  const {chart}=panel.editor,{X}=chart.viewport??chart
  const unit=chart.canvas.width/chart.canvas.getBoundingClientRect().width
  return {c:chart.ctx,project:p=>({x:X(p.x)/unit,y:X(p.z)/unit}),unit}
}

export function pickOperation(panel,p){
  const {project}=projection(panel,panel.editor.view)
  const at=project(p)
  if(!at)return null
  let found=null,limit=14
  for(const pin of panel.pins){
    const center=project(pin.p)
    if(!center)continue
    const r=Math.hypot(center.x-at.x,center.y-at.y)
    if(r<=limit){limit=r;found=pin}
  }
  return found
}

export function overviewPoints(panel,point){
  for(const marker of panel.points){
    if(!visible(panel,marker)||marker.focus.tab==='enemy')continue
    const p=panel.resolved?marker.resolved:marker.area
    if(p)point(p.x,p.z,tint(marker),3)
  }
}

export function operationGuides(panel,view){
  const {editor:ed,draft:d,points,resolved}=panel
  const {drag}=ed
  if(!d.op)return
  const {c,project,unit}=projection(panel,view)
  panel.pins=[]
  c.save();c.scale(unit,unit)
  c.lineCap=c.lineJoin='round'
  function stroke(color,width,dash=[]){
    c.setLineDash(dash)
    c.lineWidth=width+2;c.strokeStyle='#06110eb8';c.stroke()
    c.lineWidth=width;c.strokeStyle=color;c.stroke()
    c.setLineDash([])
  }
  function path(samples,color,width,dash=[]){
    c.beginPath()
    let start=true
    for(const p of samples){
      const a=project(p)
      if(!a){start=true;continue}
      if(start)c.moveTo(a.x,a.y)
      else c.lineTo(a.x,a.y)
      start=false
    }
    stroke(color,width,dash)
  }
  function link(a,b,color,dash,weight=1.3){
    const n=view?Math.min(1000,Math.max(2,Math.ceil(dist(a,b)/2))):1
    path(Array.from({length:n+1},(_,i)=>({x:a.x+(b.x-a.x)*i/n,z:a.z+(b.z-a.z)*i/n})),color,weight,dash)
  }
  function ring(p,color,alt){
    // The form can contain a partially typed value while validation is
    // showing an error. Never size a temporary path from unbounded input.
    if(!Number.isFinite(p.radius)||p.radius<=0||p.radius>40)return
    const n=Math.max(32,Math.ceil(p.radius*2))
    path(Array.from({length:n+1},(_,i)=>({
      x:p.x+p.radius*Math.cos(i*TAU/n),z:p.z+p.radius*Math.sin(i*TAU/n)
    })),color,1.5,alt?[5,4]:[])
  }
  const marks=[],byId=new Map()
  for(const marker of points){
    if(!visible(panel,marker))continue
    for(const other of [false,true]){
      if(other&&(resolved||!marker.area.other))continue
      const target=other?marker.area.other:marker.area
      const selected=marker.area===d.zone&&(resolved||target===d.point)
      const p=selected&&drag?.type==='operation'?drag.to:resolved?marker.resolved:target
      if(!Number.isFinite(p?.x)||!Number.isFinite(p?.z)||
          Math.max(Math.abs(p.x),Math.abs(p.z))>ed.chart.bound-1)continue
      const active=selected||marker.focus.tab==='goal'&&marker.focus.stage===d.focus.stage&&d.focus.tab==='stage'
      const pin={...marker,other,selected,p,active,color:tint(marker)}
      marks.push(pin)
      if(!other)byId.set(pin.id,pin)
    }
  }
  marks.sort((a,b)=>Number(a.selected)-Number(b.selected))
  for(const pin of marks){
    const {id,p,focus:f,selected,color,other}=pin
    const paired=byId.get(id)
    if(other&&paired)link(paired.p,p,color,[2,6])
    if(f.end&&!other){
      const start=byId.get('p'+f.post+'at')
      if(start)link(start.p,p,color,[5,5],selected||start.selected?2:1.15)
    }
    if(pin.after&&!other){
      const start=byId.get('g'+f.stage+'-'+(pin.after-1))
      if(start)link(start.p,p,color,[8,5],1.8)
    }
    if(!resolved&&(pin.active||paired?.selected||pin.area===d.zone||f.tab==='starts'||f.tab==='goal'))
      ring(p,color,other)
  }
  for(const pin of marks){
    const {p,focus:f,code,selected,color,other}=pin
    const a=project(p)
    if(!a)continue
    panel.pins.push(pin)
    const enemy=f.tab==='enemy',end=enemy&&f.end
    const r=(end?5:enemy?8:11)+(selected?2:0)
    c.save();c.translate(a.x,a.y)
    if(enemy&&!end&&!d.op.posts[f.post].to){
      const angle=pin.facing*Math.PI/2+(view?.pose.yaw??0)
      c.save();c.rotate(Math.atan2(Math.sin(angle),Math.cos(angle)*Math.sin(view?.pose.tilt??Math.PI/2)))
      c.beginPath();c.moveTo(-4,-r-1);c.lineTo(0,-r-7);c.lineTo(4,-r-1)
      stroke(color,1.8);c.restore()
    }
    if(selected){
      c.beginPath();c.arc(0,0,r+4,0,TAU);stroke(highlight,1.6)
    }
    c.beginPath()
    if(pin.id==='exit'||pin.id==='rally')c.rect(-r,-r,2*r,2*r)
    else c.arc(0,0,r,0,TAU)
    c.fillStyle=selected?color:ink;c.fill()
    stroke(selected?highlight:color,1.6,other||pin.optional?[4,3]:[])
    if(!end){
      c.font=enemy?'600 11px Condensed':'600 14px Condensed'
      c.textAlign='center';c.textBaseline='middle'
      c.fillStyle=selected?ink:color;c.fillText(code,0,.5)
    }
    if(other||pin.coop){
      c.font='600 10px Condensed';c.textAlign='left';c.textBaseline='middle'
      const label=other?'ALT':'2P'
      c.lineWidth=3;c.strokeStyle=ink;c.strokeText(label,r,-r)
      c.fillStyle=color;c.fillText(label,r,-r)
    }
    c.restore()
  }
  if(ed.breakpoint){
    const a=project(ed.breakpoint)
    if(a){c.beginPath();c.arc(a.x,a.y,21,0,TAU);stroke('#ff735f',2.5,[6,4])}
  }
  c.restore()
}
