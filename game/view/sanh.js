/* 01/01/2027 SẢNH TRU MA. Một tranh nền (sanh_nen.webp 1536x1024) + một canvas hiệu ứng.
   Mọi tọa độ ghi theo PIXEL CỦA TRANH, hàm bố cục đổi ra màn hình nên co giãn máy nào cũng khớp.
   Lúc yên: mưa, mây che trăng, sương dưới chân Ma Hoàng, nến, khe cửa thở, chuông đung đưa, ma trơi, thỉnh thoảng chớp.
   Bấm: Lịch Luyện = rung ba chuông; Thỉnh Thần = lửa xanh + thái cực xoay; Bí Cảnh = bùa rách, cổng mở. */
(function(){
const AW_=1536,AH_=1024,$q=s=>document.querySelector(s),D='assets/ui/lobby/',V='?v=0101s1';
const IM={};for(const [k,f] of [['nen','sanh_nen'],['sau','sanh_sau_chuong'],['c1','sanh_chuong1'],['c2','sanh_chuong2'],['c3','sanh_chuong3'],['lua','wispa_luc'],['lam','wispa_lam']])IM[k]=Object.assign(new Image(),{_s:D+f+'.webp'+V});
const ok=i=>i.complete&&i.naturalWidth>0;
/* x,y = góc ảnh chuông trong tranh; px,py = điểm treo */
const CH=[{i:'c1',x:128,y:520,px:169,py:521,f:392,cao:.5},{i:'c2',x:218,y:522,px:244,py:526,f:587,cao:.42},{i:'c3',x:279,y:506,px:300,py:509,f:880,cao:.34}];
const S={k:1,ox:0,oy:0,w:0,h:0,d:1,t:0,last:0,run:0,act:null,ring:-9,lua:-9,cua:-9,chop:6,mua:[],soi:[],giay:[]};
let M,fx,g,bg,hero,heroT=0,heroF=0;
const X=x=>S.ox+x*S.k,Y=y=>S.oy+y*S.k;
/* quầng sáng tròn mềm dựng một lần cho mỗi màu */
const QU={};function quang(c){if(QU[c])return QU[c];const s=QU[c]=document.createElement('canvas');s.width=s.height=128;const z=s.getContext('2d'),r=z.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.35,`rgba(${c},.42)`);r.addColorStop(.7,`rgba(${c},.1)`);r.addColorStop(1,`rgba(${c},0)`);z.fillStyle=r;z.fillRect(0,0,128,128);return s}
function q(c,x,y,rx,a,ry){if(a<=.004)return;g.globalAlpha=Math.min(1,a);ry=ry||rx;g.drawImage(quang(c),X(x-rx),Y(y-ry),rx*2*S.k,ry*2*S.k);g.globalAlpha=1}
const n1=(t,s)=>.5+.5*Math.sin(t*2.3+s)*Math.sin(t*5.1+s*2.7)*.6+.2*Math.sin(t*11.7+s);
/* ---------- bố cục ---------- */
function boCuc(){const L=$q('#lobby');if(!L||L.hidden||!fx)return;const w=L.clientWidth,h=L.clientHeight;if(!w||!h)return;
 let k=w/AW_;if(h/k<640)k=h/640;if(h/k>AH_)k=h/AH_;const cao=h/k,cat=Math.max(0,Math.min(AH_-cao,815-cao));
 S.k=k;S.ox=(w-AW_*k)/2;S.oy=-cat*k;const d=Math.min(2,window.devicePixelRatio||1);
 if(S.w!==w||S.h!==h||S.d!==d||!S.nen){S.w=w;S.h=h;S.d=d;for(const c of [bg,fx]){c.width=Math.round(w*d);c.height=Math.round(h*d)}veNen()}
 S.chan=Math.min(852,cat+cao-20);
 const st=L.style;st.setProperty('--u',Math.max(2.6,Math.min(7.2,h/100,w/200))+'px');
 for(const [id,x,y] of [['lbBridge',236,774],['lbAltar',484,774],['lbDoor',922,774]]){const b=$q('#'+id+' .snTen');if(b){b.style.left=X(x)+'px';b.style.top=Y(y)+'px'}}
 for(const [id,x0,y0,x1,y1] of [['lbBridge',14,450,350,800],['lbAltar',356,470,604,800],['lbDoor',748,412,1092,800],['snNV',S.nx-62,S.chan-225,S.nx+62,S.chan+8]]){const e=id==='snNV'?$q('#snNV'):$q('#'+id+' .snVung');if(e)Object.assign(e.style,{left:X(x0)+'px',top:Y(y0)+'px',width:(x1-x0)*k+'px',height:(y1-y0)*k+'px'})}}
S.nx=676;
function veNen(){if(!ok(IM.nen)||!S.w)return;const c=bg.getContext('2d');c.setTransform(S.d,0,0,S.d,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.fillStyle='#04060a';c.fillRect(0,0,S.w,S.h);
 c.drawImage(IM.nen,S.ox,S.oy,AW_*S.k,AH_*S.k);if(ok(IM.sau))c.drawImage(IM.sau,X(118),Y(500),212*S.k,156*S.k);
 if(S.ox>1)for(const s of [0,1]){const a=s?S.w-S.ox:S.ox,b=s?a-120*S.k:a+120*S.k,r=c.createLinearGradient(a,0,b,0);r.addColorStop(0,'#04060a');r.addColorStop(1,'rgba(4,6,10,0)');c.fillStyle=r;c.fillRect(Math.min(a,b)-1,0,120*S.k+2,S.h)}
 S.nen=ok(IM.sau)}
/* ---------- đường bao phần trời: mây, sương, chớp nằm SAU mái và tường ---------- */
const TROI=[[300,0],[1536,0],[1536,540],[1180,540],[1172,498],[1142,458],[1055,446],[1046,414],[1030,414],[1012,436],[830,436],[806,412],[790,414],[790,446],[696,458],[664,500],[655,536],[612,542],[556,494],[400,474],[388,472],[352,520],[300,440]];
function catTroi(tre){g.beginPath();TROI.forEach(([x,y],i)=>{if(tre&&x===300)x=0;i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y))});g.closePath();g.clip()}
/* cụm mây dựng một lần: nhiều quầng chồng nhau cho có thớ */
let MAY;function may(){if(MAY)return MAY;MAY=document.createElement('canvas');MAY.width=512;MAY.height=128;const z=MAY.getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const x=60+r()*392,rr=18+r()*34,y=64+(r()-.5)*44*(1-Math.abs(x-256)/300);z.globalAlpha=.4+r()*.3;z.drawImage(quang(i%4?'11,18,31':'27,41,64'),x-rr*1.9,y-rr*.8,rr*3.8,rr*1.6)}return MAY}
function troi(t){g.save();catTroi();
 /* mây trôi ngang trăng (1157,129): đám chính che nửa dưới, hai đám mỏng trôi qua */
 g.globalAlpha=1;for(const o of [0,34])g.drawImage(may(),X(1157-165+o+Math.sin(t*.06)*22),Y(101+o*.2+Math.sin(t*.045+.6)*6),300*S.k,92*S.k);
 for(const [sp,y,w,a,o] of [[7,104,420,.75,0],[4.5,150,520,.6,500]]){const x=((t*sp+o)%1300)+380-w;g.globalAlpha=a*Math.min(1,(x+w-380)/260,Math.max(0,(1680-x)/300));if(g.globalAlpha>0)g.drawImage(may(),X(x),Y(y),w*S.k,w*.22*S.k)}
 g.globalAlpha=1;
 /* ma khí sau mũ miện phập phồng */
 q('120,16,14',908,150,150,.16+.1*Math.sin(t*.7),90);
 /* sương cuộn che tà áo Ma Hoàng */
 for(let i=0;i<9;i++){const sp=(i%2?1:-1)*(3+i%3*2),w=170+i%3*50,x=620+((i*137+t*sp)%620+620)%620,e=Math.min(1,(x-600)/90,(1260-x)/90),y=384+(i%3)*22+Math.sin(t*.25+i)*5;if(e>0)q('31,45,66',x,y,w,.5*e,40)}
 for(let i=0;i<6;i++){const x=340+((i*260+t*(5+i%2*3))%1240),e=Math.min(1,(x-330)/120,(1570-x)/120);if(e>0)q('40,58,87',x,490+(i%2)*18,210,.3*e,34)}
 g.restore()}
