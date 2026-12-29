// Artwork is laid out in 256 px squares, with the last square divided
// into four 128 px labels. Rectangular panels cost just two triangles.
import {PlaneGeometry,CircleGeometry} from 'three'

export const PAINT=7,ILLUMINATED=8
export const art={
  window:0,amber:1,clock:2,shutter:3,
  wheel:4,cab:5,canvas:6,gate:7,
  stencil:8,grille:9,hazard:10,chart:11,
  tile:12,rose:13,rug:14,plate:15,stop:16,steel:17,scuffed:18
}
export function region(id){
  const index=id-art.plate
  return index<0?[id%4*256,(id>>2)*256,256]:[768+128*(index&1),768+128*(index>>1),128]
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
export function panel(b,cell,x,y,z,w,h,ry=0,col=0xffffff,rx=0,rz=0,round=0,orientation=null){
  const previous=b.layer,scale=b.repeat
  const layer=cell===art.amber||cell===art.rose||cell===art.chart?ILLUMINATED:PAINT
  b.use(layer).put(decal(cell,round),x,y,z,w,h,1,col,rx,ry,rz,orientation)
  b.use(previous,scale)
}
