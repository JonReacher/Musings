import {btn,esc,ico,iconBtn} from '../../ridgeline/src/ui.js'
import {gridName} from '../../ridgeline/src/editor-state.js'
import {mapBound} from '../../ridgeline/src/world.js'
import {templates,goalKinds,issueModes,oppositionModes,motorPools,stageConditions,triggers,times,MAX_POSTS,canHoldPoint} from '../../ridgeline/src/operation-plan.js'
import {canMoveGoal} from './operation-draft.js'

export const sites={alpha:'Alpha',bravo:'Bravo',exit:'Extraction',rally:'Support'}
const levelNames={scout:'Scout',regular:'Regular',veteran:'Veteran'}
const direction=['North','East','South','West']
const recipes={
  assault:['flag','Clear a position with your squad, then extract.'],
  defense:['shield','Take a point and keep it through a counterattack.'],
  raid:['eye','Search for records and get out. Time and fog vary.'],
  sabotage:['bolt','Disable a truck or carrier and extract. The map needs a vehicle.'],
  survival:['history','Stay alive while reinforcements close in.'],
  cooperative:['group','Split up to search and secure, then regroup. Also playable solo.']
}
const instructions={
  secure:'Hold within 4.8 m and keep enemies out. Teammates can secure the point.',
  hold:'Keep a squad member within 4.8 m for the full duration.',
  defend:'Take the point. Ten seconds of uncontested enemy control then loses the mission.',
  search:'A leader presses E within 3.35 m and stays until the search ends.',
  disable:'Place the marker on foot within 12 m of a vehicle. Use E nearby or hit the target with an anti-tank weapon.',
  survive:'Stay alive anywhere. This marker suggests a rally point.',
  extract:'All standing human leaders must reach the shared extraction point.'
}
const disabled=condition=>condition?'disabled':''
const checked=condition=>condition?'checked':''
const action=(label,id,icon='',attr='',style='')=>btn(label,'ed-op-'+id,icon,'slim '+style,attr)
const icon=(glyph,action,label,attr='')=>iconBtn(glyph,'ed-op-'+action,label,attr)
const hint=text=>`<p class="muted">${esc(text)}</p>`
const title=(glyph,text)=>`<h2>${ico(glyph,20)}${esc(text)}</h2>`
const pair=(a,b)=>`<div class="ed-op-pair">${a}${b}</div>`
const pressed=on=>'aria-pressed="'+!!on+'"'
const indices=items=>Object.fromEntries(items.map((s,i)=>[i+1,(i+1)+' · '+s.name]))

function options(list,value){
  return Object.entries(list).map(([id,name])=>
    `<option value="${esc(id)}" ${String(value)===id?'selected':''}>${esc(name)}</option>`).join('')
}
function field(id,label,content){
  return `<label class="field" for="ed-op-${id}">${esc(label)}${content}</label>`
}
function choices(id,label,path,value,list,attr=''){
  return field(id,label,`<select id="ed-op-${id}" data-field="${path}" ${attr}>${options(list,value)}</select>`)
}
function amount(id,label,path,value,min,max,step=1){
  return field(id,label,`<input id="ed-op-${id}" data-field="${path}" type="number" min="${min}" max="${max}" step="${step}" value="${value??''}" required>`)
}
function name(kind,value){
  const id=kind==='op'?'name':kind+'-name'
  return field(id,kind==='op'?'Operation name':kind==='stage'?'Stage name':'Objective name',
    `<input id="ed-op-${id}" data-field="${kind}.name" type="text" maxlength="28" autocomplete="off" value="${esc(value)}" required>`)
}
function toggle(id,label,path,value){
  return `<label class="ed-op-check"><input id="ed-op-${id}" type="checkbox" data-field="${path}" ${checked(value)}>${esc(label)}</label>`
}

export function operationsButton(){
  return `<button class="ed-terrain ed-operations" data-do="ed-operations" title="Build alternate missions, stages and enemy arrivals on this same map">
    ${ico('layers',23)}<b>Operations</b><span></span>${ico('sliders',17)}</button>`
}

