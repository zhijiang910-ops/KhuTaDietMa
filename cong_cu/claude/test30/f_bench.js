// Benchmark Skill F: Luyện Công Mao Sơn, 25 cọc, bấm F mỗi khi sẵn sàng + đòn thường, rAF thật; TRƯỚC (git worktree) vs SAU. node f_bench.js <thư mục game trước> [giây] [vòng]
const path=require('path'),fs=require('fs');const NEW=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OLD=process.argv[2],SEC=+(process.argv[3]||14),ROUNDS=+(process.argv[4]||3);
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
(async()=>{const res={};
 for(let r=0;r<ROUNDS;r++)for(const [v,dir] of [['truoc',OLD],['sau',NEW]]){
  const {b,pg}=await L.open(dir,{w:956,h:440,dsf:2,mobile:true,real:true,forge:0});
  await pg.addInitScript(()=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect='maoson';s.prof.weapon='kiem';s.prof.lv=90;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}});
  await pg.goto('http://game.test/');await pg.waitForTimeout(v==='truoc'?9000:7000);
  const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(3500);
  await ev(pg,()=>{for(const e of G.enemies)e.dead=true;G.enemies=[];for(let i=0;i<25;i++){const a=i/25*6.283,e=spawnEnemy('can',P.x+Math.cos(a)*(140+(i%3)*30),P.y+Math.sin(a)*(100+(i%3)*20));e.hp=e.mhp=1e12;e.trFreeze=1}for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl||0);P.hp=P.mp=1e9;
   window.__fk=setInterval(()=>{const sk=P.kit.act.find(s=>s.def.hotkey==='F');if(sk&&sk.cd<=0){P.mp=S.mp;try{requestHumanSkill('a'+P.kit.act.indexOf(sk))}catch(e){}}},100)});
  await pg.evaluate(()=>{window.__bft=[];let l=performance.now();const f=t=>{window.__bft.push(t-l);l=t;window.__rf=requestAnimationFrame(f)};window.__rf=requestAnimationFrame(f)});
  await pg.waitForTimeout(SEC*1000);
  const zf=await ev(pg,()=>[G.zones.length,G.fx.length]);const m=await pg.evaluate(()=>{clearInterval(window.__fk);const f=window.__bft.slice(2).sort((a,b)=>a-b),n=f.length,avg=f.reduce((a,b)=>a+b,0)/n,q=p=>f[Math.min(n-1,Math.floor(n*p))];const worst=f.slice(Math.floor(n*0.99));return{n,fps:+(1000/avg).toFixed(1),low1:+(1000/(worst.reduce((a,b)=>a+b,0)/Math.max(1,worst.length))).toFixed(1),p95:+q(0.95).toFixed(1),p99:+q(0.99).toFixed(1),max:+f[n-1].toFixed(1),heap:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,dom:document.getElementsByTagName('*').length}});m.zones=zf[0];m.fx=zf[1];
  (res[v]=res[v]||[]).push(m);console.log(v,r,JSON.stringify(m));await b.close()}
 if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(res,null,1))})();
