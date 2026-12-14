// S4: chạy Combat Lab "Đo DPS" (trong game) cho 6 phái, cùng bộ đồ + seed; ghi JSON baseline. node s4_dps.js [phái,...]  (OUT=file.json)
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
const ALL=[['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao'],['phucma','truong'],['huyenlinh','quat'],['truyhon','cung']];
const want=(process.argv[2]||'').split(',').filter(Boolean);const SECTS=ALL.filter(a=>!want.length||want.includes(a[0]));
(async()=>{const outAll=[];
 for(const [sect,wp] of SECTS){
  const r=await L.open(path.join(ROOT,'game'),{w:956,h:440,forge:0});const {pg,errs}=r;
  await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;s.prof.lv=90;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
  await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(3000);
  const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
  await ev(pg,()=>{clearInterval(__auto)});
  await ev(pg,(none)=>{if(none){save.inv=[];save.eq={};recalc();for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl||0);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl||0);return}const seed=s=>{let t=s>>>0;Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};seed(777);
   const SL=['vk','ao','hai','phu','nhan','boi','non','tay'],_p=prof(),ol=_p.lv;_p.lv=90;const its=SL.map(sl=>makeItem(1,4,90,{slot:sl}));_p.lv=ol;save.inv=its;save.eq={};for(const it of its)save.eq[it.slot]=it.id;recalc();
   for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl||0);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl||0)},process.env.GEAR==='none');/* chiêu đã lĩnh ngộ ở cấp 1 (cùng điều kiện cho 6 phái) */
  await ev(pg,()=>{labDpsStart()});
  let n=0;while(n<400){const done=await ev(pg,()=>{const dt=1/60;for(let i=0;i<600&&LAB.dps;i++){/* bước logic thuần như frame(): bỏ vẽ để chạy nhanh; đo DPS không phụ thuộc vẽ */if(G.hs2>0)G.hs2-=dt;else{update(dt*(G.trScale||1));if(G.training)trainingTick(dt)}}return !LAB.dps});n++;if(done)break}
  const out=await ev(pg,()=>window.__labDps);out&&(out.loi_trang=errs.filter(e=>!/404|Failed to load/.test(e)).length);
  console.log(sect,JSON.stringify(out&&out.kich_ban).slice(0,900));outAll.push(out);await r.b.close()}
 if(process.env.OUT)require('fs').writeFileSync(process.env.OUT,JSON.stringify({ghi_chu:'BASELINE S4 14/12/2026 (chưa phải golden chính thức): Combat Lab Đo DPS, Thiên Phẩm Lv90 đồ giống nhau 6 phái, chiêu cấp 1, seed 777/LAB.seed, đồng hồ ảo, headless',ket_qua:outAll},null,1))})();
