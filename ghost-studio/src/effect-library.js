import {effectCost} from './effect-cost.js'
import {$,$$,btn,esc,ico} from '../../ridgeline/src/ui.js'
import {effects,effectById,defaultEffect} from '../../ridgeline/src/studio-effects.js'
import {EffectPreview} from './effect-preview.js'
import {effectArt} from './effect-art.js'

export function effectFields(record){
  return Object.entries(effectById(record.id).fields).map(([key,f])=>{
    const attrs=`data-fx-field="${key}"`
    const control=f.options
      ?`<select ${attrs}>${f.options.map(v=>`<option ${v===record[key]?'selected':''}>${esc(v)}</option>`).join('')}</select>`
      :`<input type="number" ${attrs} min="${f.min}" max="${f.max}" step="${f.step}" value="${record[key]}" required>`
    return `<label>${esc(f.label)}${control}</label>`
  }).join('')
}

export class EffectLibrary{
  constructor(editor){
    this.editor=editor
    this.category='All'
    this.records=new Map()
    const categories=['All',...new Set(effects.map(e=>e.category))]
    editor.dialog('Effects library',`<div class="fx-library">
      <div class="fx-shelf">
        <input type="search" id="fx-search" aria-label="Search effects" placeholder="Search effects, sounds and uses" autocomplete="off">
        <div class="fx-tabs" role="group" aria-label="Effects categories">
          ${categories.map(c=>`<button data-do="ed-fx-filter" aria-pressed="${c==='All'}">${c}</button>`).join('')}
        </div>
        <div class="fx-grid">${effects.map(e=>`<button data-do="ed-fx-select" data-effect="${e.id}">
          <canvas aria-hidden="true"></canvas><span>${esc(e.name)}</span></button>`).join('')}
          <p id="fx-none" hidden>No matches. Try another word or category.</p>
        </div>
      </div>
      <section class="fx-detail" aria-label="Selected effect">
        <div id="fx-caption"></div>
        <div class="fx-stage"><canvas id="fx-cover" aria-hidden="true"></canvas><canvas id="fx-preview" aria-label="Commander preview" hidden></canvas></div>
        <div class="row between">${btn('Preview','ed-fx-play','play','slim')}<small id="fx-status" role="status"></small></div>
        <p id="fx-info"></p>
        <div class="ed-io">${btn('Place on map','ed-fx-place','pin','slim primary')}${btn('Edit layer · '+(editor.map.studioEffects?.cues.length??0),'ed-fx-edit','layers','slim')}</div>
        <div class="fx-fields"></div>
      </section>
    </div>`)
    this.cards=$$('[data-effect]')
    for(const b of this.cards)effectArt(b.firstElementChild,b.dataset.effect)
    this.preview=new EffectPreview($('#fx-preview'),editor.app.settings,message=>this.idle(message))
    $('#fx-search').oninput=()=>this.filter()
    $('.fx-fields').oninput=e=>{
      this.stop()
      const t=e.target
      this.record[t.dataset.fxField]=t.type==='number'?t.valueAsNumber:t.value
    }
    this.select('combat.blast')
    if(!editor.app.pad)$('#fx-search').focus()
  }
  idle(message){
    const b=$('[data-do=ed-fx-play]')
    b.innerHTML=ico('play')+'<span>Preview</span>'
    $('#fx-preview').hidden=true;$('#fx-cover').hidden=false
    const {windSpeed,windDirection}=this.editor.app.settings
    $('#fx-status').textContent=message||(this.record.id.startsWith('audio.')?'Local audio':`Wind ${windSpeed} mph ${['N','NE','E','SE','S','SW','W','NW'][windDirection]}`)
  }
  stop(){
    this.preview.stop()
    this.idle()
  }
  select(id){
    if(!this.records.has(id))this.records.set(id,defaultEffect(id))
    this.record=this.records.get(id)
    this.stop()
    for(const b of this.cards)b.setAttribute('aria-pressed',b.dataset.effect===id)
    const e=effectById(id)
    $('#fx-caption').innerHTML=`<div class="cap sea">${esc(e.category)}</div><h3>${esc(e.name)}</h3>`
    $('#fx-info').textContent=e.description+' '+effectCost(this.record).label+'.'
    $('.fx-fields').innerHTML=effectFields(this.record)
    effectArt($('#fx-cover'),id)
  }
  filter(){
    const words=$('#fx-search').value.toLowerCase().trim().split(/\s+/)
    for(const b of this.cards){
      const e=effectById(b.dataset.effect)
      const match=[e.id,e.name,e.category,e.description].join(' ').toLowerCase()
      b.hidden=!(this.category==='All'||this.category===e.category)||!words.every(w=>match.includes(w))
    }
    const first=this.cards.find(b=>!b.hidden)
    $('#fx-none').hidden=!!first
    if(!first)this.stop()
    else if(!this.cards.some(b=>!b.hidden&&b.dataset.effect===this.record.id))this.select(first.dataset.effect)
    $('.fx-grid').scrollTop=0
  }
  action(id,b){
    if(id==='ed-fx-select')this.select(b.dataset.effect)
    if(id==='ed-fx-filter'){
      this.category=b.textContent
      for(const el of $$('.fx-tabs button'))el.setAttribute('aria-pressed',el===b)
      this.filter()
    }
    if(id==='ed-fx-play'){
      if(this.preview.playing)return this.stop()
      if($$('.fx-fields input').some(t=>!t.reportValidity()))return
      b.innerHTML=ico('stop')+'<span>Stop</span>'
      $('#fx-cover').hidden=true;$('#fx-preview').hidden=false
      $('#fx-status').textContent='Previewing'
      this.preview.play(this.record)
    }
  }
  dispose(){this.preview.dispose()}
}
