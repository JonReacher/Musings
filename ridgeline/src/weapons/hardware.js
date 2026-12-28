import * as T from 'three'
import {PI,TAU} from '../world.js'
import {Batch,tint} from '../mesh.js'

const oxide=0x34393b

// The muzzle points down -Z. Keep real dimensions throughout, including
// the clear bore of the optic, so the inner wall occludes at oblique angles.
export class Hardware extends Batch{
  constructor(){super();this.surface=[];this.grain=[];this.finish(.48,.76)}
  finish(r,m){
    while(this.surface.length*3<this.positions.length*2)this.surface.push(this.rough,this.metal)
    this.rough=r;this.metal=m
    return this
  }
  // The material expects UV and atlas layer in a single attribute. Only
  // meshes carrying fabric need this buffer. Untouched hardware stays plain.
  map(u,v,layer){
    while(this.grain.length+3<this.positions.length)this.grain.push(0,0,-1)
    this.grain.push(u,v,layer)
  }
  geometry(){
    this.finish(1,0)
    const g=super.geometry()
    if(this.grain.length){
      while(this.grain.length<this.positions.length)this.grain.push(0,0,-1)
      g.setAttribute('grain',new T.Float32BufferAttribute(this.grain,3))
    }
    g.setAttribute('surface',new T.Float32BufferAttribute(this.surface,2))
    return g
  }
  // A turned profile. Each row runs around a section of the part, with
  // independent face normals for milled steps and polished bevels. An
  // optional final gain grades the metal along the length of the section.
  turn(x,y,z,rows,n=24,axis=2,knurl=0){
    const pos=this.positions,nor=this.normals,cols=this.colors,ids=this.indices
    for(let j=1;j<rows.length;j++){
      const [r0,d0]=rows[j-1],[r1,d1,col=oxide,rough,metal=.82,fade=1]=rows[j]
      const baseR=this.rough,baseM=this.metal
      const dr=r1-r0,dd=d1-d0,l=Math.hypot(dr,dd)
      if(!l)continue
      if(rough!=null)this.finish(rough,metal)
      const start=pos.length/3
      for(let i=0;i<n;i++){
        const a=TAU*i/n,s=Math.sin(a),c=Math.cos(a)
        const nx=c*dd/l,ny=s*dd/l,nz=-dr/l
        const wear=1+Math.sin(i*9.7+3*j)*.032+(knurl?(i%2?-.09:.066):0)
        for(let k=0;k<2;k++){
          const r=(k?r1:r0)+(i%2?knurl:0),d=k?d1:d0
          if(axis===2){pos.push(x+c*r,y+s*r,z+d);nor.push(nx,ny,nz)}
          else if(axis===1){pos.push(x+c*r,y+d,z-s*r);nor.push(nx,nz,-ny)}
          else{pos.push(x+d,y+s*r,z-c*r);nor.push(nz,ny,-nx)}
          const gain=(k?fade:1)*wear/255
          cols.push((col>>16)*gain,(col>>8&255)*gain,(col&255)*gain)
        }
        const a0=start+i*2,b0=start+(i+1)%n*2
        ids.push(a0,b0,b0+1,a0,b0+1,a0+1)
      }
      if(rough!=null)this.finish(baseR,baseM)
    }
  }
  // Extrude an octagonal cross-section, leaving a small chamfer for highlights.
  block(x,y,z,w,h,d,c,r=.003,rolled=false){
    const a=w/2,t=h/2,l=z-d/2,f=z+d/2
    r=Math.min(r,a*.85,t*.85)
    const row=[[a-r,t],[-a+r,t],[-a,t-r],[-a,-t+r],[-a+r,-t],[a-r,-t],[a,-t+r],[a,t-r]]
    const st=this.positions.length/3
    for(let i=0;i<8;i++){
      const u=row[i],v=row[(i+1)%8]
      const dx=v[0]-u[0],dy=v[1]-u[1],inv=1/Math.hypot(dx,dy)
      const col=i%2?tint(c,1.18):c
      for(const [p,b] of [[u,l],[v,l],[v,f],[u,f]]){
        this.positions.push(x+p[0],y+p[1],b)
        // Roll the top highlight toward the eye on the worn rail teeth.
        // The millimetre-wide ridge fits between pixels when sighting.
        if(rolled&&i===0){
          const angle=b===f?.38:.21
          this.normals.push(0,Math.cos(angle),Math.sin(angle))
        }else this.normals.push(dy*inv,-dx*inv,0)
        const gain=(rolled&&i===0&&b===l?.84:1)/255
        this.colors.push((col>>16)*gain,(col>>8&255)*gain,(col&255)*gain)
      }
      const k=st+4*i
      this.indices.push(k,k+1,k+2,k,k+2,k+3)
    }
    for(const k of [-1,1]){
      const start=this.positions.length/3
      for(const p of row){
        this.positions.push(x+p[0],y+p[1],k===1?f:l);this.normals.push(0,0,k)
        this.colors.push((c>>16)/255,(c>>8&255)/255,(c&255)/255)
      }
      for(let j=1;j<7;j++)this.indices.push(start,start+j+(k<0?1:0),start+j+(k<0?0:1))
    }
  }
  barrel(x,y,z,r,d,c,n=16){this.tube(x,y,z,r,d,c,1,n,PI/2)}
}
