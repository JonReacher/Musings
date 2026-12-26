import { finishes, type Career, type Piece } from './career'
import { storyIndex } from './echo-witness'
import { names } from './marks'
import { returnListings } from './returns'
import { collection } from './set-trade'
import { materials, types } from './smithy'
import { buybackFor, resaleFor } from './sword-history'
import './archive-book.css'

const count=24
const plain=(value:string)=>value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('æ','ae')
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export type Bookmark={query:string; match:string; page:number}
export const firstPage=():Bookmark=>({query:'',match:'',page:0})

export function archiveBook(article:HTMLElement,c:Career,mark:Bookmark,icon:(i:number)=>string,inspect:(p:any)=>void) {
  const items=collection(c) as Piece[]
  const history=storyIndex(c), prices=returnListings(c,items)
  const section=article.querySelector<HTMLElement>('#collectionShelf')!
  if (!items.length) {
    section.innerHTML='<p>Deliver your first commission to display it here.</p>'
    return
  }
  // The search corpus is built from actual receipts and witnesses.
  // No unencountered customer or undiscovered fitting appears in a filter.
  const pages=new Map(c.house?.visitors?.pages.map(l=>[l.exhibit.id,l.exhibit.name]))
  const rows=items.map(d=>{
    const events=history(d), sale=resaleFor(c,d)
    const song=events.find(e=>e.name)?.name, heir=events.find(e=>e.heir)?.heir
    const plate=d.id && pages.get(d.id)
    const drawing=d.sketch && c.shop!.sketches?.[d.sketch-1]?.name
    const legend=d.honor?.name ?? song ?? plate
    const back=!!buybackFor(c,d)
    const price=d.id && prices.get(d.id)
    const title=[d.honor?.name || plate || drawing,d.title || 'Prototype',d.id?'#'+d.id:'ID unrecorded'].filter(Boolean).join(' · ')
    const signing=[finishes[d.f]??'Finish unrecorded',names[d.m]??'Unrecorded mark',d.initials].filter(Boolean).join(' · ')
    const owner=back?'Your heirloom':heir ?? (sale?'Carried by '+sale.to:'')
    const details=[d.day?'Day '+d.day:'',types[d.type!],d.quality,signing,song && !d.honor?song:'',owner,
      price?'Buy back for '+price+' silver':''].filter(Boolean).join(' · ')
    const search=plain([title,plate,drawing,details,d.client,d.firstOwner,materials[d.material!],...events.map(e=>e.town)].join(' '))
    return {d,title,details,search,legend,back,price,story:events.length>0}
  })
  const filters=[['','All work']]
  for (const [id,label] of [['price','Can buy back'],['story','With stories'],['legend','Named pieces'],['back','My heirlooms']])
    if (rows.some(r=>r[id])) filters.push([id,label])
  types.forEach((label,i)=>{if (rows.some(r=>r.d.type===i)) filters.push([String(i),label])})
  if (!filters.some(([id])=>id===mark.match)) mark.match=''
  if (rows.length<6) Object.assign(mark,firstPage())
  section.innerHTML=(rows.length<6?'':'<div id="archiveTools">'+
    '<input type="search" id="archiveSearch" placeholder="Name, customer or #…" aria-label="Search the collection" maxlength="70" autocomplete="off">'+
    '<select aria-label="Filter the collection" id="archiveFilter">'+filters.map(([id,label])=>
      '<option value="'+id+'">'+escape(label)+'</option>').join('')+'</select></div>'+
    '<div class="archivePages"><button id="newerWork">← Newer</button><span role="status"></span><button id="olderWork">Older →</button></div>')+
    '<div class="archiveRows"></div>'
  const page=section.querySelector<HTMLElement>('.archiveRows')!
  const search=section.querySelector<HTMLInputElement>('#archiveSearch'),kind=section.querySelector<HTMLSelectElement>('#archiveFilter')
  const prev=section.querySelector<HTMLButtonElement>('#newerWork'),next=section.querySelector<HTMLButtonElement>('#olderWork')
  function draw() {
    const terms=plain(mark.query).trim().split(/\s+/).filter(Boolean)
    const matching=rows.filter(r=>(!mark.match || r[mark.match] || String(r.d.type)===mark.match) &&
      terms.every(t=>/^#\d+$/.test(t)?'#'+r.d.id===t:r.search.includes(t)))
    const pages=Math.ceil(matching.length/count)
    mark.page=Math.max(0,Math.min(pages-1,mark.page))
    const start=mark.page*count, shown=matching.slice(start,start+count)
    if (prev && next) {
      prev.disabled=!mark.page
      next.disabled=mark.page+1>=pages
      section.querySelector<HTMLElement>('.archivePages span')!.textContent=shown.length?
        (start+1)+'–'+(start+shown.length)+' of '+matching.length:'No matches'
    }
    page.innerHTML=shown.map(row=>'<button class="entry">'+icon(row.d.m)+'<div>'+escape(row.title)+
      '<div class="by">'+escape(row.details)+'</div></div></button>').join('') ||
      '<p>Try another name, mark or number.</p>'
    page.querySelectorAll<HTMLButtonElement>('button').forEach((b,i)=>b.onclick=()=>inspect(shown[i].d))
  }
  if (search && kind && next && prev) {
    search.value=mark.query;kind.value=mark.match
    search.oninput=()=>{mark.query=search.value;mark.page=0;draw()}
    search.onkeydown=e=>{
      if (e.key==='Enter') {e.preventDefault();page.querySelector('button')?.click()}
    }
    kind.onchange=()=>{mark.match=kind.value;mark.page=0;draw()}
    const turn=(step:number)=>{
      mark.page+=step;draw()
      const target=step<0?prev:next
      const focus=target.disabled?(step<0?next:prev):target
      focus.focus({preventScroll:true})
      focus.scrollIntoView({block:'nearest'})
    }
    prev.onclick=()=>turn(-1)
    next.onclick=()=>turn(1)
  }
  draw()
}
