import vista from '../assets/sierra-seca.webp'
import deck from '../assets/range-bench.webp'
import {rng} from './world.js'
import {cameraAir,lampGain} from './atmosphere.js'
import {benchSpacing,benches} from './range-session.js'
import {landscapeImage} from './high/materials.js'

// The range has a fixed shooting line. Keep the distant ridge at infinity,
// translate the foreground for each bench, and project the actual stands
// separately. One point on the horizon stays fixed under magnification.
function texture(src){
  const image=new Image()
  image.src=src
  return image
}
const ridge=texture(vista),table=texture(deck)
let mountains,workbench
export const landscapeReady=Promise.all([ridge.decode(),table.decode()])
function background(high){
  return high?(mountains??=landscapeImage(ridge,true,true)):ridge
}
function tabletop(high){
  return high?(workbench??=landscapeImage(table,false,false,{alpha:true})):table
}
const horizon=339/724
// The range is a fixed photographic backdrop. Develop the two layers
// once, before projection, so zoom and sight adjustments move the moon,
// stars, stands and bench together. The original daylight art stays intact.
const dark=new WeakMap()
function afterDark(image){
  if(dark.has(image))return dark.get(image)
  const canvas=document.createElement('canvas'),{width:w,height:h}=image
  canvas.width=w;canvas.height=h
  const c=canvas.getContext('2d')
  c.drawImage(image,0,0)
  const frame=c.getImageData(0,0,w,h),a=frame.data,sky=image===ridge||image===mountains
  for(let j=0,i=0;j<h;j++){
    const t=j/h
    for(let x=0;x<w;x++,i+=4){
      const l=.375*a[i]+.5*a[i+1]+.125*a[i+2]
      if(sky){
        const k=1-.57*Math.max(0,1-2.6*t)
        a[i]=l*k*.098;a[i+1]=l*k*.176;a[i+2]=l*k*.286
      }else{
        // Shielded task light directly over each firing position.
        const u=x/w-.44,v=t-.63,light=.48/(1+17*u*u+7*v*v)
        a[i]=l*.092+a[i]*light;a[i+1]=l*.15+a[i+1]*light*.79;a[i+2]=l*.23+a[i+2]*light*.48
      }
    }
  }
  c.putImageData(frame,0,0)
  if(sky){
    const random=rng(472)
    for(let i=0;i<315;i++){
      c.fillStyle='rgba(209,228,255,'+(.07+.44*random())+')'
      c.fillRect(w*random(),.213*h*random(),1.17,1.17)
    }
  }
  dark.set(image,canvas)
  return canvas
}
// The fixed range photograph has no depth buffer. Reconstruct the ground
// from its horizon and keep the high sky, bench and hands clear.
function rangeMist(c,w,h,f,y,night,visibility){
  const air=cameraAir({visibility},night)
  const tint=night?'25,36,53':'196,190,178'
  const mist=c.createLinearGradient(0,y-.5*f,0,y+.5*f)
  for(const [height,distance] of [[-.5,0],[-.23,24],[-.12,48],[-.05,130],[0,950],
    [.01,162],[.02,81],[.04,40.5],[.08,20.25],[.16,10.125],[.5,3.24]])
    mist.addColorStop(.5+height,'rgba('+tint+','+(1-lampGain(air,distance))+')')
  c.fillStyle=mist
  c.fillRect(-w/2,-h/2,w,h)
}

