// Kiểm va chạm + vật phá Ải 2 DEV (đồng hồ ảo). NODE_PATH=... node ht2_collision.js <ra.json> [WxH]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'ht2_collision.json';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const R={};
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true});
 await pg.goto('http://game.test/?dev=1&ht2='+(process.env.HTQ||'1'));await pg.waitForTimeout(8000);
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++)__step(1000/60)}});
 const st=(n)=>pg.evaluate(n=>__stp(n),n);
 await pg.addStyleTag({content:'#trP,#labP{display:none!important}'});
 R.ready=await pg.evaluate(()=>({ready:__HT2.ready,aw:TDST.EV('[AW,AH]'),map:TDST.G.cfg.map,walkPct:__HT2.walkPct}));
 // ---- A: phân tích tĩnh trên mặt nạ + SDF
 R.A=await pg.evaluate(()=>{const H2=__HT2,gw=H2.gw,gh=H2.gh,cs=H2.cs,S=H2.sdf,man=H2.man;const idx=(x,y)=>Math.floor(y/cs)*gw+Math.floor(x/cs);
  const bfs=(c,sx,sy)=>{const seen=new Uint8Array(gw*gh),prev=new Int32Array(gw*gh).fill(-1);const s=idx(sx,sy);if(S[s]<c)return{ok:false};const q=[s];seen[s]=1;let n=0;for(let h=0;h<q.length;h++){const i=q[h];n++;const x=i%gw,y=(i/gw)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=gw||ny>=gh)continue;const j=ny*gw+nx;if(seen[j]||S[j]<c)continue;seen[j]=1;prev[j]=i;q.push(j)}}return{ok:true,n,seen,prev}};
  const out={total:gw*gh};let wk=0;for(let i=0;i<S.length;i++)if(S[i]>0)wk++;out.maskPct=+(wk/S.length*100).toFixed(2);out.perClearance={};
  for(const c of[0.5,9.8,14,20,28]){const r=bfs(c,man.entry[0],man.entry[1]);if(!r.ok){out.perClearance[c]={entryBlocked:true};continue}let md=1e9;for(let i=0;i<S.length;i++)if(r.seen[i]){const x=(i%gw)*cs,y=((i/gw)|0)*cs;md=Math.min(md,Math.hypot(x-man.portal[0],y-man.portal[1]))}out.perClearance[c]={reachPct:+(r.n/(gw*gh)*100).toFixed(2),portalMinDist:+md.toFixed(1)}}
  const e=bfs(9.8,man.entry[0],man.entry[1]);let best=-1,bd=1e9;for(let i=0;i<S.length;i++)if(e.seen[i]){const d=Math.hypot((i%gw)*cs-man.portal[0],((i/gw)|0)*cs-man.portal[1]);if(d<bd){bd=d;best=i}}
  const pth=[];for(let i=best;i>=0;i=e.prev[i])pth.push([(i%gw)*cs+cs/2,((i/gw)|0)*cs+cs/2]);pth.reverse();window.__path=pth.filter((_,k)=>k%10===0||k===pth.length-1);out.pathLen=pth.length;out.portalReachDist=+bd.toFixed(1);
  out.entrySdf=+ht2Sdf(man.entry[0],man.entry[1]).toFixed(1);out.portalSdf=+ht2Sdf(man.portal[0],man.portal[1]).toFixed(1);return out});
 // ---- B: đi theo đường BFS tới Portal bằng bàn phím với hitbox thật
 await pg.evaluate(()=>{const G=TDST.G;G.enemies.length=0;G.spawnQ=[];TDST.EV('G.trGod=true');});
 R.B=await (async()=>{let minSdf=1e9,maxStuck=0,t=0,wi=0;const log=[];let keys=new Set();const set=async want=>{for(const k of keys)if(!want.has(k)){await pg.keyboard.up(k);keys.delete(k)}for(const k of want)if(!keys.has(k)){await pg.keyboard.down(k);keys.add(k)}};
  let last=null,stuck=0;
  for(let f=0;f<60*70;f+=3){const o=await pg.evaluate(()=>({x:TDST.P.x,y:TDST.P.y,s:ht2Sdf(TDST.P.x,TDST.P.y),wp:window.__path}));if(!wi&&!last)last=o;if(o.s<minSdf)minSdf=o.s;
   const wp=o.wp;while(wi<wp.length-1&&Math.hypot(o.x-wp[wi][0],o.y-wp[wi][1])<22)wi++;const tg=wp[wi],dx=tg[0]-o.x,dy=tg[1]-o.y;const want=new Set();if(dx>8)want.add('KeyD');if(dx<-8)want.add('KeyA');if(dy>8)want.add('KeyS');if(dy<-8)want.add('KeyW');await set(want);
   await st(3);if(last&&Math.hypot(o.x-last.x,o.y-last.y)<0.6)stuck++;else stuck=0;maxStuck=Math.max(maxStuck,stuck);last=o;
   if(wi>=wp.length-1&&Math.hypot(o.x-tg[0],o.y-tg[1])<24){t=f/60;break}}
  await set(new Set());const end=await pg.evaluate(()=>({x:TDST.P.x,y:TDST.P.y,man:__HT2.man.portal}));return{reachedSec:t,minSdfOnPath:+minSdf.toFixed(2),maxStuckSamples:maxStuck,end,distToPortal:+Math.hypot(end.x-end.man[0],end.y-end.man[1]).toFixed(1),clearance:9.8}})();
 // ---- C: chạy húc tường 8 hướng từ 12 điểm ngẫu nhiên + Lướt
 R.C=await pg.evaluate(async()=>{const P=TDST.P,pts=__HT2.pts,viol=[],dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];let n=0,minS=1e9;
  const rng=(()=>{let s=12345;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296})();
  for(let t=0;t<12;t++){const p=pts[Math.floor(rng()*pts.length)];for(const d of dirs){P.x=p[0];P.y=p[1];P._hx=null;P.vx=P.vy=0;const l=Math.hypot(d[0],d[1]);for(let f=0;f<120;f++){P.x+=d[0]/l*5.2;P.y+=d[1]/l*5.2;TDST.EV('solidPush(P,P.r)');n++;const s=ht2Sdf(P.x,P.y);minS=Math.min(minS,s);if(s<9.8-0.6)viol.push([+P.x.toFixed(0),+P.y.toFixed(0),+s.toFixed(1)])}}}
  // Lướt rất nhanh (22 px/khung) hướng mọi phía
  let dv=0;for(let t=0;t<12;t++){const p=pts[Math.floor(rng()*pts.length)];for(const d of dirs){P.x=p[0];P.y=p[1];P._hx=P.x;P._hy=P.y;const l=Math.hypot(d[0],d[1]);for(let f=0;f<10;f++){P.x+=d[0]/l*22;P.y+=d[1]/l*22;TDST.EV('solidPush(P,P.r)');if(ht2Sdf(P.x,P.y)<9.8-0.6)dv++}}}
  return{samples:n,minSdf:+minS.toFixed(2),violations:viol.length,sample:viol.slice(0,4),dashViolations:dv}});
 // ---- E: vật phá được
 await pg.evaluate(()=>{TDST.G.orbs.length=0;TDST.EV('ht2Dst()');window.__c0=TDST.G.coins});
 R.E=[];
 for(const id of['D01','D02','D03','D04','D05','D06']){
  const r=await pg.evaluate(async id=>{const G=TDST.G,P=TDST.P,b=G.brk.find(x=>x.id===id);G.enemies.length=0;P.x=b.x;P.y=b.y+46;P._hx=null;P.hp=1e9;
   // chặn khi còn nguyên: đẩy người chơi vào tâm vật
   P.x=b.x;P.y=b.y-4;P._hx=null;TDST.EV('solidPush(P,P.r)');const ell=b.ell,cx=(ell[0]+ell[2])/2,cy=(ell[1]+ell[3])/2,a=(ell[2]-ell[0])/2,bb=(ell[3]-ell[1])/2,q0=((P.x-cx)/a)**2+((P.y-cy)/bb)**2;
   P.x=b.x;P.y=b.y+46;P._hx=null;P.hp=1e9;return{hp0:b.hp,qIntactPush:+q0.toFixed(2),ph:b.ph}},id);
  await st(60*8);// đánh thường tự động
  const m=await pg.evaluate(async id=>{const G=TDST.G,P=TDST.P,b=G.brk.find(x=>x.id===id);return{dead:b.dead,hp:b.hp,count:G.brk.filter(x=>x.dst).length,orbs:G.orbs.length}},id);
  R.E.push({id,...r,...m});
 }
 // sau khi vỡ: không chặn, không hồi sinh, không nhân đôi
 await st(60*30);
 R.E2=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;const out=[];for(const b of G.brk.filter(x=>x.dst)){P.x=b.x;P.y=b.y-4;P._hx=null;TDST.EV('solidPush(P,P.r)');out.push({id:b.id,dead:b.dead,moved:+Math.hypot(P.x-b.x,P.y-(b.y-4)).toFixed(2)})}return{items:out,total:G.brk.filter(x=>x.dst).length,orbsDropped:G.orbs.length,coinsGot:G.coins}});
 // vật thể còn nguyên: chặn thật
 await pg.evaluate(()=>TDST.EV('ht2Dst()'));
 R.E3=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,out=[];for(const b of G.brk.filter(x=>x.dst)){P.x=b.x;P.y=b.y-4;P._hx=null;TDST.EV('solidPush(P,P.r)');const e=b.ell,cx=(e[0]+e[2])/2,cy=(e[1]+e[3])/2,a=(e[2]-e[0])/2,bb=(e[3]-e[1])/2;out.push({id:b.id,pushedOut:+Math.hypot(P.x-b.x,P.y-(b.y-4)).toFixed(1),q:+(((P.x-cx)/a)**2+((P.y-cy)/bb)**2).toFixed(2)})}return out});
 // ---- D: 20/35/50/70/100 quái + Boss, 20 s mô phỏng mỗi mức, quái không nằm trong vùng chặn
 R.D={};
 for(const N of[20,35,50,70,100]){await pg.evaluate(n=>{TDST.EV('LAB.cur&&labStop(false)');TDST.G.enemies.length=0;TDST.G.spawnQ=[];TDST.P.x=836;TDST.P.y=470;TDST.P._hx=null;TDST.EV('labStart('+n+')')},N);
  const D={samples:0,maxAlive:0,bad:0,out:0,worstMargin:1e9,worst:null,boss:false};
  for(let t=0;t<20;t++){await st(60);const d=await pg.evaluate(()=>{const G=TDST.G,es=G.enemies.filter(e=>!e.dead);let bad=0,out=0,mm=1e9,worst=null;for(const e of es){const c=ht2Clr(e.r*0.8),s=ht2Sdf(e.x,e.y);if(s<c-1.5){bad++;if(!worst||s<worst.s)worst={t:e.type,x:+e.x.toFixed(0),y:+e.y.toFixed(0),s:+s.toFixed(1),c:+c.toFixed(1),boss:!!e.boss}}mm=Math.min(mm,s-c);if(e.x<0||e.y<0||e.x>__HT2.W||e.y>__HT2.H)out++}return{alive:es.length,bad,out,mm,worst,boss:es.some(e=>e.boss)}});
   D.samples++;D.maxAlive=Math.max(D.maxAlive,d.alive);D.bad+=d.bad;D.out+=d.out;if(d.alive&&d.mm<D.worstMargin){D.worstMargin=+d.mm.toFixed(2);D.worst=d.worst}D.boss=D.boss||d.boss}
  R.D[N]=D}
 R.errs=errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String);
 fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1).slice(0,3800));await b.close()})();
