import test from 'node:test'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {emptyMap,item,roadDist,rng} from '../src/world.js'
import {regionNames,theaterDefaults} from '../src/theater.js'
import {bakeStreets,disturbedSoil,pavingTile} from '../src/paving.js'
import {fieldSurface,meadowGrain,streetTone} from '../src/field-surface.js'
import {fieldCover,groundTones,regionalFoliage,surfaceFor} from '../src/regions.js'
import {regionalHorizon,regionalRim} from '../src/horizon.js'

const settings=(region,roads='trail',detail='high')=>({...theaterDefaults,region,roads,detail})
const map=(region,roads)=>({...emptyMap(),version:4,theater:settings(region,roads)})
const regions=Object.keys(regionNames).filter(k=>k!=='classic')

test('every Studio pack has distinct baked ground and foliage tones, including the original valley',()=>{
  const brightness=c=>2*(c>>16)+5*(c>>8&255)+(c&255)
  assert.deepEqual(Object.keys(groundTones).sort(),Object.keys(regionNames).sort())
  const crowns=new Set()
  for(const region of Object.keys(regionNames)){
    const {shade,leaf,tip}=regionalFoliage(region)
    crowns.add(leaf)
    assert.ok(brightness(shade)<brightness(leaf)&&brightness(leaf)<brightness(tip),region)
    const [low,high]=groundTones[region]
    assert.ok(brightness(low)<brightness(high),region)
    if(region==='desert'||region==='snow')continue
    const green=leaf>>8&255
    assert.ok(green>Math.max(leaf>>16,leaf&255)&&green<150,region)
  }
  assert.equal(crowns.size,Object.keys(regionNames).length)
})

test('turf and trail grain avoid repeating along the texture axes and rotated diagonals',()=>{
  // White noise isolates the UV mapping from the source photograph.
  // Check both the old mirror periods and the two rotated 512 px lattices.
  const roll=rng(97),page=Uint32Array.from({length:512**2},()=>
    Math.floor(256*roll())|(Math.floor(256*roll())<<16))
  for(const street of [false,true])for(const high of [false,true]){
    const dx=street?230:460,dz=street?103:205
    const shifts=[[512,0],[0,512],[1024,0],[0,1024],[2048,0],[dx,dz],[-dz,dx],
      street?[131,-314]:[261,-628]]
    for(const [x,z] of shifts)for(const channel of [0,16]){
      let aa=0,bb=0,ab=0
      const grain=(u,v)=>((meadowGrain(page,u,v,street,high)>>channel)&255)-127.5
      for(let u=-1827;u<2000;u+=47)for(let v=-2012;v<2000;v+=41){
        const a=grain(u,v),b=grain(u+x,v+z)
        aa+=a*a;bb+=b*b;ab+=a*b
      }
      assert.ok(aa>1e7,'Lost fine contrast')
      assert.ok(Math.abs(ab)/Math.sqrt(aa*bb)<.07,'Repeat at '+x+', '+z)
    }
  }
})

test('street distances agree with the world at turns, crossings, duplicate points and clipped ends',()=>{
  const roads=[
    [{x:-80,z:0},{x:0,z:0},{x:31,z:-28},{x:31,z:-28}],
    [{x:8,z:78},{x:8,z:-22},{x:51,z:-6}],
    [{x:-989,z:901},{x:971,z:-932}]
  ]
  for(const span of [164,196,548,2036]){
    const width=1024,pixels=new Uint8ClampedArray(4*width*width)
    bakeStreets(pixels,width,span,roads)
    let samples=0
    for(let j=0;j<width;j+=3)for(let i=0;i<width;i+=5){
      const x=((i+.5)/width-.5)*span,z=((j+.5)/width-.5)*span
      const reference=Math.max(0,240-40*roadDist(roads,x,z))
      assert.ok(Math.abs(pixels[(j*width+i)*4]-reference)<=.501)
      if(reference>0)samples++
    }
    assert.ok(samples>300)
    const original=pixels.slice()
    bakeStreets(pixels,width,span,[...roads].reverse())
    assert.deepEqual(original,pixels)
  }
})

