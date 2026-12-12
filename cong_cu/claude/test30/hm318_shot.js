// Chụp Huyền Mặc V3.18 + Đào Mộc Kiếm: idle, chạy, ATK1/2/3. NODE_PATH=$(npm root -g) node hm318_shot.js <ra> [WxH] [query]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const Q=process.argv[4]||'hm318=1&msv7=1';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1&'+Q);await pg.waitForTimeout(3500);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 await ev('startTraining()');await pg.waitForTimeout(1500);await pg.evaluate(()=>clearInterval(window.__auto));
 await ev(`(()=>{trPanel=function(){};{const p=document.getElementById('trP');if(p)p.remove()}for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.pproj.length=0;
  P.x=1600;P.y=1140;G.cam.x=1600;G.cam.y=1140;P.facing=1;P.hp=1e9;P.mp=999;for(const s of P.kit.act)s.cd=1e9;P.kit.basic.cd=1e9;const q=spawnEnemy('coc',1830,1140)})()`);
 const shot=async n=>{await pg.screenshot({path:`${OUT}/${n}.png`,clip:{x:W/2-110,y:H/2-130,width:300,height:190}})};
 const step=async n=>pg.evaluate(n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;__step(1000/60)}},n);
 await step(20);await shot('idle');
 await pg.keyboard.down('KeyD');await step(25);await shot('run');await pg.keyboard.up('KeyD');await step(10);
 await ev(`P.x=1600;P.y=1140;P.vx=0;P.vy=0;P.kit.basic.cd=0`);
 const log=[];
 for(let i=0;i<150;i++){await step(1);const r=await pg.evaluate(()=>({t:+TDST.G.t.toFixed(2),st:HM318&&HM318.state?HM318.state.k+':'+HM318.state.i:'',av:+TDST.P.av.toFixed(2),step:TDST.P._msStep}));log.push(r);
  if(i%6===0)await shot('f'+String(i).padStart(3,'0'));}
 fs.writeFileSync(OUT+'/log.json',JSON.stringify(log));console.log('errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,4));
 console.log(log.filter((r,i)=>i%5==0).map(r=>r.t+' '+r.st+' step'+r.step).join(' | '));await b.close()})();
