// Q Ngự Kiếm Quyết V1.3 trong game: 1/3/5 kiếm. NODE_PATH=$(npm root -g) node nkq_shot.js <ra> <qn> [WxH]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const QN=process.argv[3]||'1';const [W,H]=(process.argv[4]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1&hm318=1&msv7=1&qn='+QN);await pg.waitForTimeout(3500);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 await ev('startTraining()');await pg.waitForTimeout(1500);await pg.evaluate(()=>clearInterval(window.__auto));
 await ev(`(()=>{trPanel=function(){};{const p=document.getElementById('trP');if(p)p.remove()}for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.pproj.length=0;G.zones.length=0;
  P.x=1600;P.y=1140;G.cam.x=1600;G.cam.y=1140;P.facing=1;P.hp=1e9;P.mp=999;for(const s of P.kit.act)s.cd=0;P.kit.basic.cd=1e9;
  for(const dx of [210,300,390]){const q=spawnEnemy('coc',1600+dx,1140+(dx%2?10:-10))}for(const e of G.enemies){e.hp=1e9;e.maxHp=1e9}})()`);
 const step=async n=>pg.evaluate(n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;__step(1000/60)}},n);
 await step(10);const shot=async n=>pg.screenshot({path:`${OUT}/${n}.png`,clip:{x:W/2-110,y:H/2-130,width:420,height:190}});
 const log=[];await pg.keyboard.press('KeyQ');
 for(let i=0;i<120;i++){await step(1);const r=await pg.evaluate(()=>({t:+TDST.G.t.toFixed(2),dmg:TDST.G.enemies.map(e=>Math.round(1e9-e.hp)).join(','),nkq:window.NKQ&&NKQ.cur?1:0}));log.push(r);if(i%5===0)await shot('q'+String(i).padStart(3,'0'))}
 fs.writeFileSync(OUT+'/log.json',JSON.stringify(log));console.log('errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,4));console.log(log.filter((r,i)=>i%10==0).map(r=>r.t+' dmg['+r.dmg+']').join(' | '));await b.close()})();
