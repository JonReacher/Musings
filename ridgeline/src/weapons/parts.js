// Mesh authoring coordinates are in the view model's art space. d goes
// forward along -Z, h down along -Y. The origin is the sight axis. Scale
// and proportion are adjusted separately for the field character.
import * as T from 'three'
import {Hardware} from './hardware.js'
import {primer,coat} from './coating.js'
import {tint} from '../mesh.js'

export const ink=0x10161a,poly=0x282d2e,black=0x1e2427,carbon=0x363d40,
  steel=0x50585a,edge=0x737c7e,nickel=0xa9aeaa,white=0xe7e1ca,sand=0x998362,
  mud=0x746446,olive=0x5c634d,brass=0xd8a760,copper=0xb87a49,red=0xe24f3f,
  blue=0x193b48,teal=0x57949a,rubber=0x202324,wood=0x945633
export const paints={
  carbon:[0x33393b,0x42494c,0x282d30],fde:[0xae9671,0x897254,0x695c46],
  ranger:[0x68725b,0x515b49,0x3e493c],arctic:[0xbac2bf,0x818e8b,0x596263],
  woodland:primer,desert:primer,
  bronze:[0x997354,0x785337,0x524639]
}
const sides=[-1,1]
export {sides}
const unit=.001
const small=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1])
const col3=(c,k=1)=>[(c>>16)*k/255,(c>>8&255)*k/255,(c&255)*k/255]

