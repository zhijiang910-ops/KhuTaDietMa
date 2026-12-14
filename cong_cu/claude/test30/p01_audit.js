// Audit P01/P02 (13/12): đối chiếu chỉ số hiển thị (lobbyStats) với chỉ số thực trong trận (recalc/S), NaN/Infinity, trần, migration, nguồn rơi đồ.
// node p01_audit.js   (NODE_PATH=$(npm root -g))
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
(async()=>{
 const r=await L.open(path.join(ROOT,'game'),{w:956,h:440});const {pg,errs}=r;await pg.waitForTimeout(1500);
 await pg.evaluate(()=>TDST.newRun(false,1));await pg.waitForTimeout(2500);
 const A=await ev(pg,()=>{
  const _p=prof(),_ol=_p.lv;_p.lv=90;const out={bad:[],diff:{},n:0,maxPower:0,minPower:1e9,capViol:[],badCS:[]};const SL=['vk','ao','hai','phu','nhan','boi','non','tay'];
  const sv=JSON.stringify([save.inv,save.eq]);
  for(let t=0;t<400;t++){
   const lv=1+Math.floor(Math.random()*89),its=SL.map((sl,i)=>makeItem(1,Math.floor(Math.random()*5),lv,{slot:sl}));
   save.inv=its;save.eq={};for(const it of its)save.eq[it.slot]=it.id;
   P.mods={};recalc();const S1={...S},CS=S.CS;const LS=lobbyStats();out.n++;
   for(const k in LS){const a=LS[k],b=S1[k];if(typeof a==='number'&&!Number.isFinite(a))out.bad.push('lobby.'+k+'='+a);if(typeof b==='number'&&!Number.isFinite(b))out.bad.push('S.'+k+'='+b);
    if(typeof a==='number'&&typeof b==='number'&&Math.abs(a-b)>1e-6){out.diff[k]=(out.diff[k]||0)+1;if(!out.ex)out.ex={};if(!out.ex[k])out.ex[k]=[a,b]}}
   for(const k in CS){const v=CS[k];if(typeof v==='number'&&!Number.isFinite(v))out.badCS.push(k+'='+v)}
   {const eff=S1.CS.atkEff/100,m=1+S1.atk/100+S1.atkPct/100;if(Math.abs(eff-m)>1e-9)out.bad.push('atkEff '+eff+' vs '+m);const pwv=pw();if(!P.pf||true){/* pw() = hệ số đòn: (1+atk/100+atkPct/100) khi không có buff */}if(Math.abs(pwv-m)>1e-9&&!out.pwNote)out.pwNote='pw()='+pwv+' vs hệ số hiển thị '+m}
   const pw0=powerOf(LS,lv);if(!Number.isFinite(pw0)||pw0<0)out.bad.push('power '+pw0);out.maxPower=Math.max(out.maxPower,pw0);out.minPower=Math.min(out.minPower,pw0);
   if(LS.crit>100)out.capViol.push('lobby crit '+LS.crit.toFixed(1));if(LS.dodge>50)out.capViol.push('lobby dodge '+LS.dodge.toFixed(1));
   if(S1.crit>100||S1.dodge>50)out.capViol.push('S vượt trần');
  }
  save.inv=JSON.parse(sv)[0];save.eq=JSON.parse(sv)[1];P.mods={};_p.lv=_ol;recalc();
  out.capViol=[...new Set(out.capViol)].slice(0,6);out.bad=[...new Set(out.bad)].slice(0,6);out.badCS=[...new Set(out.badCS)].slice(0,6);return out});
 console.log(JSON.stringify(A));
 ok(A.bad.length===0,'0 NaN/Infinity/âm trong lobbyStats, S, lực chiến (400 bộ 8 ô random) '+JSON.stringify(A.bad));
 ok(A.badCS.length===0,'0 NaN trong getComputedCharacterStats '+JSON.stringify(A.badCS));
 const dk=Object.keys(A.diff);console.log('  Khóa lệch lobbyStats vs S trong trận (cùng đồ, không thẻ/nội tại):',JSON.stringify(A.diff),JSON.stringify(A.ex||{}));
 ok(dk.length===0,'lobbyStats == S khi không có thẻ/nội tại (chỉ khác ở: '+dk.join(',')+')');
 ok(A.capViol.length===0,'hiển thị sảnh không vượt trần crit100/dodge50: '+JSON.stringify(A.capViol));
 // P02: phủ 8 ô, phẩm, dòng
 const B=await ev(pg,()=>{const _p=prof(),_ol=_p.lv;_p.lv=90;const o={};const SL=['vk','ao','hai','phu','nhan','boi','non','tay'];o.cnt={};
  let dupMain=0,over=0,lowRar=0,sub=[0,0,0,0,0],levels={};
  for(let i=0;i<4000;i++){const sl=SL[i%8],t=Math.floor(Math.random()*5),it=makeItem(1,t,1+Math.floor(Math.random()*89),{slot:sl});
   const ks=[];for(const x of(it.mainStats||[]))ks.push(x.k);const sk=(it.subStats||[]).map(x=>x.k);if(new Set([...ks,...sk]).size<ks.length+sk.length)dupMain++;
   if(sk.length>GRAR[t].sub)over++;if(sk.length<GRAR[t].sub)lowRar++;sub[t]++;
   for(const x of(it.subStats||[]))if(['accuracy','critResist'].includes(x.k))o.deadStat=(o.deadStat||0)+1;
   o.cnt[sl]=(o.cnt[sl]||0)+1;levels[it.lv]=1}
  o.dupMain=dupMain;o.over=over;o.lowRar=lowRar;o.lvKeys=Object.keys(levels).length;o.tierOpen=TIER_OPEN;o.lvOpen=LV_OPEN;_p.lv=_ol;return o});
 console.log(JSON.stringify(B));
 ok(B.dupMain===0,'không trùng khóa giữa dòng chính và phụ (4000 món)');ok(B.over===0,'không vượt số dòng phụ theo phẩm');
 ok(!B.deadStat,'không sinh Chính Xác / Kháng Bạo Kích: '+(B.deadStat||0));
 ok(errs.filter(e=>!/404|Failed to load/.test(e)).length===0,'0 lỗi trang '+errs.slice(0,3));
 console.log(fails?'KẾT QUẢ: '+fails+' LỖI':'KẾT QUẢ: ĐẠT');await r.b.close();process.exit(fails?1:0)})();
