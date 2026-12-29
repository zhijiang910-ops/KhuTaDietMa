// Chạy trận bằng đồng hồ THẬT, thu telemetry + ảnh. Chromium không GPU: số FPS KHÔNG đại diện điện thoại.
// node telemetry_run.js <ra> [WxH] [giây]
const path=require('path'),fs=require('fs');const L=require('../rec_lib');const OUT=process.argv[2]||'.',[w,h]=(process.argv[3]||'852x393').split('x').map(Number),SEC=+(process.argv[4]||15);
(async()=>{const {b,pg,errs}=await L.open(path.join(__dirname,'../../../game'),{gender:'nam',compat:false,saveKey:null,real:true,w,h,dsf:2});
 await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(3000);await pg.evaluate(()=>{document.querySelector('#gpuTip')?.remove();TDST.EV('newRun(true)');TDST.EV('if(window.TTL)TTL.reset();startWave(1);G.evT=1e9;G.ttlHold=0;for(const s of P.kit.act)s.lvl=1')});await pg.waitForTimeout(4000);await pg.evaluate(()=>{TDST.EV('G.ttlHold=0');KT.telemetry.reset()});
 const K=['KeyQ','KeyF','KeyC','KeyX'];const t0=Date.now();let i=0;while(Date.now()-t0<SEC*1000){const m=['KeyD','KeyS','KeyA','KeyW'][(i/3|0)%4];await pg.keyboard.down(m);await pg.keyboard.press(K[i%4]);await pg.waitForTimeout(350);await pg.keyboard.up(m);if(i===Math.floor(SEC/0.75))await pg.screenshot({path:`${OUT}/tran_${w}x${h}.png`});await pg.evaluate(()=>{TDST.P.hp=TDST.S.hp;TDST.P.mp=TDST.S.mp});i++}
 const r=await pg.evaluate(()=>({...KT.telemetry.report(),t:TDST.G.t,kills:TDST.G.kills,save:KT.save.status,bus:Object.fromEntries(Object.entries(KT.bus.count))}));delete r.may;
 console.log(JSON.stringify(r));console.log('lỗi trang',errs.filter(e=>!/404|Failed to load/.test(e)).length);await b.close()})();
