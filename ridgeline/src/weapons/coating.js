// One 512² page with a half-height panel for each finish. Every view samples
// the same artwork. A model-space projection registers the receiver, slide,
// stock and guard across separate meshes, with no seams between plates.
export const coatingPage=6
const forest=[0x414432,0x6b714e,0x535f42,0x978567,0x292f29,0xb4a884]
const sand=[0xaa895f,0xb59b76,0xd3be92,0x88745d,0x59493b,0xe0d4b4]
function hash(x,y){
  let h=Math.imul(x,172041373)^Math.imul(y,814811273)
  h=Math.imul(h^(h>>>16),0x7feb352d)
  return ((h^(h>>>15))>>>0)/4294967296
}
function roll(x,y){
  const i=Math.floor(x),j=Math.floor(y)
  let a=x-i,b=y-j
  a=a*a*(3-2*a);b=b*b*(3-2*b)
  return (hash(i,j)*(1-a)+hash(i+1,j)*a)*(1-b)+(hash(i,j+1)*(1-a)+hash(i+1,j+1)*a)*b
}
let page,worn
export function coatingMap(high=false){
  if(high){
    if(worn)return worn
    // Fine, directional wear across both camouflage patterns. Derive this
    // from the finished enamel so the two paint jobs stay registered.
    const raw=coatingMap(),data=new Uint8ClampedArray(raw)
    for(let y=0,j=0;y<512;y++)for(let x=0;x<512;x++,j+=4){
      const grain=hash(x+751,y-281)
      const streak=hash(x>>3,y)
      const nick=streak>.988&&grain>.27
      const glint=nick?32+grain*47:(grain-.5)*18+(streak-.5)*9
      for(let k=0;k<3;k++)data[j+k]+=glint
    }
    return worn=new Uint8Array(data.buffer)
  }
  if(page)return page
  page=new Uint8Array(512*512*4)
  for(let y=0,i=0;y<512;y++){
    const arid=y>=256,palette=arid?sand:forest
    for(let x=0;x<512;x++,i+=4){
      // Broad overlapping silhouettes, finer stenciled islands and
      // scattered chips. The sand version uses a stepped digital mask.
      const p=arid?x&~3:x,q=arid?y&~3:y
      const u=p+12*roll(p*.041,q*.054)+4*roll(q*.15,p*.23)
      const v=q+14*roll(q*.075,p*.043)-.34*u
      const large=roll(u*.039,v*.061)
      const small=roll((u-v)*.068,v*.127)
      const tone=large*.76+small*.24,mask=roll(u*.052-7,(v+u)*.06)
      let k=tone<.29?0:tone<.52?1:2
      if(mask>.58+.09*small)k=3
      if(small>.76&&tone<.63||mask<.2)k=4
      if(small<.16&&large>.42||mask>.81)k=5
      const rgb=palette[k]
      const gain=.92+.09*hash(x,y)+.055*roll(x*.3,y*.43)
      page[i]=(rgb>>16)*gain
      page[i+1]=(rgb>>8&255)*gain
      page[i+2]=(rgb&255)*gain
      page[i+3]=255
    }
  }
  return page
}
// A distinct channel ratio marks paintable pieces while the mesh is being
// built. It survives the tint and bevel operations. Replace it with a neutral
// multiplier here so black controls, screws and engravings remain unpainted.
export const primer=[0xa05078,0x964b70,0x804060]
export function coat(parts){
  const {colors,positions,grain}=parts,desert=parts.gun.slots.finish==='desert'
  for(let j=0;j<colors.length;j+=3){
    const r=colors[j]
    if(Math.abs(colors[j+1]-.5*r)>.007||Math.abs(colors[j+2]-.75*r)>.007||r<.15)continue
    colors[j]=colors[j+1]=colors[j+2]=r*255/160
    while(grain.length<j)grain.push(0,0,-1)
    const x=positions[j],y=positions[j+1],z=positions[j+2]
    const u=.173-.693*z+.39*x,v=.076-.786*y+.28*x
    grain[j]=Math.max(.003,Math.min(.997,u))
    grain[j+1]=Math.max(.007,Math.min(.493,v))+(desert?.5:0)
    grain[j+2]=coatingPage
  }
}
