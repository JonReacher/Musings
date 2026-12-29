import {Box3,Frustum,Matrix4,PerspectiveCamera,Raycaster,Scene,Vector3} from 'three'
import {at,clamp,cleanMap,fieldTypes,pos,size,World} from '../../ridgeline/src/world.js'
import {environment} from '../../ridgeline/src/landscape.js'
import {cameraAir} from '../../ridgeline/src/atmosphere.js'
import {environmentDefaults} from '../../ridgeline/src/environment.js'
import {footprintRange,placement} from '../../ridgeline/src/grounding.js'
import {disposeTree} from '../../ridgeline/src/mesh.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {windFor,windLabel} from '../../ridgeline/src/scope.js'
import {Software} from '../../ridgeline/src/software.js'
import {cullEnvironment} from '../../ridgeline/src/visibility.js'
import {hit,objectAt} from '../../ridgeline/src/editor-state.js'
import {guides,overview} from './guides.js'
import {pickMesh} from './thumbnails.js'

const deg=Math.PI/180
const initial={x:0,z:-6,yaw:24*deg,tilt:32*deg,distance:74}
const hidden={visible:false}

// Use the game's portable renderer on demand. A static scene has no actor,
// weapon or HUD pass, just the cables over the depth-tested environment.
class SceneryRenderer extends Software{
  foreground(view){
    const {env,camera}=view
    if(env.wires)this.cables(env.wires.geometry,camera.matrixWorldInverse)
    if(view.playing){
      this.baseColor.set(this.rgb)
      this.baseDepth.set(this.depth)
    }
    this.finishScene(view)
  }
  relight({env,camera,clock,sim}){
    // Restore the last opaque scene in the game's existing buffers.
    // A stationary preview needs no geometry, picking or guide pass.
    this.rgb.set(this.baseColor)
    this.depth.set(this.baseDepth)
    this.finishScene({env,camera,clock,sim})
  }
}

