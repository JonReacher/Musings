import { dailyWage, employed, hireCost, stageTerms, worker, type Assistant } from './assistants'
import type { Career } from './career'
import { hasTrade } from './discovery'
import { answerBid, callings, experience, instruct, laceSpare, lesson, promote, promotion, proposal, spareQuote, staffAtHome } from './guild-staff'
import { houses, rival } from './houses'
import { beltLife, staffSpare } from './mill-belt'
import { confirmAction } from './pad-dialog'
import { forecast } from './shift'
import { stages } from './workpiece'
import './guild-staff.css'

type Page='career'|'lesson'|'mill'|'offer'
const results={
  bonus:'Accepted a bonus.', raise:'Accepted a raise.', stay:'Stayed for the work.', release:'Left with your blessing.',
  depart:'Left after a broken promise.', return:'Came home with 10 more stage XP.',withdraw:'The offer was withdrawn.',
}
export function staffCareer(state:Career,person:Assistant,changed:(message:string)=>boolean) {
  const s=state.shop!, {id,name}=person, role=callings[id]
  if (!staffAtHome(state) || !worker(s,person).hired) return
  const d=document.createElement('dialog')
  d.id='staffCareer'
  d.setAttribute('aria-labelledby','staffName')
  document.body.append(d)
  d.onclose=()=>d.remove()
  let page:Page=s.guildStaff?.[id]?.bid?'offer':'career', pupil=''
  const find=(id:string)=>d.querySelector<HTMLButtonElement>('#'+id)!
  function render(message='',focus='') {
    const a=s.guildStaff?.[id], w=worker(s,person), experienceNow=experience(s,person)
    const {xp,standing,taught}=experienceNow
    const rate=dailyWage(s,person)
    const rank=!a?'Apprentice':a.rank===1?'Journeyman':'Master'
    const offer=proposal(state,person)
    if ((page==='offer' && !offer) || !w.hired) page='career'
    const tabs=(key:Page,label:string)=>'<button id="staff-'+key+'" aria-pressed="'+(page===key)+'">'+label+'</button>'
    const lead='<div class="staffHead"><h2 id="staffName">'+name+'</h2><span>'+rank+' · '+person.role+'</span>'+
      '<strong>Day '+s.day+' · '+state.silver+' silver</strong><button id="leaveCareer">← Assistants</button></div>'+
      '<div class="staffTabs" role="group" aria-label="'+name+'’s work">'+tabs('career','Career')+(a&&w.hired&&!offer?.late?tabs('lesson','Teach a colleague'):'')+
      (a&&w.hired&&!offer?.late&&s.grounds?.mill?tabs('mill','Mill'):'')+
      (offer?tabs('offer','Another offer'):'')+'</div>'+
      (message?'<div role="status"></div>':'')
    const ratings=stages.map((stage,i)=>'<div '+(role.stage===stage?'class="preferred"':'')+
      '><small>'+stage+'</small>'+xp[i]+' XP</div>').join('')
    const left='<div class="staffLeft"><div class="staffHero"><div class="staffPhoto"><span>'+name[0]+
      '</span><img alt="" src="textures/portraits/'+id+'.webp"></div><div><small>Standing</small><strong>'+standing+
      '</strong><p>'+w.energy+' stamina<br>'+rate+' silver/day</p></div></div><div class="staffRatings">'+ratings+
      '</div><p>Favours '+role.stage+' · '+taught+(taught===1?' lesson':' lessons')+' taught</p>'+
      (a?.last?'<p class="staffRecord">Day '+a.last.day+' · '+houses[a.last.town].name+'<br>'+results[a.last.result]+'</p>':'')+
      '</div>'
    const actions=new Map<string,()=>void>()
    function action(id:string,label:string,enabled:boolean,run:()=>void) {
      actions.set(id,run)
      return '<button id="'+id+'" '+(enabled?'':'disabled')+'>'+label+'</button>'
    }
    function commit(question:string,act:()=>boolean,success:string,target:Page=page) {
      confirmAction(question,()=>{
        if (!d.open) return
        if (!act()) return render('The situation has changed. Review the terms again.')
        const saved=changed(success)
        page=target
        render(saved?success:success+' · Session only. Storage unavailable.','staff-'+target)
      })
    }
    let right=''
    if (page==='career') {
      const q=promotion(state,person)
      right='<small>'+role.town+' · Home town</small><blockquote>“'+(a?.rank===2?role.master:role.voice)+'”</blockquote>'
      if (a?.away) right+='<p>Working at '+houses[a.away.town].name+' until day '+a.away.until+
        '. Hire again for '+hireCost+' silver at the same daily rate.</p>'
      else if (q) {
        const position=q.master?'Master':'Journeyman'
        right+='<h3>'+position+'’s terms</h3>'+
          (q.master?
            '<p>Reach 40 XP in '+role.stage+' or 60 in any stage, with '+q.need+' standing. Give double lessons in '+role.stage+
            ' and improve scores across the bench.</p><p>'+ (hasTrade(state,role.town)?
              'You already trade in '+role.town+'.':name+' will vouch for your trading rights in '+role.town+'.')+'</p>':
            '<p>Reach 20 XP in one stage. Set a blade aside at the Forge, then use Assign work → Specialists and patterns.</p>'+
            '<p>Journeymen teach others and score better on the bench. In '+role.stage+' they can make Fine work at 30 XP. A rival may offer them work.</p>')+
          '<p><b>'+q.fee+' silver now · '+q.rate+' at each midnight</b></p>'+
          action('advanceStaff','Promote to '+position,!q.reason,()=>commit(
            'Pay '+q.fee+' silver to promote '+name+'? The new wage is '+q.rate+' silver at each midnight. Other houses may offer work.',
            ()=>promote(state,person,q),name+' became a '+position.toLowerCase()+'.'))+
          (q.reason?'<p class="staffReason">'+q.reason+'</p>':'')
      } else {
        const terms=stageTerms(s,person,role.stage)
        right+='<h3>Master of the trade</h3><p>Can teach up to 20 XP at a time in '+role.stage+
          '. Can make Fine work there from '+terms.fine+' XP. A blade made entirely by hand is still the only route to Masterwork.</p>'+
          '<p>'+name+' can vouch for your work in '+role.town+'. Travel there to trade.</p>'
      }
      if (w.hired) right+='<p class="staffNote">Standing grows by one per 10 stage XP or 30 job XP, and two per lesson taught.</p>'
    } else if (page==='lesson') {
      const pairs=employed(s).flatMap(p=>stages.flatMap(stage=>{
        const q=lesson(state,person,p,stage)
        return q?[{p,q,key:p.id+'-'+stage}]:[]
      }))
      const current=pairs.find(pair=>pair.key===pupil)??pairs[0]
      right='<h3>At the practice bench</h3>'
      if (current) {
        const {p,q}=current
        pupil=current.key
        const words=name+' teaches '+p.name+' · '+q.stage
        const cost=q.fee+' silver · 1 wrought iron · 1 charcoal'
        right+='<label for="staffPupil">Pupil and stage</label><select id="staffPupil">'+pairs.map(({p,q,key})=>
          '<option value="'+key+'" '+(key===pupil?'selected':'')+'>'+p.name+' · '+q.stage+'</option>').join('')+
          '</select><p class="staffGain">'+p.name+' · '+q.stage+' '+q.xp+' → '+(q.xp+q.gain)+' XP</p>'+
          '<p>'+cost+'<br>'+q.energy+' stamina each · '+forecast(s,q.minutes)+'</p>'+
          action('teachStaff','Begin lesson · +'+q.gain+' XP',!q.reason,()=>commit(
            words+'. '+cost+'. '+q.energy+' stamina each. '+forecast(s,q.minutes)+'.',
            ()=>instruct(state,person,p,q),p.name+' gained '+q.gain+' '+q.stage+' XP from '+name+'.'))+
          (q.reason?'<p class="staffReason">'+q.reason+'</p>':'')
      } else right+='<p>Hire another assistant, or advance '+name+' in a stage where a colleague needs help.</p>'
      right+='<p class="staffNote">A teacher needs 20 XP in the chosen stage. Pupils can learn up to the teacher’s skill or 40 XP, whichever comes first. The lesson uses spare metal.</p>'
    } else if (page==='mill') {
      const left=s.grounds!.belt!, spare=staffSpare(s), q=spareQuote(state,person)
      right='<h3>Water hammer</h3><p>'+(left?left+' of '+beltLife+' blanks left on the belt.':
        'The leather has split. You can still forge by hand.')+'</p>'+
        (spare?'<p><b>The miller has '+spare.name+'’s spare belt.</b></p>':
          '<p>Ask '+name+' to cut and lace a spare belt for the miller while you work.</p>')+
        '<p>When the drive stops, the miller fits the spare at midnight. Fit it sooner yourself at Workshop. Either way, you pay only once.</p>'
      if (q) right+='<p><b>'+q.fee+' silver · '+q.energy+' of '+name+'’s stamina</b></p>'+
        action('laceSpare','Prepare a spare belt',!q.reason,()=>commit(
          'Have '+name+' prepare one belt for '+q.fee+' silver and '+q.energy+' stamina? No automatic purchases.',
          ()=>laceSpare(state,person,q),name+' left a spare with the miller.'))+
        (q.reason?'<p class="staffReason">'+q.reason+'</p>':'')
    } else if (offer) {
      const q=offer, r=rival(state,q.town), kept=q.started && !q.late && q.credit>=q.goal
      right='<small>Day '+q.day+' · '+r.town+'</small><h3>'+r.name+'</h3>'+
        '<blockquote>“'+r.smith+' offered me '+q.rate+' silver a day. '+role.offer+'”</blockquote>'
      if (kept) right+='<p><b>Promise kept.</b> '+name+' will stay at the same wage. Your agreement settles tonight.</p>'
      else {
        const ready=!w.debt
        const promise='Have '+name+' earn 20 stage XP or teach a lesson before day '+q.until+'.'
        const risk='Otherwise '+name+' leaves for 14 days at midnight once paid and free.'
        right+=(q.late?'<p><b>The promised week is over.</b> '+name+' will finish existing jobs but take no new work. Settle the offer now or lose '+name+' for 14 days at midnight once paid and free.</p>':
          q.started?'<p><b>'+10*(q.goal-q.credit)+' more stage XP or one lesson to teach before day '+q.until+'.</b> '+risk+'</p>':
          '<p>'+promise+' '+risk+' Only a promise starts the clock.</p>')+
          '<div class="staffAnswers">'+(!q.started?action('promiseStaff','Promise a week',ready,()=>commit(
            promise+' '+risk+' Start the week?',()=>answerBid(state,person,q,'week'),
            'Work promised before day '+q.until+'.')):'')+
          action('raiseStaff','Match · '+q.rate+' silver/day',ready,()=>commit(
            'Pay '+name+' '+q.rate+' silver at each midnight?',()=>answerBid(state,person,q,'raise'),
            name+' accepted your raise.','career'))+
          action('bonusStaff','Bonus · '+q.bonus+' silver',ready && state.silver>=q.bonus,()=>commit(
            'Pay '+q.bonus+' silver now to keep '+name+' at the current wage?',()=>answerBid(state,person,q,'bonus'),
            name+' stayed for a bonus.','career'))+
          action('releaseStaff','Let '+name+' go',ready && !w.queue.length,()=>commit(
            'Release '+name+' to '+r.name+'? No wages until rehired. Available day '+q.back+' for '+hireCost+' silver.',
            ()=>answerBid(state,person,q,'release'),name+' left for '+r.name+'.','career'))+'</div>'+
          '<p class="staffNote">'+(!ready?'Pay overdue wages first. ':w.queue.length?'Finish current work before leaving. ':'')+
          'A stint away stops wages. Rehire for '+hireCost+' silver with the same skills and 10 extra '+role.stage+' XP.</p>'
      }
    }
    d.innerHTML=lead+'<div class="staffBody">'+left+'<div class="staffTerms">'+right+'</div></div>'
    if (message) d.querySelector('[role=status]')!.textContent=message
    const img=d.querySelector('img')!
    img.onerror=()=>img.remove()
    find('leaveCareer').onclick=()=>d.close()
    for (const key of ['career','lesson','mill','offer'] as const) {
      const b=find('staff-'+key)
      if (b) b.onclick=()=>{page=key;render('',b.id)}
    }
    for (const [id,run] of actions) find(id).onclick=run
    const select=d.querySelector('select')
    if (select) select.onchange=()=>{pupil=select.value;render('',select.id)}
    if (focus) find(focus)?.focus()
    else find('staff-'+page).autofocus=true
  }
  render()
  d.showModal()
  return d
}
