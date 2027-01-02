/* KTDM 2.0 · core/ai.js — AI QUÁI + LỊCH SINH QUÁI (Combat AI Core legacy), tách nguyên logic, không đổi hệ số.
 * Quy tắc như core/combat.js: không vẽ, không âm thanh, không DOM; ngẫu nhiên chỉ qua luồng 'ai'.
 * Lưu ý PvP/mốc 6: edgePos và caiRanged vẫn phụ thuộc khung nhìn (VW/VH/ZOOM) như bản cũ. */
(function (root) {
'use strict';
const KT = root.KT || (root.KT = {});
/* 31/12 chủ game: mỗi loại quái một dáng đi. ET[loại].nhip chọn kiểu; dùng chung cho tốc độ thật và hình vẽ nên chân luôn khớp quãng đường.
 * v: hệ số tốc độ lúc này (trung bình một nhịp = 1) · h: độ cao 0..1 · g: độ nghiêng -1..1 · u: pha nhịp 0..1
 * nhay: cương thi, chỉ tiến khi trên không · huc: quan tài, nhảy nặng · luot: hồn ma, trượt êm · giat: người giấy, giật cục · le: kẻ dắt xác, lê từng bước · lac: vại, lắc lư */
KT.nhipDi = function (k, t, ph) {
  const P = { nhay: 0.72, huc: 0.95, giat: 0.38, le: 1.15, lac: 0.62, luot: 2.6 }[k] || 1, u = ((t / P + (ph || 0)) % 1 + 1) % 1, S = Math.sin, n = Math.floor(t / P + (ph || 0));
  if (k === 'nhay') return u < 0.56 ? { v: 1 / 0.56, h: S(Math.PI * u / 0.56), g: 0.35, u } : { v: 0, h: 0, g: 0, u };
  if (k === 'huc') return u < 0.42 ? { v: 1 / 0.42, h: S(Math.PI * u / 0.42), g: 1 - u / 0.21, u } : { v: 0, h: 0, g: 0, u };
  if (k === 'giat') return { v: u < 0.6 ? 1 / 0.6 : 0, h: u < 0.6 ? 0.5 + 0.5 * S(n * 7.3) : 0, g: S(n * 12.9), u };
  if (k === 'le') return { v: u < 0.55 ? S(Math.PI * u / 0.55) * Math.PI / 2 / 0.55 : 0, h: 0, g: u < 0.55 ? S(Math.PI * u / 0.55) : 0, u };
  if (k === 'lac') return { v: 1, h: Math.abs(S(Math.PI * 2 * u)), g: S(Math.PI * 2 * u), u };
  if (k === 'luot') return { v: 1, h: 0.5 + 0.5 * S(Math.PI * 2 * u), g: 0, u };
  return { v: 1, h: 0, g: 0, u };
};
KT.createAI = function (X, bus, rng) {
const emit = bus.emit;
function caiOn(){return X.CAI_CFG.on&&!window.__noCAI}
function caiS(){if(!X.G)return null;return X.G.cai||(X.G.cai={on:false,spawned:0,q:Infinity,rest:0,chk:0,tm:0,rf:0,pow:0,powB:Infinity,rw:1,mi:0,st:0,maxTm:0,maxRf:0,whiff:0,hit:0,stuck:0,ccBlock:0,peak:0})}
function caiMi(){const i=X.ROUTE_MAPS.indexOf(X.G.rmap||X.curMap());return X.clamp(i<0?0:i,0,2)}
function caiCost(type){const d=X.ET[type];if(!d)return 1;if(d.boss)return 4;if(d.elite)return 2.5;return X.clamp(Math.pow((d.r||14)/16,1.4),0.7,2.5)}
function caiCat(type){const d=X.ET[type];if(!d)return'melee';if(d.ai==='ranged')return'ranged';if(d.ai==='charger'||d.ai==='bomber')return'fast';return'melee'}
function caiInitWave(oldTarget){/* gọi trong startWave sau khi G.wTarget/G.wave đã đặt */
 const C=caiS();C.spawned=0;C.rest=0;C.chk=0;C.pow=0;C.rw=1;C.on=false;
 if(!caiOn()||!X.G.route||X.G.training||X.G.am||X.G.arena)return;
 const mi=caiMi(),n=X.G.wave,st=X.clamp((X.G.sw||1),1,5)-1;C.mi=mi;C.on=true;C.st=st;
 if(n>=10){C.q=Infinity;C.powB=Infinity;return}
 const q=Math.round(X.CAI_CFG.quota[mi][st]*(X.CAI_CFG.starQ[(X.G.star||1)-1]||1));C.q=q;C.powB=q*X.CAI_CFG.powAvg[st];
 C.rw=Math.min(1,Math.max(0.05,(oldTarget||q)/q));/* giữ tổng thưởng mỗi ải: mỗi quái thường thưởng nhỏ lại theo tỉ lệ quota cũ/mới */
 X.G.wTarget=q;X.G.waveDur=X.CAI_CFG.durT[mi][st]}
function caiMiX(C){return C.on?C.mi:(X.G.training?1:0)}
function caiAmFull(){return caiOn()&&X.G.am&&(X.G._amC||0)>=X.CAI_CFG.cap[2][2]}
function caiAlive(){let c=0,n=0,r=0;for(const e of X.G.enemies){if(e.dead||e._di||e.dummy||e.boss)continue;n++;c+=caiCost(e.type);if(X.ET[e.type]&&X.ET[e.type].ai==='ranged')r++}for(const s of X.G.spawnQ){if(s.amG)continue;n++;c+=caiCost(s.type);if(X.ET[s.type]&&X.ET[s.type].ai==='ranged')r++}return{n,c,r}}
function caiPickType(field,C,adds){/* Monster Distribution + Power Budget */
 const st=C.st,spawnedShare=C.q===Infinity?0.5:C.spawned/C.q,over=C.pow>C.powB*Math.max(0.15,spawnedShare)*1.1;
 const al=caiAlive();let want='melee',r=rng.ai();
 if(r<X.CAI_CFG.rangedPct[Math.min(3,st)])want='ranged';else if(r<X.CAI_CFG.rangedPct[Math.min(3,st)]+X.CAI_CFG.fastPct[Math.min(3,st)])want='fast';
 if(want==='ranged'&&al.r>=X.CAI_CFG.rangedCap[C.mi])want='melee';
 let pool=field.filter(t=>X.ET[t]&&!X.ET[t].elite&&!X.ET[t].boss&&caiCat(t)===want);if(!pool.length)pool=field.filter(t=>X.ET[t]&&!X.ET[t].elite&&!X.ET[t].boss&&caiCat(t)==='melee');if(!pool.length)pool=field;
 if(over){const cheap=pool.filter(t=>(X.CAI_POW[X.ET[t].ai]||1)<=1.2);if(cheap.length)pool=cheap}
 return rng.pick('ai',pool)}
function caiDirector(dt,n,sw,field){
 const C=caiS(),mi=C.mi,boss=n>=10;
 const cap=boss?X.CAI_CFG.bossAdds[mi]:X.CAI_CFG.cap[mi][C.st],al=caiAlive();C.peak=Math.max(C.peak,al.c);
 C.chk-=dt;C.rest-=dt;
 /* quái Tinh Anh theo mốc hạ gục (cơ chế sẵn có), tính vào quota */
 if(!boss)while(X.G.eliteT.length&&X.G.wK>=X.G.eliteT[0]){X.G.eliteT.shift();const p=edgePos();X.G.spawnQ.push({x:p.x,y:p.y,type:'elite',t:1.1,big:1});C.spawned++;C.pow+=X.CAI_POW.slammer}
 const cho=X.G.tl&&!boss?1:0;if(cho&&(X.G.wK>=C.q*0.85||(C.spawned>=C.q-1&&al.n===0))){X.G.tl=false;const p=edgePos();X.G.spawnQ.push({x:p.x,y:p.y,type:'tacvuong',t:1.1,big:1});C.spawned++}/* giữ sẵn một chỗ trong quota nên phải hạ Thủ Lĩnh mới xong ải */
 if(C.chk<=0){C.chk=rng.range('ai',X.CAI_CFG.chk[0],X.CAI_CFG.chk[1]);
  const left=boss?Infinity:C.q-C.spawned-(X.G.tl?1:0),empty=al.n===0;
  if(left>0&&(empty||(C.rest<=0&&al.c<cap*X.CAI_CFG.refill))){
   const lo=boss?4:X.CAI_CFG.pack[0],hi=boss?6:X.CAI_CFG.pack[1];let k=Math.floor(rng.range('ai',lo,hi+1));k=Math.min(k,left,Math.max(1,Math.floor(cap-al.c)));
   if(k>0){const p=edgePos();for(let i=0;i<k;i++){const ty=caiPickType(field,C,boss);X.G.spawnQ.push({x:X.clamp(p.x+rng.range('ai',-70,70),30,X.AW-30),y:X.clamp(p.y+rng.range('ai',-70,70),30,X.AH-30),type:ty,t:0.7+i*0.05,cai:1});C.pow+=X.CAI_POW[X.ET[ty]&&X.ET[ty].ai]||1}
    if(!boss)C.spawned+=k;C.rest=boss?rng.range('ai',5,8):rng.range('ai',X.CAI_CFG.rest[0],X.CAI_CFG.rest[1])}}
 }
 if(!boss&&C.spawned>=C.q&&al.n===0&&X.G.wK<X.G.wTarget)X.G.wTarget=X.G.wK}
function caiSolid(x,y,r){if(X.HT.on)return X.HT.ready&&X.htS(x,y)<r;/* 09/12 MAP-HTND: né theo mask */if(!X.MAPS[X.G.cfg.map]||!X.MAPS[X.G.cfg.map].ground)return false;if(X.MAPS[X.G.cfg.map].mask)return X.ht2Solid(x,y,r);for(const d of X.colNear(x,y)){if(!d.col)continue;if(Math.abs(d.x-x)>200||Math.abs(d.y-y)>140)continue;if(x>d.x+d.col[0]-r&&x<d.x+d.col[2]+r&&y>d.y+d.col[1]-r*0.6&&y<d.y+d.col[3]+r*0.6)return true}return false}
function caiSteer(e,mx,my){/* né vật cản: thử xoay ±45°/±90° khi phía trước bị chặn */
 const L=e.r+26,m=Math.hypot(mx,my);if(m<0.05)return[mx,my];
 if(!caiSolid(e.x+mx/m*L,e.y+my/m*L,e.r))return[mx,my];
 const s=e._av||(e._av=rng.ai()<.5?1:-1);
 for(const a of[0.8,1.6,-0.8,-1.6]){const aa=a*s,c=Math.cos(aa),sn=Math.sin(aa),vx=mx*c-my*sn,vy=mx*sn+my*c;if(!caiSolid(e.x+vx/m*L,e.y+vy/m*L,e.r))return[vx,vy]}
 e._av=-s;return[-my*s,mx*s]}
function caiTick(dt){/* mỗi khung, trước vòng updEnemy: cấp Melee/Ranged Attack Token */
 const C=caiS();if(!C||!caiOn())return;const mi=caiMiX(C);
 let tm=X.CAI_CFG.meleeTok[mi],gq=0;const ep=X.CAI_CFG.ep,rf=X.CAI_CFG.rangedFire[mi];let hm=0,hr=0,amc=0;const cand=[];
 for(const e of X.G.enemies){if(!e.dead&&!e._di&&!e.amG&&!e.boss)amc+=caiCost(e.type);if(e.dead||!e._cai)continue;
  if(ep&&e._caiM&&Math.hypot(X.P.x-e.x,X.P.y-e.y)<ep.R)gq++;
  if(e._tk){if(e.st==='wind'||e._tkT>0){hm++;if(e.st!=='wind'){e._tkT-=dt;if(e._tkT<=0)e._tk=false}}else e._tk=false}
  if(e._tr){if(e.st==='wind')hr++;else e._tr=false}
  if(e._caiM&&!e._tk&&e.st==='move'&&e.stun<=0&&!(e.rec>0)&&e.cd<=0){const d=Math.hypot(X.P.x-e.x,X.P.y-e.y);if(d<(X.ET[e.type].tam?tamDanh(e)+130:e.r+X.P.r+100))cand.push([d,e])}}
 if(ep)tm=Math.max(tm,Math.min(ep.max[mi],Math.ceil(gq*ep.ti)));/* bầy càng đông càng nhiều con lao vào cùng lúc, không đứng chờ lượt (chủ game 02/01) */
 if(hm<tm&&cand.length){cand.sort((a,b)=>a[0]-b[0]);for(let i=0;i<cand.length&&hm<tm;i++){cand[i][1]._tk=true;cand[i][1]._tkT=2.2;hm++}}
 if((X.MAPS[X.G.cfg.map]||{}).lon)for(const e of X.G.enemies){/* map lớn: chạy bỏ xa thì quái hiện lại ngoài mép màn hình, không mất mạng nào */if(e.dead||e.dummy||e._di||e._bay||e._lao||Math.hypot(e.x-X.P.x,e.y-X.P.y)<(e.boss?1700:1250))continue;const q=edgePos();e.x=q.x;e.y=q.y;e.kx=e.ky=0;e._px=null;e._qx=null}
 X.G._amC=amc;C.tm=hm;C.rf=hr;C.maxTm=Math.max(C.maxTm,hm);C.maxRf=Math.max(C.maxRf,hr);C.rfMax=rf;C.tmMax=tm}
/* TẦM ĐÁNH RIÊNG (chủ game 31/12): ET[loại].tam = khoảng cách ra đòn, ET[loại].kc = khoảng cách gần nhất được đứng cạnh người chơi. Tinh Anh to hơn nên x1,2 */
function tamDanh(e){return X.ET[e.type].tam*(e.ta?1.2:1)}
function giuKC(e,dt){/* tới sát hơn kc thì bị đẩy lùi êm ra; đứng ngay dưới chân che mất người chơi thì trượt sang hông */
 const D=X.ET[e.type];if(!D||!D.kc||e.dead||e._di||e._bay||e._lao||e.st==='lao')return;const k=D.kc*(e.ta?1.2:1),x=e.x-X.P.x,y=e.y-X.P.y,l=Math.hypot(x,y);if(l>=k)return;
 const s=x<0||(x===0&&e.side<0)?-1:1,v=Math.min(k-l,(90+(k-l)*6)*dt);let px=x/(l||1),py=y/(l||1);if(Math.abs(px)<0.75)px+=s*0.9;const m=Math.hypot(px,py)||1;e.x+=px/m*v;e.y+=py/m*v}
/* bám theo: ngoài tầm thì dí tới chỗ hai bên hông người chơi, trong tầm thì đứng lại đánh */
function theoHong(e,k){const s=e.x<X.P.x?-1:1,lech=((e._sl||0)%3-1)*16,tx=X.P.x+s*k-e.x,ty=X.P.y+lech-e.y,l=Math.hypot(tx,ty);return l<5?[0,0]:[tx/l,ty/l]}
function caiMelee(e,dt,d,ux,uy,dx,dy,art){/* trả [mx,my]; Aggro ≠ Attack Range; windup → hit-check hình học → recovery */
 const C=caiS(),T=X.ET[e.type].tam?tamDanh(e):0,atkR=T?T:e.r+X.P.r+18;let mx=0,my=0;
 if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){/* đòn có thể HỤT nếu người chơi đã rời vùng/hướng trúng */
   const reach=T?T+24:e.r+X.P.r+26,a=Math.atan2(X.P.y-e.y,X.P.x-e.x),ok=Math.hypot(X.P.x-e.x,X.P.y-e.y)<=reach&&Math.abs(X.angDiff(a,e.aAng))<1.15;
   e.st='move';e.rec=rng.range('ai',X.CAI_CFG.rec[0],X.CAI_CFG.rec[1]);{const q=X.CAI_CFG.ep;e.cd=q?rng.range('ai',q.cd[0],q.cd[1]):rng.range('ai',0.9,1.6)}e._tk=true;e._tkT=e.rec;/* giữ token hết hồi chiêu để tránh đòn nối đòn */
   emit('foe.strike',{e,hit:ok});if(ok){X.hurtPlayer(e.dmg*(X.CAI_CFG.ep&&!e.ta?X.CAI_CFG.ep.st:1),e);C.hit++;e.contact=0.6}else{C.whiff++;emit('foe.whiff',{e})}}
  return[0,0]}
 if(e.rec>0){e.rec-=dt;return T?(d>T+40?[ux,uy]:[0,0]):[-ux*0.25,-uy*0.25]}
 if(e._tk&&d<=atkR+8&&e.cd<=0){e.st='wind';e.stT=art?Math.max(X.CAI_CFG.wind[0],art.anims.attack.impact/1000):rng.range('ai',X.CAI_CFG.wind[0],X.CAI_CFG.wind[1]);e.aAng=Math.atan2(dy,dx);return[0,0]}
 if(e._tk&&T&&d<T+90){const h=theoHong(e,T-6);mx=h[0];my=h[1]}else if(e._tk){mx=ux;my=uy}else{/* chờ lượt: Surround — giữ vòng quanh người chơi theo slot riêng, không chồng lên nhau */
  const ep=X.CAI_CFG.ep,ring=(T||e.r+X.P.r+10)+(ep?ep.vong+(e._sl%3)*ep.nac:44+(e._sl%3)*24);e._sa+=e.side*dt*0.22;
  if(d>ring+40){const tx=X.P.x+Math.cos(e._sa)*ring-e.x,ty=X.P.y+Math.sin(e._sa)*ring-e.y,td=Math.hypot(tx,ty)||1;mx=tx/td;my=ty/td;if(d>ring*3){mx=ux;my=uy}}
  else if(d<ring-18){mx=-ux*0.5;my=-uy*0.5}else{mx=-uy*0.3*e.side;my=ux*0.3*e.side}}
 /* Separation mềm: đẩy ra khỏi quái lân cận (tái dùng lưới enemiesIn) */
 {let sx=0,sy=0;for(const o of X.enemiesIn(e.x,e.y,e.r*1.7)){if(o===e||o.boss)continue;const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy)||0.1;const w=(e.r+o.r)*1.7-od;if(w>0){sx+=ox/od*w;sy+=oy/od*w}}
  const k=d>260?0.35:1,sm=Math.hypot(sx,sy)*0.035*k,sc=sm>0.8?0.8/sm:1;/* tách nhẹ, không lấn át hướng tiến (tránh cụm spawn đứng im) */mx+=sx*0.035*k*sc;my+=sy*0.035*k*sc;const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}}
 return caiSteer(e,mx,my)}
