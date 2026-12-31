import {streetSurface} from './theater.js'

// Legacy trails use the original eastward offset. On streets follow the
// sidewalk instead, moving the support back from a crossing if necessary.
// The lamp arm points inward and the wires follow the same crossbar ends.
export function utilityPoles({map,world}){
  // The two jungle paths into Canal Village are unpowered foot trails.
  if(map.landform?.site==='canal-village'&&map.theater?.region==='tropical')return []
  const streets=map.version>=4&&streetSurface(map)
  const occupied=streets?map.items.filter(o=>o.k==='lampPost'):[]
  const clear=(x,z)=>!world.blocked(x,z,.28)&&!world.roomAt(x,z,.39)
  return map.roads.slice(0,world.terrain.arid?1:4).map(line=>{
    if(!streets)return line.map(p=>({x:p.x+3.46,z:p.z+.4})).filter(p=>clear(p.x,p.z))
    const posts=[]
    for(let i=0;i<line.length;i++){
      const p=line[i],a=line[i-1]??p,b=line[i+1]??p
      const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)
      if(len<.01)continue
      const nx=-dz/len,nz=dx/len
      for(const along of [0,3.46,-3.46,5,-5]){
        const x=p.x+3.46*nx+along*nz,z=p.z+3.46*nz-along*nx
        const d=world.roadDistance(x,z)
        if(d<3.1||d>3.84||!clear(x,z)||world.roomAt(x,z,.96)||
           occupied.some(o=>(o.x-x)**2+(o.z-z)**2<3**2))continue
        const post={x,z,nx,nz}
        if(posts.length&&!clearSpan(world,posts.at(-1),post))post.breakBefore=true
        posts.push(post)
        occupied.push(post)
        break
      }
    }
    return posts
  })
}

// A skipped support can leave a chord across a building at the next
// bend. Check both sagging lines for roof clearance before joining them.
function clearSpan(world,a,b){
  const length=Math.hypot(a.x-b.x,a.z-b.z)
  if(length>52)return false
  const y0=world.height(a.x,a.z),y1=world.height(b.x,b.z)
  const steps=Math.ceil(length*2.5)
  for(let i=0;i<=steps;i++){
    const t=i/steps
    const y=y0+(y1-y0)*t+5.82-.52*Math.sin(t*Math.PI)
    for(const s of [-.56,.56]){
      const x=(a.x+s*a.nx)*(1-t)+(b.x+s*b.nx)*t
      const z=(a.z+s*a.nz)*(1-t)+(b.z+s*b.nz)*t
      if(world.roomAt(x,z,.58)||world.height(x,z)>y-2.5)return false
      const cell=world.cells?.[world.grid.index(x,z)]
      if(cell?.some(o=>o.y+o.h>y-.35&&x>o.left-.35&&x<o.right+.35&&z>o.top-.35&&z<o.bottom+.35))return false
    }
  }
  return true
}
