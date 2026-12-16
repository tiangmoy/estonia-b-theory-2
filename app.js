const SECTIONS=[
 {key:'basics',title:'Road users, terms & driver duties',emoji:'📘'},
 {key:'signs',title:'Road signs',emoji:'🛑'},
 {key:'markings_lights',title:'Road markings & traffic lights',emoji:'🚦'},
 {key:'junctions',title:'Junctions & right of way',emoji:'🔀'},
 {key:'speed_lanes',title:'Speed, lanes & overtaking',emoji:'🏎️'},
 {key:'stopping_special_roads',title:'Stopping, parking, motorways & level crossings',emoji:'🅿️'},
 {key:'vulnerable_users',title:'Pedestrians, cyclists & public transport',emoji:'🚶'},
 {key:'safety',title:'Traffic safety & hazard awareness',emoji:'⚠️'},
 {key:'vehicle_licence',title:'Vehicle, equipment & driving licence',emoji:'🔧'},
 {key:'accidents_liability',title:'Accidents, first aid & penalties',emoji:'🚑'},
];
const SIGN_INFO={
 stop:['Stop','Stop completely at the stop line (or before the junction) and give way.'],
 give_way:['Give way','Give way to vehicles on the road you are entering or crossing.'],
 priority_road:['Priority road','You have priority at the junctions on this road.'],
 end_priority_road:['End of priority road','Your priority ends. Normal junction rules apply.'],
 priority_over_oncoming:['Priority over oncoming traffic','On a narrow section, oncoming drivers must give way to you.'],
 give_way_oncoming:['Give way to oncoming traffic','On a narrow section, you must let oncoming traffic pass first.'],
 no_entry:['No entry','No vehicles may enter from this side.'],
 no_vehicles:['No vehicles','No vehicles may enter in either direction.'],
 no_overtaking:['No overtaking','Overtaking other motor vehicles is forbidden from the sign onwards.'],
 end_no_overtaking:['End of no overtaking','The overtaking ban ends.'],
 speed_30:['Speed limit 30','Maximum speed 30 km/h.'],speed_50:['Speed limit 50','Maximum speed 50 km/h.'],speed_70:['Speed limit 70','Maximum speed 70 km/h.'],speed_90:['Speed limit 90','Maximum speed 90 km/h.'],
 end_speed_limit:['End of speed limit','The limit shown ends. General limits apply again.'],
 no_stopping:['No stopping','Stopping and parking are both forbidden.'],
 no_parking:['No parking','Parking is forbidden. Short stops (e.g. to let passengers out) are allowed.'],
 roundabout_mandatory:['Roundabout','Drive around the roundabout in the direction of the arrows.'],
 one_way:['One-way road','Traffic on this road goes in one direction only.'],
 pedestrian_crossing_info:['Pedestrian crossing','Marks the location of a pedestrian crossing.'],
 parking_info:['Parking','Parking place or area.'],
 children_warning:['Children','Warning: children may be on or near the road (school, playground).'],
 pedestrian_crossing_warning:['Pedestrian crossing ahead','Warning: a pedestrian crossing is ahead.'],
 junction_equal_warning:['Junction of equal roads','Warning: junction ahead where the right-hand rule applies.'],
 bend_right_warning:['Dangerous bend to the right','Warning: sharp bend ahead.'],
 railway_no_barrier_warning:['Level crossing without barriers','Warning: railway crossing ahead with no barrier.'],
 level_crossing_cross:["St Andrew's cross","Placed right at a level crossing. Give way to trains."],
 motorway:['Motorway','Start of a motorway with special rules.'],end_motorway:['End of motorway','Motorway rules end.'],
 residential_zone:['Calm traffic area (õueala)','Pedestrians and vehicles share the road. Max 20 km/h, and at walking speed close to pedestrians.'],
 end_residential_zone:['End of calm traffic area','The calm traffic area ends. When you leave it, give way to traffic on the road you enter.'],
 keep_right:['Keep right','Pass the obstacle on the right side.'],ahead_only:['Ahead only','Drive straight ahead only.'],
 no_left_turn:['No left turn','Turning left is forbidden.'],no_u_turn:['No U-turn','U-turns are forbidden.'],
 slippery_road_warning:['Slippery road','Warning: the road may be slippery.'],roadworks_warning:['Roadworks','Warning: roadworks ahead.'],
 two_way_traffic_warning:['Two-way traffic','Warning: two-way traffic ahead.'],bus_stop:['Bus stop','Public transport stop.']
};
const $=s=>document.querySelector(s);const app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let Q=[],LESSONS={},BY={};
const P=JSON.parse(localStorage.getItem('ebt2-progress')||'{}');
const saveP=()=>localStorage.setItem('ebt2-progress',JSON.stringify(P));
const mark=(id,ok)=>{const p=P[id]||(P[id]={c:0,w:0});ok?p.c++:p.w++;p.last=ok?1:0;saveP()};
const mastered=qs=>qs.filter(q=>P[q.id]&&P[q.id].last===1).length;
const signSvg=k=>k&&SIGNS[k]?SIGNS[k]:'';