function caiStuck(e,mx,my,sp,dt){/* chống kẹt: ít dịch chuyển dù đang muốn đi → đi vòng cạnh 0,8 s */
 if(e._sk>0){e._sk-=dt;return}
 if(e.rec>0||e.slowT>0){e._pt=0;e._px=e.x;e._py=e.y;return}
 if(!e._tk&&Math.hypot(X.P.x-e.x,X.P.y-e.y)<e.r+X.P.r+150){e._pt=0;e._px=e.x;e._py=e.y;return}/* đang chờ lượt trong vòng vây: đứng yên là bình thường */
 if(e._px==null){e._px=e.x;e._py=e.y;e._pt=0;return}
 e._pt=(e._pt||0)+dt;if(e._pt<0.7)return;const moved=Math.hypot(e.x-(e._px||e.x),e.y-(e._py||e.y)),want=Math.hypot(mx,my)*sp*e._pt;e._px=e.x;e._py=e.y;e._pt=0;
 if(want>8&&moved<want*0.2){e._sk=0.8;e._av=-(e._av||1);e.kx+=-my*e._av*90;e.ky+=mx*e._av*90;caiS().stuck++;e._sn=(e._sn||0)+1;if(e._sn>=4&&!e.boss&&Math.hypot(X.P.x-e.x,X.P.y-e.y)>200){/* 12/12 kẹt lặp lại (~3 s): đưa về vòng sinh hợp lệ ngoài màn hình */const q=edgePos();e.x=q.x;e.y=q.y;e.kx=0;e.ky=0;e._sn=0;e._px=null;caiS().stuckFix=(caiS().stuckFix||0)+1}}else if(moved>=want*0.6)e._sn=0}
