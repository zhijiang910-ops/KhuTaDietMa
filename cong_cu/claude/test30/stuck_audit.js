// Đo quái KẸT địa hình: người chơi đứng yên/di chuyển vòng quanh, quái đuổi; kẹt = đứng yên >4 s dù cách người >160 px. NODE_PATH=$(npm root -g) node stuck_audit.js <ra.json> <map: amdia|ht_a1|ht_a2|ht_mod> [giây] [WxH] [move 0|1]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'stuck.json',MAP=process.argv[3]||'amdia',SEC=+(process.argv[4]||60),[W,H]=(process.argv[5]||'852x393').split('x').map(Number),MOVE=process.argv[6]==='1';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});
 await pg.goto('http://game.test/'+(MAP.startsWith('ht_a')?'?dev=1&ht2=a'+MAP.slice(-1):(process.argv[7]?'?hmap='+process.argv[7]:'')));await pg.waitForTimeout(MAP.startsWith('ht_a')?9000:6000);
 await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
 if(!MAP.startsWith('ht_a')){await pg.evaluate(m=>{if(m==='amdia')window.__noChain=1;},MAP);await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);await pg.evaluate(()=>document.querySelector('#startBtn')?.click());await pg.waitForTimeout(8000);await pg.evaluate(()=>{if(window.TTL&&TTL.snap)TTL.snap()})}
 await pg.evaluate(()=>{window.__LOADING=false;window.__stuck=new Map();window.__st=0});
 const R={map:MAP,sec:SEC,samples:[]};
 for(let s=0;s<SEC;s++){await pg.evaluate(mv=>{window.__LOADING=false;const G=TDST.G,P=TDST.P;P.hp=1e9;if(G.enemies.filter(e=>!e.dead).length<30)for(let k=0;k<12;k++)try{TDST.EV("(()=>{const p=edgePos();spawnEnemy('"+['tieu','can','xa','toc'][k%4]+"',p.x,p.y)})()")}catch(x){}if(mv){const t=G.t;P.x=G.cam.x+Math.cos(t*0.35)*(900*0.18);}for(let i=0;i<60;i++)__step(1000/60);
   const T=G.t;for(const e of G.enemies){if(e.dead||e.boss)continue;let r=__stuck.get(e);const d=Math.hypot(e.x-P.x,e.y-P.y);if(!r){__stuck.set(e,{x:e.x,y:e.y,t:T,born:T,max:0});continue}
    if(Math.hypot(e.x-r.x,e.y-r.y)>14||d<160){r.x=e.x;r.y=e.y;r.t=T}else r.max=Math.max(r.max,T-r.t)}},MOVE);
  if(s%10===9){R.samples.push(await pg.evaluate(()=>{const G=TDST.G;let n=0,st=0,mx=0,en=0;for(const e of G.enemies){if(e.dead||e.boss)continue;en++;const r=__stuck.get(e);if(r&&r.max>4){st++}mx=Math.max(mx,r?r.max:0);}let ever=0;for(const [e,r] of __stuck)if(r.max>4)ever++;return{t:+G.t.toFixed(1),alive:en,stuckNow:st,everStuck:ever,tracked:__stuck.size,maxStuckS:+mx.toFixed(1),map:G.cfg.map}}))}}
 const fin=R.samples[R.samples.length-1];R.final=fin;R.pctEver=fin?+(100*fin.everStuck/Math.max(1,fin.tracked)).toFixed(1):0;
 R.errs=[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,3);fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log(JSON.stringify({map:MAP,final:fin,pctEverStuck:R.pctEver,errs:R.errs}));await b.close()})();
