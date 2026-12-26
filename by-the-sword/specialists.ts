import { learning } from './apprenticeship'
import { assistants, employed, onNotice, stageTerms, worker, type Assistant } from './assistants'
import { groups } from './commission-work'
import { appraise, finish, stages, stageMinutes, type Stage, type StageResult, type Workpiece } from './workpiece'
import { design, slots, type Shop } from './smithy'
import { billet, bundles } from './billets'
import { lots } from './craft'
import { reserved } from './sets'
import { origin } from './provenance'
import { measuredFamily, type Plan } from './forge-specs'
import { names } from './marks'
import { partName } from './partNames'

export const qualified = 20
export function specialty(s:Shop, person:Assistant, stage:Stage):number {
  return s.shift.specialties?.[person.id]?.[stage] ?? 0
}

function learn(s:Shop, person:Assistant, stage:Stage) {
  const ratings = s.shift.specialties ??= {}
  const skills = ratings[person.id] ??= {}
  skills[stage] = specialty(s,person,stage) + 10
}

// First pass needs correction. A successful stage always carries its maker
// and its own cap, even after a personal grind or an improved stock edge.
function result(s:Shop, person:Assistant, stage:Stage):StageResult {
  const xp = specialty(s,person,stage)
  const {bonus,fine}=stageTerms(s,person,stage)
  return {assistant:person.id, score:Math.min(85,65+xp/2+bonus), reasons:['automatic'],
    gradeCap:xp >= fine ? 2 : 1, disposition:'continue'}
}

// The grinder holds the order through the final pass. Other workers may
// already be free, or waiting at the head of their queue for the next copy.
export function benchJobs(s:Shop) {
  const jobs:{person:Assistant; q:any; minutes:number}[] = []
  for (const person of employed(s)) {
    let minutes = 0
    for (const q of worker(s,person).queue) {
      minutes += q.left
      if (q.lesson || q.pattern) jobs.push({person,q,minutes})
    }
  }
  return jobs.sort((a,b)=>a.minutes-b.minutes)
}

export function lessonQuote(s:Shop, person:Assistant, p:Workpiece) {
  const w = worker(s,person)
  const {minutes,stamina} = p.challenges[p.stage]
  const xp = specialty(s,person,p.stage)
  const wait = w.queue.reduce((n,q)=>n+q.left,0)
  const allowed = w.hired && !w.debt && !onNotice(s,person) && w.energy >= stamina && !learning(s) && !benchJobs(s).length &&
    groups(s).some(g=>g.length===1 && g[0]===p)
  return {allowed,minutes,stamina,wait,xp,score:xp ? result(s,person,p.stage).score : 0,
    fine:stageTerms(s,person,p.stage).fine}
}

export function train(s:Shop, person:Assistant, id:number, stage:Stage) {
  const p = groups(s).flat().find(piece=>piece.id===id)
  if (!p || p.stage!==stage) return false
  const {allowed,minutes,stamina} = lessonQuote(s,person,p)
  if (!allowed) return false
  const w = worker(s,person)
  w.energy -= stamina
  // The blank already owns the inputs. Cancelling returns only reserved energy.
  w.queue.push({name:'Train · '+stage+' #'+id,lesson:{id,stage},day:s.day,
    energy:stamina,inputs:[],left:minutes})
  return true
}

const faults = {hammer:'Uneven draw',quench:'Heat too low',grind:'Edge still thick'}
function finishLesson(s:Shop, person:Assistant, {id,stage}:{id:number;stage:Stage}) {
  const group = groups(s).find(g=>g.length===1 && g[0].id===id)
  const p = group?.[0]
  if (!p || p.stage!==stage) return
  const first = !specialty(s,person,stage)
  const mark = result(s,person,stage)
  learn(s,person,stage)
  const note = person.name+' · '+stage+' #'+id+' · +10 XP · '
  if (first) return note+faults[stage]+'. Retry here or finish by hand. Materials paid.'
  p.results[stage] = mark
  const next = stages[stages.indexOf(stage)+1]
  if (next) p.stage = next
  else {
    s.items.unshift(finish(p,s.day))
    if (group === s.pending) s.pending = []
    else s.held = s.held!.filter(g=>g!==group)
  }
  return note+mark.score+' points · '+(next ? 'Ready for '+next : 'In Inventory')
}