function caiCC(k,T){/* Chống khống chế liên tục: lần 1 đủ, lần 2 trong cửa sổ 5 s còn 50%, sau đó miễn 2 s */
 if(k!=='choang'||!caiOn()||!X.G)return T;const c=X.P._cc||(X.P._cc={t0:-99,n:0,imm:0});
 if(X.G.t<c.imm){caiS().ccBlock++;return 0}
 if(X.G.t-c.t0>X.CAI_CFG.cc.win){c.t0=X.G.t;c.n=0}c.n++;
 if(c.n===1)return T;if(c.n===2)return T*0.5;c.imm=X.G.t+X.CAI_CFG.cc.imm;c.n=0;c.t0=X.G.t;caiS().ccBlock++;return 0}
function caiRanged(e,dt,d,ux,uy,dx,dy){/* Aggro ≠ tầm bắn: chỉ khai hỏa khi trong tầm hữu dụng + thấy trong khung nhìn + có Ranged Token + chưa quá trần đạn */
 const C=caiS(),mi=caiMiX(C),fr=X.CAI_CFG.Rv*(X.CAI_CFG.fire[e.type]||X.CAI_CFG.fire.other);let mx=0,my=0;
 if(d>fr*0.95){mx=ux;my=uy}else if(d<fr*0.6){mx=-ux;my=-uy}else{mx=-uy*0.5*e.side;my=ux*0.5*e.side}
 const vis=Math.abs(dx)<X.VW/X.ZOOM/2*0.95&&Math.abs(dy)<X.VH/X.ZOOM/2*0.95;
 if(d<=fr&&vis&&e.cd<=0&&C.rf<X.CAI_CFG.rangedFire[mi]&&X.G.eproj.length<X.CAI_CFG.bulletCap[mi]){e.st='wind';e.stT=rng.range('ai',X.CAI_CFG.wind[0],X.CAI_CFG.wind[1]);e._tr=true;C.rf++}
 return caiSteer(e,mx,my)}
