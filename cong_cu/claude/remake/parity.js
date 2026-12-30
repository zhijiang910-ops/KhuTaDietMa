// So KẾT QUẢ mô phỏng từng tick giữa 2 bản game, cùng kịch bản + input + seed.
// NODE_PATH=$(npm root -g) node parity.js <game A> <game B> [kịch bản,...]   (mã thoát 1 nếu lệch)
// Bản remake chạy ở chế độ __rngParity=1: mọi luồng RNG gộp về Math.random như bản cũ, để so được từng con số.
const path=require('path');const L=require('../rec_lib');
const [A,B]=[process.argv[2],process.argv[3]].map(p=>path.resolve(p));
const SC={
 ms_basic:{sect:'maoson',w:'kiem',mode:'train',sec:12,keys:{}},
 ms_q:{sect:'maoson',w:'kiem',mode:'train',sec:14,keys:{KeyQ:[30,200,460,620]},noBasic:1},
 ms_kit:{sect:'maoson',w:'kiem',mode:'route',sec:30,rot:1},
 quyen_kit:{sect:'thiencuong',w:'quyen',mode:'route',sec:30,rot:1},
 thuong_kit:{sect:'phucma',w:'truong',mode:'route',sec:30,rot:1},
 cung_kit:{sect:'truyhon',w:'cung',mode:'route',sec:30,rot:1},
 ms_boss:{sect:'maoson',w:'kiem',mode:'boss',sec:30,rot:1},
 ms_chet:{sect:'maoson',w:'kiem',mode:'route',sec:45,rot:0,mortal:1},
 than_giang:{sect:'maoson',w:'kiem',mode:'route',sec:25,rot:1,god:1}};
const pickS=(process.argv[4]||Object.keys(SC).join(',')).split(',');
async function run(root,s){const {b,pg,errs}=await L.open(root,{gender:'nam',w:852,h:393,forge:6});
 await pg.addInitScript(([sect,w])=>{window.__rngParity=1;window.__noDyn=1;try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect=sect;o.prof.weapon=w;localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}},[s.sect,s.w]);
 await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(4000);
 await pg.evaluate(()=>TDST.EV("loadSectAssets(SECT_ALIAS[save.prof.sect]||save.prof.sect)")).catch(()=>{});
 await pg.evaluate(m=>TDST.EV(m==='train'?'startTraining()':'newRun(true)'),s.mode);
 for(let i=0;i<60;i++){await pg.waitForTimeout(250);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
 await pg.waitForLoadState('networkidle').catch(()=>{});await pg.waitForTimeout(1000);
 const r=await pg.evaluate(s=>{clearInterval(__auto);const E=x=>TDST.EV(x);
  E('render=function(){}');/* chỉ so mô phỏng, bỏ vẽ cho nhanh */{const C=131072;for(let i=0;i<3;i++)__step(C-performance.now())}/* mốc đồng hồ ảo giống hệt nhau, tránh lệch làm tròn */
  // PRNG cố định, đồng hồ thật bị khóa
  let a=20261230;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const T0=1800000000000;Date.now=()=>T0;
  /* dựng LẠI trận ngay trong lượt đồng bộ này: tài nguyên đã nóng, không còn hẹn giờ thật chen vào */
  E("loadGate=function(){};window.__LOADING=false;if(window.TTL){TTL.onWave=function(){};TTL.reset()}");
  E(s.mode==='train'?'startTraining()':'newRun(true)');
  if(s.mode!=='train')E(`startWave(${s.mode==='boss'?5:1})`);
  E(`(()=>{G.t=0;P.t=0;G.evT=1e9;G.ttlHold=0;G.paused=false;for(const x of P.kit.act)if(!x.lvl)x.lvl=1;if(!P.kit.ult.lvl)P.kit.ult.lvl=1;for(const x of P.kit.act)x.cd=0;P.kit.ult.cd=0;P.kit.basic.cd=${s.noBasic?1e9:0};P.mp=S.mp;P.hp=S.hp})()`);
  if(s.mode==='train')E(`(()=>{trPanel=function(){};for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];P.x=1600;P.y=1140;P.facing=1;for(const dx of [120,210,300]){spawnEnemy('coc',1600+dx,1140+(dx%2?14:-14))}for(const e of G.enemies){e.hp=e.mhp=e.maxHp=1e9}})()`);
  let hits=0,hurts=0;{const g=TDST.G;let d=g.dmgDealt||0,w=g.wT||0;Object.defineProperty(g,'dmgDealt',{get(){return d},set(v){if(v>d)hits++;d=v}});Object.defineProperty(g,'wT',{get(){return w},set(v){if(v>w)hurts++;w=v}})}
  const key=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true}));
  const tr=[],MV=['KeyD','KeyS','KeyA','KeyW'];let held=null,godN=0;const n=s.sec*60,mark=[];
  for(let i=0;i<n;i++){const G=TDST.G,P=TDST.P;
   for(const k in s.keys||{})if(s.keys[k].includes(i)){key(k,1)}else if(s.keys[k].includes(i-3))key(k,0);
   if(s.god){if(i===20)P.rage=100;if(i===21)key('KeyR',1);if(i===24)key('KeyR',0);if(P.form==='god')godN++}
   if(s.rot){const c=['KeyQ','KeyF','KeyC','KeyX','KeyV'][(i/45|0)%5];if(i%45===0)key(c,1);if(i%45===3)key(c,0);if(i%170===90)key('Space',1);if(i%170===92)key('Space',0);
    const m=MV[(i/80|0)%4];if(m!==held){if(held)key(held,0);key(m,1);held=m}}
   if(!s.mortal&&P.hp<TDST.S.hp*.4)P.hp=TDST.S.hp;if(s.rot&&P.mp<30)P.mp=TDST.S.mp;
   __step(1000/60);
   let ex=0,ey=0,eh=0,es=0;for(const e of G.enemies){ex+=e.x;ey+=e.y;eh+=e.hp;es+=(e.stun||0)+(e.slowT||0)}
   tr.push([P.x,P.y,P.hp,P.mp,P.combo,P.rage,P.kit.act.reduce((q,x)=>q+x.cd,0)+P.kit.ult.cd,P.kit.basic.cd>1e8?0:P.kit.basic.cd,G.enemies.length,ex,ey,eh,es,G.kills,G.coins,G.xp,G.level,hits,hurts,G.pproj.length,G.eproj.length,G.state==='play'?1:0].map(v=>+Number(v).toFixed(4)));
   if(G.state!=='play'&&G.state!=='break')break}
  const G=TDST.G,sv=TDST.save;return{tr,godN,hits,hurts,kills:G.kills,dmg:Math.round(G.dmgDealt),state:G.state,ngoc:sv.ngoc|0,hon:sv.linhhon|0,exp:sv.prof.exp|0,rnd:a}},s);
 await b.close();return{...r,errs:errs.filter(e=>!/404|Failed to load/.test(e)).length}}
