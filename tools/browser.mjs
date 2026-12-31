// Optional integration suite. Run node tools/browser.mjs with Playwright and Chromium installed.
// Always use a new local origin and a disposable context. Real Firebase is disabled.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const {chromium}=createRequire(import.meta.url)("playwright");
const root=new URL("../",import.meta.url);
const server=createServer(async(req,res)=>{
 try{
   const path=new URL(req.url,"http://localhost").pathname.slice(1)||"index.html";
   const f=new URL(path,root);
   if(!f.href.startsWith(root.href))throw Error();
   const data=path==="labdeck-config.js"?"window.LABDECK_CONFIG={firebase:null}":await readFile(f);
   res.setHeader("Content-Type",({".js":"text/javascript",".html":"text/html",".css":"text/css",".md":"text/plain",".png":"image/png",".jpg":"image/jpeg",".webmanifest":"application/manifest+json"})[extname(path)]||"application/octet-stream");
   res.end(data)
 }catch{res.writeHead(404).end()}
});
const browser=await chromium.launch();
try{
 await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
 const context=await browser.newContext({viewport:{width:320,height:740}});
 const page=await context.newPage(),errors=[];
 page.on("pageerror",e=>errors.push(String(e)));
 await page.goto("http://127.0.0.1:"+server.address().port);
 await page.waitForSelector("#tab-decks");
 await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await context.setOffline(true);
 await page.reload();
 await page.waitForSelector("#tab-decks");
 await context.setOffline(false);
 await page.evaluate(async()=>{
   const check=(value,msg)=>{if(!value)throw Error(msg)};
   const pause=()=>new Promise(resolve=>setTimeout(resolve,100));
   const l=LESSONS[0];
   prep().lessons[l.id]={stepsDone:1,placed:1};
   startLesson(l,true);
   check(!$(".skip78")&&ST.stepIndex===0,"First walkthrough");
   closeStudy(true);await pause();
   prep().lessons[l.id]={walk79:walkKey79(l)};
   startLesson(l);
   check($(".skip78"),"Retake");
   closeStudy(true);await pause();
   for(const lesson of LESSONS)prep().lessons[lesson.id]={perfect70:1,done:1};
   startGamesHub();
   const filter=$("#subject79");filter.selectedIndex=1;filter.onchange();
   ST.el.scrollTop=150;const top=ST.el.scrollTop;
   $(".hubcard").click();$("#go").click();$("#sx").click();$("#sx").click();
   await pause();
   check($("#subject79").selectedIndex===1&&Math.abs(ST.el.scrollTop-top)<2,"Game return");
   closeStudy(true);await pause();
   for(const [id] of GAMES){
     TOOL_FN["g_"+id]();check($("#go"),"Menu "+id);
     $("#go").click();await pause();
     check(ST.el.scrollWidth<=innerWidth+1,"Overflow "+id);
     closeStudy(true);await pause()
   }
   startLabels79();$("#go").click();
   for(let i=0;i<6;i++){
     for(const b of $$(".proof79 button"))if(b.children[1].textContent!==b.children[2].textContent)b.click();
     $("#gChk").click();$("#gChk").click()
   }
   check(gstate("labels").level===2&&gstate("labels").roundDay78===dayKey(),"Scoring");
   closeStudy(true);await pause();
   startMemMatch();let score;
   mmRound("abs",10,1)(n=>score=n);
   await new Promise(resolve=>setTimeout(resolve,1450));
   check(score===0,"Timeout");closeStudy(true)
 });
 assert.deepEqual(errors,[]);
 console.log("Passed offline reload, lesson gate, navigation, games, mobile layout, scoring and timeout.");
}finally{await browser.close();server.close()}