function edgePos(){if(X.HT.on&&X.HT.ready)return X.htEdgePos();
 const R=Math.max(X.VW,X.VH)/X.ZOOM*0.55+rng.range('ai',20,120);
 for(let i=0;i<16;i++){const a=rng.range('ai',0,X.TAU);const x=X.P.x+Math.cos(a)*R,y=X.P.y+Math.sin(a)*R;if(x>40&&x<X.AW-40&&y>40&&y<X.AH-40&&X.validPos(x,y,16))return{x,y}}/* 12/12 chỉ sinh ở chỗ đi được (trước: có thể rơi vào vật cản) */
 for(let i=0;i<8;i++){const a=rng.range('ai',0,X.TAU);const x=X.P.x+Math.cos(a)*R,y=X.P.y+Math.sin(a)*R;if(x>40&&x<X.AW-40&&y>40&&y<X.AH-40)return{x,y}}
 const a=rng.range('ai',0,X.TAU);return{x:X.clamp(X.P.x+Math.cos(a)*R,40,X.AW-40),y:X.clamp(X.P.y+Math.sin(a)*R,40,X.AH-40)};
}
/* 31/12 chủ game: Tinh Anh = một con trong bầy được nâng cấp (to hơn, trâu hơn, thêm một chiêu riêng). X.taPool() rỗng thì dùng luật cũ.
 * ET[loại].ta = {n tên, k chiêu, fan, fsp}. k: nhay (nhảy cao đè xuống chỗ người chơi) · tach (chết thì tách 3 con nhỏ) · goi (rung chuông gọi 2 cương thi) · quan (chết thì 2 cương thi chui ra) */
function taNang(e){
 const D=X.ET[e.type],T=D.ta||{},B=X.ET.elite;e.ta=1;e.elite=true;e.trSc=1.25;/* giữ Tinh Anh thấp hơn Thủ Lĩnh */e.r=Math.round(e.r*1.3);e.hp=e.mhp=Math.max(e.hp*3,e.hp/D.hp*B.hp*(T.hp||1));e.dmg*=1.4;e.armor=Math.max(e.armor,B.armor*0.7);e.xp=B.xp;e._rw=0;e.taT=2.6;
 if(T.fan){e.fan=T.fan;e.fsp=T.fsp}if(X.G.route&&X.G.star>=3){e.shMax=e.shield=e.hp*0.35;e.shT=0}return e}
function taPhu(e,type,n){/* quái phụ do Tinh Anh sinh ra: không tính vào số quái phải diệt, gần như không rơi đồ */
 for(let i=0;i<n;i++){const a=(i+0.5)/n*X.TAU+e.ph;X.G.spawnQ.push({x:X.clamp(e.x+Math.cos(a)*52,40,X.AW-40),y:X.clamp(e.y+Math.sin(a)*36,60,X.AH-40),type,t:0.35+i*0.08,phu:1})}}
function taChet(e){const k=(X.ET[e.type].ta||{}).k;X.G.haz=X.G.haz.filter(h=>!(h.src===e&&h.bay));if(k==='tach')taPhu(e,e.type,3);else if(k==='quan')taPhu(e,'cuongthi',2)}
function taChieu(e,dt,d){/* trả true khi đang bay, bỏ qua AI thường */
 const k=(X.ET[e.type].ta||{}).k;
 if(e._bay){const b=e._bay;b.t+=dt;const u=Math.min(1,b.t/b.T),q=u<0.25?0:(u-0.25)/0.75;e.x=b.x0+(b.x1-b.x0)*q;e.y=b.y0+(b.y1-b.y0)*q;if(u>=1){e._bay=null;e.taT=rng.range('ai',4.5,6);e.cd=Math.max(e.cd,0.7);emit('foe.land',{e})}return true}
 e.taT-=dt;if(e.taT>0||e.st!=='move')return false;
 if(k==='nhay'&&d<380&&d>70){e._bay={x0:e.x,y0:e.y,x1:X.P.x,y1:X.P.y,t:0,T:1.05};X.G.haz.push({kind:'circle',x:X.P.x,y:X.P.y,r:88,T:1.05,t:0,dmg:e.dmg*1.5,src:e,slam:1,bay:1});return true}
 if(k==='goi'&&d<420){e.taT=9;let n=0;for(const o of X.G.enemies)if(!o.dead&&o._phu)n++;if(n<4){taPhu(e,'cuongthi',2);emit('foe.bell',{e})}}
 return false}
/* Thủ Lĩnh Âm Binh, 3 đòn (số TẠM): dam đâm thẳng · ba (dưới nửa máu) ba nhát xòe · lao từ xa lao tới đâm. Sát thương đều đi qua G.haz nên vệt đỏ báo trước luôn đúng vùng trúng */
function thuLinhDanh(e,dt,d,ux,uy,dx,dy){
 const D=X.ET[e.type],C=Math.cos,N=Math.sin,vet=(a,len,w,T,m)=>X.G.haz.push({kind:'line',x:e.x,y:e.y,ang:a,len,w,T,t:0,dmg:e.dmg*m,src:e});
 if(e._lao){const L=e._lao;L.t+=dt;const u=Math.min(1,L.t/L.T),q=1-(1-u)*(1-u);e.x=L.x0+(L.x1-L.x0)*q;e.y=L.y0+(L.y1-L.y0)*q;if(u>=1){e._lao=null;e.st='move';e.artStart=null;e.cd=rng.range('ai',1.9,2.5)}return[0,0]}
 if(e.st==='wind'){e.stT-=dt;if(e.stT>0)return[0,0];
  if(e._don==='lao'){const g=Math.max(40,e._len-70);e._lao={x0:e.x,y0:e.y,x1:X.clamp(e.x+C(e.aAng)*g,40,X.AW-40),y1:X.clamp(e.y+N(e.aAng)*g,60,X.AH-40),t:0,T:0.24};e.st='lao';e.artStart=null;emit('foe.thrust',{e,ang:e.aAng,len:e._len,big:1})}
  else if(e._don==='ba'){const a=e._ba.shift();e.aAng=a;emit('foe.thrust',{e,ang:a,len:D.damL});if(e._ba.length)e.stT=0.25;else{e.st='move';e.cd=rng.range('ai',2.1,2.8)}}
  else{e.st='move';e.cd=rng.range('ai',1.5,2);e.kx+=C(e.aAng)*150;e.ky+=N(e.aAng)*150;emit('foe.thrust',{e,ang:e.aAng,len:D.damL})}
  return[0,0]}
 const a=Math.atan2(dy,dx);
 if(e.cd<=0&&d<340&&(d>D.dam||d<D.dam)){e.aAng=a;e.f=dx<0?-1:1;
  if(d>D.dam){e._don='lao';e._len=Math.min(360,d+70);e.stT=0.85;vet(a,e._len,50,0.97,1.25)}
  else if(e.hp<e.mhp*0.5&&rng.ai()<0.6){e._don='ba';const s=e.side*0.34;e._ba=[a-s,a+s,a];e.stT=0.7;e._ba.forEach((b,i)=>vet(b,D.damL,D.damW,0.7+i*0.25,0.75))}
  else{e._don='dam';e.stT=D.damT;vet(a,D.damL,D.damW,D.damT,1)}
  e.st='wind';return[0,0]}
 e.f=dx<0?-1:1;const g=D.giu;return d>g+18?[ux,uy]:d<g-18?[-ux*0.7,-uy*0.7]:[0,0]}
