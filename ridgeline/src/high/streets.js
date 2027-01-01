// The street kit contributes no extra simulation objects. Draw the
// bindings, metalwork and chipped edges on the existing local transforms.
import {BoxGeometry} from 'three'
import {STEEL,FLAT,STONE,PLANK,ROCK,GLASS} from '../scenery.js'
import {tint} from '../mesh.js'
import {art,panel,PAINT,region} from './paint.js'

const pi=Math.PI,sides=[-1,1],iron=0x413e32,brass=0xc3985a,chrome=0xacac99,rust=0x794534
const circle=(b,id,x,y,z,d,a=0,c=0xffffff)=>panel(b,id,x,y,z,d,d,a,c,0,0,14)
const sacks=new Map()
// Subdivide a closed box, round the corners and pinch the sewn ends.
// Share both shapes across the whole wall and every instance on the map.
function bundle(id){
  if(sacks.has(id))return sacks.get(id)
  const g=new BoxGeometry(2,2,2,4,2,2)
  const {position:p,uv}=g.attributes,[left,top,size]=region(id)
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const t=1/Math.pow(x**4+y**4+z**4,.25)
    p.setXYZ(i,x*t,y*t*(1-.39*x*x)-.16*x*x,z*t*(1-.18*x*x))
    uv.setXY(i,(left+5+uv.getX(i)*(size-10))/1024,(top+5+(1-uv.getY(i))*(size-10))/1024)
  }
  g.computeVertexNormals()
  sacks.set(id,g)
  return g
}
export function sandbag(b,x,y,z,w,col,rot,stamp){
  const label=stamp?art.sack:art.canvas
  b.use(PAINT).put(bundle(label),x,y,z,w*.579,.147,.399,stamp?tint(col,1.53):tint(col,1.16),0,rot,0)
  b.use(FLAT)
}

function automobile(b,decorated){
  const f=b.fine(),q=b.detail()
  for(const s of sides){
    const yaw=s*pi/2
    for(const z of [-1.37,1.37]){
      circle(f,art.wheel,s*.994,.333,z,.703,yaw,0xd7c3ad)
      for(let i=0;i<5;i++){
        const a=i*pi*.4
        q.use(STEEL).box(s*1.017,.333+.119*Math.cos(a),z+.119*Math.sin(a),.036,.031,.036,brass,0,0,0,1)
      }
      q.use(STEEL).box(s*.869,.805,z,.31,.033,.876,0x9b8d72)
    }
    panel(f,art.iron,s*.827,.64,-.86,.961,.387,yaw,0xb1ac8d)
    panel(f,art.iron,s*.827,.64,.156,.948,.387,yaw,0xbeb294)
    f.use(STEEL).box(s*.829,.574,-.318,.027,.031,1.963,chrome)
    f.box(s*.462,.498,-2.065,.352,.203,.098,rust,0,.059*s)
    q.use(GLASS).box(s*.474,.507,-2.124,.288,.135,.039,0x964e40)
    f.use(STEEL).tube(s*.691,.833,2.093,.137,.021,chrome,1,12,pi/2)
    f.use(GLASS).tube(s*.691,.833,2.112,.112,.034,s>0?0x696351:0xd0c7a4,.916,12,pi/2)
    q.use(STEEL).rod(s*.602,.968,.642,s*.199,1.162,.538,.014,iron,1,4)
    f.use(PLANK).box(s*.344,.901,-.311,.541,.354,.196,0x6b5746,-.216)
    f.box(s*.344,1.123,-.374,.366,.167,.161,0x5f4a3e,-.216)
  }
  panel(f,art.iron,0,1.031,1.298,1.31,1.484,0,0xa08474,-pi/2-.066)
  panel(f,art.grille,0,.741,2.083,.81,.552,0,0xdcceb2)
  circle(f,art.medallion,0,.883,2.109,.112)
  panel(f,art.plate,0,.476,2.103,.411,.109)
  panel(f,art.plate,0,.507,-2.105,.398,.111,pi)
  if(!decorated)f.use(STEEL).rod(.689,.927,.679,.952,1.197,.637,.022,chrome,1,5)
  // Steering column and rim seen through the open windscreen.
  f.use(STEEL).rod(.355,.761,.637,.355,1.014,.372,.028,iron,1,6)
  for(let i=0;i<10;i++){
    const a=i*pi/5,j=a+pi/5
    const p=t=>[.355+.16*Math.sin(t),1.014+.106*Math.cos(t),.372+.113*Math.cos(t)]
    q.use(STEEL).rod(...p(a),...p(j),.016,0x292318,1,4,true)
    if(!(i%5))q.rod(.355,1.014,.372,...p(a),.012,chrome,1,4,true)
  }
}

