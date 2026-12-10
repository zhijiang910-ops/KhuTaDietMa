// ART DIRECTION V2 · đo độ che khuất / độ rối VFX từng phái. CHỈ ĐO, không đổi game.
// NODE_PATH=$(npm root -g) node art_audit.js <ra.json> [WxH] [sect,...]
// Cách đo: bọc drawImage của canvas chính; ảnh vẽ SAU nhân vật (không phải nhân vật/quái) là lớp phủ trước (FG).
// occH = % diện tích hộp nhân vật bị FG phủ (trọng số độ đục); occE = tương tự trên quái; occHz = trên vùng cảnh báo; clutter = tổng diện tích FG × độ đục / diện tích màn.
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'art_audit.json';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);const ONLY=(process.argv[4]||'').split(',').filter(Boolean);
const SECTS=[['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao'],['phucma','truong'],['huyenlinh','quat'],['truyhon','cung'],['cauhon','liem']].filter(x=>!ONLY.length||ONLY.includes(x[0]));
const HOOK=()=>{const ctx=TDST.EV('ctx'),proto=CanvasRenderingContext2D.prototype,orig=proto.drawImage;window.__A={on:false,ev:[],mode:0,heroIdx:-1};
 const wrap=(name)=>{try{window.__O=window.__O||{};window.__O[name]=TDST.EV(name);TDST.EV(name+'=function(){const A=window.__A;const m=A.mode;A.mode=(name==="drawEnemy"?2:1);try{return window.__O["'+name+'"].apply(this,arguments)}finally{A.mode=m}}')}catch(e){}};
 proto.drawImage=function(img,...a){const A=window.__A;if(A&&A.on&&this===ctx){let dx,dy,dw,dh;if(a.length>=8){[,,,,dx,dy,dw,dh]=a}else if(a.length>=4){[dx,dy,dw,dh]=a}else{dx=a[0];dy=a[1];dw=img.width;dh=img.height}
   const m=this.getTransform(),x0=m.a*dx+m.c*dy+m.e,y0=m.b*dx+m.d*dy+m.f,x1=m.a*(dx+dw)+m.c*(dy+dh)+m.e,y1=m.b*(dx+dw)+m.d*(dy+dh)+m.f;
   A.ev.push({k:A.mode,x:Math.min(x0,x1),y:Math.min(y0,y1),w:Math.abs(x1-x0),h:Math.abs(y1-y0),a:this.globalAlpha,s:Math.abs(m.a)})}
  return orig.call(this,img,...a)};
 wrap('drawHeroFrame');wrap("drawEnemy")};
const FRAME=()=>{const A=window.__A,ev=A.ev;A.ev=[];if(!ev.length)return null;
 // hộp nhân vật = hợp mọi ảnh mode 1; mỗi quái = nhóm liên tiếp mode 2 (xấp xỉ: hộp từng ảnh)
 const hero=ev.filter(e=>e.k===1);if(!hero.length)return null;let hx0=1e9,hy0=1e9,hx1=-1e9,hy1=-1e9,hi=-1;let run1=true;ev.forEach((e,i)=>{if(e.k===1){hx0=Math.min(hx0,e.x);hy0=Math.min(hy0,e.y);hx1=Math.max(hx1,e.x+e.w);hy1=Math.max(hy1,e.y+e.h);if(run1)hi=i}else if(hi>=0)run1=false});
 const cov=(bx,by,bw,bh,after)=>{if(bw<4||bh<4)return null;const N=10,c=new Float32Array(N*N);for(let i=after+1;i<ev.length;i++){const e=ev[i];if(e.k!==0||e.a<=0||e.w*e.h>=0.35*innerWidth*innerHeight*devicePixelRatio*devicePixelRatio)continue;const ox0=Math.max(bx,e.x),oy0=Math.max(by,e.y),ox1=Math.min(bx+bw,e.x+e.w),oy1=Math.min(by+bh,e.y+e.h);if(ox1<=ox0||oy1<=oy0)continue;
   for(let gy=0;gy<N;gy++)for(let gx=0;gx<N;gx++){const cx=bx+(gx+.5)*bw/N,cy=by+(gy+.5)*bh/N;if(cx>=ox0&&cx<=ox1&&cy>=oy0&&cy<=oy1)c[gy*N+gx]=1-(1-c[gy*N+gx])*(1-Math.min(1,e.a))}}return c.reduce((s,v)=>s+v,0)/(N*N)};
 const occH=cov(hx0,hy0,hx1-hx0,hy1-hy0,hi);
 let occE=0,nE=0;ev.forEach((e,i)=>{if(e.k===2){const v=cov(e.x,e.y,e.w,e.h,i);if(v!=null){occE+=v;nE++}}});
 const SCR=innerWidth*devicePixelRatio*innerHeight*devicePixelRatio;const fg=ev.filter((e,i)=>e.k===0&&i>hi&&e.a>0&&e.w*e.h<0.35*SCR);const area=fg.reduce((s,e)=>s+e.w*e.h*Math.min(1,e.a),0)/(innerWidth*devicePixelRatio*innerHeight*devicePixelRatio);
 // vùng cảnh báo: hộp quanh điểm cách nhân vật 150px thế giới (hazard thử)
 const hc={x:(hx0+hx1)/2,y:hy1},s=hero[0].s,hzw=170*s,hz=cov(hc.x+120*s-hzw/2,hc.y-hzw*.3,hzw,hzw*.6,hi);
 return {occH,occE:nE?occE/nE:null,occHz:hz,clutter:area,n:fg.length}};
