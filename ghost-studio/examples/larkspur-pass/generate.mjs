// From the repository root, emit the editable Studio mission to stdout.
// The same generator, placement checks and brush run in the Features UI.
import {at,item,emptyMap} from '../../../ridgeline/src/world.js'
import {theaterDefaults} from '../../../ridgeline/src/theater.js'
import {environmentDefaults} from '../../../ridgeline/src/environment.js'
import {editableMap,editorJSON} from '../../../ridgeline/src/editor-state.js'
import {placeFeature,gradeRoad,plantLandscape} from '../../headless/landscape.mjs'

export function larkspurPass({light=false}={}){
  let map=editableMap({...emptyMap(),name:'Larkspur Pass',seed:443,version:4,
    items:[item('alpha',-14,109),item('bravo',-7,109),item('prisoner',140,-100),item('extract',7,-146)],
    environment:{...environmentDefaults,visibility:240},
    theater:{...theaterDefaults,region:'forest',roads:'trail'},
    landform:{base:'valley',size:320,seed:443,relief:87,grassDensity:115}})

  function add(kind,settings){
    const result=placeFeature(map,kind,settings)
    map=result.map
    return result.items
  }
  function site(kind,seed,x,z,radius,waterRadius){
    return add(kind,{whole:false,x,z,radius,seed,waterRadius})
  }
  site('lake',632,-9,48,27,21)
  const camp=site('camp',858,0,-105,29)
  site('village',358,-5,-26,42)
  site('creek',403,130,-27,35,17)
  site('pond',671,-102,-42,92,9)
  site('town',521,119,84,57)

  // Extend the two generated streets along their separate valleys.
  const road=pts=>pts.map(([x,z])=>({x,z}))
  const [main,high]=map.roads
  main.unshift(...road([[3,-160],[5,-145],[2,-133],[0,-122],[0,-91],[-2,-80],[-2,-68]]))
  main.push(...road([[2,0],[6,12],[10,23],[13,38],[16,54],[15,66],[10,76],[2,86],[-6,93],[-9,104],[-4,125],[0,145],[0,160]]))
  high.unshift(...road([[158,-42],[150,-13],[143,6],[127,22],[120,34]]))
  high.push(...road([[120,132],[126,144],[131,160]]))

  // Move the two starts to the water and the scout into the east tent.
  Object.assign(at(map,'alpha'),{x:3,z:65})
  Object.assign(at(map,'bravo'),{x:11,z:74})
  Object.assign(at(map,'prisoner'),{x:camp[0].x,z:camp[0].z})
  Object.assign(at(map,'extract'),{x:6,z:-142})
  for(const [x,z] of [[-6,-16],[7,-36],[0,-54],[3,-84],[-4,-109],[7,-124]])
    map.items.push(item('guard',x,z,0))
  for(const [x,z,u,v] of [[2,-9,0,-44],[1,-113,0,-90],[121,63,120,96]])
    map.items.push({...item('patrol',x,z),to:{x:u,z:v}})
  map=editableMap(map)

  // Ease two steep bends with a continuous centreline and soft shoulders.
  map=gradeRoad(map,main.filter(p=>p.z>8&&p.z<110),{cap:5.35})
  map=gradeRoad(map,high.filter(p=>p.z>116))

  // Keep the tent yard clear and the lakeside lush. Plant around roads,
  // doors and patrols in three independently editable batches.
  map=plantLandscape(map,{
    grass:[{whole:false,x:0,z:-106,radius:14,count:0},{whole:false,x:-22,z:72,radius:20,count:150}],
    trees:{seed:974,count:422},shrubs:{seed:482,count:290},rocks:{seed:150,count:83}
  })
  if(light){
    // Replace the shrub pass after the rocks so all other placements,
    // including paths and patrols, stay identical to the full example.
    add('shrubs',{replace:true,count:70})
    add('grass',{count:75})
    add('grass',{whole:false,zone:1,...map.landform.grassZones[1],count:100})
    map.name='Larkspur Pass - Light'
  }
  return map
}

if(import.meta.main)process.stdout.write(editorJSON(larkspurPass({light:process.argv.includes('--light')})))
