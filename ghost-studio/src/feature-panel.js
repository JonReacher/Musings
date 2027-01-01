import {$,$$,btn,ico,iconBtn} from '../../ridgeline/src/ui.js'
import {mapBound,clamp} from '../../ridgeline/src/world.js'
import {regionNames} from '../../ridgeline/src/theater.js'
import {mapSizes} from '../../ridgeline/src/landform.js'
import {biomes,species} from '../../ridgeline/src/ecology.js'
import {featureSpacing,featureTypes,featureSettings,featureSteps} from './features.js'
import {PopulationPanel} from './population-panel.js'
import {movableCover} from './population.js'
import {growthGuide} from './growth-guide.js'

const paths={
  grass:'M2 21h20M5 20Q5 13 2 9q6 2 7 9M12 20Q11 7 8 3q7 4 7 14M16 21q0-9 6-14-3 7-2 13',
  trees:'M7 3 2 12h3l-4 6h12l-4-6h3ZM7 18v4m7-6h9l-4-6h3l-5-9-4 7m4 8v6',
  shrubs:'M11 21Q12 10 4 6m9 15q0-10 7-14M6 20 2 14m16 6 4-6M12 13l1-10',
  rocks:'M1 18 6 8l8-4 7 5 2 11H3ZM6 8l8 4 7-3m-7 3-3 7',
  camp:'M9 3 21 21H3L15 3m-7 18 4-7 4 7M2 21h20',
  village:'M2 19V9l7-6 7 6v10Zm5 0v-6h4v6m5-10 2-1 4 4v7h-6',
  town:'M2 21V9h7v12m0 0V3h9v18m0-11h4v11H2M5 13h1m-1 4h1m6-10h3m-3 4h3m-3 4h3',
  pond:'M4 9c4-2 5 1 8-1s8-2 10 4-7 8-14 7S0 11 4 9ZM8 14q4 2 9-1M6 7 5 3m3 4 2-4',
  lake:'M2 11 9 3l4 5 3-3 6 6M2 15q3-2 6 0t7 0 7 0M2 20q3-2 6 0t7 0 7 0',
  creek:'M7 2C1 10 22 9 9 15Q3 18 3 22M14 2C6 9 31 9 17 17q-5 2-5 5'
}
const tips={
  grass:'Grass follows local moisture, elevation and slope. Switch to 3D and zoom in to see individual tufts.',
  trees:'Grow native stands in gaps with enough moisture and room for each crown.',
  shrubs:'Cluster low plants away from steep faces. Damp shores favour reeds.',
  rocks:'Scatter outcrops on exposed slopes, away from roads and entrances.',
  camp:'Level a small clearing and feather its edges into the surrounding slope.',
  village:'Find a gentle bench with room for a lane and homes on both sides.',
  town:'Grade a broad site for a main street, larger buildings and walking space.',
  pond:'Carve a small, shallow pool in a natural hollow. Banks stay above the water.',
  lake:'Recess a larger, irregular shoreline. The shallow bed stays passable.',
  creek:'Cut a winding, level stretch of shallow water with gently sloping banks.'
}
const field=k=>$('#ed-pop-'+k)
function symbol(k){
  return `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`
}
export function featureButton(){
  return `<button class="ed-terrain" data-do="ed-features" title="Generate vegetation, settlements and water">${ico('layers',19)}<b>Features</b></button>`
}

