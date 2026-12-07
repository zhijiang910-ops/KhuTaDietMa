// So 3 kích cỡ sprite Huyền Mặc (200/180/150 px) trên map Vong Xuyên, cùng kỹ năng k2 Mao Sơn (Thiên Cương Trấn Ma Trận -> nay Bát Quái Tỏa Ma Trận, phím C).
// NODE_PATH=$(npm root -g) node ty_le_huyenmac.js <thư_mục_ra> [WxH]   (cần ffmpeg + python3 PIL để ghép)
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'800x450').split('x').map(Number);
const IMG=fs.readFileSync(path.resolve(__dirname,'../../../nguon/test_ty_le_huyenmac/huyenmac_256_tach_nen.png'));
const SIZES=(process.env.SIZES||'200,180,150').split(',').map(Number);const MEAS=200,BB=[83,36,157,235];/*bbox ảnh đã đo*/
(async()=>{fs.mkdirSync(OUT,{recursive:true});const meta={};
for(const tgt of SIZES){
 const dir=`${OUT}/f${tgt}`;fs.mkdirSync(dir,{recursive:true});
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,forge:6});
 await pg.addInitScript(()=>{let s=12345;Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}});
 await pg.route('http://game.test/__hm.png',r=>r.fulfill({body:IMG,contentType:'image/png'}));
 await pg.addInitScript(()=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect='maoson';s.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}});
 await pg.reload();await pg.waitForTimeout(3500);await pg.evaluate(()=>clearInterval(__auto));
 const step=async n=>{for(let i=0;i<n;i++)await pg.evaluate(()=>__step(1000/60))};
 await pg.evaluate(()=>{TDST.EV('amStartRun()')});await step(30);await pg.waitForTimeout(800);
 await pg.evaluate(()=>{TDST.EV('(()=>{const G_=G;G_.am.floor=12;G_.am.start=12;amEnterFloor(12)})()')});await pg.waitForTimeout(900);await step(40);
 const s=tgt/MEAS;
 const info=await pg.evaluate(([s,BB,MEAS])=>{
  const G=TDST.GG(),P=TDST.P;const [x0,y0,x1,y1]=BB;
  window.__hm=new Image();window.__hm.src='/__hm.png';window.__hmS=s;
  TDST.EV(`drawPlayer0=function(){const s=window.__hmS,im=window.__hm;X.fillStyle='rgba(0,0,0,.4)';ell(P.x,P.y,15*Math.max(1,s),5*Math.max(1,s));if(!im.complete)return;X.save();X.imageSmoothingEnabled=false;X.translate(P.x,P.y);X.scale((P.facing>=0?1:-1)*s,s);X.drawImage(im,-${(x0+x1+1)/2},-${y1+1});X.restore()};drawPlayer=drawPlayer0`);
  document.head.insertAdjacentHTML('beforeend','<style>#gpuTip{display:none!important}</style>');for(const q of ['#gpuTip','#hud','#joy','#notice','#bossbar','#diBar','#quests'])document.querySelectorAll(q).forEach(e=>e.style.display='none');
  G.enemies.length=0;G.spawnQ.length=0;G.later=[];
  P.hp=P.mhp=1e9;P.inv=1e9;P.x=1600;P.y=1440;P.facing=1;G.cam.x=1600;G.cam.y=1400;G.paused=false;
  const keys=['cottinh','tac','langvuong'],pos=[[170,-10],[235,65],[320,-35]];const out=[];
  keys.forEach((k,i)=>{const T=TDST.ET();const kk=T[k]?k:'tieu';const e=TDST.spawnEnemy(kk,1600+pos[i][0],1440+pos[i][1]);if(e){e.trFreeze=1;e.mhp=e.hp=1e9;e.f=-1;out.push([kk,e.r,e.name||T[kk].name])}});
  return {out,zoom:window.__zm&&window.__zm()}},[s,BB,MEAS]);
 console.log(tgt,'scale',s.toFixed(3),JSON.stringify(info));
 const hold=()=>pg.evaluate(()=>{const G=TDST.GG(),P=TDST.P;P.hp=1e9;P.inv=1e9;P.x=1600;P.y=1440;P.facing=1;if(P.kit&&P.kit.basic)P.kit.basic.cd=1e9;G.spawnQ.length=0;
   G.enemies=G.enemies.filter(e=>e.trFreeze);G.cam.x=1600;G.cam.y=1400;});
 let n=0;const shot=async()=>{await pg.screenshot({path:`${dir}/f${String(n++).padStart(3,'0')}.png`})};
 await pg.evaluate(()=>{const P=TDST.P;for(const k of P.kit.act){k.lvl=Math.max(1,k.lvl);k.cd=0}P.mp=P.mmp=999;TDST.hudSkills&&TDST.hudSkills()});
 let castAt=-1;
 for(let t=0;t<480;t++){
  await hold();
  if(t===60){await pg.evaluate(()=>{const P=TDST.P;for(const k of P.kit.act)k.cd=0;P.mp=999});await pg.keyboard.press('KeyC');castAt=n}
  await step(1);if(t%2===1)await shot()}
 meta[tgt]={castFrame:castAt,frames:n,zones:await pg.evaluate(()=>TDST.GG().zones.length),errs:errs.length};
 console.log(tgt,JSON.stringify(meta[tgt]),errs.slice(0,2).map(String));
 await b.close()}
fs.writeFileSync(`${OUT}/meta.json`,JSON.stringify(meta))})();
