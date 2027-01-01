import {effectReport} from './effect-report.js'
import {$,$$,btn,esc,ico,toast} from '../../ridgeline/src/ui.js'
import {fieldTypes} from '../../ridgeline/src/world.js'
import {gridName} from '../../ridgeline/src/editor-state.js'
import {regionNames} from '../../ridgeline/src/theater.js'
import {ASSET_QUALITY} from '../../ridgeline/src/asset-quality.js'
import {areaSide,performanceReview,previewCosts,sheetBytes,highSheetBytes} from './performance.js'

const format=new Intl.NumberFormat('en')
const number=n=>format.format(n)
const count=(n,one,many=one+'s')=>number(n)+' '+(n===1?one:many)
const density=(a,side)=>1000*a.count/(side*side)
const rate=n=>n===0?'0':n<.1?'<0.1':n.toFixed(1)
const memory=bytes=>bytes<1024**2?(bytes/1024).toFixed(2)+' KiB':(bytes/1024**2).toFixed(2)+' MiB'
const coord=p=>'X '+Math.round(p.x)+' · Z '+Math.round(p.z)

export function performanceButton(){
  const span=$('#ed-count')
  span.insertAdjacentHTML('beforebegin',`
    <button type="button" class="ed-performance" data-do="ed-performance" aria-haspopup="dialog"
      aria-label="Review performance" aria-describedby="ed-count" title="Review density, overlaps and drawing work before export">
      ${ico('gpu',15)}<span>Performance</span><span>Review</span>
    </button>`)
  span.previousElementSibling.append(span)
  $('[data-do=ed-export]').title='Export the mission. For an optional performance review, choose the asset count below the view.'
}

function measurements(view,map){
  const data=previewCosts(view,map)
  if(!data)return `<div class="ed-measure"><strong>${ico('cube',18)}3D preview</strong><p>${view?
    'The view is updating. Reopen this review after it settles.':
    'Frame an area in 3D and reopen Performance to see the drawing work for that camera.'}</p></div>`
  const {width,height,calls,triangles,lights,particles,solidCount,lightBytes,grassBytes,grassTriangles,waterTriangles}=data
  return `<div class="ed-measure" data-measured>
    <strong>${ico('cube',18)}Last 3D frame · ${width} × ${height}</strong>
    <p>${count(calls,'draw call')} · ${number(triangles)} triangles · ${count(particles,'fire particle')}. Playtest to include moving squads.</p>
    <p>Includes ${number(grassTriangles)} grass and ${number(waterTriangles)} water triangles. ${grassBytes?memory(grassBytes)+' reserved for grass geometry.':''}</p>
    <p>Whole map · ${count(solidCount,'collision shape')} · ${count(lights,'baked fixture')}${lightBytes?' · '+memory(lightBytes)+' of light maps':''}</p></div>`
}

function lighting(review,a){
  const action=review.active&&a.fires?
    a.fires>1?'Check where flickering firelight overlaps.':'Follow the edge of the firelight in 3D.':
    'Check dark approaches in a night playtest.'
  if(!review.night)return 'Daylight. Night fixtures are idle. '+action
  if(!review.fixtures)return 'Fixtures are off. Firelight has its own switch in Packs. '+action
  return '≈ '+count(a.lamps,'fixture')+' plus automatic lamps. Baked at load. '+action
}

function particles(review,a){
  const {active,skyline,sprites}=review
  if(!active)return count(a.fires,'fire site')+' idle. '+(a.fires?
    'Check fire settings in Packs and time in Mission.':'Each burning site adds drifting smoke and sparks.')
  const suffix=skyline?' The burning skyline adds distant smoke.':''
  if(!a.fires)return 'No local fires. Watch for smoke blowing in from nearby sites.'+suffix
  return count(a.fires,'burning site')+' · up to '+number(a.fires*sprites)+' particles close up. Check the route facing into the smoke.'+suffix
}

function areaDetails(review,a){
  const here=density(a,areaSide),mean=density(review.all,2*review.bound)
  const ratio=mean&&here/mean
  const densityTip=!a.count?'No asset centres here. The camera may still see neighbouring areas.':
    ratio>1.05?ratio.toFixed(1)+'× the field average. Try the same Populate target over a wider area.':
    'Near or below the field average. Check the busiest areas too.'
  const percent=a.triangles?100*a.triangles/review.all.triangles:0
  const share=percent>0&&percent<1?'<1':Math.round(percent)
  const drawing='≈ '+number(a.triangles)+' triangles · '+share+'% of all asset triangles. '+
    (a.rooms?count(a.rooms,'walk-in building')+'. Look down long streets through open doors.':
      a.leaves?count(a.leaves,'foliage layer')+'. Look across overlapping crowns and thickets.':
        'Turn towards the longest open view to check distant scenery.')
  const collision=a.solid?count(a.solid,'solid placement')+' · ≈ '+count(a.boxes,'shape')+'. '+
    (a.rooms?'Test narrow entrances and furniture gaps with both squads.':
      'Playtest gaps between obstacles along patrols and squad routes.'):
    'No solid placements here. Keep entrances and patrol paths clear as you build.'
  const rows=[
    ['Density',rate(here)+' per 1,000 m². '+densityTip],
    ['Drawing estimate',drawing],
    ['Collision',collision],
    ['Lighting',lighting(review,a)],
    ['Smoke and sparks',particles(review,a)]
  ]
  return `<h3>${gridName(a,review.bound)} · Centre ${coord(a)}</h3>
    <dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`
}

