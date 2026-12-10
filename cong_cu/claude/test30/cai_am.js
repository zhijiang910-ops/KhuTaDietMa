// CAI Density Budget cho Bí Cảnh (Địa Ngục): 60 s đứng yên, quái sống không vượt cap, hàng đợi vẫn đủ để dọn ải. NODE_PATH=$(npm root -g) node cai_am.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:852,h:393,dsf:2,mobile:true,forge:6});
 await pg.evaluate(()=>{TDST.EV("save.prof.sect='maoson';save.prof.weapon='kiem';persist();showLobby()")});await pg.waitForTimeout(900);
 await pg.evaluate(()=>TDST.EV('amStartRun()'));await pg.waitForTimeout(3500);await pg.evaluate(()=>TDST.EV('amEnterFloor(15)'));await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;let pk=0,pkN=0,q0=G.spawnQ.length+G.enemies.length;for(let f=0;f<60*60;f++){__step(1000/60);P.hp=S.hp;P.inv=1;pk=Math.max(pk,G._amC||0);pkN=Math.max(pkN,G.enemies.filter(e=>!e.dead).length)}
  let f2=0;for(;f2<60*300&&G.am&&G.am.phase==='clear'&&!G.am.guardOut;f2++){__step(1000/60);P.hp=S.hp;P.inv=1;if(f2%15===0)for(const e of G.enemies.slice(0,5))if(!e.dead&&!e.amG)try{TDST.kill(e)}catch(x){}}
  return{peakCost:+pk.toFixed(1),peakN:pkN,cap:TDST.EV('CAI_CFG.cap[2][2]'),q0,guardOut:!!G.am.guardOut,clearSec:+(f2/60).toFixed(0)}});
 console.log(JSON.stringify(r),'lỗi',errs.filter(e=>!/404|Failed/.test(String(e))).length);await b.close()})();
