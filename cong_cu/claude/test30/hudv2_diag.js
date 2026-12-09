// Chẩn đoán FPS V2: so V1 / V2 / V2 tắt từng hạng mục (artoff) trong Combat Lab 50 quái. Đo rAF + CDP Performance.getMetrics (Task/Script/Layout/RecalcStyle).
// NODE_PATH=$(npm root -g) node hudv2_diag.js <ra.json> [giây] [vòng]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const SEC=+(process.argv[3]||10),ROUNDS=+(process.argv[4]||2);const W=852,H=393;
const CFG={V1:'',V2:'art=v2','V2-bar':'art=v2&artoff=bar','V2-hp':'art=v2&artoff=hp','V2-joy':'art=v2&artoff=joy','V2-btn':'art=v2&artoff=btn','V2-hm':'art=v2&artoff=hm'};
(async()=>{const out={};
 const ONLY=(process.env.CFGS||'').split(',').filter(Boolean);for(let r=0;r<ROUNDS;r++)for(const k of Object.keys(CFG).filter(x=>!ONLY.length||ONLY.includes(x))){
  const {b,pg}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:true,real:true});const cdp=await pg.context().newCDPSession(pg);await cdp.send('Performance.enable');
  await pg.goto('http://game.test/?dev=1'+(CFG[k]?'&'+CFG[k]:''));await pg.waitForTimeout(3500);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
  await pg.evaluate(()=>{document.querySelector('#labP [data-lab="50"]').click();document.querySelector('#labP [data-lab=start]').click()});
  await pg.waitForTimeout(2500);
  const mt=async()=>{const m=(await cdp.send('Performance.getMetrics')).metrics,o={};for(const x of m)o[x.name]=x.value;return o};
  await pg.evaluate(()=>{window.__bft=[];let l=performance.now();const f=t=>{window.__bft.push(t-l);l=t;window.__rf=requestAnimationFrame(f)};window.__rf=requestAnimationFrame(f)});
  const m0=await mt();await pg.waitForTimeout(SEC*1000);const m1=await mt();
  const m=await pg.evaluate(()=>{const f=window.__bft.slice(2).sort((a,b)=>a-b),n=f.length,avg=f.reduce((a,b)=>a+b,0)/n,q=p=>f[Math.min(n-1,Math.floor(n*p))],w=f.slice(Math.floor(n*.99));return{n,fps:+(1000/avg).toFixed(1),low1:+(1000/(w.reduce((a,b)=>a+b,0)/Math.max(1,w.length))).toFixed(1),p95:+q(.95).toFixed(1),p99:+q(.99).toFixed(1),max:+f[n-1].toFixed(1),heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1e6).toFixed(1):null}});
  const per=n=>+(((m1[n]-m0[n])/m.n)*1000).toFixed(2);m.cpu_ms_khung={task:per('TaskDuration'),script:per('ScriptDuration'),layout:per('LayoutDuration'),style:per('RecalcStyleDuration')};m.nodes=m1.Nodes;m.domMB=+(m1.JSHeapUsedSize/1e6).toFixed(1);
  (out[k]=out[k]||[]).push(m);console.log(k,r,JSON.stringify(m));await b.close()}
 fs.writeFileSync(process.argv[2]||'diag.json',JSON.stringify(out,null,1))})();
