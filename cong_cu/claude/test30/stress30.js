// Stress test thời gian thực: lặp (Lịch Luyện 3 map luân phiên + Pause/Resume + Bỏ trận + Combat Lab 50 quái có Boss) trong N phút.
// Ghi mẫu mỗi 10 s (FPS, 1% low, P95/P99, max, heap, DOM live/CDP, listener, timer, animation, fx). Headless phần mềm: KHÔNG đại diện iPhone/GPU.
// NODE_PATH=$(npm root -g) node stress30.js <ra.jsonl> <v1|v2> [phút] [WxH]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'stress.jsonl',MODE=process.argv[3]||'v2',MIN=+(process.argv[4]||30);const [W,H]=(process.argv[5]||'852x393').split('x').map(Number);
const MAPS=['amdia','mieu','tuyetson'];fs.writeFileSync(OUT,'');
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,real:true});
 await pg.addInitScript(()=>{const T={to:new Set(),iv:new Set()};window.__T=T;const st=window.setTimeout,ci=window.clearTimeout,si=window.setInterval,cl=window.clearInterval;
  window.setTimeout=function(f,d,...a){const id=st(function(){T.to.delete(id);if(typeof f==='function')return f.apply(this,arguments)},d,...a);T.to.add(id);return id};
  window.clearTimeout=function(id){T.to.delete(id);return ci(id)};window.setInterval=function(f,d,...a){const id=si(f,d,...a);T.iv.add(id);return id};window.clearInterval=function(id){T.iv.delete(id);return cl(id)};
  window.__fd=[];window.__phase='boot';let l=performance.now();const f=t=>{const d=t-l;l=t;if(d<3000)window.__fd.push(d);requestAnimationFrame(f)};requestAnimationFrame(f)});
 await pg.goto('http://game.test/?dev=1'+(MODE==='v2'?'&art=v2':''));await pg.waitForTimeout(4000);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
 const cdp=await pg.context().newCDPSession(pg);const t0=Date.now();let cyc=0,smp=0;
 const sample=async(phase,force)=>{if(force){await cdp.send('HeapProfiler.collectGarbage').catch(()=>{});await pg.waitForTimeout(300)}
  const c=await cdp.send('Memory.getDOMCounters');
  const o=await pg.evaluate(ph=>{const f=window.__fd.splice(0).sort((a,b)=>a-b),n=f.length;if(n<10)return null;const q=p=>f[Math.min(n-1,Math.floor(n*p))],w=f.slice(Math.floor(n*.99)),avg=f.reduce((a,b)=>a+b,0)/n;const G=window.TDST&&TDST.G;
   return{ph,n,fps:+(1000/avg).toFixed(1),low1:+(1000/(w.reduce((a,b)=>a+b,0)/Math.max(1,w.length))).toFixed(1),p95:+q(.95).toFixed(1),p99:+q(.99).toFixed(1),max:+f[n-1].toFixed(0),hitch:f.filter(x=>x>50).length,heap:performance.memory?+(performance.memory.usedJSHeapSize/1e6).toFixed(1):null,live:document.getElementsByTagName('*').length,to:window.__T.to.size,iv:window.__T.iv.size,anim:document.getAnimations().length,fx:G&&G.fx?G.fx.length:null,en:G&&G.enemies?G.enemies.length:null}},phase);
  if(!o)return;Object.assign(o,{t:Math.round((Date.now()-t0)/1000),cyc,nodes:c.nodes,lis:c.jsEventListeners,force:!!force});fs.appendFileSync(OUT,JSON.stringify(o)+'\n');smp++;return o};
 const play=async(ph,sec,tick)=>{await pg.evaluate(p=>window.__phase=p,ph);let e=0;while(e<sec){await pg.waitForTimeout(10000);e+=10;if(tick)await tick();await pg.evaluate(()=>{const P=window.TDST&&TDST.P;if(P)P.hp=1e9;});await sample(ph)}};
 await sample('lobby',true);
 while((Date.now()-t0)<MIN*60000){cyc++;const map=MAPS[(cyc-1)%3];
  try{
   await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);
   await pg.evaluate(m=>{const b=document.querySelector('#maps [data-m="'+m+'"]');if(b)b.click()},map);
   await pg.evaluate(()=>{const g=document.querySelector('#startBtn');if(g)g.click()});await pg.waitForTimeout(5000);
   await play('route:'+map,30,async()=>{});
   for(let k=0;k<2;k++){await pg.evaluate(()=>document.querySelector('#pauseBtn').click());await pg.waitForTimeout(2000);await sample('pause');await pg.evaluate(()=>document.querySelector('#resumeBtn').click());await pg.waitForTimeout(1500)}
   await pg.evaluate(()=>document.querySelector('#pauseBtn').click());await pg.waitForTimeout(600);
   for(let k=0;k<3;k++){await pg.evaluate(()=>document.querySelector('#quitBtn').click());await pg.waitForTimeout(500);if(await pg.evaluate(()=>!!document.querySelector('#lobby')&&!document.querySelector('#lobby').hidden))break}
   await pg.waitForTimeout(1500);await sample('lobby',true);
   await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
   await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
   await pg.evaluate(()=>{document.querySelector('#labP [data-lab="50"]').click();document.querySelector('#labP [data-lab=start]').click()});await pg.waitForTimeout(2500);
   await play('lab50+boss',30,async()=>{await pg.evaluate(()=>TDST.EV('if(G&&G.enemies.filter(e=>!e.dead).length<25){if(LAB.cur)labStop(false);labStart(50)}'))});
   await pg.evaluate(()=>{const x=document.querySelector('#trP [data-t=exit]');if(x)x.click()});await pg.waitForTimeout(2500);
   await sample('lobby',true);
  }catch(e){fs.appendFileSync(OUT,JSON.stringify({err:String(e).slice(0,200),cyc})+'\n');await pg.reload().catch(()=>{});await pg.waitForTimeout(4000)}
 }
 fs.appendFileSync(OUT,JSON.stringify({done:1,cycles:cyc,samples:smp,errsJS:errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).length,errSample:errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,4).map(String)})+'\n');await b.close()})();
