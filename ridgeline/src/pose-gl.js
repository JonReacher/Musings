import {Box3,BufferAttribute,DoubleSide,Matrix4,ShaderMaterial,Vector3} from 'three'

// 28 joints in the original rig, plus the bolt and two bipod hinges.
// Three affine rows per joint fit in the WebGL 2 minimum of 256 vec4s.
// Match rig.skin: rigid attachments use one transform and seams use two.
export const poseRows=31*3
export function jointsFor({bones,weights}){
  const rows=new Uint8Array(bones.length)
  for(let k=0;k<bones.length;k+=4){
    rows[k]=bones[k]*3
    rows[k+1]=bones[k+1]*3
    rows[k+2]=weights[k+1]
  }
  return new BufferAttribute(rows,4)
}

const localBounds=new WeakMap(),point=new Vector3()
const posedBox=new Box3(),jointBox=new Box3(),jointMatrix=new Matrix4()
// Only needed near cover. A vertex with two weights lies between its two
// transformed endpoints, so include the bind position in BOTH joint boxes.
// The union of the posed boxes then encloses all the triangles as well.
export function poseBounds(geometry,palette,world){
  let boxes=localBounds.get(geometry)
  if(!boxes){
    const {position,joints}=geometry.attributes
    boxes=[]
    for(let i=0;i<position.count;i++){
      point.fromBufferAttribute(position,i)
      const a=joints.getX(i)/3,b=joints.getY(i)/3
      ;(boxes[a]??=new Box3()).expandByPoint(point)
      if(joints.getZ(i))(boxes[b]??=new Box3()).expandByPoint(point)
    }
    // The only changes in bind space are the sub-centimetre eyelid motions.
    for(const b of boxes)b?.expandByScalar(.015)
    localBounds.set(geometry,boxes)
  }
  posedBox.makeEmpty()
  const p=palette
  for(let j=0;j<boxes.length;j++){
    if(!boxes[j])continue
    const i=12*j
    jointMatrix.set(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5],p[i+6],p[i+7],
      p[i+8],p[i+9],p[i+10],p[i+11],0,0,0,1).premultiply(world)
    posedBox.union(jointBox.copy(boxes[j]).applyMatrix4(jointMatrix))
  }
  return posedBox
}

export const poseVertex=`
  attribute vec4 joints;
  uniform vec4 poseRows[${poseRows}];
  vec3 transformJoint(int j,vec4 p){
    return vec3(dot(poseRows[j],p),dot(poseRows[j+1],p),dot(poseRows[j+2],p));
  }
  vec3 posed(vec4 p){
    vec3 a=transformJoint(int(joints.x),p);
    if(joints.z>0.){
      vec3 b=transformJoint(int(joints.y),p);
      a+=(b-a)*(joints.z/255.);
    }
    return a;
  }`

// Keep one material per pass. Update the palette even when consecutive
// bodies share a shader, including a shadow proxy reassigned to a new actor.
export function bindPose(palette){
  if(palette.length>poseRows*4)throw Error('Actor exceeds WebGL joint capacity')
  return (renderer,scene,camera,geometry,material)=>{
    material.uniforms.poseRows.value=palette
    material.uniformsNeedUpdate=true
  }
}

export function poseDepth(){
  return new ShaderMaterial({
    uniforms:{poseRows:{value:null}},side:DoubleSide,colorWrite:false,
    vertexShader:poseVertex+`
      void main(){
        vec3 p=posed(vec4(position,1.));
        gl_Position=projectionMatrix*(modelViewMatrix*vec4(p,1.));
      }`,
    fragmentShader:'void main(){gl_FragColor=vec4(1.);}'
  })
}
