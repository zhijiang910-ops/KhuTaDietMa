// Rò rỉ khi vào/thoát Ải 2 DEV nhiều lần (Luyện Công): DOM, listener, heap, ảnh. NODE_PATH=... node ht2_leak.js <ra.json> [chu kỳ]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'ht2_leak.json',N=+(process.argv[3]||10);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:852,h:393,dsf:1,mobile:true,real:true});
 await pg.goto('http://game.test/?dev=1&ht2=1');await pg.waitForTimeout(9000);const cdp=await pg.context().newCDPSession(pg);
 const snap=async tag=>{await cdp.send('HeapProfiler.collectGarbage').catch(()=>{});await pg.waitForTimeout(400);const c=await cdp.send('Memory.getDOMCounters');const e=await pg.evaluate(()=>({live:document.getElementsByTagName('*').length,imgs:document.images.length,canv:document.getElementsByTagName('canvas').length,heap:performance.memory?+(performance.memory.usedJSHeapSize/1e6).toFixed(1):null,brk:TDST.G?TDST.G.brk.length:null,occ:__HT2.occ.length,pts:__HT2.pts.length,ready:__HT2.ready,res:performance.getEntriesByType('resource').length}));const o={tag,nodes:c.nodes,lis:c.jsEventListeners,...e};console.log(JSON.stringify(o));return o};
 const rows=[await snap('lần đầu')];
 for(let i=0;i<N;i++){await pg.evaluate(()=>TDST.EV("showLobby()"));await pg.waitForTimeout(1200);await pg.evaluate(()=>TDST.EV("sel.map='ht_a2';startTraining()"));await pg.waitForTimeout(3500);
  await pg.evaluate(()=>{document.querySelector('#labP [data-lab="50"]').click();document.querySelector('#labP [data-lab=start]').click()});await pg.waitForTimeout(4000);
  await pg.evaluate(()=>TDST.EV("LAB.cur&&labStop(false)"));await pg.evaluate(()=>TDST.EV("showLobby()"));await pg.waitForTimeout(1200);rows.push(await snap('chu kỳ '+(i+1)))}
 fs.writeFileSync(OUT,JSON.stringify({rows,errs:errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String)},null,1));await b.close()})();
