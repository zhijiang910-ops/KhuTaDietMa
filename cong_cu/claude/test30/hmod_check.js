// Map modular Hoang Thôn: kích thước, diện tích đi được, chụp toàn cảnh + vào trận. NODE_PATH=$(npm root -g) node hmod_check.js <ra> [WxH] [A|B|C]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const V=process.argv[4]||'C';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true,forge:6});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});
 await pg.goto('http://game.test/?hmap='+V);await pg.waitForTimeout(6000);await pg.evaluate(()=>{clearInterval(window.__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1500);await pg.evaluate(()=>document.querySelector('#startBtn')?.click());await pg.waitForTimeout(8000);
 await pg.evaluate(()=>{if(window.TTL&&TTL.snap)TTL.snap();window.__LOADING=false;const l=document.querySelector('#ldg');if(l){l.style.display='none'}});
 const r=await pg.evaluate(()=>{for(let i=0;i<120;i++){TDST.P.hp=1e9;__step(1000/60)}const G=TDST.G;return{map:G.cfg.map,rmap:G.rmap,world:TDST.EV('[AW,AH]'),walk:TDST.EV('htmWalkPct()'),decor:TDST.EV('decor.length'),col:TDST.EV('decor.filter(d=>d.col).length'),P:[TDST.P.x,TDST.P.y],en:G.enemies.length}});
 console.log(JSON.stringify(r));await pg.screenshot({path:OUT+'/m_play.png'});
 // toàn cảnh: zoom ra tối đa bằng canvas phụ (vẽ map thu nhỏ)
 const ov=await pg.evaluate(()=>{const AW=TDST.EV('AW'),AH=TDST.EV('AH');const sc=1400/AW,cv=document.createElement('canvas');cv.width=1400;cv.height=Math.round(AH*sc);const c=cv.getContext('2d');c.fillStyle='#2a2622';c.fillRect(0,0,cv.width,cv.height);
  const dec=TDST.EV('decor.map(d=>({x:d.x,y:d.y,n:d.n,col:d.col||null,sc:d.sc||1}))');for(const d of dec){if(d.col){c.fillStyle='rgba(230,60,60,.7)';c.fillRect((d.x+d.col[0])*sc,(d.y+d.col[1])*sc,(d.col[2]-d.col[0])*sc,(d.col[3]-d.col[1])*sc)}else{c.fillStyle='rgba(120,200,120,.5)';c.fillRect(d.x*sc-1,d.y*sc-1,3,3)}}
  const P=TDST.P;c.strokeStyle='#4af';c.lineWidth=2;c.strokeRect((P.x-568)*sc,(P.y-262)*sc,1136*sc,524*sc);c.fillStyle='#fff';c.font='16px sans-serif';c.fillText('P',P.x*sc,P.y*sc);return cv.toDataURL('image/png')});
 require('fs').writeFileSync(OUT+'/m_overview.png',Buffer.from(ov.split(',')[1],'base64'));
 console.log('errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed/.test(e)).slice(0,4));await b.close()})();
