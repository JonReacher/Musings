import {Texture} from 'three'
import {makeTexture,tint} from './mesh.js'
import {regionalFoliage} from './regions.js'
import {PI,TAU,rng} from './world.js'
import {wildflowers,leaf} from './high/botany.js'

const css=n=>'#'+n.toString(16).padStart(6,'0')

// Snow catches on upward-facing branch edges. Keep the original silhouette,
// opacity and UV orientation for the two card renderers and the shadow bake.
export function snowPine(pine){
  const texture=new Texture()
  function draw(){
    if(!pine.image?.width)return
    const canvas=document.createElement('canvas'),w=canvas.width=640,h=canvas.height=1280
    const c=canvas.getContext('2d')
    c.drawImage(pine.image,0,0,w,h)
    const pixels=c.getImageData(0,0,w,h),p=pixels.data
    for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k+=4){
      if(!p[k+3])continue
      const canopy=y<15?0:(p[k+3-w*12]+p[k+3-w*32]+p[k+3-w*60])/765
      const light=Math.max(0,Math.min(1,(p[k+1]-28)/78))
      const snow=Math.min(1,.77*(1-canopy)+.82*light)
      p[k]=31+212*snow
      p[k+1]=50+198*snow
      p[k+2]=55+200*snow
    }
    c.putImageData(pixels,0,0)
    texture.image=canvas;texture.needsUpdate=true
  }
  if(pine.image?.width)draw()
  else texture.userData.loaded=pine.userData.loaded.then(draw)
  return texture
}

// Broad folded leaves over the ordinary ground cover in humid climates.
// The crease catches light while a darker underside hangs over the ground.
function fronds(c,r,baseX,baseY,leaf,tip){
  for(let j=0;j<9;j++){
    const sign=j%2?1:-1,dx=sign*(17+77*r()),dy=49+98*r()
    const x=baseX+dx,y=baseY-dy*.72
    const midX=baseX+dx*.42,midY=baseY-dy
    for(const side of [-1,1]){
      c.beginPath();c.moveTo(baseX,baseY)
      c.quadraticCurveTo(midX+side*11,midY+side*8,x,y)
      c.quadraticCurveTo(midX,midY,baseX,baseY)
      c.fillStyle=css(tint(side===sign?leaf:tip,.65+r()*.41));c.fill()
    }
  }
}

// High fields use four quarters of the same atlas. A meadow, a dry
// tussock, occasional wildflowers or ferns, and the taller bank sedges.
export function tufts(region='classic',high=false,meadow=false){
  return makeTexture(512,meadow?512:256,c=>{
    const r=rng(741)
    const h=256,local=region!=='classic'
    for(let col=0;col<(meadow?4:2);col++){
      const bank=col===3,dry=meadow&&col===1
      const palette=regionalFoliage(bank&&region!=='snow'?'alpine':region)
      c.save();c.translate((col%2)*256,col>1?256:0)
      c.beginPath();c.rect(0,0,256,256);c.clip()
      for(let j=0;j<(bank?134:dry?145:183);j++){
        const x=11+232*r(),y=h+2-r()*(meadow?42:28),lean=((x-128)*.31+(r()-.5)*74)*(bank?.63:1)
        const full=Math.pow(Math.sin(x/256*PI),.8)
        const head=j%(bank?9:meadow&&!dry?23:13)===0
        const size=(head?155+r()*70:bank?87+r()*129:24+r()*(col?118:155))*full+14
        const dx=Math.max(3,Math.min(253,x+lean)),dy=Math.max(9,y-size),m=r(),b=.82+r()*1.67
        const g=c.createLinearGradient(0,254,0,dy)
        if(dry&&region!=='snow'){
          g.addColorStop(0,css(palette.shade))
          g.addColorStop(.57,css(tint(palette.tip,.49+.4*m)))
          g.addColorStop(1,css(tint(region==='desert'?0xe6bc7e:0xc6ae6f,.76+.3*m)))
        }else if(local||bank){
          g.addColorStop(0,css(palette.shade))
          g.addColorStop(.54,css(tint(palette.leaf,.78+.46*m)))
          g.addColorStop(1,css(tint(palette.tip,.78+.31*m)))
        }else{
          g.addColorStop(0,'#485530')
          g.addColorStop(.54,col?(m>.63?'#7b8045':'#5d6d39'):(m>.69?'#aa914a':'#73783e'))
          g.addColorStop(1,head?'#c4ac6d':(col?'#a6ad68':m>.48?'#c9aa5d':'#a2a154'))
        }
        c.fillStyle=g;c.beginPath();c.moveTo(x-b,y)
        c.quadraticCurveTo(x+lean*.13-b,dy+size*.28,dx,dy)
        c.quadraticCurveTo(x+lean*.13+b*.84,dy+size*.36,x+b,y);c.fill()
        if(head){
          c.fillStyle=bank?'#927043':local?css(tint(palette.tip,1.15)):col?'#ebdca4':'#d2bd80'
          for(let k=0;k<4;k++){
            c.beginPath();c.ellipse(dx-k*(dx-x)*.033,dy+6*k,1.7,6,(k%2?.47:-.45)+lean*.016,0,TAU);c.fill()
          }
        }
      }
      if(high&&region!=='snow'&&(!meadow||col===2))wildflowers(c,col)
      if((region==='tropical'||region==='forest'&&col)&&(!meadow||col===2||region==='tropical'&&!col))
        fronds(c,r,128,h,palette.leaf,palette.tip)
      c.restore()
    }
  })
}

