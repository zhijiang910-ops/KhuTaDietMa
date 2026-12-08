const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2];
(async()=>{for(const [W,H,i,d] of [[1920,1080,0,1],[1280,720,0,1],[956,440,3,0],[550,278,0,0]]){const mob=H<=520;const {b,pg}=await L.open(ROOT,{gender:'nam',w:W,h:H,forge:6,mobile:mob,dsf:mob?2:1});await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2200);
await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1000);
await pg.evaluate(([i,d])=>TDST.EV(`vaHoi=${i>=3?1:0};vaView=LL_HOI[vaHoi].maps[${i%3}];vaDetail=${!!d};buildMenu();paintMap()`),[i,d]);await pg.waitForTimeout(600);
console.log(W,await pg.evaluate(()=>{const R=document.querySelector('.llRB');return [R.scrollHeight-R.clientHeight]}));await pg.screenshot({path:`${OUT}/ex_${W}x${H}.png`});await b.close()}})();
