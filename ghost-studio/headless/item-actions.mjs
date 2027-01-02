import {materialOptions,materials,setCombatMaterial} from '../../ridgeline/src/combat-materials.js'
import {dist,fieldTypes,isSolid,item,mapBound,singles} from '../../ridgeline/src/world.js'
import {addTrail,editorFields,insertBend,maxRadius,move,place,remove} from '../../ridgeline/src/editor-state.js'
import {inspectSite,extendSpan,sitePlan,groundRisk} from '../src/sites.js'
import {populationBatch} from '../src/population.js'
import {assetStroke} from '../src/asset-brush.js'
import {duplicate} from '../src/editing.js'
import {change,choice,flag,index,line,number,xy} from './action-tools.mjs'

export const itemActions={
  'asset.inspect':{fields:['index','kind','at','r','s'],use:'Select an existing item by index or survey a proposed kind and [x,z] location. Includes door clearance, conflicts, grade and batch.'},
  'asset.material':{fields:['index','material'],use:'Override combat response on scenery. Use solid, glass, sheet, board or canvas, sparse, brush or dense for vegetation, or auto to restore defaults.'},
  'asset.place':{fields:['kind','at','r','s','to','material'],use:'Place a scenery object, marker, sentry or patrol. Use to for its second point.'},
  'asset.brush':{fields:['kind','mode','path','radius','spacing','r','s','snap'],use:'Paint or erase one type along [x,z] points. Defaults to paint, radius 8, spacing 4, quarter turn 0, scale 1 and snap on.'},
  'asset.duplicate':{fields:['index'],use:'Copy an object or patrol with an independent identity.'},
  'asset.move':{fields:['index','at','end'],use:'Move an actor or prop while preserving attachments. Set end for a patrol endpoint.'},
  'asset.remove':{fields:['index'],use:'Remove one object. Any unresolved shelter allocation remains a validation error.'},
  'asset.extend':{fields:['index','sign'],use:'Add a span of a fence, hedge, barrier or wall. Choose sign 1 or -1.'},
  'road.draw':{fields:['path','line','fromStart'],use:'Start a road with two or more points, or extend an existing line from either end.'},
  'road.bend':{fields:['line','segment','at'],use:'Insert a point before the node at segment index, starting at 1.'},
  'road.move':{fields:['line','node','at'],use:'Move one road node.'},
  'road.remove':{fields:['line','node'],use:'Remove a single node. Omit node to remove the whole road.'}
}
function road(map,a){
  const {path,line:i,fromStart=false,node,segment}=a
  const points=a.op==='road.draw'?line(map,path,i===undefined?2:1):null
  if(!points||i!==undefined)index(map.roads,i,'road')
  if(node!==undefined)index(map.roads[i],node,'node')
  return change(map,draft=>{
    if(points){
      flag(fromStart,'fromStart')
      if(i===undefined){
        addTrail(draft,points[0],points[1])
        for(let j=2;j<points.length;j++)addTrail(draft,points[j-1],points[j],draft.roads.length-1)
      }else for(const p of points){
        const end=draft.roads[i].at(fromStart?0:-1)
        if(dist(end,p)<1)throw Error('Choose an endpoint at least 1 m away.')
        addTrail(draft,end,p,i,fromStart)
      }
    }else if(a.op==='road.move'){
      index(draft.roads[i],node,'node')
      move(draft,{line:i,node},xy(map,a.at))
    }else if(a.op==='road.bend'){
      index(draft.roads[i],segment,'segment')
      insertBend(draft,{line:i,segment},xy(map,a.at))
    }else remove(draft,{line:i,node},node===undefined)
  })
}
function inspect(map,o,i){
  const {conflicts,...site}=inspectSite(map,o,i)
  const refs=o.forceId?map.forces?.groups.filter(g=>g.shelters?.some(s=>s.building===o.forceId)).map(g=>g.id):undefined
  const profiles=materialOptions(o.k,isSolid(o.k)).map(k=>[k,materials[k]])
  return {...site,materials:Object.fromEntries(profiles),conflicts:conflicts.map(q=>({index:q.index,kind:q.o.k,box:q.box})),
    risk:groundRisk(o,sitePlan(map).ground),item:editorFields('',o),batch:populationBatch(map,i),groups:refs}
}
export function itemAction(map,a,result){
  if(a.op.startsWith('road.'))return road(map,a)
  const {kind,op,index:i,r=0,s=1}=a
  if(i!==undefined||!['asset.inspect','asset.place','asset.brush'].includes(op))index(map.items,i,'item')
  if(op==='asset.material'){
    return change(map,draft=>setCombatMaterial(draft.items[i],a.material,isSolid(map.items[i].k)))
  }
  if(op==='asset.inspect'&&i!==undefined){
    if(['kind','at','r','s'].some(k=>Object.hasOwn(a,k)))throw Error('Select an item index or a proposed placement.')
    result.site=inspect(map,map.items[i],i)
    return map
  }
  if(i===undefined){
    if(typeof kind!=='string'||!Object.hasOwn(fieldTypes,kind)||kind==='road')throw Error('Choose an asset or marker.')
    number(r,0,3,'rotation',true)
    number(s,.5,2,'scale')
    if(kind==='jeep'&&s!==1)throw Error('Drivable jeeps require scale 1.')
  }
  if(op==='asset.inspect'||op==='asset.place'){
    const p=xy(map,a.at)
    if(op==='asset.inspect'){
      result.site=inspect(map,item(kind,p.x,p.z,r,s))
      return map
    }
    if(a.to!==undefined&&kind!=='patrol')throw Error('Only a patrol has an endpoint.')
    const end=a.to===undefined?undefined:xy(map,a.to)
    result.index=singles.includes(kind)?map.items.findIndex(o=>o.k===kind):map.items.length
    return change(map,draft=>{
      place(draft,kind,p,r,s,end)
      if(a.material!==undefined)setCombatMaterial(draft.items[result.index],a.material,isSolid(kind))
    })
  }
  if(op==='asset.brush'){
    const points=line(map,a.path)
    const stroke=assetStroke(map,{kind,rotation:r,scale:s,
      mode:choice(a.mode??'paint',['paint','erase'],'brush mode'),
      radius:number(a.radius??8,1,maxRadius(mapBound(map)),'brush radius'),
      spacing:number(a.spacing??4,1,20,'brush spacing'),snap:flag(a.snap??true,'snap')},points[0])
    for(const p of points.slice(1))stroke.stroke(p)
    result.changed=stroke.points.length
    result.items=stroke.points
    return change(map,draft=>stroke.apply(draft))
  }
  if(op==='asset.move'){
    const end=flag(a.end??false,'end')
    if(end&&!map.items[i].to)throw Error('Select a patrol to move its endpoint.')
    return change(map,draft=>move(draft,{index:i,end},xy(map,a.at)))
  }
  if(op==='asset.remove')return change(map,draft=>remove(draft,{index:i}))
  result.index=map.items.length
  if(op==='asset.extend')return change(map,draft=>extendSpan(draft,i,choice(a.sign,[-1,1],'direction')))
  return change(map,draft=>duplicate(draft,i))
}