function chop(t){if(S.lite)return;if(t>S.chop+.9)S.chop=t+11+Math.random()*16;const a=t-S.chop;if(a<0||a>.8)return;const v=(a<.07?1:a<.14?.25:a<.22?.85:Math.max(0,.6*(1-(a-.22)/.58)))*.42;
 g.save();catTroi(1);g.globalCompositeOperation='lighter';g.globalAlpha=v;if(ok(IM.nen))g.drawImage(IM.nen,0,0,AW_,560,X(0),Y(0),AW_*S.k,560*S.k);g.fillStyle='rgb(52,72,110)';g.globalAlpha=v*.45;g.fillRect(0,0,S.w,Y(545));g.restore();
 if(!S.sam&&a>.02){S.sam=1;setTimeout(()=>S.sam=0,3000);if(S.run)sam()}}
/* ---------- chuông ---------- */
function goc(i,t){const u=t-S.ring-i*.24,nghi=Math.sin(t*(1.1+i*.23)+i*2)*.018;if(u<0||u>2.6)return nghi;return nghi+Math.sin(u*(8.2+i*1.7))*CH[i].cao*Math.exp(-u*1.5)*Math.min(1,u*9)}
function chuong(t){CH.forEach((c,i)=>{const im=IM[c.i];if(!ok(im))return;g.save();g.translate(X(c.px),Y(c.py));g.rotate(goc(i,t));g.drawImage(im,(c.x-c.px)*S.k,(c.y-c.py)*S.k,im.naturalWidth*S.k,im.naturalHeight*S.k);g.restore();
 const u=t-S.ring-i*.24;if(u>0&&u<.9){const a=(1-u/.9);g.save();g.globalCompositeOperation='lighter';q('255,190,96',c.px,c.py+[90,66,48][i],70,a*.35);for(const r0 of [0,.22]){const v=u-r0;if(v<=0)continue;g.globalAlpha=Math.max(0,1-v/.7)*.5;g.strokeStyle='#ffd48a';g.lineWidth=Math.max(1,1.8*S.k);g.beginPath();g.ellipse(X(c.px),Y(c.py+[100,72,52][i]),(16+v*95)*S.k,(12+v*70)*S.k,0,0,7);g.stroke()}g.restore()}})}
