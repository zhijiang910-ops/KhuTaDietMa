// MAP-HTND: đo FPS/khung/1% low/bộ nhớ, map cũ vs map thử, cùng điều kiện. node htnd_bench.js <ra> [WxH] [dsf] [Ns]
// Đồng hồ thật, Chromium headless (KHÔNG đại diện GPU/iPhone). Tắt độ nét động + tự hạ cấu hình để hai bản so cùng điều kiện.
const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const ROOT='/home/user/KhuTaDietMa/game';const fs=require('fs');
const [OUT,WH,DSF,NS]=process.argv.slice(2);const [W,H]=(WH||'956x440').split('x').map(Number);const NL=(NS||'20,35,50,70,100').split(',').map(Number);
const run=async(ht)=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:+(DSF||2),mobile:true,forge:0,real:true});
 await pg.goto('http://game.test/?hw=1'+(ht?'&htnd=1':''));await pg.waitForTimeout(3000);await pg.evaluate(()=>{document.querySelector('#gpuTip')?.remove();window.__noDyn=1;setInterval(()=>{window.__ftT=-99;window.__ft=0.016},100)});
 await pg.evaluate(()=>TDST.EV("sel.map='amdia'"));await pg.evaluate(()=>TDST.newRun());
 for(let i=0;i<300;i++){await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.state==='play'&&TDST.G.t>1))break}await pg.waitForTimeout(1500);
 const ev=s=>pg.evaluate(s=>TDST.EV(s),s);const res=[];
 await ev(`G.evT=1e9;window.__bN=0;P.hp=S.hp=1e9;G.wTarget=1e9;const cx=HT.on?560:AW/2,cy=HT.on?800:AH/2;P.x=cx;P.y=cy;P._hx=null;G.cam.x=cx;G.cam.y=cy;
  window.__bKeep=setInterval(()=>{G.spawnQ=[];if(G.ev&&G.ev.id==='disu'){}const al=G.enemies.filter(e=>!e.dead);for(const e of al)if(!e._b)e.dead=1;let n=G.enemies.filter(e=>!e.dead).length;
   let s=window.__bS||(window.__bS=12345);const R=()=>(s=(s*16807)%2147483647)/2147483647;while(n<window.__bN){const a=R()*6.283,d=150+R()*260;const tp=['can','tieu','toc','xa'][(R()*4)|0];const e=spawnEnemy(tp,clamp(P.x+Math.cos(a)*d,60,AW-60),clamp(P.y+Math.sin(a)*d*0.8,60,AH-60));if(!e)break;e._b=1;e.dmg=0;n++}window.__bS=s},200)`);
 for(const N of NL){await ev(`window.__bN=${N};window.__bS=12345`);await pg.waitForTimeout(2500);
  const r=await pg.evaluate(()=>new Promise(ok=>{const ft=[];let l=performance.now();const t0=l;const f=t=>{ft.push(t-l);l=t;if(t-t0<6000)requestAnimationFrame(f);else{ft.shift();const s=[...ft].sort((a,b)=>a-b),avg=ft.reduce((a,b)=>a+b,0)/ft.length,p95=s[Math.floor(s.length*0.95)],low=s.slice(Math.floor(s.length*0.99));const m=performance.memory?performance.memory.usedJSHeapSize/1048576:0;ok({fps:+(1000/avg).toFixed(1),ms:+avg.toFixed(2),p95:+p95.toFixed(1),low1:+(1000/(low.reduce((a,b)=>a+b,0)/low.length)).toFixed(1),giat50:ft.filter(x=>x>50).length,heapMB:+m.toFixed(1),quai:TDST.G.enemies.filter(e=>!e.dead).length})}};requestAnimationFrame(f)}));
  const st=await ev('JSON.stringify({dyn:window.__dyn||1,ra:window.__resAuto||0,low:LOWFX,DPR,cw:X.canvas.width})');res.push({N,...r,...JSON.parse(st)});console.log(ht?'MỚI':'CŨ ',N,JSON.stringify(r))}
 const e2=[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,4);if(e2.length)console.log('lỗi',e2);await b.close();return res};
(async()=>{const out={};for(let rep=0;rep<2;rep++){out['cu'+rep]=await run(0);out['moi'+rep]=await run(1)}fs.writeFileSync(OUT+'/bench.json',JSON.stringify(out,null,1))})();