// An extruded side profile with a real perimeter bevel. Concave perimeters
// are triangulated once. The inset is limited at short edges and sharp tips.
export class Parts extends Hardware {
  constructor(gun,level=0){
    super()
    this.gun=gun
    this.level=level
    this.hero=level===0
    this.fine=level<=1
    this.near=level<=2
    this.mid=level<=3
    this.finish(.54,.71)
  }
  geometry(){
    if(paints[this.gun.slots.finish]===primer)coat(this)
    return super.geometry()
  }
  paint(body=carbon,fore=body,stock=poly){
    const colors=paints[this.gun.slots.finish]||[body,fore,stock]
    this.body=colors[0];this.fore=colors[1];this.stock=colors[2]
  }
  slab(d,h,len,t,w,c,x=0,r=2){
    // Keep the specular break on larger receiver panels in the close
    // character mesh. Tiny rail teeth and fasteners stay inexpensive.
    if(r>0&&(this.fine||this.near&&r>=3&&t>=12&&w>=14))this.block(x*unit,-h*unit,-d*unit,w*unit,t*unit,len*unit,c,r*unit)
    else this.box(x*unit,-h*unit,-d*unit,w*unit,t*unit,len*unit,c)
  }
  strip(d,h,len,t,w,c,x=0,angle=0){
    this.box(x*unit,-h*unit,-d*unit,w*unit,t*unit,len*unit,c,-angle)
  }
  tubeZ(d,h,len,r,c,x=0,n=16){
    this.barrel(x*unit,-h*unit,-d*unit,r*unit,len*unit,c,this.fine?n:this.near?8:5)
  }
  tubeY(d,h,len,r,c,x=0,n=16){
    this.tube(x*unit,-h*unit,-d*unit,r*unit,len*unit,c,1,this.fine?n:this.near?8:5)
  }
  tubeX(d,h,len,r,c,x=0,n=14){
    this.tube(x*unit,-h*unit,-d*unit,r*unit,len*unit,c,1,this.fine?n:this.near?8:5,0,0,Math.PI/2)
  }
  bar(a,b,r,c,n=9){
    this.rod(a[2]*unit,-a[1]*unit,-a[0]*unit,b[2]*unit,-b[1]*unit,-b[0]*unit,r*unit,c,1,this.fine?n:6)
  }
  lathe(h,steps,x=0,n=18,knurl=0){
    this.turn(x*unit,-h*unit,0,steps.map(([d,r,c])=>[r*unit,-d*unit,c]),this.fine?n:this.near?8:5,2,knurl*unit)
  }
  face(points,w,c,r=1.8,x=0){
    const len=points.length
    let area=0
    for(let i=0;i<len;i++){
      const [d,h]=points[i],[e,y]=points[(i+1)%len]
      area+=d*y-e*h
    }
    // Increasing d then h has normal -X in this frame.
    if(area<0)points=points.slice().reverse()
    const triangles=T.ShapeUtils.triangulateShape(points.map(p=>new T.Vector2(...p)),[])
    const normal=points.map((p,i)=>{
      const q=points[(i+1)%len],l=small(p,q)
      return [(q[1]-p[1])/l,(p[0]-q[0])/l]
    })
    r=this.fine||this.near&&r>=2.5&&w>=12?Math.min(r,w*.4):0
    const inside=!r?points:points.map(([d,h],i)=>{
      const prev=(i+len-1)%len,[u,v]=normal[prev],[a,b]=normal[i]
      const scale=Math.min(r,small(points[prev],points[i])*.27,small(points[i],points[(i+1)%len])*.27)/Math.max(.55,1+a*u+b*v)
      return [d-(u+a)*scale,h-(v+b)*scale]
    })
    const vertex=(p,offset,n,col)=>{
      this.positions.push((x+offset)*unit,-p[1]*unit,-p[0]*unit)
      this.normals.push(...n);this.colors.push(...col)
    }
    const flat=col3(c),half=w/2
    for(const s of sides){
      const start=this.positions.length/3
      for(const p of inside)vertex(p,s*half,[s,0,0],flat)
      // Earcut emits counterclockwise triangles in the d,h plane.
      for(const [a,b,k] of triangles)this.indices.push(start+a,start+(s<0?b:k),start+(s<0?k:b))
    }
    for(let i=0;i<len;i++){
      const j=(i+1)%len,[a,b]=normal[i]
      const quad=(p,q,t,u,x0,x1,n,k)=>{
        const first=this.positions.length/3,col=col3(c,k)
        vertex(p,x0,n,col);vertex(q,x0,n,col);vertex(t,x1,n,col);vertex(u,x1,n,col)
        this.indices.push(first,first+2,first+1,first,first+3,first+2)
      }
      quad(points[i],points[j],points[j],points[i],-half+r,half-r,[0,-b,-a],1)
      if(r){
        const f=Math.SQRT1_2
        quad(inside[i],inside[j],points[j],points[i],-half,-half+r,[-f,-b*f,-a*f],1.19)
        quad(points[i],points[j],inside[j],inside[i],half-r,half,[f,-b*f,-a*f],1.17)
      }
    }
  }
  screw(d,h,x,r=4.4,c=steel){
    if(!this.near)return
    if(!this.fine){this.tubeX(d,h,x*2+1,r,black,0,6);return}
    for(const s of sides){
      this.tubeX(d,h,2.7,r+1.2,ink,s*x,12)
      this.tubeX(d,h,1.2,r,c,s*(x+1.5),12)
      this.tubeX(d,h,.7,r*.5,ink,s*(x+2.1),6)
      if(this.hero)this.strip(d,h-r*.8,r*.8,.56,.4,nickel,s*(x+2.32))
    }
  }
  slot(d,h,len,t,x,c=ink,angle=0){
    if(!this.near)return
    for(const s of sides){
      if(this.fine)this.strip(d,h+1.1,len+1.8,t+1.5,1.35,steel,s*x,angle)
      this.strip(d,h,len,t,1.72,c,s*(x+.34),angle)
      if(this.hero){
        for(const sign of sides)this.tubeX(d+sign*(len*.5-1)*Math.cos(angle),h+sign*(len*.5-1)*Math.sin(angle),1.35,Math.min(t*.49,len*.28),c,s*(x+.73),10)
      }
    }
  }
  // Shallow, flush engravings are drawn as two-sided planar strips only in
  // the studio and first-person meshes. No extra materials or draw calls.
  label(d,h,x,message,size=6,c=white,side=0){
    if(!this.fine)return
    const color=col3(c),u=size/7
    for(const s of sides){
      if(side&&side!==s)continue
      const normal=[s,0,0]
      for(const [k,ch] of [...message].entries()){
        const code=letters[ch]
        if(!code)continue
        for(let j=0;j<7;j++){
          const mask=parseInt(code[j],32)
          for(let i=0;i<5;i++){
            if(!(mask&(16>>i)))continue
            const start=i
            while(i<4&&(mask&(8>>i)))i++
            const first=this.positions.length/3
            for(const [a,b] of [[start,j],[i+1,j],[i+1,j+1],[start,j+1]]){
              this.positions.push(s*x*unit,(-h-b*u)*unit,(-d-s*(k*6+a-message.length*3)*u)*unit)
              this.normals.push(...normal);this.colors.push(...color)
            }
            this.indices.push(first,first+2,first+1,first,first+3,first+2)
          }
        }
      }
    }
  }
}
// Five columns encoded as a base-32 digit per row.
const letters={
  A:'ehhvhhh',B:'uhhuhhu',C:'fhggghf',D:'uhhhhhu',E:'vgguggv',F:'vgguggg',
  G:'fhgnhhf',H:'hhhvhhh',I:'e44444e',J:'72222ic',K:'hikokih',L:'ggggggv',M:'hrllhhh',
  N:'hppnjjh',O:'ehhhhhe',P:'uhhuggg',Q:'ehhhlif',R:'uhhukih',
  S:'fgge11u',T:'v444444',U:'hhhhhhe',V:'hhhhha4',W:'hhhllla',
  X:'hha4ahh',Y:'hha4444',Z:'v1248gv','-':'000v000','.':'0000066','/':'11248gg',
  0:'ehjlphe',1:'4c4444e',2:'eh1248v',3:'u11e11u',4:'26aiv22',5:'vggu11u',6:'egguhhe',
  7:'v122444',8:'ehhehhe',9:'ehhf11e'
}
