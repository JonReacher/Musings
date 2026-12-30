import test from 'node:test'
import assert from 'node:assert/strict'
import {infernoMap} from '../ridgeline/src/inferno/map.js'
import {presets} from '../ridgeline/src/inferno/director.js'
import {barrageKinds,incidentKinds} from '../ridgeline/src/inferno/config.js'
import {battleFields} from './src/battle-controls.js'

const map=infernoMap(),b=map.battlefield
const fields=html=>[...html.matchAll(/data-battle-field="([^"]+)"/g)].map(m=>m[1])
const panel=(section,index=0,battle=b)=>battleFields(battle,section,index,map)
test('director reads all live phases and linked channels without changing the map',()=>{
  const before=JSON.stringify(map)
  for(const [preset,profile] of Object.entries(presets)){
    const html=panel('director',0,{...b,preset})
    assert.deepEqual(fields(html),['preset','squads','waveSeconds'])
    assert(html.includes('value="'+preset+'" selected'))
    assert.match(html,/Up to 24 independent/)
    for(const phase of ['contact','lull','rally','surge'])assert(html.includes('<td>'+profile[phase]+' s</td>'))
    assert(html.includes('Artillery</th><td>'+profile.power+'</td><td>0</td>'))
    assert(html.includes('Audio</th><td>0.88</td><td>0.38</td>'))
  }
  const manual=panel('director',0,{...b,preset:undefined})
  assert(!manual.includes('<table'))
  assert(manual.includes('value="" selected'))
  assert.equal(JSON.stringify(map),before)
})
test('capture and support fields match point, faction and route data',()=>{
  assert.deepEqual(fields(panel('points')),['name','x','z','radius'])
  assert.deepEqual(fields(panel('bases')),['x','z'])
  assert.match(panel('bases',1),/Hostile reinforcement base/)
  for(const [i,v] of b.vehicles.entries()){
    const html=panel('vehicles',i)
    assert.deepEqual(fields(html),['kind','f','delay','respawn','from.x','from.z','to.x','to.z'])
    assert(html.includes('value="'+v.kind+'" selected'))
    assert(html.includes('data-battle-field="f" data-number'))
    assert.equal(html.includes('Aim toward'),v.kind==='mg')
  }
})
test('barrages hide unsupported controls and constrain flare radius separately',()=>{
  for(const kind of barrageKinds){
    const show=cosmetic=>panel('barrages',0,{...b,barrages:[{...b.barrages[0],kind,cosmetic}]})
    const html=show(false)
    for(const field of ['kind','x','z','spread','delay','interval','rounds','spacingMs'])assert(fields(html).includes(field))
    assert.equal(fields(html).includes('cosmetic'),kind!=='distant')
    assert.equal(fields(html).includes('duration'),kind!=='distant')
    if(kind!=='distant')assert(html.includes('data-battle-field="radius" type="number" min="1" max="'+(kind==='flare'?40:12)+'"'))
    assert(!fields(show(true)).includes('duration'))
    assert.equal(fields(show(true)).includes('radius'),kind==='flare'||kind==='smoke')
  }
})
test('each incident exposes prerequisites, optional numeric point and safe labels',()=>{
  const unsafe={...b,points:[{...b.points[0],name:'"><img src=x>'},...b.points.slice(1)]}
  assert(!panel('points',0,unsafe).includes('<img'))
  for(const kind of incidentKinds){
    const html=panel('events',0,{...unsafe,events:[{kind,delay:7,interval:0,point:0}]})
    assert.deepEqual(fields(html),['kind','point','delay','interval'])
    assert(html.includes('value="'+kind+'" selected'))
    assert(html.includes('data-battle-field="point" data-number'))
    assert(html.includes('value="0" selected>&quot;&gt;&lt;img'))
    assert(!html.includes('<img'))
    assert(html.includes('Secondary objectives'))
  }
  assert.match(panel('events'),/value="" selected>Any eligible position/)
  assert.equal(panel('events',0,{...b,events:[]}), '')
})
