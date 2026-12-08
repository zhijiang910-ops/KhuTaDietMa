// COMBAT HUD V5: chụp 10 trạng thái trong trận thật (đồng hồ ảo). NODE_PATH=$(npm root -g) node hud_v5.js <ra> [WxH] [dsf] [chỉ-trạng-thái,...]
const path=require('path');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const DSF=+(process.argv[4]||2);const ONLY=(process.argv[5]||'').split(',').filter(Boolean);
const fs=require('fs');fs.mkdirSync(OUT,{recursive:true});
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
const want=k=>!ONLY.length||ONLY.includes(k);
(async()=>{const mob=W<1000;const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:DSF,mobile:mob,forge:6});
 await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);
 await pg.evaluate(()=>{document.querySelector('#startBtn').click()});for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(60);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.evT=1e9;G.wTarget=40;G.wK=10;P.hp=TDST.S.hp;P.rage=40;for(const e of G.enemies)e.dead=true;G.spawnQ.length=0});
 const shot=async n=>{await step(pg,2);await pg.waitForTimeout(250);await pg.screenshot({path:`${OUT}/${n}_${W}x${H}.png`})};
 const R={};
 const hold=()=>pg.evaluate(()=>{const G=TDST.G;G.spawnQ.length=0;for(const e of G.enemies)if(!e.boss&&!e.nm)e.dead=true});
 if(want('s01')){await hold();await pg.evaluate(()=>{TDST.addStatus('toc',8,1);TDST.addStatus('cham',4,.3)});await step(pg,20);await pg.waitForTimeout(300);await shot('s01_thuong');
  R.rects=await pg.evaluate(()=>{const ids=['hb5','wtime','curRow','pauseBtn','ava','quests','stBar','vbars','godBtn','dashBtn','joy','combov'];const o={};for(const id of ids){const e=document.getElementById(id);if(!e||!e.offsetWidth||getComputedStyle(e).visibility==='hidden'||getComputedStyle(e).opacity==='0')continue;const r=e.getBoundingClientRect();o[id]=[r.left,r.top,r.right,r.bottom].map(Math.round)}
   const sk=[...document.querySelectorAll('#skills .sk')].filter(e=>e.offsetWidth).map(e=>e.getBoundingClientRect());let L=1e9,T=1e9,Rr=0,B=0;for(const r of sk){L=Math.min(L,r.left);T=Math.min(T,r.top);Rr=Math.max(Rr,r.right);B=Math.max(B,r.bottom)}if(sk.length)o.skills=[L,T,Rr,B].map(Math.round);return o});
  const k=Object.keys(R.rects),ov=[],out=[];for(let i=0;i<k.length;i++){const a=R.rects[k[i]];if(a[0]<-1||a[1]<-1||a[2]>W+1||a[3]>H+1)out.push(k[i]);for(let j=i+1;j<k.length;j++){const b=R.rects[k[j]];const x=Math.min(a[2],b[2])-Math.max(a[0],b[0]),y=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(x>2&&y>2&&!(['ava','stBar'].includes(k[i])&&['ava','stBar'].includes(k[j])))ov.push(k[i]+'×'+k[j]+' '+x+'x'+y)}}
  const area=['hb5','curRow','pauseBtn','ava','quests','vbars'].reduce((s,id)=>{const a=R.rects[id];return a?s+(a[2]-a[0])*(a[3]-a[1]):s},0);
  console.log(W+'x'+H,'chồng:',ov.join('; ')||'0','| ra ngoài:',out.join(',')||'0','| diện tích HUD trên+HP/MP:',(area/W/H*100).toFixed(1)+'%')}
 for(const [k,p] of [['s02',10],['s03',26],['s04',39]]){if(!want(k))continue;await pg.evaluate(p=>{TDST.G.wK=p},p);await hold();await step(pg,30);await shot(k+'_'+Math.round(p/40*100))}
 if(want('s05')){await pg.evaluate(()=>{TDST.G.wK=TDST.G.wTarget});for(const ms of [100,300,500,700,900,1100,1500]){await step(pg,Math.round(ms/16.7)-(R.l||0));R.l=Math.round(ms/16.7);await shot('s05_nhapan_'+ms)}}
 if(want('s06')){await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.clearing=0;G.waveChest=null;G.wavePortals=null;G.wave=10;const e=TDST.spawnEnemy('boss',P.x+260,P.y);G.boss=e;G.clearing=0});await step(pg,40);await shot('s06_bossfull');
  await pg.evaluate(()=>{const B=TDST.G.boss;B.hp=B.mhp*0.42});await step(pg,10);await shot('s07_bossmat');
  await pg.evaluate(()=>{const B=TDST.G.boss;TDST.kill(B)});for(const ms of [200,600,1200]){await step(pg,Math.round(ms/16.7));await shot('s08_bosschet_'+ms)}}
 if(want('s09')){await pg.evaluate(()=>{const P=TDST.P,S=TDST.S;P.hp=S.hp*0.22;P.mp=2});await step(pg,10);await shot('s09_maythap')}
 if(want('s10')){await pg.evaluate(()=>{const P=TDST.P;P.hp=TDST.S.hp;P.rage=100;P.godCd=0;P.transT=0});await step(pg,10);await shot('s10_thangiang')}
 if(want('s11')){await pg.evaluate(()=>{const G=TDST.G;G.ev=null;const e=TDST.diStart('ambinh');if(e)TDST.EV('evBegin(G.ev)')});for(let i=0;i<6;i++){await step(pg,10);await pg.waitForTimeout(120)}await shot('s11_disu')}
 if(want('s12')){await pg.evaluate(()=>TDST.EV('togglePause()'));await step(pg,30);await shot('s12_pause')}
 console.log('lỗi:',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,6));await b.close()})();
