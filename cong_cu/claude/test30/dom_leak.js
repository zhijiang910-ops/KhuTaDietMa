// Điều tra rò rỉ DOM/listener/timer/animation khi lặp: sảnh → Lịch Luyện → chơi → Pause/Resume → Bỏ trận → sảnh.
// NODE_PATH=$(npm root -g) node dom_leak.js <ra.json> <v1|v2> [số chu kỳ] [WxH]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'leak.json',MODE=process.argv[3]||'v2',N=+(process.argv[4]||8);const [W,H]=(process.argv[5]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,real:true});
 await pg.addInitScript(()=>{const T={to:new Set(),iv:new Set(),raf:0};window.__T=T;const st=window.setTimeout,ci=window.clearTimeout,si=window.setInterval,cl=window.clearInterval;
  window.setTimeout=function(f,d,...a){const id=st(function(){T.to.delete(id);if(typeof f==='function')return f.apply(this,arguments)},d,...a);T.to.add(id);return id};
  window.clearTimeout=function(id){T.to.delete(id);return ci(id)};
  window.setInterval=function(f,d,...a){const id=si(f,d,...a);T.iv.add(id);return id};window.clearInterval=function(id){T.iv.delete(id);return cl(id)}});
 await pg.goto('http://game.test/'+(MODE==='v2'?'?art=v2':'')+(MODE==='v2'?'&':'?')+'dev=1');await pg.waitForTimeout(4000);
 await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
 const cdp=await pg.context().newCDPSession(pg);await cdp.send('Memory.getDOMCounters').catch(()=>{});
 const snap=async tag=>{await cdp.send('HeapProfiler.collectGarbage').catch(()=>{});await pg.waitForTimeout(400);
  const c=await cdp.send('Memory.getDOMCounters');
  const e=await pg.evaluate(()=>({nodesQ:document.getElementsByTagName('*').length,timeouts:window.__T.to.size,intervals:window.__T.iv.size,anims:document.getAnimations().length,imgs:document.images.length,canv:document.getElementsByTagName('canvas').length,hudKids:document.querySelector('#hud')?document.querySelectorAll('#hud *').length:0,hb2:document.querySelectorAll('#hb2 *').length,fx:(window.TDST&&TDST.G&&TDST.G.fx?TDST.G.fx.length:null),heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1e6).toFixed(1):null}));
  const o=Object.assign({tag,nodes:c.nodes,listeners:c.jsEventListeners,docs:c.documents},e);console.log(JSON.stringify(o));return o};
 const rows=[await snap('lobby0')];
 for(let i=0;i<N;i++){
  await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);
  await pg.evaluate(()=>{const g=document.querySelector('#startBtn');if(g)g.click()});await pg.waitForTimeout(5000);
  await pg.evaluate(()=>{const P=TDST.P;if(P)P.hp=1e9});
  const mid=await pg.evaluate(()=>({n:document.getElementsByTagName('*').length,st:TDST.G&&TDST.G.state}));
  for(let k=0;k<2;k++){await pg.evaluate(()=>document.querySelector('#pauseBtn').click());await pg.waitForTimeout(800);await pg.evaluate(()=>document.querySelector('#resumeBtn').click());await pg.waitForTimeout(1200)}
  const inPlay=await pg.evaluate(()=>({n:document.getElementsByTagName('*').length}));
  await pg.evaluate(()=>document.querySelector('#pauseBtn').click());await pg.waitForTimeout(600);
  for(let k=0;k<3;k++){await pg.evaluate(()=>document.querySelector('#quitBtn').click());await pg.waitForTimeout(500);if(await pg.evaluate(()=>!!document.querySelector('#lobby')&&!document.querySelector('#lobby').hidden))break}
  await pg.waitForTimeout(1500);
  const r=await snap('cycle'+(i+1));r.midNodes=mid.n;r.inPlayNodes=inPlay.n;rows.push(r)}
 fs.writeFileSync(OUT,JSON.stringify({mode:MODE,rows,errs:errs.slice(0,8).map(String)},null,1));console.log('lỗi',errs.length);await b.close()})();
