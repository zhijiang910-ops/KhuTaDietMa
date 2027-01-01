// P0 + xác định + lưu/tải trong trận Lịch Luyện THẬT. NODE_PATH=$(npm root -g) node p0_core.js [thư mục game] [ảnh ra]
// Truyền thư mục legacy để thấy lỗi gốc (các mục đó phải LỖI trên legacy, ĐẠT trên 2.0).
const path=require('path');const L=require('../rec_lib');const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../../../game')),OUT=process.argv[3];
const R=[];const ok=(m,c,v)=>{R.push(!!c);console.log((c?'ĐẠT  ':'LỖI  ')+m+(v!==undefined?'  '+JSON.stringify(v):''))};
const HELP=()=>{window.E=x=>TDST.EV(x);window.stp=(n,ms)=>{for(let i=0;i<n;i++)__step(ms||1000/60)};
 window.quiet=()=>{clearInterval(__auto);E("loadGate=function(){};window.__LOADING=false;if(window.TTL){TTL.onWave=function(){};TTL.reset()}")};
 window.snap=()=>{const G=TDST.G,P=TDST.P;return JSON.stringify([G.t,P.x,P.y,P.hp,P.mp,G.kills,G.dmgDealt,G.coins,G.xp,G.level,G.enemies.map(e=>[e.type,e.x,e.y,e.hp,e.st]),G.pproj.length,G.eproj.length,G.spawnQ.length])}};
