// P03 Trấn Tà: family, tạo dòng, công thức hit/rawDmg/hurtPlayer/soulDrop, save cũ không tự cấp
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
(async()=>{
 const r=await L.open(path.join(ROOT,'game'),{w:956,h:440});const {pg,errs}=r;await pg.waitForTimeout(1500);
 await pg.evaluate(()=>TDST.newRun(false,1));await pg.waitForTimeout(2500);
 const A=await ev(pg,()=>{const o={};o.nofam=Object.keys(ET).filter(k=>k!=='coc'&&!monFam(k));o.badfam=Object.keys(MON_FAMILY).filter(k=>!ET[k]);
  const c={vk:0,phu:0,other:0,old:0};let n=0,t34={3:0,4:0},tot={3:0,4:0};
  for(let i=0;i<4000;i++){const sl=['vk','phu','ao','hai','boi','non','tay','nhan'][i%8],t=i%5,it=makeItem(1,t,60,{slot:sl});if(t>=3&&(sl==='vk'||sl==='phu')){const q=ttRoll(sl,t,Math.random);if(q)it.tt=q}if(it.tt){if(t<3)c.old++;if(sl==='vk'&&!['tt_truta','tt_trangquy','tt_tranhon','tt_dietyeu'].includes(it.tt.k))c.vk++;if(sl==='phu'&&!['tt_hodao','tt_nhiephon'].includes(it.tt.k))c.phu++;if(sl!=='vk'&&sl!=='phu')c.other++}
   if(sl==='vk'&&t>=3){tot[t]++;if(it.tt)t34[t]++}if(it.tt&&(it.subStats||[]).some(s=>s.k.startsWith('tt_')))c.old++}
  o.c=c;o.rate={3:t34[3]/tot[3],4:t34[4]/tot[4]};
  const old={id:'old1',slot:'vk',tier:4,lv:60,name:'Cũ',base:{dmgW:5},aff:[]};gearMigrate(old);o.oldTT=!!old.tt;return o});
 ok(A.nofam.length===0,'mọi quái (trừ cọc) có chủng loại: '+A.nofam);ok(A.badfam.length===0,'bảng không có khóa thừa: '+A.badfam);
 ok(A.c.old===0&&A.c.vk===0&&A.c.phu===0&&A.c.other===0,'dòng chỉ ở vũ khí/hộ phù, đúng loại, chỉ Địa/Thiên, không chen dòng phụ '+JSON.stringify(A.c));
 ok(Math.abs(A.rate[3]-0.3)<0.12&&Math.abs(A.rate[4]-0.6)<0.12,'tỉ lệ Địa 30%/Thiên 60%: '+JSON.stringify(A.rate));ok(!A.oldTT,'đồ cũ qua migration không tự có Trấn Tà');
 const B=await ev(pg,()=>{const o={};const mk=(k,v,slot)=>{const it=makeItem(1,4,60,{slot});it.tt={k,v};return it};
  const sv=save;const bk=JSON.stringify([sv.inv,sv.eq]);
  const setEq=its=>{save.inv=its;save.eq={};for(const it of its)save.eq[it.slot]=it.id;TTC=ttCalc()};
  const wq=mk('tt_trangquy',10,'vk');setEq([wq]);const quy={type:'can'},yeu={type:'toc'},coc={type:'coc'};
  o.m1=[ttMul(quy),ttMul(yeu),ttMul(coc)];
  const wt=mk('tt_truta',10,'vk');setEq([wt]);o.m2=[ttMul(quy),ttMul(yeu)];
  const wh=mk('tt_tranhon',10,'vk');setEq([wh]);o.m3=[ttMul({type:'tieu'}),ttMul({type:'cuongthi'}),ttMul({type:'quybun'}),ttMul({type:'can'})];
  const hd=mk('tt_hodao',50,'phu');setEq([hd]);o.hd=ttHodao();const ns=mk('tt_nhiephon',10,'phu');setEq([ns]);
  o.soul=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1].map(()=>ttSoul(1)).reduce((a,b)=>a+b,0);
  /* hit */
  setEq([]);const E=()=>{const e={type:'can',x:P.x+30,y:P.y,hp:1e6,mhp:1e6,armor:0,r:16,stun:0,flash:0,dead:false,kx:0,ky:0};return e};
  const dmg=(wp)=>{if(wp)setEq([wp]);else setEq([]);let s=0;const sc=Math.random;Math.random=()=>0.99;const e=E();hit(e,100,{src:'x'},P.x,P.y);Math.random=sc;return 1e6-e.hp};
  o.d0=dmg(null);o.d1=dmg(mk('tt_trangquy',10,'vk'));
  const e2=E();setEq([mk('tt_truta',10,'vk')]);const a=e2.hp;rawDmg(e2,100,1);o.raw=a-e2.hp;const e3=E();rawDmg(e3,100);o.raw0=1e6-e3.hp;
  save.inv=JSON.parse(bk)[0];save.eq=JSON.parse(bk)[1];TTC=ttCalc();return o});
 ok(Math.abs(B.m1[0]-1.1)<1e-9&&B.m1[1]===1&&B.m1[2]===1,'Trảm Quỷ chỉ cộng cho Quỷ, cọc ×1 '+B.m1);ok(B.m2[0]===1.1&&B.m2[1]===1.1,'Tru Tà cộng mọi chủng loại '+B.m2);
 ok(B.m3[0]===1.1&&B.m3[1]===1.1&&B.m3[2]===1.1&&B.m3[3]===1,'Trấn Hồn: Linh, Thi, Tà; không Quỷ '+B.m3);ok(Math.abs(B.hd-0.8)<1e-9,'Hộ Đạo kẹp 20% (50→20): '+B.hd);ok(B.soul===22,'Nhiếp Hồn +10%: 20 lần ×1 → 22 (cộng dồn phần lẻ) '+B.soul);
 ok(B.d0>0&&Math.abs(B.d1/B.d0-1.1)<0.02,'hit(): ×1,1 đúng một lần '+(B.d1/B.d0).toFixed(3));ok(Math.abs(B.raw/B.raw0-1.1)<1e-9,'rawDmg(tt=1) ×1,1, không cờ thì ×1: '+B.raw+'/'+B.raw0);
 const C=await ev(pg,()=>{const hp0=P.hp,t0=G.state;const S0=S.armor;const run=(hd,origin)=>{save.inv=[];save.eq={};if(hd){const it=makeItem(1,4,60,{slot:'phu'});it.tt={k:'tt_hodao',v:10};save.inv=[it];save.eq={phu:it.id}}TTC=ttCalc();P.hp=1e6;P.inv=0;P.hidden=0;P.transT=0;G.state='play';const e=Math;const rr=Math.random;Math.random=()=>0.01;const h=P.hp;hurtPlayer(100,null,origin);Math.random=rr;return h-P.hp};
  const o={a:run(0),b:run(1),c:run(1,'trap')};save.inv=[];save.eq={};TTC=ttCalc();P.hp=hp0;G.state=t0;return o});
 ok(C.a>0&&Math.abs(C.b/C.a-0.9)<0.01&&Math.abs(C.c/C.a-1)<0.01,'Hộ Đạo −10% chỉ với quái, bẫy giữ nguyên '+JSON.stringify(C));
 ok(errs.filter(x=>!/404/.test(x)).length===0,'0 lỗi trang (bỏ 404 ảnh đã xóa) '+errs.filter(x=>!/404/.test(x)).slice(0,2));await r.b.close();console.log(fails?'FAIL '+fails:'PASS');process.exit(fails?1:0)})();
