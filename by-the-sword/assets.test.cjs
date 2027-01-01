const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname,'textures')
function glb(file) {
  const bytes = fs.readFileSync(path.join(root,file))
  assert.equal(bytes.toString('ascii',0,4),'glTF')
  assert.equal(bytes.readUInt32LE(4),2)
  assert.equal(bytes.readUInt32LE(8),bytes.length)
  const json = JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
  return {json,bytes}
}
const {json,bytes} = glb('workshop.glb')
assert.deepEqual(json.nodes.map(n=>n.name).sort(),['Clay','Gritstone','Linen'])
let triangles = 0
for(const mesh of json.meshes){
  assert.equal(mesh.primitives.length,1)
  const {attributes,indices}=mesh.primitives[0]
  const position=json.accessors[attributes.POSITION]
  for(const a of ['NORMAL','TEXCOORD_0','COLOR_0']){
    assert.equal(json.accessors[attributes[a]].count,position.count)
  }
  if(mesh.name==='Gritstone'){
    assert(position.min[1]>-.1 && position.max[1]>4.8)
    assert(position.max[2]<4.65 && position.min[2]>-4.6)
  }
  triangles+=json.accessors[indices].count/3
}
let size=bytes.length
for(const name of ['rock_diff','rock_nor_gl','rock_rough','rock_ao','wood_normal','wood_rough']){
  const jpeg=fs.readFileSync(path.join(root,name+'.jpg'))
  assert.equal(jpeg.readUInt16BE(),0xffd8)
  size+=jpeg.length
}
console.log('Workshop assets:',triangles,'triangles,',size,'bytes')

// The animation assumes metre units, contact at zero and a separate tool.
for (const [file,base,tool] of [['anvil.glb','Anvil','Hammer'],['grinding-wheel.glb','Stand','Rotor']]) {
  const {json,bytes} = glb(file)
  assert.deepEqual(json.nodes.map(n=>n.name),[base,tool])
  assert.match(json.asset.extras.license,/CC-BY-4.0/)
  for (const key of ['author','source','changes']) assert(json.asset.extras[key])
  assert(json.images.length && json.images.every(image=>json.bufferViews[image.bufferView]))
  const bounds = node => json.accessors[json.meshes[node.mesh].primitives[0].attributes.POSITION]
  const [fixed,moving] = json.nodes
  if (tool==='Hammer') {
    assert(Math.abs(bounds(fixed).max[1])<.001)
    assert.equal(bounds(moving).min[1],0)
  } else {
    assert.deepEqual(moving.translation,[0,-.3,0])
    for (const axis of [1,2]) {
      assert(Math.abs(bounds(moving).min[axis]+.3)<.001)
      assert(Math.abs(bounds(moving).max[axis]-.3)<.001)
    }
  }
  console.log(file,bytes.length,'bytes')
}

const buyers = require('./docs/CHARACTERS.json').buyers
const portraits = new Set(fs.readdirSync(path.join(root,'portraits')))
for(const {id,portraitBasis} of buyers){
  assert.equal(portraits.has(id+'.webp'),portraitBasis!=='Proposed','Check portrait assignment for '+id)
}
console.log('Buyer portraits:',buyers.filter(b=>portraits.has(b.id+'.webp')).length)

const cast = [
  ...'hemma cuthred una alwyn sigrun wiga burga dene frida godwine orri eadgyth'.split(' ').map(n=>'rival-'+n),
  ...'bess gytha arve osgar idis leofrun wistan mildred ebbe elfric svala winne'.split(' ').map(n=>'pupil-'+n),
  'eadric', 'clerk', 'scout',
]
for (const id of cast) {
  const img=fs.readFileSync(path.join(root,'portraits',id+'.webp'))
  assert.equal(img.toString('ascii',8,12),'WEBP',id)
  assert.equal(img.readUInt32LE(4)+8,img.length,id)
}
console.log('Supporting portraits:',cast.length)

// Each family, slot and style has its own file, including both Tier I variants.
const {partName} = require('./partNames.ts')
const drawings = path.join(root,'blueprints')
const expected = []
for (const [type,count] of [4,3,3,4,3,4].entries()) {
  for (let slot=0; slot<count; slot++) for (let part=1; part<=10; part++) {
    const name = [type,slot,part].join('-')+'.webp'
    assert(partName(type,slot,part),name)
    const image = fs.readFileSync(path.join(drawings,name))
    assert.equal(image.toString('ascii',0,4),'RIFF',name)
    assert.equal(image.toString('ascii',8,12),'WEBP',name)
    assert.equal(image.readUInt32LE(4)+8,image.length,name)
    expected.push(name)
  }
}
assert.deepEqual(fs.readdirSync(drawings).sort(),expected.sort())
console.log('Blueprint cards:',expected.length)

// The reader loads one illustrated plate at a time. Pin the file names
// so missing or accidentally shipped full-resolution atlases fail here.
let plateSize=0
for(const [dir,stems] of Object.entries({
  echoes:'bridge ford mill road ropes muster patrol hunt hall show heir mending ship flood tent song',
  estates:'audience book charter estate gate mine proving pupil rivals school supper teaching bloomery carriage coppice hall hammer ledger shops yard',
})) {
  const expected=stems.split(' ').map(k=>k+'.webp')
  assert.deepEqual(fs.readdirSync(path.join(root,dir)).sort(),expected.sort())
  for (const name of expected) {
    const plate=fs.readFileSync(path.join(root,dir,name))
    assert.equal(plate.toString('ascii',8,12),'WEBP',name)
    assert.equal(plate.readUInt32LE(4)+8,plate.length,name)
    assert(plate.length<200000,name)
    plateSize+=plate.length
  }
}
console.log('Illustrated letters and house plates:',plateSize,'bytes')
