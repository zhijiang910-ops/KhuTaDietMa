const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const R=[];
for(const thr of [1,4]) for(const m of ['A','B','split']){
const p=await b.newPage({viewport:{width:852,height:393},deviceScaleFactor:3});const cdp=await p.context().newCDPSession(p);
await p.goto('http://localhost:8137/index.html');await p.waitForTimeout(1500);
await p.evaluate(m=>{document.getElementById(m==='A'?'bA':m==='B'?'bB':'bS').click();RUNAB.S.auto=false;document.addEventListener('x',()=>{});window.__k=1},m);
await p.keyboard.down('KeyD');
await cdp.send('Emulation.setCPUThrottlingRate',{rate:thr});await cdp.send('HeapProfiler.collectGarbage').catch(()=>{});
await p.evaluate(()=>{window.__ft=[];let l=performance.now();(function f(t){window.__ft.push(t-l);l=t;requestAnimationFrame(f)})(l);});
await p.waitForTimeout(8000);
const r=await p.evaluate(()=>{const a=window.__ft.slice(10).sort((x,y)=>x-y);const avg=a.reduce((s,x)=>s+x,0)/a.length;return {fps:1000/avg,avg,p95:a[Math.floor(a.length*.95)],max:a[a.length-1],heap:performance.memory.usedJSHeapSize/1048576,n:a.length}});
R.push({mode:m,cpu:thr+'x',...Object.fromEntries(Object.entries(r).map(([k,v])=>[k,+v.toFixed(2)]))});await p.close()}
console.log(JSON.stringify(R,null,0).replace(/\},/g,'},\n'));await b.close()})();
