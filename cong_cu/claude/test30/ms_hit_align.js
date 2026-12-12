// Đo lệch vị trí kiếm (đạn mssword/mstal) và hiệu ứng va chạm Mao Sơn. NODE_PATH=$(npm root -g) node ms_hit_align.js <ra> [WxH]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(3500);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 await ev('startTraining()');await pg.waitForTimeout(1500);await pg.evaluate(()=>clearInterval(window.__auto));
 await ev(`(()=>{trPanel=function(){};{const p=document.getElementById('trP');if(p)p.remove()}for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.pproj.length=0;
  P.x=1600;P.y=1140;G.cam.x=1600;G.cam.y=1140;P.facing=1;P.hp=1e9;P.mp=999;for(const s of P.kit.act)s.cd=1e9;P.kit.basic.cd=0;const q=spawnEnemy('coc',1830,1140);window.E=q||G.enemies[G.enemies.length-1]})()`);
 const log=[];let shot=0;
 for(let i=0;i<150;i++){const r=await pg.evaluate(()=>{TDST.P.hp=1e9;const n0=TDST.G.fx.length;__step(1000/60);const G=TDST.G,P=TDST.P,E=window.E||G.enemies[0];
   return {t:+G.t.toFixed(3),pp:G.pproj.filter(p=>p.kind==='mssword'||p.kind==='mstal').map(p=>[+p.x.toFixed(1),+p.y.toFixed(1),p.msb||0,p.kind,p.w]),fx:G.fx.slice(Math.max(0,n0-0)).filter(f=>f.T&&f.t<0.05).map(f=>[f.k,f.n||'',f.x==null?null:+f.x.toFixed(1),f.y==null?null:+f.y.toFixed(1)]).slice(0,8),E:[+E.x.toFixed(1),+E.y.toFixed(1),E.r,E.hp]}});
  log.push(r);
  if(r.pp.length&&r.pp[0][0]>1780&&shot<3){shot++;await pg.screenshot({path:`${OUT}/hit_${shot}.png`,clip:{x:W/2-60,y:H/2-110,width:400,height:200}})}}
 fs.writeFileSync(OUT+'/hit_log.json',JSON.stringify(log));console.log('errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,3));
 const hits=log.filter(r=>r.fx.length);console.log(hits.slice(0,12).map(r=>JSON.stringify(r)).join('\n'));await b.close()})();
