// Kiểm 7 ô trang bị: NODE_PATH=$(npm root -g) node slots7.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:0});
 // đồ kiểu sau 05/12 (5 ô): Giới ở nhan, Ngọc Bội ở boi, Hộ Phù/Nón/Đai bị dồn
 await pg.addInitScript(()=>{const mk=(id,slot,name)=>({id,slot,tier:2,st:1,name,lv:20});const L=[mk('a1','ao','Huyết Sa Bào'),mk('a2','hai','Huyết Sa Ngoa'),mk('a3','nhan','Huyết Sa Giới'),mk('a4','boi','Huyết Sa Ngọc Bội'),mk('a5','boi','Huyết Sa Hộ Phù'),mk('a6','ao','Huyết Sa Quan'),mk('a7','ao','Huyết Sa Yêu Đai')];
  const s=JSON.parse(localStorage.getItem('tdst')||'{}');if(s.slot7)return;s.inv=L;s.eq={ao:'a1',hai:'a2',nhan:'a3',boi:'a4'};delete s.slot7;localStorage.setItem('tdst',JSON.stringify(s))});
 await pg.reload();await pg.waitForTimeout(3500);
 const info=await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tdst'));return null});
 await pg.evaluate(()=>{document.querySelector('#lbGrid .lbt[data-s="2"]').click()});await pg.waitForTimeout(1500);
 await pg.screenshot({path:`${OUT}/slots7_${W}x${H}.png`});
 const r=await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tdst'));return {inv:s.inv.map(i=>i.name+':'+i.slot+':'+i.mainType),eq:s.eq,slots:[...document.querySelectorAll('#slots .gs3')].map(e=>e.dataset.k+(e.classList.contains('emp')?'(trống)':''))}});
 console.log(JSON.stringify(r));console.log('lỗi:',errs.length,errs.slice(0,3).map(String));await b.close()})();
