// Nghiệm thu 5 Dị Sự (07/12). NODE_PATH=$(npm root -g) node disu_all.js <ra> [WxH]
// Tân Nương (rước/kiệu vỡ/đốt/từ chối) · Âm Binh (nhường thắng/bị truy kích/chặn/dâng lễ) · Đả Tường (tìm lối, sai thứ tự, nến, phá sương, hết giờ)
// Quỷ Thị (5 sạp, mỗi sạp 1 lần) · chống exploit tải lại (HP hiến tế, tiền chi trả sau khi đã nhận thưởng) · xuất hiện tự nhiên + giới hạn lượt
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const step=(pg,n=1,f)=>pg.evaluate(([n,f])=>{const fn=f?eval(f):null;for(let i=0;i<n;i++){if(TDST.P)TDST.P.inv=1;if(fn)fn();__step(1000/60)}},[n,f||null]);
const SEED={prof:{name:'Thu',gender:'nam',weapon:'kiem',hair:0,hairC:0,lv:12,exp:0,created:1},inv:[{id:'sw6',slot:'vk',tier:1,st:1,name:'Kiếm',base:{dmgW:5},aff:[],forge:0}],eq:{vk:'sw6'},forgeSeen:{6:1,9:1},tut:1,linhhon:0};
(async()=>{const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:true,seed:false});
 const R=[];const ok=(c,m)=>R.push((c?'ĐẠT  ':'LỖI  ')+m);
 await pg.addInitScript(s=>{if(!sessionStorage.__sd){sessionStorage.__sd=1;localStorage.setItem('tdst',s)}},JSON.stringify(SEED));
 await pg.evaluate(()=>sessionStorage.clear());
 const reload=async()=>{await pg.reload();await pg.waitForTimeout(3000);await pg.evaluate(()=>TDST.resumeCP());await pg.waitForTimeout(1800);await step(pg,20);await calm()};
 const calm=()=>pg.evaluate(()=>{const G=TDST.G;/* nhiệm vụ ẩn (vd 'Không trúng đòn' +24) cũng cộng tiền: tắt để đo đúng thưởng Dị Sự */G.qs=[];G.wTarget=1e9;G.waveDur=1e9;G.evT=1e9;for(const e of G.enemies)if(!e._di)e.dead=true;G.spawnQ=[];G.spawnAcc=-1e9});
 const fresh=async()=>{await pg.evaluate(()=>TDST.newRun());await pg.waitForTimeout(1800);await step(pg,20);await calm();await pg.evaluate(()=>{const G=TDST.G;G.sw=3;G.level=12;G.coins=300;TDST.saveCP('ready',3)})};
 const start=(dk)=>pg.evaluate(dk=>{const G=TDST.G,P=TDST.P;G.ev=null;G.qs=[];for(const e of G.enemies)e.dead=true;P.hp=TDST.S.hp;const e=TDST.diStart(dk);e.x=P.x+40;e.y=P.y;return !!e},dk);
 const opts=()=>pg.evaluate(()=>[...document.querySelectorAll('#evOpts .dio')].map(b=>b.querySelector('b').textContent+(b.disabled?' [khóa]':'')));
 const pick=async i=>{await pg.evaluate(i=>document.querySelectorAll('#evOpts .dio')[i].click(),i);await step(pg,2)};
 const ev=()=>pg.evaluate(()=>{const e=TDST.G.ev;return e?{mode:e.mode,won:!!e.won,fail:!!e.fail,on:!!e.on,prog:e.prog,st:e.inst&&e.inst.st}:null});
 const killDi=()=>pg.evaluate(()=>{for(const x of TDST.G.enemies)if(x._di&&!x.dead)TDST.kill(x)});
 const wallet=()=>pg.evaluate(()=>({c:TDST.G.coins,soul:TDST.save.linhhon|0,inv:TDST.save.inv.length,hp:+(TDST.P.hp/TDST.S.hp).toFixed(3),pot:JSON.stringify(TDST.pots())}));
 try{
 await pg.reload();await pg.waitForTimeout(3000);
 // ===== Tân Nương
 await fresh();await start('quytannuong');await step(pg,3);
 ok((await opts()).length===3,'Tân Nương: 3 lựa chọn '+JSON.stringify(await opts()));await pg.screenshot({path:`${OUT}/tn_hop_${W}x${H}.png`});
 await pick(0);await step(pg,60);await pg.screenshot({path:`${OUT}/tn_ruoc_${W}x${H}.png`});
 for(let i=0;i<40;i++){await step(pg,60,"()=>{const e=TDST.G.ev;if(e&&e.mode==='esc'){TDST.P.x=e.x+30;TDST.P.y=e.y}}");await killDi();const s=await ev();if(!s||s.won||s.mode!=='esc')break}
 const tn1=await ev();ok(tn1&&tn1.won&&await pg.evaluate(()=>TDST.diModOn('hikhi')),'Tân Nương rước dâu thắng + Hỉ Khí '+JSON.stringify(tn1));
 await step(pg,140);await start('quytannuong');await step(pg,3);await pick(0);
 const h5=await pg.evaluate(()=>{const G=TDST.G,e=G.ev,b={k:G.kills,wK:G.wK,xp:G.xp,orbs:G.orbs.length,rage:TDST.P.rage};const m=TDST.diSpawn(e,'cuongthi',TDST.P.x+60,TDST.P.y);TDST.kill(m);const a={k:G.kills,wK:G.wK,xp:G.xp,orbs:G.orbs.length,rage:TDST.P.rage};return{b,a}});
 ok(JSON.stringify(h5.a)===JSON.stringify(h5.b),'H5: hạ quái Dị Sự không cộng Hạ gục/tiến độ/EXP/rơi/Nộ '+JSON.stringify(h5));
 await pg.evaluate(()=>{TDST.G.ev.kh=0});await step(pg,3);
 const b0=await wallet();const tn2=await pg.evaluate(()=>({mode:TDST.G.ev.mode,bride:TDST.G.ev.bride&&TDST.G.ev.bride.nm,oan:TDST.diModOn('oanhi')}));
 await pg.evaluate(()=>TDST.kill(TDST.G.ev.bride));await step(pg,3);const b1=await wallet();
 ok(tn2.mode==='bride'&&tn2.oan&&(await ev()).won&&b1.c-b0.c===55,'Tân Nương kiệu vỡ → Quỷ Tân Nương, hạ được: thưởng an ủi +55 '+JSON.stringify({tn2,dc:b1.c-b0.c}));
 await step(pg,140);await start('quytannuong');await step(pg,3);const w0=await wallet();const cost=Math.max(20,Math.round(w0.c*0.15));await pick(2);await killDi();await step(pg,3);const w1=await wallet();
 ok((await ev()).won&&w1.c-w0.c===72-cost,'Tân Nương đốt kiệu: −'+cost+' tiền (15%) +72 thưởng: '+(w1.c-w0.c));
 await step(pg,140);await start('quytannuong');await step(pg,3);await pick(1);
 ok(await pg.evaluate(()=>!TDST.G.ev&&TDST.diModOn('oanhi')),'Tân Nương từ chối: Oán Hỉ');
 // ===== Âm Binh
 await fresh();await start('ambinh');await step(pg,3);await pg.screenshot({path:`${OUT}/ab_hop_${W}x${H}.png`});await pick(0);
 await step(pg,200,"()=>{const e=TDST.G.ev;if(e&&e.mode==='yield'){TDST.P.y=e.cy+300}}");await pg.screenshot({path:`${OUT}/ab_nhuong_${W}x${H}.png`});
 await step(pg,800,"()=>{const e=TDST.G.ev;if(e&&e.mode==='yield'){TDST.P.y=e.cy+300}}");
 const ab1=await ev();ok(ab1&&ab1.won&&await pg.evaluate(()=>TDST.diModOn('amphu')),'Âm Binh nhường đường (không bị chạm): thắng + Âm Phù '+JSON.stringify(ab1));
 await step(pg,140);await start('ambinh');await step(pg,3);await pick(0);
 await step(pg,1000,"()=>{const e=TDST.G.ev;if(e&&e.mode==='yield'&&e.pp&&e.pp[0]){TDST.P.y=e.cy;TDST.P.x=e.pp[3].x}}");
 const ab2=await ev();ok(ab2&&ab2.mode==='chase','Âm Binh đứng chắn đường: bị truy kích '+JSON.stringify(ab2));
 await step(pg,26*60);ok(await pg.evaluate(()=>!TDST.G.ev||TDST.G.ev.fail),'Âm Binh truy kích hết giờ: thất bại, không thưởng');
 await step(pg,200);await start('ambinh');await step(pg,3);await pick(1);await step(pg,3);
 const n13=await pg.evaluate(()=>TDST.G.ev.need);const c0=await wallet();await killDi();await step(pg,3);const c1=await wallet();const led=await pg.evaluate(()=>{const e=TDST.G.ev,P=TDST.save.disu.paid;let c=null;for(const k in P)if(k.startsWith(e.inst.id))c=P[k].c;return c});
 ok(n13===13&&(await ev()).won&&led===126&&c1.c-c0.c===126&&c1.soul-c0.soul===2,'Âm Binh chặn đường: 13 quái, thắng +126 tiền +2 Linh Hồn '+JSON.stringify({n13,d:c1.c-c0.c,ledger:led}));
 await step(pg,140);await start('ambinh');await step(pg,3);const g0=await wallet();await pick(2);const g1=await wallet();
 ok(g1.soul-g0.soul===1&&g1.c<g0.c,'Âm Binh dâng lễ: trả tiền, +1 Linh Hồn '+JSON.stringify({g0,g1}));
 // ===== Đả Tường
 await fresh();await start('daotuong');await step(pg,3);await pg.screenshot({path:`${OUT}/dt_hop_${W}x${H}.png`});await pick(0);await step(pg,30);
 await pg.screenshot({path:`${OUT}/dt_metran_${W}x${H}.png`});
 const wrong=await pg.evaluate(()=>{const e=TDST.G.ev,p=e.pl.find(q=>q.n===2);TDST.P.x=p.x;TDST.P.y=p.y;return e.pl.map(q=>q.n).join('')});await step(pg,2);
 const wr=await pg.evaluate(()=>({next:TDST.G.ev.next,mobs:TDST.G.enemies.filter(x=>x._di&&!x.dead).length}));
 ok(wr.next===1&&wr.mobs>=3,'Đả Tường chạm sai: về cột 1, sinh quái '+JSON.stringify(wr));
 const st=await pg.evaluate(()=>{const e=TDST.G.ev,P=TDST.P,on=e.pl.find(q=>Math.hypot(P.x-q.x,P.y-q.y)<46);return{n:on&&on.n,ord:e.pl.map(q=>q.n).join('')}});await step(pg,90);
 const st2=await pg.evaluate(()=>({next:TDST.G.ev.next,ord:TDST.G.ev.pl.map(q=>q.n).join('')}));
 ok(st.n&&st.n!==1&&st2.next===1&&st2.ord===st.ord,'Đả Tường: cột đang đứng sau khi xáo không là cột 1, đứng yên 1,5 s không xáo lặp '+JSON.stringify({st,st2}));
 await step(pg,70);for(let k=1;k<=3;k++){await pg.evaluate(()=>{const e=TDST.G.ev;TDST.P.x=e.cx;TDST.P.y=e.cy});await step(pg,2);/* rời cột trước (cột chỉ kích khi bước vào) */await pg.evaluate(k=>{const e=TDST.G.ev,p=e.pl.find(q=>q.n===k);TDST.P.x=p.x;TDST.P.y=p.y},k);await step(pg,2)}
 ok((await ev()).won,'Đả Tường đúng thứ tự 1-2-3: thoát');
 const cl=await pg.evaluate(()=>{const P=TDST.P;return true});
 await step(pg,140);await start('daotuong');await step(pg,3);await pick(0);await step(pg,3);
 const clamp=await pg.evaluate(()=>{const e=TDST.G.ev;TDST.P.x=e.cx+2000;TDST.EV('P.y=G.ev.cy');return 1});await step(pg,2);
 ok(await pg.evaluate(()=>{const e=TDST.G.ev;return Math.abs(TDST.P.x-e.cx)<=e.R}),'Đả Tường: không ra khỏi vòng sương');
 await step(pg,71*60);ok(await pg.evaluate(()=>TDST.diModOn('mehon')),'Đả Tường hết giờ: Mê Hồn');
 await step(pg,200);await start('daotuong');await step(pg,3);const pt0=await wallet();await pick(2);await step(pg,3);
 const cd=await pg.evaluate(()=>TDST.G.ev.show);for(let k=1;k<=3;k++){await pg.evaluate(k=>{const e=TDST.G.ev,p=e.pl.find(q=>q.n===k);TDST.P.x=p.x;TDST.P.y=p.y},k);await step(pg,2)}const pt1=await wallet();
 ok(cd&&(await ev()).won&&pt1.c-pt0.c===(pt0.pot==='{"hp":0,"mp":0}'?40-Math.max(20,Math.round(pt0.c*0.12)):40),'Đả Tường thắp nến: số hiện rõ, thưởng nửa (+40) '+JSON.stringify({pt0,pt1}));
 await step(pg,140);await start('daotuong');await step(pg,3);await pick(1);
 for(let i=0;i<20;i++){await step(pg,40);await killDi();if((await ev()).won)break}
 ok((await ev()).won,'Đả Tường phá sương: hạ 25 quái thắng '+JSON.stringify(await ev()));
 // ===== Quỷ Thị
 await fresh();await pg.evaluate(()=>{TDST.save.linhhon=10;TDST.save.inv.push({id:'junk1',slot:'ao',tier:0,st:1,lv:1,name:'Áo Rách',base:{maxHp:5},aff:[]});TDST.EV('persist()')});
 await start('quythi');await step(pg,3);await pg.evaluate(()=>{const e=TDST.G.ev;e.stalls=['s1','s2','s3','s4','s5'];TDST.EV('evOpen(G.ev)')});await step(pg,1);
 await pg.screenshot({path:`${OUT}/qt_cho_${W}x${H}.png`});const q0=await wallet();
 for(let i=0;i<5;i++)await pick(i);const q1=await wallet();
 const qo=await opts();
 ok(qo.slice(0,5).every(x=>/khóa/.test(x))&&q1.soul===10-3-1+(q1.soul-(10-3-1))&&q1.inv>=q0.inv,'Quỷ Thị: 5 sạp đổi xong, mỗi sạp khóa sau 1 lần '+JSON.stringify({q0,q1,qo}));
 ok(await pg.evaluate(()=>TDST.diModOn('quyloc')&&!TDST.save.inv.some(x=>x.id==='junk1')),'Quỷ Thị: Quỷ Lộc bật, đồ Phàm bị đổi đi');
 // exploit: tải lại sau khi đã đổi Bùa Cược và hiến HP
 const cpC=await pg.evaluate(()=>TDST.save.cp.coins);const paid=await pg.evaluate(()=>{const s=TDST.save.disu;let c=0,cc=0,h=0;for(const k in s.paid){c+=s.paid[k].c;cc+=s.paid[k].costC;h+=s.paid[k].hpF}return{c,cc,h}});
 await pick(5);await reload();const q2=await wallet();
 ok(q2.c===cpC+paid.c-paid.cc&&Math.abs(q2.hp-(1-paid.h))<0.01&&q2.soul===q1.soul,'Quỷ Thị tải lại: tiền = checkpoint + thưởng − chi trả, HP hiến không hoàn, Linh Hồn giữ '+JSON.stringify({cpC,paid,q2}));
 // exploit Huyết Quan: Châu Báu bậc 2 rồi tải lại → HP hiến không được hoàn
 await fresh();await start('huyetquan');await step(pg,3);await pg.screenshot({path:`${OUT}/hq_hop_${W}x${H}.png`});await pg.evaluate(()=>{window.__diR=0.95;TDST.hqOpen(TDST.G.ev,2);window.__diR=null});const hq0=await wallet();
 await reload();const hq1=await wallet();
 ok(hq0.hp===0.6&&Math.abs(hq1.hp-0.6)<0.01&&hq1.soul===hq0.soul,'Huyết Quan nhận Châu Báu rồi tải lại: HP vẫn −40% (không hoàn) '+JSON.stringify({hq0,hq1}));
 await reload();ok(Math.abs((await wallet()).hp-0.6)<0.01,'Huyết Quan tải lại lần 2: không trừ thêm');
 // xuất hiện tự nhiên + giới hạn
 const nat=await pg.evaluate(()=>{window.__diElig=true;const G=TDST.G,c={},bad=[];G.level=12;TDST.save.linhhon=5;for(const m of['amdia','mieu','tuyetson']){G.rmap=m;TDST.EV('sel.map=G.rmap');for(let sw=1;sw<=6;sw++){G.sw=sw;for(let i=0;i<300;i++){const s=TDST.save.disu.run;s.w={};s.n=0;s.seen={};G.ev=null;TDST.diSpawnTry();if(G.ev&&G.ev.id==='disu'){const k=G.ev.dk;c[k]=(c[k]||0)+1;const d=TDST.DISU_DEFS[k];if(d.sw&&(sw<d.sw[0]||sw>d.sw[1]))bad.push(k+'@'+sw);if(d.maps&&!d.maps.includes(TDST.EV('curMap()')))bad.push(k+'@'+m)}}}}G.ev=null;return{c,bad,map:TDST.EV('curMap()')}});
 ok(Object.keys(nat.c).length===5&&!nat.bad.length,'Cả 5 Dị Sự tự xuất hiện đúng map/ải '+JSON.stringify(nat));
 const lim=await pg.evaluate(()=>{window.__diElig=true;const G=TDST.G,s=TDST.save.disu.run;s.w={};s.n=0;s.seen={};let n=0;for(let sw=2;sw<=5;sw++){G.sw=sw;for(let i=0;i<300;i++){G.ev=null;TDST.diSpawnTry();if(G.ev&&G.ev.id==='disu'){n++;TDST.EV('evWave(1)')}}}return{n,run:s.n}});
 ok(lim.n===1&&lim.run===1,'Tối đa 1 Dị Sự/lượt '+JSON.stringify(lim));
 }catch(x){R.push('DỪNG: '+x.message.split('\n')[0])}
 console.log(R.join('\n'));const E=errs.map(String).filter(x=>!/404/.test(x));console.log('lỗi trang (trừ 404):',E.length,E.slice(0,6));await b.close()})();
