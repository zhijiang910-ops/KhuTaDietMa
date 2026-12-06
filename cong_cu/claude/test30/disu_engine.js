// Kiểm Event Engine Dị Sự (06/12). NODE_PATH=$(npm root -g) node disu_engine.js <ra> [WxH]
// 1) tỉ lệ evRoll 2000 lần (Dị Sự / Thương Nhân / Kẻ Cướp / không gì) khi chưa có Dị Sự nào impl
// 2) vòng đời Dị Sự thử (__test): điềm báo -> hộp lựa chọn -> dải trạng thái -> thắng; và thua do hết giờ
// 3) Thương Nhân: mở/đóng; Kẻ Cướp 3 trường hợp (móc túi, truy sát có dải trạng thái, sào huyệt)
// 4) sang đợt mới hủy sự kiện; lưu/tải checkpoint giữ bộ đếm Dị Sự
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const step=(pg,n=1)=>pg.evaluate(n=>{for(let i=0;i<n;i++){if(TDST.P)TDST.P.inv=1;__step(1000/60)}},n);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:0});
 const R=[];const ok=(c,m)=>R.push((c?'ĐẠT  ':'LỖI  ')+m);
 await pg.reload();await pg.waitForTimeout(3500);
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1200);
 await pg.evaluate(()=>{const g=document.querySelector('#startBtn');if(g)g.click()});await pg.waitForTimeout(3500);
 await step(pg,30);
 await pg.evaluate(()=>{const G=TDST.G;TDST.P.hp=TDST.S.hp*50;G.wTarget=1e9;G.waveDur=1e9;G.evT=1e9});
 try{
 // 1) tỉ lệ
 const dist=await pg.evaluate(()=>{const G=TDST.G,c={disu:0,shop:0,rob:0,none:0};const w=G.wave;G.wave=3;
  for(let i=0;i<2000;i++){G.ev=null;TDST.evRoll();const e=G.ev;c[e?e.id:'none']++}G.ev=null;G.wave=w;return c});
 ok(dist.disu===0&&Math.abs(dist.shop/2000-0.20)<0.03&&Math.abs(dist.rob/2000-0.18)<0.03,'tỉ lệ 2000 cơ hội (chưa có Dị Sự impl): '+JSON.stringify(dist));
 // 2) Dị Sự thử: thắng
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;P.hp=1e9;const e=TDST.diStart('__test');e.x=P.x+40;e.y=P.y});
 await step(pg,3);
 const dlg=await pg.evaluate(()=>({open:!document.querySelector('#kyngo').hidden,opts:[...document.querySelectorAll('#evOpts .dio b')].map(x=>x.textContent),paused:TDST.G.paused}));
 ok(dlg.open&&dlg.opts.length===2&&dlg.paused,'hộp lựa chọn Dị Sự: '+JSON.stringify(dlg));
 await pg.screenshot({path:`${OUT}/disu_hop_${W}x${H}.png`});
 await pg.evaluate(()=>document.querySelectorAll('#evOpts .dio')[0].click());await step(pg,20);
 const bar=await pg.evaluate(()=>{const B=document.querySelector('#diBar');return{vis:!B.hidden&&B.offsetHeight>0,txt:B.innerText.replace(/\n/g,' | '),cls:B.className}});
 ok(bar.vis&&/Dị Sự Thử Nghiệm/.test(bar.txt)&&/s/.test(bar.txt),'dải trạng thái: '+JSON.stringify(bar));
 await pg.screenshot({path:`${OUT}/disu_bar_${W}x${H}.png`});
 const before=await pg.evaluate(()=>TDST.G.coins);
 await pg.evaluate(()=>{const G=TDST.G,e=G.ev;for(let i=0;i<e.need;i++){const en=TDST.spawnEnemy?TDST.spawnEnemy('can',TDST.P.x+300,TDST.P.y):null;if(en)TDST.kill(en)}});
 await step(pg,5);
 const win=await pg.evaluate(b=>({won:!!(TDST.G.ev&&TDST.G.ev.won),coins:TDST.G.coins-b,bar:document.querySelector('#diBar').className}),before);
 ok(win.won&&win.coins>0,'Dị Sự thắng + thưởng tiền: '+JSON.stringify(win));
 await step(pg,140);ok(await pg.evaluate(()=>!TDST.G.ev&&document.querySelector('#diBar').hidden),'tự dọn sau khi thắng');
 // Dị Sự thử: thua do hết giờ
 await pg.evaluate(()=>{const P=TDST.P;const e=TDST.diStart('__test');if(!e)throw new Error('diStart null, G.ev='+JSON.stringify(TDST.G.ev&&{id:TDST.G.ev.id,on:TDST.G.ev.on,done:TDST.G.ev.done,t:TDST.G.ev.t}));e.x=P.x;e.y=P.y});await step(pg,3);
 await pg.evaluate(()=>{document.querySelectorAll('#evOpts .dio')[0].click();TDST.G.ev.need=99999});
 await step(pg,31*60);
 ok(await pg.evaluate(()=>!!(TDST.G.ev&&TDST.G.ev.fail)||!TDST.G.ev),'Dị Sự thua khi hết 30 giây');
 await step(pg,200);
 R.push('  sau thua: '+await pg.evaluate(()=>JSON.stringify({st:TDST.G.state,cl:TDST.G.clearing,hp:TDST.P.hp,paused:TDST.G.paused})+JSON.stringify(TDST.G.ev&&{id:TDST.G.ev.id,fail:TDST.G.ev.fail,t:TDST.G.ev.t,later:(TDST.G.later||[]).length})));
 // Bỏ qua
 await pg.evaluate(()=>{const P=TDST.P;const e=TDST.diStart('__test');if(!e)throw new Error('diStart null, G.ev='+JSON.stringify(TDST.G.ev&&{id:TDST.G.ev.id,on:TDST.G.ev.on,done:TDST.G.ev.done,t:TDST.G.ev.t}));e.x=P.x;e.y=P.y});await step(pg,3);
 await pg.evaluate(()=>document.querySelectorAll('#evOpts .dio')[1].click());await step(pg,2);
 ok(await pg.evaluate(()=>!TDST.G.ev&&!TDST.G.paused),'Bỏ qua: đóng sự kiện, hết tạm dừng');
 // 3) Thương nhân
 await pg.evaluate(()=>{const P=TDST.P;const e=TDST.evStart('shop');e.x=P.x;e.y=P.y});await step(pg,3);
 ok(await pg.evaluate(()=>!document.querySelector('#tnshop').hidden&&document.querySelectorAll('#tnList .tnr').length===5),'Thương nhân mở 5 món');
 await pg.screenshot({path:`${OUT}/disu_shop_${W}x${H}.png`});
 await pg.evaluate(()=>closeShop());await step(pg,2);ok(await pg.evaluate(()=>!TDST.G.ev),'đóng thương nhân');
 // Kẻ cướp 3 trường hợp
 for(const fc of[0.1,0.5]){
  await pg.evaluate(fc=>{const P=TDST.P;const e=TDST.evStart('rob');e._forceCase=fc;e.x=P.x+30;e.y=P.y},fc);await step(pg,3);
  const r=await pg.evaluate(()=>({open:!document.querySelector('#kyngo').hidden,btn:document.querySelector('#evBtns button')&&document.querySelector('#evBtns button').textContent,cards:document.querySelectorAll('#kyngo .rcard').length,opts:document.querySelector('#evOpts').hidden}));
  ok(r.open&&r.btn&&r.cards===3&&r.opts,'kẻ cướp case '+fc+': '+JSON.stringify(r));
  if(fc===0.5)await pg.screenshot({path:`${OUT}/disu_rob_${W}x${H}.png`});
  const c0=await pg.evaluate(()=>TDST.G.coins);
  await pg.evaluate(()=>document.querySelector('#evBtns button').click());await step(pg,10);
  if(fc===0.1)ok(await pg.evaluate(()=>!TDST.G.ev),'móc túi xong đóng sự kiện');
  else{const d=await pg.evaluate(()=>{const e=TDST.G.ev;return{on:e&&e.on,tg:!!(e&&e.target&&e.target.bounty),bar:document.querySelector('#diBar').innerText.replace(/\n/g,' | ')}});
   ok(d.on&&d.tg&&/máu/.test(d.bar),'truy sát: '+JSON.stringify(d));await pg.screenshot({path:`${OUT}/disu_robduel_${W}x${H}.png`});
   await pg.evaluate(()=>TDST.kill(TDST.G.ev.target));await step(pg,3);ok(await pg.evaluate(()=>!!(TDST.G.ev&&TDST.G.ev.won)),'truy sát thắng');await step(pg,140)}
 }
 // 4) sang đợt hủy sự kiện
 await pg.evaluate(()=>{const P=TDST.P;const e=TDST.diStart('__test');if(!e)throw new Error('diStart null, G.ev='+JSON.stringify(TDST.G.ev&&{id:TDST.G.ev.id,on:TDST.G.ev.on,done:TDST.G.ev.done,t:TDST.G.ev.t}));e.x=P.x;e.y=P.y});await step(pg,3);
 await pg.evaluate(()=>document.querySelectorAll('#evOpts .dio')[0].click());await step(pg,5);
 await pg.evaluate(()=>TDST.evWave(4));await step(pg,2);
 ok(await pg.evaluate(()=>!TDST.G.ev&&document.querySelector('#diBar').hidden),'sang đợt: hủy sự kiện, ẩn dải');
 const run=await pg.evaluate(()=>JSON.stringify(TDST.G.diRun));ok(/"__test":4/.test(run),'bộ đếm lượt diRun: '+run);
 // checkpoint giữ bộ đếm
 const cp=await pg.evaluate(()=>{saveCP('ready',TDST.G.sw+1);return JSON.stringify(TDST.save.cp.di)});ok(/__test/.test(cp),'saveCP lưu cp.di: '+cp);
 // sào huyệt
 await pg.evaluate(()=>{const P=TDST.P;const e=TDST.evStart('rob');e._forceCase=0.9;e.x=P.x+30;e.y=P.y});await step(pg,3);
 await pg.evaluate(()=>document.querySelector('#evBtns button').click());await pg.waitForTimeout(1500);await step(pg,30);
 ok(await pg.evaluate(()=>!!TDST.G.arena&&!TDST.G.ev),'sào huyệt: vào đấu trường');
 }catch(x){R.push('DỪNG: '+x.message.split('\n')[0])}
 console.log(R.join('\n'));const E=errs.map(String).filter(x=>!/404/.test(x));console.log('lỗi trang (trừ 404):',E.length,E.slice(0,6));await b.close()})();