export function mesa(c,w,h,f,yaw,pitch,night=false,high=false,visibility=0){
  const y=f*Math.tan(pitch)
  c.fillStyle='#a0988b';c.fillRect(-w/2,-h/2,w,h)
  if(!ridge.naturalWidth)return
  const peaks=background(high)
  const sky=night?afterDark(peaks):peaks
  const width=Math.max(f*3.18,w*1.16),height=Math.max(f*1.43,h*1.12)
  const x=-width/2-yaw*f,top=y-height*horizon
  c.save()
  c.imageSmoothingQuality='high'
  for(let i=-1;i<=1;i++){
    if(x+(i+1)*width< -w/2||x+i*width>w/2)continue
    c.save()
    c.translate(x+(i===1?2:0)*width,top)
    if(i)c.scale(-1,1)
    // Extend only high sky and near ground at steep viewing angles.
    if(top> -h/2)c.drawImage(sky,0,0,peaks.width,1,0,-h,width,h+1)
    if(top+height<h/2)c.drawImage(sky,0,peaks.height-1,peaks.width,1,0,height-1,width,h)
    c.drawImage(sky,0,0,width+.6,height)
    c.restore()
  }
  if(night){
    const mx=x+.68*width,my=top+.174*height,r=height*.135
    const glow=c.createRadialGradient(mx,my,0,mx,my,r)
    glow.addColorStop(0,'#d3e4ff82');glow.addColorStop(.24,'#b6d6ff38');glow.addColorStop(1,'#aacaff00')
    c.fillStyle=glow;c.fillRect(mx-r,my-r,2*r,2*r)
    c.fillStyle='#f3f8ff';c.beginPath();c.arc(mx,my,height*.007,0,Math.PI*2);c.fill()
  }
  if(visibility)rangeMist(c,w,h,f,y,night,visibility)
  c.restore()
}

export function bench(c,w,h,f,bench,p,night=false,high=false){
  if(!table.naturalWidth)return
  const tilt=Math.tan(p.pitch),y=f*(.084+tilt)
  if(y>h/2)return
  const wood=tabletop(high)
  const width=2.24*f,height=Math.max(.78*f,h/2-y+.015*f)
  for(let i=0;i<benches;i++){
    const x=f*((i-bench)*benchSpacing-Math.tan(p.yaw)*.8)
    if(x-width/2>w/2||x+width/2< -w/2)continue
    c.save();c.translate(x,y)
    c.save()
    if(i%2)c.scale(-1,1)
    c.drawImage(night?afterDark(wood):wood,-width/2,0,width,height)
    c.restore()
    if(high){
      // Riveted brass edging around the existing station number.
      c.fillStyle='#100e0990';c.fillRect(-.565*f,.379*height,.215*f,.12*height)
      c.fillStyle='#bf985e';c.fillRect(-.564*f,.375*height,.208*f,.112*height)
      for(const x of [-.557,-.363])for(const y of [.388,.472]){
        c.fillStyle='#412f1c'
        c.beginPath();c.arc(x*f,y*height,.0041*f,0,2*Math.PI);c.fill()
      }
    }
    c.fillStyle='#171a18c9';c.fillRect(-.55*f,.387*height,.18*f,.088*height)
    c.fillStyle='#f3d9a6';c.textBaseline='middle';c.textAlign='center'
    c.font='bold '+.042*f+'px monospace'
    c.fillText('SS 0'+(i+1),-.46*f,.432*height)
    c.restore()
  }
}

// The lobby looks over the entire firing line, aligned with the seat list.
// Foreshorten the near edge of each deck toward the common vanishing point.
export function firingLine(canvas,night=false,high=false,visibility=0){
  const {width:w,height:h}=canvas,c=canvas.getContext('2d')
  const peaks=background(high),wood=tabletop(high)
  c.imageSmoothingQuality='high'
  c.drawImage(night?afterDark(peaks):peaks,0,h*.575-w/3*horizon,w,w/3)
  if(visibility){
    c.save();c.translate(w/2,h/2)
    rangeMist(c,w,h,w/3,h*.075,night,visibility)
    c.restore()
  }
  const deck=night?afterDark(wood):wood
  const spacing=w/benches,top=Math.round(h*.59),depth=h-top
  for(let i=0;i<benches;i++){
    c.save()
    const center=(i+.5)*spacing
    c.translate(center,top)
    c.fillStyle='#33241480'
    c.beginPath()
    c.ellipse(.05*spacing,.89*depth,.52*spacing,.45*depth,0,0,Math.PI*2)
    c.fill()
    if(i%2)c.scale(-1,1)
    for(let j=0;j<depth;j++){
      const scale=.78+.22*j/depth,width=spacing*.95*scale
      const shift=(w/2-center)*.32*(1-scale)*(i%2?-1:1)
      c.drawImage(deck,0,j*wood.height/depth,wood.width*.912,wood.height/depth,
        shift-width/2,j,width,1)
    }
    c.restore()
    c.fillStyle='#151917cf'
    c.fillRect(center-32,h-46,64,36)
    c.fillStyle='#f8e4b9'
    c.font='bold 26px monospace';c.textAlign='center'
    c.fillText('0'+(i+1),center,h-19)
  }
}
