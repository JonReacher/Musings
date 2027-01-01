// Leafy regions share the existing 512 px scrub sampler. The texture has
// gaps on every edge so a branch above eye level has no straight bottom.
// A smaller painted core gives each crown volume from above and below.
import {IcosahedronGeometry} from 'three'
import {makeTexture,tint} from '../mesh.js'
import {regionalFoliage} from '../regions.js'
import {rng,TAU,PI} from '../world.js'
import {PAINT,art,region} from './paint.js'

const css=value=>'#'+value.toString(16).padStart(6,'0')
export function broadleafMap(key){
  return makeTexture(512,512,c=>{
    const {tip,leaf,shade}=regionalFoliage(key),rand=rng(1317)
    c.lineCap='round'
    function sprig(x,y,angle,size,base){
      const u=x+Math.sin(angle)*size,v=y-Math.cos(angle)*size
      c.beginPath()
      c.strokeStyle='#514331';c.lineWidth=size*.057
      c.moveTo(x,y);c.lineTo(u,v);c.stroke()
      for(let j=0;j<14;j++){
        const sign=j%2?1:-1,t=(j+1)/16
        const a=x+(u-x)*t,b=y+(v-y)*t
        const rot=angle+sign*(.53+.79*rand()),s=size*(.17+.204*rand())*(1-t*.27)
        const tone=.76+rand()*.42
        c.save();c.translate(a,b);c.rotate(rot)
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-s*.91,-s*.56,0,-s);c.fillStyle=css(tint(base,tone*.8));c.fill()
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.81,-s*.467,0,-s);c.fillStyle=css(tint(base,tone*1.15));c.fill()
        c.restore()
      }
    }
    // Scatter clumps instead of isolated dots so that the silhouette
    // still reads after alpha coverage filtering in the distant mips.
    for(let i=0;i<107;i++){
      const t=rand()*TAU,rad=Math.sqrt(rand())*(i<56?163:126)
      const dx=Math.cos(t),dy=Math.sin(t)
      const x=256+rad*dx,y=256+rad*dy
      const base=i<28?shade:i<64?leaf:rand()<.48?tip:leaf
      for(let j=-1;j<=1;j++){
        const a=t+PI*.5+j*.937+rand()*.49
        sprig(x,y,a,41+rand()*31,tint(base,(i<42?.87:1.142)-.208*dy))
      }
    }
  })
}

// Use a local planar UV projection for each triangle. No polar stretch
// or interpolation through a neighbouring square of the shared atlas.
let clump
function shape(){
  if(clump)return clump
  const g=clump=new IcosahedronGeometry(1,0)
  const [x,y,size]=region(art.leaves)
  const {position:p,normal:n,uv}=g.attributes
  for(let i=0;i<p.count;i+=3){
    const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i))
    const u=ax>az?2:0,v=ay>Math.max(ax,az)?(u===2?0:2):1
    for(let j=i;j<i+3;j++){
      const a=p.array[3*j+u],b=p.array[3*j+v]
      uv.setXY(j,(x+size*.5+a*(size*.5-6))/1024,(y+size*.5-b*(size*.5-6))/1024)
      n.setXYZ(j,p.getX(j),p.getY(j),p.getZ(j))
    }
  }
  return g
}
export function clumpMesh(b,x,y,z,w,h,d,col,angle){
  const layer=b.layer,repeat=b.repeat
  b.use(PAINT).put(shape(),x,y,z,w,h,d,tint(col,1.57),.134,angle,.239)
  b.use(layer,repeat)
}

// Four rings of eight leaf clusters, from the underside to the crown.
// Radius, bottom, rise and outward lean in metres. Lean across the
// trunk at the top so the canopy also closes in overhead views.
const oak=[[1.74,2.31,2.05,3.45],[3.28,2.46,3.98,.19],[2.79,4.32,3.97,-1.26],[1.5,6.33,3.13,-2.65]]
const poplar=[[.91,2.33,2.56,1.89],[1.51,2.66,4.67,.15],[1.33,5.38,4.65,-.49],[.79,8.04,3.83,-1.54]]

// Emit complete groups of four for CardOrder. The export path uses
// these same local clusters around the representative catalog tree.
export function crownCards(o,ground,quad){
  const draw=(x,y,z,w,h,angle,light,lean=0,roll=0)=>quad(x,y,z,w,h,angle,light,1,0,1,0,true,lean,roll)
  const {k,x,z,s}=o
  if(k==='hedge'){
    const rot=o.r*PI*.5,c=Math.cos(rot),a=Math.sin(rot)
    for(let i=0;i<16;i++){
      const j=i>>1,side=i%2?1:-1
      const along=(j-3.5)*.717,across=side*(.704+.066*Math.sin(i*2.71))
      const u=x+s*(along*c-across*a),v=z+s*(along*a+across*c)
      draw(u,ground(u,v)-.214*s,v,1.857*s,s*(2.565+.153*Math.sin(j*4)),
        rot+side*.16+.2*Math.sin(j),.94+.084*Math.sin(i))
    }
    for(const side of [-1,1])for(const turn of [-1,1]){
      const u=x+s*(2.662*side*c-.236*turn*a),v=z+s*(2.662*side*a+.236*turn*c)
      draw(u,ground(u,v)-.137*s,v,s*1.822,2.471*s,rot+PI*.5+.24*turn,.946)
    }
    return
  }
  const tall=k==='poplar',y=ground(x,z),offset=x*3+z
  const rings=tall?poplar:oak,width=(tall?2.52:4.34)*s
  for(let j=0;j<rings.length;j++){
    const [reach,bottom,rise,lean]=rings[j],light=j?.88+j*.077:.587
    for(let i=0;i<8;i++){
      const a=offset+i*TAU/8+j*1.201,d=Math.sin(i*7.47+j*23.71+offset)
      const roll=.27*Math.cos(a*2.71),bend=Math.sin(i*3.4+j*5.6+offset)
      const radius=s*(reach+d*(tall?.121:.312))
      const u=x+Math.cos(a)*radius,v=z+Math.sin(a)*radius
      draw(u,y+s*(bottom+d*.328),v,width,(rise+roll)*s,a+PI*.5+.247*d,
        light+bend*.077,s*(lean+bend*(tall?.23:.46)),s*roll)
    }
  }
}