export function configuration(panel){
  const {draft:d,template,coop,seedView}=panel,{deployment,operations,op}=d
  const classic=d.map.collectIntel?'Classic · Intel':'Classic · Rescue'
  const index={0:classic,...indices(operations)}
  return `<div class="ed-op-heading">
      ${title('layers','Operations')}
      ${icon('undo','undo','Undo operation edit',disabled(!d.past.length))}
      ${icon('redo','redo','Redo operation edit',disabled(!d.future.length))}
    </div>
    ${operations.length?`<div class="ed-op-picker">
      ${choices('index','Playtest default','deployment.index',deployment.index,index,'data-number')}
      ${icon('copy','copy','Duplicate operation',disabled(!op||operations.length>=8))}
      ${icon('bin','remove','Delete operation',disabled(!op))}
    </div>`:''}
    ${operations.length<8?`<div class="ed-op-picker">
      ${choices('template','New from template','template',template,templates)}
      ${action('Add','add','plus','title="Add this operation to the map"')}
    </div>`:''}
    ${op?`<div class="ed-op-picker ed-op-random">
      ${amount('seed','Mission seed','deployment.seed',deployment.seed,0,4294967295)}
      ${icon('switch','roll','Roll a new mission seed')}
      ${toggle('coop','Co-op','coop',coop)}
    </div>
    <div class="ed-modes ed-op-modes" role="group" aria-label="Operation preview">
      <button data-do="ed-op-edit" ${pressed(!seedView)}>Edit areas</button>
      <button data-do="ed-op-preview" ${pressed(seedView)}>This seed</button>
    </div>`:''}`
}

export function navigation(d){
  const {op,focus:f}=d
  if(!op&&d.operations.length)return `<div class="ed-op-recipes">${d.operations.map((o,i)=>
    `<button data-do="ed-op-open" data-index="${i+1}">${ico('layers',18)}
       <span><b>${esc(o.name)}</b><small>${templates[o.template]} · ${o.stages.length} stage${o.stages.length===1?'':'s'}</small></span></button>`).join('')}</div>`
  if(!op)return `<div class="ed-op-recipes">${Object.entries(recipes).map(([key,[glyph,description]])=>
    `<button data-do="ed-op-recipe" data-template="${key}">${ico(glyph,18)}
      <span><b>${templates[key]}</b><small>${description}</small></span></button>`).join('')}</div>`
  const row=(name,label,icon,active)=>`<button data-do="ed-op-tab" data-tab="${name}" ${pressed(active)}>${ico(icon,16)}${label}</button>`
  const enemies=f.tab==='enemy'
  const headings=`<div class="ed-op-tabs" role="group" aria-label="Operation settings">
    ${row('rules','Rules','sliders',f.tab==='rules')}
    ${row('forces','Forces','group',f.tab==='forces')}
    ${row('starts','Starts & exit','pin',f.tab==='starts')}
    ${row('enemy','Enemies','target',enemies)}
  </div>`
  const posts=op.posts.map((p,i)=>{
    const type=p.to?'Patrol':'Guard',timing=p.stage?'Stage '+p.stage:'At start'
    return `<button data-do="ed-op-post" data-index="${i}" ${pressed(i===f.post)}>
      <b>${i+1}</b><span>${type}${p.coop?' · 2P':''} <small>${timing}${p.stage&&p.delay?' + '+p.delay+' s':''}</small></span>
      <span class="mono">${gridName(p.at,mapBound(d.map))}</span></button>`
  })
  const stages=op.stages.map((stage,i)=>{
    const open=i===f.stage&&(f.tab==='stage'||f.tab==='goal')
    const condition=i&&stage.when!=='always'?' · '+stageConditions[stage.when]:''
    const mode=stage.mode==='all'?'All':'Any'
    const goals=stage.goals.map((goal,j)=>`<button class="ed-op-task" data-do="ed-op-goal" data-index="${j}" ${pressed(f.tab==='goal'&&f.goal===j)}>
      <b>${'ABCD'[j]}</b><span>${esc(goal.name)}<small>${goalKinds[goal.kind]}${goal.optional?' · Bonus':''}${goal.after?' · After '+'ABCD'[goal.after-1]:''}</small></span>
      ${ico('pin',15)}</button>`)
    return `<button data-do="ed-op-stage" data-index="${i}" aria-expanded="${!!open}" ${pressed(open&&f.tab==='stage')}>
        <b>${i+1}</b><span>${esc(stage.name)}<small>${mode} · ${goals.length} task${goals.length===1?'':'s'}${condition}</small></span>
        ${ico('expand',16)}</button>
      ${open?goals.join('')+action('Add objective','add-goal','plus',disabled(goals.length>=4),'ed-op-inline'):''}`
  })
  return headings+`<div class="ed-op-list" role="group" aria-label="Mission progression">
    ${enemies?`<div class="ed-op-chapter"><h3>Enemies · ${posts.length}/${MAX_POSTS}</h3>${action('Post','add-post','plus',disabled(posts.length>=MAX_POSTS))}</div>
       <div class="ed-op-tree ed-op-enemies">${posts.join('')}</div>`:''}
    <div class="ed-op-chapter"><h3>Stages · ${stages.length}/8</h3>${action('Stage','add-stage','plus',disabled(stages.length>=8))}</div>
    <div class="ed-op-tree">${stages.join('')}</div>
    ${f.tab==='rules'?'<div class="ed-op-note">'+hint('Select a stage to edit its tasks. Complete the required stages to win. Losing the squad or missing the deadline ends the mission.')+'</div>':''}
  </div>`
}

