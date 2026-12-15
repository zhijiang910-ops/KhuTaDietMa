// Q East V2.8: chụp khung + log. NODE_PATH=$(npm root -g) node q28_shot.js <ra> <qn> [WxH] [run=0|1] [khoảng bước 1/60]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const QN=process.argv[3]||'1';const [W,H]=(process.argv[4]||'852x393').split('x').map(Number);const RUN=process.argv[5]==='1';const STEPS=+(process.argv[6]||110);
(async()=>{fs.mkdirSync(OUT,{recursive:true});const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1&qn='+QN);await pg.waitForTimeout(4500);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 await ev('startTraining()');await pg.waitForTimeout(1500);await pg.evaluate(()=>clearInterval(window.__auto));
 await ev(`(()=>{trPanel=function(){};if(!window.__keepLk)msLkTrig=function(){};{const p=document.getElementById('trP');if(p)p.remove()}for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.pproj.length=0;G.zones.length=0;
  P.x=1600;P.y=1140;G.cam.x=1600;G.cam.y=1140;P.facing=1;P.hp=1e9;P.mp=999;for(const s of P.kit.act)s.cd=0;P.kit.basic.cd=1e9;
  for(const dx of [210,300,390]){const q=spawnEnemy('coc',1600+dx,1140+(dx%2?10:-10))}for(const e of G.enemies){e.hp=1e9;e.maxHp=1e9}})()`);
 await pg.evaluate(()=>{NKQ.dbg=[]});
 const step=async n=>pg.evaluate(n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;__step(1000/60)}},n);
 await step(10);const shot=async n=>pg.screenshot({path:`${OUT}/${n}.png`,clip:{x:W/2-110,y:H/2-215,width:420,height:250}});
 if(RUN){await pg.evaluate(()=>{window.__rk=true;window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD',key:'d'}))});}
 const log=[];await pg.keyboard.press('KeyQ');
 for(let i=0;i<STEPS;i++){await step(1);const r=await pg.evaluate(()=>({t:+TDST.G.t.toFixed(3),qt:TDST.P._nkq?Math.round((TDST.G.t-TDST.P._nkq.t0)*1000):-1,hm:HM318.state.k+':'+HM318.state.i,mv:TDST.P.moving?1:0,dmg:TDST.G.enemies.map(e=>Math.round(1e9-e.hp)).join(',')}));log.push(r);if(i%4===0)await shot('q'+String(i).padStart(3,'0'))}
 const dbg=await pg.evaluate(()=>NKQ.dbg);fs.writeFileSync(OUT+'/log.json',JSON.stringify({log,dbg}));
 console.log('errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,4));console.log(log.filter((r,i)=>i%6==0).map(r=>r.qt+'ms '+r.hm+' ['+r.dmg+']').join(' | '));console.log(JSON.stringify(dbg.filter(d=>d.ev==='impact')));await b.close()})();
