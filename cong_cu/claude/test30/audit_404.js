// Gom mọi URL 404 / lỗi trang trong các luồng chính (sảnh, Lịch Luyện, Luyện Công, Âm Giới). NODE_PATH=$(npm root -g) node audit_404.js [WxH] [query]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const [W,H]=(process.argv[2]||'852x393').split('x').map(Number);const Q=process.argv[3]||'';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});const bad=new Map(),req=new Set();
 pg.on('response',r=>{const u=r.url().replace('http://game.test/','');req.add(u);if(r.status()>=400)bad.set(u,r.status())});
 pg.on('requestfailed',r=>bad.set(r.url().replace('http://game.test/',''),'failed'));
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});
 await pg.goto('http://game.test/'+(Q?'?'+Q:''));await pg.waitForTimeout(5000);
 const stp=n=>pg.evaluate(n=>{for(let i=0;i<n;i++){if(window.TDST&&TDST.P)TDST.P.hp=1e9;__step(1000/60)}},n);
 await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);await pg.evaluate(()=>document.querySelector('#startBtn')?.click());await pg.waitForTimeout(4000);
 await pg.evaluate(()=>{if(window.TTL&&TTL.snap)TTL.snap()});
 for(let r=0;r<6;r++){await stp(300);await pg.evaluate(()=>{const G=TDST.G;for(const e of G.enemies.slice())if(!e.dead&&!e.boss&&Math.random()<.8)try{TDST.kill(e)}catch(x){}});await pg.evaluate(()=>{for(const s of TDST.P.kit.act)s.cd=0;TDST.P.mp=999});await pg.keyboard.press('KeyQ');await pg.keyboard.press('KeyF');await pg.keyboard.press('KeyC');await pg.keyboard.press('KeyX')}
 await pg.waitForTimeout(1500);
 const e=[...new Set(errs.map(String))].filter(x=>!/Failed to load resource/.test(x));
 console.log('requests',req.size,'bad',bad.size);for(const [u,s] of bad)console.log(s,u);console.log('lỗi JS',e.slice(0,6));await b.close()})();
