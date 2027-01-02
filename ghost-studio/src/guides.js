// Project editor-only handles onto the live camera. Nothing here is part of
// the exported geometry. Measurements and hit targets use CSS pixels.
import {Vector3} from 'three'
import {ALPHA,BRAVO,FOE,GOLD} from '../../ridgeline/src/cartography.js'
import {foundationLevel,isFoundation} from '../../ridgeline/src/foundations.js'
import {placement} from '../../ridgeline/src/grounding.js'
import {gridName,objectAt} from '../../ridgeline/src/editor-state.js'
import {actors,dist,fieldTypes,item,pos,singles,size,TAU} from '../../ridgeline/src/world.js'
import {EXFIL} from '../../ridgeline/src/sim.js'
import {siteGuides} from './site-guides.js'
import {effectGuides} from './effect-guides.js'
import {forceGuides} from './force-guides.js'
import {battleGuides} from './battle-guides.js'
import {brushGuides} from './asset-controls.js'
import {overviewPoints} from './operation-guides.js'

const colors={alpha:ALPHA,bravo:BRAVO,prisoner:GOLD,extract:ALPHA,guard:FOE,patrol:FOE}
const names={alpha:'ALPHA',bravo:'BRAVO',prisoner:'PRISONER',extract:'EXTRACT'}
const ink='#101b1a'
const loop=[[-1,-1],[1,-1],[1,1],[-1,1]]

