import type { Career } from './career'
import { answerEcho, examine, exhibitionCost, inquiryFee, repairCost, repairSettings, termsFor } from './echo-replies'
import { finding, makeNote, newsCount, plates, readStory, stories, type Story } from './echo-stories'
import { openClaim } from './echo-witness'
import type { Echo, Reply } from './echoes'
import { sections } from './grind'
import { wheel } from './grind-ui'
import { confirmAction } from './pad-dialog'
import { forecast } from './shift'
import { types } from './smithy'
import './echo-book.css'

const safe=(str:unknown)=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const delta=(n:number)=>(n>0?'+':'')+n
const awaiting=(story:Story)=>story.event && openClaim(story.event)
const names:Record<Reply['choice'],string>={
  repair:'Mended', restore:'Restored', pay:'Compensation sent', refuse:'Claim declined',
  exhibit:'Exhibited', lend:'Shown in private', keep:'Left with the family', lapsed:'No reply sent',
}

export function echoLabel(state:Career) {
  const {unread,replies}=newsCount(state)
  if (!unread && !state.echoes?.letters.length && !state.echoes?.readNews?.length) return ''
  return ['Echoes of the Forge',unread && unread+' unread',replies && replies+' awaiting reply'].filter(Boolean).join(' · ')
}

function posts(forMail:Story) {
  const e=forMail.event
  if (!e) return ''
  const response=e.reply
  const news=[e.fame && delta(e.fame)+' recognition',e.standing && delta(e.standing)+' standing in '+e.town,
    e.word && 'Word of your mark has travelled'].filter(Boolean).join(' · ')
  const note=response && [response.restored===false?'The pass missed its mark':names[response.choice],
    'Day '+response.day,response.score!=null && 'Wheel '+response.score+'/100',
    response.silver && delta(response.silver)+' silver',response.fame && delta(response.fame)+' recognition',
    response.trust && delta(response.trust)+' trust',response.invite && 'Right to trade in '+response.invite,
    response.lesson && 'Learnt the '+response.lesson].filter(Boolean).join(' · ')
  return (news?'<div class="echoNews">'+safe(news)+'</div>':'')+
    (e.examined?'<div class="echoFinding"><i>Examined for '+inquiryFee+' silver.</i> '+safe(finding(e))+'</div>':'')+
    (note?'<div class="echoNews" role="status">'+safe(note)+'</div>':'')
}

type Action = Exclude<Reply['choice'],'lapsed'> | 'examine' | 'trade'
function reply(state:Career,e:Echo,atPost:boolean) {
  if (!openClaim(e)) return ''
  const q=termsFor(state,e)
  if (!q) return '<div class="echoNews">Reply at River Gate by day '+(e.day+14)+'.</div>'
  const invitation=e.issue==='invitation', wear=e.issue==='wear'
  const head=invitation?'An invitation to exhibit':wear?'A family request':'A claim for damage'
  const listen=invitation?'The guild offers to carry the piece to '+q.host!.town+'. '+
    (q.host!.invite?'The exhibition brings trading rights.':q.host!.lesson?'The host will share a drawing.':'The hall will learn your name.') :
    wear?'They ask you to dress one worn section by hand.':
    (q.examined?'': 'The owner asks for a repair. Examine the damage to tell a fault from an accident.')
  const button=(id:Action,label:string,ok=true)=>'<button data-reply="'+id+'" '+(ok?'':'disabled')+'>'+safe(label)+'</button>'
  const s=state.shop!
  let body=''
  if (!atPost) body=button('trade','Walk to Trade to reply →')
  else if (invitation) body=button('exhibit','Sponsor · '+exhibitionCost+' silver',state.silver>=exhibitionCost)+
    (e.patron?button('lend','Private showing · Trust'):'')+button('keep','Pass')
  else {
    const action=wear?'Restore':'Repair'
    body=(!wear && !q.examined?button('examine','Examine · '+inquiryFee+' silver',state.silver>=inquiryFee):'')+
      button(wear?'restore':'repair',action+' at the wheel →',q.canRepair)+
      (wear?button('keep','Leave it as it is'):button('pay','Pay '+q.price+' silver',state.silver>=q.price)+button('refuse','Decline'))
  }
  const needs='One pass · '+sections[q.section]+' · '+repairCost+' silver · 1 charcoal · '+repairSettings.stamina+' stamina · '+forecast(s,repairSettings.minutes)
  return '<div class="echoAsk"><b>'+head+'</b> · By day '+(e.day+14)+
    (listen?'<div>'+safe(listen)+'</div>':'')+
    (atPost&&!invitation?'<div class="echoCost">'+safe(needs)+(s.pending.length?' · Free the forge first':'')+'</div>':'')+
    '<div class="echoActions">'+body+'</div></div>'
}