function spawnEnemy(type,x,y){
 type=X.QUAI_THAY[type]||type;
 if(type==='elite'){const p=X.taPool();if(p.length){const e=spawnEnemy(rng.pick('ai',p),x,y);return e&&taNang(e)}}
 if(type!=='coc'&&X.ht2On()&&X.HT2.sdf){const _p=X.ht2SpawnPt(x,y,(X.ET[type]&&X.ET[type].r||14)*0.8);x=_p[0];y=_p[1]}/* 10/12 Ải 2 DEV: quái chỉ xuất hiện ở ô đi được */
 emit('foe.need',{type});
 const d=X.ET[type],n=X.G.wave,sg=X.G.stage||1,hpM=(d.boss?X.G.diff.hp*(1+0.9*(sg-1)):(1+0.32*(n-1))*X.G.diff.hp*(1+0.45*(sg-1))),dmM=(1+0.11*(n-1))*X.G.diff.dmg*(1+0.2*(sg-1));
 const e={type,ai:d.ai,x,y,r:d.r,hp:d.hp*hpM,spd:d.spd*rng.range('ai',.9,1.1),dmg:d.dmg*dmM,armor:d.armor||0,xp:d.xp,elite:!!d.elite,boss:!!d.boss,kx:0,ky:0,stun:0,slowT:0,slowF:0,brk:0,brkT:0,vuln:0,burnT:0,burnD:0,burnAcc:0,flash:0,contact:0,st:'move',stT:0,cd:rng.range('ai',1,2.5),ph:rng.range('ai',0,X.TAU),dead:false,side:rng.ai()<.5?1:-1,aAng:0,f:1};
 if(X.G.route&&X.G.star>=3&&e.elite&&!e.boss){e.shMax=e.shield=d.hp*hpM*0.35;e.shT=0}
 if(caiOn()&&!e.boss&&(e.ai==='chase'||e.ai==='thrust'||e.ai==='ranged')){e._cai=1;e._sl=(rng.ai()*6)|0;e._sa=Math.atan2(y-X.P.y,x-X.P.x);if(e.ai!=='ranged')e._caiM=1;if(X.G.cai&&X.G.cai.on&&X.G.cai.rw<1&&!e.elite){e._rw=X.G.cai.rw;e.xp*=X.G.cai.rw}}
 e.mhp=e.hp;if(X.G.arena&&type===X.G.arena.bossT){e.hp*=1.5;e.mhp=e.hp;e.nm=d.name}X.G.enemies.push(e);if(X.HT.on)X.htPlace(e,Math.min(e.r*0.8,30));/* 09/12 MAP-HTND: sinh trong vùng đi được */
 if(e.boss){X.G.boss=e;emit('boss.enter',{e})}
 return e;
}
function updEnemy(e,dt){
 const art=X.mobArt(e),oldState=e.st;
 if(e.shMax&&e.shield<e.shMax&&!e.dead){e.shT+=dt;if(e.shT>6){e.shield=e.shMax;e.shT=0}}
 if(e.flash>0)e.flash-=dt;if(e.contact>0)e.contact-=dt;if(e.slowT>0)e.slowT-=dt;else e.slowF=0;if(e.brkT>0)e.brkT-=dt;if(e.vuln>0)e.vuln-=dt;if(e.tanHon>X.G.t)emit('foe.soulless',{e,dt});
 if(e.ai==='dummy'){e.kx=e.ky=0;e.stun=0;e.burnT=0;if(e.hp<e.mhp*0.5)e.hp=e.mhp;return}
 if(e.trFreeze){e.kx=e.ky=0;e.hp=e.mhp;e.burnT=0;e.stun=(e.trHit!=null&&X.G.t-e.trHit<0.5)?0.5:0;return}/* 06/12 Luyện Công > Kiểm quái: quái đứng yên để soi hình/cỡ */
 if(e.poisT>0){e.poisT-=dt;e.poisAcc=(e.poisAcc||0)+dt;if(e.poisAcc>=0.5){e.poisAcc=0;X.rawDmg(e,e.poisD||1,1);emit('foe.poison',{e})}if(e.dead)return}
 if(e.coN>0){if(e.coT>X.G.t){e.coAcc=(e.coAcc||0)+dt;if(e.coAcc>=0.6){e.coAcc-=0.6;X.curseTick(e)}if(e.dead)return}else{e.coN=0;e.coAcc=0}}
 if(e.bleedT<=0&&e.bleedN)e.bleedN=0;if(e.bleedT>0){e.bleedT-=dt;e.bleedAcc=(e.bleedAcc||0)+dt;if(e.bleedAcc>=0.5){e.bleedAcc=0;X.rawDmg(e,e.bleedD||1,1);emit('foe.bleed',{e})}if(e.dead)return}
 if(e.rootT>0)e.rootT-=dt;if(e.frzT>0)e.frzT-=dt;
 if(e.burnT>0){e.burnT-=dt;e.burnAcc+=dt;if(e.burnAcc>=0.5){e.burnAcc=0;X.rawDmg(e,e.burnD,1);emit('foe.burn',{e})}if(e.dead)return}
 const dx=X.P.x-e.x,dy=X.P.y-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
 let mx=0,my=0;
 if(e.stun>0&&!e._bay){e.stun-=dt;if(e._lao){e._lao=null;e.st='move'}}/* đang bay giữa trời thì đáp xuống rồi mới choáng */
 else{
  const sup=e.supT>X.G.t?0.75:e.s20T>X.G.t?0.8:1;if(e.ta&&!e._di&&taChieu(e,dt,d))return;const sp=e.spd*(e.slowT>0?1-e.slowF:1)*(e.enr?1.3:1)*((e.rootT>0||e._cg)?0:1)*sup;e.cd-=dt*sup;
  switch(e.ai){
   case'chase':if(e._cai&&!e._di){const m=caiMelee(e,dt,d,ux,uy,dx,dy,art);mx=m[0];my=m[1]}else{mx=ux;my=uy}break;
   case'bomber':
    if(X.ET[e.type]&&X.ET[e.type].dem){/* 31/12 Vại Ma: áp sát lần đầu thì đếm ngược, vẫn bám theo; chưa bị giết khi về 0 thì nổ lớn */
     const D=X.ET[e.type];if(e.demT==null){if(d<D.ganR)e.demT=D.dem}
     else{e.demT-=dt;if(e.demT<=0){e.dead=true;if(X.G.corpses.length<60)X.G.corpses.push({type:e.type,x:e.x,y:e.y,f:e.f,t:0,blast:true});if(Math.hypot(X.P.x-e.x,X.P.y-e.y)<D.noR)X.hurtPlayer(e.dmg*D.noX,null);emit('foe.explode',{e});break}}
     if(D.kc?d>D.kc+6:d>e.r+X.P.r+14){mx=ux;my=uy}break}
    if(e.st==='fuse'){e.stT-=dt;if(e.stT<=0){e.dead=true;if(art&&X.G.corpses.length<60)X.G.corpses.push({type:e.type,x:e.x,y:e.y,f:e.f,t:0,blast:true});if(Math.hypot(X.P.x-e.x,X.P.y-e.y)<82)X.hurtPlayer(e.dmg,null);emit('foe.explode',{e})}}
    else{const a=Math.atan2(dy,dx)+Math.sin(X.G.t*4+e.ph)*0.6;mx=Math.cos(a);my=Math.sin(a);if(d<62){e.st='fuse';e.stT=0.75}}break;
   case'thrust':if((X.ET[e.type]||{}).bo){const r=thuLinhDanh(e,dt,d,ux,uy,dx,dy);mx=r[0];my=r[1];break}
    if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){e.st='move';e.cd=1.8;e.kx+=Math.cos(e.aAng)*220;e.ky+=Math.sin(e.aAng)*220}}
    else if(d<((X.ET[e.type]||{}).dam||125)&&e.cd<=0&&(!e._cai||e._di||e._tk)){const D=X.ET[e.type]||{};e.st='wind';e.stT=D.damT||0.6;e.aAng=Math.atan2(dy,dx);X.G.haz.push({kind:'line',x:e.x,y:e.y,ang:e.aAng,len:D.damL||140,w:D.damW||36,T:D.damT||0.6,t:0,dmg:e.dmg,src:e})}
    else{const g=(X.ET[e.type]||{}).giu;if(g){if(d>g+18){mx=ux;my=uy}else if(d<g-18){mx=-ux*0.7;my=-uy*0.7}if(e.st==='move')e.f=dx<0?-1:1}else if(d>66){mx=ux;my=uy}}break;/* giu: khoảng cách ưa thích của kẻ cầm vũ khí dài */
   case'ranged':
    if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){e.st='move';e.cd=rng.range('ai',2,2.8);const a=Math.atan2(X.P.y-(e.y-18),dx);const D=X.ET[e.type]||{},N=e.fan||D.fan||1,V=D.psp||235,sF=e.fsp||D.fsp||0;for(let q=0;q<N;q++){const b=a+(q-(N-1)/2)*sF;X.G.eproj.push({x:e.x,y:e.y-18,vx:Math.cos(b)*V,vy:Math.sin(b)*V,r:8,dmg:e.dmg,life:3,pt:e.type==='xa',src:e,dan:D.dan,nang:D.nang||0})}emit('foe.shoot',{e})}}
    else if(e._cai&&!e._di){const m=caiRanged(e,dt,d,ux,uy,dx,dy);mx=m[0];my=m[1]}else{if(d>320){mx=ux;my=uy}else if(d<220){mx=-ux;my=-uy}else{mx=-uy*0.5*e.side;my=ux*0.5*e.side}if(d<430&&e.cd<=0){e.st='wind';e.stT=0.45}}break;
   case'charger':
    if((X.ET[e.type]||{}).vo){/* Chó Đá: chạy tới, ép đất lấy đà, vồ một phát theo hướng đã nhắm, rồi khựng lại cho người chơi phản đòn. Chỉ gây sát thương trong lúc vồ */const D=X.ET[e.type];
     if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){if(e._gan){/* đòn gần: nhổm hai chân trước rồi chụp xuống ngay trước mặt */e.st='thu';e.stT=0.55;e.kx+=Math.cos(e.aAng)*170;e.ky+=Math.sin(e.aAng)*170;const r=Math.hypot(dx,dy),c=(dx*Math.cos(e.aAng)+dy*Math.sin(e.aAng))/(r||1);const tr=r<e.r+X.P.r+58&&c>0.35;emit('foe.strike',{e,hit:tr,to:1});if(tr)X.hurtPlayer(e.dmg*0.8,e)}else{e.st='dash';e.stT=D.voT;e._trung=0}}}
     else if(e.st==='dash'){e.stT-=dt;const v=D.voL/D.voT*dt*(0.5+Math.max(0,e.stT)/D.voT);/* bật mạnh rồi hãm dần, cùng quãng */e.x+=Math.cos(e.aAng)*v;e.y+=Math.sin(e.aAng)*v;if(!e._trung&&Math.hypot(X.P.x-e.x,X.P.y-e.y)<e.r+X.P.r+14){e._trung=1;emit('foe.strike',{e,hit:true,to:1});X.hurtPlayer(e.dmg,e)}if(e.stT<=0){e.st='thu';e.stT=0.75}}
     else if(e.st==='thu'){e.stT-=dt;if(e.stT<=0){e.st='move';e.cd=e._gan?rng.range('ai',1,1.6):rng.range('ai',1.6,2.6);e._vx=e._vy=0;e._pl=rng.ai()<0.45?1:0/* đòn kế: 1 áp sát cào, 0 vồ từ xa */}}
     else if(e.cd<=0&&(d<84||d<D.voL-20&&!e._pl)){e._gan=d<84?1:0;e.st='wind';e.stT=e._gan?0.45:0.6;e.aAng=Math.atan2(dy,dx);e.f=dx<0?-1:1}
     else{/* chờ hồi: rảo vòng quanh ở khoảng 150. Tốc độ và hướng đổi từ từ theo đà, không giật nhanh chậm ở mép khoảng cách (chủ game 02/01) */let q=1,g=0;if(e.cd>0){q=Math.max(-0.55,Math.min(1,(d-150)/90));g=0.5*(1-Math.min(1,Math.abs(q)))}const k=Math.min(1,dt*4.5);e._vx=(e._vx||0)+(ux*q-uy*g*e.side-(e._vx||0))*k;e._vy=(e._vy||0)+(uy*q+ux*g*e.side-(e._vy||0))*k;mx=e._vx;my=e._vy}break}
    if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){e.st='dash';e.stT=0.55}}
    else if(e.st==='dash'){e.stT-=dt;e.x+=Math.cos(e.aAng)*560*dt;e.y+=Math.sin(e.aAng)*560*dt;if(e.stT<=0){e.st='move';e.cd=rng.range('ai',2.5,3.5)}}
    else if(d<280&&e.cd<=0){e.st='wind';e.stT=0.55;e.aAng=Math.atan2(dy,dx);X.G.haz.push({kind:'line',x:e.x,y:e.y,ang:e.aAng,len:320,w:30,T:0.55,t:0,dmg:0})}
    else{mx=ux;my=uy}break;
   case'slammer':if(X.ET[e.type].slR){/* Kẻ Dắt Xác (quái thường): nện chuông ngay trước mặt, vùng nhỏ */const D=X.ET[e.type],R=D.slR*(e.ta?1.35:1);if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){e.st='move';e.cd=rng.range('ai',2.6,3.6)}}else if(d<R+46&&e.cd<=0){const q=Math.min(d,44);e.st='wind';e.stT=0.85;e.f=dx<0?-1:1;X.G.haz.push({kind:'circle',x:e.x+ux*q,y:e.y+uy*q,r:R,T:0.85,t:0,dmg:e.dmg*1.3,src:e,slam:1})}else{const k=D.kc*(e.ta?1.2:1);if(d>k+60){mx=ux;my=uy}else{const h=theoHong(e,k+4);mx=h[0];my=h[1]}if(Math.abs(dx)>4)e.f=dx<0?-1:1}break}
    if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){e.st='move';e.cd=rng.range('ai',3.5,4.5)}}
    else if(d<270&&e.cd<=0){e.st='wind';e.stT=1;X.G.haz.push({kind:'circle',x:X.P.x,y:X.P.y,r:95,T:1,t:0,dmg:e.dmg*1.4,src:e,slam:1})}
    else{mx=ux;my=uy}break;
   case'boss':{const m=X.ET[e.type].htv?huyetThi(e,dt,d,ux,uy,dx,dy):bossAI(e,dt,d,ux,uy);mx=m[0];my=m[1];break}
  }
  if(X.G.lure&&X.G.lure.until>X.G.t&&e.ai==='chase'&&!e.boss){const lx=X.G.lure.x-e.x,ly=X.G.lure.y-e.y,ld=Math.hypot(lx,ly);if(ld<130&&ld>8){mx=lx/ld;my=ly/ld}}/* 04/12 ảnh nhử Truy Nguyệt kéo quái cận chiến trong 130 */
  if(e.tauntT>X.G.t&&!e.boss&&e.ai!=='bomber'&&e.st!=='wind'&&e.st!=='dash'&&d>e.r+X.P.r){mx=ux;my=uy}
  const nk=(X.ET[e.type]||{}).nhip,nd=nk?KT.nhipDi(nk,X.G.t,e.ph):null,nv=nd?nd.v:1;
  if(nk==='luot'){const q=Math.min(1,dt*3.2);e._lx=(e._lx||0)+(mx-(e._lx||0))*q;e._ly=(e._ly||0)+(my-(e._ly||0))*q;mx=e._lx;my=e._ly}/* hồn ma đổi hướng từ từ, trượt theo đà */
  e.x+=mx*sp*nv*dt;e.y+=my*sp*nv*dt;if(e._cai&&!e._di&&e.st==='move'&&nv>0.3)caiStuck(e,mx,my,sp*nv,dt);
  const DG=X.ET[e.type]||{};if(DG.nang&&d<420){if(Math.abs(dx)>4)e.f=dx<0?-1:1}else if(DG.vo){if(d<260){if(Math.abs(dx)>10&&e.st==='move')e.f=dx<0?-1:1}else if(Math.abs(mx)>0.25)e.f=mx>0?1:-1}else if(Math.abs(mx)>0.1&&!DG.giu)e.f=mx>0?1:-1;
 }
 if(X.ET[e.type]&&X.ET[e.type].kc)giuKC(e,dt);
 e.x+=e.kx*dt;e.y+=e.ky*dt;const dk=Math.max(0,1-7*dt);e.kx*=dk;e.ky*=dk;
 if(!e.boss){for(const o of X.enemiesIn(e.x,e.y,e.r)){if(o===e||o.boss)continue;const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy)||0.1,ov=e.r+o.r-od;if(ov>0){e.x+=ox/od*ov*0.5;e.y+=oy/od*ov*0.5}}}
 e.x=X.clamp(e.x,20,X.AW-20);e.y=X.clamp(e.y,(X.G&&X.MAPS[X.G.cfg.map]&&X.MAPS[X.G.cfg.map].minY)||20,X.AH-20);if(!e.boss||X.HT.on||X.MAPS[X.G.cfg.map].mask)X.solidPush(e,X.HT.on?Math.min(e.r*0.8,30):e.r*0.8);
 if(art){
  e.artMoving=Math.abs(mx)+Math.abs(my)>0.15&&!(e.rootT>0||e._cg);
  if(oldState!==e.st&&(e.st==='wind'||e.st==='fuse')){
   e.artStart=X.G.t;e.artLead=e.stT;e.artImpact=null;if(Math.abs(dx)>1)e.f=dx<0?-1:1;
  }else if((oldState==='wind'&&e.st==='move')||((oldState==='dash'||oldState==='charge')&&e.st==='move'&&e.artStart!=null)){
   X.mobImpact(e);
  }else if(e.ai==='chase'&&!(e._cai&&!e._di)){
   if(d<e.r+X.P.r+38&&e.contact<=0.18&&e.stun<=0&&e.artStart==null&&(e.artImpact==null||X.G.t-e.artImpact>=0.35)){
    e.artStart=X.G.t;e.artLead=art.anims.attack.impact/1000;e.artImpact=null;if(Math.abs(dx)>1)e.f=dx<0?-1:1;
   }
   if(e.artStart!=null&&(d>e.r+X.P.r+55||X.G.t-e.artStart>0.7))e.artStart=null;
  }
 }
 if((X.CAI_CFG.cham||e._di)&&!e.dead&&e.ai!=='bomber'&&!(X.ET[e.type]||{}).htv&&!(X.ET[e.type]||{}).vo&&!(e._cai&&!e._di&&e.ai==='chase')&&e.contact<=0&&Math.hypot(X.P.x-e.x,X.P.y-e.y)<e.r+X.P.r){
  const big=(e.ai==='charger'&&e.st==='dash')||(e.boss&&e.st==='charge');
  if(art&&(e.ai==='chase'||(e.st==='dash'||e.st==='charge')&&e.artStart!=null))X.mobImpact(e);
  X.hurtPlayer(e.dmg*(big?1.5:1),e);e.contact=0.9;if(big&&!(X.P.ward&&X.P.ward.kbi)&&!(X.psOn()&&X.psBanner())&&!(X.dhOn()&&X.P.pf.ty_pas4&&X.tyVOn())&&!X.tcFort()){X.P.kx+=ux*-400;X.P.ky+=uy*-400}
 }
}
/* Hung Thi Tướng Quân (tên cũ Huyết Thi Vương), boss Hoang Thôn (số TẠM). Đòn phun máu + vũng độc để dành cho Huyết Thi Vương áo mãng đỏ (chưa xếp map): cơ chế G.vung còn trong combat.js, VFX bphun còn trong quai_moi.js. dap đập đất · cao cào quét · lao lao tới cào · huc chạy thẳng tới húc.
   Còn 70% máu: gầm gọi hai quan tài hồi máu (hồi tối đa 15%, 16 giây); phá đủ hai cái thì boss quỵ, đó là lúc dồn sát thương. Còn 40%: cuồng nộ, ra đòn dồn hơn, gọi thêm quân.
   Mọi sát thương đi qua G.haz nên vùng đỏ báo trước luôn đúng vùng trúng; chạm người không mất máu. */
