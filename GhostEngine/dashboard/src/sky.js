import {random,noise,TAU,clamp,lerp,rgb} from './math.js'

export const skies = {
  dawn: {top:0x527ab1, mid:0xe3a5aa, low:0xffdb9b, cloud:0x764f73, rim:0xffded2, sun:0xffedde,
    mist:0xefb7a8, water:0x4b7085, light:0xffcca0, shade:0x262a48, altitude:.09, azimuth:-.33},
  day: {top:0x2973bb, mid:0x78bfeb, low:0xfdeacd, cloud:0x97bbc8, rim:0xffffff, sun:0xfffef1,
    mist:0xb0cfdd, water:0x136180, light:0xffedbc, shade:0x152f4a, altitude:.259, azimuth:-.39},
  dusk: {top:0x564084, mid:0xe76873, low:0xffc475, cloud:0x7e4365, rim:0xffb36c, sun:0xfffbd0,
    mist:0xff8970, water:0x412f58, light:0xffad51, shade:0x261e38, altitude:.085, azimuth:-.345},
  night: {top:0x080e29, mid:0x253978, low:0x6c88ac, cloud:0x0a1539, rim:0x97abdf, sun:0xf1f9ff,
    mist:0x536791, water:0x08142d, light:0x6ca1dc, shade:0x050e24, altitude:.109, azimuth:-.37}
}
const css = n=>'#'+n.toString(16).padStart(6,'0')
const rgba = (n,a)=>'rgba('+rgb(n).join(',')+','+a+')'
function canvas(w,h) {
  const el=document.createElement('canvas')
  el.width=w; el.height=h
  return el.getContext('2d')
}

// Generate a cylindrical sky once per lighting change. The cloud field wraps
// at 2π. The sun itself uses the camera's perspective, including when zoomed.
const maps=new Map()
export function skyMap(time) {
  if(maps.has(time))return maps.get(time)
  const pal=skies[time], night=time==='night', day=time==='day'
  const rand=random(251), W=1952, H=208, ctx=canvas(W,H)
  const pixels=ctx.createImageData(W,H), data=pixels.data
  const top=rgb(pal.top),mid=rgb(pal.mid),low=rgb(pal.low),cloud=rgb(pal.cloud),rim=rgb(pal.rim)
  for(let x=0;x<W;x++) {
    const a=x/W*TAU-Math.PI
    const nx=Math.cos(a)*6, nz=Math.sin(a)*6
    for(let y=0;y<H;y++) {
      const e=(H-y)/W*TAU, k=clamp(e*2.35)
      const idx=(y*W+x)*4
      const depth=1/(e+.055), u=nx*depth*.16, v=nz*depth*.16
      const field=noise(u+92,v+55)*.57+noise(u*2.57+23,v*2.57)*.24+
        noise(u*6+17,v*6+4)*.125+noise(u*12,v*12)*.065+noise(u*32,v*32)*.032
      const cloudOpacity=clamp((field-(day?.50:.54))*7)*clamp(e*10)*.88
      const light=clamp(.96-(field-.54)*3.8+noise(u*4,v*4)*.17)
      for(let c=0;c<3;c++){
        const air=lerp(lerp(low[c],mid[c],clamp(k*2.02)),top[c],clamp((k-.32)*1.48))
        data[idx+c]=lerp(air,lerp(cloud[c],rim[c],light),cloudOpacity)+rand()*2
      }
      data[idx+3]=255
    }
  }
  ctx.putImageData(pixels,0,0)
  if(night) for(let i=0;i<1800;i++) {
    ctx.fillStyle=rgba(0xf0faff,rand()*.8)
    ctx.fillRect(rand()*W,rand()*H,rand()*1.4+.2,rand()*1.4+.2)
  }
  // Cache transparent ripple layers with the sky. The projection and
  // location of the reflection still follow the camera on each frame.
  const ripples=canvas(1120,350), highlights=canvas(300,350)
  const waterRand=random(933)
  for(let i=0;i<1250;i++){
    const t=waterRand()
    ripples.fillStyle=rgba(i%2?pal.water:pal.low,waterRand()*.29)
    ripples.fillRect(waterRand()*1120,350*t,waterRand()*(5+t*30),.35+t*waterRand()*1.6)
    if(i<320){
      const x=(waterRand()-.5)*(.43+.57*t)
      highlights.fillStyle=rgba(pal.sun,waterRand()*(.84-Math.abs(x)))
      highlights.fillRect(143+x*288,350*t,waterRand()*(9+t*28),.5+t*waterRand()*1.5)
    }
  }
  const result={map:ctx.canvas,ripples:ripples.canvas,highlights:highlights.canvas}
  maps.set(time,result)
  return result
}

