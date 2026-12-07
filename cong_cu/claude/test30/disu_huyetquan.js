// Kiểm prototype Huyết Quan (06/12). NODE_PATH=$(npm root -g) node disu_huyetquan.js <ra> [WxH]
// H3 hiến tế (trừ HP trực tiếp, bỏ qua khiên, không Nộ, khóa theo HP, xác nhận 1 lần); 4 kết quả; H5 quái Dị Sự không cho lợi ích thường;
// hết giờ, sang đợt, Bỏ đi; ép xuất hiện bằng __diForce; chụp hộp thoại, quan tài, dải trạng thái.
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const step=(pg,n=1)=>pg.evaluate(n=>{for(let i=0;i<n;i++){if(TDST.P)TDST.P.inv=1;__step(1000/60)}},n);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:0});
 const R=[];const ok=(c,m)=>R.push((c?'ĐẠT  ':'LỖI  ')+m);
 await pg.reload();await pg.waitForTimeout(3500);
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1200);
 await pg.evaluate(()=>{const g=document.querySelector('#startBtn');if(g)g.click()});await pg.waitForTimeout(3500);
 await step(pg,30);
 await pg.evaluate(()=>{const G=TDST.G;G.wTarget=1e9;G.waveDur=1e9;G.evT=1e9;for(const e of G.enemies)e.dead=true;G.spawnQ=[];G.spawnAcc=-1e9});
 const start=async(hpPct,r)=>{await pg.evaluate(([hp,r])=>{const G=TDST.G,P=TDST.P;G.ev=null;for(const e of G.enemies)e.dead=true;P.hp=TDST.S.hp*hp;window.__diR=r;const e=TDST.diStart('huyetquan');e.x=P.x+40;e.y=P.y},[hpPct,r]);await step(pg,3)};
 const opts=()=>pg.evaluate(()=>[...document.querySelectorAll('#evOpts .dio')].map(b=>({t:b.querySelector('b').textContent,off:b.disabled})));
 const pick=i=>pg.evaluate(i=>document.querySelectorAll('#evOpts .dio')[i].click(),i);
 try{
 // ép xuất hiện bằng __diForce (giả link ?disu=huyetquan)
 await pg.evaluate(()=>{TDST.G.ev=null;window.__diForce='huyetquan'});await step(pg,360);
 ok(await pg.evaluate(()=>!!(TDST.G.ev&&TDST.G.ev.dk==='huyetquan')),'__diForce sinh Huyết Quan');
 await pg.evaluate(()=>{const P=TDST.P,e=TDST.G.ev;e.x=P.x+150;e.y=P.y});await step(pg,10);await pg.screenshot({path:`${OUT}/hq_quantai_${W}x${H}.png`});
 // khóa theo HP
 await start(1,0.1);let o=await opts();
 ok(o.length===5&&o.slice(0,4).every(x=>!x.off),'HP 100%: 4 lựa chọn mở + Bỏ đi '+JSON.stringify(o.map(x=>x.off)));
 await pg.screenshot({path:`${OUT}/hq_hop_full_${W}x${H}.png`});
 await pick(4);await step(pg,2);
 await start(0.6,0.1);o=await opts();
 ok(!o[0].off&&!o[1].off&&o[2].off&&o[3].off,'HP 60%: 0,1 bậc mở; 2,3 bậc khóa '+JSON.stringify(o.map(x=>x.off)));
 await pg.screenshot({path:`${OUT}/hq_hop_60_${W}x${H}.png`});
 await pg.evaluate(()=>document.querySelectorAll('#evOpts .dio')[3].click());await step(pg,2);
 ok(await pg.evaluate(()=>!document.querySelector('#kyngo').hidden&&!TDST.G.ev.sac),'bấm lựa chọn bị khóa: không có gì xảy ra');
 await pick(4);await step(pg,2);ok(await pg.evaluate(()=>!TDST.G.ev),'Bỏ đi: đóng sự kiện');
 // hiến 2 bậc khi có khiên: trừ HP trực tiếp, khiên giữ, Nộ giữ, không reset noHit; kết quả Quan Rỗng
 await start(1,0.05);
 const pre=await pg.evaluate(()=>{const P=TDST.P,G=TDST.G;P.shield={hp:500,until:G.t+30};P.rage=37;G.noHit=9;return{hp:P.hp,S:TDST.S.hp}});
 await pick(2);await step(pg,1);
 const post=await pg.evaluate(()=>{const P=TDST.P,G=TDST.G;return{hp:P.hp,sh:P.shield.hp,rage:P.rage,noHit:+G.noHit.toFixed(2),ev:G.ev&&G.ev.out,open:!document.querySelector('#kyngo').hidden}});
 ok(Math.abs(pre.hp-post.hp-0.4*pre.S)<0.5&&post.sh===500&&post.rage===37&&post.noHit>=9&&!post.open,'hiến 2 bậc: −40% HP tối đa, khiên/Nộ không đổi, đóng hộp: '+JSON.stringify({pre,post}));
 ok(await pg.evaluate(()=>!TDST.G.ev),'r=0,05 bậc 2 ⇒ Quan Rỗng, sự kiện kết thúc');
 // Hồn Quan (bậc 0, r=0,5): H5
 await start(1,0.5);
 const b0=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;P.rage=20;return{kills:G.kills,wK:G.wK,coins:G.coins,soul:TDST.save.linhhon|0,orbs:G.orbs.length,rage:P.rage,qs:JSON.stringify(G.qs.filter(q=>q.k==='kill'||q.k==='elite').map(q=>q.k+':'+q.p)),qall:G.qs.map(q=>q.k+':'+q.p).join(','),xp:G.xp}});
 await pick(0);await step(pg,5);
 const m=await pg.evaluate(()=>{const e=TDST.G.ev;return{out:e.out,mobs:e.mobs.map(x=>x.type+(x._di?'*':'')),bar:document.querySelector('#diBar').innerText.replace(/\n/g,' | ')}});
 ok(m.out==='hon'&&m.mobs.length===5&&m.mobs.every(x=>x.endsWith('*')),'Hồn Quan: 5 quái gắn _di '+JSON.stringify(m));
 await pg.screenshot({path:`${OUT}/hq_bar_hon_${W}x${H}.png`});
 await pg.evaluate(()=>{for(const x of TDST.G.ev.mobs)TDST.kill(x)});await step(pg,3);
 const a0=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;return{won:!!(G.ev&&G.ev.won),kills:G.kills,wK:G.wK,coins:G.coins,soul:TDST.save.linhhon|0,orbs:G.orbs.length,rage:P.rage,qs:JSON.stringify(G.qs.filter(q=>q.k==='kill'||q.k==='elite').map(q=>q.k+':'+q.p)),qall:G.qs.map(q=>q.k+':'+q.p).join(','),xp:G.xp}});
 ok(a0.won,'Hồn Quan thắng');
 ok(a0.kills===b0.kills&&a0.wK===b0.wK&&a0.orbs===b0.orbs&&a0.rage===b0.rage&&a0.qs===b0.qs&&a0.xp===b0.xp,'H5: không Hạ gục, không tiến độ ải, không rơi EXP/xu/thuốc, không Nộ, không nhiệm vụ '+JSON.stringify({b0,a0}));
 ok(a0.coins-b0.coins===35&&a0.soul-b0.soul===1,'thưởng Hồn Quan bậc 0 (ải 1): +35 tiền, +1 Linh Hồn: '+(a0.coins-b0.coins)+'/'+(a0.soul-b0.soul));
 await step(pg,140);
 // Thi Biến (r=0,75): Huyết Trì Ác Quỷ Tinh Anh ×1,6 + độc
 await start(1,0.75);await pick(0);await step(pg,3);
 const t=await pg.evaluate(()=>{const e=TDST.G.ev,x=e.mobs[0];const ref=TDST.spawnEnemy('huyetthi',10,10);const r=ref.mhp;ref.dead=true;return{out:e.out,type:x.type,elite:x.elite,ratio:+(x.mhp/r).toFixed(2),doc:!!(TDST.P.st&&TDST.P.st.doc)}});
 ok(t.out==='thi'&&t.type==='huyetthi'&&t.elite&&t.ratio===1.6,'Thi Biến: Huyết Trì Ác Quỷ Tinh Anh ×1,6 máu '+JSON.stringify(t));
 const c1=await pg.evaluate(()=>TDST.G.coins);await pg.evaluate(()=>TDST.kill(TDST.G.ev.mobs[0]));await step(pg,3);
 ok(await pg.evaluate(c=>TDST.G.ev&&TDST.G.ev.won&&TDST.G.coins-c===55,c1),'Thi Biến thắng: +55 tiền (40+15×ải 1)');
 await step(pg,140);
 // Châu Báu bậc 3 (r=0,95): ×1,75
 await start(1,0.95);const c2=await pg.evaluate(()=>({c:TDST.G.coins,s:TDST.save.linhhon|0}));await pick(3);await step(pg,3);
 const cb=await pg.evaluate(c=>({won:!!(TDST.G.ev&&TDST.G.ev.won),out:TDST.G.ev&&TDST.G.ev.out,dc:TDST.G.coins-c.c,ds:(TDST.save.linhhon|0)-c.s,hp:+(TDST.P.hp/TDST.S.hp).toFixed(2)}),c2);
 ok(cb.won&&cb.out==='chau'&&cb.dc===172&&cb.ds===4&&cb.hp===0.4,'Châu Báu bậc 3: +172 tiền (98×1,75 làm tròn), +4 Linh Hồn (2×1,75), HP còn 40% '+JSON.stringify(cb));
 await step(pg,140);
 // hết giờ
 await start(1,0.5);await pick(0);await step(pg,91*60);
 ok(await pg.evaluate(()=>!TDST.G.enemies.some(x=>x._di&&!x.dead)),'hết 90 giây: quái Dị Sự biến mất');
 await step(pg,200);ok(await pg.evaluate(()=>!TDST.G.ev),'hết giờ: dọn sự kiện');
 // sang đợt
 await start(1,0.5);await pick(0);await step(pg,3);await pg.evaluate(()=>TDST.evWave(3));await step(pg,2);
 ok(await pg.evaluate(()=>!TDST.G.ev&&!TDST.G.enemies.some(x=>x._di&&!x.dead)),'sang đợt: hủy + dọn quái Dị Sự');
 // không tự xuất hiện khi chưa duyệt H10
 const n=await pg.evaluate(()=>{window.__diElig=true;for(const k in TDST.DISU_DEFS)if(k!=='huyetquan'&&!TDST.DISU_DEFS[k].test)TDST.DISU_DEFS[k].impl=0;const G=TDST.G,c={};G.sw=3;G.level=20;for(let i=0;i<2000;i++){G.ev=null;const s=TDST.save.disu.run;if(s){s.w={};s.n=0;s.seen={}}TDST.diSpawnTry();if(G.ev&&G.ev.id==='disu')c[G.ev.dk]=(c[G.ev.dk]||0)+1}G.ev=null;return c});
 ok(n.huyetquan===2000,'H10: chặng đủ điều kiện, ải 3, cấp 20: Huyết Quan đủ tư cách 2000/2000 '+JSON.stringify(n));
 const tg=await pg.evaluate(()=>{const G=TDST.G,s=TDST.save.disu.run,r={};for(const k of[5,19,20,35]){s.w={};s.n=0;s.seen={};G.ev=null;TDST.diSpawnTry({k,d:0,q:0,n:0});r[k]=!!(G.ev&&G.ev.dk==='huyetquan')}G.ev=null;return r});
 ok(!tg[5]&&!tg[19]&&tg[20]&&tg[35],'Điều kiện tự nhiên Huyết Quan: chỉ hiện khi đã hạ ≥20 quái trong ải '+JSON.stringify(tg));
 }catch(x){R.push('DỪNG: '+x.message.split('\n')[0])}
 console.log(R.join('\n'));const E=errs.map(String).filter(x=>!/404/.test(x));console.log('lỗi trang (trừ 404):',E.length,E.slice(0,6));await b.close()})();
