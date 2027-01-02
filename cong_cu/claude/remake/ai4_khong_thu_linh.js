// node ai4_khong_thu_linh.js : ải 4 Hoang Thôn không còn ra 'tacvuong' và vẫn kết thúc được
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.resolve(__dirname,'../rec_lib'));
(async()=>{const {b,pg,errs}=await L.open(path.join(ROOT,'game'),{gender:'nam',w:956,h:440,forge:0,compat:false});await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(1500);
await pg.evaluate(()=>TDST.EV("sel.weapon='quyen';newRun(true);startWave(4)"));for(let i=0;i<60;i++){await pg.waitForTimeout(150);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
const r=await pg.evaluate(()=>{clearInterval(window.__auto);return TDST.EV(`(()=>{const o={};let i=0,xong=-1;const m=curMap();for(;i<60*240;i++){P.hp=S.hp;update(1/60);for(const e of G.enemies)if(!e.dead){if(!e._dem){e._dem=1;o[e.type]=(o[e.type]||0)+1}if(i%20===0)kill(e)}if(xong<0&&(G.wK>=G.wTarget||G.state!=='play'))xong=i;if(G.state!=='play'||(xong>=0&&i>xong+300))break}
return {map:m,loai:o,ha:G.wK,can:G.wTarget,xongGiay:xong/60,state:G.state,ruong:!!(G.waveChest||G.rwChest),cong:!!(G.wavePortals&&G.wavePortals.length)}})()`)});
console.log(JSON.stringify(r),errs);console.log(!r.loai.tacvuong&&r.xongGiay>0?'ĐẠT':'LỖI');await b.close();process.exit(!r.loai.tacvuong&&r.xongGiay>0?0:1)})()
