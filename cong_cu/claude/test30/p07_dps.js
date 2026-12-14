// P07/S4: DPS đòn thường THỰC TẾ (runtime, Luyện Công, cọc, đồng hồ ảo) theo phái x 3 cấu hình trang bị. Dùng Luyện Công có sẵn (không engine mới).
// Kết quả là gameplay runtime thật (không fixture), nhưng chỉ đòn thường; chiêu chủ động chưa đo (xem báo cáo). node p07_dps.js [giây=12]
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
const SEC=+(process.argv[2]||12);const SECTS=[['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao'],['phucma','truong'],['huyenlinh','quat'],['truyhon','cung']];
(async()=>{const rows=[];
 for(const [sect,wp] of SECTS){
  const r=await L.open(path.join(ROOT,'game'),{w:956,h:440,forge:0});const {pg,errs}=r;
  await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;s.prof.lv=90;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
  await pg.reload();await pg.waitForTimeout(2500);
  const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
  await ev(pg,()=>{clearInterval(__auto)});
  const row={sect};
  for(const [name,cfg] of [['trần',null],['Phàm Lv30',[0,30]],['Thiên Lv90',[4,90]]]){
   const o=await ev(pg,([cfg,SEC])=>{
    const seed=s=>{let t=s>>>0;Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};seed(777);/* hạt giống TRƯỚC khi tung đồ: baseline tái lập được */
    const sv=[save.inv,save.eq];const SL=['vk','ao','hai','phu','nhan','boi','non','tay'];
    if(cfg){const its=SL.map(sl=>makeItem(1,cfg[0],cfg[1],{slot:sl}));save.inv=its;save.eq={};for(const it of its)save.eq[it.slot]=it.id}else{save.inv=[];save.eq={}}
    P.mods={};recalc();
    seed(2024);
    for(const e of G.enemies){e.hp=e.mhp=1e12;e.stun=0}const e=G.enemies.find(z=>!z.dead);P.x=e.x-70;P.y=e.y;P.facing=1;P.hp=P.mp=1e9;
    const lock=()=>{for(const s of(P.kit?P.kit.act:[]))s.cd=1e9;if(P.kit)P.kit.ult.cd=1e9};lock();
    for(let i=0;i<120;i++){__step(1000/60);lock();for(const z of G.enemies){z.hp=z.mhp=1e12}}
    const d0=G.dmgDealt;for(let i=0;i<60*SEC;i++){__step(1000/60);lock();for(const z of G.enemies){if(z.hp<1e11)z.hp=z.mhp=1e12}}
    const dps=(G.dmgDealt-d0)/SEC;const out={dps:Math.round(dps),hp:Math.round(S.hp),atk:S.atk,atkPct:S.atkPct,aspd:S.aspd,crit:S.crit,power:lobbyPower(),fin:Number.isFinite(dps)};
    save.inv=sv[0];save.eq=sv[1];recalc();return out},[cfg,SEC]);
   row[name]=o}
  rows.push(row);console.log(JSON.stringify(row));await r.b.close()}
 if(process.env.OUT)require('fs').writeFileSync(process.env.OUT,JSON.stringify({ghi_chu:'BASELINE 13/12/2026 (chưa phải golden chính thức): DPS đòn thường runtime, Luyện Công, cọc, '+SEC+' giây, đồng hồ ảo, Lv hồ sơ 90',commit:process.env.COMMIT||'',rows},null,1));
 console.log('\nPHÁI | trần DPS | Phàm Lv30 DPS (x) | Thiên Lv90 DPS (x) | lực chiến trần/Phàm/Thiên');
 for(const r of rows){const a=r['trần'],b=r['Phàm Lv30'],c=r['Thiên Lv90'];console.log(r.sect,a.dps,b.dps,'('+(b.dps/Math.max(1,a.dps)).toFixed(2)+'x)',c.dps,'('+(c.dps/Math.max(1,a.dps)).toFixed(2)+'x)',a.power+'/'+b.power+'/'+c.power)}})();
