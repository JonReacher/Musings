// The squad grid has one floor per column. A player needs to be able to
// stand under a walkway and on it, as well as pass through real doorways.
// Index the same single-sided triangles used by projectile sweeps.
const radius=.215,step=.34
const cell=(x,z)=>Math.floor(x/2)+Math.floor(z/2)*256
const empty=[]
const corner=(p,k)=>({x:p[k],y:p[k+1],z:p[k+2]})

function elevation(t,x,z){
  if(!t.walk)return -Infinity
  const u=x-t.a.x,v=z-t.a.z
  const s=t.ux*u+t.uz*v,r=t.vx*u+t.vz*v
  if(s<-.0001||r<-.0001||s+r>1.0001)return -Infinity
  return t.a.y+s*t.dy+r*t.ey
}

// Test each side only over the part between the soles and the head.
// The interior is covered by the vertical ray through the body centre.
function edge(a,b,x,z,lo,hi){
  const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y
  let l=0,h=1
  if(dy){
    const m=(lo-a.y)/dy,n=(hi-a.y)/dy
    l=Math.max(0,Math.min(m,n));h=Math.min(1,Math.max(m,n))
    if(l>h)return false
  }else if(a.y<lo||a.y>hi)return false
  const s=Math.max(l,Math.min(h,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1)))
  return (x-a.x-dx*s)**2+(z-a.z-dz*s)**2<radius*radius
}
function blocks(t,x,z,lo,hi){
  if(hi<t.low||lo>t.high||x<t.left||x>t.right||z<t.top||z>t.bottom)return false
  const {a,b,c}=t
  if(edge(a,b,x,z,lo,hi)||edge(b,c,x,z,lo,hi)||edge(c,a,x,z,lo,hi))return true
  const y=elevation(t,x,z)
  return y>=lo&&y<=hi
}

export class VillageSurface {
  constructor(parts){
    this.grid=new Map()
    for(const {page,body} of parts){
      if(page===6)continue // water
      const p=body.attributes.position.array,ix=body.index.array
      for(let i=0;i<ix.length;i+=3){
        const a=corner(p,ix[i]*3),b=corner(p,ix[i+1]*3),c=corner(p,ix[i+2]*3)
        const dx=b.x-a.x,dz=b.z-a.z,ex=c.x-a.x,ez=c.z-a.z,det=dx*ez-dz*ex
        const dy=b.y-a.y,ey=c.y-a.y
        const walk=Math.abs(det)>.00001&&Math.hypot(dy*ez-ey*dz,dx*ey-ex*dy)<Math.abs(det)*1.45
        const t={a,b,c,walk,dy,ey,ux:ez/det,uz:-ex/det,vx:-dz/det,vz:dx/det,
          low:Math.min(a.y,b.y,c.y),high:Math.max(a.y,b.y,c.y),
          left:Math.min(a.x,b.x,c.x)-radius,right:Math.max(a.x,b.x,c.x)+radius,
          top:Math.min(a.z,b.z,c.z)-radius,bottom:Math.max(a.z,b.z,c.z)+radius}
        for(let k=Math.floor(t.left/2);k<=Math.floor(t.right/2);k++)
          for(let j=Math.floor(t.top/2);j<=Math.floor(t.bottom/2);j++){
            const key=k+256*j
            let list=this.grid.get(key)
            if(!list)this.grid.set(key,list=[])
            list.push(t)
          }
      }
    }
  }
  floor(x,z,low,high){
    for(const t of this.grid.get(cell(x,z))??empty){
      if(t.high<=low||t.low>high||!t.walk)continue
      const y=elevation(t,x,z)
      if(y>low&&y<=high)low=y
    }
    return low
  }
  blocked(x,z,low,high){
    for(const t of this.grid.get(cell(x,z))??empty)if(blocks(t,x,z,low,high))return true
    return false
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
      if(this.blocked(x,z,feet+step,feet+1.12))return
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
    let cap=start,obstacle=false
    for(let k=1;k<=16;k++){
      const x=p.x+dx*k*.14,z=p.z+dz*k*.14
      if(world.blocked(x,z,radius,null,true))return null
      const list=this.grid.get(cell(x,z))??empty
      for(const t of list){
        if(!blocks(t,x,z,start+step,start+1.76))continue
        obstacle=true
        cap=Math.max(cap,Math.min(t.high,start+7))
      }
      if(!obstacle&&k>9)return null
      if(k<4)continue
      const floor=world.height(x,z)
      let y=floor
      for(const t of list){
        const h=elevation(t,x,z)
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