export function guides(view,ed){
  const c=view.ctx,{sel,tool}=ed,map=ed.missionPanel?.preview??ed.map,chosen=objectAt(map,sel),{bound}=view
  const drag=ed.drag?.type==='move'&&ed.drag.moved?ed.drag:null
  const placing=tool!=='select'&&tool!=='erase'&&!ed.assetBrush
  const p=drag?drag.to:ed.cursor&&placing?ed.snapPoint(ed.cursor):ed.cursor
  const preview=drag&&chosen?.k&&!sel.end?{...chosen,...p}:p&&placing?item(tool,p.x,p.z,ed.rotation,ed.scale):null
  ed.groundInfo(preview||chosen)
  const hovered=!ed.drag&&ed.cursor?.picked
  view.pins=[]
  const readout=document.getElementById('ed-pos')
  const report=p?`${gridName(p,bound)}   ${+p.x.toFixed(1)} / ${+p.z.toFixed(1)} m   ↑ ${+view.height(p.x,p.z).toFixed(2)} m`:`${2*bound} × ${2*bound} m`
  if(readout.textContent!==report)readout.textContent=report
  c.save()
  c.lineJoin='round';c.lineCap='round'
  function stroke(color,width=1.6,dash=[]){
    c.setLineDash(dash)
    c.strokeStyle='#06110e99';c.lineWidth=width+1.8;c.stroke()
    c.strokeStyle=color;c.lineWidth=width;c.stroke()
    c.setLineDash([])
  }
  function line(points,color,width=1.5,dash=[],fill=null){
    c.beginPath()
    let start=true
    for(const a of points){
      if(!a){start=true;continue}
      if(start)c.moveTo(a.x,a.y)
      else c.lineTo(a.x,a.y)
      start=false
    }
    if(fill&&points.every(Boolean)){c.fillStyle=fill;c.fill()}
    stroke(color,width,dash)
  }
  function path(points,color,width,dash){
    const samples=[]
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],steps=Math.max(1,Math.ceil(dist(a,b)/2))
      for(let j=0;j<steps;j++)samples.push(view.project(pos(a.x+(b.x-a.x)*j/steps,a.z+(b.z-a.z)*j/steps)))
    }
    samples.push(view.project(points.at(-1)))
    line(samples,color,width,dash)
  }
  function dot(a,color,r=4,fill=ink){
    if(!a)return
    c.beginPath();c.arc(a.x,a.y,r,0,TAU)
    c.fillStyle=fill;c.fill();stroke(color,1.6)
  }
  function pin(a,sel,r,required=false){
    if(a&&sel.index!==-1)view.pins.push({left:a.x-r,right:a.x+r,top:a.y-r,bottom:a.y+r,sel,required})
  }
  function ring(o,r,color){
    const points=Array.from({length:41},(_,i)=>view.project(pos(o.x+r*Math.cos(i*TAU/40),o.z+r*Math.sin(i*TAU/40))))
    line(points,color,1.5,[],color+'20')
  }
  function flag(o,index,label=names[o.k],color=colors[o.k]){
    const a=view.project(o)
    if(!a)return
    const active=sel?.index===index||hovered?.index===index
    if(o.k==='extract')ring(o,EXFIL,color)
    c.font='600 13px Condensed';c.textBaseline='middle';c.textAlign='center'
    const w=Math.ceil(c.measureText(label).width)+15,x=Math.round(a.x-w/2),y=Math.round(a.y-37)
    line([a,{x:a.x,y:y+19}],color)
    dot(a,color,3,active?color:ink)
    c.fillStyle=active?color:'#0b1818ee';c.fillRect(x,y,w,20)
    c.strokeStyle=color;c.lineWidth=1.25;c.strokeRect(x+.5,y+.5,w-1,19)
    c.fillStyle=active?ink:color;c.fillText(label,x+w/2,y+10)
    view.pins.push({left:x,right:x+w,top:y,bottom:y+20,sel:{index},required:true})
    pin(a,{index},8,true)
  }
  function guard(o,index){
    const a=view.project(o)
    const active=sel?.index===index||hovered?.index===index
    const color=active?GOLD:FOE
    if(o.to){
      path([o,o.to],color,1.25,[4,5])
      const end=view.project(o.to)
      dot(end,color,active?5:3);pin(end,{index,end:true},7)
    }
    if(!a)return
    const dir=o.to?Math.atan2(o.to.x-o.x,o.z-o.to.z):o.r*Math.PI/2
    const angle=dir+view.pose.yaw
    c.save();c.translate(a.x,a.y)
    c.rotate(Math.atan2(Math.sin(angle),Math.cos(angle)*Math.sin(view.pose.tilt)))
    c.beginPath();c.moveTo(0,-8);c.lineTo(6,6);c.lineTo(0,4);c.lineTo(-6,6);c.closePath()
    c.fillStyle=color;c.fill()
    c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();c.restore()
    pin(a,{index},9)
  }
  function footprint(o,color,dash=[]){
    if(!o?.k)return
    if(actors.includes(o.k)){
      guard(o,-1)
      if(!o.to){
        const yaw=o.r*TAU/4
        path([o,pos(o.x+Math.sin(yaw)*6,o.z-Math.cos(yaw)*6)],color,2)
      }
      return
    }
    if(singles.includes(o.k)||o.k==='road'){
      if(o.k==='extract')ring(o,EXFIL,color)
      dot(view.project(o),color,6)
      return
    }
    const {w,d,h}=size(o),ground=view.surface.meshGround
    const fit=placement(o,ground)
    let y=fit.y
    // Preview the new level without mutating the scene or using the pad
    // the user is dragging away from.
    if(o===preview&&isFoundation(o.k)){
      const terrain=view.surface.terrain
      const items=drag?map.items.map(q=>q===chosen?o:q):[...map.items,o]
      y=foundationLevel(terrain.base??terrain,items,o)
    }
    const span=o.k==='wall'||o.k==='adobe'||o.k==='fence'
    function corners(top){
      return loop.map(([x,z])=>{
        if(fit.matrix){
          const [,width,depth,height]=fieldTypes[o.k]
          const q=new Vector3(x*width/2,top?height:0,z*depth/2).applyMatrix4(fit.matrix)
          return view.project(q,q.y)
        }
        const q=pos(o.x+x*w/2,o.z+z*d/2)
        return view.project(q,(span?ground(q.x,q.z):y)+(top?h:0))
      })
    }
    const base=corners(false),top=corners(true)
    line([...base,base[0]],color,1.7,dash,color+'2a')
    if(h>0){
      line([...top,top[0]],color,1.25,dash)
      for(let j=0;j<4;j++)line([base[j],top[j]],color,1,dash)
    }
    if(fit.skirt)for(const [i,[x,z]] of loop.entries()){
      const q=pos(o.x+x*w/2,o.z+z*d/2)
      line([base[i],view.project(q,ground(q.x,q.z))],color,1,dash)
    }
    dot(view.project(o,y),color,3)
  }

  if(view.markers&&!view.pose.aim){
    const rim=loop.map(([x,z])=>pos(x*bound,z*bound))
    path([...rim,rim[0]],'#ffcf80a8',1.4,[8,7])
  }
  if(ed.forcePanel){
    if(view.markers)forceGuides(ed.forcePanel,view)
    c.restore()
    return
  }
  if(ed.battlePanel){
    if(view.markers)battleGuides(ed.battlePanel,view)
    c.restore()
    return
  }
  if(ed.fxPanel){
    if(view.markers)effectGuides(ed.fxPanel,view)
    c.restore()
    return
  }
  if(ed.operationPanel?.draft.op){
    if(view.markers)ed.operationPanel.draw(view)
    else ed.operationPanel.pins=[]
    c.restore()
    return
  }
  if(sel?.line!=null){
    const road=map.roads[sel.line]
    path(road,GOLD,2.5)
    if(sel.segment!=null)path(road.slice(sel.segment-1,sel.segment+1),'#ffffff',2.8)
    for(const [node,q] of road.entries()){
      const a=view.project(q)
      dot(a,GOLD,5,node===sel.node?GOLD:ink);pin(a,{line:sel.line,node},8)
    }
    if(drag)path([road[sel.node-1],p,road[sel.node+1]].filter(Boolean),'#fff',2,[5,3])
  }
  if(view.markers){
    for(const [i,o] of map.items.entries())if(actors.includes(o.k))guard(o,i)
    for(const [i,o] of map.items.entries())if(singles.includes(o.k)){
      if(map.collectIntel&&o.k==='prisoner')flag(o,i,'RESCUE ONLY','#9baba8')
      else flag(o,i)
    }
    if(map.collectIntel)for(const site of map.intel){
      path([map.items[site.index],site],GOLD,2)
      flag(site,site.index,site.code+' · '+site.file.toUpperCase(),GOLD)
    }
  }
  if(hovered&&hovered.index!==sel?.index){
    const o=objectAt(map,hovered)
    if(o&&fieldTypes[o.k][3])footprint(o,tool==='erase'?FOE:'#d4f2ee',[4,4])
  }
  if(chosen?.k)footprint(chosen,GOLD)
  if(ed.draft){
    dot(view.project(ed.draft),GOLD)
    if(p)path([ed.draft,p],GOLD,1.8,[4,4])
  }
  if(drag&&chosen?.to)path([sel.end?chosen:chosen.to,p],GOLD,2,[4,4])
  if(preview)footprint(preview,drag?'#ffffff':GOLD,[5,4])
  if(ed.assetBrush)brushGuides(ed,view)
  else siteGuides(ed,view)
  const area=ed.population?.settings
  if(area&&!area.whole&&view.markers&&Math.max(Math.abs(area.x),Math.abs(area.z),area.radius)<=bound&&area.radius>0){
    const n=Math.min(1024,Math.max(64,Math.ceil(area.radius*2)))
    line(Array.from({length:n+1},(_,i)=>view.project(pos(
      area.x+Math.cos(i*TAU/n)*area.radius,area.z+Math.sin(i*TAU/n)*area.radius))),ALPHA,1.6,[7,5])
  }
  if(ed.drag?.type==='brush'&&ed.drag.points)for(const point of ed.drag.points)dot(view.project(point),ALPHA)
  if(ed.breakpoint)dot(view.project(ed.breakpoint),FOE,14,'#ef563639')
  c.restore()
}

