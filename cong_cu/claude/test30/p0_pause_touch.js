// P0: (1) Tạm dừng 10 giây khi đang giao chiến (quái cận + tầm xa + đạn + Dị Sự + DoT): không gì được đổi.
// (2) Cảm ứng đa điểm: giữ joystick + chạm Q/F/Lướt cùng lúc; AUTO vẫn chạy khi đang di chuyển.
// NODE_PATH=$(npm root -g) node p0_pause_touch.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const ok=[];const chk=(n,c,v)=>{ok.push((c?'PASS ':'FAIL ')+n+(v!==undefined?' '+JSON.stringify(v):''))};
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>{TDST.EV("document.querySelector('#lbGo').click()")});await pg.waitForTimeout(700);
 await pg.evaluate(()=>{const g=document.querySelector('#startBtn');g&&g.click()});
 for(let i=0;i<40;i++){await pg.evaluate(()=>{for(let f=0;f<6;f++)__step(1000/60)});await pg.waitForTimeout(80)}
 // dựng trận: 8 quái cận + 4 quái tầm xa quanh người, một Dị Sự đang chạy
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.evT=1e9;for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=i<8?60:240;const e=TDST.spawnEnemy(i<8?'can':'xa',P.x+Math.cos(a)*r,P.y+Math.sin(a)*r);}
  try{TDST.EV("diStart&&diStart('huyetquan')")}catch(e){}});
 for(let i=0;i<120;i++)await pg.evaluate(()=>__step(1000/60));
 const snap=()=>pg.evaluate(()=>{const G=TDST.G,P=TDST.P;return {t:+G.t.toFixed(4),hp:+P.hp.toFixed(3),mp:+P.mp.toFixed(3),x:+P.x.toFixed(2),y:+P.y.toFixed(2),eh:+G.enemies.reduce((s,e)=>s+(e.dead?0:e.hp),0).toFixed(2),ex:+G.enemies.reduce((s,e)=>s+e.x+e.y,0).toFixed(2),en:G.enemies.length,ep:(G.eproj||[]).length,pp:(G.proj||[]).length,epx:+(G.eproj||[]).reduce((s,o)=>s+o.x+o.y,0).toFixed(2),wt:+(G.waveT||0).toFixed(3),ev:G.ev?JSON.stringify([G.ev.t,G.ev.id]):'',cds:JSON.stringify(P.kit.act.map(s=>+(s.cd||0).toFixed(3))),dash:+P.dashCd.toFixed(3),kills:G.kills,coins:G.coins}});
 const a=await snap();await pg.evaluate(()=>TDST.EV('togglePause()'));
 for(let i=0;i<600;i++)await pg.evaluate(()=>__step(1000/60));
 // thử cả hẹn giờ thật 3 giây trong lúc dừng
 await pg.waitForTimeout(3000);
 const bb=await snap();const diff=Object.keys(a).filter(k=>a[k]!==bb[k]);
 chk('Tạm dừng 10s + 3s thật: không đổi trạng thái',diff.length===0,diff.map(k=>k+':'+a[k]+'→'+bb[k]));
 chk('Menu Tạm dừng hiện',await pg.evaluate(()=>!document.querySelector('#pause').hidden));
 await pg.evaluate(()=>TDST.EV('togglePause()'));for(let i=0;i<60;i++)await pg.evaluate(()=>__step(1000/60));
 const c=await snap();chk('Tiếp tục: thời gian chạy lại',c.t>a.t+0.9,[a.t,c.t]);
 await pg.screenshot({path:`${OUT}/p0_combat_${W}x${H}.png`});
 // (2) cảm ứng đa điểm
 const cdp=await pg.context().newCDPSession(pg);
 const rect=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null},s);
 await pg.evaluate(()=>{const P=TDST.P;P.hp=TDST.S.hp*10;for(const s of P.kit.act){s.cd=0;if(!s.lvl)s.lvl=1}P.mp=TDST.S.mp;P.dashCd=0;window.__aT=0});
 const joyP=await pg.evaluate(()=>{const c=TDST.EV('joyCenter()');return {x:Math.round(c[0]),y:Math.round(c[1])}});
 const x0=await pg.evaluate(()=>TDST.P.x);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:joyP.x,y:joyP.y,id:1}]});
 for(let i=0;i<6;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:joyP.x+8+i*6,y:joyP.y,id:1}]});await pg.evaluate(()=>{for(let f=0;f<3;f++)__step(1000/60)})}
 const keys=['#skills .sk.manual:nth-of-type(1)','#skills .sk.manual[aria-label*="F"]','#dashBtn'];const used=[];
 for(const s of keys){const q=await pg.evaluate(s=>{const all=[...document.querySelectorAll('#skills .sk.manual')];const e=s==='#dashBtn'?document.querySelector(s):(s.includes('aria')?all[1]:all[0]);if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}},s);if(!q){used.push(s+':không thấy');continue}
  const cd0=await pg.evaluate(()=>JSON.stringify(TDST.P.kit.act.map(s=>s.cd>0?1:0))+TDST.P.dashCd.toFixed(2));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:joyP.x+44,y:joyP.y,id:1},{x:q.x,y:q.y,id:2}]});
  await pg.waitForTimeout(60);for(let f=0;f<4;f++)await pg.evaluate(()=>__step(1000/60));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{x:q.x,y:q.y,id:2}]});
  await pg.waitForTimeout(60);for(let f=0;f<20;f++)await pg.evaluate(()=>{__step(1000/60);const s=TDST.P.kit.act.find(s=>s.def.kind==='auto');if(s&&s.cd>0)window.__aT=1});
  const cd1=await pg.evaluate(()=>JSON.stringify(TDST.P.kit.act.map(s=>s.cd>0?1:0))+TDST.P.dashCd.toFixed(2));used.push(s+':'+(cd0!==cd1?'đã tung':'KHÔNG'));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:joyP.x+44,y:joyP.y,id:1}]});}
 const xm=await pg.evaluate(()=>TDST.P.x);for(let f=0;f<60;f++)await pg.evaluate(()=>__step(1000/60));
 const x1=await pg.evaluate(()=>TDST.P.x);
 const joyOn=await pg.evaluate(()=>TDST.EV('joy.on'));const autoN=await pg.evaluate(()=>TDST.P.kit.act.some(s=>s.def.kind==='auto')?(window.__aT?'đã tự tung':'chưa'):'không có');
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 chk('Giữ joystick: nhân vật di chuyển',Math.abs(x1-x0)>30,[x0,x1]);
 chk('Chạm kỹ năng khi đang giữ joystick',used.every(u=>/đã tung/.test(u)),used);
 chk('AUTO tự tung khi đang di chuyển + bấm kỹ năng',autoN!=='chưa',autoN);chk('Joystick vẫn điều khiển sau khi ngón thứ hai nhả (vẫn đi)',Math.abs(x1-xm)>10,[xm,x1,'joy.on='+joyOn]);
 await pg.screenshot({path:`${OUT}/p0_touch_${W}x${H}.png`});
 console.log(ok.join('\n'));console.log('lỗi trang:',errs.length,[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,6));await b.close()})();
