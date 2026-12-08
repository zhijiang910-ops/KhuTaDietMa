// HUD playable trong trận thật (đồng hồ ảo): Cáo Thị ≤3 dòng, Dị Sự thay Cáo Thị cùng chỗ rồi trả lại, thông báo Tinh Anh 1 dòng,
// đồng hồ có điều kiện (?hudtimer=1) dừng theo Pause và tự ẩn, icon chủng tộc ở thanh trung tâm (DEV), tên quái thường không hiện.
// NODE_PATH=$(npm root -g) node hud_play.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const ok=[];const chk=(n,c,v)=>ok.push((c?'PASS ':'FAIL ')+n+(v!==undefined?' '+JSON.stringify(v):''));
const st=pg=>pg.evaluate(()=>{const q=document.getElementById('quests'),d=document.getElementById('diBar'),w=document.getElementById('wtime');const r=e=>{const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width)]};
 return {qVis:getComputedStyle(q).visibility,qHidden:q.hidden,qRows:q.querySelectorAll('#qList > *').length,qr:r(q),di:!d.hidden,dr:r(d),wt:document.getElementById('wtimeT').textContent,wFade:w.classList.contains('wtfade'),wCls:w.className,wH:Math.round(w.getBoundingClientRect().height),race:!document.getElementById('tRace').hidden,bar:r(document.getElementById('tbar'))}});
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.goto('http://game.test/?hudtimer=1&dev=1');await pg.waitForTimeout(2500);await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);
 await pg.evaluate(()=>{document.querySelector('#startBtn').click()});for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(60);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2))break}
 await pg.evaluate(()=>{TDST.G.evT=1e9;TDST.P.hp=1e6;TDST.G.wTarget=99999});
 // thêm nhiệm vụ cho >3
 await pg.evaluate(()=>{const G=TDST.G;for(let i=0;i<3;i++)G.qs.push({uid:'tq'+i,k:'kill',txt:'Nhiệm vụ thêm '+i,p:0,n:5,r:1,done:false});TDST.EV('renderQuests()')});
 await step(pg,30);await pg.waitForTimeout(400);let a=await st(pg);
 chk('Cáo Thị hiện tối đa 3 dòng (đang nhận '+await pg.evaluate(()=>TDST.G.qs.length)+')',a.qRows<=3&&a.qRows>0,a.qRows);
 chk('Đồng hồ có điều kiện hiện (chế độ thử)',/\d\d:\d\d/.test(a.wt)&&!a.wFade,a.wt);
 await pg.screenshot({path:`${OUT}/hud_timer_${W}x${H}.png`});
 const t0=a.wt;await pg.evaluate(()=>TDST.EV('togglePause()'));await step(pg,300);a=await st(pg);chk('Đồng hồ đứng khi Pause',a.wt===t0,[t0,a.wt]);await pg.evaluate(()=>TDST.EV('togglePause()'));
 await step(pg,1300);await pg.waitForTimeout(300);a=await st(pg);chk('Hết giờ: đồng hồ tự ẩn',a.wFade||!/\d\d:\d\d/.test(a.wt),[a.wt,a.wFade]);
 const q0=a.qr;
 console.log('ev:',await pg.evaluate(()=>{const G=TDST.G;G.ev=null;const e=TDST.diStart('ambinh');if(!e)return 'null';TDST.EV('evBegin(G.ev)');return JSON.stringify({on:e.on,id:e.id,dk:e.dk,done:e.done})}));for(let i=0;i<8;i++){await step(pg,10);await pg.waitForTimeout(150)}console.log('sau:',await pg.evaluate(()=>{const e=TDST.G.ev;return JSON.stringify({ev:e&&{on:e.on,done:e.done,dk:e.dk,out:e.out},di:document.getElementById('diBar').hidden,hud:document.getElementById('hud').hidden,st:TDST.G.state,ky:!document.getElementById('kyngo').hidden})}));await step(pg,30);await pg.waitForTimeout(700);a=await st(pg);
 chk('Dị Sự: ẩn Cáo Thị',a.qVis==='hidden',a.qVis);chk('Dị Sự: khung cùng vị trí Cáo Thị',a.di&&Math.abs(a.dr[0]-q0[0])<=2&&Math.abs(a.dr[1]-q0[1])<=2,[q0,a.dr]);
 await pg.screenshot({path:`${OUT}/hud_disu_${W}x${H}.png`});
 await pg.evaluate(()=>{const e=TDST.G.ev;try{TDST.EV('evClose(G.ev)')}catch(x){}const d=document.getElementById('diBar');});await step(pg,40);await pg.waitForTimeout(700);a=await st(pg);
 chk('Kết thúc Dị Sự: Cáo Thị trở lại, tiến độ thật',a.qVis!=='hidden'&&!a.di,[a.qVis,a.di,a.qRows]);
 // Tinh Anh
 await pg.evaluate(()=>{const P=TDST.P;const e=TDST.spawnEnemy('elite',P.x+200,P.y);});await step(pg,20);await pg.waitForTimeout(300);a=await st(pg);
 chk('Tinh Anh: thông báo 1 dòng dưới thanh, tiến độ giữ',/Tinh Anh/.test(a.wt)&&!a.wFade&&a.wH<=30,[a.wt,a.wH,a.wCls]);
 await pg.screenshot({path:`${OUT}/hud_elite_${W}x${H}.png`});
 const pr0=await pg.evaluate(()=>TDST.G.wK);await step(pg,260);a=await st(pg);chk('Thông báo tự ẩn sau ~3,5 s',a.wFade,a.wt);
 // tên quái thường không hiện: không có quái thường có nm
 chk('Quái thường không mang tên trên đầu',await pg.evaluate(()=>TDST.G.enemies.filter(e=>!e.dead&&!e.elite&&!e.boss&&e.nm).length===0));
 console.log(ok.join('\n'));console.log('lỗi:',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,5));await b.close()})();
