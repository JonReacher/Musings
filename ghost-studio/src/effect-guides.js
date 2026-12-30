import {ALPHA,BRAVO,FOE,GOLD} from '../../ridgeline/src/cartography.js'
import {dist,point,TAU} from '../../ridgeline/src/world.js'
import {effectById} from '../../ridgeline/src/studio-effects.js'

const ink='#0a191a',white='#fffde4'
const colors={Combat:FOE,Environment:GOLD,Atmosphere:ALPHA,Audio:BRAVO}
const positioned=p=>Number.isFinite(p?.x)&&Number.isFinite(p.z)&&p.mode!=='global'
const tint=p=>p.disabled?'#a2afad':colors[effectById(p.id)?.category]??ALPHA

// Both projections and hit tests operate in CSS pixels. Chart.draw has
// already translated the context for large maps. The same translation
// cancels out when comparing two projected points for picking.
function projection(editor,view){
  if(view)return {c:view.ctx,unit:1,project:p=>view.project(p)}
  const {chart}=editor,{X}=chart.viewport??chart
  const unit=chart.canvas.width/(chart.canvas.getBoundingClientRect().width||chart.canvas.width)
  return {c:chart.ctx,unit,project:p=>({x:X(p.x)/unit,y:X(p.z)/unit})}
}

export function pickEffect(panel,p){
  const {editor,cues,visible}=panel
  if(!visible||!p||editor.view?.markers===false)return null
  const {project}=projection(editor,editor.view),at=project(p)
  if(!at)return null
  let found=null,best=Infinity
  function test(o,index,end){
    const a=project(o)
    if(!a)return
    const d=Math.hypot(at.x-a.x,at.y-a.y)
    if(d<=(end?10:14)&&d<=best){
      found={index,end}
      best=d
    }
  }
  for(const [index,o] of cues.entries()){
    if(!positioned(o))continue
    test(o,index,false)
    if(o.mode==='path'&&positioned(o.to))test(o.to,index,true)
  }
  return found
}

export function effectGuides(panel,view){
  if(!panel.visible)return
  const {editor,cues,selected}=panel,{c,unit,project}=projection(editor,view)
  c.save();c.scale(unit,unit)
  c.lineCap=c.lineJoin='round'
  function stroke(color,w,dash=[]){
    c.setLineDash(dash)
    c.strokeStyle='#071111bb';c.lineWidth=w+2;c.stroke()
    c.strokeStyle=color;c.lineWidth=w;c.stroke()
    c.setLineDash([])
  }
  function line(path,color,w,dash,fill){
    c.beginPath()
    let prev=null
    for(const a of path){
      if(a){
        if(prev)c.lineTo(a.x,a.y)
        else c.moveTo(a.x,a.y)
      }
      prev=a
    }
    if(fill&&path.every(Boolean)){c.fillStyle=color+'1b';c.fill()}
    stroke(color,w,dash)
  }
  function ring(o,r,color,dash,active){
    if(!Number.isFinite(r)||r<=0||r>500)return
    const n=view?Math.min(300,Math.max(36,Math.ceil(r*2))):64
    const points=Array.from({length:n+1},(_,i)=>project(point(o,i*TAU/n,r)))
    line(points,color,active?1.8:1.15,dash,active)
  }
  function link(o,end,color,w,dash){
    const n=view?Math.min(512,Math.ceil(dist(o,end)/2)):1
    const positions=[project(o)]
    for(let i=1;i<n;i++)positions.push(project({x:o.x+(end.x-o.x)*i/n,z:o.z+(end.z-o.z)*i/n}))
    positions.push(project(end))
    line(positions,color,w,dash)
  }
  function mark(p,r,color,fill,square=false){
    c.beginPath()
    if(square)c.rect(p.x-r,p.y-r,2*r,2*r)
    else c.arc(p.x,p.y,r,0,TAU)
    if(fill){c.fillStyle=fill;c.fill()}
    stroke(color,1.55)
  }
  const pins=[]
  for(const [index,o] of cues.entries()){
    if(!positioned(o))continue
    const active=selected.has(index),color=tint(o),a=project(o)
    if(o.mode==='area')ring(o,o.spread,color,[6,5],active)
    if(o.radius)ring(o,o.radius,color,[],active)
    if(o.trigger?.kind==='enter')ring(o,o.trigger.radius,white,[1.5,5],active)
    if(o.mode==='path'&&positioned(o.to)){
      link(o,o.to,color,active?2.4:1.6,[7,4])
      // Path emitters span both ends, or use the midpoint for a single
      // instance. Keep the two drag targets visually distinct.
      if(active&&o.count>=1&&o.count<=12){
        for(let i=0;i<o.count;i++){
          const t=o.count===1?.5:i/(o.count-1)
          if(t===0||t===1)continue
          const sample=project({x:o.x+(o.to.x-o.x)*t,z:o.z+(o.to.z-o.z)*t})
          if(sample)mark(sample,3,color,ink)
        }
      }
      const b=project(o.to)
      if(b)mark(b,active?6:5,active?white:color,active?color:ink,true)
    }
    if(view&&o.height>0){
      const raised=view.project(o,view.height(o.x,o.z)+o.height)
      if(raised){
        line([a,raised],color,1.5,[3,4])
        mark(raised,4,color,white)
      }
    }
    if(!a)continue
    if(Number.isFinite(o.direction)){
      const yaw=o.direction*TAU/360
      const end=point(o,yaw,o.distance||5)
      if(o.distance)link(o,end,color,1.6,[2,4])
      const b=project(end)??project(point(o,yaw,1))
      if(b){
        c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(b.x-a.x,a.y-b.y))
        c.beginPath();c.moveTo(-5,-17);c.lineTo(0,-25);c.lineTo(5,-17);c.closePath()
        c.fillStyle=color;c.fill();stroke(color,1.4);c.restore()
      }
    }
    pins.push({a,index,active,color,o})
  }
  // Draw every handle after the guides. Selected sources stay legible
  // even where adjacent sites and stamp boundaries overlap.
  c.font='600 14px Condensed';c.textAlign='center';c.textBaseline='middle'
  pins.sort((a,b)=>Number(a.active)-Number(b.active))
  for(const {a,index,active,color,o} of pins){
    const attached=o.mode==='attached'
    if(active)mark(a,14,white,null,attached)
    mark(a,10,color,active?color:ink,attached)
    c.fillStyle=active?ink:color
    c.fillText(index+1,a.x,a.y+.5)
    if(o.disabled)line([{x:a.x-8,y:a.y+8},{x:a.x+8,y:a.y-8}],color,1.4)
  }
  c.restore()
}
