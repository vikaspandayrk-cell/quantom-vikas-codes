'use strict';
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paths={
 terminal:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zM6 9l3 3-3 3m6 0h5',
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 map:'M6 14a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm12-12a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM10 18h8a3 3 0 0 0 0-6H6a3 3 0 1 1 0-6h8',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
 cal:'M3 7q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2z M3 10h18M7 3v4m10-4v4M8 14h1m4 0h1m-6 3h1',
 test:'M9 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6',
 bag:'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm4 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12q10 4 20 0m-10 1v3',
 save:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
 settings:'M3 6h5m4 0h9M3 18h10m4 0h4M10 4a2 2 0 1 0 .01 0m5 12a2 2 0 1 0 .01 0M3 12h12m4 0h2m-4-2a2 2 0 1 0 .01 0',
 search:'M10.5 3a7.5 7.5 0 1 0 .01 0M16 16l5 5',moon:'M20 15A9 9 0 0 1 9 3a9.3 9.3 0 1 0 11 12Z',
 sun:'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 menu:'M3 6h18M3 12h18M3 18h18',go:'m9 6 6 6-6 6',check:'m5 12 5 5L20 6',close:'M6 6l12 12M6 18 18 6',
 play:'M6 4v16l14-8z',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',fire:'M12 22C1 22 1 10 9 6c-1 4 2 5 2 5 3-3 3-6 1-9 10 5 13 20 0 20ZM12 22q-6-2 0-8 6 6 0 8',
 cup:'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 1 1 0 6h-2M6 2q-1 1 0 2t0 2m4-4q-1 1 0 2t0 2m4-4q-1 1 0 2t0 2',
 sort:'M5 4h5M5 9h9M5 14h13M5 19h16',math:'M3 7h7M6.5 3.5v7M14 7h7M4 15l5 5m0-5-5 5m10-4h7m-7 4h7',
 hash:'M4 9h16M3 15h16M10 3 6 21m12-18-4 18',target:'M12 3a9 9 0 1 0 0.01 0M12 7a5 5 0 1 0 .01 0M12 12l9-9M17 7V3m0 4h4',
 bars:'M4 20v-6m8 6V4m8 16V9',layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 note:'M5 3h14v14l-4 4H5zM8 8h8m-8 4h5m2 9v-4h4',calc:'M4 2h16v20H4zM8 6h8v3H8zM8 13h1m3 0h1m3 0h.1M8 17h1m3 0h1m3 0h.1',
};
function icon(k){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]||paths.layers}"/></svg>`}
const pad=n=>String(n).padStart(2,'0'), localDay=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
function offset(n){let d=new Date();d.setDate(d.getDate()+n);return d}
const nav=[['home','Dashboard','home'],['roadmap','DSA roadmap','map'],['practice','Practice','code'],['compiler','Java compiler','terminal'],['plan','Study plan','cal'],['tests','Test center','test'],['core','Core CS','layers'],['aptitude','Aptitude','calc'],['interview','Interview prep','bag'],['saved','Saved items','save']];
const key='looplane-data-v1',initial=()=>({name:'Learner',done:{},stars:{},notes:{},drafts:{},logs:{},tests:[],minutes:120,theme:'light',active:null});
let s=initial(),volatile=false;
try{Object.assign(s,JSON.parse(localStorage.getItem(key)||'{}'))}catch{volatile=true}
let toastTimer;
function toast(msg){$('notice').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('notice').textContent='',3200)}
function save(study=false){
 if(study)s.logs[localDay()]=true;
 try{localStorage.setItem(key,JSON.stringify(s));volatile=false}catch{volatile=true;toast('Storage unavailable. Export a backup in Settings.')}
}
const modules=Object.fromEntries(MODULES.map(m=>[m[0],m[1]])), patterns=PROBLEMS.filter(x=>x.kind==='Pattern');
const items=[...LESSONS.map(x=>({id:'d'+x.day,title:x.title,group:'Day '+x.day,href:'lesson/'+x.day})),...PROBLEMS.map(x=>({id:x.id,title:x.title,group:modules[x.module],href:'problem/'+x.id})),...CORE.map(x=>({id:x.id,title:x.title,group:x.topic,href:'read/'+x.id}))];
const itemMap=Object.fromEntries(items.map(i=>[i.id,i]));
const count=arr=>arr.filter(x=>s.done[x.id||'d'+x.day]).length;
function btn(label,fn,cls='',ico=''){return `<button class="${cls}" onclick="${fn}">${ico?icon(ico):''}${label}</button>`}
function link(label,to,cls='link',ico=''){return `<a class="btn ${cls}" href="#${to}">${ico?icon(ico):''}${label}</a>`}
const ib=(label,fn,ico,cls='')=>`<button class="iconbtn ${cls}" title="${label}" aria-label="${label}" onclick="${fn}">${icon(ico)}</button>`;
const star=id=>ib(s.stars[id]?'Remove bookmark':'Bookmark',`toggle('stars','${id}')`,'save',s.stars[id]?'saved':'');
function mark(id,mini=false){return mini?`<button title="Toggle complete" aria-label="Complete ${esc(itemMap[id].title)}" aria-pressed="${!!s.done[id]}" class="check ${s.done[id]?'checked':''}" onclick="toggle('done','${id}')">${s.done[id]?icon('check'):''}</button>`:btn(s.done[id]?'Completed':'Mark complete',`toggle('done','${id}')`,s.done[id]?'good':'primary','check')}
function toggle(field,id){s[field][id]=!s[field][id];save(field==='done'&&s[field][id]);if(['problem','lesson','read'].includes(route)){
 let header=$('itemactions');header.innerHTML=actions(id)
}else render(false);toast(field==='stars'?(s.stars[id]?'Bookmark saved':'Bookmark removed'):(s.done[id]?'Progress saved':'Marked incomplete'))}
const actions=id=>star(id)+mark(id);
function notes(id){return `<section class="card"><h2>My notes</h2><textarea class="note" aria-label="My notes" oninput="s.notes['${id}']=this.value;save()" placeholder="Write a dry run, a doubt or a revision tip…">${esc(s.notes[id])}</textarea><small>Saved in this browser</small></section>`}
const track=(n,d)=>`<span class="track"><i style="width:${d?n*100/d:0}%"></i></span>`;
const square=(ico,n=0)=>`<span class="square c${n%6}">${icon(ico)}</span>`;
const icons=['cup','math','sort','home','hash','search','code','map','layers','hash','target','layers','bars','map','map','sort','map','home','code'];
const tag=l=>`<span class="tag ${l}">${l}</span>`;
const blank=t=>`<div class="inset muted">${t}</div>`;
function menu(show){document.body.classList.toggle('open',show)}
$('sidebar').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
function theme(){s.theme=s.theme==='dark'?'light':'dark';save();document.documentElement.classList.toggle('dark',s.theme==='dark');$('theme').innerHTML=icon(s.theme==='dark'?'sun':'moon')}
let route,arg,sub,timer;
function render(fresh=true){
 if(busy)stopJob();
 clearInterval(timer);menu(false);
 if(fresh){window.scrollTo(0,0);$('modal').close()}
 ;[route,arg,sub]=location.hash.slice(1).split('/');if(!route||route==='main')route='home';
 const section=({lesson:'roadmap',problem:'practice',read:CORE.find(x=>x.id===arg)?.topic.includes('Interview')?'interview':'core',quiz:'tests',result:'tests'})[route]||route;
 const title=nav.find(x=>x[0]===section)?.[1]||'Settings';
 let who=esc(s.name.split(' ')[0]);document.title=(route==='home'?'Dashboard':title)+' · Quantom Vikas Codes';
 document.documentElement.classList.toggle('dark',s.theme==='dark');
 $('sidebar').innerHTML=`<a class="brand" href="#home"><svg viewBox="0 0 36 36"><path d="M12 27H9a8 8 0 0 1 0-16h4l10 16h4a8 8 0 0 0 0-16h-3M13 27l10-16" stroke-width="4.4"/></svg><span>Quantom<span class="brandline">Vikas Codes</span></span></a>
 <nav class="nav">${nav.map(([u,t,i],j)=>(j===6?'<div class="navlabel">Placement prep</div>':j===9?'<div class="navlabel">Library</div>':'')+`<a href="#${u}" class="navlink ${u===section?'active':''}">${icon(i)}${t}</a>`).join('')}</nav>
 <div class="navend"><a href="#settings" class="navlink ${section==='settings'?'active':''}">${icon('settings')}Settings</a><a href="#settings" class="identity"><span class="avatar">${esc(s.name[0].toUpperCase())}</span><span class="grow">${who}<small>MCA · Java</small></span>${icon('go')}</a></div>`;
 $('header').innerHTML=`<div class="row">${ib('Menu','menu(true)','menu','mobile')}<div><a href="#home" class="compactbrand">Quantom Vikas Codes</a><h1>${route==='home'?(count(LESSONS)?'Welcome back, ':'Welcome, ')+who+'!':title}</h1><div class="date">${icon('cal')}${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div></div>
 <div class="headtools"><button aria-label="Search" class="searchbar" onclick="search()">${icon('search')}<span>Search topics, problems</span><kbd>/</kbd></button><button id="theme" class="iconbtn" aria-label="Switch theme" onclick="theme()">${icon(s.theme==='dark'?'sun':'moon')}</button></div>`;
 const views={home,roadmap,practice,problem,compiler:compilerPage,plan,lesson,tests,quiz,result,core:library,read,aptitude,interview:library,saved,settings};
 const view=Object.hasOwn(views,route)?views[route]:home;
 $('page').innerHTML=(volatile?blank('Storage is unavailable. Progress lives in this tab only.'):'')+(view()||blank('This item is unavailable. '+link('Dashboard','home')));
 numberLines();paint($('scene'));if($('rows'))filterProblems();if($('clock')){tick();timer=setInterval(tick,1000)}
}
function nextLesson(){if(s.last&&!s.done["d"+s.last]&&LESSONS[s.last-1])return LESSONS[s.last-1];return LESSONS.find(x=>!s.done['d'+x.day])||LESSONS[29]}
function pathTile(m,i){
 let [id,title,desc,days]=m,ls=LESSONS.filter(x=>x.module===id),n=count(ls);
 return `<a class="tile" href="#lesson/${(ls.find(x=>!s.done['d'+x.day])||ls[0]).day}">${square(icons[i],i+1)}<span class="grow"><b>${title}</b><small>Day ${days} · ${ls.length} lesson${ls.length===1?'':'s'}</small></span><span class="mini"><span class="progresslabel">${n} / ${ls.length}</span>${track(n,ls.length)}</span>${icon('go')}</a>`
}
function home(){
 const l=nextLesson(),pct=count(PROBLEMS)*100/PROBLEMS.length,completed=count(LESSONS);
 let start=-(new Date().getDay()+6)%7,streak=0,ago=s.logs[localDay()]?0:1;
 while(s.logs[localDay(offset(-ago-streak))])streak++;
 let idx=Math.min(MODULES.length-5,Math.max(0,MODULES.findIndex(m=>m[0]===l.module)));if(l.day===30)idx=MODULES.length-5;
 const p=patterns.find(x=>x.module===l.module&&!s.done[x.id])||patterns.find(x=>!s.done[x.id])||patterns[0];
 return `<div class="columns home"><div class="stack"><section class="hero"><canvas id="scene" aria-hidden="true"></canvas><div class="copy"><div class="eyebrow">${icon('book')} Day ${pad(l.day)} of 30</div><h2>${l.title}</h2><p>${l.minutes} min · ${l.day<8?'Beginner':l.day<21?'Intermediate':'Advanced'}</p>${link(completed===30?'Review lesson':completed||s.last?'Continue learning':'Start learning','lesson/'+l.day,'primary','play')}</div></section>
 <section class="card flat path"><div class="between inset"><h2>Learning path</h2>${link('View roadmap','roadmap')}</div>${MODULES.slice(idx,idx+5).map((m,i)=>pathTile(m,idx+i)).join('')}</section></div>
 <div class="stack sidecards"><section class="card stats"><div class="between"><h2>Problem progress</h2>${link('Practice','practice')}</div>
 <div class="overview"><div class="ring" style="--filled:${pct}%"><div><b>${count(PROBLEMS)}<span class="muted small">/${PROBLEMS.length}</span></b><small>Solved</small></div></div>
 <div class="legend">${['Easy','Medium','Hard'].map(level=>{let arr=PROBLEMS.filter(x=>x.level===level);return `<div><i></i>${level}<b>${count(arr)}<span class="muted">/${arr.length}</span></b></div>`}).join('')}</div></div>
 <div class="statend between"><span class="muted small">Lessons complete</span><b>${completed} / 30</b></div></section>
 <section class="card weekly"><div class="between"><h2>Study streak</h2><span class="flame">${icon('fire')}</span></div><div class="studyline"><b>${streak}</b>${streak===1?'day':'days'} <span class="muted small">in a row</span></div>
 <div class="dates">${Array.from({length:7},(_,i)=>{let d=offset(start+i),did=s.logs[localDay(d)];return `<span class="${start+i===0?'today':''} ${did?'studied':''}" title="${localDay(d)}${did?' · Studied':''}">${['Mo','Tu','We','Th','Fr','Sa','Su'][i]}<b>${did?icon('check'):d.getDate()}</b></span>`}).join('')}</div></section>
 <section class="card challenge"><div class="between"><h2>Next challenge</h2>${tag(p.level)}</div><h3>${p.title}</h3><p>${esc(p.task)}</p>${btn('Solve problem',`location.hash='problem/${p.id}'`,'','code')}</section>
 </div></div>`
}
function search(){
 $('modal').innerHTML=`<div class="between"><h2>Search Quantom Vikas Codes</h2>${ib('Close',"$('modal').close()",'close')}</div><input type="search" id="lookup" aria-label="Search library" placeholder="Try binary search or SQL" oninput="showMatches(this.value)"><div id="matches"></div>`;
 $('modal').showModal();$('lookup').focus();showMatches('')
}
function showMatches(v){$('matches').innerHTML=items.filter(i=>(i.title+' '+i.group).toLowerCase().includes(v.trim().toLowerCase())).slice(0,30).map(i=>`<a class="tile" onclick="$('modal').close()" href="#${i.href}"><span class="grow"><b>${i.title}</b><small>${i.group}</small></span>${icon('go')}</a>`).join('')||blank('No matching topics.')}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!$('modal').open&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();search()}if(e.key==='Escape')menu(false)});
function roadmap(){
 return `<div class="stack"><section class="card"><div class="between wrap"><h2>Java to advanced DSA</h2><a href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet" target="_blank" rel="noopener" class="small">Official A2Z sheet</a></div><p class="muted space">An independent 30-lesson plan covering the A2Z topic areas. Open any module to choose a lesson or practice set.</p></section>
 ${MODULES.map(([id,t,d,days],i)=>`<section class="card"><div class="row">${square(icons[i],i+1)}<div class="grow"><h2>${t}</h2><small>${d}</small></div></div><div class="space">${LESSONS.filter(l=>l.module===id).map(l=>dayLink(l)).join('')}</div><div class="space">${link('Practice · '+PROBLEMS.filter(p=>p.module===id).length+' problems','practice/'+id,'link','code')}</div></section>`).join('')}<section class="card">${dayLink(LESSONS[29])}</section></div>`
}
function dayLink(l,extra=''){return `<a href="#lesson/${l.day}" class="tile"><span class="tag">${s.done['d'+l.day]?icon('check'):pad(l.day)}</span><span class="grow"><b>${l.title}</b><small>${extra||l.minutes+' min · '+(s.done['d'+l.day]?'Completed':'Lesson & quiz')}</small></span>${icon('go')}</a>`}
function plan(){
 return `<div class="stack"><section class="card"><div class="between wrap"><h2>30-day study plan</h2><strong id="duration"></strong></div><input style="width:100%;padding:0;margin:22px 0 12px" aria-label="Minutes per day" type="range" value="${s.minutes}" min="30" max="240" step="15" oninput="s.minutes=Number(this.value);save();schedule()"><div class="between small muted"><span>30 min</span><span>4 hours</span></div><p id="estimate" class="space"></p></section><div id="schedule" class="card flat"></div></div>`
}
function schedule(){
 $('duration').textContent=s.minutes+' min / day';
 let plans=[],used=0;
 for(const l of LESSONS){
  let left=l.minutes,worked=0;
  while(left>0){
   if(!used)plans.push([]);
   let take=Math.min(s.minutes-used,left);plans.at(-1).push([l,take,worked]);left-=take;worked+=take;used=(used+take)%s.minutes;
  }
  used=0
 }
 $('estimate').textContent=plans.length+' study days at this pace. Each new lesson starts on its own day. Longer lessons are split into sessions. Extra time goes to practice and revision.';
 $('schedule').innerHTML=plans.map((a,i)=>{let [l,m,prev]=a[0],free=s.minutes-m;return `<div class="listitem"><span class="tag">Day ${i+1}</span><a class="titlelink grow" href="#lesson/${l.day}">${l.title}${s.done['d'+l.day]?' ✓':''}<small class="muted" style="font-weight:400">${m} min study${prev||m<l.minutes?' · Part '+(1+Math.floor(prev/s.minutes)):''}${free?' · '+Math.ceil(free*.75)+' min practice · '+Math.floor(free*.25)+' min review':''}</small></a>${link(l.day===30?'Mock test':'Practice',l.day===30?'tests':'practice/'+l.module)}</div>`}).join('')
}

