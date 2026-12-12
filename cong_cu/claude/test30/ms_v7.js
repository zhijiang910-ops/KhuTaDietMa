// Mao Sơn VFX V7 trên nền Hoang Thôn (nhân vật 120 px). NODE_PATH=$(npm root -g) node ms_v7.js <ra> <v1|v7> [WxH] [A,B,C]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const MODE=process.argv[3]||'v7';const [W,H]=(process.argv[4]||'852x393').split('x').map(Number);const WH=(process.argv[5]||'A,B,C').split(',');fs.mkdirSync(OUT,{recursive:true});
(async()=>{
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?dev=1&ht2=1&hm=B'+(MODE==='v7'?'&msv7=1':''));await pg.waitForTimeout(9000);
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;TDST.P.mp=999;__step(1000/60)}};for(const id of['trP','labP','perfHud','ht2P'])document.getElementById(id)&&document.getElementById(id).style.setProperty('display','none','important')});
 console.log('msv7 loaded:',await pg.evaluate(()=>!!window.MSV7&&MSV7.on),'forge',await pg.evaluate(()=>TDST.EV('weaponForge()')));
 const seq=['A','B','C'];
 for(const w of WH){
  const step=seq.indexOf(w);
  await pg.evaluate(([step])=>{const G=TDST.G,P=TDST.P;G.enemies.length=0;G.fx.length=0;G.pproj.length=0;P.x=836;P.y=560;P._hx=null;G.cam.x=P.x;G.cam.y=P.y;P.facing=1;P.kit.basic.cd=1e9;
   const q=TDST.EV("spawnEnemy('coc',836+200,560)");window.__tg=q||G.enemies[0];__stp(20);
   P.kit.basic.step=step;P.kit.basic.lastT=P.t;
   TDST.EV("msBasic(window.__tg,P.kit.basic)")},[step]);
  const times=w==='C'?[0.1,0.2,0.3,0.36,0.42,0.46,0.5,0.58]:[0.05,0.2,0.3,0.4,0.5,0.6,0.8];
  let t=0;
  for(let i=0;i<times.length;i++){const n=Math.round((times[i]-t)*60);await pg.evaluate(n=>__stp(n),n);t=times[i];
   await pg.screenshot({path:path.join(OUT,`${MODE}_${w}_${String(i).padStart(2,'0')}_${Math.round(t*100)}.png`)})}
 }
 console.log('lỗi',errs.filter(e=>!/404|Failed to load/.test(e)).slice(0,5));await b.close();
})();
