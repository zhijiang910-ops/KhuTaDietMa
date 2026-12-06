// Chạy một ải Vượt Ải/Lịch Luyện bằng đồng hồ ảo, giết quái, báo lỗi + trạng thái rương/cổng. NODE_PATH=$(npm root -g) node route_run.js <ra> [WxH] [map]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const MAP=process.argv[4];
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:0});
 await pg.reload();await pg.waitForTimeout(3500);
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1200);
 if(MAP)await pg.evaluate(m=>{const b=document.querySelector('#maps [data-m="'+m+'"]');if(b)b.click()},MAP);
 await pg.evaluate(()=>{const g=document.querySelector('#startBtn');if(g)g.click()});await pg.waitForTimeout(3500);
 const log=[];
 for(let i=0;i<2400;i++){
  await pg.evaluate(()=>{__step(1000/60);const P=TDST.P,G=TDST.G;if(P)P.hp=1e9;if(G&&G.state==='play'&&G.enemies&&(G.waveChest||G.wavePortals||G.chest)){}});
  if(i%300===0){
   const s=await pg.evaluate(()=>{const G=TDST.G;if(!G)return null;for(const e of G.enemies.slice())if(!e.dead&&!e.boss&&Math.random()<.9)try{TDST.kill(e)}catch(x){};return {st:G.state,wave:G.wave,sw:G.sw,t:+G.t.toFixed(1),n:G.enemies.length,ty:G.enemies.reduce((o,e)=>(o[e.type]=(o[e.type]||0)+1,o),{}),ch:!!G.waveChest,po:(G.wavePortals||[]).length,brk:!document.querySelector('#brk').hidden}});
   log.push(i+' '+JSON.stringify(s));
   if(s&&s.brk){await pg.evaluate(()=>{const G=TDST.G;G.picks=0;const c=document.querySelector('#contBtn');if(c){c.disabled=false;c.click()}})}
   if(s&&s.ch){await pg.screenshot({path:`${OUT}/rr_chest_${W}.png`})}
   if(s&&s.po){await pg.screenshot({path:`${OUT}/rr_portal_${W}.png`})}
  }
 }
 console.log(log.join('\n'));console.log('lỗi:',errs.length,errs.slice(0,6).map(String));await b.close()})();
