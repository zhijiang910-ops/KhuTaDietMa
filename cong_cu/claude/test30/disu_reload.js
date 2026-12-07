// Nghiệm thu H6/H7/H9/H10 Huyết Quan (06/12): tải lại trang giữa các pha. NODE_PATH=$(npm root -g) node disu_reload.js <ra> [WxH]
// A tải lại trước hiến tế · B sau hiến tế · C khi đang đánh Huyết Trì Ác Quỷ · D ngay sau nhận thưởng (2 lần + qua checkpoint mới)
// E giới hạn 2 Huyết Quan/lượt (kể cả qua tải lại) · F kết quả cố định theo hạt giống · G checkpoint cũ (không rid) · H điều kiện xuất hiện H10
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const step=(pg,n=1)=>pg.evaluate(n=>{for(let i=0;i<n;i++){if(TDST.P)TDST.P.inv=1;__step(1000/60)}},n);
const SEED={prof:{name:'Thu',gender:'nam',weapon:'kiem',hair:0,hairC:0,lv:12,exp:0,created:1},inv:[{id:'sw6',slot:'vk',tier:1,st:1,name:'Kiếm',base:{dmgW:5},aff:[],forge:0}],eq:{vk:'sw6'},forgeSeen:{6:1,9:1},tut:1};
(async()=>{const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:true,seed:false});
 const R=[];const ok=(c,m)=>R.push((c?'ĐẠT  ':'LỖI  ')+m);
 await pg.addInitScript(s=>{if(!sessionStorage.__sd){sessionStorage.__sd=1;localStorage.setItem('tdst',s)}},JSON.stringify(SEED));
 await pg.evaluate(()=>sessionStorage.clear());
 const reload=async()=>{await pg.reload();await pg.waitForTimeout(3000)};
 const resume=async()=>{await pg.evaluate(()=>TDST.resumeCP());await pg.waitForTimeout(1800);await step(pg,30);await calm()};
 const calm=()=>pg.evaluate(()=>{const G=TDST.G;G.wTarget=1e9;G.waveDur=1e9;G.evT=1e9;for(const e of G.enemies)e.dead=true;G.spawnQ=[];G.spawnAcc=-1e9});
 const fresh=async(sw=2)=>{await pg.evaluate(()=>TDST.newRun());await pg.waitForTimeout(1800);await step(pg,30);await calm();
  await pg.evaluate(sw=>{const G=TDST.G;G.sw=sw;G.level=10;TDST.saveCP('ready',sw)},sw)};
 const hq=async(r)=>pg.evaluate(r=>{window.__diR=r;const G=TDST.G,P=TDST.P;G.ev=null;const e=TDST.diStart('huyetquan');e.x=P.x+40;e.y=P.y;return e.inst.id},r);
 const st=()=>pg.evaluate(()=>{const s=TDST.save.disu,G=TDST.G;return{rid:G.rid,cpRid:TDST.save.cp&&TDST.save.cp.rid,n:s.run&&s.run.n,seenHq:s.run&&(s.run.seen.huyetquan|0),w:s.run&&JSON.stringify(s.run.w),cur:s.cur&&s.cur.st,curId:s.cur&&s.cur.id,ev:!!G.ev,diMobs:G.enemies.filter(x=>x._di&&!x.dead).length,coins:G.coins,soul:TDST.save.linhhon|0,inv:TDST.save.inv.length,bk:JSON.stringify(TDST.EV('bookBag()')),paid:Object.keys(s.paid||{}).length,hp:+(TDST.P.hp/TDST.S.hp).toFixed(2)}});
 try{
 await reload();
 // ===== A: tải lại trước khi hiến tế
 await fresh(2);const idA=await hq(null);await step(pg,3);
 ok(await pg.evaluate(()=>!document.querySelector('#kyngo').hidden),'A: hộp Huyết Quan mở');
 const a0=await st();await reload();await resume();const a1=await st();
 ok(a1.rid===a0.rid&&a1.n===a0.n&&a1.seenHq===1&&a1.cur==='lost'&&!a1.ev,'A: tải lại trước hiến tế: mất phiên, không hoàn lượt '+JSON.stringify({a0,a1}));
 ok(await pg.evaluate(()=>TDST.EV('diPick()'))===null,'A: cùng ải không gặp lại Dị Sự (giới hạn 1/ải giữ qua tải lại)');
 // ===== B: tải lại sau khi hiến tế (kết quả Hồn Quan để còn đang đánh)
 await fresh(2);await hq(0.5);await step(pg,3);
 await pg.evaluate(()=>TDST.hqOpen(TDST.G.ev,1));await step(pg,2);const b0=await st();
 ok(b0.cur==='fight'&&b0.hp===0.8&&b0.diMobs===5,'B: hiến 1 bậc, khóa phiên trước khi trừ HP '+JSON.stringify(b0));
 await reload();await resume();const b1=await st();
 ok(b1.cur==='lost'&&!b1.ev&&b1.diMobs===0&&b1.n===b0.n&&b1.paid===0,'B: tải lại sau hiến tế: mất phiên, không thưởng, không cược lại '+JSON.stringify(b1));
 const reb=await pg.evaluate(()=>{const e={inst:TDST.save.disu.cur,dk:'huyetquan'};TDST.G.ev=e;TDST.hqOpen(e,0);const r=TDST.G.ev;TDST.G.ev=null;return !r&&TDST.save.disu.cur.st==='lost'&&!TDST.G.enemies.some(x=>x._di&&!x.dead)});
 ok(reb,'B: cố mở lại phiên đã khóa bằng tay: bị từ chối');
 // ===== C: tải lại khi đang đánh Huyết Trì Ác Quỷ
 await fresh(2);await hq(0.75);await step(pg,3);await pg.evaluate(()=>TDST.hqOpen(TDST.G.ev,0));await step(pg,5);
 const c0=await pg.evaluate(()=>{const e=TDST.G.ev;TDST.EV('G.ev.mobs[0].hp*=0.3');return{out:e.out,type:e.mobs[0].type,cur:TDST.save.disu.cur.st}});
 ok(c0.out==='thi'&&c0.type==='huyetthi'&&c0.cur==='fight','C: đang đánh Huyết Trì Ác Quỷ '+JSON.stringify(c0));
 const cs0=await st();await reload();await resume();const c1=await st();
 ok(c1.cur==='lost'&&c1.diMobs===0&&!c1.ev&&c1.soul===cs0.soul&&c1.inv===cs0.inv&&c1.paid===0,'C: tải lại giữa trận Dị Sự: quái Dị Sự biến mất, không thưởng '+JSON.stringify(c1));
 // ===== D: tải lại ngay sau khi nhận thưởng (Châu Báu, ép rơi đồ + Phôi bằng __diR=0,1 cho phần thưởng)
 await fresh(3);const cpCoins=await pg.evaluate(()=>TDST.save.cp.coins);await hq(0.95);await step(pg,3);
 await pg.evaluate(()=>{TDST.hqOpen(TDST.G.ev,1)});const d0=await st();
 ok(d0.cur==='done'&&d0.paid===1,'D: Châu Báu phát thưởng, ghi đã phát '+JSON.stringify(d0));
 const rw=await pg.evaluate(()=>{const p=TDST.save.disu.paid[TDST.save.disu.cur.id];return p});
 await reload();await resume();const d1=await st();
 ok(d1.soul===d0.soul&&d1.inv===d0.inv&&d1.bk===d0.bk&&d1.coins===cpCoins+rw.c&&d1.paid===1,'D: tải lại lần 1: Linh Hồn/đồ/Phôi giữ nguyên (không nhân đôi), tiền = checkpoint + thưởng một lần '+JSON.stringify({cpCoins,rw,d1}));
 await reload();await resume();const d2=await st();
 ok(d2.soul===d0.soul&&d2.inv===d0.inv&&d2.bk===d0.bk&&d2.coins===d1.coins,'D: tải lại lần 2: không cộng thêm '+JSON.stringify(d2));
 const evg=await pg.evaluate(()=>{const s=TDST.save.disu;const m=TDST.EV('evGrant({c:999,soul:9},{inst:save.disu.cur})');return m.length});
 ok(evg===0,'D: gọi lại phát thưởng cho phiên đã phát: bị chặn');
 await pg.evaluate(()=>{TDST.G.sw=4;TDST.saveCP('ready',4)});await reload();await resume();const d3=await st();
 ok(d3.coins===d2.coins&&d3.soul===d0.soul,'D: qua checkpoint mới rồi tải lại: tiền không cộng hai lần '+JSON.stringify(d3));
 // ===== E: giới hạn 2 Huyết Quan / lượt, kể cả tải lại
 await pg.evaluate(()=>{window.__diR=null});await fresh(2);
 await pg.evaluate(()=>{for(const k in TDST.DISU_DEFS)if(k!=='huyetquan'&&!TDST.DISU_DEFS[k].test)TDST.DISU_DEFS[k].impl=0;});
 const e1=await pg.evaluate(()=>{window.__diElig=true;const G=TDST.G;let c=0;for(const sw of[2,3]){G.sw=sw;for(let i=0;i<2000;i++){G.ev=null;TDST.diSpawnTry();if(G.ev&&G.ev.dk==='huyetquan')break}if(G.ev&&G.ev.dk==='huyetquan'){c++;TDST.DISU_MECH.gamble.waveEnd(G.ev)}G.ev=null}TDST.saveCP('ready',4);return{c,seen:TDST.save.disu.run.seen.huyetquan|0}});
 await reload();await resume();await pg.evaluate(()=>{for(const k in TDST.DISU_DEFS)if(k!=='huyetquan'&&!TDST.DISU_DEFS[k].test)TDST.DISU_DEFS[k].impl=0;});
 const e2=await pg.evaluate(()=>{window.__diElig=true;const G=TDST.G;let c=0;for(const sw of[4,5]){G.sw=sw;G.level=10;for(let i=0;i<2000;i++){G.ev=null;TDST.diSpawnTry();if(G.ev&&G.ev.dk==='huyetquan'){c++;break}}G.ev=null}return{c,seen:TDST.save.disu.run.seen.huyetquan|0,n:TDST.save.disu.run.n}});
 ok(e1.c===1&&e1.seen===1&&e2.c===0&&e2.seen===1,'E: 1 Dị Sự/lượt, tải lại: không gặp thêm '+JSON.stringify({e1,e2}));
 // ===== F: kết quả cố định theo hạt giống, RNG riêng
 const f=await pg.evaluate(()=>{const seed=TDST.diHash('abc|3|2');const roll=()=>{const e={inst:{seed,q:0}};return TDST.hqRoll(2,e)};const a=roll();for(let i=0;i<1000;i++)Math.random();const b=roll();
  const dist={};for(let n=1;n<=4000;n++){const e={inst:{seed:TDST.diHash('r'+n+'|2|1'),q:0}};const o=TDST.hqRoll(0,e);dist[o]=(dist[o]||0)+1}return{a,b,dist}});
 ok(f.a===f.b,'F: cùng hạt giống ra cùng kết quả, Math.random của chiến đấu không ảnh hưởng: '+f.a);
 ok(Math.abs(f.dist.empty/4000-.35)<.03&&Math.abs(f.dist.chau/4000-.15)<.03,'F: phân bố bậc 0 khớp trọng số 35/30/20/15 '+JSON.stringify(f.dist));
 // ===== G: checkpoint cũ không có rid
 await fresh(2);await pg.evaluate(()=>{const s=TDST.save;delete s.cp.rid;s.cp.di={n:1,w:{2:1},seen:{huyetquan:1}};s.disu.run={id:'cu',n:9,w:{},seen:{}};TDST.EV('persist()')});
 await reload();await resume();await pg.evaluate(()=>{for(const k in TDST.DISU_DEFS)if(k!=='huyetquan'&&!TDST.DISU_DEFS[k].test)TDST.DISU_DEFS[k].impl=0;});
 const g=await pg.evaluate(()=>({rid:TDST.G.rid,cpRid:TDST.save.cp.rid,run:TDST.save.disu.run,st:TDST.G.state}));
 ok(g.rid&&g.rid===g.cpRid&&g.run.n===1&&g.run.seen.huyetquan===1&&g.run.id===g.rid,'G: checkpoint cũ (không rid): chạy tiếp, lấy bộ đếm từ cp.di '+JSON.stringify(g));
 // ===== H: điều kiện xuất hiện H10
 const h=await pg.evaluate(()=>{window.__diElig=true;const G=TDST.G,c=[];for(const[sw,lv]of[[1,10],[2,7],[2,8],[5,10],[6,10]]){G.sw=sw;G.level=lv;let k=0;const s=TDST.save.disu.run;for(let i=0;i<300;i++){s.w={};s.n=0;s.seen={};G.ev=null;TDST.diSpawnTry();if(G.ev&&G.ev.dk==='huyetquan')k++}G.ev=null;c.push(sw+'/'+lv+':'+k)}return c});
 ok(/^1\/10:0$/.test(h[0])&&/:0$/.test(h[1])&&!/:0$/.test(h[2])&&!/:0$/.test(h[3])&&/:0$/.test(h[4]),'H: ải 2–5, cấp ≥8 (ải/cấp:số lần trong 300 cơ hội) '+h.join(' '));
 await pg.screenshot({path:`${OUT}/reload_${W}x${H}.png`});
 }catch(x){R.push('DỪNG: '+x.message.split('\n')[0])}
 console.log(R.join('\n'));const E=errs.map(String).filter(x=>!/404/.test(x));console.log('lỗi trang (trừ 404):',E.length,E.slice(0,6));await b.close()})();