(async()=>{const T0=Date.now(),N='px py hp mp combo rage cd bcd nE ex ey ehp est kills coins xp lvl hits hurts pproj eproj play'.split(' ');let bad=0;
 const one=async k=>{const s=SC[k];const [x,y]=await Promise.all([run(A,s),run(B,s)]);let d=-1,cols=[];const n=Math.max(x.tr.length,y.tr.length);
  for(let i=0;i<n;i++){const p=x.tr[i],q=y.tr[i];if(!p||!q){d=i;cols=['độ dài '+x.tr.length+'/'+y.tr.length];break}const c=p.map((v,j)=>v!==q[j]?N[j]+':'+v+'→'+q[j]:0).filter(Boolean);if(c.length){d=i;cols=c;break}}
  const same=d<0&&['hits','hurts','kills','dmg','state','ngoc','hon','exp','rnd'].every(f=>x[f]===y[f]);if(!same||y.errs||(s.god&&!y.godN))bad++;
  const f=o=>`trúng ${o.hits} · bị đánh ${o.hurts} · hạ ${o.kills} · ST ${o.dmg} · ${o.state} · lỗi ${o.errs}${s.god?' · thần '+o.godN+' tick':''}`;
  console.log((same?'KHỚP ':'LỆCH ')+k+' '+x.tr.length+' tick | A: '+f(x)+' | B: '+f(y)+(d>=0?' | tick '+d+' '+cols.slice(0,6).join(' '):''))};
 const q=pickS.slice();await Promise.all([0,1].map(async()=>{while(q.length)await one(q.shift())}));console.log('xong '+Math.round((Date.now()-T0)/1000)+'s, lệch/lỗi: '+bad);
 process.exit(bad?1:0)})();
