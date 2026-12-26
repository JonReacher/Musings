import { assistants, dailyWage, employed, onNotice, teamWages, worker, type Assistant } from './assistants'
import { billet } from './billets'
import { jobById, type Career } from './career'
import { groups } from './commission-work'
import { spread } from './journal'
import { partName } from './partNames'
import { forecast, finishTime, visitors } from './shift'
import { forgeCost, materials, types, type Shop } from './smithy'
import { benchJobs, bookCopy, cancelCopy, copyQuote, designate, lessonQuote, missingSkills, personal, qualified, specialty, train } from './specialists'
import { stages } from './workpiece'

export function masterControl(s:Shop,item,action,commit) {
  if (item.masterId) return '<span>Staff copy of #'+item.masterId+'</span>'
  if (s.patterns?.some(p=>p.id===item.id)) return '<span>Master pattern · Staff</span>'
  if (stages.some(stage=>item.results?.[stage]?.assistant)) return '<span>Staff assisted</span>'
  if (!s.shift.specialties || !personal(s,item) || missingSkills(s).length) return ''
  return action('Designate as master',()=>{
    if (designate(s,item.id)) commit('Pattern #'+item.id+' saved · Staff → Specialists and patterns')
  },true,'master'+item.id,'link')
}

export function specialistBook(state:Career, person:Assistant, picker:string, back:string, action, commit, inventory) {
  const s = state.shop!
  const w = worker(s,person)
  const [active,waiting] = benchJobs(s)
  const team = employed(s)
  const missing = missingSkills(s)
  const ratings = '<table><caption>Stage XP · '+qualified+' to qualify</caption><thead><tr><th>Staff</th>'+
    stages.map(stage=>'<th>'+stage+'</th>').join('')+'</tr></thead><tbody>'+team.map(p=>
      '<tr><th>'+p.name+'</th>'+stages.map(stage=>{
        const xp = specialty(s,p,stage)
        return '<td>'+xp+(xp>=qualified?' ✓':'')+'</td>'
      }).join('')+'</tr>').join('')+'</tbody></table>'
  const lessons = groups(s).filter(g=>g.length===1).map(([piece])=>{
    const {id,stage,material,type,source} = piece
    const {allowed,minutes,wait,stamina,xp,score,fine} = lessonQuote(s,person,piece)
    const job = jobById(state,piece.commission?.orderId)
    const name = job?.client ?? visitors[job?.id]?.[0] ?? 'Stock'
    const {bars,charcoal} = forgeCost(type,material-3,!!source)
    return '<p><b>'+types[type]+' #'+id+'</b> · '+name+
      '<br>Paid · '+inputs([[material,bars],[1,charcoal]],source)+'<br>'+
      (xp ? 'Expected score '+score+' · '+(xp<fine?'Common':'Fine')+' at best' :
        'First try needs correction. Retry or take over without spending more iron.')+'</p>'+
      action('Train '+person.name+' · '+stage+' #'+id+'<div class="by">'+stamina+' stamina · '+
        (wait ? 'After '+Math.ceil(wait)+' min · ' : '')+minutes+' min → '+finishTime(s,Math.ceil(wait+minutes),true)+'</div>',()=>{
        if (train(s,person,id,stage)) commit(person.name+' assigned to '+stage+' #'+id)
      },allowed,'train'+id)
  }).join('')
  const training = back+picker+'<p><b>'+person.name+'</b> · '+w.energy+' stamina · '+dailyWage(s,person)+' silver/day'+
    (w.debt?' · Pay '+w.debt+' overdue first':'')+(onNotice(s,person)?' · Notice given. See Assistants.':'')+'</p>'+
    (s.shift.benchNote?'<p>'+s.shift.benchNote+'</p>':'')+
    (lessons || '<p>Start a blade at the Forge. Choose <b>Set aside</b> at the stage you want to teach, then return here.</p>')+
    ratings+'<p>Each attempt earns 10 stage XP. Apprentices can make Fine pieces at 40 XP. At 20 XP talk about advancement in Assistants.</p>'
  const serial = s.serial
  const patterns = (s.patterns ?? []).map(p=>{
    const {crew,inputs:bill,minutes,wait,grade,reason} = copyQuote(s,p)
    const parts = p.parts.map((v,i)=>partName(p.type,i,v)).join(' · ')
    const plan = p.plan?.values
    const dimensions = plan ? '<br>Plan · '+plan[0]+' cm · '+plan[1]+' kg · Balance '+plan[2]+' cm' : ''
    const duration = (wait?'Wait '+Math.ceil(wait)+' min + ':'')+minutes+' min → '+finishTime(s,Math.ceil(wait+minutes),true)
    return '<hr><b>#'+p.id+' · '+types[p.type]+'</b> · '+parts+dimensions+'<p>'+inputs(bill,p.source)+
      (crew ? '<br>'+crew.map(a=>a.stage+' · '+a.person.name+' · '+a.energy+' stamina').join('<br>') : '')+
      '</p>'+action((wait?'Queue next copy':'Make one copy')+' · #'+p.id+'<div class="by">'+(reason || grade+' · '+duration)+'</div>',()=>{
        if (serial===s.serial && bookCopy(s,p.id)) commit('Reserved materials for #'+s.serial+' · Copy of #'+p.id)
      },!reason,'copy'+p.id)
  }).join('')
  let status = '<b>Staff bench free</b> · One blade at a time'
  if (active) {
    const {person,q,minutes} = active
    status = '<b>'+person.name+' · '+q.name+'</b> · '+forecast(s,Math.ceil(minutes),true)
    if (q.pattern) {
      const {masterId,results,source,ends} = q.pattern
      const stage = stages[ends.findIndex(end=>end>ends[2]-q.left)]
      const smith = assistants.find(a=>a.id===results[stage].assistant)!
      status = '<b>Copy #'+q.copyId+' from #'+masterId+'</b> · '+forecast(s,Math.ceil(minutes),true)+
        '<br>'+smith.name+' · '+stage+' · Reserved · '+inputs(q.inputs,source)
    }
  }
  if (waiting) {
    const {q,minutes} = waiting
    status += '<br><b>Waiting · #'+q.copyId+' from #'+q.pattern.masterId+'</b> · '+finishTime(s,Math.ceil(minutes),true)+
      '<br>Reserved · '+inputs(q.inputs,q.pattern.source)+action('Cancel waiting copy #'+q.copyId+' · Return supplies',()=>{
        if (cancelCopy(s,q.copyId)) commit('Waiting copy cancelled · Supplies returned')
      },true,'cancelCopy')
  }
  return spread(['Training',training],['Master patterns','<p>'+status+'<br>Team wages · '+teamWages(s)+' silver at midnight</p>'+
    (missing.length ? '<p>Still needed · '+missing.join(', ')+'</p>' :
      action('Inventory → Designate as master',inventory,true,'chooseMaster'))+
    '<p>Save a blade you forged entirely by hand. Keep the original or sell it. Only hand work can earn Masterwork. One copy can wait behind another.</p>'+patterns])
}

function inputs(bill:number[][],source?:string) {
  const parts = bill.filter(([,n])=>n).map(([i,n])=>n+' '+materials[i])
  if (source) parts.push('1 '+billet(source)?.name+' billet')
  return parts.join(' + ')
}
