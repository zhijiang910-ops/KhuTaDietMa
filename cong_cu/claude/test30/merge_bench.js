// Benchmark TRƯỚC hợp nhất (b159a13 + cờ test) vs SAU hợp nhất (mặc định, không tham số) (nền Hoang Thôn Ải 2, Combat Lab, Huyền Mặc 120 px), Combat Lab N quái, rAF thật, các cỡ màn. Headless phần mềm: KHÔNG đại diện iPhone/GPU.
// NODE_PATH=... node ht2_bench.js <ra.json> [giây] [vòng] [N quái] [WxH,...]
const NEW=process.env.NEWMAP||'ht_a2';const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'ht2_bench.json',SEC=+(process.argv[3]||12),ROUNDS=+(process.argv[4]||2),N=process.argv[5]||'50',SIZES=(process.argv[6]||'956x440,852x393,550x278').split(',');
(async()=>{const res={};
 for(let r=0;r<ROUNDS;r++)for(const sz of SIZES)for(const map of['truoc','sau']){const [W,H]=sz.split('x').map(Number);
  const {b,pg}=await L.open(map==='truoc'?'/tmp/old/game':ROOT,{w:W,h:H,dsf:2,mobile:true,real:true,forge:6});await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
  await pg.goto('http://game.test/?dev=1&ht2=1'+(map==='truoc'?'&art=v2&hm318=1&msv7=1&qn=1&ttl=1&av4=1':''));await pg.waitForTimeout(9000);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
  await pg.evaluate(n=>{document.querySelector('#labP [data-lab="'+n+'"]').click();document.querySelector('#labP [data-lab=start]').click()},N);await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{window.__bft=[];let l=performance.now();const f=t=>{window.__bft.push(t-l);l=t;window.__rf=requestAnimationFrame(f)};window.__rf=requestAnimationFrame(f)});
  await pg.waitForTimeout(SEC*1000);
  const m=await pg.evaluate(()=>{const f=window.__bft.slice(2).sort((a,b)=>a-b),n=f.length,avg=f.reduce((a,b)=>a+b,0)/n,q=p=>f[Math.min(n-1,Math.floor(n*p))],w=f.slice(Math.floor(n*.99));const G=TDST.G;return{n,fps:+(1000/avg).toFixed(1),low1:+(1000/(w.reduce((a,b)=>a+b,0)/Math.max(1,w.length))).toFixed(1),p95:+q(.95).toFixed(1),p99:+q(.99).toFixed(1),max:+f[n-1].toFixed(0),heap:performance.memory?+(performance.memory.usedJSHeapSize/1e6).toFixed(1):null,dom:document.getElementsByTagName('*').length,en:G.enemies.filter(e=>!e.dead).length,fx:G.fx.length,mapOK:G.cfg.map}});
  (res[sz+' '+map]=res[sz+' '+map]||[]).push(m);console.log(sz,map,r,JSON.stringify(m));await b.close()}
 fs.writeFileSync(OUT,JSON.stringify(res,null,1))})();
