// Video A: Gameplay Showcase (map Lịch Luyện thật, HUD thật, quái thật). Đồng hồ ảo 60 FPS, mỗi khung là một khung mô phỏng thật.
// node vfx_showcase.js <maoson|thiencuong> <thư mục ra>
const path=require('path'),fs=require('fs'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const [SECT,OUT]=process.argv.slice(2);const W=1280,H=720,FPS=60;
const DEF={maoson:{weapon:'kiem',title:'MAO SƠN PHÁI',phases:[
 {n:'Đánh thường ABC · Ngự Kiếm Linh Phù Quyết · 1 mục tiêu',id:'k0',auto:true,m:[['can',230,0]],dur:4.6},
 {n:'Đánh thường ABC · NHIỀU mục tiêu (mỗi nhát vẫn đơn mục tiêu)',id:'k0',auto:true,m:[['can',230,0],['tieu',260,-60],['xa',300,50],['can',200,70],['toc',320,-10]],dur:5.0},
 {n:'Lướt · Thế Thân Độn Phù',id:'msDash',m:[['can',120,0],['tieu',140,-40]],dur:2.2,acts:[{at:0.2,hold:'KeyD'},{at:0.4,key:'Space'},{at:0.8,release:'KeyD'}]},
 {n:'Q · Du Long Ngự Kiếm Phù (Q1) → Q2 thuấn di',id:'k1',m:[['can',240,0],['tieu',260,-50],['xa',270,45]],dur:3.4,acts:[{at:0.2,key:'KeyQ'},{at:1.3,key:'KeyQ'}]},
 {n:'F · Tam Thanh Định Thân Phù · nhiều mục tiêu',id:'k_bind',m:[['can',210,-40],['tieu',250,10],['xa',290,60]],dur:3.6,acts:[{at:0.2,key:'KeyF'}]},
 {n:'C · Bát Quái Tỏa Ma Trận · nhiều mục tiêu',id:'k2',m:[['can',140,-45],['tieu',190,35],['xa',150,0],['toc',215,-25],['can',120,50]],dur:5.2,acts:[{at:0.2,key:'KeyC'}]},
 {n:'V · Huyền Thiên Kim Quang Chú + Auto 2 Linh Kiếm Hộ Thân',id:'k_ward / k3',m:[['can',100,0],['tieu',90,60],['xa',140,-50]],dur:6.4,acts:[{at:0.2,key:'KeyV'}]},
 {n:'X · Bát Quái Vạn Kiếm Quy Tông · nhiều mục tiêu',id:'k6',m:[['can',300,0],['tieu',420,-20],['xa',560,30],['toc',640,0]],dur:3.8,acts:[{at:0.2,key:'KeyX'}]}]},
 thiencuong:{weapon:'quyen',title:'THIÊN CƯƠNG MÔN',phases:[
 {n:'Đánh thường ABC · Thiên Cương Phục Ma Quyền · 1 mục tiêu',id:'y0',auto:true,m:[['can',80,0]],dur:4.2},
 {n:'Đánh thường ABC · NHIỀU mục tiêu (C quét 200°)',id:'y0',auto:true,m:[['can',80,0],['tieu',100,40],['xa',100,-40],['toc',60,70],['can',60,-70]],dur:4.8},
 {n:'Lướt · Bộ Hư Lưu Phù',id:'qcDash',m:[['can',120,0],['tieu',140,-40]],dur:2.2,acts:[{at:0.2,hold:'KeyD'},{at:0.4,key:'Space'},{at:0.8,release:'KeyD'}]},
 {n:'Q · Hàng Ma Chưởng · nhiều mục tiêu',id:'y1',m:[['can',200,0],['tieu',280,-25],['xa',350,15]],dur:2.8,acts:[{at:0.2,key:'KeyQ'}]},
 {n:'F · Toái Địa Thiên Cước · nhiều mục tiêu',id:'y2',m:[['can',90,0],['tieu',-70,40],['xa',50,-90],['toc',120,60]],dur:3.4,acts:[{at:0.2,key:'KeyF'}]},
 {n:'C · Mãnh Hổ Vô Ảnh Cước (C1 lao → C2 đá móc)',id:'y3',m:[['can',190,0],['tieu',215,45]],dur:4.0,acts:[{at:0.2,key:'KeyC'},{at:1.1,key:'KeyC'}]},
 {n:'V · Kim Cang Hộ Thể (Kim Chung) + Auto 2 Bắc Đẩu Hổ Khiếu',id:'y_bell / tc_auto',m:[['can',120,0],['tieu',-100,40],['xa',60,-110]],dur:6.4,acts:[{at:0.2,key:'KeyV'},{at:1.2,call:'tcAutoCast()'}]},
 {n:'X · Quỷ Môn Trấn Ngục Ấn · nhiều mục tiêu',id:'y6',m:[['can',170,0],['tieu',150,-35],['xa',200,30],['toc',175,75]],dur:3.8,acts:[{at:0.2,key:'KeyX'}]}]}}[SECT];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.mkdirSync(path.join(OUT,'VIDEOS/GAMEPLAY'),{recursive:true});
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,forge:6});
 await pg.addInitScript(([s,w])=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect=s;o.prof.weapon=w;localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}},[SECT,DEF.weapon]);
 await pg.goto('http://game.test/?hw=1');await sleep(3500);
 const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 await ev('newRun()');await sleep(2500);await pg.evaluate(()=>{clearInterval(window.__auto)});
 await pg.evaluate(()=>{const lab=document.createElement('div');lab.id='vrLab';lab.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:99999;background:rgba(0,0,0,.78);color:#fff;font:600 16px/1.35 "Be Vietnam Pro",Arial,sans-serif;padding:6px 14px;border-radius:5px;pointer-events:none;white-space:pre;text-align:center';document.body.appendChild(lab)});
 const fdir='/tmp/vfxframes/show_'+SECT;fs.rmSync(fdir,{recursive:true,force:true});fs.mkdirSync(fdir,{recursive:true});let n=0;
 for(let i=0;i<30;i++)await pg.evaluate(()=>{TDST.P.hp=1e9;__step(1000/60)});
 for(const ph of DEF.phases){
  await ev(`(()=>{const q=G.enemies.slice();for(const e of q)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.zones.length=0;G.pproj.length=0;G.eproj.length=0;G.wTarget=1e9;G.evT=1e9;G.spawnAcc=-1e9;G.waveDur=1e9;
   P.x=Math.max(800,Math.min(AW-800,P.x));P._hx=null;P.hp=1e9;P.mp=999;P.facing=1;P.aimAng=0;for(const s of P.kit.act)s.cd=0;if(P.kit.ult)P.kit.ult.cd=0;P.kit.basic.cd=${ph.auto?0:1e9};
   const bx=P.x,by=P.y;${ph.m.map(([t,dx,dy])=>`spawnEnemy('${t}',bx+${dx},by+${dy});`).join('')}})()`);
  const acts=(ph.acts||[]).map(a=>({...a,done:false}));let t=0;const total=Math.round(ph.dur*FPS);
  for(let k=0;k<total;k++){
   for(const a of acts){if(a.done||t<a.at-1e-6)continue;a.done=true;if(a.key)await pg.keyboard.press(a.key);if(a.hold)await pg.keyboard.down(a.hold);if(a.release)await pg.keyboard.up(a.release);if(a.call)await ev(a.call)}
   await pg.evaluate(([lab])=>{TDST.P.hp=1e9;TDST.P.mp=Math.max(TDST.P.mp,999);for(const e of TDST.G.enemies)if(e.hp<e.mhp*0.2)e.hp=e.mhp;__step(1000/60);document.getElementById('vrLab').textContent=lab},[`${DEF.title} · ${ph.n}\nID: ${ph.id}`]);
   await pg.screenshot({path:path.join(fdir,String(n++).padStart(5,'0')+'.jpg'),type:'jpeg',quality:90});t+=1/FPS}
  await pg.keyboard.up('KeyD').catch(()=>{});
  for(let k=0;k<20;k++){await pg.evaluate(([lab])=>{TDST.P.hp=1e9;__step(1000/60);document.getElementById('vrLab').textContent=lab},[`${DEF.title} · ${ph.n}\nID: ${ph.id}`]);await pg.screenshot({path:path.join(fdir,String(n++).padStart(5,'0')+'.jpg'),type:'jpeg',quality:90})}
  console.log('phase xong',ph.n,n)}
 const mp4=path.join(OUT,'VIDEOS/GAMEPLAY',`${SECT}_gameplay_showcase.mp4`);
 cp.execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',path.join(fdir,'%05d.jpg'),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',mp4]);
 fs.rmSync(fdir,{recursive:true,force:true});fs.writeFileSync(path.join(OUT,'_log_gameplay.json'),JSON.stringify({frames:n,seconds:n/FPS,errors:errs.filter(e=>!/404|Failed to load/.test(e)).slice(0,6)},null,1));console.log('xong',mp4,n);await b.close()})();
