// Avatar HUD V4 (DEV ?av4=N): 6 avatar × cấp 1/180 × EXP 0/100% × tên 8 ký tự / tên dài cũ, đo chồng lấn, ghép ảnh góc trái.
// NODE_PATH=$(npm root -g) node ttl_avatar.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);
const step=(pg,n)=>pg.evaluate(n=>{for(let i=0;i<n;i++)__step(1000/60)},n);const ok=[];
(async()=>{const crops=[];
 for(let av=1;av<=6;av++){const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
  await pg.goto('http://game.test/?ttl=1&av4='+av);await pg.waitForTimeout(2500);await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
  await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(600);await pg.evaluate(()=>document.querySelector('#startBtn').click());
  for(let i=0;i<80;i++){await step(pg,3);await pg.waitForTimeout(40);if(await pg.evaluate(()=>TTL.phase==='READING'))break}
  await pg.evaluate(()=>TTL.snap());await step(pg,10);
  for(const [lv,xr,nm] of [[1,0,'Huyền Mặc'],[180,1,'Nguyễn Huyền Mặc Đạo Trưởng']]){
   await pg.evaluate(([lv,xr,nm])=>{const G=TDST.G;G.level=lv;G.xp=Math.floor(TDST.EV('xpNeed()')*xr*0.999);TDST.EV('paintAva()');document.getElementById('avaName').textContent=nm},[lv,xr,nm]);
   await step(pg,20);await pg.waitForTimeout(400);
   const m=await pg.evaluate(()=>{const R=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [b.left,b.top,b.right,b.bottom]};const ov=(a,b)=>a&&b&&a[0]<b[2]-.5&&b[0]<a[2]-.5&&a[1]<b[3]-.5&&b[1]<a[3]-.5;
    const lv=R('#avaBtn .av4lv'),nm=R('#avaName'),xb=R('#ava .axb'),xt=R('#xptxt'),q=R('#quests'),i=R('#avaBtn .av4i');const ne=document.getElementById('avaName');
    return {lvTxt:(document.querySelector('#avaBtn .av4lv b')||document.querySelector('#avaBtn .av4lv')).textContent,ov:{lvName:ov(lv,nm),lvXp:ov(lv,xb),nameXp:ov(nm,xb),imgQuest:ov(i&&[i[0]+(i[2]-i[0])*21/256,i[1]+(i[3]-i[1])*35/256,i[0]+(i[2]-i[0])*224/256,i[1]+(i[3]-i[1])*247/256],q)},gap:q&&i?+(q[1]-(i[1]+(i[3]-i[1])*247/256)).toFixed(1):0,nameClip:ne.scrollWidth>ne.clientWidth+1,xp:xt&&document.getElementById('xptxt').textContent,img1to1:i&&Math.abs((i[2]-i[0])-(i[3]-i[1]))<.5}});
   const bad=Object.values(m.ov).some(Boolean)||!m.img1to1;ok.push((bad?'FAIL ':'PASS ')+`av${av} Lv${lv} EXP${xr*100}% ${JSON.stringify(m)}`);
   const f=`${OUT}/av4_${av}_${lv}_${W}x${H}.png`;await pg.screenshot({path:f,clip:{x:0,y:0,width:Math.min(W,260),height:Math.min(H,140)}});crops.push(f)}
  const e=[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e));if(e.length)ok.push('LỖI '+e.slice(0,3));await b.close()}
 console.log(ok.join('\n'));require('fs').writeFileSync(`${OUT}/av4_list_${W}x${H}.txt`,crops.join('\n'))})();