export function finishSpecialist(s:Shop, person:Assistant, q) {
  if (q.lesson) {
    const note = finishLesson(s,person,q.lesson)
    if (note) s.shift.message = s.shift.benchNote = note
    return
  }
  for (const stage of q.skills) learn(s,person,stage)
  if (q.pattern) s.shift.message = s.shift.benchNote = finishCopy(s,q)
}

// A pattern is a drawing. Only the original item owns its history, price,
// measurements, honors and any trial or commission records.
export type Pattern = {
  id:number; type:number; parts:number[]; material:number; source?:string
  m:number; initials:string; plan?:Plan
}
export function validPattern(p:Pattern) {
  if (!Number.isSafeInteger(p?.id) || p.id<1 || !Number.isInteger(p.type) || !slots[p.type] ||
      !Number.isInteger(p.m) || !names[p.m] || typeof p.initials!=='string' ||
      !Array.isArray(p.parts) || p.parts.length!==slots[p.type].length ||
      !p.parts.every((v,i)=>Number.isInteger(v) && partName(p.type,i,v))) return false
  if (p.material!==design(p.type,p.parts).mat ||
      (p.source!==undefined && billet(p.source)?.material!==p.material)) return false
  if (!measuredFamily(p.type)) return p.plan===undefined
  const plan = p.plan
  return !!plan && Number.isInteger(plan.intent) && plan.intent>=0 && plan.intent<4 &&
    Array.isArray(plan.values) && plan.values.length===4 &&
    plan.values.every((v,i)=>Number.isFinite(v) && v>0 && v<=[94,1.6,38,1][i])
}

export function missingSkills(s:Shop) {
  const team = employed(s)
  return stages.filter(stage=>!team.some(person=>specialty(s,person,stage)>=qualified))
}

export function personal(s:Shop, item) {
  return validPattern(item) && !item.masterId && !item.commission && !reserved(s,item.id) &&
    item.appearanceVersion===1 && item.origin?.forge==='River Gate' &&
    stages.every(stage=>item.results?.[stage]?.disposition==='continue' && !item.results[stage].assistant)
}

export function designate(s:Shop, id:number) {
  const originals = s.items.filter(item=>item.id===id)
  if (originals.length!==1 || !personal(s,originals[0]) || learning(s) || missingSkills(s).length ||
      s.patterns?.some(p=>p.id===id)) return false
  const {type,parts,material,source,m,initials,plan} = originals[0]
  ;(s.patterns ??= []).push(structuredClone({id,type,parts,material,source,m,initials,plan}))
  return true
}

type Assignment = {person:Assistant; stage:Stage; energy:number; end:number; mark:StageResult}
// Try all three stations together. A worker may cover several, but never
// promise their last stamina to the hammer if only they can grind.
function planCrew(s:Shop, tier:number, energy:number, current?:number) {
  const team = employed(s).filter(person=>{
    const w = worker(s,person)
    return !w.debt && !onNotice(s,person) && (!w.queue.length || (current && w.queue.length===1 && w.queue[0].copyId===current))
  })
  const times = stageMinutes(tier)
  let best:Assignment[]|undefined, high=-1, quality=-1
  function place(crew:Assignment[], elapsed:number, score:number, cap:number) {
    if (crew.length===stages.length) {
      // One Common pass caps the whole copy. First aim for the best
      // sale grade, then maximise the three stage scores within it.
      if (cap>quality || (cap===quality && score>high)) {
        quality=cap; high=score; best=crew
      }
      return
    }
    const stage = stages[crew.length]
    const cost = energy/10*(stage==='hammer' ? 4 : 3)
    const end = elapsed+times[stage]
    for (const person of team) {
      if (specialty(s,person,stage)<qualified) continue
      const used = crew.reduce((n,a)=>n+(a.person===person ? a.energy : 0),0)
      if (worker(s,person).energy<used+cost) continue
      const mark = result(s,person,stage)
      place([...crew,{person,stage,energy:cost,end,mark}],end,score+mark.score,Math.min(cap,mark.gradeCap??2))
    }
  }
  place([],0,0,2)
  return best
}

