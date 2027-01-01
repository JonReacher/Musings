import {BatchedMesh} from 'three'

// Terrain props are already in world space and share one material. Keep
// each tile's own culling, detail switch and near-to-far sort, but submit
// the selected index ranges from a common set of WebGL buffers. Three uses
// WEBGL_multi_draw when present and ordinary indexed draws otherwise.
export function batchScenery(scene,tiles){
  const pages=[]
  function pack(group,vertices,indices,distant){
    if(group.length<8){
      for(const mesh of group)scene.add(mesh)
      return
    }
    const page=new BatchedMesh(group.length,vertices,indices,group[0].material)
    page.matrixAutoUpdate=page.frustumCulled=page.perObjectFrustumCulled=false
    page.userData.distant=distant
    const range={}
    for(const mesh of group){
      const g=mesh.geometry
      g.computeBoundingSphere()
      const id=page.addGeometry(g)
      page.addInstance(id)
      // Keep CPU tiles as views into the packed vertices. The local index
      // remains usable immediately if a driver fails in the middle of play.
      const {vertexStart}=page.getGeometryRangeAt(id,range)
      for(const [key,attr] of Object.entries(g.attributes)){
        const start=vertexStart*attr.itemSize
        attr.array=page.geometry.attributes[key].array.subarray(start,start+attr.array.length)
      }
    }
    scene.add(page)
    pages.push({page,group})
  }
  // The static sun pass takes complete pages of near models including
  // currently invisible tiles, and never the distant replacements. Bound
  // staging memory when loading the largest landscapes.
  for(const distant of [false,true]){
    let group=[],vertices=0,indices=0
    for(const mesh of tiles){
      if(!!mesh.userData.distant!==distant)continue
      const g=mesh.geometry,n=g.attributes.position.count
      if(vertices+n>1048576&&group.length){
        pack(group,vertices,indices,distant)
        group=[];vertices=indices=0
      }
      group.push(mesh)
      vertices+=n;indices+=g.index.count
    }
    pack(group,vertices,indices,distant)
  }
  return pages
}

export function syncScenery(pages){
  if(!pages)return
  for(const {page,group} of pages){
    let any=false
    for(let i=0;i<group.length;i++){
      const visible=group[i].visible
      page.setVisibleAt(i,visible)
      any||=visible
    }
    page.visible=any
  }
}

export function unbatchScenery(scene,env){
  if(!env.pages)return
  for(const {page,group} of env.pages){
    scene.remove(page)
    page.dispose()
    for(const mesh of group)scene.add(mesh)
  }
  env.pages=null
}
