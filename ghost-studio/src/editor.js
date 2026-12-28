import {Editor as MissionEditor} from '../../ridgeline/src/editor.js'
import {editableMap,gridName,move,objectAt,uniqueName} from '../../ridgeline/src/editor-state.js'
import {fieldTypes,pos,singles} from '../../ridgeline/src/world.js'
import {depotMap,practiceMap} from '../../ridgeline/src/practice.js'
import demo from '../examples/switchback.json'
import {$,$$,btn,esc,ico,iconBtn,toast} from '../../ridgeline/src/ui.js'
import {duplicate,normalize,toolKeywords} from './editing.js'

const button=id=>$('[data-do="ed-'+id+'"]')
const focusCanvas=()=>$('#ed-map').focus({preventScroll:true})
const magnifier='<svg class="icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>'

// Keep the original mission editor in charge of placement, painting,
// history, storage, gamepad input and the full briefing/playtest loop.
export class Editor extends MissionEditor{
  show(){
    super.show()
    this.libraryTools()
    this.canvas.ondblclick=()=>{
      if(this.sel&&this.tool==='select')this.focusSelection()
    }
    $('#screen').onkeydown=e=>{
      if(this.app.screen!=='editor'||this.modal)return
      // Commander reserves Command for the browser. On Mac handle just
      // the editor shortcuts while the editor itself has keyboard focus.
      if(e.metaKey&&!e.target.matches('input,select,textarea'))this.key(e)
    }
  }
  libraryTools(){
    const panel=$('.ed-palette'),sections=$$('.ed-palette section')
    panel.insertAdjacentHTML('beforeend',`
      <div class="ed-search">${magnifier}
        <input id="ed-search" type="search" aria-label="Search tools and assets" placeholder="Search assets" autocomplete="off">
        <kbd>/</kbd>
      </div>
      <div class="ed-library"></div>
      <p id="ed-empty" role="status" hidden>No matches. Try a name or category.</p>`)
    const list=$('.ed-library'),search=$('#ed-search')
    list.append(...sections)
    for(const group of sections){
      const title=group.querySelector('.cap').firstChild.textContent
      for(const b of group.querySelectorAll('.ed-tool'))b.dataset.keywords=toolKeywords(b.dataset.kind,b.textContent,title)
    }
    search.oninput=()=>{
      const tokens=normalize(search.value).split(/\s+/)
      for(const b of $$('.ed-library .ed-tool'))b.hidden=!tokens.every(q=>b.dataset.keywords.includes(q))
      for(const group of sections)group.hidden=!group.querySelector('button:not([hidden])')
      $('#ed-empty').hidden=sections.some(group=>!group.hidden)
      list.scrollTop=0
    }
    search.onkeydown=e=>{
      if(e.code==='Escape'){
        e.preventDefault();e.stopPropagation()
        search.value='';search.oninput();focusCanvas()
      }else if(e.key==='Enter'){
        e.preventDefault()
        const b=list.querySelector('button:not([hidden])')
        if(b){b.click();focusCanvas()}
      }
    }
  }
  inspect(){
    // Keep both position fields mounted during a change so Tab, clicking
    // another property and drag selection all complete normally.
    if(this.typing){
      button('undo').disabled=!this.state.past.length
      this.readPosition()
      return
    }
    super.inspect()
    const panel=$('#ed-props'),sel=this.sel,o=objectAt(this.map,sel)
    if(!sel&&this.tool==='select'){
      panel.insertAdjacentHTML('beforeend',`
        <div class="ed-jump">
          <div class="cap">Mission markers</div>
          ${singles.map(k=>{
            const p=this.map.items.find(o=>o.k===k)
            const glyph=$('[data-kind="'+k+'"] svg').outerHTML
            return `<button data-do="ed-jump" data-marker="${k}" title="Select and locate ${fieldTypes[k][0]}">
              ${glyph}<span>${fieldTypes[k][0]}</span><span class="mono">${gridName(p)}</span>${ico('target',16)}</button>`
          }).join('')}
        </div>
        <label class="ed-seed" title="Controls the variation of scenery and foliage. The alpine ground stays the same.">
          Scenery seed <input id="ed-seed" type="number" min="0" max="4294967295" step="1" required value="${this.map.seed}">
        </label>`)
      this.numberField($('#ed-seed'),()=>this.map.seed,(m,n)=>{m.seed=n})
      return
    }
    panel.querySelector('.cap').insertAdjacentHTML('beforeend',iconBtn('close','ed-deselect','Return to Select (V)'))
    if(o){
      const bound=sel.line!=null?96:79
      panel.querySelector('.mono').outerHTML=`<div class="ed-transform">
        <div class="ed-position">
          ${['x','z'].map(axis=>`<label>${axis.toUpperCase()}<input id="ed-${axis}" aria-label="${axis.toUpperCase()} position in metres" type="number" required step="0.01" min="-${bound}" max="${bound}"></label>`).join('')}
          ${iconBtn('target','ed-focus','Frame selection (F)')}
        </div>
        <div id="ed-ground" class="mono"></div>
      </div>`
      this.readPosition()
      for(const axis of ['x','z']){
        this.numberField($('#ed-'+axis),()=>this.selectedPoint()[axis],(m,n)=>{
          const {x,z}=this.selectedPoint()
          move(m,sel,{...pos(x,z),[axis]:n})
        })
      }
    }
    if(o?.k&&!singles.includes(o.k)){
      const copy=button('copy')
      copy.title='Use this type, size and rotation for more placements'
      copy.querySelector('span').textContent='Stamp'
      copy.parentNode.insertAdjacentHTML('beforebegin',btn('Duplicate','ed-duplicate','copy','slim wide','title="Duplicate selection (Ctrl + D)"'))
    }
  }
  numberField(field,read,update){
    field.onchange=()=>{
      const value=field.valueAsNumber
      if(!field.checkValidity()){
        toast(field.validationMessage);field.value=read()
        return
      }
      this.typing=true
      try{this.change(m=>update(m,value),true)}
      finally{this.typing=false}
      field.value=read()
    }
    field.onkeydown=e=>{
      if(e.key==='Escape'||e.key==='Enter'||(e.ctrlKey||e.metaKey)&&e.code==='KeyS'){
        e.stopPropagation();e.preventDefault()
        if(e.key==='Escape')field.value=read()
        focusCanvas()
        if(e.code==='KeyS')this.action('ed-save')
      }
    }
  }
  selectedPoint(){
    const o=objectAt(this.map,this.sel)
    return this.sel?.end?o?.to:o
  }
  readPosition(){
    const p=this.selectedPoint()
    if(!p)return
    $('#ed-x').value=p.x;$('#ed-z').value=p.z
    $('#ed-ground').textContent=(this.sel.end?'End · ':'')+gridName(p)+' · Ground '+this.chart.terrain.height(p.x,p.z).toFixed(2)+' m'
  }
  focusSelection(){
    const p=this.selectedPoint()
    if(!p)return
    this.locate(p,Math.max(2,this.zoom))
    this.cursor=null;this.draw();focusCanvas()
  }
  openList(){
    super.openList()
    const original=this.app.original
    this.templates=[demo,practiceMap(original),depotMap(original)]
    const descriptions=['Studio demo · Rescue below the radio tower','Practice · A short approach through the pines','Practice · A depot with two vehicles']
    const rows=this.templates.map((m,i)=>`<div class="ed-save-row">
      <button class="ed-load" data-do="ed-template" data-template="${i}">
        ${ico('copy')}<span class="grow"><b>${esc(m.name)}</b>
        <span class="muted">${descriptions[i]}</span></span>
      </button></div>`).join('')
    $('.ed-saves').insertAdjacentHTML('beforeend',rows)
  }
  action(id,b){
    switch(id){
      case 'ed-template':{
        const m=editableMap(this.templates[Number(b.dataset.template)])
        m.name=uniqueName(m.name,this.app.library)
        this.close();this.replace(m);break
      }
      case 'ed-deselect':this.choose('select');break
      case 'ed-focus':this.focusSelection();break
      case 'ed-jump':
        this.choose('select',{index:this.map.items.findIndex(o=>o.k===b.dataset.marker)})
        this.focusSelection();break
      case 'ed-duplicate':{
        const o=objectAt(this.map,this.sel)
        if(!o?.k||singles.includes(o.k))return
        if(this.change(m=>duplicate(m,this.sel.index))){
          this.choose('select',{index:this.map.items.length-1})
          if(this.zoom>1)this.locate(this.selectedPoint())
          focusCanvas()
        }
        break
      }
      default:return super.action(id,b)
    }
  }
  key(e){
    if(this.modal)return super.key(e)
    const ctrl=e.ctrlKey||e.metaKey
    if(ctrl&&e.code==='KeyD'||!ctrl&&['KeyF','Slash'].includes(e.code)){
      e.preventDefault()
      if(!this.drag&&!e.repeat){
        if(ctrl)this.action('ed-duplicate')
        else if(e.code==='KeyF')this.focusSelection()
        else{$('#ed-search').focus();$('#ed-search').select()}
      }
      return true
    }
    return super.key(e)
  }
}
