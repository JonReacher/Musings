import test from 'node:test'
import assert from 'node:assert/strict'
import {at,bearing,checkMission,dist,World} from '../ridgeline/src/world.js'
import {Mission,movePlayer,neutral} from '../ridgeline/src/sim.js'
import {advanceRounds,contact,launch,up} from '../ridgeline/src/ballistics.js'
import {MAX_HP} from '../ridgeline/src/combat.js'
import {aimPitch} from '../ridgeline/src/trajectory.js'
import {validate} from './headless/validate.mjs'
import {buildVillage,villageCost,villageLayer,villageSurface} from '../ridgeline/src/canal-village.js'
import {walk as runOperation} from './headless/walk.mjs'
import settlement from '../ridgeline/assets/canal-village/settlement.json' with {type:'json'}
import village from './examples/canal-village/previous.json' with {type:'json'}
import maze from './examples/canal-village/canal-village.json' with {type:'json'}

test('The legacy 256 m template still opens and leaves ordinary flat maps empty',()=>{
  const result=validate(village)
  assert.deepEqual(result.issues,[])
  assert.ok(result.metrics.coop&&result.metrics.triangles>30000)
  assert.equal(village.items.length,4)
  assert.equal(village.landform.size**2,4*128**2)
  const other=structuredClone(village)
  delete other.landform.site
  const plain=new World(checkMission(other))
  assert.equal(plain.solids.length,0)
  assert.equal(plain.height(-20,0),0)
})

test('Timber follows cut openings and rail edges without framing triangle seams or adding collision',()=>{
  const house=[],door=[],rail=[]
  let triangles=0
  const batch={
    at(x,y,z){this.x=x;this.z=z},
    fine(){return this},
    use(material,scale,layer){this.layer=layer;return this},
    put(g,x,y,z,width,length,depth){
      triangles+=g.index.count/3
      if(g.type!=='BoxGeometry')return
      assert.ok(!this.collision)
      assert.equal(this.layer,villageLayer+3)
      assert.ok(width>.05&&depth>.05&&Number.isFinite(length))
      if(this.x===133.56&&this.z===-147)house.push({y,length})
      if(Math.abs(this.x+x-22.68)<.1&&Math.abs(this.z+z+.4)<1.7)door.push(y)
      if(this.x===-15.12&&this.z===165.48&&Math.abs(z+1.09)<.1&&y>2.56)rail.push(y)
    }
  }
  buildVillage(()=>batch,maze)
  // Four doors in a rotated timber house. Each cut crosses several
  // triangles but needs only two full-height uprights and one header.
  assert.equal(house.length,12)
  assert.equal(house.filter(b=>Math.abs(2*b.y-b.length)<.001).length,8)
  assert.equal(house.filter(b=>b.y>2.79).length,4)
  assert.equal(door.length,3) // original centre, no threshold
  assert.equal(rail.length,4) // freestanding tin sheet on the gallery
  assert.equal(villageCost(maze).triangles,triangles)
  batch.collision=true
  buildVillage(()=>batch,maze)
})

