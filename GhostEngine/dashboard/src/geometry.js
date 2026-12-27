import {add,sub,unit,cross,scale,TAU,clamp,rgb,blend,dot} from './math.js'
import {skies} from './sky.js'

export function pack([r,g,b]){
  return (255<<24) | (clamp(b,0,255)<<16) | (clamp(g,0,255)<<8) | clamp(r,0,255)
}
export function lighting(time,fog) {
  const p=skies[time],turn=p.azimuth,night=time==='night'
  const light=unit([Math.sin(turn)*3.2,time==='day'?1.22:.42,-.49])
  const lit=rgb(p.light), shade=rgb(p.shade), haze=rgb(p.mist)
  const strength=time==='day'?1:night?.48:time==='dawn'?.83:.88
  const fogK=(.18+fog/56)/155
  function paint(color,k,d=0){
    const src=rgb(color)
    const rim=Math.max(0,k)**3
    const out=src.map((c,i)=>shade[i]*.36+c*(night?.35:.47)+k*strength*(c*.77+28)*(lit[i]/255)+lit[i]*.11*rim)
    return pack(blend(out,haze,clamp(1-Math.exp(-d*fogK),0,.86)))
  }
  return {paint,light,night,haze,fogK,strength,time}
}

export class Mesh {
  constructor(lighting) {
    this.l=lighting
    this.data=new Float32Array(40960)
    this.words=new Uint32Array(this.data.buffer)
    this.length=0
  }
  reset(){this.length=0}
  tri(a,b,c,color) {
    if(this.length===this.data.length) {
      const buf=new Float32Array(this.length*2)
      buf.set(this.data);this.data=buf
      this.words=new Uint32Array(buf.buffer)
    }
    const d=this.data,i=this.length
    d[i]=a[0]; d[i+1]=a[1]; d[i+2]=a[2]
    d[i+3]=b[0]; d[i+4]=b[1]; d[i+5]=b[2]
    d[i+6]=c[0]; d[i+7]=c[1]; d[i+8]=c[2]
    this.words[i+9]=color
    this.length+=10
  }
  get count(){return this.length/10}
  quad(a,b,c,d,color,second=color){
    this.tri(a,b,c,color); this.tri(a,c,d,second)
  }
  // Faces in the scene use a single baked colour on both backends.
  face(a,b,c,color,dist=0){
    let n=unit(cross(sub(b,a),sub(c,a)))
    if(n[1]<0)n=scale(n,-1)
    this.tri(a,b,c,this.l.paint(color,clamp(dot(n,this.l.light)*1.3+.12),dist))
  }
  beam(a,b,w,color,h=w){
    const dir=unit(sub(b,a))
    const side=scale(unit(cross(dir,Math.abs(dir[1])>.93?[0,0,1]:[0,1,0])),w*.5)
    const up=scale(unit(cross(dir,side)),h*.5)
    this.prism(scale(add(a,b),.5),side,up,scale(sub(b,a),.5),color)
  }
  box(c,w,h,d,color,rotation=0){
    const co=Math.cos(rotation),si=Math.sin(rotation)
    this.prism(c,[co*w/2,0,si*w/2],[0,h/2,0],[-si*d/2,0,co*d/2],color)
  }
  prism(c,x,y,z,color) {
    const sides=[x,y,z], l=this.l
    for(let i=0;i<3;i++){
      const a=sides[i],b=sides[(i+1)%3],d=sides[(i+2)%3]
      for(const sign of [-1,1]){
        const p=add(c,scale(a,sign))
        const k=clamp(.08+dot(unit(a),l.light)*sign*1.3)
        this.quad(sub(sub(p,b),d),add(sub(p,d),b),add(add(p,b),d),add(sub(p,b),d),
          color<0?color:l.paint(color,k))
      }
    }
  }
  pole(a,b,r,top,color,steps=9){
    const dir=unit(sub(b,a)), x=unit(cross(dir,Math.abs(dir[1])>.97?[1,0,0]:[0,1,0])),y=cross(dir,x)
    const axis=i=>add(scale(x,Math.cos(i*TAU/steps)), scale(y,Math.sin(i*TAU/steps)))
    for(let i=0;i<steps;i++){
      const u=axis(i),v=axis(i+1)
      const p=add(b,scale(u,top)),q=add(b,scale(v,top))
      const k=clamp(dot(axis(i+.5),this.l.light)*1.26+.19)
      this.quad(add(a,scale(u,r)),add(a,scale(v,r)),q,p,this.l.paint(color,k))
      this.tri(b,p,q,this.l.paint(color,.5))
    }
  }
}
