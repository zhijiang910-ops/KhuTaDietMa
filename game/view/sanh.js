/* 01/01/2027 SẢNH TRU MA. Một tranh nền (sanh_nen.webp 1536x1024) + một canvas hiệu ứng.
   Mọi tọa độ ghi theo PIXEL CỦA TRANH, hàm bố cục đổi ra màn hình nên co giãn máy nào cũng khớp.
   Lúc yên: mưa, mây che trăng, sương dưới chân Ma Hoàng, nến, khe cửa thở, chuông đung đưa, ma trơi, thỉnh thoảng chớp.
   Bấm: Lịch Luyện = rung ba chuông; Thỉnh Thần = lửa xanh + thái cực xoay; Bí Cảnh = bùa rách, cổng mở. */
(function(){
const AW_=1536,AH_=1024,$q=s=>document.querySelector(s),D='assets/ui/lobby/',V='?v=0101s1';
const IM={};for(const [k,f] of [['nen','sanh_nen'],['sau','sanh_sau_chuong'],['c1','sanh_chuong1'],['c2','sanh_chuong2'],['c3','sanh_chuong3'],['long','sanh_long'],['manh','sanh_manh'],['lua','wispa_luc'],['lam','wispa_lam']])IM[k]=Object.assign(new Image(),{_s:D+f+'.webp'+V});
const ok=i=>i.complete&&i.naturalWidth>0;
/* x,y = góc ảnh chuông trong tranh; px,py = điểm treo */
const CH=[{i:'c1',x:128,y:520,px:169,py:521,f:392,cao:.5},{i:'c2',x:218,y:522,px:244,py:526,f:587,cao:.42},{i:'c3',x:279,y:506,px:300,py:509,f:880,cao:.34}];
const S={k:1,ox:0,oy:0,w:0,h:0,d:1,t:0,last:0,run:0,act:null,ring:-9,lua:-9,cua:-9,chop:6,mua:[],soi:[],bay:[]};
let M,fx,g,bg,hero,heroT=0,heroF=0;
const X=x=>S.ox+x*S.k,Y=y=>S.oy+y*S.k;
/* quầng sáng tròn mềm dựng một lần cho mỗi màu */
const QU={};function quang(c){if(QU[c])return QU[c];const s=QU[c]=document.createElement('canvas');s.width=s.height=128;const z=s.getContext('2d'),r=z.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.35,`rgba(${c},.42)`);r.addColorStop(.7,`rgba(${c},.1)`);r.addColorStop(1,`rgba(${c},0)`);z.fillStyle=r;z.fillRect(0,0,128,128);return s}
function q(c,x,y,rx,a,ry){if(a<=.004)return;g.globalAlpha=Math.min(1,a);ry=ry||rx;g.drawImage(quang(c),X(x-rx),Y(y-ry),rx*2*S.k,ry*2*S.k);g.globalAlpha=1}
const n1=(t,s)=>.5+.5*Math.sin(t*2.3+s)*Math.sin(t*5.1+s*2.7)*.6+.2*Math.sin(t*11.7+s);
/* ---------- bố cục ---------- */
function boCuc(){const L=$q('#lobby');if(!L||L.hidden||!fx)return;const w=L.clientWidth,h=L.clientHeight;if(!w||!h)return;
 let k=w/AW_;if(h/k<866)k=Math.min(h/640,Math.max(h/866,w/(AW_+460)));/* lùi camera cho thấy từ đỉnh Ma Hoàng xuống hết sân đá */if(h/k>AH_)k=h/AH_;const cao=h/k,san=cao>787,cat=Math.max(0,Math.min(AH_-cao,san?148:815-cao));/* san: thấy sân trước */
 S.k=k;S.ox=(w-AW_*k)/2;S.oy=-cat*k;const d=Math.min(2,window.devicePixelRatio||1);
 if(S.w!==w||S.h!==h||S.d!==d||!S.nen){S.w=w;S.h=h;S.d=d;for(const c of [bg,fx]){c.width=Math.round(w*d);c.height=Math.round(h*d)}veNen()}
 if(san){S.nx=330;S.cao=160;S.chan=Math.min(998,cat+cao-12)}else{S.nx=677;S.cao=142;S.chan=Math.min(822,cat+cao-20)}
 const st=L.style;st.setProperty('--u',Math.max(2.6,Math.min(7.2,h/100,w/200))+'px');
 for(const [id,x,y] of [['lbBridge',236,774],['lbAltar',484,774],['lbDoor',922,774]]){const b=$q('#'+id+' .snTen');if(b){b.style.left=X(x)+'px';b.style.top=Y(y)+'px'}}
 for(const [id,x0,y0,x1,y1] of [['lbBridge',14,450,350,800],['lbAltar',356,470,604,800],['lbDoor',748,412,1092,800],['snNV',S.nx-62,S.chan-S.cao-12,S.nx+62,S.chan+8]]){const e=id==='snNV'?$q('#snNV'):$q('#'+id+' .snVung');if(e)Object.assign(e.style,{left:X(x0)+'px',top:Y(y0)+'px',width:(x1-x0)*k+'px',height:(y1-y0)*k+'px'})}}
S.nx=330;S.cao=172;/* chủ game chỉ chỗ: đứng ngoài sân đá, góc trái phía trước; màn quá thấp không thấy sân thì đứng cạnh cổng */
function veNen(){if(!ok(IM.nen)||!S.w)return;const c=bg.getContext('2d');c.setTransform(S.d,0,0,S.d,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.fillStyle='#04060a';c.fillRect(0,0,S.w,S.h);
 c.drawImage(IM.nen,S.ox,S.oy,AW_*S.k,AH_*S.k);if(ok(IM.sau))c.drawImage(IM.sau,X(118),Y(500),212*S.k,156*S.k);
 /* khung rộng hơn tranh: hai mép nối tiếp bằng chính rìa tranh soi gương (tre, tường), tối dần ra ngoài */
 if(S.ox>1)for(const s of [0,1]){c.save();c.beginPath();c.rect(s?S.w-S.ox-1:0,0,S.ox+1,S.h);c.clip();c.translate(s?2*(S.w-S.ox)-1:2*S.ox+1,0);c.scale(-1,1);c.drawImage(IM.nen,S.ox,S.oy,AW_*S.k,AH_*S.k);c.restore();
  const m=Math.min(S.ox,232*S.k),a=s?S.w-S.ox+m:S.ox-m,b=s?S.w-S.ox-60*S.k:S.ox+60*S.k,r=c.createLinearGradient(a,0,b,0);r.addColorStop(0,'#04060a');r.addColorStop(.36,'rgba(4,6,10,.97)');r.addColorStop(.5,'rgba(4,6,10,.6)');r.addColorStop(1,'rgba(4,6,10,0)');c.fillStyle=r;c.fillRect(s?b-1:0,0,S.ox+60*S.k+2,S.h)}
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
function chuong(t){CH.forEach((c,i)=>{const im=IM[c.i];if(!ok(im))return;g.save();g.translate(X(c.px),Y(c.py));g.rotate(goc(i,t));g.drawImage(im,(c.x-c.px)*S.k,(c.y-c.py)*S.k,im.naturalWidth*S.k,im.naturalHeight*S.k);g.restore();})}
/* ---------- lửa ---------- */
/* lửa xanh = CHÍNH vùng đàn trong tranh, ánh cam chuyển sang xanh ngọc từng điểm ảnh, mép mờ dần; không vẽ thêm hình nào */
const DX=340,DY=545,DW=280,DH=290;let XANH;function xanh(){if(XANH)return XANH;if(!ok(IM.nen))return null;const c=document.createElement('canvas');c.width=DW;c.height=DH;const z=c.getContext('2d',{willReadFrequently:true});z.drawImage(IM.nen,DX,DY,DW,DH,0,0,DW,DH);const im=z.getImageData(0,0,DW,DH),d=im.data;
 for(let i=0;i<d.length;i+=4){const x=(i/4)%DW,y=(i/4)/DW|0,r=d[i],b=d[i+2],w=Math.max(0,r-b);d[i]=r-w*.92;d[i+1]=Math.min(255,d[i+1]+w*.42);d[i+2]=Math.min(255,b+w*.62);const e=Math.min(x/50,(DW-x)/50,y/30,(DH-y)/60,1);d[i+3]=255*Math.max(0,e)}
 z.putImageData(im,0,0);return XANH=c}
function dan(t){const u=t-S.lua,x=u>=0&&u<2.6?Math.min(1,u/.35)*Math.min(1,(2.6-u)/.6):0;
 g.save();g.globalCompositeOperation='lighter';q('255,140,60',34,534,62,.10+.07*n1(t*.5,1));if(x<1){q('255,150,60',430,662,46,(.05+.09*n1(t,2))*(1-x));q('255,150,60',533,662,46,(.05+.09*n1(t,5))*(1-x))}g.restore();
 const c=x>0&&xanh();if(c){g.globalAlpha=x;g.drawImage(c,X(DX),Y(DY),DW*S.k,DH*S.k);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=x*(.25+.3*n1(t*1.4,3));g.drawImage(c,X(DX),Y(DY),DW*S.k,DH*S.k);g.restore();g.globalAlpha=1}
 if(x>0){/* thái cực trên cờ tự xoay: xoay đúng hình tròn trong tranh */const r=22,cx=480,cy=598;g.save();g.globalAlpha=x;g.beginPath();g.arc(X(cx),Y(cy),r*S.k,0,7);g.clip();g.translate(X(cx),Y(cy));g.rotate(u*u*1.6);g.drawImage(IM.nen,cx-r,cy-r,r*2,r*2,-r*S.k,-r*S.k,r*2*S.k,r*2*S.k);g.restore()}}
/* ---------- cổng ---------- */
const XE=[0,5,-4,7,-2,4,-7,3,-5,6,-3,8,-6,2,-4,5,0];/* mép bùa xé răng cưa dọc khe cửa */
function cong(t){const u=t-S.cua,tho=.5+.5*Math.sin(t*1.35);
 if(u<0||u>4){g.save();g.globalCompositeOperation='lighter';q('255,40,20',922,640,26,.1+.16*tho,130);q('255,40,20',922,790,34,.06+.1*tho,60);q('255,60,40',910,228.5,14,.35+.3*Math.sin(t*.9));g.restore();return}
 const mo=Math.max(0,Math.min(1,(u-.42)/.62)),e=1-Math.pow(1-mo,3),x0=799,xm=922,x1=1041,y0=514,y1=737,rung=u<.42?Math.sin(u*90)*1.6*(u/.42):0;
 g.save();g.globalCompositeOperation='lighter';const mat=Math.min(1,u/.12);q('255,50,26',910,228.5,26*mat,.75);q('150,16,12',908,170,210,.35*mat,120);g.restore();
 if(!ok(IM.nen))return;
 if(mo>0){/* lòng cổng: tranh vẽ, tiến gần dần như đang bước vào */g.save();g.beginPath();g.rect(X(x0),Y(y0),(x1-x0)*S.k,(y1-y0)*S.k);g.clip();g.fillStyle='#050102';g.fillRect(X(x0),Y(y0),(x1-x0)*S.k,(y1-y0)*S.k);
  if(ok(IM.long)){const z=252*(1+.16*Math.max(0,u-.5)),cy=644;g.drawImage(IM.long,X(xm-1-z/2),Y(cy-z*.54),z*S.k,z*S.k);g.globalCompositeOperation='lighter';g.globalAlpha=.25+.3*n1(t*.8,2);g.drawImage(IM.long,X(xm-1-z/2),Y(cy-z*.54),z*S.k,z*S.k)}
  g.restore();g.save();g.globalAlpha=1-e;g.fillStyle='#050102';g.fillRect(X(x0),Y(y0),(x1-x0)*S.k,(y1-y0)*S.k);g.restore()}
 /* hai cánh xoay quanh bản lề ngoài vào trong: cắt lát dọc, mép xa lùi sâu nên thấp lại; mỗi cánh mang nửa lá bùa, mép giữa rách */
 const goc=e*1.24,cs=Math.cos(goc),sn=Math.sin(goc);for(const s of [0,1]){const c=canh(s),w=c.width,H=c.height,n=mo>0?22:1;if(!mo){g.drawImage(IM.nen,s?xm:x0,y0,w,H,X(s?xm:x0)+rung*S.k,Y(y0),w*S.k,H*S.k);continue}
  for(let i=0;i<n;i++){const f0=i/n,f1=(i+1)/n,P=f=>{const d=1/(1+f*sn*.42);return [f*w*cs*d,d]},[a0]=P(f0),[a1,d1]=P(f1),h=H*d1,X0=s?x1-a1:x0+a0,sx=s?w*(1-f1):w*f0;g.drawImage(c,sx,0,w/n,H,X(X0),Y(y0+(H-h)*.58),(a1-a0)*S.k+.7,h*S.k)}
  const wv=w*cs/(1+sn*.42),g0=g.createLinearGradient(X(s?x1:x0),0,X(s?x1-wv:x0+wv),0);g0.addColorStop(0,`rgba(3,2,4,${.55*e})`);g0.addColorStop(1,`rgba(40,6,6,${.3*e})`);g.fillStyle=g0;g.fillRect(X(s?x1-wv:x0),Y(y0),wv*S.k,(y1-y0)*S.k)}
 g.save();g.globalCompositeOperation='lighter';q('255,46,22',922,800,70,.14,70);g.restore()}
const CN=[];function canh(s){if(CN[s])return CN[s];const xm=922,a=s?xm:799,w=s?119:123,H=223,c=CN[s]=document.createElement('canvas');c.width=w;c.height=H;const z=c.getContext('2d');z.beginPath();z.moveTo(s?w:0,0);XE.forEach((v,i)=>z.lineTo(s?Math.max(0,v*.8+3):w+Math.min(0,v*.8-3),H*i/16));z.lineTo(s?w:0,H);z.closePath();z.clip();z.drawImage(IM.nen,a,514,w,H,0,0,w,H);return c}
/* mảnh bùa và dây đứt: hình ChatGPT vẽ (sanh_manh.webp), code chỉ cho bay */
const MR=[[0, 0, 182, 171], [184, 0, 185, 168], [371, 0, 85, 197], [458, 0, 200, 98], [660, 0, 56, 94], [718, 0, 79, 101], [0, 199, 118, 88], [120, 199, 73, 92], [195, 199, 200, 55], [397, 199, 183, 107], [582, 199, 172, 128], [0, 329, 201, 67]];
function manh(dt){const im=IM.manh;if(!S.bay.length||!ok(im))return;for(const p of S.bay){p.a+=dt;if(p.a<0)continue;p.vy+=p.g*dt;const c=Math.exp(-1.7*dt);p.vx*=c;p.vy*=c;p.x+=(p.vx+Math.sin(p.a*5+p.p)*26)*dt;p.y+=p.vy*dt;p.r+=p.w*dt;const al=Math.min(1,(p.d-p.a)*2.2);if(al<=0)continue;const [x,y,w,h]=MR[p.i],z=p.s*S.k;g.save();g.globalAlpha=al;g.translate(X(p.x),Y(p.y));g.rotate(p.r);g.scale(z,z*(p.i<8?.62+.38*Math.cos(p.a*p.l+p.p):1));g.drawImage(im,x,y,w,h,-w/2,-h/2,w,h);g.restore()}S.bay=S.bay.filter(p=>p.a<p.d)}
function xe(){const r=(a,b)=>a+Math.random()*(b-a),T=-.4;
 /* mảnh dài ở bốn cánh chữ X, mảnh nhỏ ở giữa, dây ở hai bên trụ */
 [[0,862,588,-120,0],[1,985,585,130,0],[3,868,690,-95,0],[2,975,690,110,1.2],[4,915,640,-60,0],[5,940,620,70,0],[6,905,660,-30,0],[7,930,655,45,0],[4,950,600,95,2],[7,890,625,-90,1]].forEach(([i,x,y,v,rr])=>S.bay.push({i,x,y,vx:v*r(1.1,1.9),vy:r(-210,-110),g:r(190,270),r:rr+r(-.2,.2),w:r(-2.4,2.4),l:r(4,8),p:r(0,6),s:i<4?.5:.42,a:T-r(0,.07),d:r(1.5,2)}));
 [[8,862,538,-90],[9,985,540,100],[10,850,605,-110],[11,992,612,120],[8,985,674,90],[11,862,676,-80]].forEach(([i,x,y,v])=>S.bay.push({i,x,y,vx:v*r(1,1.6),vy:r(-90,-20),g:430,r:r(-.35,.35),w:v*r(.012,.025),l:0,p:0,s:.5,a:-.34-r(0,.1),d:1.2}))}
/* ---------- ma trơi ---------- */
const MT=[{i:'lua',x:262,y:690,rx:46,ry:14,s:.62,p:0},{i:'lam',x:300,y:640,rx:30,ry:18,s:.45,p:2.1},{i:'lua',x:1180,y:770,rx:70,ry:12,s:.5,p:4.4}];
function maTroi(t){g.save();g.globalCompositeOperation='lighter';for(const m of MT){const im=IM[m.i];if(!ok(im))continue;const u=t-S.ring,bay=m.p<3&&u>.5&&u<3?Math.min(1,(u-.5)/1.3):0,v=bay*bay,x=m.x+Math.sin(t*.37+m.p)*m.rx*(1-v)+(150-m.x)*v,y=m.y+Math.sin(t*.61+m.p*1.7)*m.ry-60*v,z=m.s*(1-.55*v),a=(.55+.35*Math.sin(t*.8+m.p))*(1-v*.8),f=Math.floor(t*20+m.p*9)%32;
  q(m.i==='lam'?'60,120,190':'50,170,130',x,y-26*z,70*z,a*.3);g.globalAlpha=Math.max(0,a);g.drawImage(im,f*96,0,96,160,X(x-34*z),Y(y-102*z),68*z*S.k,113*z*S.k);g.globalAlpha=1}g.restore()}
/* ---------- mưa + gợn sân ---------- */
function mua(t,dt){const N=S.lite?0:S.w<1000?70:110;while(S.mua.length<N)S.mua.push({x:Math.random(),y:Math.random(),v:.9+Math.random()*.7,l:.03+Math.random()*.05,a:.08+Math.random()*.16});if(S.mua.length>N)S.mua.length=N;
 g.lineWidth=Math.max(.8,S.k);g.strokeStyle='#a9bbd6';for(const b of [0,1]){g.globalAlpha=b?.2:.11;g.beginPath();for(const r of S.mua){if((r.a>.16)!=!!b)continue;r.y+=r.v*dt*1.25;r.x-=r.v*dt*.05;if(r.y>1.05){r.y=-.08;r.x=Math.random()*1.06}const x=r.x*S.w,y=r.y*S.h;g.moveTo(x,y);g.lineTo(x-r.l*S.h*.08,y+r.l*S.h)}g.stroke()}
 if(!S.lite&&S.soi.length<9&&Math.random()<dt*9)S.soi.push({x:60+Math.random()*1420,y:785+Math.random()*200,a:0});g.strokeStyle='#8fa6c8';for(const s of S.soi){s.a+=dt/.7;g.globalAlpha=Math.max(0,1-s.a)*.3;g.beginPath();g.ellipse(X(s.x),Y(s.y),(3+s.a*20)*S.k,(1+s.a*6)*S.k,0,0,7);g.stroke()}S.soi=S.soi.filter(s=>s.a<1);g.globalAlpha=1}
/* ---------- nhân vật ---------- */
function veHero(dt){heroT+=dt;if(heroT>.045||!S.hv){heroT=0;try{S.hv=M.hero(hero);/* ánh đêm phủ nhẹ cho nhân vật ăn vào cảnh */const z=hero.getContext('2d');z.globalCompositeOperation='source-atop';z.fillStyle='rgba(16,28,52,.08)';z.fillRect(0,0,480,480);z.globalCompositeOperation='source-over'}catch(e){}}if(!S.hv)return;const H=S.cao/329*480*S.k,W=H,x=X(S.nx),y=Y(S.chan);
 g.save();g.imageSmoothingQuality='high';q('0,0,0',S.nx,S.chan+2,50,.8,10);if(!S.lite){g.save();g.translate(0,y*2-1);g.scale(1,-1);g.globalAlpha=.16;g.drawImage(hero,x-W/2,y-H*452/480,W,H);g.restore()}g.drawImage(hero,x-W/2,y-H*452/480,W,H);g.restore()}
/* ---------- vòng vẽ ---------- */
function khung(now){if(!S.run)return;requestAnimationFrame(khung);const L=$q('#lobby');if(L.hidden){S.run=0;return}if(document.hidden||M.covered){S.last=now;return}{const u=S.t-S.cua;tien(S.act==='cong'&&u>.95?Math.min(1,(u-.95)/.65):0)}const nhip=S.lite?90:30;if(now-S.last<nhip)return;const dt=Math.min(.1,(now-S.last)/1000);S.last=now;S.t+=dt;const t=S.t;S.lite=!!M.LOWFX;
 if(!S.nen){veNen();if(!S.nen)S.nen=0}
 g.setTransform(S.d,0,0,S.d,0,0);g.clearRect(0,0,S.w,S.h);g.imageSmoothingEnabled=true;
 troi(t);chop(t);cong(t);dan(t);chuong(t);maTroi(t);veHero(dt);manh(dt);mua(t,dt)}
/* bước vào cổng: cả khung tranh tiến tới và tối dần, chữ lùi đi */
function tien(v){if(v===S.tv)return;S.tv=v;const e=v*v,T=v?`scale(${1+e*.9})`:'';for(const c of [bg,fx]){c.style.transformOrigin=X(921)+'px '+Y(640)+'px';c.style.transform=T;c.style.filter=''}$q('#lobby .snToi').style.background=v?`rgba(3,1,2,${e*.9})`:'';$q('#lobby').classList.toggle('snVao',v>0)}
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
 lbDoor:lam('cong',()=>{S.cua=S.t;xe();on(2600,.3,.22,.3,'highpass');on(3200,.22,.16,.44,'highpass');on(150,.7,1.3,.46);},1650,()=>{M.mo('amgioi');setTimeout(()=>{S.cua=-9;tien(0)},250)})};
window.SANH={S,LAM,hien(){for(const k in IM)if(!IM[k].src){IM[k].onload=()=>{if(k==='nen'||k==='sau')veNen()};IM[k].src=IM[k]._s}S.cua=S.lua=S.ring=-9;S.bay=[];tien(0);S.chop=S.t+5+Math.random()*6;S.act=null;$q('#lobby').classList.remove('snBan');boCuc();if(!S.run){S.run=1;S.last=performance.now();requestAnimationFrame(khung)}},boCuc,
 dung(env){M=env;bg=$q('#snNen');fx=$q('#snFx');g=fx.getContext('2d');hero=document.createElement('canvas');hero.width=480;hero.height=480;
  for(const id in LAM)for(const b of document.querySelectorAll('#'+id+' button'))b.addEventListener('click',LAM[id]);
  if(window.ResizeObserver)new ResizeObserver(boCuc).observe($q('#lobby'));addEventListener('resize',boCuc);if(window.visualViewport)visualViewport.addEventListener('resize',boCuc)}};
})();
