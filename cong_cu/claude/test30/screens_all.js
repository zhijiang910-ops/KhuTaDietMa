// Mở lần lượt các màn sảnh, chụp ảnh + báo lỗi trang. NODE_PATH=$(npm root -g) node screens_all.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:0});
 await pg.reload();await pg.waitForTimeout(3500);
 await pg.screenshot({path:`${OUT}/s_sanh_${W}.png`});
 for(const k of ['inv','nhanvat','kynang','luyenvk','luyendan','tangbao','amgioi','amraid','caidat','sukien']){
  await pg.evaluate(k=>{try{if(k==='inv')TDST.openInv();else TDST.openLbm(k)}catch(e){console.error('ERR '+k+' '+e)}},k);await pg.waitForTimeout(900);
  await pg.screenshot({path:`${OUT}/s_${k}_${W}.png`});
  await pg.evaluate(()=>{for(const id of ['inv','lbm']){const e=document.getElementById(id);if(e)e.hidden=true}});
 }
 const m=await pg.evaluate(()=>{try{document.querySelector('#lbGo').click()}catch(e){}return 1});await pg.waitForTimeout(1200);
 await pg.screenshot({path:`${OUT}/s_vuotai_${W}.png`});
 console.log('lỗi:',errs.length,errs.slice(0,6).map(String));await b.close()})();
