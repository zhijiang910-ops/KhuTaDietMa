// Avatar V4 sửa 12/12: khung 1:1, ảnh không méo, số cấp trong lục giác. NODE_PATH=$(npm root -g) node ttl_avatar2.js <ra> [WxH,...]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const SIZES=(process.argv[3]||'956x440,852x393,550x278').split(',');
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);const res=[],shots=[];
(async()=>{for(const sz of SIZES){const [W,H]=sz.split('x').map(Number);
 for(const av of (process.env.AVS||'1,2,3,4,5,6').split(',').map(Number)){const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
  await pg.goto('http://game.test/?ttl=1&av4='+av);await pg.waitForTimeout(2500);await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
  await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
  for(let i=0;i<80;i++){await step(pg,3);await pg.waitForTimeout(40);if(await pg.evaluate(()=>TTL.phase==='READING'))break}
  await pg.evaluate(()=>TTL.snap());await step(pg,10);
  for(const lv of [1,180]){
   await pg.evaluate(lv=>{TDST.G.level=lv;TDST.EV('paintAva()')},lv);await step(pg,20);await pg.waitForTimeout(300);
   const m=await pg.evaluate(()=>{const bt=document.querySelector('#avaBtn'),im=bt.querySelector('.av4i'),lv=bt.querySelector('.av4lv'),B=bt.getBoundingClientRect(),I=im.getBoundingClientRect(),T=lv.getBoundingClientRect();
    const iw=I.width,x0=I.left,y0=I.top;const cs=getComputedStyle(lv);
    // lòng lục giác: tâm (50%,88.5%) ảnh, nửa rộng ~ 11/256 ảnh, nửa cao ~ 12/256
    const hx=x0+iw*.5,hy=y0+iw*.885,hw=iw*11/256,hh=iw*12/256;
    return {btn:[+B.width.toFixed(2),+B.height.toFixed(2)],img:[+I.width.toFixed(2),+I.height.toFixed(2)],nat:[im.naturalWidth,im.naturalHeight],fit:getComputedStyle(im).objectFit,
     txt:lv.textContent,font:cs.fontSize,inHex:T.left>=hx-hw-.3&&T.right<=hx+hw+.3&&T.top>=hy-hh-.3&&T.bottom<=hy+hh+.3,txtW:+T.width.toFixed(1),hexW:+(2*hw).toFixed(1),dx:+((T.left+T.right)/2-hx).toFixed(2),dy:+((T.top+T.bottom)/2-hy).toFixed(2),badge:!!bt.querySelector('.av4bd')}});
   const sq=Math.abs(m.btn[0]-m.btn[1])<0.6&&Math.abs(m.img[0]-m.img[1])<0.6&&m.nat[0]===m.nat[1];
   res.push((sq&&m.inHex&&m.txt===String(lv)&&!m.badge?'PASS ':'FAIL ')+`${sz} av${av} Lv${lv} `+JSON.stringify(m));
   if(av===1||av===4||av===6){const f=`${OUT}/av4b_${W}x${H}_av${av}_L${lv}.png`;await pg.screenshot({path:f,clip:{x:0,y:0,width:Math.min(W,270),height:Math.min(H,230)}});shots.push(f)}}
  const e=[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e));if(e.length)res.push('LỖI '+e.slice(0,3));await b.close()}}
 console.log(res.join('\n'));require('fs').writeFileSync(OUT+'/shots.txt',shots.join('\n'))})();
