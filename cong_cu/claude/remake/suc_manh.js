// node suc_manh.js <phái> <vũ khí>  sát thương mỗi giây, không đồ, chiêu cấp 1, xả chiêu khi sẵn: 1 quái, 8 quái, riêng đòn thường; mỗi cảnh 30 giây
const path=require('path');const ROOT=(process.env.GOC||path.resolve(__dirname,'../../..'));const L=require(path.resolve(__dirname,'../rec_lib'));
(async()=>{const [sect,wp]=process.argv.slice(2);const {b,pg,errs}=await L.open(path.join(ROOT,'game'),{gender:'nam',w:956,h:440,forge:0,compat:false});
await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;s.inv=[];s.eq={};localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(1800);0;await pg.evaluate(s=>TDST.EV("TR.sect='"+s+"';TR.forge=0;startTraining()"),sect);
for(let i=0;i<50;i++){await pg.waitForTimeout(150);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.training))break}
const r=await pg.evaluate(()=>{clearInterval(window.__auto);return TDST.EV(`(()=>{save.inv=[];save.eq={};P.mods={};recalc();for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl||0);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl||0);const R={kit:P.kit.w,hp:S.hp,atk:S.atk};
const rng=Math.random;let t=777;Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};
for(const [ten,n,chieu] of [['thuong1',1,0],['thuong8',8,0],['xa1',1,1],['xa8',8,1]]){for(const e of G.enemies)e.dead=true;G.enemies=[];G.zones=[];G.pproj=[];const X0=P.x,Y0=P.y;
 const ds=[];for(let i=0;i<n;i++){const a=i/n*TAU,e=spawnEnemy('coc',n===1?P.x+60:P.x+Math.cos(a)*85,n===1?P.y:P.y+Math.sin(a)*70);e.hp=e.mhp=1e12;ds.push(e)}
 const all=P.kit.act.concat([P.kit.ult]);for(const s of all)s.cd=chieu?0:1e9;P.hp=S.hp;P.mp=S.mp;let d0=G.dmgDealt;
 for(let i=0;i<1800;i++){if(G.hs2>0){G.hs2-=1/60;continue}for(const e of ds){if(e.hp<1e11)e.hp=e.mhp=1e12}if(chieu){if(i%12===0){for(let k=0;k<P.kit.act.length;k++){const s=P.kit.act[k];if(s.def.kind!=='auto'&&(s.cd<=0||s._hold))requestHumanSkill('a'+k)}if(P.kit.ult.cd<=0){const tg=ds[0];requestHumanSkill('u',{x:tg.x,y:tg.y,aimed:1})}}}else for(const s of all)s.cd=1e9;update(1/60);trainingTick(1/60);P.hp=S.hp}
 R[ten]=Math.round((G.dmgDealt-d0)/30);P.x=X0;P.y=Y0}
Math.random=rng;return R})()`)});console.log(sect,JSON.stringify(r),errs.filter(x=>!/404|Failed/.test(x)).slice(0,2));await b.close()})()