/* ---------- lửa ---------- */
function ngon(x,y,h,xanh,t,s){const lac=Math.sin(t*9+s)*.12+Math.sin(t*17+s*3)*.07,H=h*(1+.14*Math.sin(t*13+s*2));g.save();g.translate(X(x),Y(y));g.scale(S.k,S.k);g.transform(1,0,-lac,1,0,0);
 for(const [w,hh,c] of xanh>.5?[[.36,1,'rgba(24,150,128,.85)'],[.24,.72,'rgba(110,240,205,.95)'],[.12,.42,'#f2fff8']]:[[.34,1,'rgba(214,84,20,.8)'],[.23,.74,'rgba(255,170,62,.95)'],[.12,.42,'#fff4d2']]){g.fillStyle=c;g.beginPath();g.moveTo(0,-H*hh);g.bezierCurveTo(H*w*.55,-H*hh*.55,H*w,-H*hh*.32,H*w*.62,0);g.quadraticCurveTo(0,H*.09,-H*w*.62,0);g.bezierCurveTo(-H*w,-H*hh*.32,-H*w*.55,-H*hh*.55,0,-H*hh);g.fill()}g.restore()}
function dan(t){const u=t-S.lua,x=u>=0&&u<2.2?Math.min(1,u/.18)*Math.min(1,(2.2-u)/.5):0,m=x>.5?'60,210,170':'255,150,60';
 g.save();g.globalCompositeOperation='lighter';
 q('255,140,60',34,534,62,.13+.07*n1(t*.5,1));q('255,140,60',105,800,26,.05+.05*n1(t*.8,4),60);
 q(m,430,662,60+30*x,(.16+.1*n1(t,2))*(1+x));q(m,533,662,60+30*x,(.16+.1*n1(t,5))*(1+x));
 if(x>0)q('50,190,160',482,620,150,x*.4);g.restore();
 ngon(430,670,16+15*x,x,t,1);ngon(533,671,16+15*x,x,t,4);
 if(x>0&&ok(IM.nen)){/* thái cực trên cờ xoay và sáng lên */const r=22.5,cx=480,cy=598;g.save();g.beginPath();g.arc(X(cx),Y(cy),r*S.k,0,7);g.clip();g.translate(X(cx),Y(cy));g.rotate(Math.max(0,u)*Math.max(0,u)*2.2);g.drawImage(IM.nen,cx-r,cy-r,r*2,r*2,-r*S.k,-r*S.k,r*2*S.k,r*2*S.k);g.globalCompositeOperation='lighter';g.globalAlpha=x*.9;g.drawImage(IM.nen,cx-r,cy-r,r*2,r*2,-r*S.k,-r*S.k,r*2*S.k,r*2*S.k);g.restore();g.save();g.globalCompositeOperation='lighter';q('110,240,205',cx,cy,64,x*.5);g.restore()}
 /* khói hương */for(let i=0;i<7;i++){const p=((t*(.16+x*.3)+i/7)%1),xx=482+Math.sin(p*7+t*.6+i)*(4+p*(13+22*x));q(x>.2?'90,200,175':'150,165,185',xx,650-p*(92+50*x),6+p*19,(1-p)*Math.min(1,p*6)*(.15+.2*x))}}
