// Decorative blood smear. All paths and texture are local, with a fixed layout on every visit.
function illustration64(){
 const cells=[[66,69,.79,-29],[111,9,.89,14],[236,21,.63,35],[316,77,1.02,11],[334,171,.79,-36],[252,212,1.06,-15],[118,205,.83,34],[34,151,1.02,28]];
 const granules=Array.from({length:165},(_,i)=>{
   const a=i*2.39996,r=65*Math.sqrt((i+.5)/165);
   return `<circle cx="${(r*Math.cos(a)+Math.sin(i)*1.7).toFixed(1)}" cy="${(r*Math.sin(a)).toFixed(1)}" r="${.55+(i%5)*.23}" fill="${i%4?"#9071d5":"#ba6f9d"}" opacity=".${i%4+3}"/>`;
 }).join("");
 return `<svg class="art64" viewBox="0 0 360 238" aria-hidden="true" focusable="false">
 <defs>
  <radialGradient id="cell64" cx=".46" cy=".43" r=".57">
   <stop stop-color="#ffddd4"/><stop offset=".31" stop-color="#ffc3ba"/><stop offset=".55" stop-color="#ff958f"/><stop offset=".78" stop-color="#ff8285"/><stop offset=".96" stop-color="#db5e74"/><stop offset="1" stop-color="#c55a77"/>
  </radialGradient>
  <radialGradient id="glass64" cx=".39" cy=".33" r=".72"><stop stop-color="#fff"/><stop offset=".63" stop-color="#e3dcff"/><stop offset=".91" stop-color="#c6b9f3"/><stop offset="1" stop-color="#a28be6"/></radialGradient>
  <linearGradient id="nuc64" x2=".8" y2="1"><stop stop-color="#9e83eb"/><stop offset=".51" stop-color="#7150cf"/><stop offset="1" stop-color="#472f9d"/></linearGradient>
  <g id="disc75">
   <ellipse cy="4" rx="33" ry="26" fill="#944896" opacity=".09"/>
   <ellipse rx="33" ry="26" fill="url(#cell64)"/>
   <path d="M-28 -7Q-14 -28 11 -21" fill="none" stroke="#ffe3d8" stroke-linecap="round" stroke-width="2.5" opacity=".77"/>
   <ellipse rx="15" ry="10" fill="none" stroke="#c76475" opacity=".17"/>
   <path d="M-12 3Q1 15 14 3" fill="none" stroke="#fff3e0" stroke-width="2" opacity=".51" stroke-linecap="round"/>
  </g>
  <pattern id="chromatin75" width="11" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(19)"><path d="M0 0h5l2 5L0 7ZM6 8l4-2v6H6Z" fill="#382570" opacity=".12"/><circle cx="4" cy="9" r="1.7" fill="#e3d8ff" opacity=".21"/></pattern>
  <path id="nucleus75" d="M-36 21C-53 16 -55 -11 -42 -29C-34 -41 -17 -50 -5 -45C10 -39 9 -25 0 -18C3 -11 15 -13 23 -21C38 -35 53 -23 51 -7C49 7 38 14 27 16C19 18 16 21 19 27C31 45 10 55 -9 48C-27 41 -36 23 -27 14C-18 4 -7 13 3 20C8 23 10 20 12 15C14 4 24 -1 26 -7C10 1 -3 -5 -9 -10C-21 -2 -15 30 -36 21Z"/>
 </defs>
 <g fill="none" stroke="#8b72dc" stroke-opacity=".34">
   <circle cx="182" cy="117" r="90"/><circle cx="182" cy="117" r="105" stroke-dasharray="1 6" stroke-width="4"/>
   <path d="M81 117H103M261 117H286M182 16V37M182 197V217M25 84h12m-6-6v12m257 53h12m-6-6v12"/>
 </g>
 ${cells.map(([x,y,k,a])=>`<use href="#disc75" transform="translate(${x} ${y}) rotate(${a}) scale(${k})"/>`).join("")}
 <g transform="translate(182 117)"><g class="float64">
   <circle cy="6" r="71" fill="#6d4ecc" opacity=".12"/><circle r="72" fill="url(#glass64)" stroke="#fff" stroke-width="2"/>
   <circle r="67" fill="none" stroke="#fff" opacity=".62"/>${granules}
   <use href="#nucleus75" fill="url(#nuc64)" stroke="#5c40a7" stroke-opacity=".64"/>
   <use href="#nucleus75" fill="url(#chromatin75)"/>
   <path d="M-44 1Q-44 -31 -15 -39M-23 21Q-16 14 -9 20M29 -19Q42 -28 46 -12" fill="none" stroke="#d8c9ff" opacity=".48" stroke-width="3" stroke-linecap="round"/>
 </g></g></svg>`;
}

