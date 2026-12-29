// A single distance field follows the exact ground triangles. A second
// surface would float above edits and fight the terrain at low view angles.
// At each intersection keep the nearest centreline, so the two sidewalks
// stop at the cross street. R=240 at centre, 128 at the gutter, 80 at 4 m.
export function bakeStreets(pixels,width,span,roads){
  const step=span/width,base=(step-span)/2
  const lo=x=>Math.max(0,Math.ceil((x-6-base)/step))
  const hi=x=>Math.min(width-1,Math.floor((x+6-base)/step))
  for(const line of roads)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i],dx=b.x-a.x,dz=b.z-a.z,len=dx*dx+dz*dz||1
    const z0=lo(Math.min(a.z,b.z)),z1=hi(Math.max(a.z,b.z))
    // Bound each scanline separately. A diagonal road can be 2.8 km
    // long, but only a handful of texels across on a large field.
    for(let j=z0;j<=z1;j++){
      const z=base+step*j-a.z
      const x0=dz?a.x+dx*Math.max(0,Math.min(1,(z-6)/dz)):a.x
      const x1=dz?a.x+dx*Math.max(0,Math.min(1,(z+6)/dz)):b.x
      const stop=hi(Math.max(x0,x1))
      for(let k=lo(Math.min(x0,x1));k<=stop;k++){
        const x=base+step*k-a.x,t=Math.max(0,Math.min(1,(x*dx+z*dz)/len))
        const offset=4*(j*width+k)
        const r=240-40*Math.sqrt((x-dx*t)**2+(z-dz*t)**2)
        if(r>pixels[offset])pixels[offset]=r
      }
    }
  }
}

