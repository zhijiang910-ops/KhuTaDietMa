// Tủ Ngoại Hình: sảnh → Nhân Vật → ⇄ Ngoại Hình, chụp, chọn bộ mở khóa, kiểm khóa.
// NODE_PATH=$(npm root -g) node wardrobe.js <thư_mục_ra> [WxH,...]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';
(async()=>{for(const sz of (process.argv[3]||'852x393').split(',')){const [W,H]=sz.split('x').map(Number);
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true});
 await pg.reload();await pg.waitForTimeout(3500);
 await pg.evaluate(()=>{const o=document.querySelector('#lbGrid .lbt[data-s="1"]');o.click()});await pg.waitForTimeout(1200);
 await pg.screenshot({path:`${OUT}/nv_${sz}.png`});
 await pg.evaluate(()=>document.querySelector('[data-nv="ngoaihinh"]').click());await pg.waitForTimeout(600);
 await pg.screenshot({path:`${OUT}/wd_${sz}.png`});
 const r=await pg.evaluate(()=>{const bx=document.querySelector('#wdrb .wbx').getBoundingClientRect();return {bx:[bx.x|0,bx.y|0,bx.width|0,bx.height|0],cards:document.querySelectorAll('#wdrb .wc').length,btn:!!document.querySelector('#wdX')}});
 await pg.evaluate(()=>document.querySelector('[data-sk="main_cuuu"]').click());await pg.waitForTimeout(300);
 const sel=await pg.evaluate(()=>[window.__pupSkin(),document.querySelectorAll('#wdrb .wc.lk').length]);
 await pg.evaluate(()=>document.querySelector('#wdX').click());await pg.waitForTimeout(300);
 await pg.screenshot({path:`${OUT}/nv2_${sz}.png`});
 console.log(sz,JSON.stringify(r),sel,'lỗi',errs.length,errs.slice(0,2).map(String));await b.close()}})();
