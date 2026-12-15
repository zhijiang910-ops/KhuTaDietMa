// Quay video runtime Q East V2.8 (đồng hồ ảo 1/60 s, chụp mỗi 2 bước = 30 fps thời gian game thật). NODE_PATH=$(npm root -g) node q28_video.js <ra_thư_mục> <tên> <qn> <WxH> <run:0|1> [bước=130] [slow:1|2]
const path=require('path'),fs=require('fs'),cp=require('child_process');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const [OUT,NAME,QN,SZ,RUN,STEPS,SLOW]=[process.argv[2],process.argv[3],process.argv[4],process.argv[5],process.argv[6]==='1',+(process.argv[7]||130),+(process.argv[8]||1)];const [W,H]=SZ.split('x').map(Number);
(async()=>{fs.mkdirSync(OUT,{recursive:true});const fd=OUT+'/f_'+NAME;fs.mkdirSync(fd,{recursive:true});
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}});
 await pg.goto('http://game.test/?hw=1&qn='+QN);await pg.waitForTimeout(4500);const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 await ev('startTraining()');await pg.waitForTimeout(1500);await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
 await ev(`(()=>{trPanel=function(){};{const p=document.getElementById('trP');if(p)p.remove()}if(!window.__k)msLkTrig=function(){};for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.pproj.length=0;G.zones.length=0;
  P.x=1600;P.y=1140;G.cam.x=1600;G.cam.y=1140;P.facing=1;P.hp=1e9;P.mp=999;for(const s of P.kit.act)s.cd=0;P.kit.basic.cd=1e9;
  for(const dx of [230,320,410]){spawnEnemy('coc',1600+dx,1140+(dx%2?12:-12))}for(const e of G.enemies){e.hp=1e12;e.maxHp=1e12}})()`);
 const step=n=>pg.evaluate(n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;__step(1000/60)}},n);
 await step(30);
 if(RUN)await pg.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD',key:'d'})));
 await step(RUN?12:0);await pg.keyboard.press('KeyQ');let n=0;
 for(let i=0;i<STEPS;i+=2){await step(2);await pg.screenshot({path:`${fd}/${String(n++).padStart(4,'0')}.png`});}
 const fps=Math.round(30/SLOW);cp.execSync(`ffmpeg -v error -y -framerate ${fps} -i ${fd}/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -vf "pad=ceil(iw/2)*2:ceil(ih/2)*2" ${OUT}/${NAME}.mp4`);
 console.log('xong',NAME,n,'khung','errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).length);await b.close()})();
