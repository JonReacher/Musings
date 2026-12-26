import { supplyIcon } from './atelier'
import type { Career } from './career'
import { journeyState } from './atlas/roads'
import { emblem } from './journal'
import { canStudy, fireStudy, fitHearth, hearthQuote, learned, methods, specimens, studyQuote, trials, type StudyQuote } from './metallurgy'
import { confirmAction } from './pad-dialog'
import { benefit, treatments, workshopLots, type Technique } from './rare-stock'
import { clock, forecast } from './shift'
import { materials, tiers, types } from './smithy'
import './metallurgy.css'

type Page='trial'|'notes'|'hearth'
const escape=(s:unknown)=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const uses={Edge:'Any edged weapon',Head:'Axe, polearm or mace',Guard:'Knife, dagger or sword',Grip:'Any weapon',Pommel:'Knife, dagger or sword'}

// Selection belongs to this visit. No saved draft, timer or background roll.
export function proofHearth(state:Career,save:()=>void|boolean,image:(item:any,large?:boolean)=>string) {
  const s=state.shop!, travel=journeyState(state.travel)
  if (!canStudy(s) || s.assistant || travel.current!=='Acworth' || travel.underway) return
  const d=document.createElement('dialog')
  d.id='proofHearth'
  d.setAttribute('aria-labelledby','proofTitle')
  document.body.append(d)
  d.onclose=()=>d.remove()
  const find=(id:string)=>d.querySelector<HTMLButtonElement>('#'+id)!
  let subject:number|undefined, key:Technique|undefined, broken=false
  let page:Page=learned(s).length && !specimens(state).some(i=>trials(s,i).length)?'notes':'trial'

  function render(status='',focus='') {
    const stock=specimens(state), archive=learned(s), trial=page==='trial'
    const item=stock.find(i=>i.id===subject) ?? stock.find(i=>trials(s,i).length) ?? stock[0]
    if (item?.id!==subject) broken=false
    subject=item?.id
    const list=trial ? (item?trials(s,item):[]) : archive
    if (!key || !list.includes(key)) key=list[0]
    const current=key
    const stamp='Day '+s.day+' · '+clock(s).slice(0,5)
    const tab=(id:Page,label:string)=>'<button id="proof-'+id+'" aria-pressed="'+(page===id)+'">'+label+'</button>'
    const header='<div class="proofTop">'+emblem('refine')+'<h2 id="proofTitle">Proof hearth</h2><span>'+stamp+
      '</span><b>'+state.silver+' silver</b><button id="leaveHearth">← Refine</button></div>'+
      '<div class="proofTabs" role="group" aria-label="Proof hearth">'+tab('trial','New trial')+
      (archive.length?tab('notes','Proven methods'):'')+tab('hearth','Hearth fittings')+'</div>'+
      (status?'<div class="proofNews" role="status">'+escape(status)+'</div>':'')
    const title=(i:any)=>types[i.type]+' #'+i.id
    const drawing=(i:any)=>'<div class="proofSpecimen">'+image(i,true)+'</div>'
    const label=(id:string,caption:string,options:string)=>'<label for="'+id+'">'+caption+'</label>'+
      '<select id="'+id+'">'+options+'</select>'
    const weapon=trial && item?label('proofStock','Work by my hand',stock.map(i=>
      '<option value="'+i.id+'" '+(i===item?'selected':'')+'>'+title(i)+' · '+i.quality+' · Tier '+tiers[i.tier-1]+'</option>').join('')):''
    const select=list.length ? label('proofMethod',trial?'What shall I try?':'My notebook',list.map(k=>
      '<option value="'+k+'" '+(k===key?'selected':'')+'>'+(trial?methods[k].clue:workshopLots[k].name)+'</option>').join('')):''
    let left='',right='',foot='',commit:undefined|(()=>void)
    const install=hearthQuote(state)
    const action=(text:string,enabled:boolean)=>'<button id="fireProof" '+(enabled?'':'disabled')+'>'+text+'</button>'
    const back=(text:string,target:Page)=>'<button data-page="'+target+'">'+text+'</button>'
    function record(message:string,target:Page) {
      page=target
      broken=false
      render((save()===false?'Session only · Storage unavailable. ':'')+message,'proof-'+target)
    }
    if (page==='hearth') {
      left='<div class="proofFire" aria-hidden="true"></div>'
      right='<small>River Gate · Refinery</small><h3>Muffle hearth</h3>'+
        '<blockquote>Keep the iron clear of the coals. A clay chamber gives an even heat, all the way to the tip.</blockquote>'+
        '<p>Raise trial odds by <strong>12 percentage points</strong>. Save one charcoal and 15 minutes on every firing.</p>'+
        '<p>Ordinary refining still uses the open fire.</p>'
      if (install) {
        foot='<div><b>Fit a chamber at River Gate</b><br>'+forecast(s,install.minutes)+' · '+install.price+' silver</div>'+
          action('Install · '+install.price+' silver',install.allowed)
        commit=()=>confirmAction('Install a muffle hearth for '+install.price+' silver? '+forecast(s,install.minutes)+'.',()=>{
          if (!d.open) return
          if (!fitHearth(state,install)) return render('Check the price and time again.')
          record('The brickwork is dry. Your next firing will use the chamber.','hearth')
        })
      } else right+='<p><strong>Fitted day '+s.metallurgy!.hearth+'</strong> · In use</p>'+back('Return to trials','trial')
    } else if (!current) {
      left=item?weapon+drawing(item):'<div class="proofFire" aria-hidden="true"></div>'
      right=item?
        '<small>Workshop notes</small><h3>A familiar piece</h3><p>I’ve tried all I can with this one. A different weapon, finer work or a rare shipment at the Craft exchange could suggest a fresh trial.</p>':
        '<small>Workshop notes</small><h3>Bring your own work</h3>'+
        '<p>Forge a signed weapon for stock. Work the hammer, trough and wheel yourself. Leave it unequipped and free of sets and orders. Heirlooms stay safe.</p>'+
        '<p>A rough piece can teach you something. Keep it whole and test fresh metal, or break it to read the grain.</p>'
      right+='<p>A sound trial teaches a method for good and yields one special lot for the Forge.</p>'+
        (archive.length?back('Read proven methods','notes'):'')
    } else {
      const m=methods[current], lot=workshopLots[current], n=s.metallurgy?.notes[current]
      const q=studyQuote(state,current,trial?broken?'break':'compare':'repeat',trial?item.id:undefined)!
      const held=s.discovery!.supplies[current]??0
      const effects='<p class="proofEffect"><b>'+lot.use+' · '+uses[lot.use]+'</b><br>'+benefit(current)+'</p>'
      if (trial) {
        left=weapon+drawing(item)+'<div class="proofScores">'+['hammer','quench','grind'].map(stage=>
          '<div '+(stage===q.stage?'class="relevant"':'')+'><small>'+stage+'</small>'+item.results[stage].score+'</div>').join('')+'</div>'+
          '<p class="proofHint">'+['Base '+q.base+'%',q.stage[0].toUpperCase()+q.stage.slice(1)+' +'+Math.floor(q.score/4),
            item.quality+' +'+q.quality,
            q.skill && types[item.type]+' practice +'+2*q.skill,
            q.mentor && q.mentor+'’s advice +8',
            q.purity && 'Bar quality +'+q.purity,
            q.misses && 'Earlier trials +'+q.misses*25,broken && 'Break +20',
            q.hearth && 'Muffle hearth +12'].filter(Boolean).join(' · ')+'</p>'
        right=select+'<blockquote>'+escape(n?m.fault:m.idea)+'</blockquote>'+effects+
          '<div class="proofApproach" role="group" aria-label="Treatment of specimen">'+
          '<button id="keepProof" aria-pressed="'+!broken+'">Keep #'+item.id+'</button>'+
          '<button id="breakProof" aria-pressed="'+broken+'">Break #'+item.id+'</button></div>'+
          '<p class="proofHint">'+(broken?
            'Destroy #'+item.id+' ('+item.value+' silver) even if the trial fails. Save one bar and gain up to 20 points.':
            'Use an extra bar to keep the weapon intact. Success teaches a method and yields one lot.')+'</p>'
      } else {
        left=select+drawing({...n,treatment:current})+'<p class="proofOrigin">Study from '+title(n)+' · Day '+n!.day+
          '</p><p class="proofHint">'+(n!.broken?'Broken':'Kept whole')+' · '+m.stage+' '+n!.score+
          (n!.misses?' · Attempt '+(n!.misses+1):' · First attempt')+'</p>'
        right='<small>Maker’s notes · '+n!.made+' made</small><h3>'+lot.name+'</h3>'+
          '<blockquote>'+escape(m.result)+'</blockquote>'+effects+'<p><strong>'+held+' in stock</strong> · At the Forge choose Special materials. Each piece takes one lot, spent when you begin.</p>'+
          '<p class="proofHint">A proven method always works. You can prepare another lot without a specimen.</p>'
      }
      const inputs=(icon:string,caption:string,need:number,have:number)=>
        '<div '+(need>have?'class="short"':'')+'>'+icon+'<span><small>'+caption+'</small>'+need+' / '+have+'</span></div>'
      const parcel=q.parcel && treatments[q.parcel]
      foot='<div class="proofBill">'+inputs(supplyIcon(q.bar),materials[q.bar],q.bars,s.stock[q.bar])+
        inputs(supplyIcon(1),'Charcoal',q.charcoal,s.stock[1])+
        inputs('<span class="supplyIcon energy" aria-hidden="true"></span>','Stamina',q.energy,s.stamina)+
        inputs('<span class="supplyIcon" aria-hidden="true"></span>','Silver',q.silver,state.silver)+
        '</div><div class="proofPay">'+action(trial?'Fire trial · '+q.chance+'%':'Prepare one lot',q.allowed)+
        '<span>'+forecast(s,q.minutes)+'</span></div>'
      if (parcel) foot+='<div class="proofParcel '+(s.discovery!.supplies[q.parcel!]?'':'short')+'">'+
        parcel.name+' · 1 needed · '+s.discovery!.supplies[q.parcel!]+' held'+(trial?' · Spent only on success':'')+'</div>'
      commit=()=>confirmAction(confirmText(q),()=>{
        if (!d.open) return
        const result=fireStudy(state,q)
        if (!result) return render('The piece or supplies changed. Check the firing again.')
        const news=q.trial ? (q.choice==='break'?'Broke':'Kept')+' #'+q.id+' · ' : ''
        if (result.pass) record(news+(q.trial?'Learned '+lot.name+' · ':'')+'One lot ready at the Forge.','notes')
        else record(news+'The sample failed. I kept a note for the next attempt.','trial')
      })
    }
    d.innerHTML=header+'<div class="proofSpread"><div class="proofLeft">'+left+'</div>'+
      '<div class="proofRight">'+right+'</div></div>'+(foot?'<div class="proofFoot">'+foot+'</div>':'')
    find('leaveHearth').onclick=()=>d.close()
    function change(target:Page) {
      page=target
      broken=false
      key=undefined
      render('','proof-'+target)
    }
    for (const target of ['trial','hearth','notes'] as const) {
      const button=find('proof-'+target)
      if (button) button.onclick=()=>change(target)
    }
    for (const b of d.querySelectorAll<HTMLButtonElement>('[data-page]')) b.onclick=()=>change(b.dataset.page as Page)
    const specimen=d.querySelector<HTMLSelectElement>('#proofStock')
    if (specimen) specimen.onchange=()=>{subject=Number(specimen.value);broken=false;render('',specimen.id)}
    const method=d.querySelector<HTMLSelectElement>('#proofMethod')
    if (method) method.onchange=()=>{key=method.value as Technique;broken=false;render('',method.id)}
    if (find('keepProof')) {
      find('keepProof').onclick=()=>{broken=false;render('','keepProof')}
      find('breakProof').onclick=()=>{broken=true;render('','breakProof')}
    }
    if (commit) find('fireProof').onclick=commit
    if (focus) find(focus)?.focus()
    else find('proof-'+page).autofocus=true
  }
  render()
  d.showModal()
  return d
}

function confirmText(q:StudyQuote) {
  const lead=q.choice==='break'?'Permanently destroy #'+q.id+' to see the grain?':
    q.trial?'Keep #'+q.id+' and test a fresh sample?':'Prepare one lot of '+workshopLots[q.key].name+'?'
  const stock=q.bars+' '+materials[q.bar].toLowerCase()+', '+q.charcoal+' charcoal, '+q.energy+' stamina and '+q.silver+' silver.'
  const risk=q.trial?' '+q.chance+'% success. A failed test still spends these inputs.':''
  const parcel=q.parcel?' On success, use one '+treatments[q.parcel].name.toLowerCase()+'.':''
  return lead+' '+stock+risk+parcel+' '+q.minutes+' min.'
}