test('Canal Village tin blocks sight and movement but lets rounds reach targets and solid cover',()=>{
  const s=new Mission(checkMission(maze),{selection:{index:1,seed:443}})
  const w=s.world,p=s.players[0],g=s.guards[0]
  // The north shop has two tin walls followed by a timber house.
  function fire(from,to,materials,dt=1/30){
    Object.assign(p,{x:84.68,z:from})
    Object.assign(g,{x:84.68,z:to,hp:MAX_HP,previous:null})
    s.events.length=0
    launch(s,p,bearing(p,g),aimPitch(p.primary,dist(p,g),w.height(g.x,g.z)+1.15-up(p)))
    for(let i=0;i<8&&s.rounds.length;i++)advanceRounds(s,dt)
    assert.equal(s.rounds.length,0)
    const impacts=s.events.filter(e=>e.type==='impact')
    assert.deepEqual(impacts.map(e=>e.hit?'guard':e.material),materials)
    for(let i=1;i<impacts.length;i++)assert.deepEqual(impacts[i].start,impacts[i-1].end)
    return MAX_HP-g.hp
  }
  const direct=fire(-186.28,-185.18,['guard'])
  const one=fire(-186.28,-183.48,['metal','guard'])
  assert.ok(!w.clear(p,g)&&!w.visible(p,g))
  assert.equal(fire(-186.28,-183.48,['metal','guard'],1/500),one)
  assert.ok(fire(-183.48,-186.28,['metal','guard'])>0)
  const two=fire(-186.28,-180.78,['metal','metal','guard'])
  assert.ok(direct>one&&one>two&&two>0)
  assert.equal(fire(-186.28,-163.28,['metal','metal','wood']),0)

  // The gallery rails and floor share an atlas page. Only the tin rail
  // yields. The canal bank uses a different, solid metal material.
  for(const [a,b,passes] of [
    [{x:-15.12,y:3,z:165.48},{x:-15.12,y:3,z:163},true],
    [{x:-15.12,y:3,z:165.48},{x:-15.12,y:2,z:165.48},false],
    [{x:-10,y:-.4,z:-24},{x:-14,y:-.6,z:-24},false]
  ]){
    assert.ok(contact(w,a,b,[]).t<1)
    assert.equal(contact(w,a,b,[],0,false,null,null,true).t>1,passes)
  }
})

test('Canal Village walls block movement and sight, and plank decks stand above the canal bed',()=>{
  const map=checkMission(village),w=new World(map)
  const p=at(map,'alpha'),east={x:12,z:p.z},north={x:p.x,z:20}
  assert.ok(w.clear(p,north,.35)&&w.trace(p,north,2.2,2.2)>1)
  assert.ok(!w.clear(p,east,.35)&&w.trace(p,east,2.2,2.2)<1)
  assert.equal(w.blocked(-10,-24),false)
  assert.equal(w.height(-10,-24),Math.fround(-1.68))
  assert.equal(w.blocked(-10,-15),false)
  assert.ok(Math.abs(w.meshGround(-10,-15))<.05)
  assert.ok(w.gridGround(-10,-15)<-1)
  assert.equal(w.blocked(-20,0),false)
  assert.equal(w.height(-20,0),Math.fround(-1.68))
  // Vertical sweeps should find actual geometry under the whole squad.
  const s=new Mission(map,{coop:true})
  for(const u of s.units){
    const h=w.height(u.x,u.z)
    assert.ok(Math.abs(w.trace(u,u,h+.5,h-.5)-.5)<.06,u.name)
  }
})

for(const layout of [village,maze])for(const [side,name] of ['Alpha','Bravo'].entries()){
  test(layout.landform.size+' m Classic · '+name+' crosses the village, frees the prisoner and extracts',()=>{
    const s=new Mission(checkMission(layout),{coop:!!side,selection:{index:0,seed:443}})
    assert.equal(s.guards.length,0)
    assert.equal(s.jeeps.length,0)
    const player=s.players[side],world=s.world
    function tick(n){
      for(let i=0;i<n&&s.status==='live';i++)s.step(1/30)
    }
    function walk(goal){
      const path=world.nav.path(player,goal)
      assert.ok(path.length)
      for(const next of path){
        let limit=600
        while(dist(next,player)>.1&&s.status==='live'){
          assert.ok(--limit>0,'Blocked at '+[player.x,player.z]+' on approach to '+JSON.stringify(next))
          s.inputs[side]={...neutral(),yaw:bearing(player,next),z:1}
          const y=world.height(player.x,player.z)+player.lift
          tick(1)
          assert.ok(Math.abs(y-world.height(player.x,player.z)-player.lift)<.35,'Vertical step on route')
        }
      }
      s.inputs[side].z=0
    }
    walk(s.prisoner)
    tick(180)
    assert.equal(s.nextInteraction(side)?.action,'vip')
    s.interact(side)
    tick(90)
    assert.ok(s.saved)
    walk(s.extract)
    tick(450)
    assert.equal(s.status,'won')
  })
}