type Options={
  state:Career; save:()=>void; picture:(item:unknown)=>string
  walk:(station:2|3,arrive:()=>void)=>void; done:()=>void
}
type Filter='all'|'unread'|'reply'|'this'
const count=10

// Only a single full illustration and one portrait are requested per spread.
// An index row is just type, time and owner, even in a very old archive.
export function echoBook(options:Options,key?:string,atPost=false,only?:number) {
  const {state,save,picture,walk,done}=options
  const book=stories(state)
  if (!book.length || document.getElementById('echoBook')) return
  let current=book.find(v=>key?v.key===key:only?v.item?.id===only:!v.read)
    ?? book.find(awaiting) ?? book[0]
  let filter:Filter=only?'this':'all'
  let piece=only, index=false, page=0, preparing=false
  let list=only ? book.filter(v=>v.item?.id===only) : book
  if (!list.length) return
  const dialog=document.createElement('dialog')
  dialog.id='echoBook'
  dialog.setAttribute('aria-label','Echoes of the Forge')
  const button=(id:string)=>dialog.querySelector<HTMLButtonElement>('#'+id)!
  function close() {
    dialog.close()
    dialog.remove()
  }
  function travel(where:2|3,arrive:()=>void) {
    preparing=true
    close()
    walk(where,arrive)
  }
  function act(a:Action) {
    if (!dialog.open || preparing || index || !awaiting(current)) return
    const e=current.event!, q=termsFor(state,e)
    if (!q) return render()
    if (a==='trade') return travel(2,()=>echoBook(options,current.key,true))
    if (!atPost) return
    if (a==='repair' || a==='restore') {
      if (!q.canRepair || !current.item) return
      const piece = current.item
      const back=()=>echoBook(options,current.key,false)
      return travel(3,()=>{
        const atWheel=termsFor(state,e)
        if (!atWheel?.canRepair || atWheel.minute!==q.minute) return back()
        const task=(a==='restore'?'Restore ':'Repair ')+types[q.type].toLowerCase()+' #'+q.id
        wheel(state.shop!,task,trace=>{
          if (trace.rework && answerEcho(state,q,a,trace.rework)) save()
          back()
        },back,{piece,section:q.section,settings:repairSettings,passes:[],restoring:true})
      })
    }
    const confirm={
      examine:'Examine the returned work for '+inquiryFee+' silver? You can still decide how to answer.',
      exhibit:'Pay '+exhibitionCost+' silver to exhibit #'+e.id+' in '+q.host?.town+'?',
      lend:'Let the owner show #'+e.id+' privately? Their friends may hear your name.',
      keep:'Pass on this request? The piece will stay with its owner.',
      pay:'Send '+q.price+' silver in compensation? This settles the claim.',
      refuse:'Decline the claim? A fault in your work will cost trust and recognition.',
    }
    confirmAction(confirm[a],()=>{
      if (!dialog.open || current.event!==e) return
      if (a==='examine'?examine(state,q):answerEcho(state,q,a)) save()
      render('echoIndex',true)
    })
  }
  function leaf(row:Story) {
    const e=row.event
    const art=e?.examined && !e.reply?'mending':row.scene
    const note=row.item?makeNote(row.item):row.detail
    const same=row.item?book.filter(x=>x.item?.id===row.item!.id).length:0
    return '<div class="echoImage"><figure>'+
      '<img class="echoPlate" src="textures/echoes/'+art+'.webp" alt="'+safe(plates[art].alt)+'">'+
      '<figcaption><span>'+safe(row.town)+' &nbsp; · &nbsp; '+safe(row.when)+'</span><h2>'+safe(row.title)+'</h2></figcaption></figure>'+
      '<div class="echoSpec">'+(row.item?picture(row.item):'<i class="echoEmblem" aria-hidden="true"></i>')+
      '<div><strong>'+safe(row.subject)+'</strong><div>'+safe(note)+'</div>'+
      (row.item?'<div>'+safe(row.detail)+'</div>':'')+
      (same>1?'<button id="echoPath">Follow this piece · '+same+' accounts →</button>':'')+
      '</div></div></div>'+
      '<div class="echoLetter"><div><div class="echoVoice">'+safe(plates[row.scene].voice)+'</div>'+
      '<div class="echoFrom">'+safe(row.owner)+'</div>'+
      row.text.map(p=>'<p>'+safe(p)+'</p>').join('')+
      posts(row)+(e?reply(state,e,atPost):'')+'</div></div>'
  }
  function contents() {
    const items=list.slice(page*count,(page+1)*count)
    const filters:Filter[]=['all','unread','reply']
    if (piece) filters.push('this')
    const title={all:'All accounts',unread:'Unread',reply:'Awaiting reply',this:'Piece #'+piece}
    const canFile=filter!=='reply' && filter!=='this' && list.some(r=>!r.read && !awaiting(r))
    return '<div class="echoContents"><div class="echoTabs">'+filters.map(f=>'<button data-filter="'+f+
      '" aria-pressed="'+(f===filter)+'">'+safe(title[f])+'</button>').join('')+
      (canFile?'<button id="fileEchoes">Mark news as read</button>':'')+'</div>'+
      (items.length?items.map((r,i)=>'<button class="echoRow" data-row="'+i+'"><span>'+safe(r.when)+'</span><strong>'+
        safe(r.title)+'</strong><span>'+safe(r.subject)+' · '+safe(r.owner)+'</span><i>'+
        (awaiting(r)?'Reply':!r.read?'Unread':r.key===current.key?'Open':'')+'</i></button>').join(''):
        '<p>'+(filter==='reply'?'No letters await an answer.':'You have read every account.')+'</p>')+'</div>'
  }
  function change(f:Filter) {
    filter=f
    index=true
    list=book.filter(r=>f==='all' || (f==='unread'?!r.read:f==='reply'?awaiting(r):r.item?.id===piece))
    page=0
    render('[data-filter="'+f+'"]')
  }
  function render(focus='echoIndex',bottom=false) {
    if (!index && readStory(state,current)) save()
    const n=index?page:list.indexOf(current), total=index?Math.ceil(list.length/count):list.length
    const turn=(step:number)=>{
      if (n+step<0 || n+step>=total) return
      if (index) page+=step
      else current=list[n+step]
      render(step<0?'echoPrev':'echoNext')
    }
    dialog.innerHTML='<div class="echoTop"><button id="echoIndex">'+(index?'Back to letter':'Chronicle')+
      '</button><strong>Echoes of the Forge</strong><button id="echoClose" aria-label="Close Echoes">× Close</button></div>'+
      '<div class="echoScroll exchangeScroll"><div class="echoPaper">'+(index?contents():leaf(current))+'</div></div>'+
      '<div class="echoFoot"><button id="echoPrev" '+(n>0?'':'disabled')+'>← Newer</button>'+
      '<span>'+(atPost?'Trade · '+state.silver+' silver &nbsp; | &nbsp; ':'')+
      (total?(index?'Page ':'')+(n+1)+' of '+total:'—')+'</span><button id="echoNext" '+(n+1<total?'':'disabled')+'>Older →</button></div>'
    button('echoClose').onclick=close
    button('echoPrev').onclick=()=>turn(-1)
    button('echoNext').onclick=()=>turn(1)
    button('echoIndex').onclick=()=>{
      if (index) {
        if (!list.includes(current)) {filter='all';list=book}
        index=false
        render()
      } else {
        page=Math.floor(n/count)
        index=true
        render('[data-row="'+(n%count)+'"]')
      }
    }
    if (button('echoPath')) button('echoPath').onclick=()=>{
      piece=current.item!.id
      change('this')
    }
    if (button('fileEchoes')) button('fileEchoes').onclick=()=>{
      const letters=list.filter(r=>!r.read && !awaiting(r))
      const howMany=letters.length===1?'one account':letters.length+' accounts'
      confirmAction('Mark '+howMany+' as read? Letters awaiting a reply will stay open. You can read every story again.',()=>{
        if (!dialog.open) return
        for (const letter of letters) readStory(state,letter)
        save()
        change(filter)
      })
    }
    for (const b of dialog.querySelectorAll<HTMLButtonElement>('[data-filter]')) b.onclick=()=>change(b.dataset.filter as Filter)
    for (const b of dialog.querySelectorAll<HTMLButtonElement>('[data-row]')) b.onclick=()=>{
      current=list[page*count+Number(b.dataset.row)]
      index=false
      render()
    }
    for (const b of dialog.querySelectorAll<HTMLButtonElement>('[data-reply]')) b.onclick=()=>act(b.dataset.reply as Action)
    const target=focus.startsWith('[')?dialog.querySelector<HTMLButtonElement>(focus):button(focus)
    ;(target&&!target.disabled?target:button('echoIndex')).focus({preventScroll:true})
    const scroll=dialog.querySelector('.echoScroll')!
    if (bottom) scroll.scrollTop=scroll.scrollHeight
    else if (target?.matches('[data-row]')) target.scrollIntoView({block:'nearest'})
    else scroll.scrollTop=0
  }
  dialog.onclose=()=>{
    dialog.remove()
    if (!preparing) done()
  }
  document.body.append(dialog)
  dialog.showModal()
  render()
}
