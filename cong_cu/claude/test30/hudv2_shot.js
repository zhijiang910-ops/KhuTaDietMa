// COMBAT HUD V2: chụp trạng thái 852×393 cho V1/V2 (có thể kèm hm=B). NODE_PATH=$(npm root -g) node hudv2_shot.js <ra> <hud:v1|v2> [hm:B|none]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const HUD=process.argv[3]||'v1';const HM=process.argv[4]||'none';const W=852,H=393;
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:3,mobile:true});await pg.evaluate(()=>clearInterval(__auto));
 const q=['dev=1'];if(HUD==='v2')q.push('art=v2');if(HM!=='none'&&HUD!=='v2')q.push('hm='+HM);
 await pg.goto('http://game.test/?'+q.join('&'));await pg.waitForTimeout(3500);await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(40);if(await pg.evaluate(()=>TDST.G&&TDST.G.t>2&&TDST.G.state==='play'))break}
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.evT=1e9;P.x=1600;P.y=1100;G.cam.x=P.x;G.cam.y=P.y;for(const e of G.enemies)e.dead=true;for(const k of P.kit.act)k.lvl=Math.max(1,k.lvl);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl);TDST.hudSkills();window.__hold=setInterval(()=>{G.spawnQ.length=0;if(!window.__crowd)for(const e of G.enemies)if(e!==G.boss)e.dead=true},50)});
 const shot=async n=>{await pg.waitForTimeout(400);await step(pg,20);await pg.waitForTimeout(250);await pg.screenshot({path:`${OUT}/${HUD}_${HM}_${n}.png`})};
 const hp=async f=>{await pg.evaluate(f=>{TDST.P.hp=TDST.S.hp*f},f);await step(pg,4)};
 await pg.evaluate(()=>{TDST.G.wTarget=100;TDST.G.wK=30;for(const k of TDST.P.kit.act)k.cd=0;TDST.P.kit.ult.cd=0;TDST.P.mp=TDST.S.mp});
 await shot('1_binh_thuong_ult_san_sang');
 await pg.evaluate(()=>{const P=TDST.P;for(const k of P.kit.act)k.cd=k.cdMax=k.cdMax||k.def.cd||6;P.kit.ult.cd=P.kit.ult.cdMax=P.kit.ult.cdMax||20;P.kit.act.forEach(k=>k.cd=k.cdMax*0.6);P.kit.ult.cd=P.kit.ult.cdMax*0.7});await shot('2_hoi_chieu');
 await pg.evaluate(()=>{const P=TDST.P;for(const k of P.kit.act)k.cd=0;P.kit.ult.cd=0});
 await pg.evaluate(()=>{window.__crowd=1;const P=TDST.P;for(let i=0;i<24;i++){const a=i/24*6.283,d=90+(i%4)*40;const e=TDST.EV("spawnEnemy('"+(i%3?'can':'tieu')+"',"+(P.x+Math.cos(a)*d)+","+(P.y+Math.sin(a)*d*.7)+")");e.trFreeze=1;e.hp=e.mhp=1e9}});await pg.waitForTimeout(2500);await shot('3_dong_quai');
 await pg.evaluate(()=>{window.__crowd=0;for(const e of TDST.G.enemies)e.dead=true});
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.wave=10;G.sw=5;G.chest=null;G.clearing=0;const e=TDST.EV("spawnEnemy('nguudau',"+(P.x+130)+","+P.y+")");e.trFreeze=1;e.hp=e.mhp=1e9;e.hp=e.mhp*.6;G.boss=e;e.boss=1;e.nm='Ngưu Đầu'});await pg.waitForTimeout(2200);
 await hp(1);await shot('4_boss_hp_100');await hp(.5);await shot('5_boss_hp_50');await hp(.2);await shot('6_boss_hp_nguy_cap');await hp(1);
 // Dị Sự + Cáo Thị
 await pg.evaluate(()=>{const G=TDST.G;if(G.boss){G.boss.dead=true;G.boss=null}G.wave=2;G.sw=2;for(const e of G.enemies)e.dead=true});
 await pg.evaluate(()=>{try{TDST.diStart('huyetquan')}catch(e){try{TDST.evStart('disu')}catch(e2){}}});await pg.waitForTimeout(1500);await shot('7_di_su_cao_thi');
 console.log(HUD,HM,'lỗi',errs.filter(e=>!/404|Failed to load/.test(e)).length);await b.close()})();