/* ---------- cổng ---------- */
const XE=[0,5,-4,7,-2,4,-7,3,-5,6,-3,8,-6,2,-4,5,0];/* mép bùa xé răng cưa dọc khe cửa */
function cong(t){const u=t-S.cua,tho=.5+.5*Math.sin(t*1.35);
 if(u<0||u>4){g.save();g.globalCompositeOperation='lighter';q('255,40,20',922,640,26,.1+.16*tho,130);q('255,40,20',922,790,34,.06+.1*tho,60);q('255,60,40',910,228.5,14,.35+.3*Math.sin(t*.9));g.restore();return}
 const mo=Math.max(0,Math.min(1,(u-.42)/.62)),e=1-Math.pow(1-mo,3),x0=799,xm=922,x1=1041,y0=514,y1=737,rung=u<.42?Math.sin(u*90)*1.6*(u/.42):0;
 g.save();g.globalCompositeOperation='lighter';const mat=Math.min(1,u/.12);q('255,50,26',910,228.5,46*mat,.9);q('255,190,150',910,228.5,9*mat,1);q('150,16,12',908,170,210,.35*mat,120);g.restore();
 if(!ok(IM.nen))return;
 if(mo>0){g.save();g.beginPath();g.rect(X(x0),Y(y0),(x1-x0)*S.k,(y1-y0)*S.k);g.clip();g.fillStyle='#0a0203';g.fillRect(X(x0),Y(y0),(x1-x0)*S.k,(y1-y0)*S.k);q('128,12,10',xm,662,104,.95*e,150);q('214,62,34',xm,690,40,.6*e,74);
  for(let i=0;i<8;i++){const p=(t*.7+i/8)%1;q('12,4,6',xm+Math.sin(i*2.4)*70*p,740-p*190,28+p*36,.55*(1-p))}g.restore()}
 /* hai cánh co về bản lề ngoài; mỗi cánh mang theo nửa lá bùa, mép giữa rách */
 for(const s of [0,1]){const a=s?xm:x0,w=s?x1-xm:xm-x0,nw=w*(1-.74*e);g.save();g.translate(X(s?x1-nw:x0)+rung*S.k,Y(y0));g.scale(nw/w*S.k,S.k);g.beginPath();const H=y1-y0;
  if(s){g.moveTo(w,0);XE.forEach((z,i)=>g.lineTo(Math.max(0,mo>0?z*.8+4:0),H*i/16));g.lineTo(w,H)}else{g.moveTo(0,0);XE.forEach((z,i)=>g.lineTo(w+Math.min(0,mo>0?z*.8-4:0),H*i/16));g.lineTo(0,H)}
  g.closePath();g.clip();g.drawImage(IM.nen,a,y0,w,H,0,0,w,H);if(mo>0){const r=g.createLinearGradient(0,0,w,0);r.addColorStop(s?0:1,`rgba(255,70,34,${.34*e})`);r.addColorStop(s?.7:.3,'rgba(0,0,0,.15)');r.addColorStop(s?1:0,`rgba(0,0,0,${.5*e})`);g.fillStyle=r;g.fillRect(0,0,w,H)}g.restore()}
 g.save();g.globalCompositeOperation='lighter';q('255,46,22',922,640,60+120*e,.22+.16*e,180);q('255,46,22',922,800,70+170*e,.2+.4*e,80);g.restore()}