function areaButtons(review,origin){
  const labels={local:origin,count:'Asset density',fires:'Fire sites',triangles:'Model detail',lamps:'Lighting',rooms:'Interiors',leaves:'Tree cover',solid:'Obstacles'}
  const max=Math.max(1,...review.areas.map(row=>row.area.count))
  return review.areas.map(({key,area:a},i)=>`
    <button data-do="ed-performance-area" data-index="${i}" aria-pressed="${!i}">
      <span class="mono">${gridName(a,review.bound)}</span>
      <b>${labels[key]}</b>
      <span>${count(a.count,'asset')}</span>
      <i aria-hidden="true" style="width:${100*a.count/max}%"></i>
    </button>`).join('')
}

export class PerformancePanel{
  constructor(editor){
    this.editor=editor
    const map=this.map=editor.map,point=editor.selectedPoint()
    const origin=point?'Selection':editor.view?'Camera centre':'Map centre'
    const focus=point??editor.view?.pose??editor.mapPoint(.5,.5)
    const review=this.review=performanceReview(map,focus,editor.app.settings.assetQuality)
    const {all,bound,night,overlaps,copies,quality}=review
    const side=bound*2
    const region=regionNames[map.version>=4?map.theater.region:'classic']
    this.selected=0
    this.group=0
    const warning=editor.warnAt>0&&all.count>=editor.warnAt
    editor.dialog('Performance review',`
      <div class="ed-perf">
        <div class="ed-perf-summary">
          <b>${region} · ${night?'Night':'Day'} · ${side} m square · ${ASSET_QUALITY[quality]} assets</b>
          <span class="${warning?'orange':''}">${count(all.count,'asset')}${warning?' · personal warning reached':''}</span>
          <span>${esc(rate(density(all,side)))} per 1,000 m²</span>
        </div>
        <div class="ed-perf-columns">
          <div class="ed-perf-places">
            <h3>Compare ${areaSide} m squares</h3>
            <div class="ed-perf-areas" role="group" aria-label="Areas to inspect">${areaButtons(review,origin)}</div>
          </div>
          <section class="ed-perf-local">
            <div id="ed-perf-area" aria-live="polite">${areaDetails(review,review.areas[0].area)}</div>
            <div class="ed-io">
              ${btn('Frame on map','ed-performance-map','map','slim')}
              ${btn('Frame in 3D','ed-performance-3d','cube','slim')}
            </div>
          </section>
          <div>
            <section class="ed-perf-pairs">
              <h3>${copies?count(copies,'extra placement'):'No exact overlaps'}</h3>
              ${copies?`<p id="ed-perf-pair" aria-live="polite"></p>
                <div class="row">${btn('Select extra','ed-performance-copy','pin','slim')}
                  ${overlaps.length>1?btn('Next group','ed-performance-next','','slim'):''}</div>
                <small>Check custom fields before removing a copy.</small>`:
                '<p>Checks for the same asset, position, size and rotation. Reusing a type elsewhere is fine.</p>'}
            </section>
            ${measurements(editor.view,map)}
          </div>
        </div>
        ${effectReport(map)}
        <p class="ed-perf-memory"><b>Shared textures</b> · ${memory(sheetBytes)} of base surfaces and relief${quality==='high'?' plus '+memory(highSheetBytes)+' of High colour and painted details':''}${review.siteBytes?' and '+memory(review.siteBytes)+' of village materials':''}, before mipmaps. Check separate light maps in 3D.</p>
        <div class="ed-perf-actions">
          <small>Estimates count whole models sampled on level ground. Only the 3D frame reflects what the camera sees.</small>
          ${editor.status.ok?btn('Export JSON','ed-performance-export','download','slim'):'<span class="orange">Resolve the mission check to export.</span>'}
        </div>
      </div>`)
    if(overlaps.length)this.showGroup()
  }
  showGroup(){
    const {overlaps,bound}=this.review
    const {last,count:n}=overlaps[this.group],o=this.map.items[last]
    $('#ed-perf-pair').textContent=(overlaps.length>1?(this.group+1)+' of '+overlaps.length+' · ':'')+
      fieldTypes[o.k][0]+' × '+number(n)+' · '+gridName(o,bound)+' · '+coord(o)
  }
  action(id,b){
    const ed=this.editor
    if(ed.map!==this.map){ed.close();toast('The draft changed. Reopen Performance to review it.');return}
    const {areas,overlaps}=this.review
    if(id==='ed-performance-next'){
      this.group=(this.group+1)%overlaps.length;this.showGroup();return
    }
    if(id==='ed-performance-area'){
      this.selected=Number(b.dataset.index)
      for(const el of $$('.ed-perf-areas button'))el.setAttribute('aria-pressed',String(el===b))
      $('#ed-perf-area').innerHTML=areaDetails(this.review,areas[this.selected].area)
      return
    }
    ed.close()
    if(id==='ed-performance-export'){ed.export();return}
    if(id==='ed-performance-copy'){ed.selectMarker({index:overlaps[this.group].last});return}
    const a=areas[this.selected].area
    ed.cursor=null
    ed.choose('select',this.selected?null:ed.sel)
    ed.switchView(id==='ed-performance-3d')
    if(ed.view){
      Object.assign(ed.view.pose,{x:a.x,z:a.z,distance:areaSide})
      ed.view.update()
    }else{
      ed.locate(a,Math.min(ed.maxZoom,2*ed.chart.bound/areaSide))
      ed.draw()
    }
    ed.canvas.focus({preventScroll:true})
  }
}
