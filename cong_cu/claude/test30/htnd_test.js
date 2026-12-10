// MAP-HTND: kiểm va chạm Hoang Thôn bản thử. node htnd_test.js <ra> [WxH]
const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const ROOT='/home/user/KhuTaDietMa/game';const fs=require('fs');const [OUT,WH]=process.argv.slice(2);const [W,H]=(WH||'956x440').split('x').map(Number);
const J=JSON.parse(fs.readFileSync('/home/user/KhuTaDietMa/nguon/master_amgioi/htnd/HTND_COLLISION.json'));
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true,forge:0});
 await pg.goto('http://game.test/?hw=1&dev=1&col=1&htnd=1');await pg.waitForTimeout(3000);await pg.evaluate(()=>{clearInterval(__auto);document.querySelector('#gpuTip')?.remove()});
 await pg.evaluate(()=>TDST.EV("sel.map='amdia'"));await pg.evaluate(()=>TDST.newRun());
 for(let i=0;i<300;i++){await pg.evaluate(()=>{for(let j=0;j<4;j++)__step(1000/60)});await pg.waitForTimeout(20);if(await pg.evaluate(()=>TDST.G&&TDST.G.state==='play'&&TDST.G.t>1))break}
 const ev=s=>pg.evaluate(s=>TDST.EV(s),s);const step=n=>pg.evaluate(n=>{for(let j=0;j<n;j++)__step(1000/60)},n);
 await ev(`window.__T=1;if(G.cai)G.cai.q=1e9;G.waveDur=1e9;G.evT=1e9;P.hp=P._mh=1e9;S.hp=1e9;G.spawnQ=[];G.enemies.forEach(e=>e.dead=1);G.wTarget=1e9;window.__noKill=()=>{G.enemies.forEach(e=>{if(!e._keep)e.dead=1});G.spawnQ=[];G.pause_=0}`);
 const R={};
 // ---- đường đi có khoảng trống (A* trên lưới 8px, SDF>=r) + nút thắt
 const plan=await ev(`(()=>{const C=8,gw=200,gh=150,ok=(x,y,r)=>htS(x*C+4,y*C+4)>=r;
  const bfs=(a,b,r)=>{const s=(a[1]/C|0)*gw+(a[0]/C|0),t=(b[1]/C|0)*gw+(b[0]/C|0),pv=new Int32Array(gw*gh).fill(-2);pv[s]=-1;const q=[s];for(let i=0;i<q.length;i++){const c=q[i];if(c===t)break;const x=c%gw,y=c/gw|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=gw||Y>=gh)continue;const k=Y*gw+X;if(pv[k]!==-2||!ok(X,Y,r))continue;pv[k]=c;q.push(k)}}if(pv[t]===-2)return null;const p=[];for(let c=t;c>=0;c=pv[c])p.push([(c%gw)*C+4,(c/gw|0)*C+4]);return p.reverse()};
  const A=HT.A,legs=[[A.spawn,A.village],[A.village,A.transition],[A.transition,A.boss]];let lo=0,hi=120;for(let k=0;k<12;k++){const m=(lo+hi)/2;if(legs.every(l=>bfs(l[0],l[1],m)))lo=m;else hi=m}
  const path=[];for(const l of legs){const p=bfs(l[0],l[1],16);if(!p)return JSON.stringify({err:'no path '+l});path.push(...p)}
  const narrow=[];let inN=false;for(const[x,y]of path){const s=htS(x,y);if(s<34&&!inN){narrow.push([x,y,Math.round(s)]);inN=true}else if(s>=40)inN=false}
  return JSON.stringify({bottleneck:Math.round(lo),len:path.length,path:path.filter((_,i)=>i%3===0),narrow})})()`);
 const PL=JSON.parse(plan);R.bottleneck=PL.bottleneck;R.narrow=PL.narrow;console.log('khoảng trống lớn nhất đi trọn cổng→trùm (bán kính)',PL.bottleneck,'· nút thắt <34px:',JSON.stringify(PL.narrow));
 // ---- A. đi bằng joystick theo đường đi
 await ev(`P.x=HT.A.spawn[0];P.y=HT.A.spawn[1];P._hx=null;G.cam.x=P.x;G.cam.y=P.y`);
 let wp=0,stuck=0,last=null,lastT=0,minS=1e9,t=0;const path=PL.path;const shots=[0,0.3,0.6,0.95];let si=0;
 while(wp<path.length&&t<60){const st=await ev(`(()=>{const w=${JSON.stringify(path[wp])};const dx=w[0]-P.x,dy=w[1]-P.y,d=Math.hypot(dx,dy);joy.on=true;joy.dx=d?dx/d:0;joy.dy=d?dy/d:0;__noKill();return JSON.stringify([P.x,P.y,d,htS(P.x,P.y)])})()`);
  const [x,y,d,s]=JSON.parse(st);minS=Math.min(minS,s);if(d<14){wp++;continue}
  if(!last||Math.hypot(x-last[0],y-last[1])>6){last=[x,y];lastT=t}else if(t-lastT>0.5){stuck++;lastT=t}
  if(si<shots.length&&wp/path.length>=shots[si]){await pg.screenshot({path:`${OUT}/duong_${si}.png`});si++}
  await step(3);t+=3/60}
 await ev('joy.on=false;joy.dx=joy.dy=0');R.walk={giay:+t.toFixed(1),tới:wp>=path.length,kẹt:stuck,minSDF:+minS.toFixed(1),r:14};console.log('A đi cổng→trùm',R.walk);
 // ---- B/C. chạy sát mép từng vật thể (4 hướng) + lướt vào vật
 R.edge=[];for(const c of J.static_colliders){const p=c.polygon,cx=p.reduce((a,q)=>a+q[0],0)/p.length,cy=p.reduce((a,q)=>a+q[1],0)/p.length;let row={id:c.id,lan:0,truot:0,minS:99,dash:null};
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const sx=cx-dx*110,sy=cy-dy*110;const okS=await ev(`htS(${sx},${sy})>=16`);if(!okS)continue;row.lan++;
   await ev(`P.x=${sx};P.y=${sy};P._hx=null;htPush(P,P.r);joy.on=true;joy.dx=${dx};joy.dy=${dy}`);let ms=99;const p0=await ev('JSON.stringify([P.x,P.y])');
   for(let k=0;k<30;k++){await step(2);const s=await ev('__noKill();htS(P.x,P.y)');ms=Math.min(ms,s)}const p1=JSON.parse(await ev('joy.on=false;JSON.stringify([P.x,P.y])')),q0=JSON.parse(p0);
   const tang=Math.abs(dx?p1[1]-q0[1]:p1[0]-q0[0]);if(tang>20)row.truot++;row.minS=Math.min(row.minS,+ms.toFixed(1))}
  // lướt thẳng vào tâm vật
  const sx=cx-110,sy=cy;if(await ev(`htS(${sx},${sy})>=16`)){await ev(`P.x=${sx};P.y=${sy};P._hx=null;htPush(P,P.r);P.dashCd=0;P.dashAng=0;P.dashT=0.2`);await step(20);row.dash=+(await ev('htS(P.x,P.y)')).toFixed(1)}
  R.edge.push(row)}
 console.log('B/C sát mép (minSDF phải >=13, r=14):');for(const r of R.edge)console.log(' ',r.id,'lần',r.lan,'trượt',r.truot,'minS',r.minS,'lướt-vào→S',r.dash);
 await ev(`P.x=470;P.y=820;P._hx=null;G.cam.x=P.x;G.cam.y=P.y`);await step(2);await pg.screenshot({path:`${OUT}/sat_gieng.png`});
 // ---- D. bước dài (kỹ năng lao/teleport ngắn) không xuyên vật: nhảy 120px qua giếng
 R.sweep=JSON.parse(await ev(`(()=>{P.x=380;P.y=900;P._hx=null;htPush(P,14);const a=[P.x,P.y];P.x=480;P.y=780;htPush(P,14);return JSON.stringify({tu:a.map(Math.round),den:[P.x|0,P.y|0],S:+htS(P.x,P.y).toFixed(1)})})()`));console.log('D quét bước dài',R.sweep);
 // ---- E. AI tìm đường: 20 quái cận chiến rải ngẫu nhiên, người chơi đứng ở sân trùm 15 s
 const ai=async(px,py,lab)=>{await ev(`if(G.cai)G.cai.q=1e9;G.waveDur=1e9;G.waveT=0;G.enemies.forEach(e=>e.dead=1);G.enemies=[];P.x=${px};P.y=${py};P._hx=null;G.cam.x=P.x;G.cam.y=P.y;window.__noKill=()=>{G.spawnQ=[]};Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();for(let i=0,tr=0;i<20&&tr<5000;tr++){const k=HT.good[(Math.random()*HT.good.length)|0];const dd=Math.hypot((k%HT.gw+.5)*HT.C-P.x,((k/HT.gw|0)+.5)*HT.C-P.y);if(dd<250||dd>600)continue;i++;const e=spawnEnemy('can',(k%HT.gw+.5)*HT.C,((k/HT.gw|0)+.5)*HT.C);e._keep=1;e.dmg=0;e.hp=e.mhp=1e9}`);
  const pos=[];for(let s=0;s<15;s++){await step(60);pos.push(JSON.parse(await ev(`JSON.stringify(G.enemies.filter(e=>!e.dead&&e._keep).map(e=>[e.x|0,e.y|0,Math.hypot(e.x-P.x,e.y-P.y)|0,htS(e.x,e.y)|0]))`)))}
  const f=pos[pos.length-1],p3=pos[pos.length-4];const reach=f.filter(e=>e[2]<260).length,stk=f.filter((e,i)=>e[2]>=300&&p3[i]&&Math.hypot(e[0]-p3[i][0],e[1]-p3[i][1])<20).length,inW=Math.min(...pos.flat().map(e=>e[3]));
  await pg.screenshot({path:`${OUT}/ai_${lab}.png`});return {quai:f.length,vao_vong_260:reach,ket_xa_300:stk,minSDF_quai:inW}};
 R.ai_boss=await ai(920,260,'san_trum');R.ai_lang=await ai(560,800,'giua_lang');R.ai_cong=await ai(800,1160,'cong');console.log('E AI',R.ai_boss,R.ai_lang,R.ai_cong);
 R.loi=[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,6);console.log('lỗi',R.loi);fs.writeFileSync(OUT+'/ket_qua.json',JSON.stringify(R,null,1));await b.close()})();
