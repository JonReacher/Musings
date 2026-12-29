import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {at,checkMission,pos,World} from '../ridgeline/src/world.js'

// Exercise the published arrangements, including nearby vehicles, debris,
// painted roads and neighbouring foundations. Use the ordinary navigation
// graph and the entire published set of entrances, including legacy rooms.
const regions={
  europe:'belfry-crossing',country:'fallow-mill',forest:'timber-line',
  alpine:'high-divide',snow:'last-tram',desert:'salt-yard',
  industry:'foundry-row',tropical:'green-hollow',coast:'north-quay'
}
for(const [region,file] of Object.entries(regions)){
  test(file+' keeps every room reachable for both teams and every doorway passable',()=>{
    const url=new URL('./examples/'+file+'.json',import.meta.url)
    const map=checkMission(JSON.parse(readFileSync(url,'utf8'))),world=new World(map)
    assert.equal(map.theater.region,region)
    assert(map.rooms?.length)
    for(const room of map.rooms){
      const label=room.k+' at '+room.x+', '+room.z
      assert(room.plan.doors.length,label)
      for(const team of ['alpha','bravo'])assert(world.nav.reachable(at(map,team),room),label+' from '+team)
      for(const {x,z,dx,dz} of room.plan.doors){
        const approach=n=>pos(x+n*dx,z+n*dz)
        const outside=approach(1.5),inside=approach(-.45)
        const door=label+' threshold '+x+', '+z
        assert(world.clear(outside,inside,.35),door+' clearance')
        assert(world.nav.reachable(outside,room),door+' entry')
        assert(world.nav.reachable(room,outside),door+' exit')
      }
    }
  })
}