export function copyQuote(s:Shop, pattern:Pattern) {
  const {type,parts,source} = pattern
  const {tier,energy,mat,bars,charcoal} = design(type,parts,source)
  const inputs = [[1,charcoal],[mat,bars]].filter(([,n])=>n)
  const [active,waiting] = benchJobs(s)
  const wait = active?.minutes ?? 0
  const crew = planCrew(s,tier,energy,active?.q.copyId)
  const results = Object.fromEntries((crew ?? []).map(a=>[a.stage,a.mark]))
  const minutes = Object.values(stageMinutes(tier)).reduce((n,t)=>n+t,0)
  const reason = waiting ? 'One copy is already waiting' :
    active?.q.lesson ? 'Training in progress' :
    learning(s) || missingSkills(s).length ? 'Train or rehire a specialist for each stage' :
    !crew ? 'Check queues, stamina, overdue wages and staff notices' :
    source && !bundles(s,source) ? 'Need a fresh billet from '+billet(source)!.name :
    inputs.some(([i,n])=>s.stock[i]<n) ? 'Short of supplies' : ''
  const grade = crew && appraise({...pattern,results},2).quality
  return {inputs,minutes,wait,crew,results,reason,grade}
}

export function bookCopy(s:Shop, masterId:number) {
  const pattern = s.patterns?.find(p=>p.id===masterId)
  if (!pattern) return false
  const {inputs,crew,results,reason,wait} = copyQuote(s,pattern)
  if (reason || !crew) return false
  const stock = lots(s)
  const grades = inputs.map(([i,n])=>stock[i].slice(0,n))
  for (const [i,n] of inputs) s.stock[i] -= n
  if (pattern.source) s.billets![pattern.source]--
  lots(s)
  const copyId = ++s.serial
  // Reserve each worker through their last pass. The final queue alone
  // carries the bill and produces the item, even if one person does all three.
  for (const person of new Set(crew.map(a=>a.person))) {
    const work = crew.filter(a=>a.person===person)
    const skills = work.map(a=>a.stage)
    const energy = work.reduce((n,a)=>n+a.energy,0)
    const w = worker(s,person)
    w.energy -= energy
    // Count only the idle part of the wait. A previous pass already on
    // this queue advances on the same clock as the current grinder.
    const delay = wait - (w.queue[0]?.left ?? 0)
    w.queue.push({name:'Copy #'+copyId+' from #'+masterId+' · '+skills.join(', '),
      copyId, skills, left:delay+work.at(-1)!.end, day:s.day, energy, inputs:skills.includes('grind') ? inputs : [],
      ...(skills.includes('grind') && {pattern:{masterId,results,grades,source:pattern.source,ends:crew.map(a=>a.end)}})})
  }
  return true
}

export function cancelCopy(s:Shop, id:number) {
  const waiting = benchJobs(s)[1]
  if (!waiting || waiting.q.copyId!==id) return false
  const {inputs,pattern} = waiting.q
  const buckets = lots(s)
  inputs.forEach(([i,n],k)=>{
    s.stock[i] += n
    buckets[i].unshift(...pattern.grades[k])
  })
  if (pattern.source) (s.billets ??= {})[pattern.source] = bundles(s,pattern.source)+1
  for (const person of employed(s)) {
    const w = worker(s,person)
    const index = w.queue.findIndex(q=>q.copyId===id)
    if (index<0) continue
    const [job] = w.queue.splice(index,1)
    if (job.day===s.day) w.energy = Math.min(100,w.energy+job.energy)
  }
  return true
}

function finishCopy(s:Shop, q) {
  const {masterId,results} = q.pattern
  const p = s.patterns!.find(pattern=>pattern.id===masterId)!
  const item = {...appraise({...p,results},2),id:q.copyId,masterId,
    material:p.material,source:p.source,m:p.m,initials:p.initials,f:0,appearanceVersion:1,
    ...(p.plan && {plan:structuredClone(p.plan)}),origin:origin(s.day),results}
  s.items.unshift(item)
  return item.name+' #'+item.id+' · Copy of #'+masterId+' · In Inventory'
}