function controls(map,s){
  const region=map.theater?.region??'classic'
  const zones=map.landform?.grassZones??[]
  const replaceable=['trees','shrubs','rocks'].filter(k=>movableCover(map,k).size)
  return `<div class="ed-pop-settings ed-feature-settings">
    <h2 class="row">${ico('layers',22)}Features</h2>
    <div class="ed-feature-grid" role="group" aria-label="Feature type">
    ${Object.entries(featureTypes).map(([k,v])=>`<button data-do="ed-pop-kind-${k}" data-group="${v.group}" title="${tips[k]}">
      ${symbol(k)}${k==='shrubs'?'Shrubs':k==='rocks'?'Rocks':v.name}</button>`).join('')}
    </div>
    <div class="ed-feature-quantity"><label for="ed-pop-count-in" id="ed-pop-amount" class="cap">Quantity</label>
      <div class="ed-modes"><button data-do="ed-pop-less" aria-label="Decrease quantity">−</button>
        <input type="number" min="1" required id="ed-pop-count-in" value="${s.count}">
        <button data-do="ed-pop-more" aria-label="Increase quantity">+</button></div>
    </div>
    <div id="ed-pop-grass-controls" hidden>
      <input type="range" aria-label="Grass density" id="ed-pop-density" min="0" max="150" value="100">
      <div class="ed-modes">
        <button data-do="ed-pop-density-0">Bare</button>
        <button data-do="ed-pop-density-100">Native</button>
        <button data-do="ed-pop-density-150">Lush</button>
      </div>
      ${zones.length?`<label class="field">Grass circles
        <select id="ed-pop-zone"><option value="">New circle</option>
          ${zones.map((p,i)=>`<option value="${i}">${i+1} · ${p.density}% · X ${p.x}, Z ${p.z}</option>`).join('')}
        </select></label>
        <label class="row" id="ed-pop-remove-row" hidden><input type="checkbox" id="ed-pop-remove-zone">Remove this circle</label>`:''}
    </div>
    <div id="ed-pop-build-row" class="ed-pop-options">
      <label class="row"><input id="ed-pop-build" type="checkbox" ${s.build?'checked':''}>Include buildings</label>
      <label class="row" id="ed-pop-links-row" title="Extend the street to a nearby road when the ground is clear. Links may run outside the search circle.">
        <input id="ed-pop-links" type="checkbox" ${s.links?'checked':''}>Connect nearby roads</label>
    </div>
    <label class="ed-step" id="ed-pop-water-row">
      <span id="ed-pop-water-label"></span><select id="ed-pop-water-radius"></select>
    </label>
    ${replaceable.length?`<div id="ed-pop-replace-row" class="ed-pop-options" data-kinds="${replaceable.join(' ')}" hidden>
      <label class="row" title="Replace only unchanged Features objects centred in the search area. Hand edits and attachments stay in place.">
        <input type="checkbox" id="ed-pop-replace"><span id="ed-pop-replace-label"></span></label>
    </div>
    <div id="ed-pop-replant-row" class="ed-pop-options">
      <label class="row" title="Relocate only unchanged plants and rocks created here. Keep hand edits and attachments in place.">
        <input id="ed-pop-replant" type="checkbox" ${s.replant?'checked':''}>Move generated cover</label>
    </div>`:''}
    <div class="row ed-pop-seed" id="ed-pop-seed-row">
      <label class="field">Placement seed<input id="ed-pop-seed" type="number" min="0" max="4294967295" step="1" required value="${s.seed}"></label>
      ${iconBtn('rotate','ed-pop-reroll','Reroll placement')}
    </div>
    <p id="ed-pop-tip"></p>
    <div id="ed-pop-size" hidden></div>
    <div class="ed-feature-pack"><div class="cap">Biome · Packs</div>
      <strong>${regionNames[region]}</strong>
      <p class="muted" id="ed-pop-native"></p>
    </div>
  </div>`
}

