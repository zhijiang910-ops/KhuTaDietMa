// Mở Ải 2 DEV (?ht2=1|route), chụp ảnh, in số liệu. NODE_PATH=... node ht2_smoke.js <ra> [WxH] [mode:1|route]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const MODE=process.argv[4]||'1';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,real:true});
 await pg.goto('http://game.test/?dev=1&ht2='+MODE);await pg.waitForTimeout(9000);
 console.log(await pg.evaluate(()=>JSON.stringify({ready:__HT2.ready,err:__HT2.err,aw:TDST.EV("[AW,AH]"),map:TDST.G&&TDST.G.cfg.map,px:TDST.P&&[TDST.P.x,TDST.P.y],walk:__HT2.walkPct,brk:TDST.G&&TDST.G.brk.length})));
 await pg.screenshot({path:`${OUT}/ht2_${MODE}_${W}_a.png`});
 console.log('lỗi',errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String));await b.close()})();