// Portable saves may land between handoffs. Earlier workers can already
// have left the bench. Only the last worker may still carry the drawing.
export function validSpecialists(s:Shop) {
  const x = s.shift
  if (s.patterns!==undefined && (!Array.isArray(s.patterns) || !s.patterns.every(validPattern) ||
      new Set(s.patterns.map(p=>p.id)).size!==s.patterns.length)) return false
  if (!x) return !s.patterns?.length
  if (x.benchNote!==undefined && typeof x.benchNote!=='string') return false
  const known = id=>assistants.some(person=>person.id===id)
  const record = a=>a && typeof a==='object' && !Array.isArray(a)
  if (x.specialties!==undefined && (!record(x.specialties) ||
    !Object.entries(x.specialties).every(([id,skills])=>known(id) && record(skills) &&
      Object.entries(skills).every(([key,n])=>stages.includes(key as Stage) &&
        typeof n==='number' && Number.isSafeInteger(n) && n>=0 && n%10===0)))) return false
  let lesson = false
  const copies = new Set<number>()
  for (const person of assistants) {
    const w = worker(s,person)
    if (!Array.isArray(w.queue)) return false
    for (const q of w.queue) {
      if (!record(q)) return false
      if (q.lesson===undefined && q.copyId===undefined && q.pattern===undefined) continue
      if (!w.hired || !Number.isFinite(q.left) || q.left<=0 || !Array.isArray(q.inputs) ||
          typeof q.name!=='string' || !Number.isSafeInteger(q.energy) || q.energy<1 || q.energy>100) return false
      if (q.lesson) {
        if (lesson || copies.size || q.pattern || q.copyId || q.inputs.length ||
            !groups(s).some(g=>g.length===1 && g[0].id===q.lesson.id && g[0].stage===q.lesson.stage)) return false
        lesson = true
      } else {
        if (lesson || !Number.isSafeInteger(q.copyId) || q.copyId<=0 ||
            !Array.isArray(q.skills) || !q.skills.length || !q.skills.every(stage=>stages.includes(stage)) ||
            q.skills.includes('grind')!==!!q.pattern || (!q.pattern && q.inputs.length)) return false
        copies.add(q.copyId)
      }
    }
  }
  if (!copies.size) return true
  const jobs = benchJobs(s)
  if (jobs.length!==copies.size || jobs.length>2) return false
  for (const [i,job] of jobs.entries()) {
    if (!copies.delete(job.q.copyId) || !validRun(s,job.q,job.minutes,jobs[i-1]?.minutes ?? 0)) return false
  }
  return true
}

function validRun(s:Shop, final, finish:number, wait:number) {
  const remaining = finish-wait
  const copy = final.copyId
  const master = s.patterns?.find(p=>p.id===final.pattern.masterId)
  if (!master || copy<=master.id || s.items.some(i=>i.id===copy) || groups(s).some(g=>g.some(p=>p.id===copy)) ||
      master.source!==final.pattern.source) return false
  const {ends,grades,results} = final.pattern
  if (!Array.isArray(ends) || ends.length!==3 || remaining>ends[2] || remaining<=0 ||
      (wait && remaining!==ends[2]) || !ends.every((n,i)=>Number.isSafeInteger(n) && n>(ends[i-1] ?? 0))) return false
  const {mat,bars,charcoal} = design(master.type,master.parts,master.source)
  const bill = [[1,charcoal],[mat,bars]].filter(([,n])=>n)
  if (JSON.stringify(final.inputs)!==JSON.stringify(bill) || !Array.isArray(grades) ||
      !bill.every(([,n],i)=>Array.isArray(grades[i]) && grades[i].length===n &&
        grades[i].every(v=>[0,1,2,3].includes(v)))) return false
  // A released worker no longer needs a job. Everyone whose last pass
  // is still ahead must hold the same copy until that exact minute.
  for (const person of assistants) {
    const skills = stages.filter(stage=>results?.[stage]?.assistant===person.id)
    const end = skills.length ? finish-ends[2]+ends[stages.indexOf(skills.at(-1)!)] : 0
    let minutes = 0, found = false
    for (const q of worker(s,person).queue) {
      minutes += q.left
      if (q.copyId!==copy) continue
      if (found || end<=0 || Math.abs(minutes-end)>1e-6 ||
          q.skills.length!==skills.length || skills.some((stage,i)=>q.skills[i]!==stage)) return false
      found = true
    }
    if (end>0 && !found) return false
  }
  return stages.every(stage=>{
    const mark = results?.[stage]
    return assistants.some(p=>p.id===mark?.assistant) && Number.isFinite(mark.score) && mark.score>=0 && mark.score<=85 &&
      [1,2].includes(mark.gradeCap) && Array.isArray(mark.reasons) && mark.disposition==='continue'
  })
}
