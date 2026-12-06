// Kiểm con rối 12 bộ: Luyện Công, chụp đứng/chạy/đánh/lướt cho vài bộ + tủ Ngoại Hình.
// NODE_PATH=$(npm root -g) node puppet.js <thư_mục_ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:0});
 await pg.reload();await pg.waitForTimeout(3500);
 const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(1500);
 await pg.evaluate(()=>{clearInterval(__auto);const f=document.querySelector('#trP');if(f)f.classList.add('fold')});
 const st=async n=>{for(let i=0;i<n;i++)await pg.evaluate(()=>{__step(1000/60);TDST.P.hp=1e9})};
 for(const k of ['main_maoson','main_chiton','set_lv30_sonvan','set_lv70_cuulong']){
  await pg.evaluate(k=>{window.__pupSet(k)},k);
  await st(30);await pg.screenshot({path:`${OUT}/pup_${k}_idle.png`});
  await pg.keyboard.down('KeyD');await st(25);await pg.screenshot({path:`${OUT}/pup_${k}_run.png`});await pg.keyboard.up('KeyD');
  console.log(k,await pg.evaluate(()=>window.__pupSkin()));
 }
 console.log('lỗi:',errs.length,errs.slice(0,3).map(String));await b.close()})();
