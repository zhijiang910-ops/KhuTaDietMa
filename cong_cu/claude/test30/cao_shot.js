// Cáo Thị: chụp vùng #quests ở trạng thái đang chạy / có tiến độ / xong / thu gọn. node cao_shot.js <ra> <WxH,..> [tag]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const SZ=(process.argv[3]||'956x440').split(',');const TAG=process.argv[4]||'x';
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 for(const s of SZ){const [W,H]=s.split('x').map(Number);
  const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:H<=520});await pg.evaluate(()=>clearInterval(__auto));
  await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
  for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
  await pg.evaluate(()=>{const G=TDST.G;G.evT=1e9;G.wTarget=1e9;for(const e of G.enemies)e.dead=true;G.spawnQ.length=0;window.__hold=setInterval(()=>{G.spawnQ.length=0;for(const e of G.enemies)e.dead=true},50)});
  const run=async(ms)=>{for(let i=0;i<Math.round(ms/33);i++){await step(pg,2);await pg.waitForTimeout(28)}};
  await run(600);
  const clip=async(n)=>{const r=await pg.evaluate(()=>{const e=document.querySelector('#quests').getBoundingClientRect();return{x:e.left,y:e.top,w:e.width,h:e.height}});
   await pg.screenshot({path:`${OUT}/${TAG}_${n}_${W}x${H}.png`,clip:{x:Math.max(0,r.x-14),y:Math.max(0,r.y-6),width:Math.min(W,r.w+120),height:r.h+14}});return r};
  const R={};R.rows=await pg.evaluate(()=>document.querySelectorAll('#qList .qi').length);
  R.a=await clip('a_dang_chay');
  await pg.evaluate(()=>{const q=TDST.G.qs[0];if(q){q.p=Math.max(1,Math.floor((q.n||3)/2))}});await run(300);await clip('b_tien_do');
  await pg.evaluate(()=>TDST.EV('completeQuest(G.qs[0])'));await run(700);await clip('c_hoan_thanh');await run(1800);
  await pg.evaluate(()=>{const h=document.querySelector('#qHead');h&&h.click()});await run(400);R.min=await clip('d_thu_gon');
  await pg.evaluate(()=>{const h=document.querySelector('#qHead');h&&h.click()});await run(300);
  R.err=errs.filter(e=>!/404/.test(String(e))).length;console.log(s,JSON.stringify(R));await b.close()}
})();
