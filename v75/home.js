// Decorative microscope fields. All artwork is local.
function illustration64(shape="",j=0){
 const cells=[[66,69,.79,-29],[111,9,.89,14],[236,21,.63,35],[316,77,1.02,11],[334,171,.79,-36],[252,212,1.06,-15],[118,205,.83,34],[34,151,1.02,28]];
 const granules=Array.from({length:165},(_,i)=>{
   const a=i*2.39996+.29*Math.sin(i*7+j),r=64*Math.sqrt((i+.5)/165);
   return `<circle cx="${(r*Math.cos(a)+Math.sin(i)*1.7).toFixed(1)}" cy="${(r*Math.sin(a)).toFixed(1)}" r="${.55+(i%5)*.23}" fill="${i%4?"#9071d5":"#ba6f9d"}" opacity=".${i%4+3}"/>`;
 }).join("");
 return `<svg class="art64" viewBox="0 0 360 238" aria-hidden="true" focusable="false">
 <defs>
  <radialGradient id="cell64" cx=".46" cy=".43" r=".57">
   <stop stop-color="#ffddd4"/><stop offset=".31" stop-color="#ffc3ba"/><stop offset=".55" stop-color="#f69781"/><stop offset=".78" stop-color="#ed7b73"/><stop offset=".96" stop-color="#db5e74"/><stop offset="1" stop-color="#c55a77"/>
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
 ${cells.map(([x,y,k,a])=>`<use href="#disc75" transform="translate(${x+Math.sin(y+j)*8} ${y+Math.cos(x+j)*11}) rotate(${a+j*7}) scale(${k} ${k*(.94+.13*Math.cos(x+j))})"/>`).join("")}
 <g transform="translate(182 117) rotate(${j*21})"><g class="float64">
   <circle cy="6" r="71" fill="#6d4ecc" opacity=".12"/><circle r="72" fill="url(#glass64)" stroke="#fff" stroke-width="2"/>
   <circle r="67" fill="none" stroke="#fff" opacity=".62"/>${granules}
   ${shape?`<g fill="url(#nuc64)">${shape}</g>`:`<use href="#nucleus75" fill="url(#nuc64)" stroke="#5c40a7" stroke-opacity=".64"/>
   <use href="#nucleus75" fill="url(#chromatin75)"/>
   <path d="M-44 1Q-44 -31 -15 -39M-23 21Q-16 14 -9 20M29 -19Q42 -28 46 -12" fill="none" stroke="#d8c9ff" opacity=".48" stroke-width="3" stroke-linecap="round"/>`}
 </g></g></svg>`;
}

