import type { Career } from './career'
import { proven } from './guild-record'
import { practice } from './identity'
import { confirmAction, typeText } from './pad-dialog'
import { partName } from './partNames'
import { privateSale } from './set-trade'
import { costText, exemplars, fold, following, inscribe, sameDrawing, sketchReason, tracing,
  type Layout, type Sketch } from './sketches'
import { layout } from './sketchwork'
import { design, materials, slots, tiers, types } from './smithy'
import './sketch-book.css'

const esc=(s:unknown)=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const pick=(key:string,name:string,current:string)=>'<option value="'+key+'"'+(key===current?' selected':'')+'>'+esc(name)+'</option>'
const parts=(d:Layout)=>d.parts.map((n,i)=>'<dt>'+slots[d.type][i]+'</dt><dd>'+esc(partName(d.type,i,n))+'</dd>').join('')
const metrics=(d:Layout)=>d.plan?[d.plan.values[0]+' cm',d.plan.values[1]+' kg',d.plan.values[2]+' cm balance',d.plan.values[3]+' kg·m²'].join(' · '):''

export function sketchBook(c:Career,type:number,draft:Layout|undefined,selected:number,
    picture:(d:Layout)=>string,save:()=>void|boolean,apply:(d:Layout,n:number)=>void) {
  const s=c.shop!
  if (s.pending.length || !s.handForged || !c.signature || document.getElementById('sketchBook')) return
  const prior=exemplars(c,type)
  const book=document.createElement('dialog')
  book.id='sketchBook'
  book.setAttribute('aria-label','Pattern book')
  let mode=selected?'d'+selected:draft?'bench':''
  let folded=false, message=''
  const get=(id:string)=>book.querySelector<HTMLButtonElement>('#'+id)!
  const run=(id:string,fn:()=>void)=>{
    const el=get(id)
    if (el) el.onclick=()=>{if (book.open && el.isConnected) fn()}
  }
  function savePage(msg:string) {
    message=(save()===false?'Session only · ':'')+msg
    render()
  }
  function show(page:Sketch) {
    const {signed,customers,stories}=following(c,page.no)
    const best=page.best, last=page.last
    const proof=proven(c,page.no), call=c.house?.guild?.call
    const report=proof?(proof.school?'Free school':proof.exclusive?'Sole privilege':'Guild seal')+' · '+proof.call.town+' · #'+proof.id:
      call?.no===page.no?'Guild proving in '+call.town+' through day '+call.through+'. See the Smithing house.':
      page.master && page.good>=2 && signed.some(i=>!privateSale(i) && (i.quality==='Fine'||i.quality==='Masterwork'))?
      'The guild sometimes asks a recognised smith to prove a pattern. Keep a good example to hand.':''
    const note=(title:string,record:NonNullable<typeof best>)=>'<p><b>'+title+' · #'+record.id+'</b> '+esc(record.quality)+
      ' · '+record.scores.join(' / ')+'</p>'
    return '<div class="drawingRuns"><h3>Under this mark</h3>'+
      (last && best?'<p>'+page.made+' hand-forged · '+page.good+' Fine or better · '+page.master+' Masterwork</p>'+
        '<small>Shaping / Quench / Grind</small>'+note('Best',best)+(best.id===last.id?'':note('Latest',last))+
        (signed.length?'<p>'+signed.length+' sales on record · '+customers+' buyers · '+stories.length+' accounts in Echoes</p>':
          '<p>There is no public example in the Collection yet.</p>'):'<p>Finish every stage yourself to carry the name of the pattern. Each new piece has its own number and temper.</p>')+
      (report?'<p><b>'+esc(report)+'</b></p>':'')+'</div>'
  }
  function render() {
    const sheets=s.sketches?.filter(p=>p.type===type) ?? []
    const visible=sheets.filter(p=>!!p.shelved===folded).reverse()
    const p=visible.find(p=>mode==='d'+p.no), earlier=prior.find(p=>mode==='e'+p.id)
    if (!p && !earlier && !(mode==='bench' && draft)) {
      mode=visible.length?'d'+visible[0].no:draft?'bench':prior.length?'e'+prior[0].id:''
      if (mode) return render()
    }
    const d:Layout|undefined=p ?? earlier ?? draft
    const page=p || (d && sameDrawing(s,d))
    const reason=d?sketchReason(s,d):''
    const title=page?.name ?? (earlier?'From #'+earlier.id:'On the bench')
    const tier=d && design(type,d.parts)
    const options=(draft?pick('bench','On the bench',mode):'')+
      (visible.length?'<optgroup label="'+(folded?'Set aside':'Named patterns')+'">'+
        visible.map(p=>pick('d'+p.no,'№ '+p.no+' · '+p.name,mode)).join('')+'</optgroup>':'')+
      (prior.length?'<optgroup label="Earlier work">'+prior.map(a=>pick('e'+a.id,'#'+a.id+' · '+a.quality+' · Day '+a.origin.day,mode)).join('')+'</optgroup>':'')
    const preview=d?'<div class="drawingModel">'+picture(d)+'</div>'+
      '<p>'+esc(metrics(d) || (slots[type][0]+' · '+partName(type,0,d.parts[0])))+'</p>':
      '<div class="blankSheet">Choose each part at the Forge to draw your first pattern for this family.</div>'
    const count=sheets.filter(p=>p.shelved).length
    const rating=tier && tier.energy-practice(s,type)
    book.innerHTML='<header><strong>'+types[type]+' · Pattern book</strong><button id="closeDrawing">× Close</button></header>'+
      '<div class="drawingSpread"><div class="drawingPaper">'+
      '<div class="draftGrid"><span>'+esc(page?'Drawn on day '+page.day:earlier?'Original · #'+earlier.id:'River Gate')+'</span>'+
      '<h2>'+esc(title)+'</h2>'+preview+'</div></div>'+
      '<div class="drawingText">'+
      (d?'<label for="chooseDrawing">Open a drawing</label><select id="chooseDrawing">'+options+'</select>'+
        '<dl>'+parts(d)+'</dl>'+
        '<p class="drawingCost"><b>Tier '+tiers[tier!.tier-1]+' · '+materials[tier!.mat]+'</b><br>'+esc(costText(d))+
        ' · '+rating+' stamina</p>':'<p>Save the shape, measurements and fittings of a favourite design. No materials are spent on a drawing.</p>')+
      (page?show(page):'')+(message||reason?'<p role="status">'+esc(message||reason)+'</p>':'')+
      '<div class="drawingActions">'+
      (d && !page?'<button class="keep" id="writeDrawing" '+(reason?'disabled':'')+'>Name & keep pattern</button>':'')+
      (d && !page?.shelved && (page || earlier)?'<button class="keep" id="traceDrawing" '+(reason?'disabled':'')+'>Use at Forge →</button>':'')+
      (page?'<button id="foldDraft">'+(page.shelved?'Return to book':'Set aside')+'</button>':'')+
      (count || folded?'<button id="retiredDrafts">'+(folded?'Current patterns':'Set aside · '+count)+'</button>':'')+
      '</div><p class="draftFoot">'+
      (d?'A drawing sets out the work. You still supply the metal and complete the stages. Any commission keeps its original terms.':
        'Earlier work you made by hand can also be used as a starting point.')+'</p>'+
      '</div></div>'
    const select=book.querySelector<HTMLSelectElement>('#chooseDrawing')
    if (select) select.onchange=()=>{mode=select.value;message='';render()}
    run('closeDrawing',()=>book.close())
    run('retiredDrafts',()=>{folded=!folded;mode=message='';render()})
    if (d) {
      run('writeDrawing',()=>{
        const accept=(raw:string)=>{
          if (!book.open) return
          const entry=inscribe(s,d,raw)
          if (!entry) {
            message='Choose a new name of 2–31 letters, numbers, spaces, &, hyphens or apostrophes. Begin with a letter or number.'
            return render()
          }
          folded=false;mode='d'+entry.no
          savePage('Saved. Choose Use at Forge to put this name on the next piece.')
          get('traceDrawing')?.focus()
        }
        if (document.body.classList.contains('usingPad')) typeText(null,accept,true,'Name your pattern')
        else {
          const name=prompt('Name this pattern · 2–31 letters or numbers')
          if (name!==null) accept(name)
        }
      })
      run('traceDrawing',()=>{
        const use=()=>{
          if (!book.open) return
          const q=page?tracing(s,page.no):!sketchReason(s,d) && layout(d)
          if (!q) {message='Check the materials before drawing again.';render();return}
          book.close()
          apply(q,page?.no??0)
        }
        if (draft && (mode!=='bench' && !page || page && page.no!==sameDrawing(s,draft)?.no))
          confirmAction('Replace the current design with '+title+'? No materials will be used.',use)
        else use()
      })
      if (page) run('foldDraft',()=>{
        if (!fold(s,page.no,!page.shelved)) return
        folded=!!page.shelved
        mode='d'+page.no
        savePage(folded?'Set aside. The record of earlier work stays here.':'The pattern is back on the active shelf.')
      })
    }
    if (book.open) (select??get('closeDrawing')).focus({preventScroll:true})
  }
  book.onclose=()=>{book.remove();document.getElementById('myDrawings')?.focus({preventScroll:true})}
  document.body.append(book)
  render()
  book.showModal()
  ;(get('chooseDrawing')??get('closeDrawing')).focus({preventScroll:true})
}