// Alpine scrub has low branching fans unlike the upright pine canopy.
// Leaf pairs are drawn back to front with darker inner branches.
export function scrubMap(region='classic',high=false){
  return makeTexture(512,512,c=>{
    const r=rng(1541)
    const palette=regionalFoliage(region),broad=region==='tropical'
    for(let layer=0;layer<4;layer++){
      for(let j=0;j<21;j++){
        const f=(r()-.5)*2
        const endX=258+f*211,endY=73+layer*34+121*f*f+r()*107
        const x0=251+f*102,y0=548,midX=x0+(endX-x0)*.26,midY=(y0+endY)*.5
        c.lineCap='round';c.lineWidth=5.1-layer*.41;c.strokeStyle='#4b3e29'
        c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(midX,midY,endX,endY);c.stroke()
        for(let z=0;z<9;z++){
          const t=.31+z*.083,sign=(z%2?1:-1)
          const x=x0*((1-t)**2)+2*midX*t*(1-t)+endX*t*t,y=y0+t*(endY-y0)
          const u=Math.max(15,Math.min(495,x+sign*(14+r()*48))),v=y-18-r()*39
          c.strokeStyle='#4e522a';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
          for(let k=0;k<6;k++){
            const p=k*.173,x2=x+(u-x)*p,y2=y+(v-y)*p
            const a=(k%2?1:-1)*.81+.32*sign+(.5-r())*.67
            const l=(5+r()*10)*(broad?1.54:1)
            const u2=x2+Math.sin(a)*l*.8,v2=y2-Math.cos(a)*l*.69
            const lum=Math.floor(19+r()*15+14*(1-y2/510)+4*(layer===0?1:-1))
            const hue=Math.floor(62+r()*28)
            const base=y2>354?palette.shade:y2<228&&lum>35?palette.tip:palette.leaf
            if(high){
              const berries=k===5&&z%3===0&&j%3===0&&region!=='desert'
              leaf(c,u2,v2,a,l,lum,hue+9,berries,region==='classic'?null:base)
            }else{
              c.beginPath();c.ellipse(u2,v2,l*.45,l,a,0,TAU)
              c.fillStyle=region==='classic'?'hsl('+hue+' 32% '+lum+'%)':css(tint(base,.58+lum/90))
              c.fill()
            }
          }
        }
      }
    }
    if(broad)for(const x of [133,246,349])fronds(c,r,x,412,palette.leaf,palette.tip)
  })
}

// Each WebGL grass card needs one distance decision for all four corners.
// Pack the root XZ, height and original vertex light in eight bytes. Position
// and UV arrays remain unchanged for software rendering. Use 1/32 m roots
// on the widest map. Heights and light are both in [0,2).
export function tuftData(positions,lights,precision=256){
  const data=new Int16Array(lights.length*4)
  for(let i=0;i<lights.length;i+=4){
    const p=i*3
    const x=Math.round((positions[p]+positions[p+3])*precision/2)
    const z=Math.round((positions[p+2]+positions[p+5])*precision/2)
    const h=Math.round((positions[p+7]-positions[p+4])*16384)
    for(let j=i;j<i+4;j++){
      data[4*j]=x;data[4*j+1]=z;data[4*j+2]=h;data[4*j+3]=Math.round(lights[j]*16384)
    }
  }
  return data
}

// Original pack cutouts. A partial height range skips the scrub roots
// when its upper branches are wrapped around an oak or poplar crown.
export function packCards(o,ground,draw){
  const {k,x,z,s}=o
  if(k==='hedge'){
    for(let j=-2;j<=2;j++)for(const side of [-1,1]){
      const u=x+(o.r%2?side*.55:j*1.08)*s,v=z+(o.r%2?j*1.08:side*.55)*s
      draw(u,ground(u,v)-.095*s,v,s*2.09,s*2.34,o.r*PI/2+.16*side,.98,1,0,1)
    }
    // Close the short ends. Twelve cards also give CardOrder three
    // complete groups of four even with a single hedge on the map.
    for(const side of [-1,1]){
      const u=x+(o.r%2?0:side*2.53)*s,v=z+(o.r%2?side*2.53:0)*s
      draw(u,ground(u,v)-.095*s,v,s*1.94,s*2.31,(o.r+1)*PI/2,.94,1,0,1)
    }
  }
  if(k!=='oak'&&k!=='poplar')return
  const y=ground(x,z),tall=k==='poplar'
  for(let i=0;i<24;i++){
    const a=x*3+z+i*2.4,j=i%4,w=(tall?2.05:3.6)*s
    const r=s*(tall?1.44-j*.14:3.45-.47*j)
    const u=x+Math.cos(a)*r,v=z+Math.sin(a)*r
    const h=(tall?4.4:3.47)*s
    draw(u,y+s*((tall?2.8:3.14)+j*(tall?1.84:1.07)),v,w,h,
      a+PI*.5+.23*Math.sin(i),.84+j*.08,1,.025,.76,0,true)
  }
}
