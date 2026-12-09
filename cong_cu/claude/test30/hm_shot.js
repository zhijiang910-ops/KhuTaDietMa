// TEST Huyền Mặc V2 master: chụp A/B/C và master cũ ở 6 môi trường, 852×393. NODE_PATH=$(npm root -g) node hm_shot.js <ra>
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const W=852,H=393;
const VAR=['old','A','B','C'];const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
const ENV=['1_sanh','2_map_thuong','3_am_gioi','4_canh_quai','5_canh_boss','6_full_hud'];
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 for(const v of VAR){
  const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:3,mobile:true});await pg.evaluate(()=>clearInterval(__auto));
  await pg.goto('http://game.test/'+(v==='old'?'':'?hm='+v));await pg.waitForTimeout(3500);await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
  for(let i=0;i<30;i++)await step(pg,4),await pg.waitForTimeout(30);
  await pg.screenshot({path:`${OUT}/${v}_1_sanh.png`});
  const fix=()=>pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.evT=1e9;for(const e of G.enemies)if(!e.stake&&e.type!=='coc')e.dead=true;G.spawnQ.length=0;window.__hold&&clearInterval(window.__hold);window.__hold=setInterval(()=>{G.spawnQ.length=0;P.hp=TDST.S.hp},50);P.facing=1;G.cam.x=P.x;G.cam.y=P.y});
  const grab=async n=>{await pg.waitForTimeout(2500);await step(pg,30);await pg.waitForTimeout(300);await pg.screenshot({path:`${OUT}/${v}_${n}.png`})};
  // 2 map thường (Vượt Ải)
  await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
  for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(40);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
  await fix();await pg.evaluate(()=>{const P=TDST.P;P.x=1600;P.y=1100;TDST.G.cam.x=P.x;TDST.G.cam.y=P.y});await grab('2_map_thuong');
  // 4 cạnh quái thường
  await pg.evaluate(()=>{const P=TDST.P;for(const [dx,dy] of [[62,0],[-70,8]]){const e=TDST.EV("spawnEnemy('can',"+(P.x+dx)+","+(P.y+dy)+")");e.trFreeze=1;e.hp=e.mhp=1e9;e.hold=1}});await grab('4_canh_quai');
  // 5 cạnh boss
  await pg.evaluate(()=>{const P=TDST.P,G=TDST.G;for(const e of G.enemies)e.dead=true;const e=TDST.EV("spawnEnemy('nguudau',"+(P.x+110)+","+(P.y-6)+")");e.trFreeze=1;e.hp=e.mhp=1e9;G.boss=e;e.boss=1});await grab('5_canh_boss');
  await pg.screenshot({path:`${OUT}/${v}_6_full_hud.png`});
  // 3 Âm Giới tầng 7 (Nghiệt Kính, nền tối)
  await pg.evaluate(()=>{try{TDST.endRun&&0}catch(e){}});
  const {b:b2,pg:pg2}=await L.open(ROOT,{w:W,h:H,dsf:3,mobile:true});await pg2.evaluate(()=>clearInterval(__auto));
  await pg2.goto('http://game.test/'+(v==='old'?'':'?hm='+v));await pg2.waitForTimeout(3500);await pg2.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
  await pg2.evaluate(()=>{TDST.EV('amStartRun()')});await pg2.waitForTimeout(1500);
  for(let i=0;i<40;i++){await pg2.evaluate(()=>{for(let k=0;k<6;k++)__step(1000/60)});await pg2.waitForTimeout(30)}
  await pg2.evaluate(()=>{TDST.EV('amEnterFloor(7)')});await pg2.waitForTimeout(1200);
  for(let i=0;i<30;i++){await pg2.evaluate(()=>{for(let k=0;k<6;k++)__step(1000/60)});await pg2.waitForTimeout(30)}
  await pg2.evaluate(()=>{const G=TDST.G,P=TDST.P;G.evT=1e9;for(const e of G.enemies)e.dead=true;G.spawnQ.length=0;setInterval(()=>{G.spawnQ.length=0;for(const e of G.enemies)e.dead=true;P.hp=TDST.S.hp},50);P.facing=1;G.cam.x=P.x;G.cam.y=P.y});
  for(let i=0;i<30;i++){await pg2.evaluate(()=>__step(1000/60))}await pg2.waitForTimeout(150);await pg2.screenshot({path:`${OUT}/${v}_3_am_gioi.png`});
  console.log(v,'lỗi',errs.filter(e=>!/404|Failed to load/.test(e)).length);await b2.close();await b.close()}
})();