function showQuiz(q,idx){
 const o=order(q,idx);
 return `<div class="card text"><h2>Quick check</h2><p>${esc(q.q)}</p>${o.map(j=>`<label class="option"><input type="radio" name="quick" value="${j}">${esc(q.options[j])}</label>`).join('')}<div class="actions space">${btn('Check answer','quick('+idx+')','primary')}<span id="feedback" role="status"></span></div></div>`
}
function order(q,seed){let n=q.options.length;return q.options.map((_,i)=>(i+seed*7+2)%n)}
function quick(i){let el=document.querySelector('input[name=quick]:checked'),q=ALL_QUIZ[i];if(!el)return toast('Select an answer first.');let ok=+el.value===q.answer;$('feedback').innerHTML=`<div class="panel ${ok?'good':'wrong'}">${ok?'Correct. ':'Review this. '+esc(q.options[q.answer])+'. '}${esc(q.why)}</div>`;save(true)}
function lesson(){
 const l=LESSONS[+arg-1];if(!l)return;let id='d'+l.day;s.last=l.day;save();
 const extra=GUIDE[l.day-1], ps=patterns.filter(p=>l.module==='all'||p.module===l.module);
 return `<div class="stack"><div class="between wrap">${link('All lessons','roadmap','link','book')}<div id="itemactions" class="actions">${actions(id)}</div></div>
 <div class="columns"><div class="stack"><article class="card text"><span class="tag">Day ${pad(l.day)} · ${l.minutes} min</span><h2 class="space">${l.title}</h2><p lang="hi">${esc(l.hindi)}</p><p>${esc(l.english)}</p>
 <h3>Worked example</h3><p>${esc(extra[0])}</p><div class="panel" id="trace">${traceCard(l.day)}</div><h3>Java snippet</h3><pre>${esc(format(l.code))}</pre><small>Lesson snippets may assume surrounding methods or variables. Practice contains complete programs.</small>
 <div class="panel"><b>Watch for this</b><p>${esc(extra[1])}</p></div><h3>Try it yourself</h3><p>${esc(l.task)}</p></article>${showQuiz(ALL_QUIZ[l.day-1],l.day-1)}
 <div class="between">${l.day>1?link('Previous day','lesson/'+(l.day-1)):'<span></span>'}${link(l.day<30?'Next lesson':'Take a mock',l.day<30?'lesson/'+(l.day+1):'tests','primary')}</div></div>
 <div class="stack"><div class="card flat"><div class="inset"><h2>Practice this topic</h2></div>${ps.slice(0,5).map(p=>`<a class="tile" href="#problem/${p.id}"><div class="grow"><b>${p.title}</b><small>${p.level} · Java</small></div>${icon('go')}</a>`).join('')}<div class="inset">${link('All problems','practice/'+l.module)}</div></div>${notes(id)}</div></div></div>`
}
let filter={text:'',topic:'',level:'',kind:'',status:'',page:1};
function select(k,title,options){return `<label class="field">${title}<select id="f${k}" onchange="filter.${k}=this.value;filter.page=1;filterProblems()"><option value="">All</option>${Object.entries(options).map(([v,t])=>`<option value="${v}" ${filter[k]===v?'selected':''}>${t}</option>`).join('')}</select></label>`}
function practice(){
 if(arg&&filter.from!==arg)filter={text:'',topic:Object.hasOwn(modules,arg)?arg:'',level:'',kind:'',status:'',page:1,from:arg};
 if(!arg&&filter.from)filter={text:'',topic:'',level:'',kind:'',status:'',page:1};
 return `<div class="stack"><section class="card"><div class="between"><h2>Java problem bank</h2>${btn('Reset filters',"filter={text:'',topic:'',level:'',kind:'',status:'',page:1,from:arg};render(false)",'link')}</div><p class="small muted" style="margin:10px 0 19px">${patterns.length} core problems and ${PROBLEMS.length-patterns.length} two-step combinations. Each includes a Java solution.</p>
 <div class="filters"><label class="field">Find a problem<input type="search" placeholder="Search problem titles" value="${esc(filter.text)}" oninput="filter.text=this.value;filter.page=1;filterProblems()"></label>${select('topic','Topic',modules)}${select('level','Difficulty',{Easy:'Easy',Medium:'Medium',Hard:'Hard'})}${select('kind','Type',{Pattern:'Core',Combo:'Combo'})}${select('status','Status',{todo:'Unsolved',done:'Solved',saved:'Saved'})}</div></section>
 <div class="card flat" id="rows"></div></div>`
}
function problemRow(p){return `<div class="listitem">${mark(p.id,true)}<a class="grow titlelink" href="#problem/${p.id}"><b>${esc(p.title)}</b><small class="muted" style="font-weight:400">${modules[p.module]} · ${p.kind==='Combo'?'Combo':'Core'}</small></a>${tag(p.level)}${star(p.id)}</div>`}
function filterProblems(){
 const f=filter,arr=PROBLEMS.filter(p=>(!f.topic||f.topic===p.module)&&(!f.level||f.level===p.level)&&(!f.kind||f.kind===p.kind)&&(!f.status||(f.status==='todo'?!s.done[p.id]:f.status==='done'?s.done[p.id]:s.stars[p.id]))&&(p.title+' '+modules[p.module]).toLowerCase().includes(f.text.trim().toLowerCase()));
 const pages=Math.ceil(arr.length/15)||1;f.page=Math.min(f.page,pages);
 $('rows').innerHTML=`<div class="between inset"><h2>${arr.length} result${arr.length===1?'':'s'}</h2><small>${count(arr)} solved</small></div>${arr.slice(15*(f.page-1),15*f.page).map(problemRow).join('')||blank('No matching problems. Try clearing a filter.')}
 <div class="between inset"><button ${f.page<=1?'disabled':''} onclick="filter.page--;filterProblems();scrollTo(0,0)">Previous</button><small>${f.page} of ${pages}</small><button ${f.page>=pages?'disabled':''} onclick="filter.page++;filterProblems();scrollTo(0,0)">Next</button></div>`
}
function format(code){
 // Insert whitespace only between Java tokens, preserving literals, comments and for headers.
 let out='',depth=0,line='',quote='',paren=0;
 const flush=()=>{if(line.trim())out+='  '.repeat(depth)+line.trim()+'\n';line=''};
 for(let i=0;i<code.length;i++){
  let c=code[i];
  if(quote){line+=c;if(c==='\\')line+=code[++i];else if(c===quote)quote='';continue}
  if(c==='"'||c==="'"){quote=c;line+=c;continue}
  if(c==='/'&&code[i+1]==='/'){let end=code.indexOf('\n',i);if(end<0)end=code.length;line+=code.slice(i,end);i=end-1;flush();continue}
  if(c==='(')paren++;if(c===')')paren--;
  if(c==='{'&&/new (int|long|boolean|String)\[\]$/.test(line)&&!code.slice(i,code.indexOf('}',i)).includes('\n')){let end=code.indexOf('}',i);if(end>i){line+=code.slice(i,end+1);i=end;continue}}
  if(c==='{'){line+=' {';flush();depth++}
  else if(c==='}'){flush();depth=Math.max(0,depth-1);line='}';if(!/[,;)}]/.test(code[i+1]||''))flush()}
  else if(c==='\n')flush();
  else{line+=c;if(c===';'&&paren===0)flush()}
 }flush();return out.trim()
}
const activeProblem=()=>PROBLEMS.find(p=>p.id===arg);
function reportSample(i){
 let p=activeProblem(),a=[p,...p.cases||[]][i];if(!a)return;
 $('runOne').textContent='Test case '+(i+1);$('sample').innerHTML=sampleBlock(a);$('reference').textContent=format(a.code);$('prediction').value='';$('comparison').textContent='';
}
const sampleBlock=p=>`<p><b>Input / setup</b></p><pre>${esc(p.input)}</pre>${p.trace?`<details><summary>Intermediate sequence</summary><code>${esc(p.trace)}</code></details>`:''}<details><summary>Expected output</summary><pre id="output">${esc(p.output===''?'(empty)':p.output)}</pre></details>`;
function prediction(){let t=$('prediction').value.trim();let out=$('output').textContent;if(!t&&out!=='(empty)')return toast('Enter your prediction.');let ok=t===out||(!t&&out==='(empty)');$('comparison').innerHTML=`<div class="panel ${ok?'good':'wrong'}">${ok?'Correct output.':'Try another trace. Expected '+esc(out)}</div>`;save(true)}
function problem(){
 let p=activeProblem();if(!p)return;const next=PROBLEMS[PROBLEMS.indexOf(p)+1];
 return `<div class="stack"><div class="between wrap">${link('Problem bank','practice'+(filter.from?'/'+filter.from:''),'link','code')}<div id="itemactions" class="actions">${actions(p.id)}</div></div>
 <div class="columns codegrid"><div class="stack"><section class="card text"><div class="wrap">${tag(p.level)}<small>${modules[p.module]} · ${p.kind==='Combo'?'Combination':'Core problem'}</small></div><h2 class="space">${esc(p.title)}</h2><p>${esc(p.task)}</p>
 <div class="between space"><h3 style="margin:0">Test cases</h3><select id="selectedCase" aria-label="Sample case" onchange="reportSample(+this.value)">${[p,...p.cases||[]].map((_,i)=>`<option value="${i}">Case ${i+1}</option>`).join('')}</select></div>
 <div id="sample">${sampleBlock(p)}</div>
 <div class="actions space"><input id="prediction" aria-label="Predicted output" placeholder="Predict the output" class="grow">${btn('Check prediction','prediction()')}</div><div id="comparison" role="status"></div>
 <details class="panel"><summary>Hint & approach</summary><p>${esc(p.hint)}</p><p>${esc(p.complexity)}</p></details>
 <details class="panel"><summary>Java solution</summary><div class="actions">${btn('Load in editor',"loadDraft('answer')")}${btn('Copy code',"copyCode()")}${btn('Download Main.java',"download('Main.java',$('reference').textContent)")}</div><pre id="reference">${esc(format(p.code))}</pre></details>
 ${p.url?`<p><a href="${p.url}" target="_blank" rel="noopener">Related LeetCode problem</a></p>`:''}</section>
${notes(p.id)}<div class="card"><h2>Related lesson</h2><div class="space">${LESSONS.filter(l=>l.module===p.module).map(l=>dayLink(l)).join('')}</div></div>${next?link('Next problem','problem/'+next.id,'primary'):''}</div>${codePanel(p)}</div></div>`
}
async function copyCode(){try{await navigator.clipboard.writeText($('reference').textContent);toast('Code copied')}catch{let r=document.createRange();r.selectNodeContents($('reference'));let sel=getSelection();sel.removeAllRanges();sel.addRange(r);toast('Code selected. Use Copy on your device.')}}
function download(name,body){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
function library(){
 const arr=CORE.filter(x=>x.topic.includes('Interview')===(route==='interview'));
 return `<div class="stack">${[...new Set(arr.map(x=>x.topic))].map(t=>`<section class="card flat"><div class="between inset"><h2>${t}</h2>${link('Topic quiz','tests/'+CORE.find(x=>x.topic===t).id)}</div>${arr.filter(x=>x.topic===t).map(x=>savedRow(itemMap[x.id])).join('')}</section>`).join('')}</div>`
}
function read(){let n=CORE.findIndex(x=>x.id===arg),c=CORE[n];if(!c)return;
 return `<div class="stack"><div class="between wrap">${link(c.topic,c.topic.includes('Interview')?'interview':'core','link','book')}<div id="itemactions" class="actions">${actions(c.id)}</div></div><div class="columns"><div class="stack"><section class="card text"><h2>${esc(c.title)}</h2><p>${esc(c.notes)}</p><div class="panel"><b>Interview practice</b><p>${esc(REVIEW[n][1])}</p></div></section>${showQuiz(ALL_QUIZ[30+n],30+n)}${CORE[n+1]?link('Next topic','read/'+CORE[n+1].id):''}</div>${notes(c.id)}</div></div>`
}
function aptitude(){return `<div class="stack"><div class="between"><h2>Quantitative & logical reasoning</h2>${link('Timed quiz','tests/apt','primary')}</div><div class="grid">${APTGUIDE.map((x,i)=>`<div class="card text"><h2>${x[0]}</h2><p>${x[1]}</p><div class="panel">${x[2]}</div></div>`).join('')}</div>${showQuiz(ALL_QUIZ[30+CORE.length+1],30+CORE.length+1)}</div>`}
function savedRow(i){return `<div class="listitem">${mark(i.id,true)}<a class="grow titlelink" href="#${i.href}"><b>${esc(i.title)}</b><small class="muted" style="font-weight:400">${esc(i.group)}</small>${s.notes[i.id]?`<small style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(s.notes[i.id].slice(0,130))}</small>`:''}</a>${star(i.id)}</div>`}
function saved(){return `<div class="stack">${[['Bookmarks','stars'],['Notes','notes'],['Completed','done']].map(([t,k])=>{let arr=items.filter(i=>s[k][i.id]);return `<div class="card flat"><div class="inset between"><h2>${t}</h2><small>${arr.length} items</small></div>${arr.map(savedRow).join('')||blank('Nothing here yet. '+link('Browse roadmap','roadmap'))}</div>`}).join('')}</div>`}

