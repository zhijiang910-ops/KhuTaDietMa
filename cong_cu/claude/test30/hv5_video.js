// UI-HUD5: quay video (webm) các trạng thái. node hv5_video.js <ra> [WxH] [zoom]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{const {b,pg}=await L.open(ROOT,{w:W,h:H,dsf:1,mobile:W<1000,video:OUT});await pg.evaluate(()=>clearInterval(__auto));
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
 await pg.evaluate(()=>{const G=TDST.G;G.evT=1e9;G.wTarget=40;G.wK=0;for(const e of G.enemies)e.dead=true;G.spawnQ.length=0;window.__hold=setInterval(()=>{G.spawnQ.length=0;for(const e of G.enemies)if(!e.boss)e.dead=true},50)});
 const run=async(ms,each)=>{const n=Math.round(ms/33);for(let i=0;i<n;i++){if(each)await pg.evaluate(each,i);await step(pg,2);await pg.waitForTimeout(25)}};
 await run(1800,i=>{TDST.G.wK=Math.min(39,Math.round(i*0.75))});
 await pg.evaluate(()=>{TDST.G.wK=TDST.G.wTarget});await run(2600);
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.clearing=0;G.waveChest=null;G.wavePortals=null;G.wave=10;G.boss=TDST.spawnEnemy('boss',P.x+300,P.y);});await run(800);
 await run(2000,i=>{const B=TDST.G.boss;if(B)B.hp=Math.max(1,B.mhp*(1-i/75))});
 await pg.evaluate(()=>{TDST.kill(TDST.G.boss)});await run(2500);
 await pg.evaluate(()=>{const P=TDST.P,S=TDST.S;P.hp=S.hp*0.2});await run(900);await pg.evaluate(()=>{const P=TDST.P,S=TDST.S;P.hp=S.hp*0.7;P.rage=100;P.godCd=0;P.transT=0});await run(1500);
 await pg.evaluate(()=>TDST.EV('togglePause()'));await pg.waitForTimeout(1500);await pg.evaluate(()=>TDST.EV('togglePause()'));await run(800);
 await b.close()})();
