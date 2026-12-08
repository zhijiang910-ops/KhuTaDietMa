// V5.4: quái rơi Đồng Tệ/Linh Hồn (icon registry), vật bay về ô tiền, ô tiền tăng đúng 1 lần. node drop_v54.js <ra> [WxH] [video]
const L=require('../rec_lib');const path=require('path');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const VID=process.argv[4]==='video';
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:VID?1:2,mobile:true,forge:0,video:VID?OUT:undefined});
 await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2500);await pg.evaluate(()=>{try{clearInterval(__auto)}catch(e){}});
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(900);await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await step(pg,6);await pg.waitForTimeout(30);if(await pg.evaluate(()=>TDST.G&&TDST.G.state==='play'&&TDST.G.t>1))break}
 await pg.evaluate(()=>{TDST.G.evT=1e9;TDST.P.hp=1e9;TDST.EV('COIN.norm=[1,2]')});
 const s0=await pg.evaluate(()=>JSON.parse(localStorage.tdst).ngoc||0),h0=await pg.evaluate(()=>JSON.parse(localStorage.tdst).linhhon||0);
 const ui=()=>pg.evaluate(()=>[document.getElementById('coinv').textContent,document.getElementById('soulv').textContent]);
 await pg.evaluate(()=>{const P=TDST.P;const L=[];for(let i=0;i<4;i++)L.push(TDST.spawnEnemy('tieu',P.x+120+i*30,P.y+(i%2?40:-40)));L.push(TDST.spawnEnemy('elite',P.x+200,P.y));for(const e of L)if(e)TDST.kill(e)});
 const u0=await ui();let shots=0;for(let i=0;i<70;i++){if(i===12)await pg.evaluate(()=>TDST.EV('keys.KeyD=true'));if(i===40)await pg.evaluate(()=>TDST.EV('keys.KeyD=false'));await step(pg,2);if(VID)await pg.waitForTimeout(60);if(i===6||i===18||i===40){await pg.screenshot({path:`${OUT}/drop_${shots++}_${W}x${H}.png`})}}
 const u1=await ui();const s1=await pg.evaluate(()=>JSON.parse(localStorage.tdst).ngoc||0),h1=await pg.evaluate(()=>JSON.parse(localStorage.tdst).linhhon||0);
 await step(pg,120);const u2=await ui();const s2=await pg.evaluate(()=>JSON.parse(localStorage.tdst).ngoc||0);
 console.log(JSON.stringify({saveCoin:[s0,s1,s2],saveSoul:[h0,h1],uiStart:u0,uiAfter:u1,uiLater:u2,vdLeft:await pg.evaluate(()=>(TDST.G.vd||[]).length)}));
 console.log('lỗi',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,3));await pg.close();await b.close()})();
