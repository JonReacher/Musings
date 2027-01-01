import {hasVillage,villagePlan} from './canal-village.js'
import {waterTriangles} from './water.js'
import {heightRows,at,fieldTypes,types,size,PI,TAU,rng,actors,clamp,pos,alpine} from './world.js'
import {EXFIL,leaders} from './sim.js'
import {squadRoutes} from './orders.js'
import {guardMarker} from './sync.js'
import {SEARCH_SECONDS} from './intel.js'
import {TOOLS,VEHICLES} from './kits.js'
import {europeanForm} from './europe-types.js'
import {streetSurface} from './theater.js'
import {OPTIONAL,LOCKED,available,currentStage,goalRadius,goalStatus,hasExit,placeLabel,remaining} from './operation-ui.js'
import {fieldTask} from './inferno/strip.js'
export const ALPHA='#75edc5',BRAVO='#8acfff',FOE='#ff785d',GOLD='#ffc36f'
export const CHART_SIZE=960
const N=CHART_SIZE
// Crown sizes in metres, shared by painted foliage and its placement preview.
export const canopyRadius=k=>k==='fir'?7/3:1.5
const route=(c,X,points,style,width,dash=[])=>{
  c.beginPath()
  for(const p of points)c.lineTo(X(p.x),X(p.z))
  c.strokeStyle=style;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])
}
function label(c,x,y,str,color='#fff',align='center',font='600 18px Condensed',bg=true){
  c.font=font;c.textAlign=align;c.textBaseline='middle'
  if(bg){
    const w=c.measureText(str).width
    const sx=align==='left'?x:align==='right'?x-w:x-w*.5
    c.fillStyle='#081312de'
    c.fillRect(sx-6,y-12,w+12,24)
  }
  c.fillStyle=color;c.fillText(str,x,y)
}
function ring(c,x,y,r,color,width=1,fill=null){
  c.beginPath();c.arc(x,y,r,0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
}
function arrow(c,x,y,yaw,color,scale){
  c.save();c.translate(x,y);c.rotate(yaw);c.scale(scale,scale)
  c.fillStyle=color;c.strokeStyle='#0a1713';c.lineWidth=1.7
  c.beginPath();c.moveTo(0,-12);c.lineTo(8,9);c.lineTo(0,6);c.lineTo(-8,9);c.closePath();c.fill();c.stroke();c.restore()
}
// Each authored terrain owns its contour sheet. The menu, editor and
// live operations can have charts of different scales open at once.
const sheets=new WeakMap()
function contours(terrain,S,viewport){
  if(!viewport&&sheets.has(terrain))return sheets.get(terrain)
  const {bound,height,arid,generated}=terrain
  const canvas=mapCanvas()
  if(!viewport)sheets.set(terrain,canvas)
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(N,N),arr=image.data
  const x0=viewport?N*viewport.vx/S-bound:-bound,z0=viewport?N*viewport.vz/S-bound:-bound
  const rand=rng(617),elevation=heightRows(N,1/S,x0,height)
  // A single-pixel derivative magnifies triangle edges when zoomed in.
  // Shade across a 3 m baseline instead. The contour elevations are still
  // exact. Keep a rolling set of rows, sampling each height just once.
  const radius=generated?Math.max(1,Math.round(S*1.5)):0
  const rows=generated?Array.from({length:radius*2+1},()=>new Float64Array(N)):null
  if(rows)for(let i=0;i<2*radius;i++)rows[i].set(elevation(z0+(i-radius)/S))
  const offset=generated?null:heightRows(N,1/S,-bound-.8,height)
  for(let y=0;y<N;y++){
    const z=y/S+z0,slopes=offset?.(z-.83)
    const north=rows&&rows[y%rows.length],south=rows&&rows[(y+2*radius)%rows.length]
    if(south)south.set(elevation(z0+(y+radius)/S))
    const heights=rows?rows[(y+radius)%rows.length]:elevation(z)
    for(let x=0;x<N;x++){
      const i=(y*N+x)*4,h=heights[x]
      if(generated){
        // Hillshade from both axes keeps every cliff orientation legible.
        // The normalized slope bounds the contrast even on near-vertical faces.
        const left=Math.max(0,x-radius),right=Math.min(N-1,x+radius)
        const dx=(heights[right]-heights[left])*S/(right-left),dz=(south[x]-north[x])*S/(2*radius)
        const grade=Math.sqrt(dx*dx+dz*dz),rock=clamp(grade-.6,0,1)
        const sun=(dx+dz)/Math.sqrt(1+grade*grade)
        // Skip contour strokes across flat pads. Keep only index lines on
        // steep faces where metre lines would run together at map scale.
        const step=S<2||grade>2?5:1,level=Math.round(h/step)*step
        // A flat pad exactly on a contour should have no stray dashes
        // where the shading samples first reach its shoulder.
        const crosses=grade>.005&&Math.abs(h-level)<Math.min(.25*step,.7*grade/S)&&
          Math.min(heights[left],heights[right],north[x],south[x])<level&&
          Math.max(heights[left],heights[right],north[x],south[x])>level
        const line=crosses?(S<2?13:level%5?17:31):0
        const value=61+rand()*7+clamp(h*1.2,-23,44)+sun*24+line
        arr[i]=value*(.81+.31*rock);arr[i+1]=value*(1.08-.08*rock)
        arr[i+2]=value*(.92-.1*rock);arr[i+3]=255
        continue
      }
      const slope=h-slopes[x]
      if(arid){
        // Two-metre contours, a heavier index every ten metres and
        // north-west lighting to keep the reverse slopes readable.
        const level=Math.round(h/2),diff=Math.abs(h-level*2)
        const line=level&&diff<.04+Math.abs(slope)*.14?(level%5?16:32):0
        const light=clamp(slope*48,-40,50)+rand()*7+line
        const lift=clamp(h*1.35,0,52)
        arr[i]=43+light+lift*1.18;arr[i+1]=58+light+lift*.76;arr[i+2]=51+light*.78+lift*.36;arr[i+3]=255
        continue
      }
      const line=(h+.04)%1
      let value=53+h*.72+rand()*7+slope*59
      if(terrain.painted){
        // Valley floors can be below zero. Keep lines legible on steep banks.
        const level=Math.round(h)
        if(Math.abs(h-level)<.015+Math.abs(slope)*.14)value+=level%5?19:30
      }else if(h>.6&&Math.abs(line)<.05)value+=Math.floor(h)%5?12:24
      arr[i]=value*.81;arr[i+1]=value*1.08;arr[i+2]=value*.92;arr[i+3]=255
    }
  }
  ctx.putImageData(image,0,0)
  return canvas
}
function mapCanvas(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=N
  return canvas
}
// Orthographic footprints follow the same scale and quarter turns as the
// scene. Roof ridges, canvas tents and the church cross are navigational
// landmarks even where several buildings run together at village scale.
function drySymbol(c,o,x,z,w,d,h,S){
  const k=o.k
  if(k==='sign')return
  if(k==='blaze'){
    const r=Math.max(3.5,.77*o.s*S)
    ring(c,x,z,r,'#412921',1.1,'#fa703a')
    ring(c,x,z+.25*r,.49*r,'',0,'#ffe083')
    return
  }
  if(k==='crater'||k==='tank'||k==='oak'||k==='poplar'||k==='banana'){
    const tree=k==='oak'||k==='poplar'||k==='banana'
    const r=tree?(k==='oak'?4.23:2)*o.s*S:w*S*.5
    ring(c,x,z,r,tree?'#1c3524':'#493e32',.85,tree?'#426247':k==='crater'?'#86654b':'#94938a')
    ring(c,x,z,r*.64,'',0,tree?'#618753':k==='crater'?'#483a32':'#6c736e')
    return
  }
  if(k==='bush'||k==='cactus'||k==='palm'){
    const r=(k==='palm'?2.2:k==='bush'?1.52:.68)*o.s*S
    ring(c,x+1.2,z+2,r,'#232c20',.7,'#12241f88')
    ring(c,x,z,r,'#1f3121',.9,k==='cactus'?'#809464':'#50623d')
    if(k==='palm'){
      for(let i=0;i<6;i++){
        const a=i*PI/3
        ring(c,x+.6*r*Math.cos(a),z+.6*r*Math.sin(a),.34*r,'#304832',.65,'#9dba75')
      }
    }else ring(c,x-.23*r,z-.24*r,r*.55,'',0,'#81905e')
    return
  }
  // The passes are edged with joined outcrops. Shade the rock faces
  // together so a pass reads as a gap in the cliffs at overview scale.
  if(k==='rock'&&o.s>4){
    const a=w*S/2,b=d*S/2
    c.beginPath()
    c.moveTo(x-a,z-b*.46);c.lineTo(x-.36*a,z-b);c.lineTo(x+.63*a,z-b)
    c.lineTo(x+a,z+.24*b);c.lineTo(x+.72*a,z+b);c.lineTo(x-.62*a,z+.85*b)
    c.lineTo(x-a,z+.45*b);c.closePath()
    c.fillStyle='#6b6050';c.fill()
    c.beginPath();c.moveTo(x-a,z-b*.46);c.lineTo(x-.36*a,z-b)
    c.lineTo(x+.63*a,z-b);c.lineTo(x+.17*a,z+.12*b);c.closePath()
    c.fillStyle=o.r?'#8e8068':'#ab9877';c.fill()
    return
  }
  if(k==='rock'||k==='fountain'||k==='kiln'){
    const r=w*S*.5
    ring(c,x+1,z+1.6,r,'',0,'#18211dbb')
    ring(c,x,z,r,k==='fountain'?'#eee3bd':'#34382c',1.1,k==='fountain'?'#58a5ba':k==='kiln'?'#a45f43':'#8b856e')
    ring(c,x-r*.19,z-r*.22,r*.56,'',0,k==='kiln'?'#40352b':'#fff6cf46')
    return
  }
  const a=fieldTypes[k][1]*o.s*S,b=fieldTypes[k][2]*o.s*S
  c.save()
  c.translate(x,z)
  const shadow=Math.min(h,8)
  c.fillStyle='#151b18ab';c.fillRect(-w*S/2+shadow*.45,-d*S/2+shadow*.84,w*S,d*S)
  c.rotate(o.r*PI/2)
  const form=europeanForm(k)
  const roof=form||['casa','bodega','iglesia','posada'].includes(k)
  const color=roof?'#be704f':k==='tent'?'#88936a':k==='armor'?'#656949':k==='truck'?'#bdbeaa':
    k==='reeds'||k==='hedge'?'#476637':k==='redoubt'?'#b0936e':k==='rubble'||k==='scree'?'#797971':'#ccaa77'
  const light=roof?'#f0ac76':k==='tent'?'#ced6a1':'#edd9ac'
  c.fillStyle=color;c.fillRect(-a/2,-b/2,a,b)
  if(roof||k==='tent'){
    const long=a>b
    c.fillStyle=light;c.fillRect(-a/2,-b/2,long?a:a/2,long?b/2:b)
    c.fillStyle='#7e553c';c.fillRect(long?-a/2:-.5,long?-.5:-b/2,long?a:1,long?1:b)
    if(form?.damage){
      const t=form.damage===1?.41:.79
      c.fillStyle='#4f463f'
      c.fillRect(a*(.5-t),b*(.5-t),a*t,b*t)
      c.fillStyle='#9f8062'
      for(let i=0;i<5;i++)c.fillRect(a*(.4-t*(i%3)/3),b*(.4-t*(i%2)/2),a*.08,b*.08)
    }
    if(k==='iglesia'||form?.family==='church'){
      c.fillStyle='#fff6d6';c.fillRect(-2,-11,4,22);c.fillRect(-8,-5,16,4)
    }
  }else if(k==='truck'||k==='armor'||k==='wreck'){
    c.fillStyle='#2c302b';c.fillRect(-a*.46,-b*.27,a*.92,b*.17)
    c.fillStyle='#737767';c.fillRect(-a*.36,0,a*.72,b*.45)
    if(k==='armor')ring(c,0,0,a*.29,'#22302b',.85,'#bbc095')
  }else if(k==='mast'){
    ring(c,0,0,a*.74,'#efce96',1.25,'#181f1f')
    ring(c,0,0,a*.31,'',0,'#f3ce92')
  }
  c.strokeStyle='#26251d';c.lineWidth=Math.min(1.25,b*.26,a*.26)
  c.strokeRect(-a/2,-b/2,a,b)
  c.restore()
}
function landscape({map,X,S,terrain,live},canvas=mapCanvas(),viewport){
  // Resolve narrow walls and passages in the 3× planning view.
  const resolution=terrain.arid?2:1
  if(canvas.width!==N*resolution)canvas.width=canvas.height=N*resolution
  const c=canvas.getContext('2d');c.setTransform(resolution,0,0,resolution,0,0)
  const zoom=viewport?.zoom??1
  if(viewport){
    // During pan and wheel bursts reuse the overview relief. At rest
    // resample just the visible square, even on the largest field.
    const dx=-N*viewport.vx,dz=-N*viewport.vz
    if(viewport.fast)c.drawImage(contours(terrain,S),dx,dz,N*zoom,N*zoom)
    else c.drawImage(contours(terrain,viewport.S,viewport),0,0)
    c.translate(dx,dz)
    S=viewport.S;X=viewport.X
  }else c.drawImage(contours(terrain,S),0,0)
  c.lineJoin='round';c.lineCap='round'
  if(hasVillage(map))villagePlan(c,X,map)
  for(const w of terrain.waters??[]){
    const bank=new Path2D()
    c.beginPath()
    waterTriangles(w,terrain.height,(a,b,d)=>{
      c.moveTo(X(a.x),X(a.z));c.lineTo(X(b.x),X(b.z));c.lineTo(X(d.x),X(d.z));c.closePath()
      for(const [p,q] of [[a,b],[b,d],[d,a]])if(!p.depth&&!q.depth){
        bank.moveTo(X(p.x),X(p.z));bank.lineTo(X(q.x),X(q.z))
      }
    })
    c.fillStyle='#346f80';c.fill()
    c.strokeStyle='#8bc4c9';c.lineWidth=Math.max(1,S*.44);c.stroke(bank)
  }
  if(streetSurface(map)){
    for(const r of map.roads)route(c,X,r,'#bfb39f',8*S)
    for(const r of map.roads)route(c,X,r,'#626362',5.6*S)
    if(map.theater.roads==='paved')for(const r of map.roads)route(c,X,r,'#efddb7a3',.18*S,[2*S,3*S])
  }else if(terrain.arid){
    for(const row of terrain.field.rows)route(c,X,row,'#76ada2',1.2*S)
    for(const r of map.roads)route(c,X,r,'#201e177d',4.1*S)
    for(const r of map.roads)route(c,X,r,'#aa926c',3*S)
    for(const r of map.roads)route(c,X,r,'#e7d4a7a8',1.4*S)
  }else for(const r of map.roads){
    route(c,X,r,'#97886b70',23*S/6);route(c,X,r,'#ccb79162',16*S/6);route(c,X,r,'#d5c59f81',1.55,[6,6])
  }
  for(const o of map.items){
    // In play the live vehicle symbols move with the squad.
    if(live&&o.k==='jeep')continue
    const x=X(o.x),z=X(o.z),{w,d,h}=size(o)
    if(o.k==='sign'&&!terrain.arid){
      ring(c,x,z,4*o.s,'#f1f0e9',1,'#ae4535')
    }else if(terrain.arid&&o.k!=='jeep'||!Object.hasOwn(types,o.k)){
      if(h)drySymbol(c,o,x,z,w,d,h,S)
    }else if(o.k==='fir'||o.k==='bush'){
      const r=canopyRadius(o.k)*S*o.s
      ring(c,x-3,z+5,r,'#253b30',1,'#12251dd6')
      ring(c,x,z,r*.76,'#5c766040',1,'#38533d')
      ring(c,x,z,r*.47,'#445e4399',1,'#506548')
    }else if(o.k==='rock'){
      c.fillStyle='#96968b';c.strokeStyle='#504e44';c.lineWidth=2
      c.beginPath();c.ellipse(x,z,w*S*.58,d*S*.52,.27,0,TAU);c.fill();c.stroke()
    }else if(h){
      c.save();c.translate(x,z);c.rotate(o.r*PI/2)
      const a=fieldTypes[o.k][1]*S*o.s,b=fieldTypes[o.k][2]*S*o.s
      c.fillStyle='#111e19aa';c.fillRect(-a/2-h*1.14,-b/2+h*1.95,a,b)
      c.fillStyle=h>=3?'#ab9f86':'#98947e';c.strokeStyle='#2e342e';c.lineWidth=1.6
      c.fillRect(-a/2,-b/2,a,b);c.strokeRect(-a/2,-b/2,a,b)
      if(h>3){
        c.fillStyle='#e1d9bb5e';c.fillRect(-a/2,-b/2,a/2,b)
        c.fillStyle='#534833';c.fillRect(-6,b/2-3,12,4)
      }
      if(o.k==='chapel'){c.fillStyle='#655738';c.fillRect(-2,-12,4,25);c.fillRect(-9,-5,18,4)}
      if(o.k==='jeep'){
        c.fillStyle='#172721';c.fillRect(-a*.56,-b*.4,a*1.12,b*.8)
        c.fillStyle='#91b881';c.fillRect(-a*.43,-b*.48,a*.86,b*.96)
        c.fillStyle='#283b2c';c.fillRect(-a*.37,-b*.16,a*.74,b*.48)
        c.fillStyle='#fff0b2';c.fillRect(-a*.34,-b*.45,a*.68,b*.09)
      }
      if(o.k==='truck'){
        c.fillStyle='#28342c';c.fillRect(-a*.6,-b*.37,a*1.2,b*.75)
        c.fillStyle='#e2bf80';c.fillRect(-a*.45,-b*.45,a*.9,b*.28)
        c.fillStyle='#9ea58a';c.fillRect(-a*.44,-b*.08,a*.88,b*.55)
      }
      if(o.k==='armor'){
        c.fillStyle='#13201d';c.fillRect(-a*.58,-b*.48,a*1.16,b*.96)
        c.fillStyle='#878f6d';c.fillRect(-a*.4,-b*.46,a*.8,b*.92)
        c.fillStyle='#e0bd81';c.fillRect(-a*.27,-b*.4,a*.54,b*.11)
        ring(c,0,0,a*.28,'#24312b',2,'#c2c4a2')
      }
      c.restore()
    }
  }
  c.strokeStyle=terrain.arid?'#f1ebd13c':'#dfe7d623';c.lineWidth=1
  for(let i=1;i<32;i++){
    c.globalAlpha=i%4?.33:1
    const a=i*30*zoom,end=N*zoom
    c.beginPath();c.moveTo(a,0);c.lineTo(a,end);c.moveTo(0,a);c.lineTo(end,a);c.stroke()
  }
  c.globalAlpha=1
  return canvas
}
// Bring names out into the open margins so the order cursor can follow
// every lane. These callouts identify fixed terrain, never patrols.
function villagePlaces(c,X,{west,east},field){
  c.save()
  c.lineJoin='round'
  const ink='#f3ebd2'
  function place(x,z,offset,name,kind){
    const u=X(x),v=X(z),a=u+offset,d=Math.sign(offset)
    c.strokeStyle='#0e1815eb';c.lineWidth=4
    c.beginPath();c.moveTo(u+8*d,v);c.lineTo(a-10*d,v);c.stroke()
    c.strokeStyle='#d6ceb2';c.lineWidth=1.8;c.stroke()
    c.font='600 24px Condensed';c.textBaseline='middle';c.textAlign=d>0?'left':'right'
    c.strokeStyle='#14221eee';c.lineWidth=7;c.strokeText(name,a,v)
    c.fillStyle=ink;c.fillText(name,a,v)
    c.save();c.translate(u,v)
    c.strokeStyle='#202820';c.lineWidth=3;c.fillStyle=ink
    if(kind==='post'){
      c.fillRect(-12,-5,24,10);c.strokeRect(-12,-5,24,10)
      c.beginPath()
      for(const i of [-8,0,8]){c.moveTo(i-3,4);c.lineTo(i+3,-4)}
      c.stroke()
    }else if(kind==='field'){
      for(const x of [-6,0,6]){c.strokeRect(x-1,-9,2,18);c.fillRect(x-1,-9,2,18)}
    }else{
      c.beginPath();c.moveTo(0,-10);c.lineTo(11,8);c.lineTo(-11,8);c.closePath();c.fill();c.stroke()
      if(kind==='camp'){
        c.beginPath();c.moveTo(-3,8);c.lineTo(0,2);c.lineTo(3,8);c.stroke()
      }else ring(c,0,2,2.3,'',0,'#202820')
    }
    c.restore()
  }
  place(28,-294,99,'FINAL POST','post')
  place(-13,-302,-110,'WEST POST','post')
  place(8,-222,-103,'NORTH PASS','post')
  place(-4,34,129,'SOUTH GATE','post')
  place(west.x,west.z,-123,'WEST CAMP','camp')
  place(east.x,east.z,120,'EAST CAMP','camp')
  place(field.x,field.z,-91,'AGAVE FIELD','field')
  place(62,79,101,'EAST WASH','wash')
  c.restore()
}
function floorPlans(c,{map,X,S},zoom){
  // Every shape comes from a world-oriented collision box. Omitted
  // stretches of the wall are the actual walkable doors of this room.
  const rect=({x,z,w,d},color,min=0)=>{
    const width=Math.max(w*S,min),depth=Math.max(d*S,min)
    c.fillStyle=color
    c.fillRect(X(x)-width/2,X(z)-depth/2,width,depth)
  }
  for(const room of map.rooms){
    const {w,d}=size(room)
    rect({x:room.x,z:room.z,w,d},room.k==='tent'?'#384533':'#422f29')
    for(const block of room.plan.solids){
      if(block.kind==='wall'||block.kind==='partition')rect(block,'#ffe4b8',2/zoom)
      else rect(block,block.h>1.8?'#cc9062':'#a76947')
    }
    for(const {x,z,w,dx} of room.plan.doors){
      // Green thresholds remain visible even on the thinnest tent walls.
      rect({x,z,w:dx?.64:w,d:dx?w:.64},'#82c7a5')
    }
  }
  if(!map.operation?.story)for(const o of map.items)if(o.k==='desk')rect({...o,...size(o)},GOLD)
}
function caseMarker(c,X,site,zoom){
  const x=X(site.x),y=X(site.z),dir=site.x<0?-1:1
  const {search,done}=site
  const color=done?ALPHA:search?.blocked?FOE:GOLD
  const status=done?'COPIED':!search?site.file.toUpperCase():search.blocked?'EXPOSED':Math.floor(search.elapsed/SEARCH_SECONDS*100)+'%'
  const name=site.name.toUpperCase()
  c.save();c.translate(x,y)
  if(zoom===1){
    const edge=dir*(site.code==='C'?163:122)
    c.strokeStyle=color;c.lineWidth=2
    c.beginPath();c.moveTo(0,0);c.lineTo(edge,0);c.stroke()
    c.font='600 31px Condensed'
    const width=Math.max(c.measureText(name).width,109)+24
    const left=dir<0?edge-width:edge
    c.fillStyle='#0c1616ee';c.fillRect(left,-32,width,64)
    c.fillStyle=color;c.fillRect(edge,-32,3*dir,64)
    const center=left+width/2
    label(c,center,-12,name,'#f9f0d9','center','600 31px Condensed',false)
    label(c,center,15,site.code+' · '+status,color,'center','600 23px Condensed',false)
  }else if(search)label(c,0,-46,status,color,'center','600 24px Condensed')
  c.save();c.rotate(PI/4);c.fillStyle='#101e1a';c.fillRect(-20,-20,40,40)
  c.fillStyle=color;c.fillRect(-17,-17,34,34);c.restore()
  label(c,0,0,site.code,'#0d1d1c','center','600 30px Condensed',false)
  c.restore()
}
function scaleAndGrid(c,S,zoom,arid){
  // Put the grid letters at the visible top and left on zoom as well.
  const {e,f}=c.getTransform(),cell=N/8*zoom
  c.save();c.resetTransform()
  const gridColor=arid?'#e2e5d7c9':'#d1dccc95',font=arid?'600 21px Condensed':'16px Mono'
  for(let i=0;i<8;i++){
    const center=offset=>(clamp(offset+cell*i,0,N)+clamp(offset+cell*(i+1),0,N))/2
    const x=center(e),y=center(f)
    if(x>20&&x<N-20)label(c,x,17,String.fromCharCode(65+i),gridColor,'center',font,false)
    if(y>28&&y<N-28)label(c,16,y,i+1,gridColor,'center',font,false)
  }
  c.fillStyle='#dbe7d4';c.beginPath();c.moveTo(913,32);c.lineTo(903,65);c.lineTo(913,57);c.lineTo(923,65);c.fill()
  label(c,913,82,'N','#f4f5df','center','600 21px Condensed',false)
  const metres=arid?(zoom>1?60/zoom:50):S<4?[5,10,20,50,100,200].find(m=>m*S*zoom>=75):20/zoom
  const length=metres*S*zoom
  c.fillStyle='#03140a99';c.fillRect(23,904,length+24,40)
  c.fillStyle='#d0d7c8';c.fillRect(34,928,length,3);c.fillRect(34,920,3,9);c.fillRect(31+length,920,3,9)
  label(c,34+length/2,917,metres+' M','#e1e4d8','center',font,false)
  c.restore()
}
// A whole camp can fit under a single label on the 2 km overview.
// Offset the callouts, preserving the true positions of the pins.
function rescueLabels(c,X,markers,limit=N){
  const occupied=markers.map(([p])=>[X(p.x),X(p.z)])
  occupied.push([920,42],[920,76],[102,920])
  const labels=[]
  for(const [p,text,color,half=82] of markers){
    if(!text)continue
    const x=X(p.x),z=X(p.z)
    for(const direction of [-1,1,0]){
      const a=clamp(x+direction*(half+26),half,limit-half)
      const b=[0,-35,35,-70,70,-105,105,-140,140].map(d=>z+d).find(y=>
        y>20&&y<limit-20&&occupied.every(([u,v])=>Math.abs(a-u)>half+13||Math.abs(y-v)>30))
      if(b==null)continue
      c.beginPath();c.moveTo(x,z);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=1.4;c.stroke()
      occupied.push([a,b]);labels.push([a,b,text,color])
      break
    }
  }
  for(const args of labels)label(c,...args)
}
function objective(c,X,p,name,color,hide=false,limit=N){
  const x=X(p.x),z=X(p.z)
  c.save();c.translate(x,z);c.rotate(PI*.25)
  c.lineWidth=2.7;c.strokeStyle=color;c.fillStyle='#14201ad9'
  c.fillRect(-11,-11,22,22);c.strokeRect(-11,-11,22,22)
  c.fillStyle=color;c.fillRect(-5,-5,10,10);c.restore()
  if(!hide)label(c,clamp(x,67,limit-69),z<44?z+32:z-29,name,color,'center','600 20px Condensed')
}
export function goalColor(g){
  if(g.done)return ALPHA
  if(!available(g))return LOCKED
  if(g.contested||g.breach>0)return FOE
  return g.optional?OPTIONAL:GOLD
}
function operationPins(c,chart,X,S,sim,side,extract,cursor){
  const {map}=chart,op=sim?.operation??map.operation,goals=currentStage(op).goals
  const {e,f}=c.getTransform()
  const frame={left:12-e,top:12-f,right:N-12-e,bottom:N-12-f}
  const marks=[],used=[{x:915-e,y:54-f,half:30,high:40},{x:95-e,y:916-f,half:83,high:32}]
  const reserve=(p,half=16)=>used.push({x:X(p.x),y:X(p.z),half,high:half})
  const pin=(p,text,color)=>{
    const x=X(p.x),y=X(p.z)
    reserve(p)
    if(x>=-e&&x<=N-e&&y>=-f&&y<=N-f)marks.push({x,y,text,color})
  }
  // During deployment show the first stage, never the hidden patrols or
  // their future positions. A rally for survival is advisory, with no zone.
  const exit=goals.some(g=>g.kind==='extract')
  if(hasExit(op)){
    ring(c,X(extract.x),X(extract.z),EXFIL*S,ALPHA,2.5,'#9dffcd1f')
    if(!exit)pin(extract,'LZ',ALPHA)
  }
  for(const g of goals){
    const x=X(g.x),z=X(g.z),color=goalColor(g),radius=goalRadius(g)
    c.save()
    if(g.optional||!available(g))c.setLineDash([7,5])
    if(radius&&g.kind!=='extract')ring(c,x,z,radius*S,color,2,color+'19')
    if(g.kind==='disable'&&!g.done){
      const vehicles=sim?.vehicles??map.items.filter(v=>v.k==='truck'||v.k==='armor')
      const target=vehicles[g.vehicle]
      if(target){
        route(c,X,[g,target],color,2,[5,5])
        ring(c,X(target.x),X(target.z),11,color,2)
        reserve(target)
      }
    }
    if(g.optional||!available(g))c.setLineDash([7,5])
    objective(c,X,g,'',color,true)
    c.restore()
    const status=!available(g)||g.breach>0||g.contested||g.kind==='extract'&&sim?.coop?
      goalStatus(g,sim,side).toUpperCase():
      g.elapsed>0?remaining(g.seconds,g.elapsed)+'s':g.kind==='survive'?'RALLY':g.kind.toUpperCase()
    pin(g,g.code+' · '+status,color)
  }
  if(op.support>1&&(!sim||sim.squads[side].some(u=>u.waiting))){
    const col=side?BRAVO:ALPHA
    ring(c,X(op.rally.x),X(op.rally.z),9,col,2,'#061814')
    pin(op.rally,'SUPPORT · '+op.support,col)
  }
  if(sim){
    if(cursor)reserve(cursor,24)
    for(const p of sim.friendlies)if(!p.waiting)reserve(p,p.role==='leader'?21:11)
    for(const team of sim.teams)for(const {points} of squadRoutes(team))for(const p of points)reserve(p,18)
  }else{
    pin(at(map,'alpha'),'ALPHA',ALPHA)
    pin(at(map,'bravo'),'BRAVO',BRAVO)
  }
  const size=Math.round(clamp(12*N/(chart.canvas.clientWidth||N),25,45))
  const font='600 '+size+'px Condensed'
  c.font=font
  for(const mark of marks){
    const half=c.measureText(mark.text).width/2+size*.35
    const box=mark.box=placeLabel(mark.x,mark.y,half,size*.64,used,frame)
    if(!box)continue
    c.beginPath();c.moveTo(mark.x,mark.y);c.lineTo(box.x,box.y)
    c.strokeStyle=mark.color;c.lineWidth=2;c.stroke()
  }
  // Paint over all the leader lines, including those crossing another tag.
  chart.goalLabels=[]
  for(const {box,text,color} of marks)if(box){
    const {x,y,half,high}=box
    c.fillStyle='#081312ee'
    c.fillRect(x-half,y-high,2*half,2*high)
    label(c,x,y,text,color,'center',font,false)
    chart.goalLabels.push(box)
  }
}
function guard(c,X,g,dir,patrol=false){
  const x=X(g.x),z=X(g.z)
  c.save();c.translate(x,z);c.rotate(dir)
  c.fillStyle='#ff705637'
  c.beginPath();c.moveTo(0,0);c.arc(0,0,39,-PI/2-.8,-PI/2+.8);c.closePath();c.fill()
  c.strokeStyle='#451c12';c.lineWidth=2;c.fillStyle=patrol?'#feae7f':FOE
  c.beginPath();c.moveTo(0,-10);c.lineTo(8,6);c.lineTo(-8,6);c.closePath();c.fill();c.stroke()
  c.restore()
}
function intel(c,X,sim,side){
  for(const g of sim.guards){
    if(g.waiting)continue
    const tag=guardMarker(sim,side,g)
    if(!tag)continue
    if(sim.execution?.id===g.id)ring(c,X(g.x),X(g.z),22,sim.execution.pinned?GOLD:FOE,4)
    if(!tag.number){guard(c,X,g,g.yaw);continue}
    const x=X(g.x),z=X(g.z)
    c.save()
    c.fillStyle='#22090eee';c.strokeStyle='#ff625c';c.lineWidth=3
    if(!tag.ready)c.setLineDash([5,4])
    c.fillRect(x-12,z-13,24,26);c.strokeRect(x-12,z-13,24,26)
    label(c,x,z+.5,tag.number,'#ff726a','center','600 26px Condensed',false)
    c.restore()
  }
}
function routeStop(c,X,p,n,col,waiting,draft){
  const x=X(p.x),z=X(p.z),edge=waiting?GOLD:col
  const ink=draft?col:'#10201e',bg=draft?'#091617':col
  if(p.recon){
    // An eye and R prefix survive downscaling and distinguish a scan
    // from a move even when its colour is shared by both pairs.
    c.beginPath();c.moveTo(x-28,z)
    c.quadraticCurveTo(x,z-36,x+28,z);c.quadraticCurveTo(x,z+36,x-28,z)
    c.fillStyle=bg;c.fill();c.lineWidth=3;c.strokeStyle=edge;c.stroke()
  }else ring(c,x,z,14,edge,2.75,bg)
  label(c,x,z+.6,(p.recon?'R':'')+n,ink,'center','600 23px Condensed',false)
}
export class Chart {
  constructor(canvas,map,live=false){
    this.live=live
    this.canvas=canvas;canvas.width=canvas.height=N;this.ctx=canvas.getContext('2d')
    this.canvas.style.touchAction='none'
    this.map=map;this.rebuild()
  }
  rebuild(){
    this.terrain=this.map.terrain??alpine
    const {bound}=this.terrain,S=N/(2*bound)
    this.S=S;this.bound=bound;this.X=v=>(bound+v)*S
    this.base=landscape(this,this.base)
    this.legs=new Map()
    this.viewport=null;this.closeup=null
    this.editMap=null
  }
  // Zooming very large maps by CSS alone enlarges each texel and label
  // to the size of a building. Instead retain a single 960 px viewport.
  get wide(){return this.terrain.generated&&this.bound>112}
  windowAt(zoom,vx,vz,fast){
    const S=this.S*zoom
    return {S,X:v=>(v+this.bound)*S,zoom,vx,vz,fast}
  }
  editViewport(zoom,vx,vz,fast){
    this.viewport=zoom>1?this.windowAt(zoom,vx,vz,fast):null
    this.editMap=null
  }
  fromEvent(e,r=this.canvas.getBoundingClientRect(),focus=null,zoom=1){
    const b=this.bound
    if(this.viewport){
      const {vx,vz}=this.viewport
      zoom=this.viewport.zoom
      focus=pos((vx+.5)*2*b/zoom-b,(vz+.5)*2*b/zoom-b)
    }
    const coord=(f,center=0)=>clamp(center+(f*(2*b)-b)/zoom,1-b,b-1)
    return pos(coord((e.clientX-r.left)/r.width,focus?.x),coord((e.clientY-r.top)/r.height,focus?.z))
  }
  // Reuse the same navigation as the command preview. A line between
  // pins would otherwise advertise shortcuts straight through walls.
  plannedPath(world,origin,points){
    const path=[origin]
    for(const to of points){
      const from=path.at(-1)
      const key=[Math.floor(from.x),Math.floor(from.z),to.x,to.z].join('/')
      let leg=this.legs.get(key)
      if(!leg||!world.clear(from,leg[0],.354)){
        leg=world.nav.path(from,to)
        if(!leg.length)break
        if(this.legs.size>=96)this.legs.delete(this.legs.keys().next().value)
        this.legs.set(key,leg)
      }
      path.push(...leg)
    }
    return path
  }
  // The tactical map redraws live markers at 15 Hz. Cache the static
  // close-up until the player pans or changes scale again.
  closeLandscape(c,zoom){
    const {e,f}=c.getTransform(),vx=-e/N,vz=-f/N,now=performance.now()
    let view=this.closeup
    if(!view||view.vx!==vx||view.vz!==vz||view.zoom!==zoom){
      view=this.closeup=this.windowAt(zoom,vx,vz,true)
      view.at=now
      this.detail=landscape(this,this.detail,view)
    }else if(view.fast&&now-view.at>130){
      view.fast=false
      landscape(this,this.detail,view)
    }
    c.save();c.resetTransform();c.drawImage(this.detail,0,0);c.restore()
  }
  plot(c,sim,edit,side,group,zoom=1,markers=true,cursor=null){
    const m=this.map,arid=this.terrain.arid
    if(sim&&this.wide&&zoom>1)this.closeLandscape(c,zoom)
    else if(!this.viewport)c.drawImage(this.base,0,0,N,N)
    c.lineCap='round'
    if(zoom>1&&m.rooms)floorPlans(c,this,zoom)
    scaleAndGrid(c,this.S,zoom,arid)
    if(arid&&zoom===1)villagePlaces(c,this.X,m.camps,this.terrain.field)
    // Studio supplies its own pins while editing an operation. Keep the
    // usual ground, grid and viewport transform for its placement tools.
    if(edit&&!markers)return
    // Keep individual soldiers, reference marks and contacts legible
    // without covering whole courtyards under a magnified icon.
    const operation=sim?.operation??m.operation,zone=m.battlefield?.territory
    const factor=arid||this.wide||operation?zoom:1,limit=N*factor,S=this.S*factor
    const X=factor===1?this.X:v=>this.X(v)*factor
    c.save();c.scale(1/factor,1/factor)
    const extract=at(m,'extract'),vip=sim?sim.prisoner:at(m,'prisoner')
    if(sim){
      for(const v of sim.jeeps)if(v.side===-1){
        const x=X(v.x),z=X(v.z)
        c.save();c.translate(x,z);c.rotate(v.yaw)
        c.fillStyle='#091915';c.fillRect(-10,-15,20,30)
        c.fillStyle=ALPHA;c.fillRect(-7,-12,14,24)
        c.fillStyle='#142b28';c.fillRect(-6,-6,12,7)
        for(const i of [-1,1])for(const j of [-1,1])c.fillRect(i*8-2,j*8-4,4,8)
        c.restore()
        label(c,x,z+24,'JEEP',ALPHA,'center','600 16px Condensed')
      }
      for(const t of sim.vehicles)if(t.integrity<VEHICLES[t.k].integrity){
        const x=X(t.x),z=X(t.z)
        ring(c,x,z,11,t.integrity?GOLD:'#978e7b',2,'#18211fee')
        label(c,x,z,t.integrity?'!':'×',t.integrity?GOLD:'#d2c5aa','center','600 24px Condensed',false)
      }
      for(const mine of sim.mines){
        const x=X(mine.x),z=X(mine.z),col=sim.units[mine.owner].side?BRAVO:ALPHA
        c.save()
        if(mine.arm)c.setLineDash([6,5])
        ring(c,x,z,TOOLS.mine.radius*S,GOLD,2,GOLD+'22')
        c.restore()
        ring(c,x,z,10,col,2,'#0c1717')
        label(c,x,z+.4,'M',col,'center','600 17px Condensed',false)
      }
    }
    if(!operation&&!zone)ring(c,X(extract.x),X(extract.z),EXFIL*S,ALPHA,2.5,'#9dffcd1f')
    const verified=kind=>sim?.reports.some(r=>r.kind===kind)?' · SEEN':''
    const overview=this.wide&&zoom===1
    const prisoner=sim?.saved?'ESCORT':(m.teamRescue?'SCOUT':'PRISONER')+verified('scout')
    // Draw the actual objective radius under mission pins and squad routes.
    // Reserve its label alongside the case callouts at Ash Crossing.
    const task=!operation?.story&&fieldTask(sim?.battlefield,sim?.time)
    let callout
    if(task?.active){
      const p=task.point,title=task.title.toUpperCase(),color='#ffe594'
      c.save();c.setLineDash([9,6])
      ring(c,X(p.x),X(p.z),p.radius*S,color,3,color+'20')
      c.font='600 18px Condensed'
      callout=[p,title,color,Math.max(82,c.measureText(title).width/2+8)]
      c.restore()
      if(operation||!m.collectIntel)rescueLabels(c,X,[callout],limit)
    }
    if(operation?.story){
      // Suppress the objective layer, including optional battle boundaries.
      if(!sim)rescueLabels(c,X,[[at(m,'alpha'),'ALPHA',ALPHA],[at(m,'bravo'),'BRAVO',BRAVO]],limit)
    }else if(zone){
      const color=sim?.territory?.leader===0?ALPHA:sim?.territory?.leader===1?FOE:GOLD
      const x=X(zone.x),z=X(zone.z),radius=zone.radius*S
      ring(c,x,z,radius,'#071a19b3',6,color+'12')
      ring(c,x,z,radius,color,3)
      // These are reference names for incident calls, never scoring circles.
      // Suppress overlapping text until the player zooms closer.
      const labels=[]
      for(const p of m.battlefield.points){
        if(task?.active&&p.name===task.point.name)continue
        const px=X(p.x),pz=X(p.z)-20,title=p.name.toUpperCase()
        c.save()
        c.font='600 17px Condensed'
        const half=c.measureText(title).width/2+7
        c.restore()
        if(px<half||px>limit-half||pz<12||pz>limit-12||
          !sim&&Math.abs(x-px)<half+58&&Math.abs(z-pz)<58||
          labels.some(q=>Math.abs(px-q.x)<half+q.half&&Math.abs(pz-q.z)<24))continue
        label(c,px,pz,title,'#d6e2dc','center','600 17px Condensed')
        labels.push({x:px,z:pz,half})
      }
      if(sim){
        // Friendly positions are shared. Only identified or reported enemies
        // are marked by the normal scouting layer below.
        for(const u of sim.battlefield.teams[0])if(u.hp>0&&!u.waiting)
          ring(c,X(u.x),X(u.z),4.5,'#082724',1.5,ALPHA)
      }else{
        objective(c,X,zone,'',color,true)
        rescueLabels(c,X,[[zone,'CONTROL ZONE',color],
          [at(m,'alpha'),'ALPHA',ALPHA],[at(m,'bravo'),'BRAVO',BRAVO]],limit)
      }
    }else if(operation)operationPins(c,this,X,S,sim,side,extract,cursor)
    else if(m.collectIntel){
      // Studio's search points can be anywhere, including a tight cluster
      // on a large field. Give each its own label and a line to the desk.
      const cases=sim?.intel??m.intel,marks=[]
      for(const site of cases){
        const color=site.done?ALPHA:site.search?.blocked?FOE:GOLD
        const status=site.done?'COPIED':site.search?.blocked?'EXPOSED':
          site.search?Math.floor(site.search.elapsed/SEARCH_SECONDS*100)+'%':site.file.toUpperCase()
        if(edit)route(c,X,[m.items[site.index],site],color,2.4,[])
        objective(c,X,site,'',color,true)
        marks.push([site,site.code+' · '+status,color])
      }
      marks.push([extract,'EXTRACT',ALPHA])
      for(const [i,k] of ['alpha','bravo'].entries())
        marks.push([sim?.players[i]??at(m,k),overview&&!sim&&k.toUpperCase(),i?BRAVO:ALPHA])
      // Reserve the visible editor pins before laying out the callouts.
      // Unseen guards must never affect a player's tactical map.
      if(edit){
        marks.push([vip])
        for(const o of m.items)if(actors.includes(o.k)){
          marks.push([o])
          if(o.to)marks.push([o.to])
        }
        ring(c,X(vip.x),X(vip.z),8,'#9baba8',2)
      }
      if(callout)marks.push(callout)
      rescueLabels(c,X,marks,limit)
    }else if(overview){
      const a=at(m,'alpha'),b=at(m,'bravo')
      rescueLabels(c,X,[[vip,prisoner,GOLD],[extract,'EXTRACT'+verified('extract'),ALPHA],
        [sim?.players[0]??a,!sim&&'ALPHA',ALPHA],[sim?.players[1]??b,!sim&&'BRAVO',BRAVO]])
      objective(c,X,vip,prisoner,GOLD,true)
    }else if(m.intel){
      const x=X(extract.x),z=X(extract.z)
      ring(c,x,z,EXFIL*S+5,ALPHA,1.5)
      label(c,x-33-EXFIL*S,z,'EXTRACT',ALPHA,'right','600 28px Condensed')
      for(const site of sim?.intel??m.intel)caseMarker(c,X,site,zoom)
    }else{
      if(!edit)label(c,clamp(X(extract.x),74,limit-73),X(extract.z)>limit-60?X(extract.z)-48:X(extract.z)+47,'EXTRACT'+verified('extract'),ALPHA,'center','600 20px Condensed')
      else label(c,X(extract.x),X(extract.z)+(S<2?-22:0),'LZ',ALPHA)
      objective(c,X,vip,prisoner,GOLD,edit,limit)
    }
    if(!sim){
      for(const [i,name] of ['alpha','bravo'].entries()){
        const p=at(m,name),col=i===0?ALPHA:BRAVO
        arrow(c,X(p.x),X(p.z),p.heading??0,col,arid?1.88:1.37)
        if(overview||operation||zone)continue
        if(arid)label(c,X(p.x)+(i?30:-30),X(p.z),name.toUpperCase(),col,i?'left':'right','600 28px Condensed')
        else if(S<2)label(c,clamp(X(p.x)+(i?65:-65),60,limit-60),X(p.z),name.toUpperCase(),col)
        else label(c,clamp(X(p.x),60,limit-60),X(p.z)>limit-60?X(p.z)-28:X(p.z)+29,name.toUpperCase(),col)
      }
      if(edit)for(const o of m.items){
        if(!actors.includes(o.k))continue
        if(o.to){route(c,X,[o,o.to],FOE,2,[7,6]);ring(c,X(o.to.x),X(o.to.z),5,FOE,2)}
        guard(c,X,o,o.to?Math.atan2(o.to.x-o.x,o.z-o.to.z):o.r*PI/2,!!o.to)
      }
    }else{
      sim.players.forEach((p,i)=>{
        const col=i===0?ALPHA:BRAVO
        for(let j=0;j<2;j++){
          const o=sim.teams[i][j],who=sim.squads[i][2*j]
          if(who.waiting&&sim.squads[i][2*j+1].waiting)continue
          if(o.mode==='recon'){
            const partner=sim.squads[i][2*j+1],center=who.hp?who:partner
            if(center.hp){
              c.save()
              const x=X(center.x),z=X(center.z)
              c.setLineDash([7,7]);ring(c,x,z,38,col,2.4,col+'14')
              c.restore()
              const direction=x<140||j&&x<limit-140?1:-1
              label(c,x+direction*87,clamp(z,16,limit-16),(i?'B':'A')+(j+1)+' · RECON',col)
            }
          }
          if(o.mark)route(c,X,[who,o.mark],o.mode==='suppress'?FOE:col,2,[3,6])
          if(o.staged?.p){route(c,X,[who,o.staged.p],GOLD,2,[10,8]);ring(c,X(o.staged.p.x),X(o.staged.p.z),9,GOLD,2)}
        }
        for(const {pair,kind,points,first} of squadRoutes(sim.teams[i])){
          const selected=side===i&&(!pair||!group||group===pair)
          const draft=kind==='draft',staged=kind==='staged',paused=kind==='paused'
          c.save()
          c.globalAlpha=selected?1:.78
          for(const j of pair?[pair-1]:[0,1]){
            const who=sim.squads[i][2*j]
            const origin=who.hp?who:sim.squads[i][2*j+1]
            if(origin.hp){
              const path=arid?this.plannedPath(sim.world,origin,points):[origin,...points]
              route(c,X,path,col,selected?3.4:2,draft?[8,6]:staged?[3,6]:[])
            }
          }
          points.forEach((q,k)=>{
            const x=X(q.x),y=X(q.z)
            routeStop(c,X,q,first+k,col,staged||paused,draft||staged)
            if(!k){
              const id=(i?'B':'A')+pair
              label(c,clamp(x,56,limit-56),y<48?y+34:y-34,
                (pair?id:leaders[i].toUpperCase())+(paused?' Ⅱ':staged?' · WAIT':''),col)
            }
          })
          c.restore()
        }
        for(const a of sim.squads[i]){
          if(a.waiting||a.transport!=null)continue
          const x=X(a.x),z=X(a.z)
          ring(c,x,z,8,'#081c1b',2,a.hp?col:FOE)
          label(c,x,z+.5,a.dead?'×':a.hp?Math.floor(a.slot/2)+1:'+','#0c1717','center','600 15px Condensed',false)
        }
        if(side===i)ring(c,X(p.x),X(p.z),20,col,2)
        arrow(c,X(p.x),X(p.z),p.yaw,col,1.37)
        const ping=sim.pings[i]
        if(ping)objective(c,X,ping,ping.kind.toUpperCase(),ping.kind==='danger'?FOE:col,false,limit)
      })
      intel(c,X,sim,side)
    }
    c.restore()
  }
  draw({sim=null,edit=false,side=0,group=0,selected=null,cursor=null,draft=null,ghost=null,zoom=1,markers=true}={}){
    const {ctx:c,viewport}=this,{X,S}=viewport??this
    if(edit)c.resetTransform()
    if(edit&&this.editMarkers!==markers){this.editMap=null;this.editMarkers=markers}
    // MapEdits replaces the map on commit, undo and redo. Cache the fixed
    // markers, routes and labels only when a preview starts, so keyboard
    // nudges and other single paints don't need a second full canvas copy.
    if(edit&&!sim&&(viewport||cursor||this.editMap===this.map)){
      this.editLayer??=mapCanvas()
      if(this.editMap!==this.map){
        const layer=this.editLayer.getContext('2d')
        if(viewport){
          landscape(this,this.editLayer,viewport)
          layer.scale(viewport.zoom,viewport.zoom)
        }
        this.plot(layer,null,true,0,0,viewport?.zoom??1,markers)
        layer.resetTransform()
        this.editMap=this.map
      }
      c.drawImage(this.editLayer,0,0);c.lineCap='round'
    }else this.plot(c,sim,edit,side,group,zoom,markers,cursor)
    if(viewport)c.translate(-viewport.vx*N,-viewport.vz*N)
    if(selected){
      const {w,d}=size(selected)
      const x=X(selected.x),z=X(selected.z),a=Math.max(w*S+10,28),b=Math.max(d*S+10,28)
      c.strokeStyle='#fff6d6';c.lineWidth=3;c.setLineDash([9,4]);c.strokeRect(x-a/2,z-b/2,a,b);c.setLineDash([])
    }
    if(cursor){
      const x=X(cursor.x),z=X(cursor.z)
      if(draft)route(c,X,[draft,cursor],GOLD,3,[8,6])
      if(ghost){const {w,d}=size(ghost);c.fillStyle='#ffcf884d';c.fillRect(x-w*S/2,z-d*S/2,w*S,d*S)}
      c.save();c.translate(x,z)
      if(this.terrain.arid||this.wide||sim?.operation)c.scale(1/zoom,1/zoom)
      if(cursor.code){
        // Snapped to a case. Keep the site letter or route number clear.
        c.strokeStyle='#ffdb94';c.lineWidth=4
        for(let i=0;i<4;i++){
          c.beginPath();c.moveTo(-28,-13);c.lineTo(-28,-28);c.lineTo(-13,-28);c.stroke()
          c.rotate(PI/2)
        }
      }else{
        ring(c,0,0,14,'#ffcc75',2);c.strokeStyle='#ffcc75';c.lineWidth=2
        c.beginPath();c.moveTo(-25,0);c.lineTo(25,0);c.moveTo(0,-25);c.lineTo(0,25);c.stroke()
      }
      c.restore()
    }
  }
}
