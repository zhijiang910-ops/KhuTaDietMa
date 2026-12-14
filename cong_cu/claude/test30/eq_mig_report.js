// Báo cáo ẢNH HƯỞNG migration cấp món sang 13 mốc P02 (CHỈ ĐO, không migration, không ghi save). node eq_mig_report.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
(async()=>{const r=await L.open(path.join(ROOT,'game'),{w:956,h:440});const {pg}=r;await pg.waitForTimeout(1500);
 await pg.evaluate(()=>TDST.newRun(false,1));await pg.waitForTimeout(2500);
 const o=await ev(pg,()=>{
  const _p=prof(),_ol=_p.lv;_p.lv=90;const SL=['vk','ao','hai','phu','nhan','boi','non','tay'];const M=EQ_MILESTONES.filter(m=>m<=90);
  const rules={floor:lv=>{let x=1;for(const m of M)if(m<=lv)x=m;return x},nearest:lv=>M.reduce((a,m)=>Math.abs(m-lv)<Math.abs(a-lv)?m:a,1),ceil:lv=>M.find(m=>m>=lv)||90};
  const seed=s=>{let t=s>>>0;return()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};
  const sv=[save.inv,save.eq];const res={n:0,milestones:M,atMilestone:0};const acc={};for(const k in rules)acc[k]={pw:[],hp:[],atk:[],chg:0,tot:0};
  const mkSet=(lv,sd)=>{const rg=seed(sd);return SL.map(sl=>{const tier=Math.floor(rg()*5);const it={id:'x'+sl+sd,slot:sl,tier,st:1,name:'T',lv};gearApply(it,gearRoll(sl,tier,lv,rg));return it})};
  const measure=its=>{save.inv=its;save.eq={};for(const it of its)save.eq[it.slot]=it.id;const s=lobbyStats();return{pw:powerOf(s,90),hp:s.hp,atk:s.atk+s.atkPct}};
  for(let t=0;t<2000;t++){const lv=1+Math.floor(Math.random()*90),sd=1000+t;const a=measure(mkSet(lv,sd));res.n++;if(M.includes(lv))res.atMilestone++;
   for(const k in rules){const l2=rules[k](lv);acc[k].tot++;if(l2!==lv)acc[k].chg++;const b=measure(mkSet(l2,sd));acc[k].pw.push((b.pw-a.pw)/a.pw*100);acc[k].hp.push((b.hp-a.hp)/a.hp*100);acc[k].atk.push((b.atk-a.atk)/Math.max(1,a.atk)*100)}}
  const q=(a,p)=>{const s=[...a].sort((x,y)=>x-y);return +s[Math.min(s.length-1,Math.floor(p*s.length))].toFixed(2)},m=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2);
  res.rules={};for(const k in acc){const a=acc[k];res.rules[k]={doiCap:(a.chg/a.tot*100).toFixed(1)+'%',luc_chien:{tb:m(a.pw),p5:q(a.pw,.05),p95:q(a.pw,.95),min:q(a.pw,0),max:q(a.pw,.9999)},sinh_luc:{tb:m(a.hp),p5:q(a.hp,.05),p95:q(a.hp,.95)},cong_kich:{tb:m(a.atk),p5:q(a.atk,.05),p95:q(a.atk,.95)}}}
  save.inv=sv[0];save.eq=sv[1];_p.lv=_ol;recalc();
  res.wear='equip() hiện kiểm TIER_LV[it.tier] (cấp theo PHẨM), KHÔNG kiểm it.lv: '+JSON.stringify(TIER_LV.slice(0,5));return res});
 console.log(JSON.stringify(o,null,1));require('fs').writeFileSync('/tmp/eq_mig.json',JSON.stringify(o));await r.b.close()})();
