// Ten 256 px paintings and twenty-four 128 px motifs share one sheet.
// Keep the small-cell boundary in sync with pixels.ts and light.js.
import {PlaneGeometry,CircleGeometry} from 'three'

export const PAINT=7,ILLUMINATED=8
export const art={
  window:0,amber:1,clock:2,rug:3,
  wheel:4,cab:5,canvas:6,gate:7,
  chart:8,rose:9,
  tile:10,grille:11,shutter:12,stencil:13,
  hazard:14,cardon:15,plate:16,stop:17,
  pinna:18,deck:19,steel:20,scuffed:21,
  brick:22,transom:23,poster:24,gauge:25,net:26,rings:27,
  straw:28,sack:29,freight:30,iron:31,medallion:32,leaves:33
}
export function region(id){
  const index=id-art.tile
  if(index<0)return [id%4*256,(id>>2)*256,256]
  if(index<8)return [512+128*(index&3),512+128*(index>>2),128]
  return [128*(index&7),768+128*((index-8)>>3),128]
}
const shapes=new Map()
function decal(cell,round){
  const key=cell*32+round
  if(shapes.has(key))return shapes.get(key)
  const g=round?new CircleGeometry(.5,round,cell===art.stop?Math.PI/8:0):new PlaneGeometry()
  const uv=g.attributes.uv
  const [left,top,size]=region(cell)
  // Half a texel of inset at the 1/8 mip. Texture row zero is the top.
  for(let i=0;i<uv.count;i++)uv.setXY(i,
    (left+4+uv.getX(i)*(size-8))/1024,
    (top+size-4-uv.getY(i)*(size-8))/1024)
  shapes.set(key,g)
  return g
}

// The outward normal of an unrotated panel is +Z. Rotation uses the
// model's local frame, so signs also follow tilted and rotated objects.
export function panel(b,cell,x,y,z,w,h,ry=0,col=0xffffff,rx=0,rz=0,round=0,orientation=null,backlit=false){
  const previous=b.layer,scale=b.repeat
  // A blackout keeps the ornament and map printing, without their glow.
  // Replace the bright curtains with glass reflecting the night sky.
  if(b.blackout&&cell===art.amber)cell=art.window
  const lit=backlit||cell===art.amber||cell===art.rose||cell===art.chart
  const layer=lit&&!b.blackout?ILLUMINATED:PAINT
  b.use(layer).put(decal(cell,round),x,y,z,w,h,1,col,rx,ry,rz,orientation)
  b.use(previous,scale)
}
