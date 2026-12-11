// Benchmark V1 (không tham số) vs ?ttl=1&av4=1 (sau khi lĩnh lệnh), đồng hồ thật, cùng số quái/cỡ màn/thời gian.
// NODE_PATH=$(npm root -g) node ttl_bench.js <ra.json> [WxH] [quái] [giây] [lặp]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'ttl_bench.json';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const N=+(process.argv[4]||50),SEC=+(process.argv[5]||15),REP=+(process.argv[6]||2);
async function run(q){const {b,pg}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6,real:true});
 await pg.goto('http://game.test/?hw=1'+q);await pg.waitForTimeout(2500);await pg.evaluate(()=>{window.__noDyn=1;document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<100;i++){await pg.waitForTimeout(100);const st=await pg.evaluate(()=>({p:TDST.G&&TDST.G.state,ph:window.TTL&&TTL.phase}));if(st.ph==='READING')await pg.evaluate(()=>TTL.close());if(st.p==='play'&&(!st.ph||st.ph==='DOCKED'||st.ph==='IDLE')&&i>10)break}
 await pg.waitForTimeout(800);
 await pg.evaluate(n=>{const G=TDST.G,P=TDST.P;G.evT=1e9;G.wTarget=1e9;if(G.cai)G.cai.q=1e9;P.hp=1e9;for(let i=0;i<n;i++){const a=i/n*6.283;const e=TDST.spawnEnemy('tieu',P.x+Math.cos(a)*260,P.y+Math.sin(a)*200);if(e){e.hp=e.mhp=1e9;e.dmg=0}}},N);
 await pg.waitForTimeout(1500);
 const r=await pg.evaluate(sec=>new Promise(res=>{const ft=[];let last=performance.now();const t0=last;function f(t){ft.push(t-last);last=t;if(t-t0<sec*1000)requestAnimationFrame(f);else{ft.sort((a,b)=>a-b);const avg=ft.reduce((a,b)=>a+b,0)/ft.length;const lo=ft.slice(Math.floor(ft.length*0.99));res({fps:1000/avg,ft:avg,p95:ft[Math.floor(ft.length*0.95)],low1:1000/(lo.reduce((a,b)=>a+b,0)/lo.length),heap:performance.memory?performance.memory.usedJSHeapSize/1048576:0,dom:document.getElementsByTagName('*').length,q:location.search})}}requestAnimationFrame(f)}),SEC);
 await b.close();return r}
(async()=>{const res={v1:[],v2:[]};for(let i=0;i<REP;i++){res.v1.push(await run(''));res.v2.push(await run('&ttl=1&av4=1'))}
 const avg=a=>{const o={};for(const k of ['fps','ft','p95','low1','heap','dom'])o[k]=+(a.reduce((s,x)=>s+x[k],0)/a.length).toFixed(2);return o};
 const out={W,H,N,SEC,REP,v1:avg(res.v1),v2:avg(res.v2),raw:res};console.log(JSON.stringify({v1:out.v1,v2:out.v2}));require('fs').writeFileSync(OUT,JSON.stringify(out,null,1))})();
