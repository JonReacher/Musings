'use strict';
const icons = {
  book:'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  good:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3 3 6-6',
  bad:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9l6 6m0-6-6 6',
  left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',
  flag:'M5 22V4c5-5 9 4 15-1v11c-6 5-10-4-15 1',
  expand:'M9 4H4v5M4 4l6 6m5-6h5v5m0-5-6 6M4 15v5h5m-5 0 6-6m10 1v5h-5m5 0-6-6',
  minus:'M5 12h14',plus:'M5 12h14M12 5v14',close:'M6 6l12 12M18 6 6 18',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const $ = selector => document.querySelector(selector);
const letters = 'ABCDE';
const pad = v => String(v).padStart(2,'0');
const chapter = i => topics[questions[i].topic].section;
const storageKey = 'musings.gdt.v2';
const goal=2;
const modal = $('#dialog');
const allIds = questions.map((_,i)=>i);
document.querySelectorAll('[data-icon]').forEach(button=>{
  if(button.textContent) button.setAttribute('title',button.textContent);
  button.insertAdjacentHTML('afterbegin',icon(button.dataset.icon));
});

// There are only 120 possible orders for five choices. Sampling from the
// eligible orders moves every option without giving the key special treatment.
function permutations(items){
  if(!items.length) return [[]];
  return items.flatMap(item=>permutations(items.filter(x=>x!==item))
    .map(rest=>[item,...rest]));
}
const orders=permutations([0,1,2,3,4]);
function shuffledOrder(original,last){
  const eligible=orders.filter(order=>order.every((value,i)=>
    value!==original?.[i] && value!==last?.[i]));
  return eligible[Math.floor(Math.random()*eligible.length)];
}
function ordersById(run){
  return Object.fromEntries(run.ids.map((id,i)=>[id,run.order[i]]));
}
function newAttempt(ids,previous){
  // A retry has a compact list of missed questions. Match by question ID,
  // so restarting or retrying again also respects the last retry's order.
  const order=ids.map(id=>shuffledOrder(previous?.main.order[id],previous?.retryOrders?.[id]));
  return {ids,order,drill:null,practice:topics.map(()=>({count:0,correct:0})),answers:ids.map(()=>null),flags:[],skips:[],index:0,results:false};
}
const validOrder = order => Array.isArray(order) && order.length===5 &&
  [...order].sort().join('')==='01234' && order.every(Number.isInteger);
const validAnswer = (q,a) => a===null || (q.choices ? Number.isInteger(a)&&a>=0&&a<5 : Number.isFinite(a));
function validPractice(run){
  if(!Array.isArray(run.practice)||run.practice.length!==topics.length||
    !run.practice.every(p=>Number.isSafeInteger(p.count)&&p.count>=0&&Number.isSafeInteger(p.correct)&&p.correct>=0&&p.correct<=p.count)) return false;
  const d=run.drill;
  if(d===null) return true;
  const q=questions[run.ids[run.index]];
  if(run.results || run.answers[run.index]===null || scored(q,run.answers[run.index])) return false;
  const step=run.practice[q.topic].count;
  return Number.isInteger(d.streak)&&d.streak>=0&&d.streak<=goal&&
    (d.started===false ? d.streak===0 : d.started===true && step>0 && validOrder(d.order) &&
      validAnswer(topics[q.topic].make(step),d.answer) && (d.streak<goal||d.answer!==null));
}
function valid(run,full=false){
  return run && Array.isArray(run.ids) && run.ids.length>0 &&
    (!full || run.ids.length===allIds.length) && Number.isInteger(run.index) &&
    run.index>=0 && run.index<run.ids.length && Array.isArray(run.answers) && run.answers.length===run.ids.length && (!run.results || !run.answers.includes(null)) &&
    Array.isArray(run.flags) && Array.isArray(run.skips) &&
    run.ids.every((id,i)=>{
      const a=run.answers[i],q=questions[id],order=run.order?.[i];
      return Number.isInteger(id) && q && (!full || id===i) &&
        validOrder(order) && validAnswer(q,a);
    }) && validPractice(run);
}
// Carry forward first-attempt answers from the original 48-question version.
function migrate(old){
  const run=newAttempt(allIds);
  if(old?.answers?.length!==48) return run;
  for(const [i,q] of questions.entries()){
    if(q.application || q.topic>=48) continue;
    const j=q.topic;
    if(!validOrder(old.order?.[j]) || !validAnswer(q,old.answers[j])) continue;
    run.answers[i]=old.answers[j];
    run.order[i]=old.order[j];
    if(old.flags?.includes(j)) run.flags.push(i);
    if(old.skips?.includes(j)) run.skips.push(i);
    if(old.index===j) run.index=i;
  }
  if(old.results) run.index=run.answers.indexOf(null);
  return run;
}
function load(){
  try{
    const data=JSON.parse(localStorage.getItem(storageKey));
    if(!data) return {main:migrate(JSON.parse(localStorage.getItem('musings.gdt.v1'))?.main)};
    if(valid(data?.main,true) && (!data.retry || valid(data.retry))){
      // An in-progress retry saved before order history was introduced.
      if(data.retry && !data.retryOrders) data.retryOrders=ordersById(data.retry);
      return data;
    }
  }catch{ $('#storage').hidden=false; }
  return {main:newAttempt(allIds)};
}
function save(){
  try{ localStorage.setItem(storageKey,JSON.stringify(state)); }
  catch{ $('#storage').hidden=false; }
}
const scored=(q,a)=>q.choices ? a===0 : Math.abs(a-q.value)<1e-9;
let state=load();
const attempt=()=>state.retry||state.main;
const original=()=>questions[attempt().ids[attempt().index]];
const skill=()=>topics[original().topic];
const training=()=>attempt().practice[original().topic];
const question=()=>attempt().drill?.started ? skill().make(training().count) : original();
const orderForQuestion=()=>attempt().drill?.started ? attempt().drill.order : attempt().order[attempt().index];
function answerStatus(i){
  const run=attempt();
  if(run.answers[i]===null) return run.skips.includes(i)?'skipped':'';
  return scored(questions[run.ids[i]],run.answers[i])?'good':'bad';
}
const positions=()=>attempt().ids.map((_,i)=>i);
const matching=cond=>positions().filter(cond);
const completed=()=>!attempt().answers.includes(null);
function progress(){
  const run=attempt(),n=run.index;
  const label=run.results ? 'Results' : `Question ${pad(n+1)} <span>of ${pad(run.ids.length)}</span>`;
  const topic=run.results?(state.retry?'Retry':'Full quiz'):sections[chapter(run.ids[n])];
  $('#progress').innerHTML=`<div class="status"><div class="section">
    <h2>${label}</h2><span class="topic">${topic}</span></div>
    <div class="tally" aria-live="polite">${['good','bad'].map((key,i)=>{
      const count=matching(j=>answerStatus(j)===key).length, name=i?'incorrect':'correct';
      return `<span aria-label="${count} ${name}">${icon(key)}<b>${count}</b> <em>${name}</em></span>`;
    }).join('')}</div></div>
    <div class="bar" aria-hidden="true">${positions().map(i=>
      `<span class="${answerStatus(i)} ${!run.results&&i===n?'current':''}"></span>`).join('')}</div>`;
}
function diagram(figure,id){
  return `<figure>
    <div class="sheet">
      <div class="platehead"><span>${icon('layers')}${figure.view}</span>
      <button class="expand" data-action="expand" title="Enlarge drawing" aria-label="Enlarge drawing">${icon('expand')}</button></div>
      ${Draw.svg(figure)}
    </div>
    <figcaption>FIG. ${pad(id+1)} <b>${figure.title}</b><span>Units: mm</span></figcaption>
  </figure>`;
}
function answers(q,answer,order){
  const done = answer!==null;
  if(q.choices) return `<p class="help">${done?'Answer recorded':'Select one answer.'}</p>
    <div class="options" role="group" aria-labelledby="prompt">${order.map((v,i)=>{
      const mark=done ? v===0?'good':v===answer?'bad':'':'';
      const tag=mark==='good'?'Correct answer':mark==='bad'?'Incorrect answer':'';
      return `<button class="choice ${mark}" data-choice="${v}" ${done?'disabled':''}
        aria-label="${letters[i]}. ${q.choices[v]}${tag?'. '+tag:''}${v===answer?', your selection':''}">
        <span class="key">${letters[i]}</span>${q.choices[v]}${mark?icon(mark):''}</button>`;
    }).join('')}</div>`;
  const precision=q.places ? `Give your answer in millimeters to ${q.places} decimal places.` : 'Give your answer in whole millimeters.';
  return `<p class="help" id="precision">${precision}</p>
    <form novalidate><label for="value">${done?'Your answer':'Your calculation'}</label>
      <div class="field"><div><input id="value" type="text" inputmode="decimal" autocomplete="off" maxlength="24"
      placeholder="${(0).toFixed(q.places)}" aria-describedby="precision error" ${done?'disabled value="'+answer+'"':''}><span>mm</span></div>
      ${done?'':'<button type="submit" class="primary">Check answer</button>'}</div>
      <p class="error" id="error" role="alert"></p>
    </form>`;
}
function explanation(q,topic){
  return `<div class="lesson">
    <h3>${topic.name}</h3>
    <h4>How it works</h4><p>${topic.rule}</p>
    <h4>On this drawing</h4><p>${q.why}</p>
    <h4>Inspection check</h4><p>${topic.check}</p></div>`;
}
function feedback(q,answer,order){
  if(answer===null) return '';
  const correct=scored(q,answer),key=correct?'good':'bad';
  const solution=q.choices ? letters[order.indexOf(0)]+'. '+q.choices[0] : q.value.toFixed(q.places)+' mm';
  const drill=attempt().drill;
  const diagnosis=!correct && q.choices && q===original() && !q.application && misconceptions[q.topic+1]?.[answer-1];
  const reminder=drill && (drill.streak===goal ? 'Two in a row. You can continue the quiz.' :
    correct?'One more correct answer in a row to continue.':
      'Get two follow-ups correct in a row to continue. Practice is scored separately.');
  return `<div class="feedback ${key}" tabindex="-1" role="status">
    <h3>${icon(key)}${correct?'Correct':'Incorrect'}${correct&&!q.choices?' · '+solution:''}</h3>
    ${correct?`<p>${q.why}</p>`:`<p><b>Correct answer</b> &nbsp;${solution}</p>`}
    ${diagnosis?`<p class="diagnosis"><b>Why ${letters[order.indexOf(answer)]} misses</b> &nbsp;${diagnosis}</p>`:''}
    ${!correct?explanation(q,skill()):''}
    ${reminder?`<p class="reminder">${reminder}</p>`:''}</div>`;
}
function practiceHeader(drill){
  return `<div class="practice">
    <div><b>Follow-up · ${skill().name}</b>
    <span>${drill.streak} of ${goal} correct in a row</span></div>
    <button data-action="lesson">${icon('book')}Review</button></div>`;
}
function flagLabel(flagged){
  return icon('flag')+(flagged?'Flagged':'<span>Flag<span> for review</span></span>');
}
function render(afterScore=false){
  save();
  progress();
  const run=attempt(),n=run.index,q=question(),drill=run.drill;
  const practicing=drill?.started;
  const answer=practicing?drill.answer:run.answers[n],order=orderForQuestion();
  const done=answer!==null, flag=run.flags.includes(n);
  const review=completed()&&run.review&&n<run.ids.length-1;
  let next=done?'Next question':'Skip question';
  if(completed()) next=review?'Next answer':'View results';
  if(drill&&drill.streak<goal) next=practicing?'Next follow-up':'Start follow-up';
  if(run.results) return results();
  $('#workspace').innerHTML=`<div class="quiz">${diagram(q.figure,run.ids[n])}
    <section class="question">${practicing?practiceHeader(drill):''}<h1 id="prompt" tabindex="-1" class="${q.prompt.length>80?'long':''}">${q.prompt}</h1>
      ${q.context?`<p class="context">${q.context}</p>`:''}
      ${answers(q,answer,order)}${feedback(q,answer,order)}
    </section></div>
    <div class="actions"><div class="tools">
      ${drill?'':`<button data-action="previous" ${!n?'disabled':''}>${icon('left')}Previous</button>`}
      <button data-action="flag" aria-pressed="${flag}" class="${flag?'flagged':''}">${flagLabel(flag)}</button>
    </div>
    ${review?'<button data-action="results">Results</button>':''}
    ${practicing&&!done?'<span class="pending">Answer to continue</span>':`<button data-action="next" class="${done?'primary':'secondary'}">${next}${icon('right')}</button>`}</div>
    ${state.retry&&!drill?'<div class="row"><button data-action="back">Return to original score</button></div>':''}
    <div class="foot">${!done&&q.choices?'<span><kbd>A</kbd>– <kbd>E</kbd> Select answer</span>':''}
      ${drill?(done?'<span><kbd>→</kbd> Continue</span>':''):'<span><kbd>←</kbd><kbd>→</kbd> Navigate</span>'}<span><kbd>F</kbd> Flag</span></div>`;
  if(afterScore){
    const block=$('.feedback');
    block.focus({preventScroll:true});
    if($('.actions').getBoundingClientRect().bottom>innerHeight || block.getBoundingClientRect().top<0){
      block.scrollIntoView({block:block.matches('.bad')?'start':'center'});
    }
  }else{
    window.scrollTo(0,0);
    $('#prompt').focus({preventScroll:true});
  }
}
function go(i){
  const run=attempt();
  if(run.drill || i<0 || i>=run.ids.length) return;
  run.review=completed();
  run.index=i;
  run.results=false;
  render();
}
function next(){
  const run=attempt(),n=run.index;
  if(run.drill){
    const d=run.drill;
    if(d.started && d.answer===null) return;
    if(d.streak<goal){
      training().count++;
      const followUp=skill().make(training().count);
      const key=skill().id+'|'+followUp.prompt;
      const history=(state.practiceOrders ??= {});
      const order=shuffledOrder(history[key]);
      if(followUp.choices) history[key]=order;
      Object.assign(d,{started:true,answer:null,order});
      render();
      return;
    }
    run.drill=null;
  }
  if(completed()){
    if(run.review && n+1<run.ids.length) go(n+1);
    else actions.results();
    return;
  }
  if(run.answers[n]===null && !run.skips.includes(n)) run.skips.push(n);
  const pending=matching(i=>run.answers[i]===null);
  if(pending.length===1 && n===pending[0]){save();progress();return map();}
  go(pending.find(i=>i>n)??pending[0]);
}
function answerQuestion(value){
  const run=attempt();
  if(run.results) return;
  if(run.drill){
    const d=run.drill;
    if(!d.started||d.answer!==null) return;
    d.answer=value;
    if(scored(question(),value)){
      d.streak++;
      training().correct++;
    }else d.streak=0;
  }else{
    if(run.answers[run.index]!==null) return;
    run.answers[run.index]=value;
    if(!scored(original(),value)) run.drill={started:false,streak:0};
  }
  render(true);
}
function results(){
  const right=matching(i=>answerStatus(i)==='good').length;
  const run=attempt(),misses=run.ids.length-right;
  const practiceTotal=run.practice.reduce((sum,p)=>sum+p.count,0);
  const practiceCorrect=run.practice.reduce((sum,p)=>sum+p.correct,0);
  $('#workspace').innerHTML=`<section class="results">
    <h1 tabindex="-1">${right} of ${run.ids.length} correct · ${Math.round(100*right/run.ids.length)}%</h1>
    ${practiceTotal?`<p class="summary">Follow-ups scored separately · ${practiceCorrect} of ${practiceTotal} correct. You finished each practice round with two correct in a row.</p>`:''}
    <p>${misses?'Open a section to review your answers, or retry the questions you missed.':'Every answer was correct. Open any section to review the worked solutions.'}</p>
    ${sections.map((title,s)=>{
      const ids=matching(i=>chapter(run.ids[i])===s);
      const score=ids.filter(i=>answerStatus(i)==='good').length;
      return ids.length?`<div class="row"><button data-jump="${ids[0]}">${title}${icon('right')}</button><b>${score} / ${ids.length}</b></div>`:'';
    }).join('')}
    <div class="tools">
      ${misses?`<button class="primary" data-action="retry">Retry missed (${misses})</button>`:''}
      <button class="secondary" data-action="map">Review answers</button>
      ${state.retry?'<button class="secondary" data-action="back">Original score</button>':'<button class="secondary" data-action="restart">Start over</button>'}
    </div></section>`;
  window.scrollTo(0,0);
  $('.results h1').focus({preventScroll:true});
}
function show(title,content,viewer=false){
  modal.className=viewer?'viewer':'';
  modal.innerHTML=`<div class="row"><h2 id="modal-title">${title}</h2><div class="tools">
    ${viewer?`<button class="zoom" data-action="minus" aria-label="Zoom out" disabled>${icon('minus')}</button>
      <button class="zoom" data-action="plus" aria-label="Zoom in">${icon('plus')}</button>`:''}
    <button class="close" aria-label="Close" data-action="close">${icon('close')}</button></div></div>
    <div class="${viewer?'viewport sheet':'inner'}">${content}</div>`;
  modal.showModal();
  modal.scrollTop=0;
}
function map(){
  const run=attempt();
  const locked=!!run.drill;
  function tile(i){
    const key=answerStatus(i),flag=run.flags.includes(i),here=i===run.index&&!run.results;
    const desc=({good:'correct',bad:'incorrect',skipped:'skipped'})[key]||'unanswered';
    return `<button data-jump="${i}" aria-label="Question ${i+1}, ${desc}${flag?', flagged':''}"
      ${locked?'disabled':''} ${here?'aria-current="step"':''} class="${key} ${here?'here':''}">
      ${pad(i+1)}${['good','bad'].includes(key)?icon(key):key?'–':''}${flag?'<i>⚑</i>':''}</button>`;
  }
  show('Question map',`<p>${run.answers.filter(v=>v!==null).length} of ${run.ids.length} answered · ${run.flags.length} flagged${state.retry?' · Retry':''}</p>
    ${locked?'<p class="locked">Finish the follow-ups for this topic to resume navigation.</p>':''}
    ${sections.map((title,s)=>{
      const group=topics.filter(t=>t.section===s);
      const rows=group.map(t=>{
        const items=matching(i=>questions[run.ids[i]].topic===t.id);
        return items.length?`<div class="topicRow"><span>${t.name}</span>
          <div class="index">${items.map(tile).join('')}</div></div>`:'';
      }).join('');
      return rows?`<h3>${title}</h3>${rows}`:'';
    }).join('')}
    <div class="tools">${locked?'<button class="primary" data-action="close">Back to practice</button>':
      completed()?'<button class="primary" data-action="results">View results</button>':
      '<button class="primary" data-action="resume">First unanswered</button>'}</div>`);
  modal.querySelector('.here')?.scrollIntoView({block:'center'});
}
function reference(){
  const symbols={position:'Position',flatness:'Flatness',straightness:'Straightness',circularity:'Circularity',
    cylindricity:'Cylindricity',perpendicularity:'Perpendicularity',parallelism:'Parallelism',
    angularity:'Angularity',line:'Profile of a line',surface:'Profile of a surface',runout:'Circular runout',total:'Total runout'};
  show('Quick reference',`<p>ASME Y14.5-2018 · All dimensions in millimeters. These are schematic drawing excerpts. Use the stated dimensions, not the image scale.</p>
    <details open><summary>Geometric characteristics</summary>
      <div class="symbols">${Object.entries(symbols).map(([id,name])=>
        `<span><svg class="art" aria-hidden="true" viewBox="-16 -16 32 32">${Draw.marks[id]}</svg>${name}</span>`).join('')}</div></details>
    <details><summary>Reading the drawing</summary>
      <p>A boxed dimension defines theoretically exact geometry. Parentheses usually mark a reference dimension. Ø means diameter. A datum feature symbol identifies a physical feature used to establish an ideal datum.</p>
      <p>Read a feature control frame from left to right. Start with the geometric characteristic and tolerance, then read the datum references in order of precedence. Form controls stand alone.</p></details>
    <details><summary>Material conditions and boundaries</summary>
      <p>Maximum material condition (MMC, circled M) is the largest shaft or smallest hole. Least material condition (LMC, circled L) is the reverse. At either condition, departure toward the other size limit can add tolerance.</p>
      <p>For the position examples, an omitted modifier after the tolerance means regardless of feature size (RFS). At a datum reference, default RMB means regardless of material boundary. At maximum material boundary (MMB) the simulator has a fixed size. Clearance can allow shared movement.</p></details>
    <details><summary>Position and virtual condition</summary>
      <p>For parallel axes, diametric position error = 2 × √(ΔX² + ΔY²). For a tilted straight axis, check the greatest radial departure over the controlled length.</p>
      <p>At MMC, internal virtual condition = minimum hole size − stated geometric tolerance. External virtual condition = maximum pin size + stated geometric tolerance. These simple cases assume a single applicable control.</p></details>
    <details><summary>Profile, projection and runout</summary>
      <p>Default profile zones extend half the total width on each side. Circled U specifies the portion toward added material. Circled P gives a projected zone, with height measured from the indicated surface.</p>
      <p>Indicator range = maximum − minimum. Circular runout treats each circular element separately. Total runout evaluates the combined surface sweep about the datum axis.</p></details>
    <details><summary>Scoring and shortcuts</summary>
      <p>Select an answer or type a value and press Enter to score it. One point per question. Each topic has two scored questions. Restarting or retrying moves every choice to a different letter. Reloading keeps the current order. First answers are locked. A miss starts follow-ups on that topic until you answer two in a row correctly. These practice results are separate from the quiz score. Skipping or flagging has no score penalty. The quiz returns to unanswered items before showing results.</p>
      <p>Use A–E to answer, F to flag, arrow keys to navigate, and Escape to close a panel. Progress saves on this browser when storage is available. Restart clears this quiz’s progress.</p></details>`);
}
let scale=1;
function zoom(delta){
  const container=$('.viewport'),art=$('.viewport .art');
  const centerX=container.clientWidth>=art.clientWidth ? 0.5 : (container.scrollLeft+container.clientWidth/2)/art.clientWidth;
  const centerY=container.clientHeight>=art.clientHeight ? 0.5 : (container.scrollTop+container.clientHeight/2)/art.clientHeight;
  scale=Math.min(4,Math.max(1,scale+delta));
  art.style.width=`min(${scale*100}%,${scale*100}dvh)`;
  container.scrollLeft=centerX*art.clientWidth-container.clientWidth/2;
  container.scrollTop=centerY*art.clientHeight-container.clientHeight/2;
  $('[data-action="minus"]').disabled=scale===1;
  $('[data-action="plus"]').disabled=scale===4;
}
const actions={
  next,map,reference,close:()=>modal.close(),
  lesson(){show('Review the original example',diagram(original().figure,attempt().ids[attempt().index])+
      `<h3>${original().prompt}</h3><p>${original().context}</p>`+explanation(original(),skill()));},
  results(){if(!attempt().drill){attempt().results=true;render();}},
  resume:()=>go(attempt().answers.indexOf(null)),
  previous:()=>go(attempt().index-1),
  flag(){
    const run=attempt(),n=run.index,btn=$('[data-action="flag"]');
    if(run.flags.includes(n)) run.flags=run.flags.filter(i=>i!==n);
    else run.flags.push(n);
    const active=run.flags.includes(n);
    btn.innerHTML=flagLabel(active);
    btn.setAttribute('aria-pressed',String(active));
    btn.classList.toggle('flagged',active);
    save();
  },
  expand(){
    scale=1;
    const f=question().figure;
    show(f.title+' · mm',Draw.svg(f),true);
  },
  plus:()=>zoom(.5),minus:()=>zoom(-.5),
  restart(){
    show('Restart the quiz?',`<p>This clears your answers and flags for all 100 questions, including any retry. Each multiple-choice answer will move to a new letter.</p>
      <div class="tools"><button class="secondary" data-action="close">Cancel</button>
      <button class="primary" data-action="reset">Restart quiz</button></div>`);
  },
  reset(){
    state={main:newAttempt(allIds,state),practiceOrders:state.practiceOrders};
    render();
  },
  retry(){
    const ids=matching(i=>answerStatus(i)==='bad').map(i=>attempt().ids[i]);
    state.retry=newAttempt(ids,state);
    state.retryOrders={...state.retryOrders,...ordersById(state.retry)};
    render();
  },
  back(){delete state.retry;render();}
};
document.addEventListener('click',e=>{
  if(e.target===modal){
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
    return;
  }
  const button=e.target.closest('button');
  if(!button || button.disabled) return;
  const {action,jump,choice}=button.dataset;
  if(modal.open && !['plus','minus','close'].includes(action)) modal.close();
  if(jump!==undefined) go(+jump);
  else if(choice!==undefined) answerQuestion(+choice);
  else if(action) actions[action]();
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  const input=$('#value'),value=input.value.trim().replace(',','.');
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value)){
    $('#error').textContent='Enter a number without units.';
    input.focus();
    return;
  }
  answerQuestion(Number(value));
});
document.addEventListener('keydown',e=>{
  if(modal.open||attempt().results||e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
  const key=e.key.toUpperCase();
  if(key==='ARROWLEFT') actions.previous();
  else if(key==='ARROWRIGHT') next();
  else if(key==='F') actions.flag();
  else if(/^[A-E]$/.test(key)&&question().choices) answerQuestion(orderForQuestion()[letters.indexOf(key)]);
  else return;
  e.preventDefault();
});
render();
