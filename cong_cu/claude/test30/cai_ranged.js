// CAI ranged token + trùm + checkpoint. NODE_PATH=$(npm root -g) node cai_ranged.js [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const [W,H]=(process.argv[2]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.evaluate(()=>{TDST.EV("save.prof.sect='maoson';save.prof.weapon='kiem';persist();showLobby()")});await pg.waitForTimeout(900);
 await pg.evaluate(()=>{TDST.EV("document.querySelector('#lbGo').click()");setTimeout(()=>{const g=document.querySelector('#startBtn');g&&g.click()},700)});await pg.waitForTimeout(3500);
 const R={};
 R.rangedTok=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;for(const e of G.enemies)e.dead=true;G.enemies=[];G.spawnQ=[];G.cai.on=false;G.cai.maxRf=0;
  for(let i=0;i<14;i++){const a=i/14*6.28;const e=TDST.spawnEnemy('xa',P.x+Math.cos(a)*110,P.y+Math.sin(a)*70);e.hp=e.mhp=1e9}
  let maxB=0,shots=0,vis=0;for(let f=0;f<60*20;f++){__step(1000/60);P.hp=S.hp;P.inv=0;maxB=Math.max(maxB,G.eproj.length);G.cai.rf>0&&0}
  return{maxRf:G.cai.maxRf,rfMax:G.cai.rfMax,maxBullets:maxB,cap:TDST.EV('CAI_CFG.bulletCap[1]')}});
 // trùm: ải 5 — adds ≤ bossAdds, quota không áp
 R.boss=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;for(const e of G.enemies)e.dead=true;G.enemies=[];G.spawnQ=[];
  TDST.EV("G.nextStage=false;startWave(5)");let peakAdds=0;for(let f=0;f<60*40;f++){__step(1000/60);P.hp=S.hp;P.inv=1;const ad=G.enemies.filter(e=>!e.dead&&!e.boss).length;peakAdds=Math.max(peakAdds,ad)}
  return{wave:G.wave,q:String(G.cai.q),on:G.cai.on,peakAdds,cap:TDST.EV('CAI_CFG.bossAdds[G.cai.mi]'),boss:!!G.boss,wTarget:String(G.wTarget)}});
 console.log(JSON.stringify(R));
 const ok=R.rangedTok.maxRf<=R.rangedTok.rfMax&&R.rangedTok.maxBullets<=R.rangedTok.cap+2&&R.boss.peakAdds<=R.boss.cap+2&&R.boss.boss;
 console.log('lỗi trang:',errs.length,ok?'PASS':'FAIL');await b.close()})();