export function drawSky(ctx,{map,ripples,highlights},cam,time) {
  const p=skies[time], night=time==='night', day=time==='day'
  const {width:w,height:h}=ctx.canvas
  const f=cam.focal*w/cam.width
  const horizon=.5*h-Math.tan(cam.pitch)*f
  const {width:tw,height:th}=map
  const sx=(1.5-cam.yaw/TAU%1)*tw, slice=16
  ctx.fillStyle=css(p.top)
  ctx.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=slice) {
    const x=(i-w/2)/f
    const a=Math.atan(x*Math.cos(cam.pitch)), b=Math.atan((x+slice/f)*Math.cos(cam.pitch))
    const tx=(sx+a*tw/TAU+tw)%tw, sw=(b-a)*tw/TAU
    const sh=th*f*TAU/tw/Math.cos(a)
    ctx.drawImage(map,tx,0,sw,th,i,horizon-sh,slice+.5,sh+2)
    if(tx+sw>tw)ctx.drawImage(map,0,0,sw,th,i,horizon-sh,slice+1,sh+2)
  }
  const ang=p.azimuth+cam.yaw
  const along=Math.cos(ang), vert=Math.tan(p.altitude)
  const z=along*Math.cos(cam.pitch)-vert*Math.sin(cam.pitch)
  const x=w/2+Math.sin(ang)*f/z
  const y=h/2-(vert*Math.cos(cam.pitch)+along*Math.sin(cam.pitch))*f/z
  const r=f*(night?.039:.059)/z
  const visible=z>.21
  if(visible){
    const glow=ctx.createRadialGradient(x,y,r*.4,x,y,r*(night?4.6:9))
    glow.addColorStop(0,rgba(p.sun,night?.45:.95))
    glow.addColorStop(.16,rgba(day?0xffffff:night?0x84bbff:0xffcc61,night?.18:.64))
    glow.addColorStop(.5,rgba(night?0x84bbff:day?0xffffff:0xffb144,night?.07:.28))
    glow.addColorStop(1,rgba(p.sun,0))
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=css(p.sun);ctx.fill()
  }
  const water=ctx.createLinearGradient(0,horizon,0,h)
  water.addColorStop(0,css(day?0xa4d4df:p.mist))
  water.addColorStop(.38,css(night?0x223763:day?0x509ab5:time==='dawn'?0xa4a3b6:0xd17d71))
  water.addColorStop(1,css(p.water))
  ctx.fillStyle=water
  ctx.fillRect(0,horizon,w,h-horizon)
  ctx.drawImage(ripples,0,horizon,w,h-horizon)
  if(visible) {
    const gleam=ctx.createLinearGradient(x-f*.24,0,x+f*.24,0)
    for(const t of [0,.25,.46,.5,.54,.75,1])
      gleam.addColorStop(t,rgba(night?0xa8d5fc:p.low,(1-Math.abs(t-.5)*2)**2*.84))
    ctx.fillStyle=gleam;ctx.fillRect(x-f*.24,horizon,f*.48,h-horizon)
    ctx.drawImage(highlights,x-f*.19,horizon,f*.38,h-horizon)
  }
}