function manh(dt){/* bùa đen rách bay + dây chu sa đứt */
 for(const p of S.giay){p.a+=dt;if(p.a<0)continue;p.vy+=p.g*dt;p.vx*=1-1.2*dt;p.vy*=1-.8*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;const al=Math.min(1,(p.d-p.a)*2.5);if(al<=0)continue;g.save();g.globalAlpha=al;g.translate(X(p.x),Y(p.y));g.rotate(p.r);g.scale(S.k,S.k);
  if(p.day){g.strokeStyle='#a52a1c';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-p.s,0);g.quadraticCurveTo(0,Math.sin(p.a*9)*14,p.s,0);g.stroke()}
  else{g.scale(1,.35+.65*Math.abs(Math.cos(p.a*p.w*1.3)));g.fillStyle='#17181b';g.beginPath();g.moveTo(-p.s,-p.s*.7);g.lineTo(p.s*.3,-p.s);g.lineTo(p.s,-p.s*.2);g.lineTo(p.s*.6,p.s*.8);g.lineTo(-p.s*.4,p.s*.55);g.lineTo(-p.s*.8,p.s);g.closePath();g.fill();g.strokeStyle='#c8321f';g.lineWidth=p.s*.17;g.beginPath();g.moveTo(-p.s*.4,-p.s*.35);g.lineTo(p.s*.4,-p.s*.4);g.moveTo(0,-p.s*.6);g.lineTo(-p.s*.1,p.s*.4);g.stroke()}g.restore()}
 S.giay=S.giay.filter(p=>p.a<p.d)}
/* ---------- ma trơi ---------- */
const MT=[{i:'lua',x:262,y:690,rx:46,ry:14,s:.62,p:0},{i:'lam',x:300,y:640,rx:30,ry:18,s:.45,p:2.1},{i:'lua',x:1180,y:770,rx:70,ry:12,s:.5,p:4.4}];
function maTroi(t){g.save();g.globalCompositeOperation='lighter';for(const m of MT){const im=IM[m.i];if(!ok(im))continue;const u=t-S.ring,bay=m.p<3&&u>.5&&u<3?Math.min(1,(u-.5)/1.3):0,v=bay*bay,x=m.x+Math.sin(t*.37+m.p)*m.rx*(1-v)+(150-m.x)*v,y=m.y+Math.sin(t*.61+m.p*1.7)*m.ry-60*v,z=m.s*(1-.55*v),a=(.55+.35*Math.sin(t*.8+m.p))*(1-v*.8),f=Math.floor(t*20+m.p*9)%32;
  q(m.i==='lam'?'60,120,190':'50,170,130',x,y-26*z,70*z,a*.3);g.globalAlpha=Math.max(0,a);g.drawImage(im,f*96,0,96,160,X(x-34*z),Y(y-102*z),68*z*S.k,113*z*S.k);g.globalAlpha=1}g.restore()}
