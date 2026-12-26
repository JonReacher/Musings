// Ground coordinates are metres. North is -Z, headings increase clockwise.
export const BOUND = 80, GRID = 160, PI = Math.PI, TAU = 2*PI
export const clamp = (x,a,b)=>Math.max(a,Math.min(b,x))
export const lerp = (a,b,u)=>a+(b-a)*u
export const dist2=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2
export const dist=(a,b)=>Math.sqrt(dist2(a,b))
export const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
export const bearing=(a,b)=>Math.atan2(b.x-a.x, a.z-b.z)
export const point=(a,heading,r)=>({x:a.x+Math.sin(heading)*r,z:a.z-Math.cos(heading)*r})
export const round=n=>Math.round(n*100)/100
export const pos=(x,z)=>({x,z})
export function rng(seed){
  let n=seed>>>0
  return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}
}
const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
export function height(x,z){
  const ax=Math.abs(x)
  return 0.36*Math.sin(0.115*x+0.3)*Math.cos(0.12*z)+0.21*Math.sin(z*0.167+x*.045)
    + 9.3*smooth((z-13)/48) + 6.7*smooth((-z-33)/48) + 6.1*smooth((ax-31)/44)
    + smooth((ax-20)/36)*(2.3*Math.sin(x*0.103+0.067*z)+.96*Math.cos(z*.168))
    + smooth((z-18)/46)*1.6*Math.cos(x*.115+1.1)
    + smooth((Math.max(Math.abs(z),ax)-76)/70)*(10+7*Math.sin(x*.051+z*.045))
}
// [display name, width, depth, height]. Terrain follows hills, roofs are solid.
export const types={
  alpha:['Alpha start',2,2,0],bravo:['Bravo start',2,2,0],prisoner:['Prisoner',1,1,0],extract:['Extraction',8,8,0],
  guard:['Guard',1,1,0],patrol:['Patrol',1,1,0],
  cabin:['Chalet',8,6,5.8],barn:['Barn',11,7,6.8],chapel:['Chapel',7,11,9.5],
  shed:['Hut',4.6,4,3.9],wall:['Stone wall',6,.58,1.51],fence:['Fence',6,.26,1.07],
  crate:['Crates',2.15,1.45,1.42],truck:['Truck',2.55,5.8,2.55],
  fir:['Pine',.62,.62,11],rock:['Boulder',3.5,3.1,2.3],bush:['Thicket',2.9,2.9,1.45],
  road:['Trail',4,4,0]
}
export const singles=['alpha','bravo','prisoner','extract']
export const actors=['guard','patrol']
export const isSolid=k=>!!types[k]?.[3]&&k!=='bush'
export const item=(k,x,z,r=0,s=1)=>({k,x,z,r,s})
export function size(o) {
  const [,w,d,h]=types[o.k], rot=o.r%2===1, s=o.s||1
  return {w:s*(rot?d:w),d:s*(rot?w:d),h:s*h}
}
export function edgeDist(a,b,x,z) {
  const dx=b.x-a.x,dz=b.z-a.z
  const u=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1)
  return Math.hypot(x-a.x-u*dx,z-a.z-u*dz)
}
export function roadDist(roads,x,z) {
  let d=1e3
  for(let i=0;i<roads.length;i++){
    const line=roads[i]
    for(let j=1;j<line.length;j++) d=Math.min(d,edgeDist(line[j-1],line[j],x,z))
  }
  return d
}
export const at=(map,key)=>map.items.find(o=>o.k===key)
export const clone=v=>JSON.parse(JSON.stringify(v))
export const MAX_ITEMS=640, MAX_GUARDS=20
export function emptyMap(){
  return {version:1,name:'New operation',seed:443,items:[item('alpha',-9,56),item('bravo',12,56),item('prisoner',2,-14),item('extract',-27,45)], roads:[]}
}
export function defaultMap(){
  const m=emptyMap(), list=m.items
  m.name='First Light'
  m.roads=[
    [[-20,89],[-18,71],[-9,56],[-6,43],[-2,36],[-2,23],[1,13],[1,1],[3,-5],[1,-22],[-6,-34],[-19,-48],[-21,-90]],
    [[-90,-1],[-50,1],[-33,5],[-17,5],[0,2],[19,1],[37,6],[64,5],[90,0]],
    [[-22,5],[-24,-11],[-22,-24],[-6,-34],[15,-33],[29,-23],[29,-6],[32,5]],
    [[10,58],[17,46],[29,34],[35,19],[37,6]],
    [[-6,43],[-27,45],[-42,36],[-47,18],[-45,1]]
  ].map(r=>r.map(([x,z])=>pos(x,z)))
  const add=(...args)=>list.push(item(...args))
  // Village centre. The captive is in an open walled court east of the chapel.
  for(const a of [
    ['chapel',-7,-16,0],['barn',12,-20,1],['cabin',-14,-4,0],['cabin',13,-6,2],
    ['shed',-17,-19,3],['cabin',-10,-28,0],['cabin',6,-29,2],['shed',21,-25,1],
    ['cabin',-31,-9,1],['barn',-31,-22,1],['cabin',23,-11,3],['cabin',39,-6,0],
    ['cabin',14,10,2],['shed',25,14,1],['cabin',-12,15,2],['barn',-28,16,0],
    ['shed',-39,11,0],['cabin',-44,-14,1],['shed',41,18,0],['cabin',19,-39,2],
    ['truck',-5,7,0],['truck',26,-3,2],['truck',-21,-30,1],
    ['crate',4,-11],['wall',-2.1,-12.4,1],['wall',1,-19.8],['wall',6,-17.5,1],
    ['wall',-7,-8],['wall',12,-12],['crate',6.1,-8.1,1],['crate',-1.2,-22,1],
    ['wall',-18,10],['wall',-8,10],['wall',7,6],['wall',20,6],
    ['wall',-21,-11,1],['wall',-21,-18,1],['wall',-15,-24],['wall',-4,-26],
    ['crate',-18,1],['crate',-26,8],['crate',3,19],['crate',-5,21],
    ['fence',9,15],['fence',15,15],['fence',18,12,1],['fence',-18,16,1],
    ['fence',-18,22,1],['fence',-15,25],['fence',-9,25],['fence',-25,-4,1],
    ['wall',30,14],['wall',19,-18,1],['wall',37,-14],['wall',-31,-1],
    ['rock',-9,36,1,1.22],['rock',-12,35,0,.78],['rock',6,30,1,1.32],
    ['rock',11,29],['rock',-23,31,1,1.45],['rock',23,21,1,1.5],
    ['rock',-36,28,0,1.7],['rock',-32,25],['rock',-29,0,0,1.3],
    ['rock',-11,49,0,.75],['rock',19,42,0,.93],['rock',31,-16,0,1.1],
    ['bush',-12,37],['bush',5,32],['bush',10,27],['bush',-20,26],['bush',22,23],
    ['bush',7,12],['bush',-8,2],['bush',-19,-17],['bush',18,-13],['bush',-15,23],
    ['fir',-18,49,0,1.37],['fir',-14,43,0,.91],['fir',1,48,0,1.44],['fir',4,45,0,1.14],
    ['fir',-20,29,0,1.23],['fir',-22,32],['fir',14,36,0,1.22],['fir',19,30,0,1.15],
    ['fir',-19,-9,0,.91],['fir',-9,0,0,.73],['fir',8,8,0,.77],['fir',-30,10],
    ['fir',-16,-14],['fir',18,-22,0,.73],['fir',-1,-29],['fir',22,-3,0,.8],
    ['guard',1,16,2],['guard',-13,8,1],['guard',8,-3,2],['guard',-3,-6,3],
    ['guard',1,-17,3],['guard',-17,-26,0],['guard',17,-27,1],['guard',28,9,2]
  ])add(...a)
  for(const [x,z,a,b] of [[-29,5,-10,5],[19,2,4,1],[-24,-7,-22,-24],[30,1,28,-17],[5,-24,1,-8]]){
    list.push({...item('patrol',x,z),to:pos(a,b)})
  }
  const random=rng(m.seed)
  for(let i=0;i<3200&&list.length<487;i++){
    const x=round(random()*156-78),z=round(random()*156-78)
    if(x>-36&&x<41&&z>-37&&z<27||roadDist(m.roads,x,z)<3.1)continue
    if(z>24&&z<60&&x>-16&&x<14)continue
    if(z>18&&z<60&&x>5&&x<24&&random()<.79)continue
    let k=random()<.8?'fir':random()<.55?'bush':'rock'
    if(list.some(o=>dist2(o,{x,z})<(o.k==='fir'?3.1:o.k==='rock'?4.1:o.k==='extract'?7.2:6.5)**2))continue
    add(k,x,z,0,round(.71+random()*.77))
  }
  return m
}
export function cleanMap(raw){
  if(!raw||raw.version!==1||!Array.isArray(raw.items)||raw.items.length>MAX_ITEMS||!Array.isArray(raw.roads)||raw.roads.length>46)throw Error('Choose a Ridgeline mission file.')
  const number=(n,max)=>{if(!Number.isFinite(n)||Math.abs(n)>max)throw Error('A marker is outside the map.');return round(n)}
  const xy=(o,max=79)=>pos(number(o?.x,max),number(o?.z,max))
  const m={version:1,name:String(raw.name||'New operation').trim().slice(0,32)||'New operation',seed:raw.seed>>>0,items:[],roads:[]}
  for(const o of raw.items) {
    if(!o||!Object.hasOwn(types,o.k)||o.k==='road'||!Number.isInteger(o.r)||o.r<0||o.r>3||!Number.isFinite(o.s)||o.s<.5||o.s>2)throw Error('Invalid mission object.')
    let v={k:o.k,...xy(o),r:o.r,s:round(o.s)}
    if(o.k==='patrol')v.to=xy(o.to)
    m.items.push(v)
  }
  for(const k of singles)if(m.items.filter(o=>o.k===k).length!==1)throw Error('Place exactly one '+types[k][0].toLowerCase()+'.')
  if(m.items.filter(o=>actors.includes(o.k)).length>MAX_GUARDS)throw Error('Limit each map to 20 guards.')
  let segments=0
  for(const path of raw.roads){
    if(!Array.isArray(path)||path.length<2||(segments+=path.length)>240)throw Error('Too many trail segments.')
    m.roads.push(path.map(o=>xy(o,96)))
  }
  return m
}
export function makeShape(o){
  const {w,d,h}=size(o)
  return {...o,y:height(o.x,o.z),w,d,h,left:o.x-w*.5,right:o.x+w*.5,top:o.z-d*.5,bottom:o.z+d*.5}
}
// Slab intersection. Return the segment fraction of first contact, or 2 for clear.
function hitBox(a,dx,dz,b,pad) {
  let l=(b.left-pad-a.x)/dx, r=(b.right+pad-a.x)/dx
  if(l>r){const t=l;l=r;r=t}
  if(l>1||r<0)return 2
  let t=(b.top-pad-a.z)/dz, v=(b.bottom+pad-a.z)/dz
  if(t>v){const q=t;t=v;v=q}
  if(t>1||v<0||t>r||l>v)return 2
  return Math.max(l,t,0)
}
const CELL=8, C=24
const cell=x=>clamp(Math.floor(x/CELL)+12,0,C-1)
export class World {
  constructor(map){
    this.map=map
    this.solids=map.items.filter(o=>isSolid(o.k)).map(makeShape)
    this.trees=this.solids.filter(o=>o.k==='fir')
    this.bushes=map.items.filter(o=>o.k==='bush')
    this.cells=Array.from({length:C*C},()=>[])
    for(const s of this.solids) {
      for(let x=cell(s.left-1);x<=cell(s.right+1);x++)for(let z=cell(s.top-1);z<=cell(s.bottom+1);z++)this.cells[x+z*C].push(s)
    }
    this.seq=1
    this.nav=new Navigation(this)
  }
  blocked(x,z,pad=.36) {
    if(Math.max(Math.abs(x),Math.abs(z))>BOUND-pad)return true
    const q=this.cells[cell(x)+cell(z)*C]
    for(let i=0;i<q.length;i++){const s=q[i];if(x>s.left-pad&&x<s.right+pad&&z>s.top-pad&&z<s.bottom+pad)return true}
    return false
  }
  brush(a){return this.bushes.some(o=>dist2(a,o)<(1.55*o.s)**2)}
  // Broad-phase walk through spatial cells then narrow-phase against actual bounds.
  trace(a,b,ya=null,yb=null,pad=0,ignoreFence=false) {
    const dx=b.x-a.x||1e-8,dz=b.z-a.z||1e-8
    const n=1+Math.floor(Math.max(Math.abs(dx),Math.abs(dz))/(CELL*.63))
    const stamp=++this.seq
    let last=-1,nearest=2
    for(let j=0;j<=n;j++){
      const u=j/n
      if(ya!==null&&j>0&&j<n&&height(a.x+dx*u,a.z+dz*u)>lerp(ya,yb,u))return Math.min(u,nearest)
      const i=cell(a.x+dx*u)+cell(a.z+dz*u)*C
      if(last===i)continue
      last=i
      const q=this.cells[i]
      for(let v=0;v<q.length;v++){
        const s=q[v]
        if(s._test===stamp||ignoreFence&&s.k==='fence')continue
        s._test=stamp
        const f=hitBox(a,dx,dz,s,pad)
        if(f<nearest&&(ya===null||lerp(ya,yb,f)<s.y+s.h))nearest=f
      }
    }
    return nearest
  }
  clear(a,b,pad=.385){return this.trace(a,b,null,null,pad)>1}
  visible(a,b,ah=1.55,bh=1.31) {
    return this.trace(a,b,height(a.x,a.z)+ah,height(b.x,b.z)+bh,0,true)>1
  }
  move(a,dx,dz,r=.35){
    const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.25)||1
    for(let j=0;j<n;j++){
      if(!this.blocked(a.x+dx/n,a.z,r))a.x+=dx/n
      if(!this.blocked(a.x,a.z+dz/n,r))a.z+=dz/n
    }
  }
  safe(p,r=.41){
    const x=clamp(p.x,-79,79),z=clamp(p.z,-79,79)
    if(!this.blocked(x,z,r))return pos(x,z)
    for(let d=.6;d<18;d+=.55)for(let j=0;j<16;j++){
      const a=x+Math.sin(j*PI/8)*d,b=z+Math.cos(j*PI/8)*d
      if(!this.blocked(a,b,r))return pos(a,b)
    }
    return null
  }
}
const cells=GRID*GRID,dirs=[1,-1,GRID,-GRID,GRID+1,GRID-1,-GRID+1,-GRID-1]
const xyOf=i=>pos(i%GRID-BOUND+.5,Math.floor(i/GRID)-BOUND+.5)
const idx=p=>clamp(Math.floor(p.x+BOUND),0,GRID-1)+GRID*clamp(Math.floor(p.z+BOUND),0,GRID-1)
class Navigation {
  constructor(world){
    this.world=world
    this.mask=new Uint8Array(cells)
    this.cost=new Float32Array(cells)
    this.prev=new Int32Array(cells)
    this.seen=new Int32Array(cells)
    this.done=new Int32Array(cells)
    this.run=0
    for(let i=0;i<cells;i++){let p=xyOf(i);this.mask[i]=world.blocked(p.x,p.z,.4)?1:0}
  }
  closest(p) {
    let v=idx(p)
    if(!this.mask[v]&&this.world.clear(p,xyOf(v),.35))return v
    for(let d=1;d<=5;d++)for(let z=-d;z<=d;z++)for(let x=-d;x<=d;x++){
      let i=v+z*GRID+x
      if(this.mask[i]===0&&this.world.clear(p,xyOf(i),.35))return i
    }
    return -1
  }
  path(a,b){
    const goal=this.world.safe(b)
    if(!goal)return []
    if(this.world.clear(a,goal,.355))return [goal]
    const start=this.closest(a),end=this.closest(goal)
    if(start<0||end<0)return []
    const {cost,mask,seen,prev,done}=this,run=++this.run
    cost[start]=0;seen[start]=run;prev[start]=-1
    const heap=[[0,start]], ex=end%GRID,ez=Math.floor(end/GRID)
    while(heap.length){
      const v=heap[0][1],tail=heap.pop()
      if(heap.length){
        let j=0
        while(true){
          let c=j*2+1
          if(c>=heap.length)break
          if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++
          if(tail[0]<=heap[c][0])break
          heap[j]=heap[c];j=c
        }
        heap[j]=tail
      }
      if(v===end){
        const route=[goal]
        for(let u=end;u!==-1;u=prev[u])route.push(xyOf(u))
        const path=[]
        let from=a
        for(let i=route.length-1;i>=0;){
          let j=i
          while(j>0&&this.world.clear(from,route[j-1],.354))j--
          from=route[j];path.push(from);i=j-1
        }
        return path
      }
      if(done[v]===run)continue
      done[v]=run
      for(let k=0;k<8;k++){
        const u=v+dirs[k],x=u%GRID
        if(u<0||u>=cells||mask[u]||done[u]===run||Math.abs(v%GRID-x)>1)continue
        if(k>=4&&(mask[v+(x-v%GRID)]||mask[u-(x-v%GRID)]))continue
        const g=cost[v]+(k<4?1:1.41421)
        if(seen[u]===run&&cost[u]<=g)continue
        const dx=Math.abs(ex-x),dz=Math.abs(ez-Math.floor(u/GRID))
        const f=g+Math.max(dx,dz)+Math.min(dx,dz)*.41421
        prev[u]=v;cost[u]=g;seen[u]=run
        let j=heap.length
        while(j>0){let p=(j-1)>>1;if(heap[p][0]<=f)break;heap[j]=heap[p];j=p}
        heap[j]=[f,u]
      }
    }
    return []
  }
}
export function checkMission(map){
  const m=cleanMap(map), w=new World(m)
  const markers=m.items.filter(o=>singles.includes(o.k)||actors.includes(o.k))
  for(const o of markers){
    if(w.blocked(o.x,o.z,.4)||o.to&&w.blocked(o.to.x,o.to.z,.4))throw Error(types[o.k][0]+' is blocked. Move it onto open ground.')
    if(o.to&&!w.nav.path(o,o.to).length)throw Error('A patrol cannot reach its endpoint.')
  }
  for(const k of ['alpha','bravo','extract'])if(!w.nav.path(at(m,k),at(m,'prisoner')).length)throw Error('No route from '+types[k][0]+' to the prisoner.')
  return m
}
