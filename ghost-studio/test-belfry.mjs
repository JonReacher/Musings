import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {at,bearing,checkMission,dist,pos,World} from '../ridgeline/src/world.js'
import {EXFIL,Mission,neutral} from '../ridgeline/src/sim.js'
import {inspectSite} from './src/sites.js'
import {readMission} from './src/files.js'
import {firesEnabled} from '../ridgeline/src/fire.js'

const raw=readMission(readFileSync(new URL('./examples/belfry-crossing.json',import.meta.url),'utf8'))

test('Belfry Crossing has an open centre lane, staggered cover and no blocked room approaches',()=>{
  const map=checkMission(raw),world=new World(map)
  assert.ok(map.rooms.length>=30)
  for(const [i,o] of map.items.entries()){
    if(o.plan){
      const site=inspectSite(map,o,i)
      assert.ok(!site.doors.some(d=>d.blocked),'Blocked '+o.k+' entrance')
      assert.equal(site.conflicts.length,0)
    }
    if(o.to)assert.ok(world.nav.path(o,o.to).length)
  }
  assert.ok(world.clear(at(map,'alpha'),at(map,'extract'),.41))
  assert.equal(world.roomAt(at(map,'prisoner').x,at(map,'prisoner').z).k,'church')
})

for(const night of [false,true])for(const side of [0,1]){
  test((side?'Bravo':'Alpha')+' walks through the parish church, rescues and extracts by '+(night?'night':'day'),()=>{
    const s=new Mission(checkMission(raw),{coop:!!side,night}),p=s.players[side]
    assert.equal(firesEnabled(s.map,night),night)
    const tick=n=>{for(let i=0;i<n&&s.status==='live';i++)s.step(1/30)}
    function walk(goal){
      let limit=1200
      while(dist(goal,p)>.13&&s.status==='live'){
        assert.ok(--limit>0,'Stopped at '+p.x+', '+p.z)
        s.inputs[side]={...neutral(),yaw:bearing(p,goal),z:1}
        tick(1)
      }
      s.inputs[side].z=0
    }
    if(side)walk(pos(0,50))
    walk(pos(0,-9.5))
    tick(60)
    const action=s.nextInteraction(side)
    assert.equal(action?.action,'vip')
    assert.ok(s.squads[side].includes(action.helper))
    s.interact(side)
    tick(60)
    assert.ok(s.saved)
    walk(s.extract)
    tick(210)
    assert.equal(s.status,'won')
    assert.ok(dist(s.prisoner,s.extract)<EXFIL)
  })
}
