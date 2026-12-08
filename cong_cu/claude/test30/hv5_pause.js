// UI-HUD5: hoạt ảnh nhập ấn dừng khi Pause, không chạy lại, không đổi tiến độ/thưởng. node hv5_pause.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);const ok=[];const chk=(n,c,v)=>ok.push((c?'PASS ':'FAIL ')+n+(v!==undefined?' '+JSON.stringify(v):''));
(async()=>{const {b,pg,errs}=await L.open(ROOT,{w:956,h:440,dsf:1,mobile:true});await pg.evaluate(()=>clearInterval(__auto));
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
 await pg.evaluate(()=>{const G=TDST.G;G.evT=1e9;G.wTarget=40;G.wK=30;for(const e of G.enemies)e.dead=true;G.spawnQ.length=0});await step(pg,20);
 const S=()=>pg.evaluate(()=>({tf:document.querySelector('#hb5 .fl5').style.transform,an:TDST.EV('HV5.an?1:0'),done:TDST.EV('HV5.done.size'),coins:TDST.G.coins,wK:TDST.G.wK,t:TDST.G.t,lit:document.querySelector('#hb5 .e5Rl').style.opacity}));
 await pg.evaluate(()=>{TDST.G.wK=TDST.G.wTarget});await step(pg,26);
 const a=await S();await pg.evaluate(()=>TDST.EV('togglePause()'));await step(pg,400);await pg.waitForTimeout(1500);const b2=await S();
 chk('Pause: hoạt ảnh đứng (Linh Hỏa không đổi vị trí, G.t không chạy)',a.tf===b2.tf&&a.t===b2.t&&b2.an==1,[a.tf,b2.tf,a.t,b2.t]);
 chk('Pause: tiền/tiến độ không đổi',a.coins===b2.coins&&a.wK===b2.wK);
 await pg.evaluate(()=>TDST.EV('togglePause()'));await step(pg,120);const c=await S();
 chk('Tiếp tục: hoạt ảnh chạy hết, Ấn sáng, chỉ 1 sự kiện',c.an==0&&c.lit==='1'&&c.done===1,c);
 for(let i=0;i<5;i++){await pg.evaluate(()=>TDST.EV('hud(0.016)'));}await step(pg,60);const d=await S();chk('Vẽ lại nhiều lần: không chạy lại hoạt ảnh',d.done===1&&d.an==0,d);
 console.log(ok.join('\n'));console.log('lỗi:',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,5));await b.close()})();