export class Perspective{
  constructor(editor,pose){
    this.editor=editor
    this.pose={...initial,...pose}
    this.camera=new PerspectiveCamera(48,1,.09,550)
    this.ray=new Raycaster()
    this.frustum=new Frustum()
    this.scene=new Scene()
    this.frame=editor.frame
    this.frame.insertAdjacentHTML('beforeend',`
      <div class="ed-perspective">
        <canvas id="ed-scene" aria-hidden="true"></canvas>
        <canvas id="ed-overlay" tabindex="-1" aria-label="Perspective mission editor. Right drag to orbit, middle drag to pan and wheel to zoom."></canvas>
        <button class="ed-overview" title="Click to move the 3D view · H to hide" aria-label="Move the 3D view on the overview">
          <canvas width="320" height="320" aria-hidden="true"></canvas>
        </button>
        <div class="ed-view-controls">
          <button data-do="ed-north" title="Face north" aria-label="Face north"><span>N</span><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1 21 22 12 17 3 22Z"/><path fill="#0d171996" d="M12 1V17L3 22Z"/></svg></button>
          <button data-do="ed-guides" title="Show or hide mission markers (H)" aria-label="Mission markers" aria-pressed="true">
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.25"/><path class="slash" d="M2 2 22 22"/></svg>
          </button>
          <button data-do="ed-fire-preview" hidden title="Preview drifting embers and firelight">
            <svg aria-hidden="true" width="13" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M2 1 13 7 2 13Z"/></svg>
            <span>Play fire</span>
          </button>
        </div>
      </div>`)
    this.element=this.frame.lastElementChild
    this.canvas=this.element.querySelector('#ed-overlay')
    this.ctx=this.canvas.getContext('2d')
    this.fireButton=this.element.querySelector('[data-do="ed-fire-preview"]')
    this.clock=1.75
    this.playing=false
    this.overview=this.element.querySelector('.ed-overview')
    this.overview.onclick=e=>{
      if(editor.drag)return
      const r=this.overview.querySelector('canvas').getBoundingClientRect()
      this.pose.x=e.detail?this.within(((e.clientX-r.x)/r.width*2-1)*this.bound):0
      this.pose.z=e.detail?this.within(((e.clientY-r.y)/r.height*2-1)*this.bound):0
      this.editor.cursor=null
      this.canvas.focus({preventScroll:true})
      this.update()
    }
    this.renderer=new SceneryRenderer(this.element.querySelector('#ed-scene'))
    this.pins=[]
    this.markers=true
    this.observer=new ResizeObserver(()=>this.update())
    this.observer.observe(this.frame)
  }
  get bound(){return this.editor.chart.bound}
  within(n){return clamp(n,1-this.bound,this.bound-1)}
  clear(){
    if(!this.env)return
    disposeTree(this.scene)
    this.env.shadows.dispose()
    this.env.night?.texture.dispose()
    this.env.fire?.dispose()
    this.env.mobile.dispose();this.env.gun.dispose()
    this.renderer.renderLists.dispose()
    this.decoding=false
    this.env=null
  }
  suspend(){
    this.setPlaying(false)
    this.observer.disconnect()
    cancelAnimationFrame(this.pending)
    this.pending=null
    this.element.remove()
  }
  resume(){
    this.frame.append(this.element)
    this.observer.observe(this.frame)
    this.request()
  }
  dispose(){
    this.setPlaying(false)
    this.observer.disconnect()
    cancelAnimationFrame(this.pending)
    this.disposed=true
    this.clear()
    this.element.remove()
  }
  rebuild(){
    const preview=this.editor.population?.result?.map,operation=this.editor.operationPanel
    const map=preview??operation?.scene??this.editor.missionPanel?.preview??this.editor.map
    const lastTerrain=preview??operation?.geometryKey??this.editor.lastTerrain
    const options=map.version>=3?map.environment:environmentDefaults,night=options.time==='night'
    const lighting=JSON.stringify([night,night&&options.fixtures,options.sky,options.backdrop,map.theater,map.collectIntel])
    const atmosphere=JSON.stringify([options.visibility,options.exposure])
    const extract=at(map,'extract')
    // Removing a marker shifts array indices even when scenery is unchanged.
    // The mission settings preview never changes the item list.
    const indexed=preview??operation?.scene??this.editor.map
    if(this.indexed!==indexed){
      this.indexed=indexed
      this.props=map.items.flatMap((o,index)=>fieldTypes[o.k][3]?[index]:[])
    }
    // Guard movement, selection and renaming only change the overlay.
    if(this.env&&lastTerrain===this.geometryKey&&map.seed===this.seed&&this.lighting===lighting&&
       this.extract.x===extract.x&&this.extract.z===extract.z){
      // A visibility or exposure preview needs only the finished frame.
      // Keep the terrain, light field, foliage and pick meshes intact.
      if(this.atmosphere===atmosphere)return false
      this.atmosphere=atmosphere
      this.env.air=cameraAir(options,night,map.version>=4?map.theater:null)
      return true
    }
    this.clear()
    // CheckMission can reject a blocked draft. Still render it so the
    // obstructing object can be selected and moved out of the way.
    const m=cleanMap(map)
    planInteriors(m)
    const world=new World(m)
    // The review reads a count only. Keep the full collision grid local.
    this.solidCount=world.solids.length
    this.height=world.height
    // A suspended view can be resumed on a resized map, or after undo.
    this.pose.x=this.within(this.pose.x);this.pose.z=this.within(this.pose.z)
    // Commander’s ground sweep intersects the same two-metre triangles as
    // the terrain mesh. Leave out all solids to place beneath roofs and to
    // avoid raycasting every terrain triangle on every pointer sample.
    this.surface=new World({items:[],roads:[],terrain:world.terrain})
    this.env=environment(this.scene,{map:m,world,extract,night})
    this.fireButton.hidden=!this.env.fire
    if(!this.env.fire){
      this.setPlaying(false)
      this.clock=1.75
    }
    this.lighting=lighting;this.atmosphere=atmosphere
    this.geometryKey=lastTerrain;this.seed=m.seed;this.extract=extract
    this.shapes=[]
    // One pick target per editable item, independent of the tile batches.
    for(const index of this.props){
      const o=m.items[index]
      const fit=placement(o,world.meshGround)
      const mesh=pickMesh(o,fit,world.terrain)
      if(mesh){this.shapes.push(mesh);continue}
      const {w,d,h}=size(o),{y}=fit
      const {min,max}=o.k==='fence'||fit.skirt?footprintRange(o,world.meshGround):{min:y,max:y}
      const radius=o.k==='fir'?1.55*o.s:o.k==='palm'?1.05*o.s:.36
      const a=Math.max(w*.5,radius),b=Math.max(d*.5,radius)
      const box=new Box3(new Vector3(o.x-a,min-.25,o.z-b),new Vector3(o.x+a,max+h,o.z+b))
      this.shapes.push(box)
    }
    return true
  }
  align(){
    const {x,z,tilt,yaw,distance}=this.pose
    const arm=distance*Math.cos(tilt),camera=this.camera
    const cx=x+Math.sin(yaw)*arm,cz=z+Math.cos(yaw)*arm
    const target=this.height(x,z)+1.4
    const cy=Math.max(target+Math.sin(tilt)*distance,this.height(cx,cz)+1.8)
    camera.position.set(cx,cy,cz)
    camera.rotation.set(-Math.atan2(cy-target,arm),yaw,0,'YXZ')
    camera.aspect=this.width/this.heightPx
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }
  update(fast=false){
    if(this.disposed)return
    this.fast=fast
    this.dirty=true
    this.request()
  }
  setPlaying(on){
    if(this.playing===on||this.disposed||on&&!this.env?.fire)return
    this.playing=on
    this.lastFire=performance.now()
    this.fireButton.querySelector('span').textContent=on?'Pause fire':'Play fire'
    this.fireButton.querySelector('path').setAttribute('d',on?'M2 1h4v12H2ZM8 1h4v12H8Z':'M2 1 13 7 2 13Z')
    this.update()
  }
  request(tick=false){
    if(!tick)this.redraw=true
    if(this.pending!=null||this.disposed)return
    this.pending=requestAnimationFrame(now=>{
      this.pending=null
      if(!this.element.isConnected||this.disposed)return
      try{
        if(this.playing&&(document.hidden||!this.frame.clientWidth||!this.frame.clientHeight))this.setPlaying(false)
        const advance=this.playing&&now-this.lastFire>=32
        if(advance){
          this.clock+=Math.min(.2,(now-this.lastFire)*.001)
          this.lastFire=now
        }
        if(this.redraw){
          this.redraw=false
          this.paint(advance)
        }else if(advance)this.renderer.relight(this)
        if(this.playing)this.request(true)
      }catch(e){this.editor.fallback(e)}
    })
  }
  paint(advance=false){
    const {canvas,ctx,renderer,camera}=this
    const w=this.frame.clientWidth,h=this.frame.clientHeight
    if(!w||!h)return
    const dpi=Math.min(2,devicePixelRatio)
    const resized=w!==this.width||h!==this.heightPx||dpi!==this.dpi
    if(resized){
      this.width=w;this.heightPx=h;this.dpi=dpi
      canvas.width=Math.round(w*dpi);canvas.height=Math.round(h*dpi)
      ctx.setTransform(dpi,0,0,dpi,0,0)
    }
    if(this.rebuild()||this.dirty||resized){
      this.dirty=false
      this.align()
      this.overviewMap=null
      const scale=Math.min(dpi,Math.sqrt((this.fast?180000:1100000)/(w*h)))
      const rw=Math.round(w*scale),rh=Math.round(h*scale)
      if(renderer.w!==rw||renderer.h!==rh)renderer.setSize(rw,rh,false)
      this.frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      cullEnvironment(this.env,camera,this.frustum,28,rh)
      if(this.env.fire){
        // The briefing uses the same saved wind as solo play. Keep it
        // outside the level and sample it again after returning to 3D.
        const {windSpeed,windDirection}=this.editor.app.settings
        this.sim={wind:windFor(windSpeed,+windDirection)}
        const action=this.playing?'Pause at this moment':'Preview drifting embers and firelight'
        this.fireButton.title=action+' · Wind '+windLabel(this.sim.wind)
      }
      renderer.clear()
      renderer.renderScene({env:this.env,camera,clock:this.clock,playing:this.playing,sim:this.sim,beacon:hidden,gun:hidden})
      this.element.querySelector('[data-do="ed-north"] svg').style.transform='rotate('+this.pose.yaw+'rad)'
      this.editor.viewTools()
      // Textures are embedded, but an immediate switch at launch can beat
      // image decoding. Repaint once when the last source becomes available.
      if(!this.decoding&&(!renderer.tree||!renderer.sky||renderer.turf===renderer.missing)){
        const env=this.env
        this.decoding=true
        const images=[env.sky.material.uniforms.skyMap,env.terrain.material.uniforms.ground,env.cover.pines.material.uniforms.map]
        Promise.allSettled(images.map(u=>u.value.userData.loaded)).then(()=>{
          if(this.env===env)this.update()
        })
      }
      this.element.dataset.ready='true'
    }else if(advance)this.renderer.relight(this)
    if(this.markers&&this.overviewMap!==this.indexed){
      overview(this,this.overview.querySelector('canvas').getContext('2d'))
      this.overviewMap=this.indexed
    }
    ctx.clearRect(0,0,w,h)
    guides(this,this.editor)
  }
  project(p,y=this.height(p.x,p.z)){
    const v=new Vector3(p.x,y,p.z).project(this.camera)
    // Near the lens, a distant boundary can project to millions of pixels
    // sideways. Avoid rasterizing its off-screen dashes. Leave a screen of
    // margin so labels and sampled lines still cross the viewport edges.
    if(v.z< -1||v.z>1||Math.abs(v.x)>3||Math.abs(v.y)>3)return null
    return {x:(v.x+1)*this.width/2,y:(1-v.y)*this.heightPx/2}
  }
  ground(u,v){
    if(!this.env)return null
    this.ray.setFromCamera({x:u/this.width*2-1,y:1-v/this.heightPx*2},this.camera)
    const {ray}=this.ray,origin=ray.origin,end=ray.at(this.camera.far,new Vector3())
    const fraction=this.surface.trace(origin,end,origin.y,end.y)
    if(fraction>1)return null
    const distance=this.camera.far*fraction
    return {distance,point:ray.at(distance,end)}
  }
  pointer(e,pick=false){
    if(!this.env)return null
    const rect=this.canvas.getBoundingClientRect(),u=e.clientX-rect.x,v=e.clientY-rect.y
    const ground=this.ground(u,v)
    const picked=pick?this.pick(u,v,ground):null
    const p=ground?.point
    // Never stamp an object along the border when clicking distant scenery.
    if(!picked&&(!p||Math.max(Math.abs(p.x),Math.abs(p.z))>this.bound))return null
    const base=p??objectAt(this.editor.map,picked)
    if(!base)return null
    return {...pos(this.within(base.x),this.within(base.z)),picked}
  }
  pick(u,v,ground){
    const erase=this.editor.tool==='erase'
    for(let j=this.pins.length-1;j>=0;j--){
      const {left,right,top,bottom,sel,required}=this.pins[j]
      if(erase&&required)continue
      if(u>=left&&u<=right&&v>=top&&v<=bottom)return sel
    }
    const ray=this.ray.ray,point=new Vector3(),hits=[]
    let nearest=ground?ground.distance+.15:Infinity,sel=null
    for(const [i,shape] of this.shapes.entries()){
      if(shape.isMesh){
        this.ray.far=nearest
        hits.length=0
        shape.raycast(this.ray,hits)
        for(const {distance} of hits)if(distance<=nearest){nearest=distance;sel={index:this.props[i]}}
      }else if(ray.intersectBox(shape,point)){
        const depth=point.distanceTo(ray.origin)
        if(depth<=nearest){nearest=depth;sel={index:this.props[i]}}
      }
    }
    if(sel||!ground)return sel
    const path=hit({items:[],roads:this.editor.map.roads},ground.point,clamp(nearest*.012,.45,2.1))
    if(path)return path
    return null
  }
  pan(dx,dz){
    const p=this.pose,c=Math.cos(p.yaw),s=Math.sin(p.yaw)
    p.x=this.within(p.x+c*dx+s*dz)
    p.z=this.within(p.z-s*dx+c*dz)
  }
  navigate(d,e){
    const dx=e.clientX-d.x,dy=e.clientY-d.y
    if(!d.moved&&Math.abs(dx)+Math.abs(dy)<3)return
    d.moved=true
    Object.assign(this.pose,d.pose)
    if(d.orbit){
      this.pose.yaw-=dx*.008
      this.pose.tilt=clamp(this.pose.tilt+dy*.006,12*deg,84*deg)
    }else{
      const scale=2*this.pose.distance*Math.tan(this.camera.fov*deg/2)/this.heightPx
      this.pan(-dx*scale,-dy*scale/Math.sin(this.pose.tilt))
    }
    this.update(true)
  }
  zoom(factor,e){
    if(!this.env)return
    const p=this.pose,r=this.canvas.getBoundingClientRect()
    const u=e?e.clientX-r.x:0,v=e?e.clientY-r.y:0
    const anchor=e&&this.ground(u,v)?.point
    p.distance=clamp(p.distance/factor,6,260)
    if(anchor&&Math.max(Math.abs(anchor.x),Math.abs(anchor.z))<this.bound){
      this.align()
      const after=this.ground(u,v)?.point
      if(after){
        p.x=this.within(p.x+anchor.x-after.x);p.z=this.within(p.z+anchor.z-after.z)
      }
    }
    this.update()
  }
  get percent(){return Math.round(100*initial.distance/this.pose.distance)}
  reset(){this.pose={...initial};this.update()}
  reveal(p,frame=false){
    if(!p||!this.env)return
    const pt=this.project(p)
    if(pt&&pt.x>=16&&pt.x<=this.width-16&&pt.y>=16&&pt.y<=this.heightPx-16)return
    if(frame)return this.framePoint(p)
    this.pose.x=this.within(p.x);this.pose.z=this.within(p.z);this.update()
  }
  framePoint(p){
    const {w,d,h}=p.k?size(p):{w:0,d:0,h:0}
    Object.assign(this.pose,{x:this.within(p.x),z:this.within(p.z),distance:clamp(Math.max(w,d,h)*2.35+8,18,76)})
    this.update()
  }
  toggleMarkers(value=!this.markers){
    this.markers=value
    this.overview.hidden=!value
    this.element.querySelector('[data-do="ed-guides"]').setAttribute('aria-pressed',String(value))
    this.request()
  }
}
