// MAP-HTND: vào Hoang Thôn bản thử (?htnd=1), chụp ảnh debug va chạm. node htnd_smoke.js <ra> [WxH] [htnd 1|0]
const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const ROOT='/home/user/KhuTaDietMa/game';const [OUT,WH,HT]=process.argv.slice(2);const [W,H]=(WH||'956x440').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true,forge:0});
 await pg.goto('http://game.test/?hw=1&dev=1&col=1'+(HT==='0'?'':'&htnd=1'));await pg.waitForTimeout(3000);await pg.evaluate(()=>{document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("sel.map='amdia'"));await pg.evaluate(()=>TDST.newRun());
 for(let i=0;i<200;i++){await pg.waitForTimeout(40);if(await pg.evaluate(()=>TDST.G&&TDST.G.state==='play'&&TDST.G.t>1))break}
 await pg.waitForTimeout(1200);
 const I=await pg.evaluate(()=>TDST.EV('JSON.stringify({AW,AH,on:HT.on,ready:HT.ready,isl:HT.isl,err:HT.err,P:[P.x|0,P.y|0],s:HT.ready?htS(P.x,P.y):null,decor:decor.length,en:G.enemies.length})'));console.log(I);
 await pg.screenshot({path:OUT+'/spawn.png'});
 for(const[n,x,y]of[['village',560,800],['transition',760,510],['boss',920,260]]){await pg.evaluate(([x,y])=>TDST.EV(`G.enemies.forEach(e=>e.dead=1);P.x=${x};P.y=${y};P._hx=null;G.cam.x=P.x;G.cam.y=P.y`),[x,y]);await pg.waitForTimeout(400);await pg.screenshot({path:OUT+'/'+n+'.png'})}
 console.log('lỗi',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,6));await b.close()})();