// A specimen slide for review sessions, a dated sheet for exam practice.
function reviewArt76(exam){
 const cells=[[128,84,12],[208,80,15],[164,126,15],[189,112,8],[212,142,10],[135,124,7],[175,79,7],[190,148,6],[149,102,9]];
 return `<svg class="art64 reviewArt76" viewBox="0 0 360 238" aria-hidden="true">
 <defs>
 <linearGradient id="glass76" x2=".6" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e6e2ff"/></linearGradient>
 <linearGradient id="ink76" x2=".7" y2="1"><stop stop-color="#ad98f5"/><stop offset="1" stop-color="#6948cc"/></linearGradient>
 <radialGradient id="stain76"><stop stop-color="#ffd8d6"/><stop offset=".72" stop-color="#fc959a"/><stop offset="1" stop-color="#e66582"/></radialGradient>
 </defs>
 <g fill="none" stroke="#9781d7" opacity=".36">
 <circle cx="194" cy="119" r="105"/><circle cx="194" cy="119" r="114" stroke-dasharray="1.5 6" stroke-width="5"/>
 <path d="M49 119H90M298 119H339M194 0V20M194 218V238"/>
 </g>
 <g transform="translate(16 2)">
 <rect x="89" y="54" width="181" height="131" rx="18" fill="#563bae" opacity=".16" transform="translate(0 10) rotate(-16 180 110)"/>
 <rect x="89" y="54" width="181" height="131" rx="18" fill="url(#ink76)" stroke="#a28cd8" transform="rotate(-16 180 110)"/>
 <rect x="87" y="50" width="181" height="131" rx="18" fill="#cbbff6" stroke="#927bda" transform="rotate(-4 180 110)"/>
 <g transform="rotate(10 180 110)">
 <rect x="87" y="48" width="181" height="131" rx="18" fill="url(#glass76)" stroke="#a996eb" stroke-width="1.7"/>
 <path d="M92 85H263" stroke="#fff" opacity=".8"/>
 ${exam?`<path d="M87 82V66Q87 48 105 48H250Q268 48 268 66V82Z" fill="url(#ink76)"/>
 <path d="M125 41V60M230 41V60" stroke="#7554cf" stroke-width="10" stroke-linecap="round"/>
 ${[0,1,2].map(j=>`<rect x="108" y="${95+j*23}" width="13" height="13" rx="4" fill="#ddd3fa"/><path d="M135 ${102+j*23}h${[88,63,92][j]}" stroke="#bbadeb" stroke-width="6" stroke-linecap="round"/>`).join("")}`:
 `<rect x="104" y="64" width="145" height="98" rx="10" fill="#edeafd" stroke="#d6cdf4"/>
 ${cells.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#stain76)"/>`).join("")}
 <circle cx="220" cy="112" r="16" fill="#bfaaea"/><circle cx="217" cy="111" r="10" fill="#7152c3"/>
 <g stroke="#8867d9" opacity=".6"><path d="M149 75v6m-3-3h6M230 135v8m-4-4h8"/></g>`}
 </g>
 <circle cx="263" cy="170" r="29" fill="#138d83" stroke="#f5f2ff" stroke-width="5"/>
 <path d="m251 170 8 8 16-18" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
 </g></svg>`;
}

// Four additional illustrations use the same glass, stains and reticle as the original set.
function labArt79(n){
 const vial=(x,y,angle,cap,fluid)=>`<g transform="translate(${x} ${y}) rotate(${angle})">
  <rect x="-18" y="-60" width="36" height="145" rx="18" fill="url(#frost79)" stroke="#9784d0" stroke-width="1.5"/>
  <path d="M-15 6Q0 11 15 6V66A15 15 0 0 1-15 66Z" fill="${fluid}"/>
  <ellipse cy="6" rx="15" ry="3" fill="white" opacity=".48"/>
  <rect x="-17" y="-34" width="34" height="49" rx="4" fill="#fff"/>
  <path stroke="#625392" stroke-width="2" d="M-8 -26v30m4 -30v30m6 -30v30m5 -30v30m3 -30v30"/>
  <rect x="-22" y="-79" width="44" height="34" rx="7" fill="${cap}"/>
  <path d="M-15 -74v23m6 -23v23m6 -23v23m6 -23v23m6 -23v23m6 -23v23" stroke="#fff" opacity=".35" stroke-width="2"/>
  <path d="M-12 -39V65" stroke="#fff" stroke-width="4" opacity=".52" stroke-linecap="round"/></g>`;
 const helix=(x,phase)=>Math.sin(x*Math.PI/94+phase)*44;
 const curve=phase=>Array.from({length:231},(_,i)=>`${i?"L":"M"}${i-115} ${helix(i-115,phase).toFixed(1)}`).join("");
 const draw=[
 ()=>vial(-57,7,-16,"#8672e1","#c84e6b")+vial(53,2,16,"#eda838","#f3ba60")+vial(0,-8,0,"#33afa7","#e25d71"),
 ()=>`<circle cy="6" r="88" fill="#a06baa"/><circle r="87" fill="url(#frost79)" stroke="white" stroke-width="3"/><circle r="78" fill="url(#agar79)"/>
 ${Array.from({length:45},(_,i)=>{
  const r=Math.sqrt(i)*10.5,x=Math.cos(i*2.4)*r,y=Math.sin(i*2.4)*r;
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2.5+i%5}" fill="${i%4?"#fff0c7":"#fff"}" stroke="#cb657d" stroke-width="1" opacity=".91"/>`
 }).join("")}<path d="M-68 -23Q-55 -62 -11 -70M-62 -7Q-45 -50 -22 -55" fill="none" stroke="white" opacity=".5" stroke-width="5" stroke-linecap="round"/>`,
 ()=>`<g transform="rotate(-28)">${Array.from({length:23},(_,i)=>{
 const x=10*i-110,a=helix(x,0);
 return `<path d="M${x} ${a}V0" stroke="${i%2?"#ef8592":"#8e7fd9"}" stroke-width="7"/><path d="M${x} ${-a}V0" stroke="${i%2?"#f7bd75":"#57bfbf"}" stroke-width="7"/>`
 }).join("")}
 ${[0,Math.PI].map((offset,i)=>`<path d="${curve(offset)}" stroke="${i?"url(#indigo79)":"url(#aqua79)"}" fill="none" stroke-width="13" stroke-linecap="round"/>`).join("")}</g>`,
 ()=>`<g stroke-linejoin="round">
 <path d="M-19 -44C77 -75 91 59 25 67" fill="none" stroke="url(#indigo79)" stroke-width="27" stroke-linecap="round"/>
 <rect x="-61" y="69" width="132" height="19" rx="9" fill="url(#indigo79)"/>
 <path d="M-40 69L-7 43H35L53 69Z" fill="#9182e6"/>
 <rect x="-73" y="18" width="109" height="12" rx="6" fill="#524291"/>
 <rect x="-59" y="10" width="66" height="8" rx="4" fill="url(#aqua79)"/>
 <g transform="translate(-24 -38) rotate(28)">
 <rect x="-13" y="-54" width="26" height="45" rx="4" fill="#59469a"/>
 <rect x="-20" y="-59" width="40" height="11" rx="5" fill="url(#indigo79)"/>
 <rect x="-21" y="-31" width="42" height="60" rx="10" fill="url(#frost79)" stroke="#9784d0" stroke-width="2"/>
 <rect x="-12" y="24" width="24" height="17" rx="4" fill="url(#aqua79)"/>
 <rect x="-25" y="19" width="50" height="10" rx="5" fill="#57468e"/></g>
 <circle cx="52" cy="9" r="19" fill="#514189"/><circle cx="52" cy="9" r="13" fill="url(#frost79)"/><circle cx="52" cy="9" r="6" fill="#7c68d2"/></g>`
 ];
 return `<svg class="art64" viewBox="0 0 360 238" aria-hidden="true"><defs>
 ${[["frost","#fff","#cec5fa"],["indigo","#af99ff","#5633bd"],["aqua","#8de7da","#228997"],["agar","#ffa8ab","#d86081"]].map(([key,a,b])=>`<linearGradient id="${key}79" x2=".8" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("")}
 </defs><g transform="translate(181 119)">
 <g fill="none" stroke="#9579da" opacity=".44"><circle r="104"/><circle r="114" stroke-dasharray="1 7" stroke-width="4"/><path d="M-143 0h53M90 0h53M0 -119v23M0 96v23"/></g>
 <ellipse cy="87" rx="74" ry="9" fill="#6547be" opacity=".13"/>
 <g class="float64">${draw[n]()}</g>
 ${[[-113,-52,7],[103,65,6],[115,-29,12],[-94,47,11],[-135,-32,4],[100,-69,5]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i%2?"aqua":"agar"}79)" stroke="#fff" stroke-width="1.5"/>`).join("")}</g></svg>`
}

// Rotating microscope fields. Keep the same field during background re-renders.
// Additional microscope fields. Seed by slide so rerenders don't rearrange granules.
function specimen81(index){
 let seed=7121+index*419;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const nuclei=[
 '<path d="M-49-5C-57-28-30-51-11-36C8-22-5 2-16 10C-31 21-46 9-49-5ZM9 13C12-9 22-27 41-22C63-12 51 24 37 34C17 47 5 37 9 13Z"/><path d="M-23 5Q-2 23 21 5" fill="none" stroke="#7451a8" stroke-width="6"/>',
 '<path d="M-46-21C-42-49-2-61 29-42S65 15 35 37C17 50 4 55-19 46C-48 35-58 11-46-21Z"/>',
 '<path d="M-46 22C-65-10-41-52-6-51S54-17 46 14C40 35 24 33 18 11C8-23-14-19-15 14C-15 43-37 40-46 22Z"/>',
 '<path d="M-37 26C-59-1-36-41-18-41C0-45 1-24-6-18C-16-7-8 1 6-9C27-26 53-17 49 8S18 42 8 26C0 13-14 5-14 23C-14 38-27 39-37 26Z"/>'
 ];
 const tones=["#e0734d","#63459c","#458987","#a25e88"];
 const dust=Array.from({length:260},(_,k)=>{
   const a=rnd()*6.283,r=Math.sqrt(rnd())*64;
   const x=(Math.cos(a)*r).toFixed(1),y=(Math.sin(a)*r).toFixed(1);
   return `<ellipse cx="${x}" cy="${y}" rx="${(rnd()*2+.4).toFixed(1)}" ry="${(rnd()*1.8+.4).toFixed(1)}" fill="${k%5?tones[index]:"#fff9ef"}" opacity="${(.18+rnd()*.53).toFixed(2)}"/>`
 }).join("");
 return illustration64(nuclei[index]+dust,index+1)
}


