// Benchmark A-D (master cũ/Huyền Mặc B × HUD cũ/V2), Combat Lab 50 quái, đo rAF thật (Chromium headless phần mềm: KHÔNG đại diện iPhone).
// NODE_PATH=$(npm root -g) node hudv2_bench.js <ra.json> [giây] [vòng]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const SEC=+(process.argv[3]||10),ROUNDS=+(process.argv[4]||2);const W=852,H=393;
const CFG={A:'',B:'hud=v2',C:'hm=B',D:'hm=B&hud=v2'};
(async()=>{const out={};
 for(let r=0;r<ROUNDS;r++)for(const k of Object.keys(CFG)){
  const {b,pg}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:true,real:true});
  await pg.goto('http://game.test/?dev=1'+(CFG[k]?'&'+CFG[k]:''));await pg.waitForTimeout(3500);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
  await pg.evaluate(()=>{document.querySelector('#labP [data-lab="50"]').click();document.querySelector('#labP [data-lab=start]').click()});
  await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{window.__bft=[];let l=performance.now();const f=t=>{window.__bft.push(t-l);l=t;window.__rf=requestAnimationFrame(f)};window.__rf=requestAnimationFrame(f)});
  await pg.waitForTimeout(SEC*1000);
  const m=await pg.evaluate(()=>{const f=window.__bft.slice(2).sort((a,b)=>a-b),n=f.length,avg=f.reduce((a,b)=>a+b,0)/n,q=p=>f[Math.min(n-1,Math.floor(n*p))],w=f.slice(Math.floor(n*.99));return{n,fps:+(1000/avg).toFixed(1),low1:+(1000/(w.reduce((a,b)=>a+b,0)/Math.max(1,w.length))).toFixed(1),p95:+q(.95).toFixed(1),p99:+q(.99).toFixed(1),max:+f[n-1].toFixed(1),heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1e6).toFixed(1):null,imgs:performance.getEntriesByType('resource').length}});
  (out[k]=out[k]||[]).push(m);console.log(k,r,JSON.stringify(m));await b.close()}
 fs.writeFileSync(process.argv[2]||'bench.json',JSON.stringify(out,null,1))})();