const groupList=()=>[...new Set(CORE.map(x=>x.topic))];
function sets(){
 const mixed=ALL_QUIZ.map((q,i)=>i);
 return [['mixed','Placement mock',20,20,mixed],['java','Java & DSA',15,15,mixed.slice(0,30)],['cs','Core CS',12,12,mixed.filter(i=>groupList().slice(0,4).includes(ALL_QUIZ[i].topic))],['apt','Aptitude',12,15,mixed.filter(i=>ALL_QUIZ[i].topic==='Aptitude')],...groupList().map(t=>[CORE.find(x=>x.topic===t).id,t,5,5,mixed.filter(i=>ALL_QUIZ[i].topic===t)])];
}
function tests(){
 let cards=sets();if(arg)cards.sort((a,b)=>Number(b[0]===arg)-Number(a[0]===arg));
 return `<div class="stack">${s.active?`<div class="card between wrap"><b>${esc(s.active.title)} in progress</b>${link('Resume test','quiz','primary')}</div>`:''}
 <div class="grid">${cards.map(([id,title,n,m,list],i)=>`<section class="card ${id===arg?'activebox':''}"><div class="row">${square('test',i)}<div><h3>${title}</h3><small>${Math.min(n,list.length)} questions · ${m} min</small></div></div><div class="space">${btn('Start test',`startTest('${id}')`,'primary')}</div></section>`).join('')}</div>
 <section class="card flat"><div class="inset"><h2>Attempt history</h2></div>${s.tests.map((t,i)=>`<a class="tile" href="#result/${i}"><div class="grow"><b>${esc(t.title)}</b><small>${esc(t.date)} · Review answers</small></div>${tag(t.score+' / '+t.ids.length)}${icon('go')}</a>`).join('')||blank('Submit a test to see your scores and answer explanations here.')}</section></div>`
}
function shuffle(list){let a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startTest(id){
 if(s.active&&!confirm('Replace the current unfinished test?'))return;
 let [,title,n,mins,pool]=sets().find(x=>x[0]===id);
 let ids=shuffle(pool).slice(0,n);
 if(id==='mixed'){let groups=sets();ids=shuffle([...shuffle(groups[1][4]).slice(0,7),...shuffle(groups[2][4]).slice(0,6),...shuffle(groups[3][4]).slice(0,5),...shuffle(groups.at(-1)[4]).slice(0,2)])}
 s.active={title,ids,ans:{},pos:0,deadline:Date.now()+mins*60000,seed:Math.floor(Math.random()*100)};save();location.hash='quiz'
}
function move(n){s.active.pos=n;save();render(false)}
function tick(){if(!s.active||!$('clock'))return;let left=Math.max(0,Math.ceil((s.active.deadline-Date.now())/1000));$('clock').textContent=pad(Math.floor(left/60))+':'+pad(left%60);if(!left)finish(true)}
function quiz(){
 let a=s.active;if(!a)return blank('No active test. '+link('Choose a test','tests'));
 let q=ALL_QUIZ[a.ids[a.pos]];
 return `<div class="stack"><div class="card"><div class="between"><h2>${esc(a.title)}</h2><strong id="clock" class="tag"></strong></div>
 <div class="pills space">${a.ids.map((_,i)=>btn(i+1,'move('+i+')',(i===a.pos?'selected ':'')+(i in a.ans?'good':''))).join('')}</div></div>
 <div class="card text"><small>Question ${a.pos+1} / ${a.ids.length} · ${esc(q.topic)}</small><h2 class="space">${esc(q.q)}</h2>
 ${order(q,a.pos+a.seed).map(j=>`<label class="option"><input type="radio" name="answer" ${a.ans[a.pos]===j?'checked':''} onchange="s.active.ans[${a.pos}]=${j};save();render(false)">${esc(q.options[j])}</label>`).join('')}
 <div class="between wrap space"><div class="actions">${a.pos?btn('Previous','move('+(a.pos-1)+')'):''}${a.pos<a.ids.length-1?btn('Next','move('+(a.pos+1)+')','primary'):''}</div>${btn('Submit test','finish(false)',a.pos===a.ids.length-1?'primary':'')}</div></div></div>`
}
function finish(expired){
 let a=s.active;if(!a)return;
 let skipped=a.ids.length-Object.keys(a.ans).length;
 if(!expired&&skipped&&!confirm('Submit with '+skipped+' unanswered?'))return;
 clearInterval(timer);a.score=a.ids.filter((v,i)=>ALL_QUIZ[v].answer===a.ans[i]).length;a.date=localDay();a.expired=expired;
 s.tests.unshift(a);s.active=null;save(true);location.hash='result/0'
}
function result(){
 let a=s.tests[Number(arg)];if(!a)return;
 let wrong=[...new Set(a.ids.filter((v,i)=>ALL_QUIZ[v].answer!==a.ans[i]).map(v=>ALL_QUIZ[v].topic))];
 return `<div class="stack"><section class="card text"><div class="between"><h2>${esc(a.title)}</h2>${link('All tests','tests')}</div><h2 class="space">${a.score} / ${a.ids.length} · ${Math.round(a.score*100/a.ids.length)}%</h2><p>${a.expired?'Time expired. ':''}${wrong.length?'Review '+esc(wrong.join(', ')):'Every answer is correct.'}</p></section>
 ${a.ids.map((v,i)=>{let q=ALL_QUIZ[v],j=a.ans[i],ok=j===q.answer;return `<article class="card text"><small>${esc(q.topic)}</small><h3>${i+1}. ${esc(q.q)}</h3><div class="panel ${ok?'good':'wrong'}">Your answer · ${esc(q.options[j]??'Skipped')}</div>${ok?'':`<p>Correct answer · ${esc(q.options[q.answer])}</p>`}<p>${esc(q.why)}</p></article>`}).join('')}</div>`
}
function settings(){return `<div class="stack"><section class="card text"><h2>Profile</h2><div class="actions space"><input id="name" maxlength="24" class="grow" aria-label="Display name" value="${esc(s.name)}">${btn('Save name',"s.name=$('name').value.trim()||'Student';save();render(false);toast('Profile updated')",'primary')}</div><p>${link('Adjust daily study time','plan')}</p></section>
 <section class="card text"><h2>Progress backup</h2><p>Activity, notes, drafts and scores stay in this browser on this site. Export before clearing browser data or moving to GitHub Pages. Keep the backup private.</p>
 <div class="actions space">${btn('Export JSON',`download('quantom-vikas-codes-backup.json',JSON.stringify(s,null,2))`,'primary')}${btn('Import JSON',`$('backup').click()`)}<input type="file" id="backup" accept="application/json" hidden onchange="restore(this.files[0])"></div></section>
 <section class="card text"><h2>About Quantom Vikas Codes</h2><p>Independent bilingual preparation for Java interviews. All original lessons and exercises are open. The A2Z sheet is a topic reference. Related problem links are optional and can have their own account requirements.</p><p>Daily activity counts when you complete an item, check an answer or finish a test. Completion is self-reported.</p></section></div>`}
async function restore(f){
 if(!f)return;
 try{
  const b=JSON.parse(await f.text());
  if(!b||typeof b.name!=='string'||!b.name.trim()||!Number.isInteger(b.minutes)||b.minutes<30||b.minutes>240||!Array.isArray(b.tests))throw Error();
  const n=initial();n.name=b.name.trim().slice(0,24);n.minutes=b.minutes;n.theme=b.theme==='dark'?'dark':'light';
  if(Array.isArray(b.labCases)&&b.labCases.length&&b.labCases.length<=20&&b.labCases.every(t=>typeof t.input==='string'&&typeof t.output==='string'))n.labCases=b.labCases.map(t=>({input:t.input,output:t.output}));
  n.stdin={};for(const [id,v] of Object.entries(b.stdin||{}))if(id==='lab'||Object.hasOwn(itemMap,id))n.stdin[id]=String(v);
  for(const k of ['stars','done','drafts','notes','logs']){
   if(!b[k]||typeof b[k]!=='object')throw Error();
   for(const [id,v] of Object.entries(b[k]))if(k==='logs'?/^\d{4}-\d\d-\d\d$/.test(id):(Object.hasOwn(itemMap,id)||(k==='drafts'&&id==='lab')))n[k][id]=['notes','drafts'].includes(k)?String(v):!!v;
  }
  for(const t of b.tests){
   if(!Array.isArray(t.ids)||!t.ids.length||!t.ids.every(i=>Number.isInteger(i)&&ALL_QUIZ[i])||!t.ans||!Number.isInteger(t.score)||typeof t.title!=='string')throw Error();
   n.tests.push(t)
  }
  if(confirm('Replace local progress with this backup? Unfinished tests will close.')){s=n;save();render(false);toast('Progress imported')}
 }catch{toast('Choose a valid Quantom Vikas Codes JSON backup.')}
}
function router(){
 if(s.active&&s.active.deadline<=Date.now()){finish(true);if(location.hash!=='#result/0')return}
 render();if(route==='plan')schedule()
}
window.addEventListener('hashchange',router);
router();

function traceCard(day,i=0){
 const steps=TRACES[day-1],[current,reason]=steps[i].split('|');
 return '<div class="between"><b>Step-by-step dry run</b><small>'+ (i+1)+' / '+steps.length+'</small></div>'+
 '<pre style="margin:14px 0">'+esc(current)+'</pre><div lang="hi" aria-live="polite">'+esc(reason)+'</div><div class="between space">'+
 '<button '+(i===0?'disabled':'')+' onclick="stepTrace('+day+','+(i-1)+')">Previous</button>'+
 btn(i===steps.length-1?'Restart':'Next step','stepTrace('+day+','+((i+1)%steps.length)+')','primary')+'</div>';
}
function stepTrace(d,i){$('trace').innerHTML=traceCard(d,i)}