// Share area selection, cancellable work slices, route checks, camera
// shortcuts and the single-step Apply with the advanced Populate tool.
export class FeaturePanel extends PopulationPanel{
  constructor(editor,pad){
    const s=pad?{...featureSettings(editor.map,pad.kind),x:pad.x,z:pad.z,radius:pad.radius,whole:false}:
      {...featureSettings(editor.map),...editor.lastFeature}
    super(editor,{settings:s,html:controls(editor.map,s)})
    this.onPad=!!pad
  }
  compute(map,s){return featureSteps(map,s)}
  get previewMap(){return this.comparing?null:this.result.map}
  waiting(){
    super.waiting()
    field('compare').disabled=true
  }
  read(changed){
    const s=this.settings,{group,min=1,max}=featureTypes[s.kind],grass=group==='grass'
    const count=field('count-in'),slider=field('density')
    for(const b of $$('.ed-feature-grid button'))b.setAttribute('aria-pressed',String(b.dataset.do==='ed-pop-kind-'+s.kind))
    field('amount').textContent=grass?'Density (%)':'Quantity'
    field('grass-controls').hidden=!grass
    field('seed-row').hidden=grass
    if(grass){
      if(changed===slider)count.value=slider.value
      const select=field('zone'),remove=field('remove-zone')
      if(select&&changed===select){
        s.zone=select.value===''?undefined:Number(select.value)
        remove.checked=false
      }
      s.eraseZone=s.zone!=null&&remove.checked
      if(select&&(changed===select||s.eraseZone)){
        // Reset incomplete edits before disabling the inputs for removal.
        const zone=this.original.landform.grassZones[s.zone]
        if(zone){
          Object.assign(s,{x:zone.x,z:zone.z,radius:zone.radius})
          count.value=zone.density
        }
        s.whole=false
        this.updateArea()
        if(zone&&this.editor.view)this.frame()
      }
      if(field('remove-row'))field('remove-row').hidden=s.zone==null
      slider.value=count.value
    }
    field('build-row').hidden=group!=='site'
    field('water-row').hidden=group!=='water'
    if(group==='water'){
      const input=field('water-radius'),creek=s.kind==='creek'
      if(input.dataset.kind!==s.kind){
        input.dataset.kind=s.kind
        field('water-label').textContent=creek?'Creek length':'Water radius'
        input.innerHTML='<option value="">Auto fit</option>'+Array.from({length:42},(_,i)=>
          `<option value="${i+7}">${creek?'≈ '+2*(i+7):i+7} m</option>`).join('')
        input.value=s.waterRadius??''
      }
      s.waterRadius=input.value?Number(input.value):undefined
    }
    if(field('replant-row')){
      field('replant-row').hidden=group==='nature'||grass
      s.replant=field('replant').checked
      const row=field('replace-row')
      row.hidden=!row.dataset.kinds.split(' ').includes(s.kind)
      field('replace-label').textContent='Replace generated '+s.kind
      s.replace=!row.hidden&&field('replace').checked
    }
    field('tip').textContent=tips[s.kind]
    for(const k of ['seed','x','z','radius'])s[k]=field(k).valueAsNumber
    count.min=min;count.max=max
    this.target=s.count=count.valueAsNumber
    s.build=field('build').checked
    s.links=field('links').checked
    field('links-row').hidden=!s.build||s.kind==='camp'||!(this.original.roads.length||s.count>1)
    const removing=grass&&s.eraseZone
    for(const input of [count,slider,field('x'),field('z'),field('radius'),...$$('[data-do^="ed-pop-density-"]')])
      input.disabled=removing
    $('[data-do=ed-pop-less]').disabled=removing||s.count<=min
    $('[data-do=ed-pop-more]').disabled=removing||s.count>=max
    this.queue(changed)
  }
  begin(p){
    if(!this.settings.eraseZone)super.begin(p)
  }
  updateArea(){
    super.updateArea()
    const s=this.settings,grass=s.kind==='grass'
    const plants=s.kind==='trees'||s.kind==='shrubs',button=field('growth')
    button.hidden=!!this.editor.view||!!s.size||!(plants||grass)
    button.setAttribute('aria-pressed',String(grass?!this.hideGrowth:!!this.showHabitat))
    if(button.dataset.kind!==s.kind){
      button.dataset.kind=s.kind
      button.querySelector('span').textContent=grass?'Growth map':'Habitat'
      button.querySelector('small').innerHTML=grass?'Sparse<i></i>Dense':'Poor<i></i>Good'
      button.title=grass?'Estimate grass density. Zoom in with 3D to see individual tufts.':
        'Estimate suitable ground for '+s.kind+' from moisture, slope and elevation.'
      const region=this.original.theater?.region??'classic',rules=biomes[region]
      const pack=field('native')
      if(plants){
        const names=bank=>Object.keys(species(region,s.kind,{bank})).join(', ')
        const spacing=featureSpacing(region,s.kind),inland=names(false),bank=names(true)
        pack.innerHTML=inland+' · ≥ '+spacing+' m<br>'+(inland!==bank?
          'Banks · '+bank:'Timberline ≈ '+rules.line+' m')
      }else pack.innerHTML='Trees · '+Object.keys(rules.trees).join(', ')+'<br>Field grass · '+(this.original.landform?.grassDensity??100)+'%'
    }
    if(grass)field('hint').textContent=s.whole?'Set the field default. Local circles keep their densities.':
      this.editor.view?'Zoom in to see tufts. Return to Map to drag the circle.':
      'Drag on the map to set a circle. Its edge blends into the surrounding grass.'
    else if(plants&&!button.hidden&&this.showHabitat)field('hint').textContent=s.whole?
      'Green marks suitable ground. Spacing and clearance still apply.':'Drag over greener ground. Spacing and clearance still apply.'
    else if(s.whole)field('hint').textContent='Search the whole field. Use Circle to choose a location.'
  }
  showMap(map){
    const ed=this.editor,{chart}=ed
    if(chart.map===map)return
    const sizeChanged=mapBound(map)!==chart.bound
    chart.map=map
    chart.rebuild()
    if(sizeChanged){
      this.oldView??={zoom:ed.zoom,vx:ed.vx,vz:ed.vz}
      Object.assign(ed,map===this.original?this.oldView:{zoom:1,vx:0,vz:0})
      if(ed.view){
        ed.view.pose.x=ed.view.within(ed.view.pose.x)
        ed.view.pose.z=ed.view.within(ed.view.pose.z)
      }
      ed.displayedZoom=null
    }
    ed.setView()
  }
  compare(before,result=this.result){
    this.comparing=before
    field('compare').textContent=before?'Show preview':'Show original'
    field('state').textContent=before?'Original':'Preview'
    // Vegetation is cheap to draw as symbols. Water and graded sites
    // need the actual edited contour and road layers even in plan view.
    const rebuild=result.sites?.length||result.replaced||this.settings.size
    this.showMap(!before&&rebuild&&result.map?result.map:this.original)
  }
  showResult(result){
    const s=this.settings,sites=result.sites??[],size=mapBound(this.original)*2
    this.current=0
    field('compare').hidden=!!(s.size||!result.map||result.idle||result.error)
    field('compare').disabled=false
    this.compare(false,result)
    super.showResult(result)
    const grass=s.kind==='grass'
    field('unit').textContent=grass?(result.removed?'circle removed':'grass density'):'placed'
    if(grass&&result.grass)field('count').textContent=result.removed?'1':s.count+'%'
    if(!result.error&&!result.warning&&!result.idle)field('status').textContent=grass?
      'Visual cover only. Paths and tree placements stay unchanged.':'Routes clear.'
    const focus=field('focus'),resize=field('resize')
    focus.hidden=false
    if(sites.length){
      if(result.items.length){
        const list=field('breakdown')
        list.innerHTML=`<details><summary>${result.items.length} new objects</summary><div>${list.innerHTML}</div></details>`
      }
      this.siteInfo()
      if(this.editor.view)this.frame()
    }else focus.hidden=true
    const next=mapSizes.find(v=>v>(s.size??size)&&v>=(s.kind==='creek'||size>=256?512:320))
    const enlarge=!grass&&next&&s.whole&&result.found<s.count
    resize.hidden=!enlarge
    resize.innerHTML=enlarge?btn('Preview at '+next+' m','ed-pop-expand','map','slim wide'):''
    field('size').hidden=!s.size
    field('size').innerHTML=s.size?`<p>Resize to ${s.size} × ${s.size} m on Apply.</p>${btn('Keep '+size+' m','ed-pop-revert','','slim wide')}`:''
    this.next=next
  }
  siteInfo(){
    const {sites,water}=this.result,p=sites[this.current]
    const measure=p.kind==='creek'?'≈ '+2*p.radius+' m long':p.radius+' m radius'
    const info=water?measure+' · Level '+p.level+' m':p.width+' × '+p.depth+' m · '+p.level+' m high'
    field('focus').innerHTML=`<div class="row between">
      ${btn('Frame '+(this.current+1)+' / '+sites.length,'ed-pop-frame-site','target','slim')}${sites.length>1?btn('Next','ed-pop-next','','slim'):''}</div>
      <small class="muted">${info} · X ${p.x}, Z ${p.z}</small>`
  }
  frame(){
    const s=this.settings,view=this.editor.view
    if(view&&s.kind==='grass'){
      // The normal area framing distance often exceeds the grass
      // draw range. Show the actual change at root level in this view.
      if(!s.whole&&Number.isFinite(s.x)&&Number.isFinite(s.z)){
        view.pose.x=view.within(s.x);view.pose.z=view.within(s.z)
      }
      view.pose.distance=12
      delete view.pose.aim
      view.update()
      return
    }
    const point=this.result.sites?.[this.current]
    if(point)return super.frame({...point,radius:Math.max(point.a,point.b)+6})
    super.frame()
  }
  action(id){
    const s=this.settings
    if(id.startsWith('ed-pop-density-')){
      field('count-in').value=id.slice('ed-pop-density-'.length)
      this.read();return
    }
    if(id.startsWith('ed-pop-kind-')){
      const k=id.slice('ed-pop-kind-'.length)
      if(k!==s.kind){
        s.kind=k
        if(field('replace'))field('replace').checked=false
        delete s.waterRadius
        delete field('water-radius').dataset.kind
        field('count-in').value=featureSettings(this.original,k).count
        if(k==='grass'){
          delete s.size
          if(s.whole)s.radius=24
          if(field('zone')){field('zone').value='';field('remove-zone').checked=false}
        }
        delete s.zone;delete s.eraseZone
        this.updateArea()
        this.read()
        if(k==='grass'&&this.editor.view)this.frame()
      }
      return
    }
    switch(id){
      case 'ed-pop-growth':
        if(s.kind==='grass')this.hideGrowth=!this.hideGrowth
        else this.showHabitat=!this.showHabitat
        this.updateArea()
        this.editor.draw()
        return
      case 'ed-pop-compare':
        if(field('compare').hidden||this.pendingPreview)return
        this.compare(!this.comparing)
        $('[data-do=ed-pop-apply]').disabled=this.comparing
        this.editor.draw()
        return
      case 'ed-pop-apply':if(this.comparing)return;break
      case 'ed-pop-more':case 'ed-pop-less':
        field('count-in').value=clamp((s.count||0)+(id==='ed-pop-more'?1:-1),featureTypes[s.kind].min??1,featureTypes[s.kind].max)
        this.read(true);return
      case 'ed-pop-expand':case 'ed-pop-revert':
        s.size=id==='ed-pop-expand'?this.next:undefined
        this.updateArea()
        this.read();return
      case 'ed-pop-circle':
        s.size=undefined;break
      case 'ed-pop-whole':
        if(s.kind==='grass'&&s.zone!=null){
          delete s.zone
          field('zone').value=''
          field('remove-zone').checked=false
          field('count-in').value=this.original.landform.grassDensity??100
        }
        break
      case 'ed-pop-frame-site':this.frame();return
      case 'ed-pop-next':
        this.current=(this.current+1)%this.result.sites.length
        this.siteInfo();this.frame();return
    }
    super.action(id)
  }
  applied({size,replace,...s}){
    if(s.kind==='grass'){
      this.editor.lastFeature=null
      if(!s.whole)this.editor.strokeFocus={x:s.x,z:s.z}
      return this.result.removed?'Grass circle removed.':(s.whole?'Field grass':'Local grass')+' · '+s.count+'%'
    }
    if(!this.onPad)this.editor.lastFeature=s
    if(this.result.focus)this.editor.strokeFocus=this.result.focus
    return featureTypes[s.kind].name+' · '+this.result.found+' placed. Undo restores the previous map.'
  }
  close(){
    this.showMap(this.original)
    super.close()
  }
  draw(){
    const {kind,size}=this.settings
    if(!size&&(kind==='grass'?!this.hideGrowth:this.showHabitat&&(kind==='trees'||kind==='shrubs'))){
      this.guides??={}
      this.guides[kind]??=growthGuide(this.original,kind)
      this.guides[kind](this.editor.chart,this.result.grass&&this.previewMap||this.original)
    }
    if(!this.comparing)super.draw()
    if(this.comparing&&this.settings.kind!=='grass')return
    if(this.pendingPreview||this.editor.drag?.type==='area')return
    const {chart}=this.editor,c=chart.ctx,{X,S}=chart.viewport??chart
    c.save()
    c.font='bold 19px Condensed';c.textAlign='center';c.textBaseline='middle'
    if(this.settings.kind==='grass'){
      const map=this.previewMap??this.original
      for(const [i,p] of (map.landform?.grassZones??[]).entries()){
        c.beginPath();c.arc(X(p.x),X(p.z),p.radius*S,0,Math.PI*2)
        c.fillStyle=p.density?'#7fcf8b33':'#c8ac7c40';c.fill()
        c.strokeStyle=p.density?'#97dca6':'#dfc899';c.lineWidth=2;c.stroke()
        c.fillStyle='#101b20';c.fillRect(X(p.x)-37,X(p.z)-12,74,24)
        c.fillStyle=c.strokeStyle;c.fillText(i+1+' · '+p.density+'%',X(p.x),X(p.z),66)
      }
    }
    for(const [i,p] of (this.result.sites??[]).entries()){
      const x=X(p.x),z=X(p.z),a=p.a*S,b=p.b*S
      c.strokeStyle=this.result.water?'#8bdcff':'#ffe28a';c.lineWidth=2.5
      c.setLineDash([7,5])
      if(!this.result.water)c.strokeRect(x-a,z-b,a*2,b*2)
      c.setLineDash([])
      c.beginPath();c.arc(x,z-b-2,14,0,Math.PI*2)
      c.fillStyle='#101b20';c.fill();c.stroke()
      c.fillStyle=c.strokeStyle;c.fillText(i+1,x,z-b-1)
    }
    c.restore()
  }
}