// North-up overview reuses the Chart's landscape. The outline estimates the
// visible area by intersecting the camera corners with the focus plane.
export function overview(view,c){
  const {camera,editor,pose,ray,bound}=view
  c.save()
  const scale=c.canvas.width/(2*bound),symbol=editor.chart.wide?bound/80:1
  c.scale(scale,scale);c.translate(bound,bound)
  c.drawImage(editor.chart.base,-bound,-bound,bound*2,bound*2)
  if(editor.population){
    c.fillStyle=ALPHA
    for(const o of editor.population.result.items)c.fillRect(o.x-symbol,o.z-symbol,2*symbol,2*symbol)
  }
  c.beginPath()
  const y=view.height(pose.x,pose.z)-camera.position.y
  for(const [x,v] of loop){
    ray.setFromCamera({x,y:v},camera)
    const d=ray.ray.direction,t=d.y<0?Math.min(y/d.y,800):800
    c.lineTo(camera.position.x+t*d.x,camera.position.z+t*d.z)
  }
  c.closePath()
  c.fillStyle='#ffcc7040';c.fill()
  c.strokeStyle='#ffce86';c.lineWidth=1.65*symbol;c.stroke()
  function point(x,z,color,r){
    c.beginPath();c.arc(x,z,r*symbol,0,TAU)
    c.fillStyle=color;c.fill()
    c.lineWidth=1.8*symbol;c.strokeStyle=ink;c.stroke()
  }
  const map=editor.missionPanel?.preview??editor.map
  if(editor.operationPanel?.draft.op)overviewPoints(editor.operationPanel,point)
  else{
    for(const o of map.items)if(singles.includes(o.k)&&!(map.collectIntel&&o.k==='prisoner'))point(o.x,o.z,colors[o.k],3.5)
    if(map.collectIntel)for(const site of map.intel)point(site.x,site.z,GOLD,3.5)
  }
  c.translate(pose.x,pose.z);c.rotate(-pose.yaw);c.scale(symbol,symbol)
  c.beginPath();c.moveTo(0,-11);c.lineTo(7,6);c.lineTo(0,3);c.lineTo(-7,6);c.closePath()
  c.lineJoin='round';c.lineWidth=4;c.stroke()
  c.fillStyle='#fff6df';c.fill()
  c.restore()
}