/* ---------- mưa + gợn sân ---------- */
function mua(t,dt){const N=S.lite?0:S.w<1000?70:110;while(S.mua.length<N)S.mua.push({x:Math.random(),y:Math.random(),v:.9+Math.random()*.7,l:.03+Math.random()*.05,a:.08+Math.random()*.16});if(S.mua.length>N)S.mua.length=N;
 g.lineWidth=Math.max(.8,S.k);g.strokeStyle='#a9bbd6';for(const b of [0,1]){g.globalAlpha=b?.2:.11;g.beginPath();for(const r of S.mua){if((r.a>.16)!=!!b)continue;r.y+=r.v*dt*1.25;r.x-=r.v*dt*.05;if(r.y>1.05){r.y=-.08;r.x=Math.random()*1.06}const x=r.x*S.w,y=r.y*S.h;g.moveTo(x,y);g.lineTo(x-r.l*S.h*.08,y+r.l*S.h)}g.stroke()}
 if(!S.lite&&S.soi.length<9&&Math.random()<dt*9)S.soi.push({x:60+Math.random()*1420,y:785+Math.random()*200,a:0});g.strokeStyle='#8fa6c8';for(const s of S.soi){s.a+=dt/.7;g.globalAlpha=Math.max(0,1-s.a)*.3;g.beginPath();g.ellipse(X(s.x),Y(s.y),(3+s.a*20)*S.k,(1+s.a*6)*S.k,0,0,7);g.stroke()}S.soi=S.soi.filter(s=>s.a<1);g.globalAlpha=1}
/* ---------- nhân vật ---------- */
function veHero(dt){heroT+=dt;if(heroT>.1||!S.hv){heroT=0;try{S.hv=M.hero(hero);/* ánh đêm phủ nhẹ cho nhân vật ăn vào cảnh */const z=hero.getContext('2d');z.globalCompositeOperation='source-atop';z.fillStyle='rgba(16,28,52,.24)';z.fillRect(0,0,480,480);z.globalCompositeOperation='source-over'}catch(e){}}if(!S.hv)return;const H=215/329*480*S.k,W=H,x=X(S.nx),y=Y(S.chan);
 g.save();q('0,0,0',S.nx,S.chan+3,74,.75,15);if(!S.lite){g.save();g.translate(0,y*2-1);g.scale(1,-1);g.globalAlpha=.16;g.drawImage(hero,x-W/2,y-H*452/480,W,H);g.restore()}g.drawImage(hero,x-W/2,y-H*452/480,W,H);g.restore()}
/* ---------- vòng vẽ ---------- */
function khung(now){if(!S.run)return;requestAnimationFrame(khung);const L=$q('#lobby');if(L.hidden){S.run=0;return}if(document.hidden||M.covered){S.last=now;return}const nhip=S.lite?90:30;if(now-S.last<nhip)return;const dt=Math.min(.1,(now-S.last)/1000);S.last=now;S.t+=dt;const t=S.t;S.lite=!!M.LOWFX;
 if(!S.nen){veNen();if(!S.nen)S.nen=0}
 g.setTransform(S.d,0,0,S.d,0,0);g.clearRect(0,0,S.w,S.h);g.imageSmoothingEnabled=true;
 troi(t);chop(t);cong(t);dan(t);chuong(t);maTroi(t);veHero(dt);manh(dt);mua(t,dt)}