// Follow the actual simulation input path. Checking a navigation cell on
// either side of a door will not detect a thin sheet closing the doorway.
function walker(layout=village){
  const s=new Mission(checkMission(layout)),p=s.players[0],w=s.world
  function place(x,z){
    Object.assign(p,{x,z,lift:0,fallSpeed:0,crouch:false,vault:null})
  }
  function walk(x,z){
    const goal={x,z}
    let budget=Math.ceil(30+dist(p,goal)*16)
    while(dist(p,goal)>.1){
      assert.ok(--budget>0,'Stuck at '+[p.x,p.z]+' on approach to '+[x,z])
      movePlayer(w,p,{...neutral(),yaw:bearing(p,goal),z:1},1/30)
    }
    return w.height(p.x,p.z)+p.lift
  }
  return {s,w,p,place,walk}
}

test('Legacy village · walk from Alpha to every district and the four outer corners',()=>{
  const {s,w,p,place,walk}=walker()
  const a=at(s.map,'alpha')
  for(const [x,z] of [[0,-85],[-110,-70],[-90,10],[89,-17],[-5,95],[91,19],
    [117,114],[-117,-111],[114,-110],[-116,95]]){
    place(a.x,a.z)
    const path=w.nav.path(p,{x,z})
    assert.ok(path.length,'Unreachable '+[x,z])
    for(const next of path)walk(next.x,next.z)
    assert.ok(dist(p,{x,z})<.15)
  }
})

test('Legacy village · cross the rail bridge on top and below, climb the gallery and run a pier',()=>{
  const {place,walk}=walker()
  place(51,19)
  assert.ok(Math.abs(walk(95,19)-4.25)<.02)
  assert.ok(walk(126,19)<.1)
  place(95,12)
  assert.ok(walk(95,19)<.1)
  assert.ok(walk(95,24)<.1)
  place(1.8,-2.7)
  assert.ok(walk(1.8,6)>1.6)
  place(12.9,22.78)
  assert.ok(walk(20,22.78)>1.6)
  place(-77,10)
  assert.ok(walk(-121,10)>.1)
})

test('Canal Village · formerly blocked water has both walking and vault exits',()=>{
  const {s,w,p,place,walk}=walker()
  place(-10,-24)
  assert.ok(walk(-10,-31)<-1.55)
  assert.ok(walk(-10,-40)>-.1)
  place(-10,-24)
  walk(-7.9,-24)
  assert.ok(s.vault(0,Math.PI/2))
  for(let i=0;i<30;i++)movePlayer(w,p,neutral(),1/30)
  // The vault clears the bank. The hut behind it has a solid west
  // wall here. Run along the narrow quay and round its north corner.
  assert.ok(walk(-7.1,-24)>-.1)
  assert.ok(w.trace(p,{x:-5,z:-24},1.48,1.48)<1)
  for(let i=0;i<20;i++)movePlayer(w,p,{...neutral(),yaw:Math.PI/2,z:1},1/30)
  assert.ok(p.x< -6.72)
  assert.ok(walk(-7.12,-34.4)>-.1)
  assert.ok(walk(-5,-34.4)>-.1)
})

test('Canal Village · new openings in the centre admit both movement and shots',()=>{
  const {w,place,walk}=walker()
  for(const [x,z,u,v] of [[.78,-17.5,.78,-27],[-24.5,-4.75,-21.7,-4.75],[21.8,-.4,24,-.4],[-1.15,37,-1.15,44]]){
    place(x,z)
    assert.ok(w.trace({x,z},{x:u,z:v},1.45,1.45)>1,'Blocked sightline '+[x,z])
    walk(u,v)
  }
})

test('The forest approaches bracket a traversable 512 m settlement',()=>{
  const result=validate(maze)
  assert.deepEqual(result.issues,[])
  assert.ok(result.metrics.coop)
  assert.equal(maze.landform.size,512)
  assert.equal(maze.operations.length,3)
  for(const op of maze.operations){
    assert.ok(op.alpha.z>210&&op.bravo.z>210&&op.exit.z< -210)
    assert.ok(op.posts.length>0)
  }

  const {s,w}=walker(maze)
  const start=at(s.map,'alpha'),nav=w.nav
  assert.ok(nav.reachable(start,at(s.map,'extract')))
  const connected=nav.areas[nav.closest(start)],sectors=new Set()
  for(let i=0;i<nav.mask.length;i++){
    if(nav.mask[i]||nav.areas[i]!==connected)continue
    const {x,z}=nav.xyOf(i),y=w.height(x,z)
    const floor=Math.max(w.gridGround(x,z),w.village.floor(x,z,-Infinity,y+.01))
    assert.ok(y-floor<.1,'Missing floor at '+[x,z])
    sectors.add(Math.floor((x+256)/32)+','+Math.floor((z+256)/32))
  }
  assert.equal(sectors.size,16*16)
})

