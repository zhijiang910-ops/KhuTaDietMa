// Chụp bảng hiệu năng DEV (?perf=1) V1/V2 ở 2 cỡ. NODE_PATH=... node perf_hud.js <ra>
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';
(async()=>{for(const [W,H] of [[956,440],[550,278]])for(const m of ['v1','v2']){
 const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:true,real:true});
 await pg.goto('http://game.test/?dev=1&perf=1'+(m==='v2'?'&art=v2':''));await pg.waitForTimeout(3500);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
 await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(6000);
 console.log(m,W,await pg.evaluate(()=>document.querySelector('#perfHud').textContent.split('\n').slice(0,8).join(' | ')));
 await pg.screenshot({path:`${OUT}/perf_${m}_${W}.png`});
 await pg.click('#perfHud');await pg.waitForTimeout(300);await pg.screenshot({path:`${OUT}/perf_${m}_${W}_goc2.png`});
 console.log('lỗi JS',errs.filter(e=>!/404|Failed to load/.test(String(e))).length);await b.close()}})();
