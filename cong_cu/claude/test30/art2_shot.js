// ART V2: chụp thanh tiến độ + Boss ở V1 và V2. NODE_PATH=$(npm root -g) node art2_shot.js <ra> [WxH,..] [v1,v2]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const SZ=(process.argv[3]||'956x440,550x278').split(',');const ARTS=(process.argv[4]||'v1,v2').split(',');
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{fs.mkdirSync(OUT,{recursive:true});const R={};
 for(const art of ARTS)for(const s of SZ){const [W,H]=s.split('x').map(Number);
  const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:H<=520});await pg.evaluate(()=>clearInterval(__auto));
  await pg.goto('http://game.test/?art='+art);await pg.waitForTimeout(3000);await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
  await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
  for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(50);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
  await pg.evaluate(()=>{const G=TDST.G;G.evT=1e9;G.eliteMarks=[40,80];G.wTarget=100;G.wK=0;window.__hold=setInterval(()=>{G.spawnQ.length=0;for(const e of G.enemies)if(e!==G.boss)e.dead=true;TDST.P.hp=TDST.S.hp},50)});
  const run=async(ms)=>{for(let i=0;i<Math.round(ms/33);i++){await step(pg,2);await pg.waitForTimeout(28)}};
  const clip=async(n)=>{const r=await pg.evaluate(()=>{const e=document.querySelector('#topRow').getBoundingClientRect(),q=document.querySelector('#hb2')||document.querySelector('#hb5'),b=q.getBoundingClientRect();return{x:Math.min(e.left,b.left),y:Math.max(0,Math.min(e.top,b.top)-10),w:Math.max(e.width,b.width),h:Math.max(e.height,b.height)+60}});
   await pg.screenshot({path:`${OUT}/${art}_${n}_${W}x${H}.png`,clip:{x:Math.max(0,r.x-6),y:r.y,width:Math.min(W-Math.max(0,r.x-6),r.w+12),height:Math.min(H-r.y,r.h+16)}})};
  await run(700);await clip('1_bat_dau');
  await pg.evaluate(()=>{TDST.G.wK=28});await run(500);await clip('2_dang_tang');
  await pg.evaluate(()=>{TDST.G.wK=41});await run(300);await clip('3_moc_vua_qua');await run(1500);
  await pg.evaluate(()=>{TDST.G.wK=60});await run(300);
  await pg.evaluate(()=>{const G=TDST.G;G.wave=10;G.boss=null;G.sw=5;G.clearing=0;G.chest=null;G.waveChest=null;G.wavePortals=null;for(const e of G.enemies)e.dead=true});await run(700);await clip('4_boss_sap_xuat_hien');
  await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;const b=TDST.EV("spawnEnemy('nguudau',"+(TDST.P.x+300)+","+(TDST.P.y)+")");G.boss=b;G.chest=null;G.clearing=0;b.boss=1;b.nm='Ngưu Đầu';window.__bossE=b});await run(700);await clip('5_boss_xuat_hien');
  await pg.evaluate(()=>{const b=TDST.G.boss;b.hp=b.mhp*.55;b.noReg=1});await run(300);await clip('6_hp_55');
  await pg.evaluate(()=>{const b=TDST.G.boss;b.hp=b.mhp*.12});await run(250);await clip('7_hp_12_dang_tut');await run(900);await clip('7b_hp_12');
  await pg.evaluate(()=>{const G=TDST.G,b=G.boss;b.hp=0;b.dead=true;G.boss=null;G.clearing=3});await run(900);await clip('8_boss_chet');
  R[art+s]={err:errs.filter(e=>!/404|Failed to load/.test(String(e))).map(String).slice(0,3)};
  R[art+s].geo=await pg.evaluate(()=>{const q=document.querySelector('#hb2')||document.querySelector('#hb5'),r=q.getBoundingClientRect();return{w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),pctH:+(r.height/innerHeight*100).toFixed(1)}});
  console.log(art,s,JSON.stringify(R[art+s]));await b.close()}
})();
