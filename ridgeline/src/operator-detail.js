// Project a standing operator at the live lens and internal resolution.
// A narrow field of view (sight or binoculars) brings back the fine mesh.
// Different entry and exit distances keep a planted unit from changing
// meshes repeatedly as the camera bobs or the frame budget adjusts.
export function operatorRanges(height,fov,software,quality,out){
  const pixels=height*.88/Math.tan(fov*Math.PI/360)
  const budget=quality==='low'?.84:quality==='high'||quality==='enhanced'?1.10:1
  out.near=(pixels*budget/(software?246:176))**2
  out.mid=(pixels*budget/(software?59:48))**2
  return out
}

export function operatorLevel(range2,previous,ranges){
  if(range2<ranges.near*(previous===0?1.16:previous<0?1:.93))return 0
  return range2<ranges.mid*(previous<0?1:previous<=1?1.16:.93)?1:2
}
