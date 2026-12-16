// QA Skill F East R50: Luyện Công, Mao Sơn; chụp các mốc thời gian quanh người + mục tiêu. node f_east_shot.js <ra> [WxH] [query]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
const OUT=process.argv[2]||'/tmp/f_east';fs.mkdirSync(OUT,{recursive:true});const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const Q=process.argv[4]||'';
(async()=>{const r=await L.open(path.join(ROOT,'game'),{w:W,h:H,dsf:3,mobile:true,forge:0});const {pg,errs}=r;
 await pg.addInitScript(()=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect='maoson';s.prof.weapon='kiem';s.prof.lv=90;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}});
 await pg.addInitScript(([f,n])=>{window.__FACE=f;window.__NOTGT=n},[+(process.env.FACE||1),!!process.env.NOTGT]);await pg.goto('http://game.test/'+Q);await pg.waitForTimeout(4000);
 const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(3000);await ev(pg,()=>{clearInterval(__auto)});
 await pg.addStyleTag({content:'#trP,#trPanel,#labP,#killbox,#wtime,#quests,#diBar{display:none!important}'});await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Kiểm quái/.test(x.textContent));if(b){let n=b;while(n&&n.parentElement&&n.parentElement!==document.body)n=n.parentElement;if(n)n.style.display='none'}});
 const info=await ev(pg,()=>{for(const e of G.enemies)e.dead=true;G.enemies=[];const mk=(dx,dy)=>{const e=spawnEnemy('can',P.x+dx,P.y+dy);e.hp=e.mhp=1e9;e.trFreeze=1;return e};const fc=+window.__FACE,NT=window.__NOTGT;if(!NT){mk(170*fc,-30);mk(200*fc,10);mk(150*fc,50)}P.facing=fc;P.hp=S.hp;P.mp=S.mp;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl||0);
  const sk=P.kit.act.find(s=>s.def.hotkey==='F');sk.cd=0;P.kit.basic.cd=1e9;for(const s of P.kit.act)if(s.def.kind==='auto')s.cd=1e9;P._lkOff=1;const key='a'+P.kit.act.indexOf(sk);return{key,feast:!!(window.FEAST&&FEAST.ok),px:P.x,py:P.y,msF:typeof msBindCast}});
 console.log(JSON.stringify(info));
 await ev(pg,k=>{requestHumanSkill(k)},info.key);
 const marks=(process.env.MARKS||'0,100,220,370,480,600,700,850,1100,1500,2000').split(',').map(Number);let t=0;const cl=await ev(pg,()=>{const m=document.querySelector('canvas');return 0});
 const sh=[];
 for(const m of marks){const n=Math.round((m-t)/ (1000/60));for(let i=0;i<n;i++)await pg.evaluate(()=>__step(1000/60));t=m;
  const st=await ev(pg,()=>({t:G.t,px:P.x,py:P.y,msF:P._msF&&P._msF.t0,z:G.zones.filter(z=>z.kind==='msbind').length,bd:G.enemies.filter(e=>e.msBindT).length,fx:G.fx.length}));
  await pg.evaluate(()=>{for(const id of ['trP','killbox','wtime','quests','diBar','hud']){const e=document.getElementById(id);if(e)e.style.setProperty('display','none','important')}});await pg.screenshot({path:OUT+'/t'+String(m).padStart(4,'0')+'.png',clip:{x:W/2-110,y:H/2-150,width:330,height:210}});sh.push([m,st])}
 console.log(JSON.stringify(sh));console.log('errs',errs.filter(e=>!/404|Failed to load/.test(e)).slice(0,3));await r.b.close()})();
