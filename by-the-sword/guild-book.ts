import { supportingPortrait } from './buyer-portraits'
import type { Kingdom } from './atlas/roads'
import type { Career } from './career'
import { atHome, visiting, type Lot } from './estates'
import { atSchool, disciplines, endowment, entryFee, galleryFee, panel, privilege, pupils, taughtBonus, verdict,
  type Call, type Proof } from './guild-record'
import { esc, head, intro, line, row, silver, delta } from './house-lines'
import { emblems, names } from './marks'
import { partName } from './partNames'
import { entry, examples, graduate, grant, inspectPanel, parcel, present, schoolKit, shareParcel, teach } from './proving'
import { treatment } from './rare-stock'
import { finishTime, forecast } from './shift'
import { sketch } from './sketchwork'
import { types } from './smithy'
import './guild-book.css'

type Tools={
  button:(id:string,text:string,run:()=>void,enabled?:boolean,pressed?:boolean)=>string
  sign:(id:string,text:string,question:string,action:()=>boolean,can?:boolean|number)=>string
  select:<T extends number>(id:string,name:string,items:T[],current:T,label:(n:T)=>string,change:(n:T)=>void)=>string
  item:(p:Lot,detail:string)=>string
  refresh:(id:string)=>void
}
const quote=(text:string,by:string)=>'<blockquote>“'+esc(text)+'”<cite>'+esc(by)+'</cite></blockquote>'
const destination=(town:Kingdom)=>'Travel to '+town+' and visit the local forge through Craft exchange.'
const points=(n:number)=>n<0?'−'+Math.abs(n):delta(n)
function invited(c:Career,a:Call) {
  return 'Bring a loose Fine or Masterwork '+types[sketch(c.shop!,a.no)!.type].toLowerCase()+
    ' from this pattern. Keep it out of pairs, the hall and the equipped slot. You keep the piece.'
}

