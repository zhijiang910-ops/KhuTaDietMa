// Ải 2 DEV ở chế độ Lịch Luyện (?ht2=route&sw=2): spawn, rương, Portal chỉ khi đủ điều kiện, Dị Sự. NODE_PATH=... node ht2_route.js <ra.json> [WxH] [sw]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'ht2_route.json';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const SW=process.argv[4]||'2';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true});
 await pg.goto('http://game.test/?dev=1&ht2=route&sw='+SW);await pg.waitForTimeout(9000);
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++)__step(1000/60)}});
 await pg.addStyleTag({content:'#trP,#labP{display:none!important}'});
 const R={start:await pg.evaluate(()=>({map:TDST.G.cfg.map,route:!!TDST.G.route,sw:TDST.G.sw,wave:TDST.G.wave,P:[TDST.P.x,TDST.P.y],portal:TDST.G.wavePortals,target:TDST.G.wTarget,rmap:TDST.G.rmap}))};
 const spawnLog={n:0,badSdf:0,nearPlayer:0,minDist:1e9,ex:[]};const events=[];let portalEarly=false,endAt=null,portalAt=null,chest=null,done=false,brkSeen=false;
 await pg.evaluate(()=>{TDST.P.hp=1e9;window.__seen=new WeakSet()});
 for(let sec=0;sec<900&&!done;sec++){
  const s=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;P.hp=Math.max(P.hp,1e9);let nw=0,bad=0,near=0,md=1e9;const ex=[];for(const e of G.enemies){if(e.dead||__seen.has(e))continue;__seen.add(e);nw++;const c=ht2Clr(e.r*0.8),sd=ht2Sdf(e.x,e.y),d=Math.hypot(e.x-P.x,e.y-P.y);if(sd<c-1.5){bad++;if(ex.length<3)ex.push([e.type,+e.x.toFixed(0),+e.y.toFixed(0),+sd.toFixed(1)])}if(d<180)near++;md=Math.min(md,d)}
   for(const e of G.enemies)if(!e.dead&&Math.random()<.85)TDST.kill(e);
   const po=G.wavePortals&&G.wavePortals.map(p=>[p.x,p.y]);const ch=G.waveChest?[G.waveChest.x,G.waveChest.y]:null;
   if(G.waveChest&&!G.waveChest.open){P.x=G.waveChest.x-30;P.y=G.waveChest.y+30;P._hx=null}const brk=!document.querySelector('#brk').hidden;if(brk){G.picks=0;const f=document.querySelector('#bbody [data-path=ven]');if(f)f.click();const c=document.querySelector('#contBtn');if(c){c.disabled=false;c.click()}}
   return{nw,bad,near,md,ex,po,ch,state:G.state,clear:G.clearing,wave:G.wave,sw:G.sw,kills:G.kills,target:G.wTarget,wK:G.wK,brk,pP:[+P.x.toFixed(0),+P.y.toFixed(0)]}});
  spawnLog.n+=s.nw;spawnLog.badSdf+=s.bad;spawnLog.nearPlayer+=s.near;spawnLog.minDist=Math.min(spawnLog.minDist,s.md);if(s.ex.length&&spawnLog.ex.length<4)spawnLog.ex.push(...s.ex);
  if(s.po&&s.po.length&&portalAt==null){portalAt=sec;R.portal=s.po;R.portalState={wave:s.wave,sw:s.sw,kills:s.kills,wK:s.wK,target:s.target}}
  if(s.ch&&!chest){chest=s.ch;R.chest=s.ch;R.chestSdf=await pg.evaluate(c=>ht2Sdf(c[0],c[1]),s.ch)}
  if(s.clear>0&&endAt==null)endAt=sec;if(s.brk)brkSeen=true;
  events.push([sec,s.sw,s.wave,s.kills,s.target,s.state,!!(s.po&&s.po.length)]);
  if(portalAt!=null&&sec>portalAt+2){done=true;break}
  await pg.evaluate(()=>__stp(60));
 }
 R.spawn=spawnLog;R.endWaveAtSec=endAt;R.portalAtSec=portalAt;R.brkPanel=brkSeen;R.timeline=events.filter((_,i)=>i%30===0||i===events.length-1);
 R.chestOpened=!!events.length;R.portalWalk=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,p=G.wavePortals&&G.wavePortals[0];if(!p)return null;P.x=p.x-60;P.y=p.y+70;P._hx=null;return{sdfPortal:+ht2Sdf(p.x,p.y).toFixed(1),min:null}});
 R.errs=errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String);
 fs.writeFileSync(OUT,JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1).slice(0,3500));await b.close()})();
