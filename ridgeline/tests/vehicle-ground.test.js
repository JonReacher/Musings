import test from 'node:test'
import assert from 'node:assert/strict'
import {MeshBasicMaterial,Raycaster,Vector3} from 'three'
import {cleanMap,emptyMap,item,World} from '../src/world.js'
import {vehicleGround,wheelSpecs} from '../src/vehicle-ground.js'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'
import {FieldEffects} from '../src/field-effects.js'

test('the chassis follows a plane at every scale and heading without suspension travel',()=>{
  const ground=(x,z)=>8+.32*x-.17*z
  const normal=new Vector3(-.32,1,.17).normalize()
  for(const k of ['truck','armor'])for(let r=0;r<4;r++)for(const s of [.5,1,2]){
    const o=item(k,3,5,r,s),fit=vehicleGround(o,ground)
    assert.equal(fit.steep,false)
    assert.ok(Math.abs(fit.y-ground(3,5))<1e-10)
    assert.ok(new Vector3(0,1,0).transformDirection(fit.matrix).distanceTo(normal)<1e-10)
    assert.ok(fit.wheels.every(h=>h===wheelSpecs[k].radius))
    assert.ok(vehicleGround(o,x=>x).steep)
  }
})

const terrainPaint=Array.from({length:81**2},(_,i)=>i%81>=40&&i%81<=48?'r':'.').join('')
function ridge(k,r,s){
  const map=emptyMap()
  map.items.push(item(k,4,.2,r,s))
  return cleanMap({...map,terrainPaint})
}

test('all six truck and eight carrier tyres touch the painted triangles under their rendered tread',()=>{
  for(const k of ['truck','armor'])for(let r=0;r<4;r++){
    const map=ridge(k,r,r%2?1.4:.75),clearances=[],hubs=[]
    class Wheels extends Batch {
      use(){return this}
      tube(x,y,z,radius,...rest){
        const start=this.positions.length
        super.tube(x,y,z,radius,...rest)
        if(radius!==wheelSpecs[k].radius)return
        let clearance=Infinity
        for(let i=start;i<this.positions.length;i+=3){
          const p=this.positions
          clearance=Math.min(clearance,p[i+1]-map.terrain.height(p[i],p[i+2]))
        }
        clearances.push(clearance);hubs.push(y)
      }
    }
    const batch=new Wheels()
    populate(map,()=>.5,()=>batch)
    assert.equal(clearances.length,k==='truck'?6:8)
    for(const gap of clearances)assert.ok(Math.abs(gap)<.003,k+' contact error '+gap)
    assert.ok(Math.max(...hubs)-Math.min(...hubs)>.001)
  }
})

test('the suspension settles when a double-size vehicle straddles a steep foundation apron',()=>{
  const map=emptyMap()
  map.terrainPaint=Array.from({length:81**2},(_,i)=>i%81>=40?'r':'v').join('')
  map.items.push(item('iglesia',-1,0,1,2))
  const ground=cleanMap(map).terrain.height
  for(const k of ['truck','armor']){
    const {matrix,wheels,steep}=vehicleGround(item(k,12.74,13.98,1,2),ground)
    const {radius,width,track,axles}=wheelSpecs[k]
    assert.ok(steep)
    let i=0
    for(const x of [-track,track])for(const z of axles){
      const h=wheels[i++]
      assert.ok(h<=radius+.15)
      let gap=Infinity
      for(let j=0;j<12;j++)for(const dx of [-width/2,0,width/2]){
        const a=j*Math.PI/6
        const p=new Vector3(x+dx,h+radius*Math.cos(a),z+radius*Math.sin(a)).applyMatrix4(matrix)
        gap=Math.min(gap,p.y-ground(p.x,p.z))
      }
      assert.ok(Math.abs(gap)<.003,k+' apron error '+gap)
    }
  }
})

test('projectiles, damage overlays and smoke use the same tilted pose as the scenery',()=>{
  for(const k of ['truck','armor']){
    const map=ridge(k,1,1.25),world=new World(map),vehicle=world.solids[0]
    const batch=new Batch(),material=new MeshBasicMaterial()
    batch.use=()=>batch
    populate(map,()=>.5,()=>batch)
    const mesh=batch.mesh(material)
    const a=new Vector3(.25,5,-1.65).applyMatrix4(vehicle.matrix)
    const b=new Vector3(.25,0,-1.65).applyMatrix4(vehicle.matrix)
    const ray=new Raycaster(a,b.clone().sub(a).normalize())
    const hit=ray.intersectObject(mesh)[0],surface={}
    const fraction=world.trace(a,b,a.y,b.y,0,false,false,surface)
    assert.equal(surface.vehicle,0)
    assert.ok(Math.abs(fraction*a.distanceTo(b)-hit.distance)<.0001)
    const fx=new FieldEffects(material)
    vehicle.integrity=0
    fx.update({shells:[],mines:[],vehicles:[vehicle]},0)
    const wreck=fx.vehicles[k][0]
    const {position,bodyHeat}=wreck.geometry.attributes
    assert.equal(bodyHeat.count,position.count)
    assert.ok(Math.max(...bodyHeat.array)>150&&Math.min(...bodyHeat.array)<60)
    const hood=new Vector3(0,k==='armor'?1.69:1.53,-2.86)
    const start=hood.clone().applyMatrix4(vehicle.matrix)
    assert.ok(hood.applyMatrix4(wreck.matrix).distanceTo(start)<.0001)
    const smoke=fx.cloud.geometry.attributes.centerSize
    start.y+=.25*vehicle.s
    assert.ok(new Vector3().fromBufferAttribute(smoke,0).distanceTo(start)<.0001)
  }
})