function pole(b,broken,decorated){
  const f=b.fine(),q=b.detail()
  if(broken){
    for(const y of [.253,.403,1.976,2.219])f.use(STEEL).tube(.014+.033*y,y,0,.233-y*.016,.074,iron,1,9,0,0,-.032)
    f.box(.049,1.354,.201,.254,.344,.068,iron)
    panel(f,art.hazard,.049,1.35,.245,.212,.291)
    for(let j=0;j<2;j++){
      const x=j?1:-.87,y=j?1.91:2.87
      f.use(STEEL).rod(x,j?1.811:2.659,.18,x,y+.058,.18,.056,iron,1,5)
      for(let i=0;i<3;i++)q.use(GLASS).tube(x,y+i*.05,.18,.106,.038,0x77a395,.8,8)
      if(!decorated)f.use(STEEL).rod(x,y,.18,x+.305,y-1.188,.332,.017,iron,1,4)
    }
    for(let i=0;i<4;i++){
      const a=i*pi/2
      q.use(PLANK).rod(.101,2.73,0,.13+.22*Math.cos(a),3.384-.141*i,.18*Math.sin(a),.073,0xa78b69,.11,4)
    }
  }else{
    for(const y of [.537,3.818,4.096,4.486]){
      const r=y>4.2?.239:y>4?.203:y<1?.164:.111
      f.use(STEEL).tube(0,y,0,r,.038,brass,1,12)
    }
    for(let j=0;j<6;j++){
      const x=Math.cos(j*pi/3),z=Math.sin(j*pi/3)
      q.use(STEEL).rod(x*.083,3.682,z*.083,x*.201,4.126,z*.201,.022,iron,1,4,true)
      q.rod(x*.201,4.126,z*.201,x*.246,4.479,z*.246,.013,brass,1,4,true)
      q.rod(x*.197,.066,z*.197,x*.148,.424,z*.148,.017,brass,1,4,true)
    }
    f.use(STEEL).tube(0,.048,0,.278,.137,iron,.81,10)
    f.tube(0,4.777,0,.074,.194,brass,.173,8)
  }
}

export function streetFittings(b,k,r,ground,decorated){
  if(k==='sandbags')return
  if(k==='wreck')return automobile(b,decorated)
  if(k==='lampPost'||k==='wire')return pole(b,k==='wire',decorated)
  const f=b.fine(),q=b.detail()
  if(k==='casemate'){
    // Rusted straps frame the hatch and guide the eye to the roof edge.
    for(const side of sides){
      const x=side*3.7
      for(let i=-4;i<=4;i++){
        const z=i*.8
        f.use(STEEL).rod(x,(ground?.(x,z-.38)??0)+.08,z-.38,
          x,(ground?.(x,z+.38)??0)+.08,z+.38,.06,i%2?iron:brass,1,5)
        q.use(STEEL).tube(side*.87,.146,z*.261,.052,.04,rust,1,6)
      }
      f.use(STEEL).box(0,.114,side*.89,1.83,.06,.073,rust)
    }
  }else if(k==='hedgehog'){
    for(const s of sides){
      panel(f,art.iron,0,.66,s*.207,.443,.443,s<0?pi:0,0xba9d88,0,.17*s)
      circle(q,art.steel,0,.66,.234*s,.127,s*pi/2-pi/2)
      f.use(STEEL).box(0,.671,s*.94,.255,.186,.056,rust)
      panel(f,art.hazard,0,.671,s*.978,.238,.166,s<0?pi:0,0xded4b9)
      for(const i of sides)q.use(STEEL).box(s*.654,.66+i*.654,.046,.202,.069,.21,0x7f6553,0,0,-i*s*pi/4)
    }
  }else if(k==='rubble'){
    for(let i=0;i<12;i++){
      const a=i*2.399,l=.81+.77*r(),x=l*Math.sin(a),z=l*.642*Math.cos(a)
      const y=.827-.272*l*l+.024*r()
      f.use(STONE).box(x,y,z,.42,.22,.27,0x734a3c,0,a)
      panel(f,art.brick,x+.14*Math.sin(a),y,z+.14*Math.cos(a),.415,.214,a)
      q.use(FLAT).box(x,y+.119,z,.372,.016,.237,0xbeac98,0,a,0,2)
    }
    f.use(STEEL).rod(-.71,.431,.572,.43,1.111,.357,.032,rust,1,5)
    f.rod(.43,1.111,.357,.71,1.181,.041,.032,rust,1,5)
    f.use(PLANK).box(-.543,1.023,.317,1.131,.094,.399,0x624335,.153,-.256,.273)
  }else if(k==='blaze'){
    // The scorched pit remains visible even with the fire switch off.
    // Hot particles and illumination are still controlled by the mission.
    for(let i=0;i<9;i++){
      const a=i*2.4,x=.65*Math.sin(a),z=.47*Math.cos(a)
      f.use(PLANK).rod(x,.061,z,x*.261,.354,z*.261,.104,0x32261c,.7,6)
      q.use(FLAT).rod(x,.149,z,x*.3,.422,z*.3,.031,i%2?0x716457:0x877563,.64,4)
    }
    for(let i=0;i<16;i++){
      const a=i*pi/8
      f.use(ROCK).oval(.933*Math.sin(a),.072,.714*Math.cos(a),.178,.092+r()*.104,.132,
        i%3?0x5a5144:0x91826d,false,r()*.312,a,r()*.24)
    }
  }else if(k==='redoubt'||k==='crater'){
    const raised=k==='redoubt'
    // Follow the actual height field at all three corners of every chip.
    // Avoid spans across the depression or above a sloping firing step.
    for(let i=0;i<87;i++){
      const a=i*2.3994,dx=Math.cos(a),dz=Math.sin(a)
      const size=raised?5.69/Math.max(Math.abs(dx),Math.abs(dz)):4.204
      const radius=size*(.391+.611*r()),x=radius*dx,z=radius*dz,w=.106+r()*.296
      const at=(x,z,lift)=>[x,(ground?.(x,z)??0)+lift,z]
      const u=at(x-dz*w,z+dx*w,.069),v=at(x+dz*w,z-dx*w,.066)
      const p=at(x+dx*w,z+dz*w,.051),t=at(x-dx*w,z-dz*w,.077+r()*.153)
      f.use(ROCK).tri(...v,...u,...t,i%2?0x85725f:0x5c4b39)
      f.tri(...u,...v,...p,i%3?0x9c8a70:0x655343)
      if(i%4===1)q.use(STONE).oval(x,at(x,z,.068)[1],z,w*.71,w*.45,w*.467,0x89785d,false,.143,a,.376)
    }
  }
}
