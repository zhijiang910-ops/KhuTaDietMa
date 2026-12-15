// Độ sắc nét: nướng NN → alpha nhị phân + màu ⊆ nguồn; NODE_PATH=$(npm root -g) node q28_px.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
(async()=>{const {b,pg}=await L.open(ROOT,{gender:'nam',w:852,h:393,dsf:2,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1&qn=1');await pg.waitForTimeout(4000);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);await ev('startTraining()');await pg.waitForTimeout(1500);
 await pg.evaluate(()=>{TDST.P.hp=1e9;TDST.P.mp=999;for(const s of TDST.P.kit.act)s.cd=0});await pg.keyboard.press('KeyQ');
 for(let i=0;i<50;i++)await pg.evaluate(()=>__step(1000/60));
 const r=await pg.evaluate(()=>{const o={};for(const k in HM318.bk){const c=HM318.bk[k],g=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let a0=0,af=0,ap=0;const cs=new Set();for(let i=0;i<g.length;i+=4){const a=g[i+3];if(a===0)a0++;else if(a===255){af++;cs.add(g[i]+','+g[i+1]+','+g[i+2])}else ap++}o[k]={w:c.width,empty:a0,full:af,partial:ap,colors:cs.size}}return {nn:HM318.nn,o}});
 console.log(JSON.stringify(r));await b.close()})();