const FAST="render=function(){}";
async function open(o={}){const r=await L.open(ROOT,{gender:'nam',compat:false,w:852,h:393,forge:6,...o});await r.pg.evaluate(HELP);await r.pg.evaluate(()=>quiet());return r}
const start=(pg,sw=1)=>pg.evaluate(sw=>{E('newRun(true)');E(`startWave(${sw})`);E('G.evT=1e9;G.ttlHold=0;if(typeof diRunNew==="function")diRunNew()')},sw);
(async()=>{
 await Promise.all([
 (async()=>{const {b,pg,errs}=await open();await start(pg);
  const p=await pg.evaluate(()=>{stp(900);const a=snap(),n=TDST.G.enemies.length,t=TDST.G.t;E('togglePause()');stp(600);const c=snap();E('togglePause()');stp(60);return{same:a===c,n,t,run:TDST.G.t>t+.9}});
  ok('Tạm dừng 10 giây giữa trận: không gì thay đổi',p.same&&p.n>0&&p.t>10,{quai:p.n,t:+p.t.toFixed(1)});ok('Tiếp tục thì trận chạy lại',p.run);
  if(OUT)await pg.screenshot({path:OUT+'/p0_tran.png'});
  const f=await pg.evaluate(async()=>{const t0=TDST.G.t;E('fade(()=>{})');E('togglePause()');const s=()=>({menu:!document.querySelector('#pause').hidden,p:TDST.G.paused});const a=s();await new Promise(r=>setTimeout(r,900));const c=s(),t1=TDST.G.t;stp(120);const d=TDST.G.t-t1;if(TDST.G.paused)E('togglePause()');return{a,c,d}});
  ok('Bấm Tạm dừng lúc đang chuyển cảnh: chuyển xong trận vẫn đứng yên sau menu',f.a.menu&&f.c.menu&&f.c.p&&f.d===0,f);
  const n=await pg.evaluate(()=>{const P=TDST.P,o={};document.querySelector('#pause').hidden=true;P.inv=0;P.hp=50;E('hurtPlayer(NaN,null)');o.hurt=P.hp;P.hp=50;P.hp=NaN;o.set=P.hp;P.hp=50;P.mp=20;P.mp-=undefined;o.mp=P.mp;const e=TDST.G.enemies.find(e=>!e.dead)||TDST.spawnEnemy('can',P.x+90,P.y);const h=e.hp;E('window.__e=G.enemies.find(e=>!e.dead);hit(__e,NaN,H({}),P.x,P.y)');o.ehp=e.hp===h;o.dmg=Number.isFinite(TDST.G.dmgDealt);return o});
  ok('NaN không lọt vào máu, nội lực, máu quái, tổng sát thương',n.hurt===50&&n.set===50&&n.mp===20&&n.ehp&&n.dmg,n);
  const k=await pg.evaluate(()=>{dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD'}));dispatchEvent(new Event('blur'));const paused=TDST.G.paused;E("if(G.paused)togglePause()");TDST.P.kx=0;stp(30);const x=TDST.P.x;stp(30);return{paused,di:Math.abs(TDST.P.x-x)}});
  ok('Mất tiêu điểm: tự dừng và không kẹt phím chạy',k.paused&&k.di<1,k);
  ok('Không lỗi trang',errs.filter(e=>!/404|Failed to load|NaN/.test(e)).length===0,errs.filter(e=>!/404|Failed to load|NaN/.test(e)).slice(0,3));await b.close()})(),
 (async()=>{const {b,pg}=await open();await pg.evaluate(f=>E(f),FAST);await start(pg);
  const c=await pg.evaluate(()=>{const S=TDST.save;const run=()=>{const G=TDST.G;for(const e of G.enemies)e.dead=true;G.spawnQ=[];E('G.waveChest={x:P.x,y:P.y,t:0,open:false}');const a=(S.inv||[]).length+(S.pend||[]).length+JSON.stringify(S.mats||S.mat||{})+JSON.stringify(S.tomes||S.phoi||S.bk||{}),c0=G.coins;E('G.clearing=0');const M=Math.random,l=window.KT&&KT.rng.loot;Math.random=()=>0.01;if(l)KT.rng.loot=()=>0.01;E('routeStageTick(1/60)');Math.random=M;if(l)KT.rng.loot=l;return{doi:a!==(S.inv||[]).length+(S.pend||[]).length+JSON.stringify(S.mats||S.mat||{})+JSON.stringify(S.tomes||S.phoi||S.bk||{}),c:G.coins-c0}};
   E("saveCP('ready',1)");const o=[];for(let i=0;i<14;i++){o.push(run());E('resumeCP()');E('G.evT=1e9;G.ttlHold=0')}return{lan1:o[0],sau:o.slice(1).filter(x=>x.doi).length}});
  ok('Tải lại mốc rồi mở lại cùng rương ải 13 lần: không nhân đồ vĩnh viễn',c.lan1.doi&&c.sau===0,c);
  const d=await pg.evaluate(()=>{const S=TDST.S,P=TDST.P,G=TDST.G;G.coins=123;P.mods.atk=7;E("saveCP('ready',2)");const cp=JSON.stringify(E('save.cp'));P.hp=0;E('endRun(false)');const st=TDST.G.state;const n1=TDST.save.ngoc|0;E('endRun(false)');const n2=TDST.save.ngoc|0;E('resumeCP()');return{st,hai_lan:n1===n2,coins:TDST.G.coins,mod:TDST.P.mods.atk,play:TDST.G.state,hp:TDST.P.hp>0,cp:!!cp}});
  ok('Gục ngã: thưởng tính một lần, mốc ải phục hồi đúng',d.st==='end'&&d.hai_lan&&d.coins===123&&d.mod===7&&d.hp,d);await b.close()})(),
 (async()=>{/* xác định: cùng seed, khác tần số quét / hiệu ứng / có hay không lớp hiển thị */
  const FN=async(pg,F)=>pg.evaluate(F=>{if(!window.KT)return null;E(F);const go=(hz,low,view)=>{E('LOWFX='+low);E('save.cp={mapSeed:"m"};window.__resumeCp=1');E('newRun(true)');E('window.__resumeCp=0;RNG.seed("a")');E('startWave(1)');E('G.evT=1e9;G.ttlHold=0;RNG.seed("co-dinh");CLOCK.reset();P.t=0;G.t=0;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl)');TDST.P.hp=TDST.S.hp;const n=20*hz;/* bấm chiêu theo BƯỚC mô phỏng, không theo khung: chiêu có khựng đòn làm mốc giây rơi vào giữa khung 30 Hz */let sec=-1;window.__bam=()=>{if(!(TDST.G.t<19.9))return;const q=Math.floor(TDST.G.t+1e-6);if(q!==sec){sec=q;TDST.P.mp=TDST.S.mp;for(const s of [...TDST.P.kit.act,TDST.P.kit.ult]){s.cd=0;s.lvl=Math.max(1,s.lvl)}E(`requestHumanSkill(['a0','a1','a2','u'][${q%4}])`)}};if(!window.__hk){window.__hk=1;E('(()=>{const u=update;update=function(dt){window.__bam&&window.__bam();return u(dt)}})()')}for(let i=0;i<n&&TDST.G.t<19.9;i++){__step(1000/hz)}while(TDST.G.t<19.99&&TDST.G.state==='play')__step(1000/60);return snap()};
    const a=go(60,false),h=[30,120,144].map(z=>go(z,false)===a),l=go(60,true)===a,j=JSON.parse(a);const kit=KT.registry.indexKits(TDST.WEAPONS);return{h,l,t:j[0],kills:j[5],dmg:Math.round(j[6]),a,dup:kit.dup,bad:kit.bad,n:Object.keys(kit.map).length}},F);
  const [x,y]=await Promise.all([open(),L.open(ROOT,{gender:'nam',compat:false,w:852,h:393,forge:6,noView:true}).then(async r=>{await r.pg.addInitScript(()=>{window.__noView=1});await r.pg.reload();await r.pg.waitForTimeout(2500);await r.pg.evaluate(HELP);await r.pg.evaluate(()=>quiet());return r})]);
  const b={close:()=>Promise.all([x.b.close(),y.b.close()])},[r,r2]=await Promise.all([FN(x.pg,FAST),FN(y.pg,FAST)]);
  if(r){ok('Cùng seed ở 30/120/144 Hz ra trận giống hệt 60 Hz',r.h.every(Boolean),{h:r.h,t:+r.t.toFixed(2),kills:r.kills,dmg:r.dmg});ok('Gỡ hẳn lớp hiển thị, trận vẫn ra y hệt',r.a===r2.a);ok('Registry: mọi chiêu có ID riêng, không trùng',!r.dup.length&&!r.bad.length&&r.n>10,{chieu:r.n,trung:r.dup});ok('Bật/tắt Giảm hiệu ứng không đổi kết quả trận',r.l)}else ok('Có lõi 2.0',false);await b.close()})(),
 (async()=>{/* hồ sơ thật: khóa ktdm2, save cũ nguyên vẹn */
  const {b,pg}=await open({saveKey:null});const r=await pg.evaluate(()=>{const raw=localStorage.getItem('tdst');TDST.save.ngoc=4321;TDST.persist();const k=localStorage.getItem('ktdm2');return{raw,cu:JSON.parse(localStorage.getItem('tdst')).ngoc,moi:k&&JSON.parse(k).ngoc,bk:localStorage.getItem('ktdm2_legacy_backup')===raw,id:k&&JSON.parse(k).prof.sectId}});
  ok('Save cũ `tdst` không bị ghi đè, có bản sao lưu nguyên văn',r.cu===undefined&&r.moi===4321&&r.bk,{moi:r.moi,sao_luu:r.bk,phai:r.id});
  await pg.reload();await pg.waitForTimeout(2500);const v=await pg.evaluate(()=>TDST.save.ngoc);ok('Tải lại trang giữ tiến độ',v===4321,v);await b.close()})()]);
 const f=R.filter(x=>!x).length;console.log((R.length-f)+'/'+R.length+' đạt');process.exit(f?1:0)})();
