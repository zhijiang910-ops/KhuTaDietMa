// Lịch Luyện V5.1: chụp ở nhiều cỡ. NODE_PATH=$(npm root -g) node ll_shot.js <ra> [WxH,..] [chỉ số map]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';
const VS=(process.argv[3]||'1920x1080,1280x720,956x440,550x278').split(',');
(async()=>{fs.mkdirSync(OUT,{recursive:true});for(const v of VS){const [W,H]=v.split('x').map(Number);const mob=H<=520;
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,forge:6,mobile:mob,dsf:mob?2:1});
 await pg.goto('http://game.test/');await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{document.querySelector('#gpuTip')?.remove();const g=document.querySelector('#lbGo');g&&g.click()});await pg.waitForTimeout(1500);
 const m=process.argv[4];if(m!=null)await pg.evaluate(i=>{const c=[...document.querySelectorAll('#menu [data-llmap],#menu .llmap,#menu [data-vamap]')];c[+i]&&c[+i].click()},m);
 await pg.waitForTimeout(500);await pg.screenshot({path:`${OUT}/ll_${v}.png`});console.log(v,errs.length?[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,2):'ok');await b.close()}})();
