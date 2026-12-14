// S5 CHUẨN BỊ: phân rã DPS đòn thường theo nguyên nhân (số lần ra đòn/giây, hit/lần, sát thương/hit, mục tiêu/lần, tầm, tốc đánh) cho 6 phái. CHỈ ĐO, không đổi gì. node s5_decompose.js (OUT=file.json)
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
const ALL=[['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao'],['phucma','truong'],['huyenlinh','quat'],['truyhon','cung']];
(async()=>{const out=[];
 for(const [sect,wp] of ALL){const r=await L.open(path.join(ROOT,'game'),{w:956,h:440,forge:0});const {pg}=r;
  await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;s.prof.lv=90;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
  await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(3000);
  const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);await ev(pg,()=>{clearInterval(__auto)});
  const row={sect};
  for(const gear of ['trần','Thiên Lv90'])for(const scn of ['single','multi']){
   row[gear+'|'+scn]=await ev(pg,([gear,scn])=>{
    const seed=s=>{let t=s>>>0;Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};seed(777);
    const SL=['vk','ao','hai','phu','nhan','boi','non','tay'],_p=prof(),ol=_p.lv;_p.lv=90;if(gear==='trần'){save.inv=[];save.eq={}}else{const its=SL.map(sl=>makeItem(1,4,90,{slot:sl}));save.inv=its;save.eq={};for(const it of its)save.eq[it.slot]=it.id}_p.lv=ol;recalc();
    for(const e of G.enemies)e.dead=true;G.enemies=[];G.eproj=[];const add=(x,y)=>{const e=spawnEnemy('coc',x,y);if(e){e._dps=1;e.hp=e.mhp=1e12}return e};
    if(scn==='single')add(P.x+60,P.y);else for(let i=0;i<8;i++){const a=i/8*TAU;add(P.x+Math.cos(a)*85,P.y+Math.sin(a)*70)}
    for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl||0);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl||0);const B=P.kit.basic;P.swordCut=null;P.av=0;P.dashT=0;P._cLock=null;P.attackPose=null;B.cd=0;P.hp=S.hp;P.x=P.x;/* xóa trạng thái đòn dở của lượt đo trước */for(const s of P.kit.act)s.cd=1e9;P.kit.ult.cd=1e9;
    const D0=G.dmgDealt;let casts=0,hits=0,dm=0,crit=0;const tg=new Set(),perCast=[];const h0=hit,c0=B.def.cast;let cur=null;
    hit=function(e,d,o,sx,sy){const b=G.dmgDealt;const rr=h0.apply(this,arguments);const dd=G.dmgDealt-b;if(dd>0){hits++;dm+=dd;if(cur)cur.add(e)}return rr};
    B.def.cast=function(){casts++;if(cur)perCast.push(cur.size);cur=new Set();return c0.apply(this,arguments)};
    const T=15,dt=1/60;for(let i=0;i<60*T;i++){for(const s of P.kit.act)s.cd=1e9;P.kit.ult.cd=1e9;for(const z of G.enemies){if(z.hp<1e11)z.hp=z.mhp=1e12}if(G.hs2>0)G.hs2-=dt;else{update(dt);trainingTick(dt)}}
    hit=h0;B.def.cast=c0;if(cur)perCast.push(cur.size);const asp=1+(S.aspd||0)/100;
    for(const e of G.enemies)e.dead=true;G.enemies=[];
    const tot=G.dmgDealt-D0;return{dps:Math.round(tot/T),dps_qua_hit:Math.round(dm/T),lan_danh_moi_giay:+(casts/T).toFixed(2),hit_moi_lan:+(hits/Math.max(1,casts)).toFixed(2),st_moi_hit:+(dm/Math.max(1,hits)).toFixed(1),muc_tieu_moi_lan:+(perCast.reduce((a,b)=>a+b,0)/Math.max(1,perCast.length)).toFixed(2),tam_danh:B.def.range,cd_def:B.def.cd,toc_danh_pct:S.aspd,atk:S.atk,atkPct:S.atkPct,crit:+S.crit.toFixed(1)}},[gear,scn])}
  out.push(row);console.log(sect,JSON.stringify(row['Thiên Lv90|single']),JSON.stringify(row['Thiên Lv90|multi']).slice(0,200));await r.b.close()}
 if(process.env.OUT)require('fs').writeFileSync(process.env.OUT,JSON.stringify({ghi_chu:'S5 phân rã DPS đòn thường 14/12/2026 (chỉ đo): cọc 15 giây, seed 777, đồ Thiên Lv90 giống nhau hoặc không đồ',phai:out},null,1))})();
