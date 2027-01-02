import test from 'node:test'
import assert from 'node:assert/strict'
import {Sensor,NORMAL,NIGHT,THERMAL,nextVision,nightGain,heatOf} from '../src/vision.js'

const w=319,h=181,n=w*h,center=n>>1
const sensor=new Sensor(w,h)
function frame(mode,color,time=0,gain=1,depth){
  const pixels=new Uint32Array(n).fill(color)
  sensor.apply(pixels,mode,time,gain,depth)
  return pixels
}
const green=c=>c>>8&255

test('the camera cycles once through both sensors and returns to an untouched frame',()=>{
  assert.deepEqual([NORMAL,NIGHT,THERMAL].map(nextVision),[NIGHT,THERMAL,NORMAL])
  assert(frame(NORMAL,0x76543210).every(c=>c===0x76543210))
})

test('the optic darkens the corners symmetrically and leaves the edges open',()=>{
  for(const [x,y] of [[w,h],[h,w],[960,540],[854,480],[1440,620]]){
    const {aperture:a}=new Sensor(x,y)
    assert(a[0]<8&&a[(y>>1)*x+(x>>1)]===255)
    assert(a[x>>1]>175&&a[(y>>1)*x]>175)
    assert(a.filter(t=>t<128).length<a.length*.02)
    for(let i=0;i<a.length;i+=17){
      assert.equal(a[i],a[a.length-i-1])
      assert.equal(a[i],a[i+x-1-2*(i%x)])
    }
  }
})

test('phosphor lifts shade, compresses highlights and adds subtle, time-varying grain',()=>{
  const gain=(shade,z)=>nightGain({handShade:{value:shade},handSun:{value:{z}}})
  assert(gain(.2,0)>gain(1,0)&&gain(1,0)>gain(1,-1))
  const a=frame(NIGHT,0xff303030),b=frame(NIGHT,0xff303030,.1)
  assert.deepEqual(a,frame(NIGHT,0xff303030))
  assert(green(a[center])>48)
  assert(green(frame(NIGHT,0xff303030,0,gain(.2,0))[center])>green(a[center]))
  assert(green(frame(NIGHT,0xffd0d0d0)[center])<255)
  let energy=0
  for(let i=0;i<n;i++){
    const c=a[i]
    assert.equal(c>>>24,255)
    if(sensor.aperture[i]>180)assert(green(c)>2*Math.max(c&255,c>>16&255))
    energy+=(green(c)-green(b[i]))**2
  }
  const rms=Math.sqrt(energy/n)
  assert(rms>2&&rms<10)
  // Light spreads to the dark side of a bright edge, then falls away.
  const lit=new Uint32Array(n).fill(0xff303030)
  for(let y=0;y<h;y++)lit.fill(0xffffffff,y*w,y*w+(w>>1))
  sensor.apply(lit,NIGHT,0)
  assert(green(lit[center])>green(a[center])+10)
  assert.equal(lit[center+20],a[center+20])
})

test('white hot separates skin, clothes and cold metal at the same visible brightness',()=>{
  const dyes=Uint8Array.of(0,0,0,0,1,222,0,0,2,0,0,0)
  const [skin,cloth,gun]=heatOf({dyes},['skin','cloth','gun'])
  const value=heat=>green(frame(THERMAL,0xff404040^(heat<<24))[center])
  assert(value(skin)>value(cloth)&&value(cloth)>value(gun)+100)
  const image=frame(THERMAL,0xff84725a)
  assert(image.every(c=>(c>>>24)===255&&(c&255)===green(c)&&(c>>16&255)===green(c)))
  const sky=new Float32Array(n)
  assert(green(frame(THERMAL,0xff1044ff,0,1,sky)[center])<40)
  assert(green(frame(THERMAL,0xff1044ff)[center])>230)
})

test('thermal retains some contrast beyond visible fog and fades far heat toward ambient',()=>{
  const density=(Math.sqrt(20)-1)/65**2
  function signal(d,heat,fog=density){
    const rgb=new Uint32Array(n).fill(0xff404040^(heat<<24))
    sensor.apply(rgb,THERMAL,0,1,new Float32Array(n).fill(1/d),null,0,fog)
    return green(rgb[center])
  }
  const contrast=d=>signal(d,160)-signal(d,0)
  assert.equal(signal(1,160),signal(1,160,0))
  assert(contrast(35)>contrast(65))
  assert(contrast(65)>160*.05&&contrast(65)<160*.25)
  assert(contrast(145)<5)
})