const Workspace64=(()=>{
 const nav=[["home","home","Home"],["review","brain","Review"],["program","school","Program"],["stats","chart","Progress"],["more","gear","Settings"]];
 function shell(page){
   const active=({deck:"home",course:"program",import:"home"})[page]||page;
   return `<div class="frame64"><header class="rail64"><div class="width64">
     <a class="mark64" href="#home">${BRAND}LabDeck</a>
     <nav aria-label="Main navigation">${nav.map(([h,i,t])=>`<a ${h==="review"?'id="review67"':""} href="#${h}" ${active===h?'aria-current="page"':""}>${icon(i)}<span>${t}</span></a>`).join("")}</nav>
     <button class="find64" id="global64" aria-label="Search lessons and cards" title="Search" aria-keyshortcuts="Control+k Meta+k">${icon("search")}<span>Search</span><kbd>${/Mac|iPhone|iPad/.test(navigator.platform)?"⌘ K":"Ctrl K"}</kbd></button>
   </div></header><main class="main"><div class="wrap" id="view"></div></main></div>`;
 }
 function actionRow(key,i,t,sub=""){
   return `<button type="button" data-action64="${esc(key)}" class="entry64"><span class="symbol64">${icon(i)}</span><span class="words64">${esc(t)}${sub?`<small>${esc(sub)}</small>`:""}</span>${icon("right")}</button>`;
 }
 function group(title,rows){return `<section class="block64"><h2>${esc(title)}</h2><div class="stack64">${rows.join("")}</div></section>`}

 function bind(v,actions){
   for(const b of v.querySelectorAll("[data-action64]")){
     const fn=actions[b.dataset.action64];
     if(typeof fn==="function") b.onclick=()=>fn();
   }
 }
 function link(key,t){return `<button type="button" class="link64" data-action64="${esc(key)}">${esc(t)}</button>`}
 function section(t,body,extra=""){
   return `<section class="block64"><div class="between64"><h2>${esc(t)}</h2>${extra}</div>${body}</section>`;
 }

 const opened68=new Map();
 function modules(actions,l){
   const rows=[], current=l?.unit;
   for(const [i,u] of UNITS.entries()){
     const ls=LESSONS.filter(x=>x.unit===u.id);
     if(!ls.length)continue;
     const states=ls.map(lessonState), n=states.filter(x=>x.passed).length;
     const started=states.some(({r})=>r.read||r.resumeId||r.stepsDone||r.done||r.best);
     const active=n<ls.length&&(started||current===u.id);
     const counts=states.reduce((sum,x,j)=>sum+(x.passed?1:x.r.stepsDone ? .95 : Math.max(0,resumeIndex68(ls[j]))/Math.max(1,ls[j].beats?.length||1)),0);
     const pct=Math.min(100,Math.round(100*counts/ls.length));
     const best=prep().units[u.id], color=CAPS[u.color]||"var(--violet)";
     const sub=[n+" of "+ls.length+" complete",n===ls.length?"":current===u.id?"Up next":active?"In progress":"",best!=null?"Review "+best+"%":""].filter(Boolean).join(" · ");
     const detail=ls.map((x,j)=>{
       const a=states[j],k="lesson-"+i+"-"+j;actions[k]=()=>startLesson(x);
       const status=a.passed?"Passed":a.r.resumeId?"Step "+(resumeIndex68(x)+1)+" of "+x.beats.length:a.r.stepsDone?"Checkpoint ready":a.r.attempt70||a.r.best!=null&&!a.r.placed?"Retry check":x===l?"Next lesson":a.r.read?"Continue":"";
       return actionRow(k,a.passed?"check":x===l?"target":"book",x.title,[status,x.mins?x.mins+" min":""].filter(Boolean).join(" · ")).replace('class="entry64"',`class="entry64${x===l?" next68":""}${a.passed?" passed68":""}"`);
     });
     if(states.every(a=>a.passed)){
       actions["unit"+i]=()=>startUnitReview(u.id);
       detail.push(actionRow("unit"+i,"target","Optional unit review",best!=null?"Practice · "+best+"% best · No effect on completion":"Mix these lessons. No effect on completion."));
     }
     const remembered=opened68.get(u.id);
     const expand=remembered?.stamp===sub?remembered.open:current===u.id;
     rows.push(`<details class="module68 stack64" data-unit68="${esc(u.id)}" data-status68="${esc(sub)}" style="--accent68:${color}" ${expand?"open":""}><summary><span class="cap68">${capIcon(u.color,u.shape,26)}</span><span class="words64">${esc(u.name)}<small>${esc(sub)}</small>${n===ls.length?"":`<span class="line68" aria-hidden="true"><i style="width:${pct}%"></i></span>`}</span>${icon("right")}</summary>${detail.join("")}</details>`);
   }
   return section("Course modules",`<div class="units68">${rows.join("")}</div>`,`<div class="links67">${link("atlas71","Atlas")}${link("setup","Head start")}</div>`);
 }

 function tools(actions){
   return Object.entries(ORDERED_TOOLS()).map(([key,items])=>{
     const cells=(key==="play"&&items.length>4?[...items.filter(x=>x[0]!=="allGames").slice(0,3),items.find(x=>x[0]==="allGames")].filter(Boolean):items).map(([id,ic,t,g],i)=>{
       const game=id.startsWith("g_"), locked=g&&!gameUnlocked(g);
       actions[id]=id==="examsBtn"?examsPicker:()=>TOOL_FN[id]();
       const symbol=locked?"lock":game?({g_smear:"micro",g_critical:"target",g_westgard:"chart",g_tubes:"layers"}[id]||"grid"):ic;
       return `<button type="button" data-action64="${esc(id)}" class="tool67"><span class="symbol64">${locked?LOCK_SVG:icon(ICONS[symbol]?symbol:"grid")}</span><span>${esc(({mistBtn:"Mistakes",packsBtn:"Starter decks",g_smear:"Smears",allGames:"All games"})[id]||TILE_SHORT[id]||t)}</span></button>`;
     });
     return `<section class="stack64 toolgroup67"><h3>${esc(({learn:"Learn",test:"Test",plan:"Plan",play:"Play"})[key]||TOOL_SEC[key][0])}</h3><div class="grid67">${cells.join("")}</div></section>`
   }).join("");
 }
 function homeModel(decks){
   const l=nextLesson(), ex=upcomingExams()[0], history=S.meta.history[dayKey()]||0,goal=GOAL();
   const due=decks.reduce((n,d)=>n+deckCounts(d).due,0);
   const fresh=Math.min(newLeftToday(),decks.reduce((n,d)=>n+deckCounts(d).nw,0));
   const actions={review:()=>startLearn(null),lesson:()=>l&&startLesson(l,Boolean(prep().lessons[l.id]?.stepsDone&&!prep().lessons[l.id]?.resumeId)),plan:()=>startPlan(),add:()=>examModal(),newDeck:()=>editDeckModal(),packs:()=>packsModal(),import:()=>pickDeckFile(),setup:()=>prepSetupModal(),progress:()=>go("stats"),program:()=>go("program"),weak:()=>startWeakSpots(),games:()=>startGamesHub()};
   const rec=l&&lessonState(l).r, recall71=Tutor71.due();
   const near=ex&&daysUntil(ex)<=1&&ex.decks?.some(id=>S.decks[id]);
   const [title,desc,cta,fn]=near?[ex.name,daysUntil(ex)<=0?"Your exam is today. Start with a short review.":"Tomorrow’s exam · Review your linked decks.","Review for exam",()=>startLearn(null,{exam:ex.id})]:
     rec?.attempt70&&!passed70(rec)&&!rec.resumeId&&!rec.stepsDone?[l.title,"Try the checkpoint again. Only first answers count.","Retry checkpoint",actions.lesson]:
     rec?.stepsDone&&!rec.done?[l.title,"All steps complete. Check what you remember.","Continue lesson",actions.lesson]:
     rec?.resumeId&&!rec.done?[l.title,"Step "+(resumeIndex68(l)+1)+" of "+l.beats.length+" · Pick up where you left off.","Continue lesson",actions.lesson]:
     session68("all")?["Continue your review","Pick up where you left off today.","Continue review",actions.review]:
     due>Math.max(goal,50)&&!session68("all")?["Ease back in",due+" due. Start with the oldest "+Math.min(25,Math.ceil(due/5))+" and leave the rest scheduled.","Start catch-up",()=>{
      const q=decks.filter(d=>!d.hidden).flatMap(factsOf).filter(f=>!isSus(f)&&isDue(stOf(f),endOfToday())).sort((a,b)=>stOf(a).d-stOf(b).d).slice(0,Math.min(25,Math.ceil(due/5)));
      startLearn(null,{queue:q,title:"Catch-up"})
     }]:
     recall71.length?["Recall after a break",plural(recall71.length,"short prompt")+" from earlier lessons. Start with "+recall71[0].l.title+".","Try from memory",()=>Tutor71.later(recall71)]:
     due?["Time for a review",plural(due,"card")+" due today. Start with what you’ve learned.","Review cards",actions.review]:
     l?[l.title,(lessonState(l).r.read?"Continue your lesson":"Next lesson")+(l.mins?" · "+l.mins+" min":""),lessonState(l).r.read?"Continue lesson":"Start lesson",actions.lesson]:
     fresh?["Learn something new",plural(fresh,"new card")+" ready for today.","Start review",actions.review]:
     ["Keep it fresh","Choose a subject for a short practice session.","Start practice",()=>startMixed()];
   actions.primary=fn;
   const daily70=todayPlan().map(it=>({it,v:planView(it)})).filter(x=>x.v);
   // The main recommendation already covers this action.
   const tasks=daily70.filter(({it,v})=>{
     if(v.done)return true;
     if(near && (it.id==="cram:"+ex.id || it.id==="exam:"+ex.id))return false;
     if(fn===actions.review && it.id==="review")return false;
     return !(fn===actions.lesson&&it.id==="lessons"&&(it.n||1)===1&&!DS().lessons);
   }).map(x=>x.v);
   const completed=tasks.filter(t=>t.done).length;
   const taskList=tasks.filter(t=>!t.done).map((t,i)=>{
     if(t.done||!t.fn)return `<div class="entry64 complete67"><span class="symbol64">${icon(t.done?"check":"list")}</span><span class="words64">${esc(t.t)}<small>${t.done?"Complete":esc(t.s||"")}</small></span></div>`;
     actions["task"+i]=()=>t.fn();
     return actionRow("task"+i,ICONS[t.ic]?t.ic:"target",t.t,t.s);
   });
   if(taskList.length>2){
     const more=taskList.splice(2);
     taskList.push(`<details class="later75 taskmore75"><summary>${plural(more.length,"more task")}${icon("right")}</summary>${more.join("")}</details>`);
   }
   if(completed)taskList.push('<div class="entry64 complete67"><span class="symbol64">'+icon("check")+'</span><span class="words64">'+(completed===daily70.length?"All planned tasks complete":plural(completed,"task")+" complete")+'</span></div>');
   if(!taskList.length)taskList.push(actionRow("plan","calendar","Choose a study task","Set today’s priorities"));
   const date=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
   const guided=fn===actions.lesson;
   const caption=guided?(rec?.resumeId?"In progress":rec?.stepsDone||rec?.attempt70?"Checkpoint":"Next lesson"):near?"Exam prep":fn===actions.review?"Daily review":"Up next";
   const summary=guided&&!rec?.resumeId&&!rec?.stepsDone&&!rec?.attempt70&&l.explain?.[0]?l.explain[0]:desc;
   const hero=`<div class="head64"><h1>Today</h1><p>${icon("calendar")}${esc(date)}</p></div>
     <section class="hero64"><div class="copy64">
       <div class="eyebrow75">${icon(guided?"book":near?"calendar":"brain")}${caption}${guided&&l.mins&&!rec?.stepsDone&&!rec?.attempt70?`<span>·</span>${l.mins} min`:""}</div>
       <h2>${esc(title)}</h2><p>${esc(summary)}</p>
       <button data-action64="primary" class="main64">${esc(cta)} ${icon("right")}</button>
     </div>${illustration64()}</section>`;
   const limit=S.meta.settings.newPerDay??20;
   const data={npd:limit,newDone:S.meta.newDay===dayKey()?S.meta.newCount||0:0,tasks:[daily70.filter(x=>x.v.done).length,daily70.length]};
   const metrics=[["Reviews",history,goal,"#7352de"],["New cards",data.newDone,data.npd,"#26978c"],["Tasks",data.tasks[0],data.tasks[1],"#d47a54"]];
   const goals=section("Daily goals",`<div class="goalgrid stack64">${metrics.map(([name,n,max,tone])=>{
      const val=max>0?Math.min(100,n*100/max):0;
      return `<div class="meter75" style="--tone:${tone}">
       <svg aria-hidden="true" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="${val} 100" transform="rotate(-90 22 22)"/></svg>
       <b>${n}<small> / ${max}</small></b><span>${name}</span></div>`
   }).join("")}</div>`,link("progress","Progress"));
   const taskBlock=section("Today’s tasks",`<div class="stack64">${taskList.join("")}</div>`,link("plan","Study plan"));
   actions.rotation70=startRotations;actions.atlas71=()=>Atlas71.open();
   const lab=section("Lab tools",`<div class="tools67">${tools(actions)}</div>`,S.meta.settings.bench?link("rotation70","Rotation log"):"");
   const decksBlock=section("My decks",`<div data-slot="decks"></div>${decks.length?"":`<div class="stack64">${actionRow("packs","layers","Browse starter decks","Choose a subject to start reviewing")}</div>`}`,`<div class="links67">${link("import","Import")}${link("newDeck","New deck")}</div>`);
   const tabs=[["modules","book","Modules",modules(actions,l)],["decks","layers","Decks",decksBlock],["tools","grid","Lab tools",lab]];
   const library=`<section class="library75" aria-label="Study materials">
     <div class="choices75" role="tablist" aria-label="Study materials">${tabs.map(([key,ic,name])=>`<button type="button" id="tab-${key}" role="tab" aria-controls="panel-${key}" aria-selected="${libraryTab===key}" tabindex="${libraryTab===key?0:-1}">${icon(ic)}${name}</button>`).join("")}</div>
     ${tabs.map(([key,,,content])=>`<div role="tabpanel" id="panel-${key}" aria-labelledby="tab-${key}" ${libraryTab!==key?"hidden":""}>${content}</div>`).join("")}
   </section>`;
   return {actions,html:hero+`<div data-slot="notice"></div><div class="columns75"><aside class="day75">${taskBlock}<div data-slot="schedule"></div>${goals}</aside>${library}</div>`};
 }
 let libraryTab="modules";
 function bindLibrary(host){
   const tabs=[...host.querySelectorAll('[role="tab"]')];
   for(const [index,tab] of tabs.entries()){
     tab.onclick=()=>{
       libraryTab=tab.id.slice(4);
       for(const option of tabs){
         const active=option===tab;
         option.tabIndex=active?0:-1;
         option.setAttribute("aria-selected",String(active));
         host.querySelector("#"+option.getAttribute("aria-controls")).hidden=!active;
       }
     };
     tab.onkeydown=e=>{
       const next={ArrowRight:(index+1)%tabs.length,ArrowLeft:(index+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
       if(next==null)return;
       e.preventDefault();tabs[next].focus();tabs[next].click();
     }
   }
 }
 function show(v,decks){
    const {html,actions}=homeModel(decks);
    const host=document.createElement("div");
    host.className="workspace64 home67";
    host.innerHTML=html;
    bindLibrary(host);
    function place(name,selector){
      const target=host.querySelector('[data-slot="'+name+'"]');
      for(const node of v.querySelectorAll(selector))target.append(node);
    }
    place("notice",".donecard,.a3exam,.benchcard,.notice");
    const day=host.querySelector(".a3exam");
    if(day){
      const extra=document.createElement("details");
      extra.className="later75 examprep75";
      extra.innerHTML=`<summary>${icon("target")}Exam practice &amp; readiness ${icon("right")}</summary>`;
      day.replaceWith(extra);
      day.querySelectorAll(":scope > h2,:scope > p").forEach(el=>el.remove());
      extra.append(day);
    }
    place("schedule",".twocol,#weakBtn");
    const exams=host.querySelector(".extiles");
    if(exams&&exams.children.length>2){
      const rest=[...exams.children].slice(2);
      const later=document.createElement("details");
      later.className="later75";
      later.innerHTML=`<summary>${plural(rest.length,"later exam")}${icon("right")}</summary>`;
      later.append(...rest);exams.append(later);
    }
    for(const item of host.querySelectorAll(".extile")){
      item.onkeydown=e=>{if(e.target===item&&(e.key===" "||e.key==="Enter")){e.preventDefault();item.click()}};
    }
    const weak=host.querySelector("#weakBtn");if(weak){weak.className="link64";weak.removeAttribute("style")}
    place("decks",".a3decks");
    const empty=host.querySelector('[data-slot="decks"]');
    if(!empty.children.length&&decks.length){
      empty.className="stack64";
      empty.innerHTML=decks.map((d,i)=>{actions["deck"+i]=()=>go("d-"+d.id);return actionRow("deck"+i,"layers",d.name,plural(d.cards.length,"card"))}).join("");
    }
    for(const el of host.querySelectorAll("details[data-unit68]"))el.ontoggle=()=>{if(el.isConnected)opened68.set(el.dataset.unit68,{stamp:el.dataset.status68,open:el.open})};
    stackDecks68(host);
    bind(host,actions);
    v.classList.remove("homepage");
    v.classList.add("homeView67");
    v.replaceChildren(host);
 }
 function search(){
   if(!S.ready||document.querySelector(".scrim,.study"))return;
   const decks=Object.values(S.decks).filter(d=>!d.hidden);
   modal(mhead("Search")+`<div class="workspace64"><input class="input" type="search" placeholder="Lessons, decks, cards and tools" aria-label="Lessons, decks, cards and tools"><div class="stack64 search67"></div></div>`,(s,close)=>{
     const input=s.querySelector("input"),box=s.querySelector(".search67");
     input.onkeydown=e=>{
       if(e.key==="Enter"&&!e.isComposing){e.preventDefault();box.querySelector("button")?.click()}
       if(e.key==="ArrowDown"){e.preventDefault();box.querySelector("button")?.focus()}
     };
     input.oninput=()=>{
       const term=input.value.trim(),q=norm(term),rows=[],actions={};
       function result(ic,t,sub,fn){const key=rows.length;actions[key]=()=>{close();fn()};rows.push(actionRow(key,ic,t,sub))}
       function openDeck(d,filter=""){deckFilter={q:filter,star:false};go("d-"+d.id);if(filter)requestAnimationFrame(()=>$("#q")?.scrollIntoView({block:"center"}))}
       if(q&&"scientific atlas illustrations".includes(q))result("book","Scientific atlas","All topics",()=>Atlas71.open());
       if(q&&"lis lab shift worklist simulator".includes(q))result("list","Lab shift","Simulation",Worklist71.open);
       if(q.length>=3)for(const p of TissueAtlas.plates)if(norm([p[0],p[3][0],p[4][0]].join(" ")).includes(q))result("book",p[0],"Tissue atlas",()=>Atlas71.open(p[1].split(" ")[0],term));
       for(const t of concepts68)if(q&&norm([t.title,...(Atlas71.pairs[t.id]||[]).slice(0,4)].join(" ")).includes(q))result("book",t.title,"Atlas",()=>Atlas71.open(t.id));
       for(const [,items] of Object.entries(ORDERED_TOOLS()))for(const [id,ic,name] of items){
         if(q&&norm(name).includes(q)&&typeof TOOL_FN[id]==="function")result(ICONS[ic]?ic:"grid",name,"Lab tool",()=>TOOL_FN[id]());
       }
       for(const d of decks)if(q&&norm(d.name).includes(q))result("layers",d.name,"Deck",()=>openDeck(d));
       for(const l of LESSONS)if(q&&norm(l.title+" "+(UNITS.find(u=>u.id===l.unit)?.name||"")).includes(q))result("book",l.title,"Lesson",()=>startLesson(l));
       if(q.length>=3){
         
         for(const l of LESSONS){
           if(norm(l.title+" "+(UNITS.find(u=>u.id===l.unit)?.name||"")).includes(q))continue;
           const step=l.beats?.findIndex(b=>norm(modPlain(b[0])).includes(q));
           if(step>=0){
             const sentence=modPlain(l.beats[step][0]);
             const at=sentence.lastIndexOf(" ",Math.max(0,sentence.toLowerCase().indexOf(term.toLowerCase())-32))+1;
             const end=sentence.indexOf(" ",at+95);
             const excerpt=(at?"…":"")+sentence.slice(at,end<0?undefined:end)+(end<0?"":"…");
             result("book",l.title,"Step "+(step+1)+" · "+excerpt,()=>startLesson(l));
           }
         }
       }
       for(const d of decks)if(q){const n=d.cards.filter(c=>norm(cardSearchText(c)).includes(q)).length;if(n)result("search",d.name,plural(n,"matching card"),()=>openDeck(d,term))}
       box.innerHTML=rows.join("")||(q?'<p>No results. Try a shorter term or a course name.</p>':"");bind(box,actions);
     };
     input.focus();
   });
 }
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search()}});
 return {shell,show,search,homeModel};
})();