(async()=>{const res={};
for(const [sect,wp] of SECTS){const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
 await pg.reload();await pg.waitForTimeout(3500);
 const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{clearInterval(__auto);const f=document.querySelector('#trP');if(f)f.classList.add('fold')});
 await pg.evaluate(HOOK);
 const st=async n=>{for(let i=0;i<n;i++)await pg.evaluate(()=>{__step(1000/60);TDST.P.hp=1e9})};
 await st(40);await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl);TDST.hudSkills()});
 const spawn=()=>pg.evaluate(()=>{const G=TDST.G,P=TDST.P;for(const e of G.enemies)if(!e.stake&&!e.dead&&e.type!=='coc')e.dead=1;for(let i=0;i<8;i++)TDST.EV(`spawnEnemy('tieu',${P.x}+${60+(i%4)*55},${P.y}+${(Math.floor(i/4)?1:-1)*(35+(i%3)*18)})`);for(const e of G.enemies)if(!e.dead&&e.type==='tieu'){e.hp=e.maxHp=1e9;e.trFreeze=1}});
 const run=async(keys,steps)=>{await spawn();await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.cd=0;P.kit.ult.cd=0;P.mp=999;P.facing=1});
  const F=[];for(const k of keys){await pg.keyboard.press(k);await st(keys.length>1?10:2)}
  for(let i=0;i<steps;i++){await pg.evaluate(()=>{window.__A.on=true;window.__A.ev=[]});await st(1);const f=await pg.evaluate(FRAME);await pg.evaluate(()=>window.__A.on=false);if(f)F.push(f)}
  const q=(a,p)=>{const v=a.filter(x=>x!=null).sort((x,y)=>x-y);return v.length?v[Math.min(v.length-1,Math.floor(p*v.length))]:null};
  const R=n=>n==null?null:+(n*100).toFixed(1);
  return {frames:F.length,occH_p95:R(q(F.map(f=>f.occH),.95)),occH_max:R(q(F.map(f=>f.occH),1)),occE_p95:R(q(F.map(f=>f.occE),.95)),occHz_p95:R(q(F.map(f=>f.occHz),.95)),clutter_p95:R(q(F.map(f=>f.clutter),.95)),clutter_max:R(q(F.map(f=>f.clutter),1)),draws_max:Math.max(0,...F.map(f=>f.n))}};
 const out={};for(const [nm,keys,steps] of [['(nền: đứng yên)',[],120],['Q',['KeyQ'],260],['F',['KeyF'],300],['C',['KeyC'],300],['X',['KeyX'],330],['V',['KeyV'],300],['TẤT CẢ (Q F C X V trong 0,8 s)',['KeyQ','KeyF','KeyC','KeyX','KeyV'],360]]){out[nm]=await run(keys,steps);console.log(sect.padEnd(11),nm.padEnd(8),JSON.stringify(out[nm]))}
 res[sect]={out,errs:errs.length};await b.close()}
fs.writeFileSync(OUT,JSON.stringify(res,null,1))})();