test('paving channels retain distinct setts, bare asphalt, damage and slab joints',()=>{
  const stone=pavingTile('cobbles'),damaged=pavingTile('broken'),tar=pavingTile('paved')
  assert.equal(stone.length,512*512*4)
  let chips=0,bricks=0,slabs=0
  for(let i=0;i<stone.length;i+=4){
    if(damaged[i+3]>100)chips++
    if(stone[i]>tar[i]+35)bricks++
    if(tar[i+1]>tar[i]+50)slabs++
    assert.equal(stone[i+1],tar[i+1])
  }
  assert.ok(chips>11000&&chips<120000)
  assert.ok(bricks>80000&&slabs>150000)
  const testTile=0x699970
  assert.deepEqual([0,79,80,118,119,122,128,134,240,254,255].map(p=>streetTone(p,testTile)),
    [112,112,153,153,68,149,54,105,105,112,112])
})

test('street and foliage styles stay dormant in legacy metadata, and each regional palette is distinct',()=>{
  for(const version of [1,2,3])assert.equal(surfaceFor({...map('snow','paved'),version}),null)
  assert.equal(surfaceFor(map('classic')),null)
  assert.equal(new Set(regions.map(region=>groundTones[region][0])).size,9)
  assert.equal(new Set(regions.map(region=>regionalFoliage(region).leaf)).size,9)
  for(const region of regions)assert.ok(fieldCover[region][0]>0&&fieldCover[region][1]>0)
  assert.ok(fieldCover.snow[0]<fieldCover.forest[0])
})

test('excavated soil follows enlarged craters and firing steps without touching the input light map',()=>{
  const m=map('europe','broken')
  m.items.push(item('crater',0,0,0,1.5),item('redoubt',22,0,0,.75))
  const soil=disturbedSoil(m,256)
  const at=(x,z)=>512+4*x+(512+4*z)*1024
  assert.ok(soil[at(0,0)]>224)
  assert.ok(soil[at(3,0)]>soil[at(5,0)])
  assert.equal(soil[at(8,0)],0)
  assert.ok(soil[at(24,2)]>80&&soil[at(22,0)]<140)
  assert.equal(soil[at(28,0)],0)
  assert.equal(disturbedSoil({...m,version:3},256),undefined)
  const mask=new Uint32Array(1024**2).fill(0xfffffff0),grass=new Uint32Array(512**2).fill(0x006b00)
  const f=fieldSurface(m.theater,mask,grass,null,null,soil)
  assert.equal(fieldSurface(m.theater,mask,grass,null,f,soil),f)
  assert.equal(f.color[at(0,0)]>>>24,254)
  assert.equal(f.color[at(9,0)]>>>24,240)
  assert.ok((f.color[at(0,0)]&255)<(f.color[at(9,0)]&255)/2)
  assert.equal(mask[at(0,0)],0xfffffff0)
})

test('every horizon stays beyond playable ground and preserves the grid beneath outlying structures',()=>{
  const terrain={bound:80,height:(x,z)=>3*Math.sin(x*.01)+z*.028}
  const m=map('classic')
  assert.equal(regionalRim(m,terrain,null),terrain)
  assert.equal(regionalRim(m,terrain,m.theater),terrain)
  m.items.push(item('church',7,-79,0,2))
  for(const region of regions){
    const counts=[]
    for(const detail of ['basic','high']){
      const s=settings(region,'trail',detail),rim=regionalRim(m,terrain,s)
      for(let z=-96;z<=80;z+=2)for(let x=-80;x<=80;x+=2)assert.equal(rim.height(x,z),terrain.height(x,z))
      if(region==='coast')assert.ok(rim.height(0,-110)<rim.level&&rim.level<terrain.height(0,-96))
      const b=new Batch()
      b.use=()=>b
      regionalHorizon(m,rim,()=>b,s)
      assert.ok(b.positions.length>100)
      for(let i=0;i<b.positions.length;i+=3){
        assert.ok(Number.isFinite(b.positions[i+1]))
        assert.ok(Math.max(Math.abs(b.positions[i]),Math.abs(b.positions[i+2]))>terrain.bound,region)
      }
      counts.push(b.positions.length)
    }
    assert.ok(counts[0]<counts[1],region)
  }
})
