// So gameplay Q trước/sau: mốc sát thương đầu/cuối, tổng sát thương mỗi lần. NODE_PATH=$(npm root -g) node q28_gp.js <thư mục game> <qn>
const path=require('path');const ROOT=path.resolve(process.argv[2]);const QN=process.argv[3]||'1';const L=require('../rec_lib');
(async()=>{const {b,pg}=await L.open(ROOT,{gender:'nam',w:852,h:393,dsf:2,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1&qn='+QN);await pg.waitForTimeout(4500);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);await ev('startTraining()');await pg.waitForTimeout(1500);await pg.evaluate(()=>clearInterval(window.__auto));
 await ev(`(()=>{trPanel=function(){};if(!window.__k)msLkTrig=function(){};for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];P.x=1600;P.y=1140;P.facing=1;P.hp=1e9;P.mp=999;for(const s of P.kit.act)s.cd=0;P.kit.basic.cd=1e9;for(const dx of [150,230,310,390,470]){spawnEnemy('coc',1600+dx,1140+(dx%2?14:-14))}for(const e of G.enemies){e.hp=1e12;e.maxHp=1e12}})()`);
 await pg.evaluate(()=>{for(let i=0;i<10;i++)__step(1000/60)});await pg.keyboard.press('KeyQ');
 const r=await pg.evaluate(()=>{const base=TDST.G.t;const ev=[];let prev=0;for(let i=0;i<150;i++){TDST.P.hp=1e9;__step(1000/60);const d=TDST.G.enemies.reduce((a,e)=>a+(1e12-e.hp),0);if(d!==prev){ev.push([Math.round((TDST.G.t-base)*1000),Math.round(d-prev)]);prev=d}}return {total:Math.round(prev),first:ev[0]&&ev[0][0],last:ev.length&&ev[ev.length-1][0],n:ev.length}});
 console.log(path.basename(path.dirname(ROOT))==='gamebefore'?'TRƯỚC':'SAU','qn',QN,JSON.stringify(r));await b.close()})();
