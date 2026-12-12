// Audit map: kích thước world, viewport theo cỡ màn, diện tích đi được, số vật cản. NODE_PATH=$(npm root -g) node map_audit.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
(async()=>{const out=[];for(const sz of ['852x393','956x440','550x278']){const [W,H]=sz.split('x').map(Number);
 const {b,pg}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});
 await pg.goto('http://game.test/');await pg.waitForTimeout(6000);
 const r=await pg.evaluate(async()=>{const o={};const ev=s=>TDST.EV(s);
  o.zoom=ev('ZOOM');o.vp=[Math.round(ev('VW')/ev('ZOOM')),Math.round(ev('VH')/ev('ZOOM'))];
  o.maps={};for(const k of ['amdia','mieu','ht_a1','ht_a2']){const M=ev('MAPS.'+k);if(!M)continue;o.maps[k]={world:M.world||[3200,2280],mask:!!M.mask,layout:!!M.layout,props:(M.border||[]).length+(M.inner||[]).length}}
  return o});out.push([sz,r]);await b.close()}
 console.log(JSON.stringify(out,null,1))})();
