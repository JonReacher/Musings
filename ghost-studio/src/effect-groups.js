import {$,btn,esc,read,toast,write} from '../../ridgeline/src/ui.js'
import {effectPresets,makePreset,stampPreset} from './effect-presets.js'

const storage='effectPresets'
const control=(label,key,icon='',extra='')=>btn(label,'ed-layer-group-'+key,icon,'slim',extra)
export function groupControls(cue){
  return `<div class="fx-group">
    ${cue.group?`<div class="ed-io">${control('Select group','pick','group')}${control('Ungroup','clear')}</div>`:''}
    <label class="field">Group or preset name<input id="fx-name" maxlength="32" placeholder="Name the selection" value="${esc(cue.group||'')}"></label>
    <div class="ed-io">${control('Group','set')}${control('Save preset','save','save')}</div></div>`
}

export class EffectGroups{
  constructor(panel){
    this.panel=panel
    this.refresh()
    $('#fx-presets').onchange=()=>{this.pending=null;this.choice()}
  }
  refresh(){
    const data=read(storage,[])
    this.users=[]
    this.invalid=!Array.isArray(data)
    if(!this.invalid)for(const p of data){
      try{this.users.push(makePreset(p.name,p.cues))}
      catch{this.invalid=true}
    }
    this.saved=JSON.stringify(data)
    this.entries=[...this.users,...effectPresets]
    const labels=this.entries.map((p,i)=>`<option value="${i}">${esc(p.name)} · ${p.cues.length}</option>`)
    $('#fx-presets').innerHTML=`<label class="field">Presets<select id="fx-preset">
      ${this.users.length?`<optgroup label="My presets">${labels.slice(0,this.users.length).join('')}</optgroup>`:''}
      <optgroup label="Studio">${labels.slice(this.users.length).join('')}</optgroup></select></label>
      <div class="ed-io">${control('Place preset','place','layers')}${control('Remove','remove')}</div>`
    this.choice()
  }
  choice(){
    $('[data-do=ed-layer-group-remove]').hidden=+$('#fx-preset').value>=this.users.length
    this.confirm=null
    this.pending=null
  }
  persist(users){
    if(this.invalid||JSON.stringify(read(storage,[]))!==this.saved)throw Error('Saved presets changed or unreadable. Reopen Effects to refresh.')
    if(!write(storage,users))throw Error('Preset could not be saved. Check browser storage.')
    this.refresh()
  }
  action(key){
    const p=this.panel,i=+$('#fx-preset').value
    const name=$('#fx-name')?.value.trim(),selection=p.active
    try{
      if(key==='place'){
        this.pending=this.entries[i]
        p.placing=false;p.selected.clear();p.render()
        $('#fx-hint').textContent='Click the map to place '+this.pending.name+'.'
      }else if(key==='pick'){
        p.selected.clear()
        p.stored.forEach((q,j)=>{if(q.group===selection[0].group)p.selected.add(j)})
        p.render()
      }else if(key==='set'||key==='clear'){
        if(key==='set'&&!name)throw Error('Enter a group name.')
        p.change(a=>{
          for(const j of p.selected){
            if(key==='set')a[j].group=name
            else delete a[j].group
          }
        })
      }else if(key==='save'||key==='remove'){
        const changed=key==='save'?makePreset(name,selection):null
        const index=changed?this.users.findIndex(e=>e.name===name):i
        if(index>=this.users.length)return
        if(index>=0){
          const signature=JSON.stringify([key,index,changed])
          if(this.confirm!==signature){
            this.confirm=signature
            toast((changed?'Press Save preset again to replace ':'Press Remove again to delete ')+this.users[index].name+'.')
            return
          }
        }
        const rest=this.users.filter((_,j)=>j!==index)
        this.persist(changed?[changed,...rest]:rest)
        toast(changed?'Saved this preset in this browser.':'Preset removed. Placed effects stay on the map.')
      }
    }catch(error){toast(error.message)}
  }
  stamp(at){
    const p=this.panel
    try{
      const batch=stampPreset(this.pending,at,p.editor.map)
      this.pending=null
      p.visible=true
      p.selected=new Set(batch.map((_,i)=>i+p.stored.length))
      p.change(a=>a.push(...batch))
    }catch(error){toast(error.message)}
  }
}