test('The outer paving and canal bed meet at every tile, with roofs over the houses and halls',()=>{
  const surface=villageSurface(maze)
  const {rows,step,origin:[west,north]}=settlement
  const inset=step/2-.001
  for(const [j,row] of rows.entries())for(const [i,kind] of [...row].entries()){
    if(kind===' '||kind==='O')continue
    const x=west+(i+.5)*step,z=north+(j+.5)*step
    // Inside the core, infill shares the original stepped paving.
    if(Math.abs(x)<42.84&&z>=-43.68&&z<=47.04)continue
    const level='|-~>v<^'.includes(kind)?-1.68:0
    for(const dx of [-inset,0,inset])for(const dz of [-inset,0,inset]){
      const floor=surface.floor(x+dx,z+dz,-Infinity,level+.01)
      assert.ok(Math.abs(floor-level)<.01,'Missing ground near '+[x+dx,z+dz])
    }
    if(kind==='H'||kind==='T')for(const dx of [-1.5,0,1.5])for(const dz of [-1.5,0,1.5]){
      const roof=surface.floor(x+dx,z+dz,-Infinity,10)
      assert.ok(roof>=(kind==='H'?4:2.3),'Missing roof near '+[x+dx,z+dz])
    }
  }
})

test('Both directions across every new bridge, ramp and overhead walkway',()=>{
  const {place,walk}=walker(maze)
  const {rows,step,origin:[west,north]}=settlement
  const dirs=[[1,0],[0,1],[-1,0],[0,-1]]
  let bridges=0,ramps=0,galleries=0
  const level=(y,h)=>assert.ok(Math.abs(y-h)<.16,'Expected '+h+' m, got '+y)
  for(const [j,row] of rows.entries())for(const [i,kind] of [...row].entries()){
    const x=west+(i+.5)*step,z=north+(j+.5)*step
    if('-|'.includes(kind)){
      const [dx,dz]=dirs['-|'.indexOf(kind)]
      for(const sign of [-1,1]){
        place(x-sign*dx*2.85,z-sign*dz*2.85)
        level(walk(x,z),0)
        level(walk(x+sign*dx*2.85,z+sign*dz*2.85),0)
      }
      bridges++
    }else if('>v<^'.includes(kind)){
      const [dx,dz]=dirs['>v<^'.indexOf(kind)]
      place(x-dx*2.2,z-dz*2.2)
      level(walk(x+dx*2.8,z+dz*2.8),0)
      level(walk(x-dx*2.2,z-dz*2.2),-1.68)
      ramps++
    }else if(kind==='G'){
      for(const [dx,dz] of dirs.slice(0,2)){
        if(rows[j-dz][i-dx]==='G'||rows[j+dz][i+dx]!=='G')continue
        let n=1
        while(rows[j+n*dz][i+n*dx]==='G')n++
        const mid=(n-1)*step/2
        for(const sign of [-1,1]){
          const from=mid-sign*(mid+2.65),to=mid+sign*(mid+2.65)
          place(x+dx*from,z+dz*from)
          level(walk(x+dx*mid,z+dz*mid),2.56)
          level(walk(x+dx*to,z+dz*to),0)
        }
        galleries++
      }
    }
  }
  assert.deepEqual({bridges,ramps,galleries},{bridges:90,ramps:111,galleries:19})
})

for(const [i,op] of maze.operations.entries()){
  test(op.name+' · both squads can reach the objectives and extract with threats disabled',()=>{
    const report=runOperation(maze,{index:i+1,coop:true})
    assert.ok(report.ok,JSON.stringify(report))
  })
}
