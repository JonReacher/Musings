// Use ordinary movement and interactions. During a Bravo run, Alpha
// remains at the southern entrance and Bravo works with its own team.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {at,bearing,checkMission,dist,pos,World} from '../ridgeline/src/world.js'
import {EXFIL,Mission,neutral} from '../ridgeline/src/sim.js'
import {SEARCH_SECONDS} from '../ridgeline/src/intel.js'
import {inspectSite} from './src/sites.js'

function route(map,side,night,difficulty='regular'){
  const s=new Mission(map,{coop:!!side,...(night===undefined?{}:{night}),difficulty,squadRange:45})
  assert.equal(s.night,night??map.environment.time==='night')
  assert.ok(s.teams[side].every(o=>o.roe==='hold'))
  if(map.collectIntel)assert.ok(s.order(side,0,'free'))
  const p=s.players[side]
  const tick=n=>{for(let i=0;i<n&&s.status==='live';i++)s.step(1/30)}
  function walk(goal){
    let limit=1500
    while(dist(goal,p)>.15&&s.status==='live'){
      assert.ok(--limit>0,'Unable to reach '+JSON.stringify(goal))
      // Keep Alpha low on Lantern Pass while crossing the patrol's view.
      s.inputs[side]={...neutral(),yaw:bearing(p,goal),z:1,crouch:!map.collectIntel&&!side}
      tick(1)
    }
    s.inputs[side].z=0
  }
  if(side){
    walk(pos(0,24))
    if(map.collectIntel&&difficulty!=='scout')tick(30) // Let the pair catch up before the exposed searches.
  }else if(map.collectIntel&&difficulty==='veteran')tick(60)
  return {s,walk,tick}
}

for(const file of ['lantern-pass','relay-station']){
  const map=checkMission(JSON.parse(readFileSync(new URL('./examples/'+file+'.json',import.meta.url))))
  test(map.name+' has open doors, usable patrols and an unobstructed crossing',()=>{
    const world=new World(map)
    for(const [i,o] of map.items.entries()){
      if(o.plan){
        const site=inspectSite(map,o,i)
        assert.ok(!site.doors.some(d=>d.blocked),'Blocked '+o.k+' entrance')
        assert.equal(site.conflicts.length,0)
      }
      if(o.to)assert.ok(world.nav.path(o,o.to).length)
      assert.ok(!('studioScatter' in o))
    }
    assert.ok(world.clear(at(map,'alpha'),at(map,'extract'),.41))
  })

  for(const [side,name] of ['Alpha','Bravo'].entries()){
    if(!map.collectIntel)for(const night of [undefined,false]){
      test(name+' frees the scout with an AI helper and extracts by '+(night===false?'day':'night'),()=>{
        const {s,walk,tick}=route(map,side,night)
        walk(pos(0,-3.3))
        tick(60)
        const action=s.nextInteraction(side)
        assert.equal(action?.action,'vip')
        assert.ok(s.squads[side].includes(action.helper))
        s.interact(side)
        tick(59)
        assert.ok(!s.saved&&s.release)
        tick(1)
        assert.ok(s.saved&&!s.release)
        walk(s.extract)
        tick(150)
        assert.equal(s.status,'won')
        assert.ok(dist(s.prisoner,s.extract)<EXFIL)
        assert.equal(s.stats.alarms,0)
        assert.equal(s.stats.shots,0)
      })
    }
    else for(const difficulty of ['scout','regular','veteran']){
      test(name+' searches the three Relay Station cases with a teammate on '+difficulty,()=>{
        const {s,walk,tick}=route(map,side,undefined,difficulty)
        assert.equal(s.prisoner,null)
        for(const site of s.intel){
          walk(pos(site.x,site.z-1.5))
          tick(45)
          // Give the nearest soldier time to leave cover and join the search.
          for(let i=0;i<150&&s.nextInteraction(side)?.action==='needHelp';i++)tick(1)
          assert.ok(!s.saved&&!site.done)
          const action=s.nextInteraction(side)
          assert.equal(action?.action,'intel')
          assert.ok(s.squads[side].includes(action.helper))
          assert.equal(action.site,site)
          s.interact(side)
          tick(SEARCH_SECONDS*30-1)
          assert.ok(!site.done&&site.search)
          tick(1)
          assert.ok(site.done&&!site.search)
        }
        assert.ok(s.saved)
        walk(s.extract)
        tick(150)
        // The Veteran patrol can down Alpha inside extraction. Check the
        // actual rescue and the renewed hold, without extending the walk.
        if(s.status==='live'&&s.players[side].hp<=0){
          assert.ok(dist(s.players[side],s.extract)<EXFIL)
          const revives=s.stats.revives
          tick(120)
          assert.ok(s.players[side].hp>0&&s.stats.revives>revives)
        }
        assert.equal(s.status,'won')
        assert.equal(s.stats.shots,0)
      })
    }
  }
}
