// CAI nhịp thực: người chơi đứng yên, tự đánh + bấm Q/F/C/X; đo thời gian dọn ải 1 (mục tiêu 60 s), số quái sống tối đa. NODE_PATH=$(npm root -g) node cai_pace.js [sect weapon]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const sect=process.argv[2]||'maoson',wp=process.argv[3]||'kiem';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:852,h:393,dsf:2,mobile:true,forge:6});
 await pg.evaluate(([s,w])=>{TDST.EV(`save.prof.sect='${s}';save.prof.weapon='${w}';persist();showLobby()`)},[sect,wp]);await pg.waitForTimeout(900);
 await pg.evaluate(()=>{TDST.EV("document.querySelector('#lbGo').click()");setTimeout(()=>{const g=document.querySelector('#startBtn');g&&g.click()},700)});await pg.waitForTimeout(3500);
 const r=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;let f=0,pk=0,hp0=P.hp,minHp=1;for(;f<60*240&&G.state==='play'&&!G.clearing;f++){__step(1000/60);if(f%90===0)for(const k of['Q','F','C','X'])try{TDST.EV(`requestHumanSkill('${k}')`)}catch(e){}
   const a=G.enemies.filter(e=>!e.dead).length;pk=Math.max(pk,a);minHp=Math.min(minHp,P.hp/S.hp);if(P.hp<S.hp*0.4)P.hp=S.hp;const br=document.querySelector('#brk');if(br&&!br.hidden){const c=document.querySelector('#cards .card,#cards button');c&&c.click()}}
  const C=G.cai;return{sec:+(f/60).toFixed(0),q:C.q,spawned:C.spawned,wK:G.wK,peakAlive:pk,cap:TDST.EV('CAI_CFG.cap[0][0]'),minHpPct:+(minHp*100).toFixed(0),hit:C.hit,whiff:C.whiff,stuck:C.stuck,lvl:G.level,clearing:!!G.clearing}});
 console.log(sect,JSON.stringify(r),'lỗi',errs.filter(e=>!/404|Failed/.test(String(e))).length);await b.close()})();
