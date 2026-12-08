// Liên Kích V2: đo thô ở Luyện Công (50 cọc, KHÔNG phải Spawn Director/Lịch Luyện thật): hit/s, mốc, rơi mốc. NODE_PATH=$(npm root -g) node lienkich_balance.js [giây]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const SEC=+(process.argv[2]||60);
(async()=>{for(const [nm,lab] of [['Mao Sơn','Mao Sơn'],['Thiên Cương','Thiên Cương'],['Trảm Yêu','Trảm Yêu'],['Cửu U','Cửu U'],['Phá Sát','Phá Sát'],['Truy Nguyệt','Truy Nguyệt']]){
 const {b,pg}=await L.open(ROOT,{gender:'nam',w:956,h:440,forge:6});
 await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(2200);await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(1200);
 await pg.evaluate(l=>{const x=[...document.querySelectorAll('#trP button')].find(e=>e.textContent.trim()===l);x&&x.click()},lab);await pg.waitForTimeout(800);
 await pg.evaluate(()=>{clearInterval(__auto);TDST.EV(`window.__B={n:0,t0:{},drops:0,lv:0,held:0,tt:0};const _a=addCombo;addCombo=function(){window.__B.n++;_a();const l=P.cbLv|0;if(l>window.__B.lv)window.__B.lv=l;if(l&&!window.__B.t0[l])window.__B.t0[l]=+G.t.toFixed(1)};comboReset();`)});
 for(let i=0;i<SEC*60;i++)await pg.evaluate(()=>{__step(1000/60);TDST.P.hp=1e9;TDST.P.mp=1e9;const B=window.__B;B.tt++;if(TDST.EV('P.cbLv')>0)B.held++});
 const r=await pg.evaluate(()=>TDST.EV('({B:window.__B,combo:P.combo,max:G.maxCombo})'));
 console.log(nm,JSON.stringify({hit_s:+(r.B.n/SEC).toFixed(1),mocDat:r.B.t0,maxCombo:r.max,pctGiuThuong:Math.round(100*r.B.held/r.B.tt)}));await b.close()}})();
