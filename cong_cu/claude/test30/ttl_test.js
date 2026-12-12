// Trấn Tà Lệnh V2 + Avatar HUD V4 (DEV ?ttl=1): nghi thức, thu giản, giữ trận, Bát Quái 1:1, đích căn đúng ô huy hiệu,
// mở/thu nhiệm vụ, nhận thưởng đồng thời + bấm dồn (không cộng 2 lần), EXP chỉ bay khi có exp, reset giữa chừng, đổi cỡ màn, Dị Sự.
// NODE_PATH=$(npm root -g) node ttl_test.js <ra> [WxH] [av4 1..6]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const AV=process.argv[4]||'1';
const ok=[];const chk=(n,c,v)=>ok.push((c?'PASS ':'FAIL ')+n+(v!==undefined?' '+JSON.stringify(v):''));
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
const shot=(pg,n)=>pg.screenshot({path:`${OUT}/ttl_${n}_${W}x${H}.png`});
const bg=pg=>pg.evaluate(()=>{const b=document.getElementById('ttlBg').getBoundingClientRect();return [b.left,b.top,b.width,b.height].map(v=>+v.toFixed(2))});
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.goto('http://game.test/?ttl=1&av4='+AV);await pg.waitForTimeout(2500);await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);
 await pg.evaluate(()=>{document.querySelector('#startBtn').click()});
 for(let i=0;i<80;i++){await step(pg,3);await pg.waitForTimeout(40);if(await pg.evaluate(()=>window.TTL&&TTL.phase!=='IDLE'))break}
 chk('Nghi thức hiện khi vào ải 1 (map '+await pg.evaluate(()=>TDST.G.cfg.map)+')',await pg.evaluate(()=>TTL.phase==='OPENING'||TTL.phase==='READING'));
 await step(pg,24);await pg.waitForTimeout(300);let a=await bg(pg);chk('Khai giản giữa chừng: Bát Quái tròn 1:1',Math.abs(a[2]-a[3])<0.5,a);await shot(pg,'1_mo');
 await step(pg,40);await pg.waitForTimeout(500);chk('Vào READING sau 980ms',await pg.evaluate(()=>TTL.phase)==='READING');
 const t0=await pg.evaluate(()=>TDST.G.t);await step(pg,120);const t1=await pg.evaluate(()=>TDST.G.t);
 chk('Giữ trận khi đọc lệnh (G.t không chạy, quái chưa sinh)',t1===t0&&await pg.evaluate(()=>TDST.G.enemies.filter(e=>!e.dead).length===0),[t0,t1]);
 await shot(pg,'2_doc');
 // chạm để lĩnh lệnh
 await pg.mouse.click(W/2,H/2);await step(pg,1);
 chk('Chạm → MORPHING',await pg.evaluate(()=>TTL.phase)==='MORPHING');
 const samples=[];for(let i=0;i<10;i++){await step(pg,3);samples.push(await bg(pg));if(i===4){await pg.waitForTimeout(250);await shot(pg,'3_thu')}}
 chk('Thu giản: Bát Quái 1:1 mọi mẫu',samples.every(s=>Math.abs(s[2]-s[3])<0.5),samples.map(s=>s[2]));
 await step(pg,30);await pg.waitForTimeout(400);
 const d=await pg.evaluate(()=>{const s=document.querySelector('#quests .ttlSeal').getBoundingClientRect(),q=document.getElementById('quests');return {ph:TTL.phase,hold:!!TDST.G.ttlHold,min:q.classList.contains('min'),op:q.style.opacity,clip:q.style.clipPath,seal:[s.left+s.width/2,s.top+s.height/2,s.width,s.height],tgt:TTL.dbg().tgt,rows:q.querySelectorAll('#qList .qi').length,title:document.querySelector('#qHead b').textContent}});
 chk('DOCKED, nhả giữ trận, danh sách mở, không còn style tạm',d.ph==='DOCKED'&&!d.hold&&!d.min&&!d.op&&!d.clip,d);
 chk('Tối đa 3 nhiệm vụ',d.rows>0&&d.rows<=3,d.rows);chk('Tiêu đề Trấn Tà Lệnh',d.title==='Trấn Tà Lệnh',d.title);
 chk('Bát Quái đáp đúng tâm ô huy hiệu (≤1px)',d.tgt&&Math.abs(d.seal[0]-d.tgt.bx)<1&&Math.abs(d.seal[1]-d.tgt.by)<1,[d.seal,d.tgt]);
 await shot(pg,'4_dock');
 await step(pg,60);chk('Sau khi lĩnh lệnh trận chạy lại',await pg.evaluate(()=>TDST.G.t)>t1);
 // avatar V4
 const av=await pg.evaluate(()=>{const i=document.querySelector('#avaBtn .av4i');if(!i)return null;const b=i.getBoundingClientRect();return {w:b.width,h:b.height,src:i.src.split('/').pop(),lv:(document.querySelector('#avaBtn .av4lv b')||document.querySelector('#avaBtn .av4lv')).textContent,ok:i.complete&&i.naturalWidth===256}});
 chk('Avatar V4 1:1, nạp đúng ảnh',av&&Math.abs(av.w-av.h)<0.5&&av.ok,av);
 // Dị Sự thay Cáo Thị
 const ds=await pg.evaluate(()=>{const G=TDST.G;G.ev=null;const e=TDST.diStart&&TDST.diStart('ambinh');if(!e)return 'no';TDST.EV('evBegin(G.ev)');return 'ok'});await step(pg,30);await pg.waitForTimeout(300);
 let dv='';for(let i=0;i<15;i++){dv=await pg.evaluate(()=>getComputedStyle(document.getElementById('quests')).visibility);if(dv==='hidden')break;await step(pg,6);await pg.waitForTimeout(100)}chk('Dị Sự: ẩn Cáo Thị như cũ',ds!=='ok'||dv==='hidden',[ds,dv]);
 await pg.evaluate(()=>{try{TDST.EV('evClose(G.ev)')}catch(x){}});await step(pg,40);await pg.waitForTimeout(700);
 // mở/thu
 const tg=[];for(let i=0;i<6;i++){await pg.evaluate(()=>document.getElementById('qHead').click());tg.push(await pg.evaluate(()=>document.getElementById('quests').classList.contains('min')))}
 chk('Mở/thu 6 lần',tg.join()==='true,false,true,false,true,false',tg);
 // thưởng: 3 nhiệm vụ đồng thời + bấm dồn 10 lần
 const before=await pg.evaluate(()=>({c:TDST.G.coins,s:TDST.save.linhhon|0,xp:TDST.G.xp,lv:TDST.G.level,r:TDST.G.qs.reduce((a,q)=>a+(q.done?0:q.r),0)}));
 await pg.evaluate(()=>{const G=TDST.G;G.qs[1].exp=0;G.qs[2].exp=25;G.qs[2].soul=3;for(let k=0;k<10;k++)for(const q of G.qs)TDST.EV('completeQuest')(q)});
 await step(pg,4);await pg.waitForTimeout(250);await shot(pg,'5_thuong');
 const after=await pg.evaluate(()=>({c:TDST.G.coins,s:TDST.save.linhhon|0,xp:TDST.G.xp,lv:TDST.G.level,fx:TTL.dbg()}));
 chk('3 nhiệm vụ + bấm dồn: tiền cộng đúng 1 lần',after.c-before.c===before.r,[before.r,after.c-before.c]);
 chk('Linh Hồn chỉ cộng 3 (nhiệm vụ có soul) 1 lần',after.s-before.s===3,after.s-before.s);
 chk('EXP chỉ bay cho nhiệm vụ có exp',after.fx.act>=1&&after.fx.act<=6,after.fx);
 await step(pg,90);await pg.waitForTimeout(200);chk('Hết hiệu ứng: rAF EXP dừng',!(await pg.evaluate(()=>TTL.dbg().fxRaf)),await pg.evaluate(()=>TTL.dbg()));
 // reset giữa thu giản + đổi cỡ màn giữa thu giản
 await pg.evaluate(()=>{TTL.open('hoangthon_ngoai')});await step(pg,70);await pg.evaluate(()=>TTL.close());await step(pg,12);
 await pg.setViewportSize(W===550?{width:852,height:393}:{width:550,height:278});await step(pg,2);
 let r=await pg.evaluate(()=>({ph:TTL.phase,hold:!!TDST.G.ttlHold,L:document.getElementById('ttlL').className}));chk('Đổi cỡ giữa thu giản → DOCKED sạch',r.ph==='DOCKED'&&!r.hold&&r.L==='',r);
 await pg.setViewportSize({width:W,height:H});await step(pg,2);
 await pg.evaluate(()=>{TTL.open('hoangthon_ngoai')});await step(pg,10);await pg.evaluate(()=>TDST.EV('showLobby()'));await step(pg,5);
 r=await pg.evaluate(()=>({ph:TTL.phase,hold:!!(TDST.G&&TDST.G.ttlHold),dbg:TTL.dbg()}));chk('Về sảnh giữa khai giản: hủy sạch',r.ph==='IDLE'&&!r.hold,r);
 // 6 vòng lặp: không rò DOM
 const n0=await pg.evaluate(()=>document.getElementsByTagName('*').length);
 for(let i=0;i<6;i++){await pg.evaluate(()=>{TTL.open('hoangthon_ngoai')});await step(pg,62);await pg.evaluate(()=>TTL.close());await step(pg,52)}
 const n1=await pg.evaluate(()=>document.getElementsByTagName('*').length);chk('6 chu kỳ: số phần tử DOM không tăng',n1<=n0,[n0,n1]);
 console.log(ok.join('\n'));console.log('lỗi:',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,5));await b.close()})();