function zoneEditor(panel,caption){
  const {draft:d,placing}=panel
  const {focus:f,point:p}=d,bound=mapBound(d.map)-1
  if(!p)return ''
  const label=caption+' · '+gridName(p,bound+1)
  return `<div class="ed-op-area">
    <div class="ed-op-chapter"><h3 id="ed-op-zone-name" data-caption="${esc(caption)}">${esc(label)}</h3>
      ${d.zone.other?icon('bin','remove-other','Remove alternate area'):action('Alternate','other','plus')}</div>
    ${d.zone.other?`<div class="ed-modes ed-op-modes" role="group" aria-label="Area to edit">
      <button data-do="ed-op-primary" ${pressed(!f.other)}>Primary</button>
      <button data-do="ed-op-secondary" ${pressed(f.other)}>Alternate</button>
    </div>`:''}
    <div class="ed-op-coords">
      ${amount('x','X','point.x',p.x,-bound,bound,.01)}
      ${amount('z','Z','point.z',p.z,-bound,bound,.01)}
      ${amount('radius','Radius (m)','point.radius',p.radius,0,40)}
    </div>
    <div class="ed-io">
      ${action(placing?'Placing':'Place','place','pin',pressed(placing))}
      ${action('Frame','frame','target')}
    </div>
    ${hint(placing?'Click a centre in either view. Drag out a radius or press Esc to stop.':
      'Drag a marker or choose Place. A seed picks one area and a clear spot inside. Radius 0 fixes the point.')}
  </div>`
}