// Deterministic, repeating 6.4 m material. Keep road and walk in separate
// channels so the two can share one fetch and a mip chain. The blue and
// alpha channels carry relief and exposed earth for enhanced lighting.
const tiles={}
function hash(x,y){
  const n=Math.imul(x,73856093)^Math.imul(y,19349663)
  return (Math.imul(n^(n>>>15),1597334677)>>>0)/4294967296
}
function stone(x,z,wide,worn=false){
  const rows=wide?8:32,cols=wide?6:20
  const v=z*rows/512,j=Math.floor(v)
  const u=x*cols/512+(j&1)*.5+(wide?0:hash(53,j&(rows-1))*.32),i=Math.floor(u)
  const m=hash((i+cols)%cols,j&(rows-1))
  const a=(.5-Math.abs(u-i-.5))*512/cols,b=(.5-Math.abs(v-j-.5))*512/rows
  // Round corners and bevel the edge facing the afternoon sun.
  const d=Math.min(a,b)-Math.max(0,(wide?3.5:2.2)-Math.max(a,b))*.42
  if(worn){
    // Granite setts rounded by traffic. A lip catches the light and
    // the opposite broken arris falls into the joint. Vary each block
    // independently, keeping the existing 6.4 m repeat and mip chain.
    const sun=a<b?(u-i>.5?.55:-.65):(v-j>.5?-1:1)
    const crown=Math.min(1,(d-.52)/3.1)
    const top=wide?140+45*m:109+64*m
    if(crown<=0)return 67+16*m
    const pit=m<.087?.77:1
    const rim=(1-crown)*(70*sun-14)
    return pit*(top+rim+7*crown-18*Math.max(0,1-4*crown))
  }
  const top=wide?181+22*m:106+54*m
  if(d<.6)return wide?74:49
  const edge=wide?3.3:2.5
  const sun=a<b?(u-i>.5?.5:-.5):(v-j>.5?-1:1)
  return top+(sun*61-21)*Math.max(0,1-(d-.6)/edge)
}
function fracture(x,z){
  // Cracked asphalt around spalled patches, exposing the older setts.
  const a=(x-219)/69,b=(z-133)/49,c=(x-428)/43,d=(z-364)/82
  const rim=Math.min(a*a+b*b,c*c+d*d,((x-38)/21)**2+((z-299)/32)**2)
  const u=x*.049087,v=z*.061359
  const damage=rim+.18*Math.sin(u*3+v)+.31*Math.sin(v*2)-.19*Math.sin(u+2*v)
  return Math.max(0,Math.min(1,1.48-damage))
}
function cracked(x,z){
  // Distance to a fault between two irregular patches of tarmac. The
  // jittered sites wrap at both tile edges.
  const u=x/64,v=z/64
  let one=6,two=6
  for(let j=Math.floor(v)-1;j<=Math.floor(v)+1;j++)
    for(let i=Math.floor(u)-1;i<=Math.floor(u)+1;i++){
      const a=u-i-.11-hash(i&7,j&7)*.78,b=v-j-.11-hash((j&7)+31,i&7)*.78
      const d=a*a+b*b
      if(d<one){two=one;one=d}
      else if(d<two)two=d
    }
  return two-one
}
export function pavingTile(kind,region,high=false){
  const worn=kind==='broken'&&region==='europe'
  const key=(high?'detail-':'')+(worn?'setts':kind)
  if(tiles[key])return tiles[key]
  const data=new Uint8ClampedArray(512*512*4)
  const broken=kind==='broken'
  for(let z=0,k=0;z<512;z++)for(let x=0;x<512;x++,k+=4){
    const wave=Math.sin(x*Math.PI/32+z*Math.PI/128)
    const fine=hash(x,z)-.5
    const scuff=hash(x>>4,z>>4)-.5
    const grit=25*fine+3*wave+4*scuff
    const u=x+wave*.51+fine*.44,v=z+.54*Math.sin((x+z)*Math.PI/64)+fine*.38
    // Interrupted rows of old stone survive across the European
    // street. Elsewhere the modern tarmac reveals them only in holes.
    const a=worn?u+Math.sin(z*Math.PI/128)*1.28+fine*.87:u
    const b=worn?v+1.42*Math.sin((x-z)*Math.PI/128)+scuff*1.7+fine*.82:v
    const cobble=stone(a,b,false,worn)
    let walk=stone(a,b,true,worn)+grit*.56,road=cobble+grit,exposed=0
    if(worn){
      const chip=fracture(u,v)+fine*.43+scuff*.26
      const fault=cracked(a+2*wave,b+scuff*1.6+Math.sin(x*Math.PI/16))
      road+=grit*.44+scuff*12+wave*3
      walk+=grit*.63
      if(chip>.28){
        exposed=Math.min(1,chip)
        const pit=chip>.68?86+grit*2.78:road*(.83-.38*(chip<.42))
        road=pit
        walk=.97*pit
      }else if(fault<.024&&wave+chip>-.16){
        road*=.61
        walk*=.57
      }
    }else if(kind!=='cobbles'){
      road=84+grit*1.38
      if(broken){
        const crack=cracked(u+wave*2.1,v+scuff*1.6+Math.sin(x*Math.PI/16))
        const chipped=fracture(u,v)+fine*.35+scuff*.12
        if(chipped>.33){
          exposed=Math.min(1,chipped)
          const soil=chipped>.81?cobble*.74:111+grit*2
          road=soil-37*(chipped<.45)
          walk=soil*.96
        }else if(crack<.039&&wave<.8){
          road*=.46;walk*=.52
        }
      }
    }
    if(high){
      // Bake edge chipping, aggregate and slanted scuffs once. Sample
      // wrapped neighbours so the same material repeats across a block.
      const rim=stone(u-1.27,v+1.06,false)-stone(u+1.27,v-1.06,false)
      const shoulder=stone(u-1.81,v+1.42,true)-stone(u+1.81,v-1.42,true)
      const pebbles=hash(x>>1,z>>1)-.5,patch=hash(x>>3,z>>3)-.5
      const grain=fine*17+pebbles*16+patch*11
      const chips=pebbles<-.383&&fine<-.1?22:0
      const scuffs=wave>.839&&scuff<-.29?11:0
      road=Math.max(17,road+grain-chips-scuffs+(kind==='cobbles'?rim*.256:(patch+pebbles)*6))
      walk=Math.max(19,walk+grain-chips*.782+shoulder*.291)
    }
    data[k]=road;data[k+1]=walk
    data[k+2]=worn?road*.83:kind==='cobbles'?(high?cobble*.61+road*.39:cobble):road*.58+grit*.23
    data[k+3]=exposed*255
  }
  return tiles[key]=new Uint8Array(data.buffer)
}

// Extra channel only on a field with cut earth. Keep the raw contact,
// cliff and road masks intact for shade, collision-independent vegetation
// and the other shaders. A firing step exposes soil. A shell crater also
// chars the depression. Wreckage and rock fragments are separate meshes.
export function disturbedSoil(map,span,width=1024){
  if(!(map.version>=4))return
  const step=span/width,base=(step-span)/2
  let soil
  function mark(x,z,radius,crater){
    soil??=new Uint8Array(width*width)
    const lo=a=>Math.max(0,Math.ceil((a-radius*1.1-base)/step))
    const hi=a=>Math.min(width-1,Math.floor((a+radius*1.1-base)/step))
    const stopX=hi(x),stopZ=hi(z)
    for(let j=lo(z);j<=stopZ;j++)for(let i=lo(x);i<=stopX;i++){
      const u=(base+i*step-x)/radius,v=(base+j*step-z)/radius
      const noise=hash(i,j)-.5
      const d=(crater?Math.sqrt(u*u+v*v):Math.max(Math.abs(u),Math.abs(v)))+.08*noise
      if(d>=1)continue
      const heat=crater?Math.max(0,1-d*1.41):0
      const shade=Math.min(255,(119+136*heat+noise*29)*Math.min(1,(1-d)*6))
      const k=j*width+i
      if(soil[k]<shade)soil[k]=shade
    }
  }
  for(const o of map.items){
    if(o.k==='crater')mark(o.x,o.z,4.5*o.s,true)
    if(o.k==='redoubt')mark(o.x,o.z,6*o.s,false)
  }
  return soil
}
