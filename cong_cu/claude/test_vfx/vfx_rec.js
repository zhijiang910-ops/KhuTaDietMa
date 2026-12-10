// Quay video VFX tham chiếu bằng CHÍNH renderer của game (đồng hồ ảo: mỗi khung ghi là một khung mô phỏng thật, không nội suy).
// Dùng riêng cho test, KHÔNG nằm trong runtime. Nền trung tính / lớp debug chỉ là ghi đè hàm vẽ trong trang test (game gốc không đổi).
// node vfx_rec.js <maoson|thiencuong> <iso|slow|debug> <thư mục ra> [id1,id2,...]
const path=require('path'),fs=require('fs'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const SC=require('./vfx_scenarios');
const [SECT,MODE,OUT,FILTER]=process.argv.slice(2);const DEF=SC[SECT];if(!DEF||!['iso','slow','debug'].includes(MODE))throw new Error('dùng: <maoson|thiencuong> <iso|slow|debug> <ra> [ids]');
const W=1280,H=720,FPS=60;
const dirVid={iso:'VIDEOS/ISOLATED',slow:'VIDEOS/SLOW_MOTION',debug:'VIDEOS/DEBUG'}[MODE];
fs.mkdirSync(path.join(OUT,dirVid),{recursive:true});fs.mkdirSync(path.join(OUT,'CONTACT_SHEETS'),{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,forge:6});
 await pg.addInitScript(([s,w])=>{try{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect=s;o.prof.weapon=w;localStorage.setItem('tdst',JSON.stringify(o))}catch(e){}},[DEF.sect,DEF.weapon]);
 await pg.goto('http://game.test/?hw=1');await sleep(3500);
 const ev=s=>pg.evaluate(x=>TDST.EV(x),s);
 const list=DEF.list.filter(s=>!FILTER||FILTER.split(',').includes(s.id));
 const summary=[];
 for(const sc of list){
  const variants=[['single',sc.targets]];if(sc.multi&&MODE==='iso')variants.push(['multi',sc.multi]);
  for(const [vn,targets] of variants){
   const tag=sc.id+(vn==='multi'?'_multi':'')+(MODE==='slow'?'_x'+String(sc.slow.f).replace('0.','0'):'')+(MODE==='debug'?'_debug':'');
   const fdir=path.join('/tmp/vfxframes',DEF.sect+'_'+MODE+'_'+tag);fs.rmSync(fdir,{recursive:true,force:true});fs.mkdirSync(fdir,{recursive:true});
   // ---- dựng cảnh
   await ev('startTraining()');await sleep(1500);
   await pg.evaluate(()=>{clearInterval(window.__auto)});
   await ev(`(()=>{
    trPanel=function(){};{const p=document.getElementById('trP');if(p)p.remove()}
    window.__hd0=1;embers.length=0;
    drawWorld=function(){const c=X,hw=VW/2/ZOOM+80,hh=VH/2/ZOOM+80,cx=G.cam.x,cy=G.cam.y;c.fillStyle='#2c3036';c.fillRect(cx-hw,cy-hh,hw*2,hh*2);c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1;const x0=Math.floor((cx-hw)/50)*50,y0=Math.floor((cy-hh)/50)*50;for(let x=x0;x<cx+hw;x+=50){c.beginPath();c.moveTo(x,cy-hh);c.lineTo(x,cy+hh);c.stroke()}for(let y=y0;y<cy+hh;y+=50){c.beginPath();c.moveTo(cx-hw,y);c.lineTo(cx+hw,y);c.stroke()}c.strokeStyle='rgba(255,255,255,.28)';for(let x=Math.floor((cx-hw)/100)*100;x<cx+hw;x+=100){c.beginPath();c.moveTo(x,cy-hh);c.lineTo(x,cy+hh);c.stroke()}for(let y=Math.floor((cy-hh)/100)*100;y<cy+hh;y+=100){c.beginPath();c.moveTo(cx-hw,y);c.lineTo(cx+hw,y);c.stroke()}};
    decor.length=0;patches.length=0;
    if(!window.__vrHooked){window.__vrHooked=1;window.__vrHits=[];const _h=hit;hit=function(e,d,o,x,y){try{window.__vrHits.push({t:G.t,x:e.x,y:e.y,d:Math.round(d),r:e.r})}catch(_){}return _h.apply(this,arguments)}}
    window.__vrHits.length=0;
   })()`);
   await pg.evaluate(()=>{
    for(const id of['vrLab','vrDbg','vrCss']){const o=document.getElementById(id);if(o)o.remove()}
    const st=document.createElement('style');st.id='vrCss';st.textContent='#hud,#trP,#labP,#perfHud,#top,#topRow,#quests,#killbox,#coins,#souls,#curRow,#pauseBtn,#vbars,#ava,#joy,.joy,#dashBtn,#skills,#potBar,#stBar,#buildv,#gpuTip,#lowVig,#diBar,#wtime,#hb5,#boss{display:none!important}';document.head.appendChild(st);
    const lab=document.createElement('div');lab.id='vrLab';lab.style.cssText='position:fixed;left:8px;top:8px;z-index:99999;background:rgba(0,0,0,.72);color:#fff;font:600 15px/1.35 "Be Vietnam Pro",Arial,sans-serif;padding:6px 10px;border-radius:5px;pointer-events:none;white-space:pre';document.body.appendChild(lab);
    const cv=document.createElement('canvas');cv.id='vrDbg';cv.width=innerWidth;cv.height=innerHeight;cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:99998;pointer-events:none';document.body.appendChild(cv);
    window.__vrTrail=new Map();
   });
   await ev(`viewSet('${sc.zoom==='xa'?'xa':'vua'}')`);
   await ev(`(()=>{for(const e of G.enemies)e.dead=true;G.enemies.length=0;G.spawnQ=[];G.fx.length=0;G.zones.length=0;G.pproj.length=0;G.decals.length=0;G.eproj.length=0;if(G.brk)G.brk.length=0;
    P.x=1600;P.y=1140;P._hx=null;G.cam.x=1600;G.cam.y=1140;P.facing=1;P.aimAng=0;P.hp=1e9;P.mp=999;
    for(const s of P.kit.act)s.cd=0;if(P.kit.ult){P.kit.ult.cd=0;P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl)}for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl);for(const s of P.kit.act)if(s.def.kind==='auto'&&!${sc.keepAuto?1:0})s.cd=1e9;P.kit.basic.cd=${sc.auto?0:1e9};
    window.C={x:P.x,y:P.y};window.E=[];${targets.map(([dx,dy])=>`{const q=spawnEnemy('coc',1600+${dx},1140+${dy});window.E.push(q||G.enemies[G.enemies.length-1])}`).join('')}
    ${sc.setup||''}})()`);
   for(let i=0;i<12;i++)await pg.evaluate(()=>{TDST.P.hp=1e9;__step(1000/60)});
   const dbgOn=MODE==='debug';
   const f=MODE==='slow'?sc.slow.f:1,dtMs=1000/FPS*f,pre=(typeof sc.pre==='number'?sc.pre:0.3);
   // lịch thao tác theo giờ game kể từ t=0
   const acts=(sc.acts||[]).map(a=>({...a,done:false}));
   const tStart=MODE==='slow'?sc.slow.t0:-pre,tEnd=MODE==='slow'?sc.slow.t0+sc.slow.dur:sc.dur;
   const spdLabel=MODE==='slow'?(f===0.25?'0.25x':'0.5x'):'1x';
   let t=-pre,fi=0,gt=0;
   const fire=async()=>{for(const a of acts){if(a.done||t<a.at-1e-6)continue;a.done=true;
     if(a.key){await pg.keyboard.press(a.key);}if(a.hold)await pg.keyboard.down(a.hold);if(a.release)await pg.keyboard.up(a.release);if(a.call)await ev(a.call)}};
   // chạy tới tStart ở tốc độ thường (không ghi)
   while(t<tStart-1e-6){await fire();await pg.evaluate(()=>{TDST.P.hp=1e9;TDST.P.mp=999;__step(1000/60)});t+=1/FPS}
   // ghi hình
   let n=0;const trailKey='__vrTrail';
   while(t<tEnd-1e-6){
    await fire();
    const info=await pg.evaluate(([dt,label,dbgOn,dbgExpr,t,spd])=>{
     TDST.P.hp=1e9;TDST.P.mp=999;{const Z=TDST.G.zones;for(let i=Z.length-1;i>=0;i--)if(Z[i].kind==='blades')Z.splice(i,1)}__step(dt);
     const lab=document.getElementById('vrLab');lab.textContent=label+'\n'+'t = '+t.toFixed(2)+' s   ·   tốc độ '+spd+(dbgOn?'   ·   DEBUG':'');
     const cv=document.getElementById('vrDbg'),c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);
     if(dbgOn){
      const cam=TDST.EV('[G.cam.x,G.cam.y,ZOOM,VW,VH]'),Z=cam[2],sx=x=>(x-cam[0])*Z+cam[3]/2,sy=y=>(y-cam[1])*Z+cam[4]/2;
      const G_=TDST.G,P_=TDST.P;c.font='bold 12px monospace';c.lineWidth=2;
      const txt=(s,x,y,col)=>{c.fillStyle='rgba(0,0,0,.7)';const w=c.measureText(s).width;c.fillRect(x-1,y-11,w+4,14);c.fillStyle=col||'#fff';c.fillText(s,x+1,y)};
      // người chơi
      c.strokeStyle='#4f4';c.beginPath();c.arc(sx(P_.x),sy(P_.y),P_.r*Z,0,6.283);c.stroke();txt('P chân r'+P_.r,sx(P_.x)+8,sy(P_.y)+16,'#4f4');
      c.strokeStyle='#4ff';c.beginPath();c.moveTo(sx(P_.x)-8,sy(P_.y-52));c.lineTo(sx(P_.x)+8,sy(P_.y-52));c.moveTo(sx(P_.x),sy(P_.y-52)-8);c.lineTo(sx(P_.x),sy(P_.y-52)+8);c.stroke();txt('neo ngực (P.y-52)',sx(P_.x)+10,sy(P_.y-52),'#4ff');
      for(const e of G_.enemies){if(e.dead)continue;c.strokeStyle='#f93';c.beginPath();c.arc(sx(e.x),sy(e.y),e.r*Z,0,6.283);c.stroke();txt('hitbox r'+e.r,sx(e.x)+e.r*Z+4,sy(e.y),'#f93')}
      // đạn bay + quỹ đạo
      const TR=window.__vrTrail;for(const p of G_.pproj){let a=TR.get(p);if(!a){a=[];TR.set(p,a)}a.push([p.x,p.y]);c.strokeStyle='#f55';c.beginPath();c.arc(sx(p.x),sy(p.y),(p.r||10)*Z,0,6.283);c.stroke();txt('đạn r'+(p.r||'?'),sx(p.x)+6,sy(p.y)-10,'#f77')}
      c.strokeStyle='rgba(255,90,90,.8)';c.setLineDash([4,3]);for(const [p,a] of TR){if(a.length<2)continue;c.beginPath();a.forEach((q,i)=>i?c.lineTo(sx(q[0]),sy(q[1])):c.moveTo(sx(q[0]),sy(q[1])));c.stroke()}c.setLineDash([]);
      // hình theo kịch bản (phạm vi sát thương/neo)
      let shapes=[];try{shapes=TDST.EV(dbgExpr)||[]}catch(err){shapes=[]}
      for(const s of shapes){c.strokeStyle=s.c||'#ff0';c.fillStyle=s.c||'#ff0';
       if(s.k==='circle'){c.beginPath();c.arc(sx(s.x),sy(s.y),s.r*Z,0,6.283);c.stroke();if(s.l)txt(s.l,sx(s.x)-s.r*Z*0.7,sy(s.y)-s.r*Z-4,s.c)}
       else if(s.k==='ell'){c.beginPath();c.ellipse(sx(s.x),sy(s.y),s.rx*Z,s.ry*Z,0,0,6.283);c.stroke();if(s.l)txt(s.l,sx(s.x)-s.rx*Z*0.6,sy(s.y)-s.ry*Z-4,s.c)}
       else if(s.k==='seg'){c.beginPath();c.moveTo(sx(s.x0),sy(s.y0));c.lineTo(sx(s.x1),sy(s.y1));c.stroke();if(s.l)txt(s.l,sx((s.x0+s.x1)/2),sy((s.y0+s.y1)/2)-8,s.c)}
       else if(s.k==='arc'){c.beginPath();c.moveTo(sx(s.x),sy(s.y));c.arc(sx(s.x),sy(s.y),s.r*Z,s.a0,s.a1);c.closePath();c.stroke();if(s.l)txt(s.l,sx(s.x)+s.r*Z*0.3,sy(s.y)-s.r*Z*0.7,s.c)}
       else if(s.k==='pt'){c.beginPath();c.arc(sx(s.x),sy(s.y),4,0,6.283);c.fill();if(s.l)txt(s.l,sx(s.x)+7,sy(s.y)+4,'#ff0')}}
      // sự kiện trúng đòn (hit event)
      for(const h of window.__vrHits){const age=G_.t-h.t;if(age<0||age>0.45)continue;c.strokeStyle='rgba(255,255,255,'+(1-age/0.45)+')';c.lineWidth=3;c.beginPath();c.arc(sx(h.x),sy(h.y-20),(14+age*90)*Z,0,6.283);c.stroke();txt('HIT '+h.d+' @t='+(t-(G_.t-h.t)).toFixed(2)+'s',sx(h.x)+14,sy(h.y-30)-age*20,'#fff')}
      c.lineWidth=2;
      c.fillStyle='rgba(0,0,0,.75)';c.fillRect(8,cv.height-86,372,78);c.font='12px monospace';
      const lg=[['#4f4','xanh lá: chân người chơi (va chạm)'],['#4ff','lục lam: neo ngực / điểm vẽ'],['#f93','cam: hitbox quái (cọc)'],['#f55','đỏ: đạn + quỹ đạo'],['#fd3','vàng: PHẠM VI SÁT THƯƠNG thực tế (gameplay)'],['#fff','trắng: HIT event (số sát thương, t)']];
      lg.forEach((q,i)=>{c.fillStyle=q[0];c.fillRect(14,cv.height-80+i*12,10,8);c.fillStyle='#fff';c.fillText(q[1],30,cv.height-72+i*12)});
     }
     return 1},[dtMs,`${DEF.title.split(' (')[0]}  ·  ${sc.name}${vn==='multi'?'  [NHIỀU MỤC TIÊU]':''}\nID: ${sc.kid}`,dbgOn,sc.dbg||'[]',t,spdLabel]);
    await pg.screenshot({path:path.join(fdir,String(n).padStart(5,'0')+'.jpg'),type:'jpeg',quality:90});n++;
    t+=dtMs/1000;
   }
   await pg.keyboard.up('KeyD').catch(()=>{});
   const mp4=path.join(OUT,dirVid,tag+'.mp4');
   cp.execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',path.join(fdir,'%05d.jpg'),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',mp4]);
   if(MODE==='iso'){ // bảng ảnh từ khung thật
    const sheet=path.join(OUT,'CONTACT_SHEETS',tag+'.jpg');
    cp.execFileSync('python3',['-I',path.join(__dirname,'contact.py'),fdir,sheet,String(pre),(sc.ts||[]).join(','),sc.crop||(sc.zoom==='xa'?'full':'wide'),`${sc.name}${vn==='multi'?' [nhiều mục tiêu]':''}`]);
   }
   fs.rmSync(fdir,{recursive:true,force:true});
   summary.push({tag,frames:n,seconds:+(n/FPS).toFixed(2),mp4:path.relative(OUT,mp4)});console.log('xong',tag,n,'khung');
  }
 }
 fs.writeFileSync(path.join(OUT,`_log_${MODE}.json`),JSON.stringify({summary,errors:errs.filter(e=>!/404|Failed to load/.test(e)).slice(0,6)},null,1));
 await b.close()})();
