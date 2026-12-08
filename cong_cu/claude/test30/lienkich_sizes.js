// Liên Kích V2: HUD ở 8 cỡ (bbox #combov trong màn, không tràn) + ảnh. NODE_PATH=$(npm root -g) node lienkich_sizes.js <ra>
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 for(const v of ['550x278','811x260','667x375','852x393','932x430','956x440','1100x620','1280x720']){const [W,H]=v.split('x').map(Number);
  const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,forge:6,mobile:H<=520,dsf:H<=520?2:1});
  await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(2200);await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(1200);
  await pg.evaluate(()=>{clearInterval(__auto);TDST.EV('castHuman=function(){};comboReset();P.combo=1999;P.comboPeak=1999;comboLvCheck(false);addCombo()')});
  for(let i=0;i<20;i++)await pg.evaluate(()=>{__step(1000/60);TDST.P.hp=1e9});
  const r=await pg.evaluate(()=>{const e=document.getElementById('combov').getBoundingClientRect(),k=document.getElementById('killbox').getBoundingClientRect(),bn=document.getElementById('comboBonus').getBoundingClientRect();return {c:[e.left,e.top,e.right,e.bottom].map(Math.round),bn:[bn.left,bn.right].map(Math.round),inn:[innerWidth,innerHeight]}});
  const ok=r.c[0]>=0&&r.c[2]<=r.inn[0]&&r.c[3]<=r.inn[1]&&r.bn[1]<=r.inn[0];
  await pg.screenshot({path:`${OUT}/lks_${v}.png`});console.log(v,ok?'OK':'TRAN',JSON.stringify(r),errs.length?[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,2):'');await b.close()}})();
