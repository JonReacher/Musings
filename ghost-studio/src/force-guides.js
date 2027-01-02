import {ALPHA,BRAVO,FOE,GOLD} from '../../ridgeline/src/cartography.js'
import {point,pos,size,TAU} from '../../ridgeline/src/world.js'
import {fieldPins} from './force-field.js'
import {projection} from './battle-guides.js'

const white='#fffce1',ink='#0b191b'
export function pins(g){
  const result=[{path:'area',p:g.area,label:'Sector',symbol:'◎'}]
  if(g.policy==='territorial'){
    result[0].label='Fighting area'
    for(const [key,title] of Object.entries(fieldPins))for(const [i,p] of g[key].entries())
      result.push({path:key+'.'+i,p,label:title+' '+(i+1),symbol:title[0]+(i+1)})
    return result
  }
  for(const [i,p] of g.posts.entries()){
    result.push({path:'posts.'+i,p,label:(p.to?'Patrol ':'Sentry ')+(i+1),symbol:(p.to?'P':'S')+(i+1)})
    if(p.to)result.push({path:'posts.'+i+'.to',p:p.to,label:'End '+(i+1),symbol:'E'+(i+1)})
  }
  return result
}
// Keep neighbouring routes in context without stacking labels over the
// selected group. The active tab determines which handles can be dragged.
function handle(panel,g,key){
  if(g!==panel.group)return false
  if(key==='area')return panel.tab==='setup'
  return panel.tab==='routes'&&panel.path===key
}
export function pickForce(panel,p){
  const {view}=panel.editor
  if(!p||view?.markers===false)return
  const {project}=projection(panel,view),a=project(p)
  if(!a)return
  let closest,best=15
  function test(p,data){
    const q=project(p)
    if(!q)return
    const d=Math.hypot(a.x-q.x,a.y-q.y)
    if(d<best){best=d;closest=data}
  }
  if(panel.tab==='shelters')for(const r of panel.rooms)test(r.o,{room:r.index})
  // The two sides can share a fighting area and tactical destinations.
  // Prefer the selected formation when their handles coincide.
  const groups=panel.layer.groups.map((g,index)=>({g,index})).sort((a,b)=>+(b.g===panel.group)-+(a.g===panel.group))
  for(const {g,index} of groups)for(const {p,path} of pins(g)){
    if(p.radius&&handle(panel,g,path))test(pos(p.x+p.radius,p.z),{index,path,resize:true})
    if(path==='area'&&g===panel.group&&panel.tab==='routes')continue
    test(p,{index,path})
  }
  return closest
}
export function forceGuides(panel,view){
  const {c,project,unit}=projection(panel,view)
  c.save();c.scale(unit,unit)
  c.textAlign='center';c.textBaseline='middle';c.font='bold 11px sans-serif'
  function path(points,color,width=1.5,dash=[],fill=false){
    c.beginPath()
    let connected=false,all=true
    for(const p of points){
      const a=project(p)
      if(!a){connected=false;all=false;continue}
      if(!connected)c.moveTo(a.x,a.y)
      else c.lineTo(a.x,a.y)
      connected=true
    }
    if(all&&fill){c.fillStyle=color+'1c';c.fill()}
    c.setLineDash(dash)
    c.strokeStyle='#071111ba';c.lineWidth=width+2;c.stroke()
    c.strokeStyle=color;c.lineWidth=width;c.stroke()
    c.setLineDash([])
  }
  const ring=(p,r,color,fill=false)=>path(Array.from({length:97},(_,i)=>point(p,TAU*i/96,r)),color,fill?2:1.25,fill?[]:[5,5],fill)
  function dot(p,color){
    const a=project(p)
    if(!a)return
    c.beginPath();c.arc(a.x,a.y,3.5,0,TAU)
    c.fillStyle=color;c.fill()
    c.strokeStyle=ink;c.lineWidth=1.5;c.stroke()
  }
  function label(p,text,color,active=false){
    const a=project(p)
    if(!a)return
    const w=Math.max(18,Math.ceil(c.measureText(text).width)+9)
    c.fillStyle=active?color:ink;c.strokeStyle=color;c.lineWidth=1.5
    c.fillRect(a.x-w/2,a.y-9,w,18);c.strokeRect(a.x-w/2,a.y-9,w,18)
    c.fillStyle=active?ink:color;c.fillText(text,a.x,a.y+.5)
  }
  for(const p of panel.editor.map.items){
    if(['alpha','bravo','extract','prisoner','guard','patrol'].includes(p.k))
      label(p,({alpha:'A',bravo:'B',extract:'E',prisoner:'VIP',guard:'S',patrol:'P'})[p.k],
        p.k==='guard'||p.k==='patrol'?FOE:BRAVO)
  }
  const zone=panel.editor.map.battlefield?.territory
  if(zone)ring(zone,zone.radius,white)
  const ordered=panel.layer.groups.filter(g=>g!==panel.group)
  if(panel.group)ordered.push(panel.group)
  for(const g of ordered){
    const active=g===panel.group,color=!g.enabled?'#99a9a7':g.faction==='friendly'?ALPHA:FOE
    c.globalAlpha=active?1:.65
    ring(g.area,g.area.radius,color,active)
    if(g.policy==='territorial'){
      if(active)ring(g.area,g.area.radius+g.setback,GOLD)
      for(const q of g.gates){
        ring(q,q.radius,color,true)
        if(g.route.length)path([q,g.route[0]],color,2)
        else for(const p of g.destinations)path([q,p],color,1.5,[5,4])
      }
      if(g.route.length){
        path(g.route,color,2)
        for(const p of g.destinations)path([g.route.at(-1),p],color,1.5,[5,4])
      }
      for(const q of g.destinations)ring(q,q.radius,color)
      if(active&&panel.tab==='support'){
        for(const [i,v] of (panel.scene.world.map.battlefield?.vehicles??[]).entries()){
          if(v.f!==+(g.faction==='enemy'))continue
          path([v.from,v.to],white,2,[4,4])
          label(v.from,'V'+(i+1),white,panel.links[i]===g.id)
        }
      }
    }else if(active){
      const probe=panel.probe??g.area
      ring(probe,g.response,GOLD)
      if(panel.probe)label(probe,'!',GOLD,true)
      for(const {index,o,id,capacity,exits,used} of panel.rooms){
        const count=g.shelters.find(s=>s.building===id)?.count??0
        if(!count&&panel.tab!=='shelters')continue
        const {w,d}=size(o),tint=used||!capacity||count>capacity?FOE:count?ALPHA:BRAVO
        path([[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([x,z])=>pos(o.x+x*w/2,o.z+z*d/2)),tint,2,[],true)
        for(const {door,exit} of exits)path([door,exit],white,3)
        label(o,count+'/'+capacity,tint,index===panel.room)
      }
    }
    for(const p of g.posts??[])path([p,p.to??point(p,p.r*Math.PI/2,3.5)],color,2,p.to?[4,3]:[])
    const markers=pins(g)
    if(active)markers.sort((a,b)=>+(a.path===panel.path)-+(b.path===panel.path))
    for(const {path:key,p,symbol} of markers){
      if(p.radius&&handle(panel,g,key))label(pos(p.x+p.radius,p.z),'↔',color,true)
      const show=key==='area'?panel.tab==='setup':['posts','routes'].includes(panel.tab)
      if(active&&show)label(p,key==='area'?g.name.slice(0,18):symbol,color,panel.path===key)
      else if(!active||panel.tab!=='shelters')dot(p,color)
    }
    c.globalAlpha=1
  }
  if(panel.problem)label(panel.problem,'!',GOLD,true)
  c.restore()
}