function rules(d){
  const {op}=d
  return `${title('sliders','Mission rules')}
    ${name('op',op.name)}
    ${field('brief','Player briefing · optional',`<input id="ed-op-brief" data-field="op.brief" type="text" maxlength="140" autocomplete="off" placeholder="A short hint for the squad" value="${esc(op.brief??'')}">`)}
    ${pair(choices('level','Difficulty','op.level',op.level,levelNames),amount('limit','Limit (s)','op.limit',op.limit,0,3600))}
    ${hint('0 leaves time open. Use 60–3600 s for a deadline. Long routes get extra time.')}
    ${choices('time','Time of day','op.time',op.time,times)}
    ${pair(amount('visibility','Visibility (m)','op.visibility',op.visibility,-1,500),
      amount('mist','Alternative (m)','op.mist',op.mist,-1,500))}
    ${hint('−1 uses the map for visibility or skips the alternative. Set 0 for normal haze or 25–500 m for fog. The seed picks a setting.')}`
}
function forces(d){
  const {op}=d
  const support={0:'No second pair',1:'With the leader'}
  op.stages.forEach((s,i)=>{if(i)support[i+1]='Stage '+(i+1)+' · '+s.name})
  return `${title('group','Forces & pace')}
    ${choices('issue','Friendly loadout','op.issue',op.issue,issueModes)}
    ${choices('support','Second pair','op.support',op.support,support,'data-number')}
    ${op.support>1?action('Set support position','support','pin'):''}
    ${choices('vehicles','Vehicles','op.vehicles',op.vehicles,motorPools)}
    ${hint('Vehicles marked for sabotage always appear.')}
    ${choices('opposition','Opposition','op.opposition',op.opposition,oppositionModes)}
    ${pair(amount('cap','Enemy cap','op.cap',op.cap,1,20),amount('interval','Spacing (s)','op.interval',op.interval,2,90))}
    ${pair(amount('jitter','Extra up to (s)','op.jitter',op.jitter,0,60),amount('recovery','Recovery (s)','op.recovery',op.recovery,0,90))}
    ${hint('The cap limits live enemies. Space arrivals apart and vary each delay. Recovery pauses new arrivals after stage changes.')}`
}
function starts(panel){
  const {draft:d}=panel,{site}=d.focus
  return `${title('pin','Starts & extraction')}
    <div class="ed-op-tabs" role="group" aria-label="Position to edit">${Object.entries(sites).map(([key,text])=>
    `<button data-do="ed-op-site" data-site="${key}" ${pressed(site===key)} ${disabled(key==='rally'&&d.op.support<2)}>${text}</button>`).join('')}</div>
    ${zoneEditor(panel,sites[site])}
    ${hint('Leave 3 m between starts. Bravo joins a second player. The shared exit applies to every extraction task.')}
    ${hint(d.op.support>1?'Support arrives in stage '+d.op.support+'.':
      'Choose a later stage for the second pair in Forces to place support.')}`
}
function enemy(panel){
  const {draft:d}=panel,{post:p,op,focus:f}=d
  if(!p)return title('target','Enemies')+hint('Add an enemy post. Choose a guard or a patrol, then set a time or event for arrival.')+action('Add post','add-post','plus')
  const arrive={0:'At deployment',...indices(op.stages)}
  return `<div class="ed-op-heading">
      ${title('target','Enemy '+(f.post+1))}
      ${icon('bin','remove-post','Remove this enemy')}
    </div>
    ${pair(choices('patrol','Type','patrol',p.to?'patrol':'guard',{guard:'Guard',patrol:'Patrol'}),
      p.to?choices('end','Position','end',f.end?'end':'start',{start:'Start',end:'End'}):
        choices('facing','Facing','post.r',p.r,direction,'data-number'))}
    ${choices('arrival','Arrival','post.stage',p.stage,arrive,'data-number')}
    ${p.stage?`${choices('trigger','Trigger','post.trigger',p.trigger,triggers)}
      ${amount('delay','Wait after trigger (s)','post.delay',p.delay,0,180)}`:''}
    ${toggle('two','Only in two-player games','post.coop',p.coop)}
    ${zoneEditor(panel,p.to?f.end?'Patrol end':'Patrol start':'Guard')}
    ${hint(p.stage?'Wait for this stage and the trigger. Force settings add spacing, recovery and random delay.':
      'Keep starting enemies 16 m from both leaders and 1.4 m apart. A patrol needs at least 1 m.')}`
}
function stage(d){
  const {op,stage:s}=d,i=d.focus.stage
  return `<div class="ed-op-heading">
      ${title('layers','Stage '+(i+1))}
      ${icon('bin','remove-stage','Remove stage and its objectives',disabled(op.stages.length<2))}
    </div>
    ${name('stage',s.name)}
    ${choices('when','Enter this stage','stage.when',s.when,stageConditions,disabled(i===0))}
    ${hint(i?'Checked on arrival. Skip the stage if the condition fails. Bonus means an earlier optional task was completed.':
      'Every mission starts here. Later stages can depend on detection or bonus tasks.')}
    ${choices('mode','Advance after','stage.mode',s.mode,{all:'All required tasks',any:'Any required task'})}
    ${amount('weather','Stage visibility (m)','stage.visibility',s.visibility,-1,500)}
    ${hint('−1 keeps the previous weather. Choose 0 for normal haze or 25–500 m for fog.')}
    ${op.stages.length>1?pair(action('Earlier','earlier-stage','',disabled(i===0)),action('Later','later-stage','',disabled(i===op.stages.length-1))):''}
    ${hint('Open a task in the stage list to place it or set a prerequisite. Keep simultaneous objectives at least 5 m apart.')}`
}
function goal(panel){
  const {draft:d}=panel,{stage:s,goal:g}=d,i=d.focus.goal
  const disposable=g.optional||s.mode==='any'&&s.goals.filter(q=>!q.optional).length>1
  const help=g.kind==='defend'&&disposable?
    'Take the point. Ten seconds of uncontested enemy control then resets this defense.':instructions[g.kind]
  const earlier={0:'Stage starts'}
  s.goals.slice(0,i).forEach((o,j)=>{earlier[j+1]='After '+'ABCD'[j]+' · '+o.name})
  return `<div class="ed-op-heading">
      ${title('flag','Task '+(d.focus.stage+1)+'ABCD'[i])}
      ${icon('bin','remove-goal','Remove objective',disabled(s.goals.length<2))}
    </div>
    ${name('goal',g.name)}
    ${choices('kind','Objective','goal.kind',g.kind,goalKinds)}
    <div class="ed-op-duration">
      ${amount('seconds','Time (s)','goal.seconds',g.seconds,1,300)}
      ${toggle('optional','Bonus task','goal.optional',g.optional)}
    </div>
    ${i?choices('after','Activate','goal.after',g.after,earlier,'data-number'):''}
    ${canHoldPoint(s,g)?toggle('hold-point','Keep a teammate at '+'ABCD'[g.after-1],'goal.holdPoint',!!g.holdPoint):''}
    ${g.holdPoint?hint('A squadmate or the other leader must hold the secured point throughout this search. The last survivor takes three times as long.'):''}
    ${hint(help+(g.optional?' Finish this bonus before the stage ends.':''))}
    ${zoneEditor(panel,g.kind==='extract'?'Shared exit':'Objective')}
    ${s.goals.length>1?pair(action('Earlier','earlier-goal','',disabled(!canMoveGoal(s,i,-1))),
      action('Later','later-goal','',disabled(!canMoveGoal(s,i,1)))):''}`
}

export function inspector(panel){
  const {draft:d}=panel
  if(!d.op){
    if(d.operations.length)return title('flag','Classic mission')+
      hint('Playtest will use the rescue or intel mission. Set its rules in Mission. Switching to Classic keeps all operations in the file.')+
      hint('Choose an operation above to edit it or add another from a template.')
    return title('layers','Build a mission set')+
      hint('Use the same terrain and buildings for up to eight operations. The original rescue or intel mission remains a separate choice.')+
      `<div class="ed-op-note">${title(recipes[panel.template][0],templates[panel.template])}${hint(recipes[panel.template][1])}
       ${action('Add operation','add','plus','','wide')}</div>`+
      hint('Edit the stages and drag the new markers. Compare seeds and use Apply to make the selected operation your Playtest default.')+
      hint('Apply records one undo step. Cancel keeps your current file.')
  }
  switch(d.focus.tab){
    case 'rules':return rules(d)
    case 'forces':return forces(d)
    case 'starts':return starts(panel)
    case 'enemy':return enemy(panel)
    case 'stage':return stage(d)
    case 'goal':return goal(panel)
  }
}