let lastField78="",fieldIndex78=0;
function fieldArt78(task){
 const key=dayKey()+task;
 if(lastField78!==key){
   lastField78=key;
   fieldIndex78=(Number(LS.get("field78")||-1)+1)%16;
   LS.set("field78",fieldIndex78)
 }
 const n=[12,8,0,13,3,9,2,14,10,4,6,15,11,5,7,1][fieldIndex78]??0;
 if(n>=12)return specimen81(n-12);
 if(n>=8)return labArt79(n-8);
 if(n===0)return illustration64();
 if(n===3||n===6)return reviewArt76(n===6);
 const shapes=[
   '<circle cx="-6" cy="2" r="54"/>',
   '<path d="M-46 -20C-25 -63 53 -59 46 -12C44 9 6 -7 3 20C0 66 -72 39 -46 -20Z"/>',
   '<path d="M-18 1Q0 -10 18 1" fill="none" stroke="#7951c0" stroke-width="9"/><ellipse cx="-28" rx="22" ry="38" transform="rotate(20)"/><ellipse cx="28" rx="22" ry="38" transform="rotate(20)"/>',
   Array.from({length:12},(_,i)=>`<g transform="rotate(${i*137.5}) translate(${Math.sqrt(i)*15} 0) rotate(${i*27})"><rect x="-12" y="-5" width="24" height="10" rx="5" fill="${i%3?"url(#nuc64)":"#dc689c"}"/><path d="M-7 -2h10" stroke="white" opacity=".42" stroke-linecap="round"/></g>`).join(""),
   [[-22,-14,21],[16,-20,17],[35,7,12],[-11,22,14],[4,37,8],[-38,18,9],[16,10,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cell64)" stroke="#fff" stroke-width="2"/>`).join("")
 ];
 const j=[1,2,4,5,7].indexOf(n);
 return illustration64(shapes[j],j+1);
}
const Workspace64=(()=>{
 const nav=[["home","home","Home"],["review","brain","Review"],["program","school","Program"],["stats","chart","Progress"],["more","gear","Settings"]];
 function shell(page){
   const active=({deck:"home",course:"program",import:"home"})[page]||page;
   return `<div class="frame64"><header class="rail64"><div class="width64">
     <a class="mark64" href="#home">${BRAND}LabDeck</a>
     <nav aria-label="Main navigation">${nav.map(([h,i,t])=>`<a ${h==="review"?'id="review67"':""} href="#${h}" ${active===h?'aria-current="page"':""}>${icon(i)}<span>${t}</span></a>`).join("")}</nav>
     <button class="find64" id="global64" aria-label="Search LabDeck" title="Search" aria-keyshortcuts="Control+k Meta+k">${icon("search")}<span>Search</span><kbd>${/Mac|iPhone|iPad/.test(navigator.platform)?"⌘ K":"Ctrl K"}</kbd></button>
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
     const counts=states.reduce((sum,x,j)=>sum+(x.passed?1:Number(x.r.stepsDone)>1e12 ? .95 : Math.max(0,resumeIndex68(ls[j]))/Math.max(1,ls[j].beats?.length||1)),0);
     const pct=Math.min(100,Math.round(100*counts/ls.length));
     const best=prep().units[u.id], color=CAPS[u.color]||"var(--violet)";
     const sub=[n+" of "+ls.length+" complete",n===ls.length?"":current===u.id?"Up next":active?"In progress":"",best!=null?"Review "+best+"%":""].filter(Boolean).join(" · ");
     const detail=ls.map((x,j)=>{
       const a=states[j],k="lesson-"+i+"-"+j;actions[k]=()=>startLesson(x);
       const status=a.passed?"Passed":a.r.resumeId?"Step "+(resumeIndex68(x)+1)+" of "+x.beats.length:walked79(x,a.r)?(a.r.attempt70?"Retry check":"Checkpoint ready"):x===l?"Next lesson":a.r.read?"Continue":"";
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
   return section("Course modules",`<div class="units68">${rows.join("")}</div>`,`<div class="links67">${link("setup","Study setup")}</div>`);
 }

 function tools(actions){
   const sets=ORDERED_TOOLS();
   const rows=[
     ["test","Practice",sets.test.concat([["shift78","list","Lab shift"]])],
     ["learn","Reference & recall",sets.learn.concat([["bench78","bench","Bench reference"]])],
     ["play","Games",sets.play.filter(([id])=>id==="allGames"||gameUnlocked(id.slice(2)))],
     ["plan","Study essentials",sets.plan.filter(([id])=>id!=="planBtn").concat([["rotBtn","check","Rotations"]])]
   ];
   return rows.map(([key,label,items])=>{
     const cells=items.map(([id,ic,t])=>{
       actions[id]=id==="shift78"?Worklist71.open:id==="bench78"?startBenchRef:id==="examsBtn"?examsPicker:()=>TOOL_FN[id]();
       const name=({gloBtn:"Glossary & formulas",packsBtn:"Starter decks",allGames:"All games",mixBtn:"Practice sets",casesBtn:"Case studies",examsBtn:"Exam practice"})[id]||t;
       return `<button type="button" data-action64="${esc(id)}"><span aria-hidden="true">${id.startsWith("g_")?gameIcon75(id.slice(2)):icon(ICONS[ic]?ic:"grid")}</span>${esc(name)}</button>`;
     });
     return `<section class="shelf78 ${key}78"><h3>${esc(label)}</h3><div>${cells.join("")}</div></section>`
   }).join("");
 }
 function homeModel(decks){
   const l=nextLesson(),history=S.meta.history[dayKey()]||0,goal=GOAL();
   const actions={add:()=>examModal(),newDeck:()=>editDeckModal(),packs:()=>packsModal(),import:()=>pickDeckFile(),setup:()=>startOnboarding(),progress:()=>go("stats"),program:()=>go("program"),weak:()=>startWeakSpots(),games:()=>startGamesHub()};
   const phase=studyPhase79();
   // Keep dated commitments and due reviews first. Only change the order of flexible tasks.
   function priority({it}){
      if(it.pri<=2||it.id==="review")return it.pri;
      const focus={pre:["lessons"],prog:["lprep","lrev"],rot:["jreview","weak"],board:["weak","jreview","goal"]};
      return focus[phase].includes(it.id.split(":")[0])?2.5:it.pri;
   }
   const daily70=todayPlan().map(it=>({it,v:planView(it)})).filter(x=>x.v)
     .sort((a,b)=>Number(!!a.v.done)-Number(!!b.v.done)||priority(a)-priority(b));
   const tasks=daily70.map(x=>x.v);
   const completed=tasks.filter(t=>t.done).length;
   const next=daily70.find(x=>!x.v.done&&x.v.fn);
   const guided=next?.it.id==="lessons"&&l;
   const rec=guided&&lessonState(l).r;
   const title=guided?l.title:next?.v.t||(tasks.length?"Today’s plan is complete":"Ready to study?");
   const summary=guided?(rec.resumeId?"Continue at step "+(resumeIndex68(l)+1)+" of "+l.beats.length:next.v.t+(l.mins?" · "+l.mins+" min":"")):next?.v.s||(tasks.length?"You’ve finished all your tasks for the day.":"Choose a deck to start your first review.");
   const cta=guided?(rec.resumeId||rec.stepsDone||rec.attempt70?"Continue lesson":"Start lesson"):next?.v.btn||(tasks.length?"See progress":"Browse starter decks");
   actions.primary=next?.v.fn||(tasks.length?actions.progress:actions.packs);
   const taskList=tasks.map((t,i)=>{
     if(t.done||!t.fn)return `<div class="entry64 complete67"><span class="symbol64">${icon(t.done?"check":"list")}</span><span class="words64">${esc(t.t)}<small>${t.done?"Complete":esc(t.s||"")}</small></span></div>`;
     actions["task"+i]=t.fn;
     return actionRow("task"+i,ICONS[t.ic]?t.ic:"target",t.t,t.s);
   });
   if(!tasks.length)taskList.push(actionRow("packs","layers","Choose a starter deck"));
   const caption=next||!tasks.length?"Up next":"Well done";
   const hero=`     <section class="hero64${guided?"":" toolsHero76"}"><div class="copy64">
       <div class="eyebrow75">${icon(guided?"book":"target")}${caption}<span>·</span>${phases79[phase][0]}</div>
       <h1>${esc(title)}</h1><p>${esc(summary)}</p>
       <div class="heroButtons79"><button data-action64="primary" class="main64" id="today77">${esc(cta)} ${icon("right")}</button></div>
     </div>${fieldArt78(phase+(next?.it.id||"complete"))}</section>`;
   const limit=S.meta.settings.newPerDay??20;
   const data={npd:limit,newDone:S.meta.newDay===dayKey()?S.meta.newCount||0:0,tasks:[daily70.filter(x=>x.v.done).length,daily70.length]};
   const metrics=[["Reviews",history,goal,"#7352de"],["New cards",data.newDone,data.npd,"#26978c"],["Tasks",data.tasks[0],data.tasks[1],"#d47a54"]];
   const goals=section("Daily goals",`<div class="goalgrid stack64">${metrics.map(([name,n,max,tone])=>{
      const val=max>0?Math.min(100,n*100/max):0;
      const complete=val===100;
      const stamp="goal81"+name;
      const animate=complete&&LS.get(stamp)!==dayKey();
      if(animate)LS.set(stamp,dayKey());
      return `<div class="meter75${complete?" met81":""}${animate?" cheer81":""}" style="--tone:${tone}">
       ${animate?Array.from({length:12},(_,k)=>`<i aria-hidden="true" style="--a:${k*30}deg;--r:${31+k%4*6}px;--ink81:${["#ed8460","#7354d8","#19a887","#eaa322"][k%4]}"></i>`).join(""):""}
       <svg aria-hidden="true" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="${val} 100" transform="rotate(-90 22 22)"/>${complete?`<path d="M14 22l5 5 11-11" stroke="var(--tone)" stroke-linecap="round" stroke-linejoin="round"/>`:""}</svg>
       <b>${n}<small> / ${max}</small></b><span>${name}</span></div>`
   }).join("")}</div>`,link("progress","Progress"));
   const taskBlock=section("Today’s plan",`<div class="stack64 tasks79">${taskList.join("")}</div>`,tasks.length?`<span class="small muted">${completed} of ${tasks.length}</span>`:"");
   const lab=section("Lab tools",`<div class="tools78">${tools(actions)}</div>`);
   const decksBlock=section("My decks",`<div data-slot="decks"></div>${decks.length?"":`<div class="stack64">${actionRow("packs","layers","Browse starter decks","Choose a subject to start reviewing")}</div>`}`,`<div class="links67">${decks.length?link("packs","Starters"):""}${link("import","Import")}${link("newDeck","New deck")}</div>`);
   const tabs=[["modules","book","Modules",modules(actions,l)],["decks","layers","Decks",decksBlock],["tools","grid","Lab tools",lab]];
   const library=`<section class="library75" aria-label="Study materials">
     <div class="choices75" role="tablist" aria-label="Study materials">${tabs.map(([key,ic,name])=>`<button type="button" id="tab-${key}" role="tab" aria-controls="panel-${key}" aria-selected="${libraryTab===key}" tabindex="${libraryTab===key?0:-1}">${icon(ic)}${name}</button>`).join("")}</div>
     ${tabs.map(([key,,,content])=>`<div role="tabpanel" id="panel-${key}" aria-labelledby="tab-${key}" ${libraryTab!==key?"hidden":""}>${content}</div>`).join("")}
   </section>`;
   return {actions,html:hero+`<div data-slot="day"></div><div class="columns75">${library}<aside class="day75">${goals}${taskBlock}<div data-slot="schedule"></div><div data-slot="notice"></div></aside></div>`};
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
    place("day",".donecard,.a3exam");
    place("notice",".notice");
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
 function openDecks(){
   if(places80.toDecks())return;
   libraryTab="decks";
   const reveal=()=>{
     const control=$("#tab-decks");
     if(!control)return;
     control.focus({preventScroll:true});
     control.closest(".library75").scrollIntoView({block:"start"});
   };
   if(location.hash==="#home"){render();requestAnimationFrame(reveal)}
   else{window.addEventListener("hashchange",()=>requestAnimationFrame(reveal),{once:true});go("home")}
 }
 function search(){
   if(!S.ready||document.querySelector(".scrim,.study"))return;
   const decks=Object.values(S.decks).filter(d=>!d.hidden);
   const tools=[...Object.values(ORDERED_TOOLS()).flat(),["formBtn","quiz","Formulas"],["rotBtn","check","Rotations"]].filter(x=>x[0]!=="mapBtn"&&!x[0].startsWith("g_"));
   const lessons=LESSONS.map(l=>({l,title:norm(l.title+" "+(UNITS.find(u=>u.id===l.unit)?.name||"")),text:l.beats.map(b=>modPlain(b[0]))}));
   modal(mhead("Search LabDeck")+`<div class="workspace64 searchPanel76">
     <label class="fieldSearch76">${icon("search")}<input type="search" autocomplete="off" placeholder="Lessons, cards and tools" aria-label="Search lessons, cards and tools"></label>
     <p class="searchCount76" role="status"></p>
     <div class="search67"></div></div>`,(s,close)=>{
     const input=s.querySelector("input"),box=s.querySelector(".search67"),status=s.querySelector('[role="status"]');
     const dialog=s.querySelector(".modal");
     dialog.classList.add("searchDialog76");
     function openDeck(d,filter=""){
       resetDeckFilter(d.id,filter);
       function reveal(){requestAnimationFrame(()=>{const f=$("#q");if(filter&&f){f.focus({preventScroll:true});f.scrollIntoView({block:"center"})}})}
       const h="d-"+d.id;
       if(location.hash==="#"+h){go(h);reveal()}
       else{window.addEventListener("hashchange",reveal,{once:true});go(h)}
     }
     function draw(){
       const term=input.value.trim(),q=norm(term),groups=new Map();
       function add(group,ic,t,sub,fn,peek=false){
         if(!groups.has(group))groups.set(group,[]);
         groups.get(group).push({ic,t,sub,fn,peek});
       }
       const quick=(i,name,fn)=>add("Quick access",i,name,"",fn);
       if(!q){
         const next=nextLesson();
         if(next)add("Continue studying","book",next.title,lessonState(next).r.resumeId?"Continue lesson":"Next lesson",()=>startLesson(next));
         quick("brain","Today’s review",()=>startLearn(null));
         quick("list","Glossary",()=>startGlossary());
         quick("calendar","Add exam",()=>examModal());
       }else{
         for(const d of decks){
           const count=d.cards.filter(c=>norm(cardSearchText(c)).includes(q)).length;
           if(count||norm(d.name).includes(q))add("Decks and cards","layers",d.name,count?plural(count,"matching card"):plural(d.cards.length,"card"),()=>openDeck(d,count?term:""));
         }
         for(const item of lessons)if(item.title.includes(q))add("Lessons","book",item.l.title,(UNITS.find(u=>u.id===item.l.unit)?.name||"Lesson"),()=>startLesson(item.l));
         PROGRAM.courses.forEach((course,i)=>{
           if(norm(course.code+" "+course.name).includes(q))add("Program","school",course.name,plural(course.units.length,"unit"),()=>go("c-"+i));
         });
         const tool=(words,ic,name,fn)=>{if(norm(words).includes(q))add("Tools",ic,name,"",fn)};
         tool("bench reference values rules","bench","Bench reference",startBenchRef);
         tool("lis lab shift worklist simulator","list","Lab shift",Worklist71.open);
         tool("schedule add exam calendar date","calendar","Add exam",()=>examModal());
         tool("add new deck","plus","New deck",()=>editDeckModal());
         for(const [id,ic,name] of tools)if(typeof TOOL_FN[id]==="function"||id==="examsBtn")
           tool(name+(id==="packsBtn"?" starter decks":""),ICONS[ic]?ic:"grid",id==="packsBtn"?"Starter decks":name,()=>id==="examsBtn"?examsPicker():TOOL_FN[id]());
         for(const [id,name,subject] of GAMES){
           if(norm(name+" "+subject).includes(q))add("Games","target",name,gameUnlocked(id)?subject:"Locked · See required lessons",TOOL_FN["g_"+id]);
         }
         if(q.length>=3){
           for(const {l,text} of lessons){
             const n=text.findIndex(t=>norm(t).includes(q));if(n<0)continue;
             const sentence=text[n],start=Math.max(0,sentence.toLowerCase().indexOf(term.toLowerCase())-36);
             const from=start?sentence.lastIndexOf(" ",start)+1:0,to=sentence.indexOf(" ",from+100);
             const excerpt=(from?"…":"")+sentence.slice(from,to<0?undefined:to)+(to<0?"":"…");
             add("In lessons","search",l.title,"Step "+(n+1)+" · "+excerpt,()=>preview(l,n),true);
           }
         }
       }
       const rows=[],actions={};let count=0;
       for(const [label,items] of groups){
         const links=items.map(({ic,t,sub,fn,peek})=>{const id=count++;actions[id]=()=>{if(!peek)close();fn()};return actionRow(id,ic,t,sub)});
         rows.push(`<h3>${label}</h3><div class="stack64">${links.join("")}</div>`);
       }
       status.textContent=!q?"":count?plural(count,"result"):"No results. Try a shorter term or a subject.";
       box.innerHTML=rows.join("");
       for(const el of box.querySelectorAll("button"))el.onclick=actions[el.dataset.action64];
       box.scrollTop=0;
     }
     function preview(l,n){
       const step=l.beats[n],text=modPlain(step[0]);
       modal(mhead(esc(l.title))+`<p class="resultStep76">Lesson preview · Step ${n+1} of ${l.beats.length}</p><div class="preview76">${esc(text)}</div>
         ${step.diagram?diagramHtml(step.diagram):""}
         <div class="modal-foot"><button class="btn" data-back76>Back to results</button><button class="btn primary" data-open76>${lessonState(l).r.resumeId?"Continue lesson":"Open lesson"}</button></div>`,(panel,dismiss)=>{
          panel.querySelector("[data-back76]").onclick=dismiss;
          panel.querySelector("[data-open76]").onclick=()=>{dismiss();close();startLesson(l)};
        });
     }
     dialog.addEventListener("keydown",e=>{
       if(e.isComposing)return;
       const opts=[...box.querySelectorAll("button")],i=opts.indexOf(e.target);
       if(e.target===input&&e.key==="Enter"){e.preventDefault();opts[0]?.click()}
       if(e.target!==input&&i<0)return;
       if(e.key==="ArrowDown"||e.key==="ArrowUp"){
         e.preventDefault();
         const next=e.key==="ArrowDown"?Math.min(opts.length-1,i+1):i-1;
         (opts[next]||input).focus();
       }
     });
     input.oninput=draw;draw();input.focus();
   });
 }
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search()}});
 return {shell,show,search,homeModel,openDecks};
})();



