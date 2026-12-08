// V5.3: Cáo Thị hoàn thành nhiệm vụ: 敕成, Lệnh Thành, xu/Linh Hồn bay về đúng icon, Pause/Resume, nhiều thưởng liên tiếp. node qfx.js <ra> [WxH] [video]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const VID=process.argv[4]==='video';
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{fs.mkdirSync(OUT,{recursive:true});const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:VID?1:2,mobile:H<=520,video:VID?OUT:undefined});await pg.evaluate(()=>clearInterval(__auto));
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
 await pg.evaluate(()=>{const G=TDST.G;G.evT=1e9;G.wTarget=1e9;for(const e of G.enemies)e.dead=true;G.spawnQ.length=0;window.__hold=setInterval(()=>{G.spawnQ.length=0;for(const e of G.enemies)e.dead=true},50)});
 const run=async(ms)=>{const n=Math.round(ms/33);for(let i=0;i<n;i++){await step(pg,2);await pg.waitForTimeout(28)}};
 await run(500);
 const icon=sel=>pg.evaluate(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),ps=getComputedStyle(e,'::before');return{x:r.left+parseFloat(ps.left)+parseFloat(ps.width)/2,y:r.top+r.height/2}},sel);
 const R={};const c0=await pg.evaluate(()=>TDST.G.coins);
 // 1. hoàn thành 1 nhiệm vụ
 await pg.evaluate(()=>{window.__qfxLast=null;TDST.EV('completeQuest(G.qs[0])')});
 for(const [t,n] of [[150,'a'],[350,'b'],[700,'c'],[1300,'d']]){await run(t-(R.lt||0));R.lt=t;await pg.screenshot({path:`${OUT}/q1_${n}_${W}x${H}.png`})}
 R.stamp=await pg.evaluate(()=>!!document.querySelector('#qList .qi.done .qi-stamp'));R.toast=await pg.evaluate(()=>document.querySelector('#qDoneToast')?.innerText);
 R.coinT=await pg.evaluate(()=>window.__qfxLast);R.coinIcon=await icon('#coins');R.coinsGain=(await pg.evaluate(()=>TDST.G.coins))-c0;
 await run(1800);R.coinsAfterAnim=(await pg.evaluate(()=>TDST.G.coins))-c0;
 // 2. Linh Hồn bay
 await pg.evaluate(()=>{window.__qfxLast=null;const r=document.querySelector('#qList .qi').getBoundingClientRect();__questVfx.flySouls({x:r.left+60,y:r.top+10},5)});await run(250);await pg.screenshot({path:`${OUT}/q2_hon_${W}x${H}.png`});
 R.soulT=await pg.evaluate(()=>window.__qfxLast);R.soulIcon=await icon('#souls');await run(1200);
 // 3. xong trong lúc Pause: không diễn, Resume mới diễn đúng 1 lần
 await pg.evaluate(()=>TDST.EV('togglePause()'));await pg.waitForTimeout(300);
 const n0=await pg.evaluate(()=>{window.__cr=0;const f=__questVfx.completeRow;__questVfx.completeRow=function(){window.__cr++;return f.apply(this,arguments)};TDST.EV('completeQuest(G.qs[1])');return document.querySelectorAll('#qList .qi').length});
 await pg.waitForTimeout(600);R.pauseCr=await pg.evaluate(()=>window.__cr);R.pauseActive=await pg.evaluate(()=>__questVfx.active());
 await pg.evaluate(()=>TDST.EV('togglePause()'));await run(400);R.resumeCr=await pg.evaluate(()=>window.__cr);await run(1500);R.resumeCr2=await pg.evaluate(()=>window.__cr);
 // 4. 3 thưởng liên tiếp
 await run(3000);const c1=await pg.evaluate(()=>TDST.G.coins);const rw=await pg.evaluate(()=>TDST.G.qs.slice(0,3).map(q=>q.r));
 await pg.evaluate(()=>{window.__cr=0;TDST.EV('completeQuest(G.qs[0])')});await run(120);await pg.evaluate(()=>TDST.EV('completeQuest(G.qs[1])'));await run(120);await pg.evaluate(()=>TDST.EV('completeQuest(G.qs[2])'));await run(300);
 await pg.screenshot({path:`${OUT}/q3_lien_${W}x${H}.png`});await run(2000);R.multiCr=await pg.evaluate(()=>window.__cr);R.multiGain=(await pg.evaluate(()=>TDST.G.coins))-c1;R.multiExpect=rw.reduce((a,b)=>a+b,0);
 R.rows=await pg.evaluate(()=>document.querySelectorAll('#qList .qi').length);
 console.log(W+'x'+H,JSON.stringify(R));const E=[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e));if(E.length)console.log('LỖI',E.slice(0,3));await b.close()})();
