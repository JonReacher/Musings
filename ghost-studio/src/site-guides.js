import {fieldTypes} from '../../ridgeline/src/world.js'
import {ALPHA,FOE,GOLD} from '../../ridgeline/src/cartography.js'
import {inspectSite} from './sites.js'

export function siteInfo(el,map,o,index){
  if(!el||!o?.k||!fieldTypes[o.k]?.[3]){
    if(el)el.hidden=true
    return null
  }
  const site=inspectSite(map,o,index)
  const {doors,conflicts,edge}=site
  const messages=[]
  if(edge)messages.push('Crosses map edge')
  if(conflicts.length)messages.push('Overlaps '+fieldTypes[conflicts[0].o.k][0]+(conflicts.length>1?' +'+(conflicts.length-1):''))
  const blocked=doors.find(d=>d.blocked),own=doors.filter(d=>!d.owner)
  if(blocked)messages.push(blocked.owner?'Blocks '+fieldTypes[blocked.owner][0]+' door':'Door approach blocked')
  if(own.length){
    const steep=own.some(d=>d.steep)
    const max=Math.ceil(Math.max(...own.map(d=>d.slope)))
    const note=steep?'Steep approach':own.length+' doors'
    messages.push(note+' · '+max+'° max')
  }
  const text=messages.join(' · ')
  el.hidden=!text
  if(el.textContent!==text)el.textContent=text
  el.dataset.state=edge||conflicts.length||blocked?'blocked':doors.some(d=>d.steep)?'steep':'clear'
  return site
}

// Project the same ground rectangles onto the chart and the camera. Split
// long edges in perspective so lanes follow the slope outside a terrace.
export function siteGuides(editor,view){
  const site=editor.site
  if(!site)return
  const c=view?.ctx??editor.chart.ctx,{X}=editor.chart.viewport??editor.chart
  const project=view?p=>view.project(p):p=>({x:X(p.x),y:X(p.z)})
  c.save()
  c.lineJoin='round'
  function outline(points,color,fill=false){
    const path=points.map(project)
    if(path.some(p=>!p))return
    c.beginPath()
    for(const p of path)c.lineTo(p.x,p.y)
    if(fill){c.closePath();c.fillStyle=color+'3c';c.fill()}
    c.strokeStyle='#07191dbb';c.lineWidth=view?3.5:5;c.stroke()
    c.strokeStyle=color;c.lineWidth=view?1.8:2.8;c.stroke()
  }
  function box({x,z,a,b},color){
    const path=[]
    const n=view?Math.max(1,Math.ceil(Math.max(a,b))):1
    for(const sign of [-1,1]){
      for(let i=0;i<n;i++)path.push({x:x+sign*a*(1-2*i/n),z:z+sign*b})
      for(let i=0;i<n;i++)path.push({x:x-sign*a,z:z+sign*b*(1-2*i/n)})
    }
    outline(path,color,true)
  }
  if(site.edge||site.conflicts.length)box(site.box,FOE)
  for(const q of site.conflicts)box(q.box,FOE)
  for(const lane of site.doors){
    const color=lane.blocked?FOE:lane.steep?GOLD:lane.owner?'#a6cffb':ALPHA
    box(lane,color)
    const {x,z,dx,dz}=lane
    const point=(u,v)=>({x:x+dx*u-dz*v,z:z+dz*u+dx*v})
    outline([point(-.55,.65),point(.25,0),point(-.55,-.65)],color)
  }
  c.restore()
}
