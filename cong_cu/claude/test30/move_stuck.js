// V5.4 P0: đi xuyên chỗ kẹt (hộp va chạm của vật đã mất ảnh). node move_stuck.js <thư mục game> <ra> <map> [WxH] [video]
// Đi xuyên chỗ kẹt cũ: ROOT=$1 OUT=$2 MAP W H VIDEO
const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const [ROOT,OUT,MAP,WH,VID]=process.argv.slice(2);const [W,H]=(WH||'956x440').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true,forge:0,video:VID?OUT:undefined});
 await pg.goto('http://game.test/?dev=1&col=1');await pg.waitForTimeout(3000);await pg.evaluate(()=>{try{clearInterval(__auto)}catch(e){};document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>document.querySelector('#lbGo').click());await pg.waitForTimeout(1200);
 await pg.evaluate(m=>TDST.EV("sel.map='"+m+"'"),MAP);
 await pg.evaluate(()=>document.querySelector('#startBtn').click());
 for(let i=0;i<200;i++){await pg.evaluate(()=>{for(let j=0;j<6;j++)__step(1000/60)});await pg.waitForTimeout(40);if(await pg.evaluate(()=>TDST.G&&TDST.G.state==='play'&&TDST.G.t>1))break}
 await pg.waitForTimeout(1500);
 const info=await pg.evaluate(()=>TDST.EV(`JSON.stringify({map:G.cfg.map,ghost:decor.filter(d=>d.ghost).map(d=>[d.n,Math.round(d.x),Math.round(d.y)]).slice(0,40),solid:decor.filter(d=>d.col).length,gone:decor.filter(d=>MM[d.n]&&MM[d.n].gone).length})`));
 const I=JSON.parse(info);console.log('map',I.map,'hộp chặn còn',I.solid,'vật mất ảnh',I.gone);
 // chọn mục tiêu: vật mất ảnh có hộp lớn nhất trong sân
 const fs=require('fs'),path=require('path');const GONE=JSON.parse(await pg.evaluate(()=>TDST.EV('JSON.stringify(Object.keys(MM).map(k=>[k,MM[k].src]))'))).filter(([k,s])=>!fs.existsSync(path.join(ROOT,s))).map(a=>a[0]);
 const tgt=await pg.evaluate(G2=>TDST.EV('const GONE='+JSON.stringify(G2)+';'+`(()=>{const L=decor.filter(d=>GONE.includes(d.n)&&MM[d.n].col&&d.x>300&&d.x<AW-300&&d.y>300&&d.y<AH-300).map(d=>({n:d.n,x:d.x,y:d.y,w:(MM[d.n].col[2]-MM[d.n].col[0])*PS*(d.sc||1)}));L.sort((a,b)=>b.w-a.w);return JSON.stringify(L[0]||null)})()`),GONE);
 const T=JSON.parse(tgt);console.log('vật thử',T);if(!T){await b.close();return}
 const run=async(dir,lab)=>{await pg.evaluate(([T,dir])=>TDST.EV(`G.enemies.forEach(e=>e.dead=1);G.evT=1e9;P.hp=1e9;P.x=${T.x}-${dir[0]}*170;P.y=${T.y}-${dir[1]}*170-4;G.cam.x=P.x;G.cam.y=P.y;keys.KeyD=${dir[0]>0};keys.KeyA=${dir[0]<0};keys.KeyS=${dir[1]>0};keys.KeyW=${dir[1]<0}`),[T,dir]);
  const x0=await pg.evaluate(()=>[TDST.P.x,TDST.P.y]);let mn=1e9;for(let i=0;i<14;i++){await pg.evaluate(()=>{for(let j=0;j<6;j++){TDST.G.enemies.forEach(e=>e.dead=1);__step(1000/60)}});await pg.waitForTimeout(VID?90:0)}
  const x1=await pg.evaluate(()=>[TDST.P.x,TDST.P.y]);await pg.screenshot({path:`${OUT}/${lab}.png`});await pg.evaluate(()=>TDST.EV('keys.KeyD=keys.KeyA=keys.KeyS=keys.KeyW=false'));
  console.log(lab,'đi được',Math.round(Math.hypot(x1[0]-x0[0],x1[1]-x0[1])),'px trong 1,4s (kỳ vọng ~294)')};
 await run([1,0],'ngang');await run([0.707,0.707],'cheo');
 // dash xuyên
 await pg.evaluate(T=>TDST.EV(`P.x=${T.x}-130;P.y=${T.y}-4;P.dashCd=0`),T);const d0=await pg.evaluate(()=>TDST.P.x);await pg.evaluate(()=>TDST.EV(`P.dashAng=0;P.dashT=0.17`));await pg.evaluate(()=>{for(let j=0;j<20;j++)__step(1000/60)});console.log('dash đi',Math.round(await pg.evaluate(()=>TDST.P.x)-d0));
 // pause/resume
 await pg.evaluate(()=>TDST.EV('keys.KeyD=true;togglePause()'));const p0=await pg.evaluate(()=>TDST.P.x);await pg.evaluate(()=>{for(let j=0;j<60;j++)__step(1000/60)});const p1=await pg.evaluate(()=>TDST.P.x);await pg.evaluate(()=>TDST.EV('togglePause();keys.KeyD=true'));await pg.evaluate(()=>{for(let j=0;j<30;j++)__step(1000/60)});const p2=await pg.evaluate(()=>TDST.P.x);await pg.evaluate(()=>TDST.EV('keys.KeyD=false'));
 console.log('pause đứng',Math.round(p1-p0),'resume đi',Math.round(p2-p1));
 console.log('lỗi',[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,4));await pg.close();await b.close()})();
