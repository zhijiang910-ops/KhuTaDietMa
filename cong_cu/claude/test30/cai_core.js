// CAI: Spawn Director / Density / Token / windup-recovery / né đòn / CC protection trong Lịch Luyện thật. NODE_PATH=$(npm root -g) node cai_core.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.evaluate(()=>{TDST.EV("save.prof.sect='maoson';save.prof.weapon='kiem';persist();showLobby()")});await pg.waitForTimeout(900);
 await pg.evaluate(()=>{TDST.EV("document.querySelector('#lbGo').click()");setTimeout(()=>{const g=document.querySelector('#startBtn');g&&g.click()},700)});await pg.waitForTimeout(3500);
 const R={};
 // A: 45 s mô phỏng, người chơi đứng yên, hồi máu liên tục; đo trần
 R.A=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;let fmax=0,t0=performance.now();for(let f=0;f<60*45;f++){__step(1000/60);if(G.state!=='play')continue;P.hp=S.hp;const a=G.enemies.filter(e=>!e.dead&&!e.boss);}
  const C=G.cai;return{on:C.on,q:C.q,spawned:C.spawned,peakCost:+C.peak.toFixed(1),cap:TDST.EV("CAI_CFG.cap["+C.mi+"]["+C.st+"]"),maxTm:C.maxTm,tmMax:C.tmMax,maxRf:C.maxRf,rfMax:C.rfMax,hit:C.hit,whiff:C.whiff,stuck:C.stuck,alive:G.enemies.length,wTarget:G.wTarget,sw:G.sw,ms:Math.round(performance.now()-t0)}});
 // B: hạ gục dần tới hết quota → ải kết thúc đúng
 R.B=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;const sw0=G.sw;let kills=0,steps=0;const q=G.cai.q;
  for(let f=0;f<60*400&&G.state==='play'&&!G.clearing;f++){__step(1000/60);steps++;P.hp=S.hp;if(f%20===0)for(const e of G.enemies.slice(0,4))if(!e.dead&&!e.boss){try{TDST.kill(e);kills++}catch(x){}}}
  return{q,spawnedTotal:G.cai.spawned,wK:G.wK,clearing:!!G.clearing,state:G.state,simSec:+(steps/60).toFixed(0),sw0,sw:G.sw}});
 // C: né đòn — quái cận chiến thật; (1) đứng yên → trúng; (2) rời 140 px khi windup → hụt
 R.C=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;const out={};
  function setup(){for(const e of G.enemies)e.dead=true;G.enemies=G.enemies.filter(e=>!e.dead);G.spawnQ=[];G.eproj=[];G.haz=[];P.inv=0;P.hp=S.hp;G.cai.on=false;
   const e=TDST.spawnEnemy('tieu',P.x+40,P.y);e.hp=e.mhp=1e9;return e}
  for(const mode of['still','dodge']){const e=setup();const h0=P.hp;let wind=false,dodged=false,hurt=0;const w0=G.cai.whiff,h1=G.cai.hit;
   for(let f=0;f<60*4;f++){__step(1000/60);P.inv=0;if(e.st==='wind'&&!wind){wind=true}if(mode==='dodge'&&wind&&!dodged){dodged=true;P.x+=140;P.y+=0}}
   out[mode]={wind,hpLost:Math.round(h0-P.hp),hit:G.cai.hit-h1,whiff:G.cai.whiff-w0}}
  return out});
 // D: CC chain: 4 lần choáng trong 5 s
 R.D=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;P.st={};P._cc=null;const T=[];for(let i=0;i<4;i++){P.st={};TDST.EV("addStatus('choang',1)");T.push(P.st.choang?+P.st.choang.t.toFixed(2):0);G.t+=0.5}return T});
 console.log(JSON.stringify(R,null,1));
 const ok=R.A.on&&R.A.peakCost<=R.A.cap+4&&R.A.maxTm<=R.A.tmMax&&R.A.maxRf<=R.A.rfMax&&R.B.clearing&&R.C.still.hit>=1&&R.C.dodge.whiff>=1&&R.C.dodge.hit===0&&R.D[0]===1&&R.D[1]===0.5&&R.D[2]===0;
 console.log('lỗi trang:',errs.length,[...new Set(errs.map(String))].slice(0,5),ok?'PASS':'FAIL');await b.close()})();