/* ---------- tiếng (tổng hợp, không cần file) ---------- */
function ra(){return !M.MUTE&&M.AC&&M.AC.state==='running'?M.AC:null}
function tieng(f,a,tre){const c=ra();if(!c)return;const t=c.currentTime+tre;for(const [m,v,d] of [[1,1,2.4],[2.02,.5,1.6],[2.76,.42,1.1],[4.1,.22,.6],[5.43,.14,.35]]){const o=c.createOscillator(),z=c.createGain();o.frequency.value=f*m;z.gain.setValueAtTime(0,t);z.gain.linearRampToValueAtTime(a*v,t+.006);z.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(z);z.connect(c._g);o.start(t);o.stop(t+d+.05)}}
function on(tan,a,d,tre,kieu){const c=ra();if(!c)return;const n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);const s=c.createBufferSource(),f=c.createBiquadFilter(),z=c.createGain();s.buffer=b;f.type=kieu||'lowpass';f.frequency.value=tan;z.gain.value=a;s.connect(f);f.connect(z);z.connect(c._g);s.start(c.currentTime+tre)}
function sam(){on(120,.5,2.6,.5)}
/* ---------- bấm ---------- */
const lam=(ten,fx1,ms,mo)=>()=>{if(S.act)return;S.act=ten;$q('#lobby').classList.add('snBan');fx1();setTimeout(()=>{S.act=null;$q('#lobby').classList.remove('snBan');if(!$q('#lobby').hidden)mo()},S.lite?Math.min(ms,500):ms)};
const LAM={
 lbBridge:lam('chuong',()=>{S.ring=S.t;CH.forEach((c,i)=>tieng(c.f,.16,i*.24))},1150,()=>$q('#lbGo').click()),
 lbAltar:lam('dan',()=>{S.lua=S.t;on(900,.16,.9,0,'bandpass');tieng(196,.1,.1)},950,()=>M.mo('chieumo')),
 lbDoor:lam('cong',()=>{S.cua=S.t;on(2600,.3,.22,.3,'highpass');on(3200,.22,.16,.44,'highpass');on(150,.7,1.3,.46);
  for(let i=0;i<(S.lite?8:22);i++)S.giay.push({x:860+Math.random()*130,y:560+Math.random()*130,vx:(Math.random()-.5)*330,vy:-90-Math.random()*170,g:240,r:Math.random()*6,w:(Math.random()-.5)*9,s:5+Math.random()*9,a:-.36-Math.random()*.1,d:1.3+Math.random()*.6});
  for(const [x,y,v] of [[860,536,-120],[985,536,130],[850,600,-90],[1000,606,110],[870,668,-70],[975,668,80]])S.giay.push({day:1,x,y,vx:v,vy:-60,g:420,r:(Math.random()-.5),w:v*.02,s:26+Math.random()*20,a:-.34-Math.random()*.12,d:1.1})},1500,()=>M.mo('amgioi'))};
window.SANH={S,LAM,hien(){for(const k in IM)if(!IM[k].src){IM[k].onload=()=>{if(k==='nen'||k==='sau')veNen()};IM[k].src=IM[k]._s}S.cua=S.lua=S.ring=-9;S.giay=[];S.chop=S.t+5+Math.random()*6;S.act=null;$q('#lobby').classList.remove('snBan');boCuc();if(!S.run){S.run=1;S.last=performance.now();requestAnimationFrame(khung)}},boCuc,
 dung(env){M=env;bg=$q('#snNen');fx=$q('#snFx');g=fx.getContext('2d');hero=document.createElement('canvas');hero.width=480;hero.height=480;
  for(const id in LAM)for(const b of document.querySelectorAll('#'+id+' button'))b.addEventListener('click',LAM[id]);
  if(window.ResizeObserver)new ResizeObserver(boCuc).observe($q('#lobby'));addEventListener('resize',boCuc);if(window.visualViewport)visualViewport.addEventListener('resize',boCuc)}};
})();