export function guildBook(c:Career,local:Kingdom|undefined,{button,sign,select,item,refresh}:Tools) {
  const s=c.shop!, guild=()=>c.house?.guild
  const pages=()=>{
    const g=guild()
    if (!g) return []
    return [...(g.call?[g.call]:[]),...g.proofs.map(p=>p.call).reverse()].filter(p=>!local || p.town===local)
  }
  const sheet=(a:Call)=>sketch(s,a.no)!
  let reading=0, focus=-1, chosen=0
  const openTo=(day:number)=>{reading=day;focus=-1;chosen=0}
  const selectExample=(list:Lot[],id:string,label:string)=>{
    const p=list.find(i=>i.id===chosen) ?? list[0]
    chosen=p.id
    return {p,html:list.length<2?'':select(id,label,list.map(v=>v.id),chosen,n=>{
      const i=list.find(v=>v.id===n)!
      return '#'+n+' · '+i.quality+' · Day '+i.origin!.day
    },n=>{chosen=n})}
  }

  function marks(p:Proof,final:boolean) {
    const {lead,marks}=panel(c,p.call)
    return '<div class="provingScores">'+disciplines.map((name,i)=>{
      const open=final || !!p.call.studied || i===lead
      const merit=p.marks[i]
      return '<div class="'+(p.focus===i?'defence':'')+'">'+
        (final?'<strong>'+name+(p.focus===i?' ×2':'')+'</strong>':
          button('defend'+i,name+(p.focus===i?' ×2':''),()=>{focus=i;refresh('defend'+i)},true,p.focus===i))+
        '<span><b>'+merit+'</b> / '+(open?marks[i]:'85–94')+'</span>'+
        '<small>'+(open?points((merit-marks[i])*(p.focus===i?2:1))+' points':'Closed book')+'</small></div>'
    }).join('')+'</div>'
  }
  function fair(a:Call) {
    const d=sheet(a), {lead,marks:bars}=panel(c,a)
    let html=head('The proving · '+a.town)+line('Day '+a.day+' to '+a.through+' · Invitation for '+d.name)+
      quote('We saw your mark on #'+a.witness+'. Can you make its equal?', 'The wardens of '+a.town)
    if (!visiting(c,a.town)) return html+intro(invited(c,a))+
      row(disciplines[lead]+' · '+bars[lead]+' to match','The other two marks fall between 85 and 94. Three contacts at the straw knight earn 3 points.')+
      row('Entry · '+silver(entryFee),destination(a.town)+' Allow two hours. Declining carries no penalty.')
    const list=examples(c,a.no)
    if (!list.length) return html+row('No eligible piece in stock',invited(c,a))+
      line('Enter by day '+a.through+' for '+silver(entryFee)+'. There is no cost to pass.')
    if (focus===-1) focus=lead
    const {p,html:picker}=selectExample(list,'provingEntry','Bring forward')
    const q=entry(c,p.id,focus)!
    html+=picker+item(p,q.tested?'Three contacts at the straw knight · +3 points':'Optional · Test at the straw knight for 3 points.')+
      line('Defend one mark for double weight · Yours / standard')+marks(q,false)+
      intro('Match the judges’ total. Falling more than 12 short on any single mark loses the proving.')
    if (a.studied) {
      const result=verdict(c,q)
      html+=line('Gallery notes · '+points(result.margin)+' overall · '+(result.win?'Seal within reach':'Below standard'))
    } else if (s.day===a.through && finishTime(s,45).startsWith('D')) {
      html+=line('The gallery will close before you finish. You can still enter now.')
    } else html+=row('Watch the judges',forecast(s,45)+' · See all three marks.',
      sign('payGallery','Gallery · '+silver(galleryFee),'Spend '+silver(galleryFee)+' to watch the open session? '+forecast(s,45),()=>inspectPanel(c,a),galleryFee))
    return html+row('Enter #'+p.id,forecast(s,120)+' · One attempt. You keep your work.',
      sign('enterFair','Enter · '+silver(entryFee),'Pay '+silver(entryFee)+' and defend '+disciplines[focus].toLowerCase()+
        ' on #'+p.id+'? You keep the piece, whatever the verdict. '+forecast(s,120),()=>present(c,q),entryFee))
  }

  function result(p:Proof) {
    const a=p.call, d=sheet(a), v=verdict(c,p)
    let html=head(v.win?'The guild seal':'A close examination')+line(d.name+' · #'+p.id+' · '+a.town+' · Day '+p.day)+marks(p,true)+
      line('Defended '+disciplines[p.focus].toLowerCase()+(p.tested?' · Straw knight +3':'')+' · '+points(v.margin)+' overall')
    if (!v.win) {
      const hint=['Finish the draw to length and keep an even section.','Keep the hardening heat even. A steel facing can help the temper.','Work the wheel a little at a time. Watch how much you leave at each end.'][v.weakest]
      return html+row('The seal withheld',disciplines[v.weakest]+' fell shortest. '+hint)+
        line('Your pattern is still eligible at a later fair. There is no standing loss.')
    }
    if (p.exclusive) return html+quote('By leave of the wardens, this pattern is reserved to your bench.','Sole privilege · Day '+p.exclusive)+
      intro('Fine and Masterwork examples made by your hand add 16% of appraisal to a cash bid, at least 12 silver. The usual limits on demand still apply.')
    html+=intro('Fine and Masterwork examples made by your hand add 4% of appraisal to a cash bid, at least 3 silver. You can keep this seal as it stands.')
    if (!visiting(c,a.town)) return html+row('An open decision',destination(a.town)+' You can seek sole privilege or endow a school here.')
    const another=atSchool(c,a.town)
    html+=line('Choose once for this pattern · Allow three hours')+
      row('Sole privilege','Raise the extra bid to 16% of appraisal, at least 12 silver. Close this design to pupils.',
        sign('takePrivilege','Reserve · '+silver(privilege),'Spend '+silver(privilege)+' for sole privilege? No school can teach '+d.name+' afterwards.',
          ()=>grant(c,a.no,'privilege'),privilege))
    return html+(another?line('This town already has a school for '+sheet(another.call).name+'.'):
      row('A free school','Keep the seal at 4%. Give a pupil your drawing and a bench of their own. One school per town.',
        sign('endowSchool','Endow · '+silver(endowment),'Endow a school in '+a.town+' for '+silver(endowment)+'? Give up sole privilege for '+d.name+' and teach the pattern to another hand.',
          ()=>grant(c,a.no,'school'),endowment)))
  }

  function school(p:Proof) {
    const a=p.call, d=sheet(a), {no,town}=a, h=p.school!, f=h.graduate
    const who=pupils[town], name=who.name, family=types[d.type].toLowerCase()
    const at=visiting(c,town)
    let html=head(town+' · '+d.name)+line('A free school since day '+h.began+' · Guild seal won with #'+p.id)
    if (s.day<h.letter) return html+intro('Smoke is rising above the new roof. The first class has taken your drawing to the bench. A pupil will write to you in a few weeks.')
    const student=supportingPortrait(`pupil-${name.toLowerCase()}`)
    const message=(text:string,by:string)=>'<div class="houseSpeaker">'+student+quote(text,by)+'</div>'
    if (f) {
      const effect=f.path==='teacher'?'Teaches '+family+' work. Your local crew gains '+taughtBonus+' training on that family.':
        'Keeps a competing bench. Local '+family+' bids fall four points. Visit to ask about occasional parcels.'
      html+='<div class="pupilMark"><svg viewBox="0 0 100 100" aria-hidden="true"><polyline points="'+emblems[h.stamp].join(' ')+'"/></svg></div>'+
        message(who.answer,name+' · The '+names[h.stamp]+' mark · Day '+f.day)+row(name+' of '+town,effect)
      if (f.drawing) html+=line('New drawing · '+partName(d.type,f.drawing.slot,f.drawing.part)+' · See your archive.')
      if (f.path==='trader' && at) {
        const r=parcel(c,no)
        html+=r?row(treatment(r.id)!.name,'One parcel available through day '+r.through+' · '+forecast(s,45),
          sign('pupilParcel','Buy · '+silver(r.fee),'Buy '+treatment(r.id)!.name+' for '+silver(r.fee)+'?',()=>shareParcel(c,r),r.fee)):
          line('No parcel at the bench just now.')
      }
      return html
    }
    if (h.study) {
      html+=row('Day '+h.study.day+' · '+(h.study.model?'A lesson with #'+h.study.model:'A chest of supplies'),
        'The class will be ready from day '+h.study.ready+'.')
      if (s.day<h.study.ready || !at) return html+intro(destination(town)+' The school will wait until you can come.')
      return html+message('I saved you a place at the anvil. Will you stand with me when I strike my own mark?',name)+
        line('One permanent appointment · Two hours')+
        row('Offer the teaching bench','Your local crew gains '+taughtBonus+' training in '+family+' work. Your pupil may bring back a new fitting.',
          sign('appointTeacher','Teach here','Invite '+name+' to teach at the school and forgo a separate counter?',()=>graduate(c,no,'teacher')))+
        row('Give your blessing','A new competitor. Local '+family+' bids fall four points. Your pupil can put aside rare local stock for you.',
          sign('appointTrader','Open a shop','Support '+name+' in opening a competing bench instead of taking up teaching?',()=>graduate(c,no,'trader')))
    }
    html+=message(who.letter,name+' · Day '+h.letter)+intro('Two ways to help. The letter stays open until you answer.')
    const fresh=examples(c,no,h.letter)
    if (at && fresh.length) {
      const {p,html:picker}=selectExample(fresh,'lessonModel','Bring for the lesson')
      html+=picker+row('Teach with #'+p.id,'Keep this piece. The pupil will be ready in 21 days. '+forecast(s,180),
        sign('pupilLesson','Teach in person','Spend three hours teaching '+name+' with #'+p.id+'? You keep it.',()=>teach(c,no,p.id)))
    } else html+=row('Teach in person','Make “'+d.name+'” again on or after day '+h.letter+'. Bring it loose to '+town+
      ' at Fine or better. One season of study.')
    const {iron,coal,fee}=schoolKit
    return html+row('Send a chest from River Gate',iron+' wrought iron, '+coal+' charcoal and '+silver(fee)+'. Two seasons of study.',
      atHome(c)?sign('pupilSupplies','Send supplies','Send the chest for '+silver(fee)+' plus '+iron+' wrought iron and '+coal+' charcoal?',
        ()=>teach(c,no),s.stock[4]>=iron && s.stock[1]>=coal && fee):'')
  }

  function read() {
    const list=pages()
    const first=list.find(v=>v.day===reading) ?? list[0]
    if (reading!==first.day) openTo(first.day)
    const proof=guild()!.proofs.find(p=>p.call.day===reading)
    const picker=list.length>1?select('guildLeaf','Guild records',list.map(a=>a.day),reading,day=>{
      const a=list.find(v=>v.day===day)!
      const p=guild()!.proofs.find(f=>f.call.day===day)
      return (p?p.school?'School':verdict(c,p).win?'Seal':'Trial':'Invitation')+' · '+sheet(a).name+' · '+a.town+' · Day '+day
    },openTo):''
    const h=proof?.school
    const art=!proof?'proving':h?h.graduate?'pupil':'school':verdict(c,proof).win?'charter':'proving'
    const title=!proof?'The proving':h?h.graduate?'A new mark':'The free school':proof.exclusive?'Sole privilege':verdict(c,proof).win?'The guild seal':'The verdict'
    const html=picker+(!proof?fair(first):h?school(proof):result(proof))
    return {art,title,subtitle:sheet(first).name,html}
  }
  return {read,pages,openTo}
}
