const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
(async()=>{const {b,pg}=await L.open(ROOT,{gender:'nam',w:1920,h:1080,forge:6});await pg.goto('http://game.test/');await pg.waitForTimeout(2000);
await pg.evaluate(()=>{document.querySelector('#lbGo').click()});await pg.waitForTimeout(1200);
console.log(await pg.evaluate(()=>{const r=e=>{const x=document.querySelector(e).getBoundingClientRect();return [e,Math.round(x.left),Math.round(x.width),Math.round(x.height)]};const cs=getComputedStyle(document.querySelector('#startBtn'));return JSON.stringify([r('#startBtn'),r('.llGoW'),r('#best'),r('.llGodF'),cs.width,cs.flex,cs.maxWidth,cs.minWidth,cs.height])}));await b.close()})();
