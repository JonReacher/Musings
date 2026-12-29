import vista from '../assets/sierra-seca.webp'
import deck from '../assets/range-bench.webp'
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
export function mesa(c,w,h,f,yaw,pitch,high=false){
  const y=f*Math.tan(pitch)
  c.fillStyle='#a0988b';c.fillRect(-w/2,-h/2,w,h)
  if(!ridge.naturalWidth)return
  const peaks=background(high)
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
    if(top> -h/2)c.drawImage(peaks,0,0,peaks.width,1,0,-h,width,h+1)
    if(top+height<h/2)c.drawImage(peaks,0,peaks.height-1,peaks.width,1,0,height-1,width,h)
    c.drawImage(peaks,0,0,width+.6,height)
    c.restore()
  }
  c.restore()
}

export function bench(c,w,h,f,bench,p,high=false){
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
    c.drawImage(wood,-width/2,0,width,height)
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
export function firingLine(canvas,high=false){
  const {width:w,height:h}=canvas,c=canvas.getContext('2d')
  const peaks=background(high),wood=tabletop(high)
  c.imageSmoothingQuality='high'
  c.drawImage(peaks,0,h*.575-w/3*horizon,w,w/3)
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
      c.drawImage(wood,0,j*wood.height/depth,wood.width*.912,wood.height/depth,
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
