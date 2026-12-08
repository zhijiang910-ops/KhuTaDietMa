// Kiểm âm thanh nhận thưởng Cáo Thị (taiji_open): có tải, có phát, đúng lúc, Pause, nhiều thưởng, tắt tiếng. node qsnd.js [WxH]
const path=require('path');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const [W,H]=(process.argv[2]||'956x440').split('x').map(Number);
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,mobile:H<=520});await pg.evaluate(()=>clearInterval(__auto));
 await pg.evaluate(()=>{window.__snd=[];const st=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(){window.__snd.push({d:Math.round((this.buffer&&this.buffer.duration||0)*1000),t:performance.now()});return st.apply(this,arguments)}});
 await pg.mouse.click(W/2,H/2);await pg.waitForTimeout(1500);// cử chỉ người dùng mở AudioContext + nạp mp3
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
 await pg.evaluate(()=>{const G=TDST.G;G.evT=1e9;G.wTarget=1e9;setInterval(()=>{G.spawnQ.length=0;for(const e of G.enemies)e.dead=true},50)});
 const run=async n=>{for(let i=0;i<n;i++){await step(pg,2);await pg.waitForTimeout(28)}};await run(20);
 const R={};R.ac=await pg.evaluate(()=>TDST.EV('AC&&AC.state'));R.loaded=await pg.evaluate(()=>TDST.EV('!!SBUF.taiji_open&&Math.round(SBUF.taiji_open.duration*1000)'));R.vol=await pg.evaluate(()=>TDST.EV('SET.vol+"/"+MUTE'));
 const tj=d=>d>=1200&&d<=1260;const cnt=()=>pg.evaluate(()=>window.__snd.filter(s=>s.d>=1200&&s.d<=1260).length);
 let c=await cnt();await pg.evaluate(()=>TDST.EV('completeQuest(G.qs[0])'));await run(3);R.one=(await cnt())-c;
 await run(120);c=await cnt();await pg.evaluate(()=>TDST.EV('togglePause()'));await pg.waitForTimeout(200);await pg.evaluate(()=>TDST.EV('completeQuest(G.qs[1])'));await pg.waitForTimeout(300);R.inPause=(await cnt())-c;
 await pg.evaluate(()=>TDST.EV('togglePause()'));await run(30);R.afterResume=(await cnt())-c;
 await run(120);c=await cnt();for(let i=0;i<3;i++){await pg.evaluate(i=>TDST.EV('completeQuest(G.qs['+i+'])'),i);await run(4)}R.multi3=(await cnt())-c;
 await run(120);c=await cnt();await pg.evaluate(()=>TDST.EV('completeQuest(G.qs[0]);completeQuest(G.qs[1])'));await run(3);R.sameFrame=(await cnt())-c;
 await run(120);c=await cnt();await pg.evaluate(()=>TDST.EV('MUTE=true;completeQuest(G.qs[0]);MUTE=false'));await run(3);R.muted=(await cnt())-c;
 console.log(W+'x'+H,JSON.stringify(R));const E=[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e));if(E.length)console.log('LỖI',E.slice(0,3));await b.close()})();