function huyetThi(e,dt,d,ux,uy,dx,dy){
 const D=X.ET[e.type],G=X.G,k=e.enr?0.76:1,C=Math.cos,N=Math.sin,hz=o=>G.haz.push(Object.assign({x:e.x,y:e.y,t:0,src:e},o));
 if(e._quan){const s=e._quan.filter(b=>!b.dead);e._quanT-=dt;
  if(!s.length){e._quan=null;e.st='quy';e.stT=2.2;G.haz=G.haz.filter(h=>h.src!==e);emit('htv.quy',{e})}
  else if(e._quanT<=0){for(const b of s){b.dead=true;b.bt=0}e._quan=null}
  else{const h=Math.min(e.mhp*0.008*s.length*dt,e.mhp*0.15-e._hoi,e.mhp-e.hp);if(h>0){e.hp+=h;e._hoi+=h;e._hoiT-=dt;if(e._hoiT<=0){e._hoiT=0.55;emit('htv.hoi',{e,quan:s})}}}}
 if(e.st==='lao'){const L=e._laoB;L.t+=dt;const u=Math.min(1,L.t/L.T),q=1-(1-u)*(1-u);e.x=L.x0+(L.x1-L.x0)*q;e.y=L.y0+(L.y1-L.y0)*q;if(u>=1){e.st='thu';e.stT=0.5;emit('htv.lao',{e})}return[0,0]}
 if(e.st==='huc'){/* chủ game 02/01: cánh tay to che trước ngực, chạy thẳng tới húc. Húc trúng thì hất văng; đâm vào nhà, cây, đá thì choáng */
  const H=e._huc;H.t+=dt;const v=680*Math.min(1,0.35+H.t*2.6)*dt,nx=e.x+C(e.aAng)*v,ny=e.y+N(e.aAng)*v;
  if(H.di>90&&caiSolid(nx+C(e.aAng)*58,ny+N(e.aAng)*34,20)||nx<70||nx>X.AW-70||ny<110||ny>X.AH-50){e._huc=null;e.st='quy';e.stT=1.7;emit('htv.dam',{e});return[0,0]}
  e.x=nx;e.y=ny;H.di+=v;emit('htv.huc',{e,dt});
  if(!H.trung&&Math.hypot(X.P.x-e.x-C(e.aAng)*34,(X.P.y-e.y-N(e.aAng)*34)*1.15)<72+X.P.r){H.trung=1;if(!(X.P.inv>0||X.P.hidden>0)){const be=(C(e.aAng)*(X.P.y-e.y)-N(e.aAng)*(X.P.x-e.x))<0?-1:1,ga=e.aAng+be*1.05;X.P.kx+=C(ga)*1250;X.P.ky+=N(ga)*1250/* hất chéo sang bên, không dính theo thân nó */;emit('htv.hucTrung',{e})}X.hurtPlayer(e.dmg*1.25,e)}
  if(H.di>=H.len){e._huc=null;e.st='thu';e.stT=0.6}
  return[0,0]}
 if(e.st==='wind'){e.stT-=dt;if(e.stT>0)return[0,0];
  if(e._don==='lao'){const g=Math.max(30,e._len-120);e._laoB={x0:e.x,y0:e.y,x1:X.clamp(e.x+C(e.aAng)*g,80,X.AW-80),y1:X.clamp(e.y+N(e.aAng)*g,120,X.AH-60),t:0,T:0.3};e.st='lao';return[0,0]}
  if(e._don==='cao'){e.kx+=C(e.aAng)*260;e.ky+=N(e.aAng)*260}
  if(e._don==='huc'){e._huc={t:0,di:0,len:e._len,trung:0};e.st='huc';emit('htv.huc',{e,bat:1});return[0,0]}
  e.st='thu';e.stT=0.55;return[0,0]}
 if(e.st==='gam'||e.st==='quy'||e.st==='thu'){e.stT-=dt;if(e.stT<=0){const g=e.st;e.st='move';e.cd=g==='thu'?rng.range('ai',0.9,1.5)*k:0.6}return[0,0]}
 if(!e._gam&&e.hp<e.mhp*0.7){e._gam=1;e.st='gam';e.stT=1.6;e._quan=[];e._quanT=16;e._hoi=0;e._hoiT=1;
  for(const s of[-1,1]){let x=e.x,y=e.y;for(const r of[270,230,330,190,390]){x=X.clamp(e.x+s*r,120,X.AW-120);y=X.clamp(e.y+30*s,160,X.AH-100);if(X.validPos(x,y,40))break}
   const b={isBrk:1,k:'quantai',hm:1,x,y,r:34,hp:7,mhp:7,fl:0,iv:0,dead:false,bt:0,kx:0,ky:0,sinh:G.t};G.brk.push(b);e._quan.push(b)}
  emit('htv.gam',{e});return[0,0]}
 if(!e.enr&&e.hp<e.mhp*0.4){e.enr=true;e.st='gam';e.stT=1.1;emit('boss.enrage',{e,name:D.name});for(let i=0;i<6;i++){const a=i*X.TAU/6+0.4;G.spawnQ.push({x:X.clamp(e.x+C(a)*300,40,X.AW-40),y:X.clamp(e.y+N(a)*230,60,X.AH-40),type:i%3?'cuongthi':'giaynhan',t:0.8+i*0.12,phu:1})}return[0,0]}
 if(Math.abs(dx)>6)e.f=dx<0?-1:1;
 if(e.cd<=0&&d<640){const r=rng.ai();let mv=d<200?(r<0.48?'dap':r<0.92?'cao':'huc'):d<330?(r<0.45?'lao':r<0.8?'huc':'dap'):r<0.7?'huc':'lao';
  if(mv===e._don&&rng.ai()<0.6)mv={dap:'cao',cao:'dap',huc:'lao',lao:'huc'}[mv];
  const a=e.aAng=Math.atan2(dy,dx);e._don=mv;e.st='wind';
  if(mv==='dap'){const q=X.clamp(d,90,150);e.stT=0.95*k;hz({kind:'circle',x:e.x+ux*q,y:e.y+uy*q,r:150,T:e.stT,dmg:e.dmg*1.1,don:'dap'});if(e.enr)hz({kind:'circle',x:e.x+ux*q,y:e.y+uy*q,r:270,ring:160,T:e.stT+0.55,dmg:e.dmg*0.75,don:'vong'})}
  else if(mv==='cao'){e.stT=0.75*k;hz({kind:'cone',r:235,ang:a,sp:2,T:e.stT,dmg:e.dmg,don:'cao'})}
  else if(mv==='lao'){e._len=Math.min(540,d+100);e.stT=0.85*k;hz({kind:'line',ang:a,len:e._len,w:120,T:e.stT,dmg:e.dmg*1.05,don:'lao'})}
  else{/* húc: lấy đà lâu, chạy xa; vùng đỏ chỉ báo đường, sát thương tính lúc thân nó chạm người */e._len=Math.min(820,d+280);e.stT=Math.max(0.85,1.05*k);hz({kind:'line',ang:a,len:e._len+40,w:128,T:e.stT,dmg:0,don:'huc'})}
  return[0,0]}
 return d>D.kc+16?[ux,uy]:[0,0];
}
function bossAI(e,dt,d,ux,uy){
 if(!e.enr&&e.hp<e.mhp*0.4){e.enr=true;emit('boss.enrage',{e,name:e.nm||X.ET[e.type].name});for(let i=0;i<10;i++){const a=i*X.TAU/10;X.G.spawnQ.push({x:X.clamp(e.x+Math.cos(a)*200,40,X.AW-40),y:X.clamp(e.y+Math.sin(a)*200,40,X.AH-40),type:i%3?'tieu':'hoa',t:0.8})}}
 const k=e.enr?0.68:1;
 if(e.st==='wind'){e.stT-=dt;if(e.stT<=0){if(e.next==='charge'){e.st='charge';e.stT=0.75}else{e.st='move';e.cd=1.3*k}}return[0,0]}
 if(e.st==='charge'){e.stT-=dt;e.x+=Math.cos(e.aAng)*720*dt;e.y+=Math.sin(e.aAng)*720*dt;emit('boss.charge',{e});if(e.stT<=0||e.x<=22||e.x>=X.AW-22||e.y<=22||e.y>=X.AH-22){e.st='move';e.cd=1.4*k;emit('boss.crash',{e})}return[0,0]}
 if(e.cd<=0){
  const r=rng.ai();let mv;
  if(d<175)mv=r<0.55?'swing':'stomp';else if(d<520)mv=r<0.45?'charge':r<0.8?'rain':'stomp';else mv=r<0.6?'charge':'rain';
  e.st='wind';e.next=null;e.aAng=Math.atan2(X.P.y-e.y,X.P.x-e.x);
  e.artVariant=mv==='rain'||(mv==='stomp'&&['bachvo','manhba','phanquan','diemvuong'].includes(e.type));
  if(mv==='swing'){e.stT=0.65*k+0.1;X.G.haz.push({kind:'cone',x:e.x,y:e.y,r:200,ang:e.aAng,sp:2.1,T:e.stT,t:0,dmg:e.dmg*1.5,src:e})}
  if(mv==='stomp'){e.stT=1;X.G.haz.push({kind:'circle',x:e.x,y:e.y,r:230,T:1,t:0,dmg:e.dmg*1.3,src:e,slam:1});if(e.enr)X.G.haz.push({kind:'circle',x:e.x,y:e.y,r:360,T:1.6,t:0,dmg:e.dmg,src:e,slam:1,ring:230})}
  if(mv==='charge'){e.stT=0.85*k+0.1;e.next='charge';X.G.haz.push({kind:'line',x:e.x,y:e.y,ang:e.aAng,len:540,w:86,T:e.stT,t:0,dmg:0,src:e})}
  if(mv==='rain'){e.stT=0.6;const n=e.enr?8:5;for(let i=0;i<n;i++){const x=i?X.P.x+rng.range('ai',-180,180):X.P.x,y=i?X.P.y+rng.range('ai',-150,150):X.P.y;X.G.haz.push({kind:'circle',x,y,r:72,T:1.2+i*0.06,t:0,dmg:e.dmg,src:e,fire:1})}}
  return[0,0];
 }
 return d>110?[ux,uy]:[0,0];
}
return {caiOn, caiS, caiMi, caiCost, caiCat, caiInitWave, caiMiX, caiAmFull, caiAlive, caiPickType, caiDirector, caiSolid, caiSteer, caiTick, caiMelee, caiStuck, caiCC, caiRanged, edgePos, taChet, spawnEnemy, updEnemy, bossAI};
};
})(typeof window !== 'undefined' ? window : globalThis);
