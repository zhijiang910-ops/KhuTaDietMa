// Chuỗi SẢN XUẤT (URL không tham số): Lịch Luyện Hoang Thôn Nghĩa Địa: ải 1 Ngoại Vi → Portal → ải 2 Nội Vi → ải 3 Nghĩa Địa; save vẫn ghi. NODE_PATH=... node ht2_chain.js <ra.json> [WxH]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'ht2_chain.json';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});await pg.goto('http://game.test/');await pg.waitForTimeout(6000);await pg.waitForFunction(()=>window.__HT2&&__HT2.D&&__HT2.D.ht_a1&&__HT2.D.ht_a2,null,{timeout:60000});await pg.evaluate(()=>{document.querySelector('#gpuTip')?.remove()});await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);await pg.evaluate(()=>document.querySelector('#startBtn')?.click());await pg.waitForTimeout(9000);await pg.evaluate(()=>{if(window.TTL&&TTL.snap)TTL.snap()});
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++)__step(1000/60)}});
 await pg.addStyleTag({content:'#trP,#labP{display:none!important}'});
 const snap=()=>pg.evaluate(()=>{const G=TDST.G,P=TDST.P;return{map:G.cfg.map,rmap:G.rmap,aw:TDST.EV('[AW,AH]'),sw:G.sw,wave:G.wave,P:[+P.x.toFixed(0),+P.y.toFixed(0)],sdf:+ht2Sdf(P.x,P.y).toFixed(1),brk:(G.brk||[]).filter(x=>x.dst).length,portals:G.wavePortals&&G.wavePortals.map(p=>[p.x,p.y]),cam:[+G.cam.x.toFixed(0),+G.cam.y.toFixed(0)],mapOf:__HT2.cur}});
 const R={a1:await snap()};let portalEarly=false,portalAt=null,seenPortal=null;
 await pg.evaluate(()=>{TDST.P.hp=1e9});
 for(let sec=0;sec<600;sec++){
  const s=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;P.hp=Math.max(P.hp,1e9);for(const e of G.enemies)if(!e.dead&&Math.random()<.85)TDST.kill(e);
   if(G.waveChest&&!G.waveChest.open){P.x=G.waveChest.x-30;P.y=G.waveChest.y+30;P._hx=null}
   const brk=!document.querySelector('#brk').hidden;if(brk){G.picks=0;const f=document.querySelector('#bbody [data-path=ven]');if(f)f.click();const c=document.querySelector('#contBtn');if(c){c.disabled=false;c.click()}}
   return{po:G.wavePortals&&G.wavePortals.map(p=>[p.x,p.y]),kills:G.kills,target:G.wTarget,sw:G.sw,wK:G.wK}});
  if(s.po&&s.po.length){portalAt=sec;seenPortal=s;break}
  await pg.evaluate(()=>__stp(60))}
 R.portalAtSec=portalAt;R.portalState=seenPortal;R.a1End=await snap();
 await pg.screenshot({path:OUT.replace('.json','_portal_a1.png')});
 // bước vào Portal (đặt người chơi lên cổng, chạy tiếp 3 s)
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,p=G.wavePortals[0];P.x=p.x;P.y=p.y;P._hx=null});
 await pg.evaluate(()=>__stp(120));await pg.waitForTimeout(600);await pg.evaluate(()=>__stp(120));
 R.a2Start=await snap();await pg.screenshot({path:OUT.replace('.json','_a2_vao.png')});
 await pg.evaluate(()=>{const G=TDST.G;G.waveChest=null});
 for(let sec=0;sec<600;sec++){const s=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;P.hp=1e9;for(const e of G.enemies)if(!e.dead&&Math.random()<.85)TDST.kill(e);if(G.waveChest&&!G.waveChest.open){P.x=G.waveChest.x-30;P.y=G.waveChest.y+30;P._hx=null}const brk=!document.querySelector('#brk').hidden;if(brk){G.picks=0;const f=document.querySelector('#bbody [data-path=ven]');if(f)f.click();const c=document.querySelector('#contBtn');if(c){c.disabled=false;c.click()}}return{po:G.wavePortals&&G.wavePortals.map(p=>[p.x,p.y]),sw:G.sw}});if(s.po&&s.po.length)break;await pg.evaluate(()=>__stp(60))}
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,p=G.wavePortals[0];P.x=p.x;P.y=p.y;P._hx=null});await pg.evaluate(()=>__stp(120));await pg.waitForTimeout(600);await pg.evaluate(()=>__stp(120));
 R.a3Start=await snap();await pg.screenshot({path:OUT.replace('.json','_a3_vao.png')});
 R.saveWritten=await pg.evaluate(()=>{const o=JSON.parse(localStorage.getItem('tdst')||'{}');return{hasCp:!!o.cp,cpRmap:o.cp&&o.cp.rmap,cpSw:o.cp&&o.cp.ai,keys:Object.keys(o).length}});
 R.errs=errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String);
 fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1));await b.close()})();
