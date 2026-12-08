// UI-HUD5 · Bí Cảnh 18 tầng: đối thủ trọng điểm (kẻ canh tầng) đổi sang Dark Wuxia theo cấp bậc, hạ xong quay về Bát Quái + nhập ấn đúng 1 lần.
// node hv5_am.js <ra> [WxH] [video:1]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const VID=process.argv[4]==='1';
const fs=require('fs');fs.mkdirSync(OUT,{recursive:true});
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);const ok=[];const chk=(n,c,v)=>ok.push((c?'PASS ':'FAIL ')+n+(v!==undefined?' '+JSON.stringify(v):''));
(async()=>{const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:VID?1:2,mobile:W<1000,video:VID?OUT:null});await pg.evaluate(()=>clearInterval(__auto));
 await pg.evaluate(()=>TDST.amStartRun());for(let i=0;i<120;i++){await step(pg,6);await pg.waitForTimeout(40);if(await pg.evaluate(()=>TDST.G&&TDST.G.am&&TDST.G.state==='play'&&TDST.G.t>1))break}
 const st=()=>pg.evaluate(()=>{const h=document.getElementById('hb5');return {cls:h.className,rk:h.dataset.rk||'',n:h.querySelector('.n5 u').textContent,x:h.querySelector('.x5').textContent,p:h.querySelector('.p5').textContent,done:TDST.EV('HV5.done.size'),an:TDST.EV('HV5.an?1:0')}});
 const run=async(ms,each)=>{const n=Math.round(ms/33);for(let i=0;i<n;i++){if(each)await pg.evaluate(each,i);await step(pg,2);if(VID)await pg.waitForTimeout(25)}};
 for(const [f,want] of [[1,'linh'],[4,'hung'],[6,'vuong'],[18,'daihung']]){
  await pg.evaluate(f=>{const G=TDST.G;G.am.floor=f;TDST.amEnterFloor(f)},f);await pg.waitForTimeout(800);await run(300);
  await pg.evaluate(()=>{const G=TDST.G;G.enemies.length=0;G.spawnQ.length=0;TDST.P.hp=1e9;G.am.phase='clear';G.am.guardOut=1;TDST.EV('amSpawnGuards()')});for(let i=0;i<40;i++){await run(200);if(await pg.evaluate(()=>TDST.G.spawnQ.length===0&&TDST.G.enemies.some(e=>e.nm&&!e.dead)))break}await run(300);
  await pg.evaluate(()=>{for(const e of TDST.G.enemies)if(e.nm&&!e.dead)e.hp=e.mhp*.55});await run(500);
  let s=await st();chk('Tầng '+f+': Dark Wuxia, màu '+want,/dw/.test(s.cls)&&s.rk===want,s);await pg.screenshot({path:`${OUT}/am_${f}_${W}x${H}.png`});
  const d0=s.done;for(let i=0;i<20;i++){await pg.evaluate(()=>{for(const e of TDST.G.enemies)if(e.nm&&!e.dead)TDST.kill(e)});await run(300);if(await pg.evaluate(()=>!TDST.G.enemies.some(e=>e.nm&&!e.dead)&&!TDST.G.spawnQ.length))break}await run(2600);
  s=await st();chk('Tầng '+f+': hạ xong về Bát Quái 100%, nhập ấn 1 lần',/bq/.test(s.cls)&&s.p==='100%'&&s.done===d0+1&&s.an===0,s);await pg.screenshot({path:`${OUT}/am_${f}_xong_${W}x${H}.png`});
  if(VID&&f===6)break}
 console.log(ok.join('\n'));console.log('lỗi:',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,5));await b.close()})();