async function load(){
  await Promise.all(SECTIONS.map(async s=>{
    try{const q=await (await fetch(`data/questions/${s.key}.json`)).json();BY[s.key]=q;Q.push(...q)}catch(e){BY[s.key]=[]}
    try{LESSONS[s.key]=await (await fetch(`data/lessons/${s.key}.json`)).json()}catch(e){}
  }));
  route();
}
window.addEventListener('hashchange',route);
let timerInt=null;
function route(){
  clearInterval(timerInt);window.onkeydown=null;
  const [ ,view,arg]=(location.hash||'#/').split('/');
  window.scrollTo(0,0);
  if(view==='learn')return lesson(arg);
  if(view==='practice')return practice(arg);
  if(view==='exam')return examStart();
  if(view==='signs')return signsPage();
  home();
}
function home(){
  const seen=Object.keys(P).length,ok=Object.values(P).filter(p=>p.last===1).length,weak=Q.filter(q=>P[q.id]&&P[q.id].last===0).length;
  app.innerHTML=`<section class="hero"><h1>Estonia category B theory: Bank 2 🇪🇪</h1><p class="muted">500 new questions, none repeated from Bank 1, with 150 on traffic safety. <a href="https://tiangmoy.github.io/estonia-b-theory/">Bank 1 is here.</a></p>
   <div class="muted">${Q.length} practice questions in ${SECTIONS.length} sections. Every answer comes with an explanation. Read the short lesson, practise, then try the mock exam in the real format: 40 questions, 30 minutes, at most 5 mistakes and at most 1 in traffic safety.</div>
   <div class="stats"><div class="stat"><b>${seen}</b><span class="muted">answered</span></div><div class="stat"><b>${ok}</b><span class="muted">got right last time</span></div><div class="stat"><b>${weak}</b><span class="muted">to review</span></div></div>
   <div class="btns"><a class="btn" href="#/practice/all">▶ Practise everything</a>${weak?`<a class="btn sec" href="#/practice/weak">🔁 Review my mistakes (${weak})</a>`:''}<a class="btn sec" href="#/exam">📝 Mock exam</a><a class="btn sec" href="#/signs">🛑 Sign guide</a></div></section>
   <h2>Sections</h2><div class="grid">${SECTIONS.map(s=>{const qs=BY[s.key]||[];const m=mastered(qs);const pct=qs.length?Math.round(m/qs.length*100):0;
   return `<div class="sec-card"><div class="em">${s.emoji}</div><h3>${esc(s.title)}</h3><div class="muted" style="font-size:13.5px">${qs.length} questions · ${m} mastered${s.key==='safety'?' · <span class="badge safe">strict exam category</span>':''}</div><div class="bar"><i style="width:${pct}%"></i></div>
   <div class="row"><a class="btn sec" href="#/learn/${s.key}">📖 Learn</a><a class="btn" href="#/practice/${s.key}">✏️ Practise</a></div></div>`}).join('')}</div>`;
}
function lesson(key){
  const L=LESSONS[key],s=SECTIONS.find(x=>x.key===key);if(!L||!s)return home();
  app.innerHTML=`<div class="lesson"><a href="#/" class="muted">← All sections</a><h1>${L.emoji||s.emoji} ${esc(L.title||s.title)}</h1><p>${esc(L.intro||'')}</p>
   ${(L.topics||[]).map(t=>`<div class="topic"><h3>${esc(t.heading)}</h3><ul>${(t.points||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${t.tip?`<div class="tip">💡 ${esc(t.tip)}</div>`:''}</div>`).join('')}
   ${(L.numbers||[]).length?`<h2>Numbers to remember</h2><div class="nums">${L.numbers.map(n=>`<div class="num"><b>${esc(n.value)}</b>${esc(n.label)}</div>`).join('')}</div>`:''}
   ${(L.commonMistakes||[]).length?`<h2>Common traps ⚠️</h2><ul class="mistakes">${L.commonMistakes.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:''}
   <div class="btns"><a class="btn" href="#/practice/${key}">✏️ Practise ${(BY[key]||[]).length} questions</a><a class="btn sec" href="#/">Back</a></div></div>`;
}
function renderQ(q,state){ // state:{order,picked,mode}
  const letters='ABCD';
  return `${q.sign?`<div>${signSvg(q.sign)}</div>`:''}<div class="qtext">${esc(q.q)}</div><div class="opts">${state.order.map((oi,i)=>{
    let cls='';if(state.revealed){if(oi===q.answer)cls='right';else if(oi===state.picked)cls='wrong'}else if(oi===state.picked)cls='picked';
    return `<button class="opt ${cls}" data-o="${oi}" ${state.revealed?'disabled':''}><span class="k">${letters[i]}</span><span>${esc(q.options[oi])}</span></button>`}).join('')}</div>
   ${state.revealed?`<div class="explain ${state.picked===q.answer?'good':'badx'}"><h4>${state.picked===q.answer?'✅ Correct!':state.picked==null?'⏱ Not answered':'❌ Not quite'}</h4>${state.picked!==q.answer?`<div><b>Right answer:</b> ${esc(q.options[q.answer])}</div>`:''}<div style="margin-top:6px">${esc(q.explanation)}</div><div class="ref">📚 ${esc(q.ref||'')}</div></div>`:''}`;
}
function practice(key){
  let pool,title;
  if(key==='all'){pool=Q;title='All sections'}
  else if(key==='weak'){pool=Q.filter(q=>P[q.id]&&P[q.id].last===0);title='Review my mistakes'}
  else{pool=BY[key]||[];title=(SECTIONS.find(s=>s.key===key)||{}).title}
  if(!pool.length){app.innerHTML=`<p>No questions here yet. <a href="#/">Back</a></p>`;return}
  // unseen & wrong first, then the rest
  const pri=q=>!P[q.id]?0:P[q.id].last===0?1:2;
  const list=shuffle(pool).sort((a,b)=>pri(a)-pri(b));
  let i=0,right=0,done=0,st;
  const next=()=>{st={order:shuffle(list[i].options.map((_,k)=>k)),picked:null,revealed:false};draw()};
  const draw=()=>{const q=list[i];
    app.innerHTML=`<a href="#/" class="muted">← Home</a><h2 style="margin-top:8px">${esc(title)}</h2><div class="qwrap"><div class="qhead"><span>Question ${i+1} / ${list.length} ${q.safety?'<span class="badge safe">traffic safety</span>':''}</span><span>Score: <b>${right}/${done}</b></span></div><div class="bar" style="margin-bottom:12px"><i style="width:${(i)/list.length*100}%;background:var(--acc)"></i></div>${renderQ(q,st)}
    <div class="qnav"><span></span>${st.revealed?`<button class="btn" id="nx">${i+1<list.length?'Next →':'Finish'}</button>`:''}</div></div>`;
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.o));
    const nx=$('#nx');if(nx){nx.onclick=go;nx.focus()}
  };
  const pick=o=>{if(st.revealed)return;st.picked=o;st.revealed=true;done++;const ok=o===list[i].answer;if(ok)right++;mark(list[i].id,ok);draw()};
  const go=()=>{if(i+1<list.length){i++;next();window.scrollTo(0,0)}else{app.innerHTML=`<div class="result ${right/done>=.875?'pass':'fail'}"><div class="big">${right} / ${done}</div><p>${right/done>=.875?'Great work! That would be a pass rate on the real exam.':'Keep going. Review your mistakes and try again.'}</p><div class="btns" style="justify-content:center"><a class="btn" href="#/practice/weak">🔁 Review mistakes</a><a class="btn sec" href="#/">Home</a></div></div>`}};
  window.onkeydown=e=>{if(!st)return;if(!st.revealed&&/^[1-4a-dA-D]$/.test(e.key)){const n=isNaN(e.key)?'abcd'.indexOf(e.key.toLowerCase()):+e.key-1;if(st.order[n]!=null)pick(st.order[n])}else if(st.revealed&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go()}};
  next();
}
function examStart(){
  app.innerHTML=`<div class="qwrap"><h1>📝 Mock exam</h1><p>This copies the real Transpordiamet category B theory test:</p><ul><li><b>40 questions</b>, <b>10</b> of them on traffic safety</li><li><b>30 minutes</b></li><li>You pass with <b>at most 5 mistakes</b>, and <b>at most 1</b> of them in traffic safety</li><li>Unanswered questions count as wrong. You see the answers and explanations at the end.</li></ul><div class="btns"><button class="btn" id="go">Start exam</button><a class="btn sec" href="#/">Back</a></div></div>`;
  $('#go').onclick=exam;
}
function exam(){
  const safety=shuffle(BY.safety||[]).slice(0,10);
  const others=SECTIONS.filter(s=>s.key!=='safety');let rest=[];
  others.forEach(s=>rest.push(...shuffle(BY[s.key]||[]).slice(0,4)));
  rest=shuffle(rest).slice(0,40-safety.length);
  const list=shuffle([...safety,...rest]);
  const st=list.map(q=>({order:shuffle(q.options.map((_,k)=>k)),picked:null,revealed:false}));
  let i=0,end=Date.now()+30*60*1000,finished=false;
  const draw=()=>{const q=list[i];
    app.innerHTML=`<div class="qwrap"><div class="qhead"><span>Question ${i+1} / ${list.length}</span><span class="timer" id="tm"></span></div>${renderQ(q,st[i])}
    <div class="qnav"><button class="btn sec" id="pv" ${i?'':'disabled'}>← Back</button><button class="btn" id="nx">${i+1<list.length?'Next →':'Review'}</button></div>
    <div class="pgrid">${list.map((_,k)=>`<button data-k="${k}" class="${st[k].picked!=null?'ans':''} ${k===i?'cur':''}">${k+1}</button>`).join('')}</div>
    <div style="text-align:right"><button class="btn ok" id="sb">Submit exam</button></div></div>`;
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{st[i].picked=+b.dataset.o;draw()});
    app.querySelectorAll('.pgrid button').forEach(b=>b.onclick=()=>{i=+b.dataset.k;draw()});
    $('#pv').onclick=()=>{if(i){i--;draw()}};$('#nx').onclick=()=>{if(i+1<list.length){i++;draw()}};
    $('#sb').onclick=()=>{const un=st.filter(s=>s.picked==null).length;if(!un||confirm(`${un} question(s) unanswered. Submit anyway?`))finish()};
    tick();
  };
  const tick=()=>{const left=Math.max(0,end-Date.now());const el=$('#tm');if(el){el.textContent='⏱ '+String(left/60000|0).padStart(2,'0')+':'+String((left/1000|0)%60).padStart(2,'0');el.classList.toggle('low',left<180000)}if(!left&&!finished)finish()};
  timerInt=setInterval(tick,1000);
  window.onkeydown=e=>{if(finished)return;if(/^[1-4]$/.test(e.key)&&st[i].order[+e.key-1]!=null){st[i].picked=st[i].order[+e.key-1];draw()}else if(e.key==='ArrowRight'&&i+1<list.length){i++;draw()}else if(e.key==='ArrowLeft'&&i){i--;draw()}};
  const finish=()=>{finished=true;clearInterval(timerInt);window.onkeydown=null;
    let wrong=0,swrong=0;list.forEach((q,k)=>{const ok=st[k].picked===q.answer;if(!ok){wrong++;if(q.safety)swrong++}if(st[k].picked!=null)mark(q.id,ok);st[k].revealed=true});
    const pass=wrong<=5&&swrong<=1;
    app.innerHTML=`<div class="result ${pass?'pass':'fail'}"><div class="big">${pass?'PASSED ✅':'FAILED ❌'}</div><p><b>${40-wrong}/40</b> correct · ${wrong} mistake(s) (max 5) · ${swrong} in traffic safety (max 1)</p>${!pass&&wrong<=5?'<p class="muted">You had too many traffic-safety mistakes. On the real exam that alone means a fail.</p>':''}<div class="btns" style="justify-content:center"><button class="btn" id="again">Try another exam</button><a class="btn sec" href="#/practice/weak">🔁 Review mistakes</a><a class="btn sec" href="#/">Home</a></div></div>
    <div class="review"><h2>Review</h2>${list.map((q,k)=>{const ok=st[k].picked===q.answer;return `<details ${ok?'':'open'}><summary class="${ok?'r':'w'}">${ok?'✅':'❌'} ${k+1}. ${esc(q.q)}${q.safety?' <span class="badge safe">safety</span>':''}</summary>${renderQ(q,st[k])}</details>`}).join('')}</div>`;
    $('#again').onclick=exam;window.scrollTo(0,0)};
  draw();
}
function signsPage(){
  const used={};Q.forEach(q=>{if(q.sign)used[q.sign]=(used[q.sign]||0)+1});
  app.innerHTML=`<a href="#/" class="muted">← Home</a><h1>🛑 Sign guide</h1><p class="muted">The signs used in the questions. Shapes and colours give you a clue: triangles warn, red circles forbid, blue circles order, and blue squares inform. The drawings are simplified.</p>
   <div class="signs-grid">${Object.keys(SIGN_INFO).map(k=>`<div class="s">${signSvg(k)}<b>${esc(SIGN_INFO[k][0])}</b><small>${esc(SIGN_INFO[k][1])}</small></div>`).join('')}</div>
   <div class="btns"><a class="btn" href="#/practice/signs">✏️ Practise sign questions</a></div>`;
}
$('#resetBtn').onclick=()=>{if(confirm('Delete all your progress on this device?')){localStorage.removeItem('ebt2-progress');location.reload()}};
load();
