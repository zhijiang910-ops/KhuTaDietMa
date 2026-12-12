// Benchmark map: TRƯỚC (8ab70e4, chuỗi Ngoại Vi mask) vs SAU (map modular C). Lịch Luyện ải 1, ~45 quái luôn có, rAF thật. NODE_PATH=... node map_bench.js <ra.json> [giây] [vòng] [WxH,...]
const path=require('path'),fs=require('fs');const NEW=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'map_bench.json',SEC=+(process.argv[3]||12),ROUNDS=+(process.argv[4]||2),SIZES=(process.argv[5]||'956x440,852x393,550x278').split(',');
(async()=>{const res={};
 for(let r=0;r<ROUNDS;r++)for(const sz of SIZES)for(const v of (process.env.ONLY?process.env.ONLY.split(','):['truoc','sau'])){const [W,H]=sz.split('x').map(Number);
  const {b,pg}=await L.open(v==='truoc'?'/tmp/old2/game':NEW,{w:W,h:H,dsf:2,mobile:true,real:true,forge:6});
  await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});
  await pg.goto('http://game.test/');await pg.waitForTimeout(v==='truoc'?14000:7000);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);await pg.evaluate(()=>document.querySelector('#startBtn')?.click());await pg.waitForTimeout(9000);
  await pg.evaluate(()=>{if(window.TTL&&TTL.snap)TTL.snap()});await pg.waitForTimeout(1500);
  await pg.evaluate(()=>{window.__bft=[];let l=performance.now();const f=t=>{window.__bft.push(t-l);l=t;window.__rf=requestAnimationFrame(f)};window.__rf=requestAnimationFrame(f);window.__top=setInterval(()=>{try{const G=TDST.G;TDST.P.hp=1e9;if(G.enemies.filter(e=>!e.dead).length<45)for(let k=0;k<8;k++){TDST.EV("(()=>{const p=edgePos();spawnEnemy(['tieu','can','xa','toc'][Math.floor(Math.random()*4)],p.x,p.y)})()")}}catch(e){}},700)});
  await pg.waitForTimeout(SEC*1000);
  const m=await pg.evaluate(()=>{clearInterval(window.__top);const f=window.__bft.slice(2).sort((a,b)=>a-b),n=f.length,avg=f.reduce((a,b)=>a+b,0)/n,q=p=>f[Math.min(n-1,Math.floor(n*p))],w=f.slice(Math.floor(n*.99));const G=TDST.G;return{n,fps:+(1000/avg).toFixed(1),low1:+(1000/(w.reduce((a,b)=>a+b,0)/w.length)).toFixed(1),p95:+q(.95).toFixed(1),p99:+q(.99).toFixed(1),max:+f[n-1].toFixed(0),heap:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):0,dom:document.getElementsByTagName('*').length,en:G.enemies.length,map:G.cfg.map,world:TDST.EV('[AW,AH]')}});
  (res[sz+' '+v]=res[sz+' '+v]||[]).push(m);console.log(sz,v,r,JSON.stringify(m));await b.close()}
 fs.writeFileSync(OUT,JSON.stringify(res,null,1))})();
