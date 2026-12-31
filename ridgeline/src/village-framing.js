import {BoxGeometry,Matrix4,Quaternion,Vector3} from 'three'

// Read only the original winding. Weld by position across UV seams and
// hard normals before looking for the exposed edges of the cut sheets.
const tolerance=.002 // the bake rounds each coordinate to a millimetre
function boundary(g){
  const positions=g.attributes.position,indices=g.index.array
  const points=[],ids=new Map(),weld=[],edges=new Map()
  for(let i=0;i<positions.count/2;i++){
    const p=new Vector3().fromBufferAttribute(positions,i),key=p.toArray().join()
    if(!ids.has(key))ids.set(key,i)
    weld.push(ids.get(key))
    points.push(p)
  }
  function edge(i,j,k){
    const key=Math.min(i,j)*points.length+Math.max(i,j)
    if(!edges.delete(key)){
      const a=points[i],b=points[j]
      edges.set(key,{a,b,c:points[k],length:a.distanceTo(b)})
    }
  }
  const delta=new Vector3(),side=new Vector3()
  for(let t=0;t<indices.length/2;t+=3){
    const i=weld[indices[t]],j=weld[indices[t+1]],k=weld[indices[t+2]]
    if(delta.subVectors(points[j],points[i]).cross(side.subVectors(points[k],points[i])).lengthSq()<1e-12)continue
    edge(i,j,k);edge(j,k,i);edge(k,i,j)
  }

  // Door cuts often leave a single long edge opposite several short ones.
  // Cancel overlapping spans, then join the fragments of each jamb or
  // lintel. Use the longest segment as the reference for sloping eaves.
  const lines=[]
  for(const {a,b,c,length} of [...edges.values()].sort((a,b)=>b.length-a.length)){
    const line=lines.find(({start,axis})=>delta.subVectors(a,start).cross(axis).lengthSq()<tolerance**2&&
      delta.subVectors(b,start).cross(axis).lengthSq()<tolerance**2)
    if(line)line.ends.push(a,b)
    else if(length>tolerance)lines.push({start:a,axis:new Vector3().subVectors(b,a).normalize(),c,ends:[a,b]})
  }
  const runs=[]
  for(const {axis,c,ends} of lines){
    ends.sort((a,b)=>a.dot(axis)-b.dot(axis))
    const cuts=[]
    for(const p of ends){
      if(cuts.length&&p.distanceTo(cuts.at(-1))<tolerance)cuts.pop()
      else cuts.push(p)
    }
    for(let i=0;i<cuts.length;i+=2){
      const a=cuts[i],b=cuts[i+1],inside=new Vector3().subVectors(c,a)
      inside.addScaledVector(axis,-inside.dot(axis))
      const breadth=inside.length()
      runs.push({a,b,axis,inside:inside.normalize(),breadth,length:a.distanceTo(b)})
    }
  }
  return runs
}

// Sample individual weathered boards on the right of the timber atlas.
// Local Y follows the grain, including on the pitched roofs.
const board=new BoxGeometry()
const {uv,normal}=board.attributes
for(let i=0;i<uv.count;i++){
  const start=normal.getX(i)?.865:.908
  uv.setXY(i,start+.03*uv.getX(i),.05+(normal.getY(i)?.04:.88)*uv.getY(i))
}

function batten({a,b,axis,inside,length},width,depth,lap=0,deck=false){
  const out=new Vector3().crossVectors(inside,axis)
  const rotation=new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(inside,axis,out))
  const center=new Vector3().lerpVectors(a,b,.5).addScaledVector(inside,width/2-.005)
  if(deck)center.addScaledVector(out,-Math.sign(out.y)*(depth/2+.001))
  const tint=Math.abs(axis.y)>.95?0xc9b99f:0xdecdb6
  return [board,center.x,center.y,center.z,width,length+2*lap,depth,tint,0,0,0,rotation]
}

function frame(g,page){
  const runs=boundary(g)
  if(runs.length===4&&g.index.count===12){
    const longest=runs[0]
    // A narrow sheet is itself an awning post or a fascia. Give it one
    // full timber section instead of two parallel strips.
    if(longest.breadth<.24)return [batten(longest,longest.breadth+.01,.09)]
    // Place the edging under the planked walkways. This also closes the
    // short exposed ends where a wide landing meets a narrow ramp.
    if(page===1&&Math.abs(new Vector3().crossVectors(longest.inside,longest.axis).y)>.7){
      return runs.map(edge=>batten(edge,.08,.095,0,true))
    }
  }
  const trim=[]
  for(const edge of runs){
    const {a,b,axis,length}=edge
    // Keep short bends in tall fence panels, but skip small hardware
    // and the foot of walls already meeting the street.
    if(length<.32){
      const joins=p=>runs.some(r=>r.length>=.32&&(r.a===p||r.b===p)&&Math.abs(r.axis.dot(axis))>.25)
      if(!joins(a)||!joins(b))continue
    }
    if(Math.max(a.y,b.y)<=.1&&Math.abs(a.y-b.y)<.01)continue
    const post=Math.abs(axis.y)>.95
    // A lintel spans the full width of both jambs. On a free-standing
    // panel the uprights sit inside the ends, so the cap finishes flush.
    const jamb=!post&&runs.some(r=>Math.abs(r.axis.y)>.95&&
      ((r.a===a||r.b===a)&&r.inside.dot(axis)<-.9||(r.a===b||r.b===b)&&r.inside.dot(axis)>.9))
    trim.push(batten(edge,.08,post?.091:.098,post?0:jamb?.077:.006))
  }
  return trim
}

// All placements of a house use the same local geometry. Leave the
// movement and projectile copies alone, including on legacy drafts.
const cache=new WeakMap()
export function villageFrame({g,page,fine}){
  if(fine||page!==1&&page!==3)return null
  if(!cache.has(g))cache.set(g,frame(g,page))
  return cache.get(g)
}
