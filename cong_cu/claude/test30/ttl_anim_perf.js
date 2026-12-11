// Đo đồng hồ thật trong lúc khai giản + thu giản: thời gian khung, số lần Layout/RecalcStyle (CDP).
// NODE_PATH=$(npm root -g) node ttl_anim_perf.js [WxH] [lặp]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const [W,H]=(process.argv[2]||'852x393').split('x').map(Number);const REP=+(process.argv[3]||3);
(async()=>{const {b,pg}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6,real:true});
 await pg.goto('http://game.test/?hw=1&ttl=1');await pg.waitForTimeout(2500);
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<100;i++){await pg.waitForTimeout(100);if(await pg.evaluate(()=>TTL.phase==='READING'))break}
 await pg.evaluate(()=>TTL.close());await pg.waitForTimeout(1200);
 const c=await pg.context().newCDPSession(pg);await c.send('Performance.enable');const M=async()=>{const m=(await c.send('Performance.getMetrics')).metrics;const o={};for(const x of m)o[x.name]=x.value;return o};
 const out=[];
 for(let r=0;r<REP;r++){
  const m0=await M();
  const ft=await pg.evaluate(()=>new Promise(res=>{const ft=[];let last=performance.now();TTL.open('hoangthon_ngoai');let closed=false;const t0=last;
   function f(t){ft.push(t-last);last=t;if(!closed&&TTL.phase==='READING'){closed=true;TTL.close()}if(TTL.phase!=='DOCKED'||t-t0<200)requestAnimationFrame(f);else{ft.sort((a,b)=>a-b);const avg=ft.reduce((a,b)=>a+b,0)/ft.length;res({n:ft.length,avg,max:ft[ft.length-1],p95:ft[Math.floor(ft.length*.95)],over20:ft.filter(x=>x>20).length})}}requestAnimationFrame(f)}));
  const m1=await M();out.push({...ft,layouts:m1.LayoutCount-m0.LayoutCount,styles:m1.RecalcStyleCount-m0.RecalcStyleCount,layoutMs:+((m1.LayoutDuration-m0.LayoutDuration)*1000).toFixed(1)});await pg.waitForTimeout(500)}
 // idle sau khi DOCKED: vòng rAF của TTL phải dừng
 const idle=await pg.evaluate(()=>TTL.dbg());
 console.log(JSON.stringify({W,H,out,idle}));await b.close()})();
