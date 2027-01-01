// node vong.js <seed> [nodanh]: chạy 1 vòng quanh map + chéo, ghi mọi nhịp tốc độ lệch
const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');
(async()=>{const mode=+process.argv[2]||0,danh=process.argv[3]==='thuong'?2:process.argv[3]!=='khong';const {b,pg,errs}=await L.open('/home/user/KhuTaDietMa/game',{gender:'nam',w:956,h:440,dsf:1,mobile:true,compat:false});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(1500);
await pg.evaluate(()=>{TDST.EV("sel.weapon='quyen';newRun(true);startWave(1)")});for(let i=0;i<60;i++){await pg.waitForTimeout(150);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
console.log('map',await pg.evaluate(()=>TDST.EV("curMap()+' '+AW+'x'+AH+' '+P.kit.w")));
const r=await pg.evaluate(async([mode,danh])=>{clearInterval(window.__auto);TDST.EV('drawLerped=function(){};hud=function(){}');const E=s=>TDST.EV(s);
 const f=E(`(()=>{const m=160,W=AW,H=AH;const V=[[[m,m],[W-m,m]],[[W-m,m],[W-m,H-m],[W*.5,H-m]],[[W*.5,H-m],[m,H-m],[m,m]],[[W*.25,H*.25],[W*.75,H*.25],[W*.75,H*.75],[W*.25,H*.75],[W*.25,H*.25]],[[m,m],[W-m,H-m]],[[W-m,m],[m,H-m]],[[W*.5,m],[W*.5,H-m]],[[m,H*.5],[W-m,H*.5]]][${mode}];
 let i=0,out=[],n=0,tong=0,cham=0,ev=[],ket=0,lx=P.x,ly=P.y,camMax=0,sm=[],prevD=0,side=1,ava=0;const why={};let brk2=0,dungHinh=0;const newRun2=()=>{const x=P.x,y=P.y;G.state='play';G.wK=0;for(const q of document.querySelectorAll('.screen'))q.hidden=true;startWave(1);P.x=x;P.y=y;G.cam.x=x;G.cam.y=y};
 P.x=V[0][0];P.y=V[0][1];G.cam.x=P.x;G.cam.y=P.y;i=1;
 return {step(){ if(G.state!=='play'){brk2++;if(brk2>30)return 'state '+G.state;newRun2();return 0}
  P.hp=S.hp;P.mp=S.mp;G.wK=Math.min(G.wK,20);if(G.cai)G.cai.spawned=0;const t=V[i];if(!t)return 'xong';const dx=t[0]-P.x,dy=t[1]-P.y,d=Math.hypot(dx,dy);if(d<140){i++;return 0}
  let a=Math.atan2(dy,dx);if(ava>0){ava--;a+=side*1.35}joy.on=true;const mag=[.35,.6,.85,1][(n>>6)&3];joy.dx=Math.cos(a)*mag;joy.dy=Math.sin(a)*mag;
  ${danh===2?'':danh?"if(n%240===60)requestHumanSkill('a0');if(n%300===120)requestHumanSkill('a1');if(n%420===200)requestHumanSkill('a2');":"G.enemies=[];G.spawnQ=[];G.zones=[];"}
  const x0=P.x,y0=P.y,k0=Math.hypot(P.kx,P.ky),t0=G.t;__step(1000/60);if(G.t===t0){dungHinh++;return 0}
  const v=Math.hypot(P.x-x0,P.y-y0)*60;n++;const base=210*(1+S.speed/100);
  if(Math.abs(v-base)>base*.06){const w=P.dashT>0?'luot':P._gFly?'bay':P.cutC?'cutC':G.t<(P._gRoot||0)?'gRoot':stOn('cham')?'CHAM':stOn('choang')?'CHOANG':P.transT>0?'than':k0>8?(v>base?'day+':'day-'):!P.moving?'dung':'vat'; (why[w]=why[w]||[0,0,1e9,0]);why[w][0]++;why[w][1]+=v;why[w][2]=Math.min(why[w][2],v);why[w][3]=Math.max(why[w][3],v);if(w==='vat'&&v>400&&ev.length<14)ev.push(['nhanh',Math.round(v),Math.round(P.kx),Math.round(P.ky),+(G.t-(P._hitT||0)).toFixed(2),P.hurt>0?1:0,G.boss?1:0,Math.round(k0)]);if(w==='vat'&&ev.length<12&&v<base*.5)ev.push([Math.round(P.x),Math.round(P.y),Math.round(v)])}
  if(v<40&&!ava&&!(P.dashT>0)){ket++;if(ket>20){ava=40;side=-side;ket=0;why.ket20=(why.ket20||0)+1}}else ket=0;
  camMax=Math.max(camMax,Math.hypot(G.cam.x-P.x,G.cam.y-P.y));return 0},kq(){return {n,dungHinh,i,why,ev,camMax:Math.round(camMax),pos:[P.x|0,P.y|0]}}}})()`);
 const T=Date.now?0:0;let s=0;for(let k=0;k<26000;k++){s=f.step();if(s)break;if(k%600===0)await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)})}
 return {s,...f.kq()}},[mode,danh]);
const t=r.n;for(const k in r.why)if(Array.isArray(r.why[k])){const a=r.why[k];r.why[k]=`${a[0]} nhịp (${(a[0]/t*100).toFixed(1)}%) tb ${Math.round(a[1]/a[0])} min ${Math.round(a[2])} max ${Math.round(a[3])}`}
console.log(mode,danh?'đánh':'không đánh',JSON.stringify(r),errs.filter(x=>!/404/.test(x)).slice(0,3));await b.close()})()
