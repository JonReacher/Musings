// The squad grid has one floor per column. A player needs to be able to
// stand under a walkway and on it, as well as pass through real doorways.
// Index the same single-sided triangles used by projectile sweeps.
const radius=.215,step=.34
// A record holds the three original float32 positions, unpadded bounds
// and a slope flag. Keep the radius and barycentric arithmetic in double
// precision, even on the far bank of the largest map.
const left=9,right=10,top=11,bottom=12,minY=13,maxY=14,walk=15,stride=16

function elevation(t,i,x,z,walkOnly=true){
  if(walkOnly&&!t[i+walk])return -Infinity
  const u=x-t[i],v=z-t[i+2]
  const dx=t[i+3]-t[i],dz=t[i+5]-t[i+2],ex=t[i+6]-t[i],ez=t[i+8]-t[i+2]
  const det=dx*ez-dz*ex
  if(!det)return -Infinity
  const s=ez/det*u-ex/det*v,r=dx/det*v-dz/det*u
  if(s<-.0001||r<-.0001||s+r>1.0001)return -Infinity
  return t[i+1]+s*(t[i+4]-t[i+1])+r*(t[i+7]-t[i+1])
}

// Clip the triangle to the body's vertical interval. In projection, the
// body circle can touch an original edge or either of the two new edges
// cut at lo and hi. Its centre can also fall inside the clipped polygon.
function nearSegment(u,v,dx,dz,l=0,h=1){
  const s=Math.max(l,Math.min(h,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
  return (u-dx*s)**2+(v-dz*s)**2<radius*radius
}
function edge(t,a,b,x,z,lo,hi){
  const dx=t[b]-t[a],dz=t[b+2]-t[a+2],dy=t[b+1]-t[a+1]
  let l=0,h=1
  if(dy){
    const m=(lo-t[a+1])/dy,n=(hi-t[a+1])/dy
    l=Math.max(0,Math.min(m,n));h=Math.min(1,Math.max(m,n))
    if(l>h)return false
  }else if(t[a+1]<lo||t[a+1]>hi)return false
  return nearSegment(x-t[a],z-t[a+2],dx,dz,l,h)
}
function section(t,i,x,z,y){
  if(y<=t[i+minY]||y>=t[i+maxY])return false
  // Vertex A is on the opposite side of the cut from B and C.
  let a=i,b=i+3,c=i+6
  const above=t[a+1]>y
  if(above===(t[b+1]>y)){a=i+6;c=i}
  else if(above===(t[c+1]>y)){a=i+3;b=i}
  const f=(y-t[a+1])/(t[b+1]-t[a+1]),g=(y-t[a+1])/(t[c+1]-t[a+1])
  const u=t[a]+f*(t[b]-t[a]),v=t[a+2]+f*(t[b+2]-t[a+2])
  return nearSegment(x-u,z-v,t[a]+g*(t[c]-t[a])-u,t[a+2]+g*(t[c+2]-t[a+2])-v)
}
function blocks(t,i,x,z,lo,hi){
  if(hi<t[i+minY]||lo>t[i+maxY]||x<t[i+left]-radius||x>t[i+right]+radius||
     z<t[i+top]-radius||z>t[i+bottom]+radius)return false
  if(edge(t,i,i+3,x,z,lo,hi)||edge(t,i+3,i+6,x,z,lo,hi)||edge(t,i+6,i,x,z,lo,hi))return true
  const y=elevation(t,i,x,z,false)
  return y>=lo&&y<=hi||section(t,i,x,z,lo)||section(t,i,x,z,hi)
}

// Count references in each 2 m cell, then fill one contiguous list in
// source order. Cell zero is always empty for queries outside the mesh.
function grid(t,x0,z0,width,depth){
  const starts=new Uint32Array(width*depth+2)
  function fill(cursor,indices){
    for(let i=0;i<t.length;i+=stride){
      const a=Math.floor((t[i+left]-radius)/2)-x0,b=Math.floor((t[i+right]+radius)/2)-x0
      const c=Math.floor((t[i+top]-radius)/2)-z0,d=Math.floor((t[i+bottom]+radius)/2)-z0
      for(let z=c;z<=d;z++)for(let x=a;x<=b;x++){
        const k=1+x+width*z
        if(indices)indices[cursor[k]++]=i
        else cursor[k+1]++
      }
    }
  }
  fill(starts)
  for(let k=1;k<starts.length;k++)starts[k]+=starts[k-1]
  const indices=new Uint32Array(starts[starts.length-1])
  fill(starts.slice(),indices)
  return {starts,indices,cell(x,z){
    const u=Math.floor(x/2)-x0,v=Math.floor(z/2)-z0
    return u>=0&&u<width&&v>=0&&v<depth?1+u+v*width:0
  }}
}

export class VillageSurface {
  constructor(parts){
    // Several hundred thousand triangles share this index across worlds.
    // Avoid a JS object and three more vertex objects per triangle.
    let count=0
    for(const {page,body} of parts)if(page!==6)count+=body.index.array.length/3
    const t=this.triangles=new Float32Array(count*stride)
    let l=0,r=0,u=0,v=0,i=0
    for(const {page,body} of parts){
      if(page===6)continue // water
      const p=body.attributes.position.array,ix=body.index.array
      for(let j=0;j<ix.length;j+=3,i+=stride){
        const a=ix[j]*3,b=ix[j+1]*3,c=ix[j+2]*3
        for(let k=0;k<3;k++){
          t[i+k]=p[a+k];t[i+3+k]=p[b+k];t[i+6+k]=p[c+k]
        }
        const dx=p[b]-p[a],dz=p[b+2]-p[a+2],ex=p[c]-p[a],ez=p[c+2]-p[a+2],det=dx*ez-dz*ex
        const dy=p[b+1]-p[a+1],ey=p[c+1]-p[a+1]
        t[i+walk]=Math.abs(det)>.00001&&Math.hypot(dy*ez-ey*dz,dx*ey-ex*dy)<Math.abs(det)*1.45
        t[i+minY]=Math.min(p[a+1],p[b+1],p[c+1])
        t[i+maxY]=Math.max(p[a+1],p[b+1],p[c+1])
        t[i+left]=Math.min(p[a],p[b],p[c])
        t[i+right]=Math.max(p[a],p[b],p[c])
        t[i+top]=Math.min(p[a+2],p[b+2],p[c+2])
        t[i+bottom]=Math.max(p[a+2],p[b+2],p[c+2])
        l=Math.min(l,t[i+left]);r=Math.max(r,t[i+right])
        u=Math.min(u,t[i+top]);v=Math.max(v,t[i+bottom])
      }
    }
    const x0=Math.floor((l-radius)/2),z0=Math.floor((u-radius)/2)
    this.grid=grid(t,x0,z0,Math.floor((r+radius)/2)-x0+1,Math.floor((v+radius)/2)-z0+1)
  }
  floor(x,z,low,high){
    const {starts,indices,cell}=this.grid,k=cell(x,z),t=this.triangles
    for(let j=starts[k];j<starts[k+1];j++){
      const i=indices[j]
      if(t[i+maxY]<=low||t[i+minY]>high)continue
      const y=elevation(t,i,x,z)
      if(y>low&&y<=high)low=y
    }
    return low
  }
  blocked(x,z,low,high){
    const {starts,indices,cell}=this.grid,k=cell(x,z)
    for(let j=starts[k];j<starts[k+1];j++)if(blocks(this.triangles,indices[j],x,z,low,high))return true
    return false
  }
  lowCeiling(world,p){
    const feet=world.height(p.x,p.z)+p.lift
    return this.blocked(p.x,p.z,feet+.62,feet+1.12)
  }
  move(world,p,dx,dz,dt){
    let y=world.height(p.x,p.z)+p.lift
    const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.13)||1
    const groundAt=(x,z)=>{
      const g=world.height(x,z)
      // In a canal the navigation layer picks the deck. When wading,
      // choose the bottom underneath instead, if there is headroom.
      return g>y+step&&y<-.48&&world.gridGround(x,z)<-1.55?
        this.floor(x,z,-1.68,y+step):g
    }
    const attempt=(x,z)=>{
      if(world.blocked(x,z,radius,null,true))return
      const base=groundAt(x,z)
      if(base>y+step)return
      const next=this.floor(x,z,base,y+step)
      const feet=Math.max(next,y)
      if(this.blocked(x,z,feet+step,feet+(p.prone?.62:1.12)))return
      if(!p.crouch&&this.blocked(x,z,feet+1.12,feet+1.68))p.crouch=true
      p.x=x;p.z=z;y=Math.max(y,next)
    }
    for(let j=0;j<n;j++){
      if(dx)attempt(p.x+dx/n,p.z)
      if(dz)attempt(p.x,p.z+dz/n)
    }
    const ground=world.height(p.x,p.z)
    let stand=this.floor(p.x,p.z,groundAt(p.x,p.z),y+step)
    // Keep contact to the lip until the body has cleared a vertical edge.
    if(stand<y-step&&this.blocked(p.x,p.z,stand+step,y+.02))stand=y
    const drop=y-stand
    p.fallSpeed=drop>step?Math.min(16,(p.fallSpeed||0)+dt*16):0
    const feet=p.fallSpeed?Math.max(stand,y-dt*p.fallSpeed):stand
    p.lift=feet-ground
    if(!p.crouch&&this.blocked(p.x,p.z,feet+1.12,feet+1.68))p.crouch=true
  }
  vault(world,p,yaw){
    const dx=Math.sin(yaw),dz=-Math.cos(yaw),start=world.height(p.x,p.z)+p.lift
    // A reachable lip must be in front of the player. Find a landing
    // above a box or awning first, then try crossing a thin fence.
    const {starts,indices,cell}=this.grid,t=this.triangles
    let cap=start,obstacle=false
    for(let k=1;k<=16;k++){
      const x=p.x+dx*k*.14,z=p.z+dz*k*.14
      if(world.blocked(x,z,radius,null,true))return null
      const slot=cell(x,z)
      for(let j=starts[slot];j<starts[slot+1];j++){
        const i=indices[j]
        if(!blocks(t,i,x,z,start+step,start+1.76))continue
        obstacle=true
        cap=Math.max(cap,Math.min(t[i+maxY],start+7))
      }
      if(!obstacle&&k>9)return null
      if(k<4)continue
      const floor=world.height(x,z)
      let y=floor
      for(let j=starts[slot];j<starts[slot+1];j++){
        const h=elevation(t,indices[j],x,z)
        if(h<=start+step||h>start+7||h<=floor)continue
        if(y<=start+step||h<y)y=h
      }
      if(y<=start+step&&(!obstacle||cap>start+1.95||y<start-2))continue
      if(this.blocked(x,z,y+.2,y+1.68))continue
      const peak=Math.max(cap,y)+.17
      if(peak>start+7.2||peak>y+2.25)continue
      if(this.blocked(p.x,p.z,start+1.68,peak+1.16))continue
      let clear=true
      for(let i=1;i<=k;i++){
        if(this.blocked(p.x+dx*i*.14,p.z+dz*i*.14,peak+.1,peak+1.24)){clear=false;break}
      }
      if(clear)return {start:{x:p.x,z:p.z,y:start},end:{x,z,y},lift:peak-start,elapsed:0}
    }
    return null
  }
}
