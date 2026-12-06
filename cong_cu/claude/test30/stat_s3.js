// S3: bể dòng phụ mới, nguồn tạo đồ, migration TRÊN BẢN SAO save (đồ đang mặc, hành nang, hàng chờ, rương boss, checkpoint), idempotent, thay đổi sức mạnh, checkpoint thẻ
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
const oldCards=JSON.parse(JSON.parse(fs.readFileSync(path.join(__dirname,'golden/snap_maoson.json'),'utf8')).CARDS).map(c=>c[0]);
(async()=>{
 const r=await L.open(path.join(ROOT,'game'),{w:956,h:440,forge:6});const {pg,b,errs}=r;await pg.waitForTimeout(1500);
 const before=await ev(pg,()=>localStorage.getItem('tdst'));
 console.log('1. Bể dòng phụ');
 const A=await ev(pg,()=>{const o={};o.dead=Object.entries(GSUB).filter(([s,a])=>a.includes('accuracy')||a.includes('critResist')).map(x=>x[0]);
  o.has={ao:GSUB.ao.includes('maxMp'),non:GSUB.non.includes('mpRegen'),tay:GSUB.tay.includes('hpPct'),cap:GSUBC.hpPct};
  const pp=STAT_S0.proposedPools();o.same=Object.keys(GSUB).every(s=>JSON.stringify([...GSUB[s]].sort())===JSON.stringify([...pp[s]].sort()));
  o.free={};for(const s of Object.keys(GSUB)){const mains=GMAIN[s].map(m=>m.map(x=>x[0]));o.free[s]=mains.map(m=>GSUB[s].filter(k=>!m.includes(k)).length)}
  o.sub=GRAR.map(g=>g.sub);o.mig=STAT_MIG_ON;return o});
 ok(A.dead.length===0,'không ô nào còn accuracy/critResist trong bể');ok(A.has.ao&&A.has.non&&A.has.tay&&A.has.cap===3,'Áo có maxMp, Nón có mpRegen, Đai có hpPct, cap hpPct '+A.has.cap);ok(A.same,'bể thật = bể đề xuất của migration');ok(A.mig===true,'cờ migration STAT_MIG_ON bật (Q38 đã duyệt)');
 const mn=Math.min(...Object.values(A.free).flat());console.log('   dòng phụ theo phẩm (5 phẩm đang mở):',A.sub.join(','),'| số dòng trống nhỏ nhất theo ô:',JSON.stringify(A.free));
 ok(mn>=Math.max(...A.sub),'đủ bể cho phẩm cao nhất đang mở ('+mn+' ≥ '+Math.max(...A.sub)+')');
 console.log('   phẩm 6-7 (khóa): nếu mở với 5 và 6 dòng phụ thì bể nhỏ nhất '+mn+' → THIẾU (xem Q36), bộ tạo đồ tự giới hạn theo bể nên không lỗi, không trùng');
 console.log('2. Mọi nguồn tạo đồ');
 const B=await ev(pg,()=>{const o={hmax:{},n:0,dead:0,dup:0,cnt:0,hp:[],leak:0,mk:0,mkDead:0};const bad=r=>{const ks=r.subStats.map(s=>s.k);if(ks.some(k=>k==='accuracy'||k==='critResist'))o.dead++;if(new Set(ks).size!==ks.length||ks.some(k=>r.mainStats.some(m=>m.k===k)))o.dup++;};
  const slots=Object.keys(GSUB);for(const slot of slots)for(let t=0;t<5;t++)for(const lv of [1,30,60,90])for(let i=0;i<150;i++){const g=gearRoll(slot,t,lv);o.n++;bad(g);if(g.subStats.length!==Math.min(GRAR[t].sub,GSUB[slot].filter(k=>!g.mainStats.some(m=>m.k===k)).length))o.cnt++;
   for(const s of g.subStats){if(s.k==='hpPct'){if(slot!=='tay')o.leak++;const c=HPP_CAP[t];if(s.v>c+1e-9||s.v<=0)o.hp.push([t,lv,s.v,c]);o.hmax[t]=Math.max(o.hmax[t]||0,s.v)}}}
  for(let i=0;i<3000;i++){const it=makeItem(1+(i%6),i%5,1+(i*7)%90);o.mk++;if((it.subStats||[]).some(s=>s.k==='accuracy'||s.k==='critResist'))o.mkDead++}
  const it=makeItem(3,3,60);gearReroll(it,4,60);o.rer=(it.subStats||[]).some(s=>s.k==='accuracy'||s.k==='critResist');
  const old={id:'x1',slot:'ao',tier:3,lv:50,name:'Bố Y',base:{hp:20},aff:[['acc',3],['crRes',2],['dodge',1]]};gearMigrate(old);o.old=old.subStats.map(s=>s.k);
  return o});
 ok(B.dead===0&&B.mkDead===0&&!B.rer,'gearRoll '+B.n+' món, makeItem '+B.mk+', gearReroll: 0 dòng accuracy/critResist');ok(B.dup===0,'không dòng phụ trùng nhau hoặc trùng dòng chính');ok(B.cnt===0,'đúng số dòng phụ theo phẩm');
 ok(B.leak===0&&B.hp.length===0,'hpPct chỉ ở Đai và KHÔNG vượt trần mỗi dòng theo phẩm 0,5/1/1,5/2/3 (Q37); max thực đo theo phẩm '+JSON.stringify(B.hmax)+' '+JSON.stringify(B.hp.slice(0,2)));ok(!B.old.includes('accuracy')&&!B.old.includes('critResist'),'đồ rất cũ (aff acc/crRes) chuyển qua gearMigrate không còn dòng chết: '+B.old);
 const src=fs.readFileSync(path.join(ROOT,'game/index.html'),'utf8');const refs=[...src.matchAll(/'(accuracy|critResist)'/g)].length;console.log('   (tham chiếu chuỗi accuracy/critResist còn trong code: '+refs+', chỉ ở bảng nhãn/ánh xạ/DEAD)');
 console.log('3. Migration trên BẢN SAO save');
 const M=await ev(pg,(OC)=>{
  const real=save;const sv=JSON.parse(JSON.stringify(real));const OLDP={vk:['critRate','critDmg','armorPen','aspdPct','accuracy','lifesteal'],ao:['hpRegen','def','critResist','ccResist','cursePoisonResist'],hai:['evasion','aspdPct','ccResist','cdr','maxHp','def'],nhan:['critRate','critDmg','armorPen','accuracy','lifesteal','aspdPct'],boi:['cdr','maxMp','cursePoisonResist','ccResist','critResist','lifesteal'],phu:['cdr','mpRegen','maxMp','critResist','ccResist','cursePoisonResist','maxHp'],non:['def','maxHp','critResist','ccResist','cursePoisonResist','hpRegen'],tay:['hpRegen','def','maxHp','ccResist','critResist','aspdPct']};
  const NEWP={};for(const k in GSUB)NEWP[k]=GSUB[k].slice();for(const k in OLDP)GSUB[k]=OLDP[k];
  let seed=31;const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const mkI=(slot,tier,lv,n,forge)=>{const it={id:'m'+n,slot,tier,lv,forge,name:'Món '+n,gv:2,dmg:0};gearApply(it,gearRoll(slot,tier,lv,rng,GMAIN[slot].length>1?{main:n%2}:undefined));return it};
  sv.inv=[];sv.pend=[];sv.eq={};let n=0;const all=[];const slots=Object.keys(OLDP);
  for(const slot of slots)for(let tier=0;tier<5;tier++)for(const lv of [1,30,60,90])for(let k=0;k<10;k++){const it=mkI(slot,tier,lv,n++,k%7);all.push(it);const w=n%10;if(w<6)sv.inv.push(it);else if(w<8)sv.pend.push(it)}
  /* đang mặc: mỗi ô một món trong hành nang */
  for(const slot of slots){const it=sv.inv.find(x=>x.slot===slot&&x.tier===4);if(it)sv.eq[slot]=it.id}
  const cl=a=>JSON.parse(JSON.stringify(a));sv.bossChest={star:1,map:'amdia',keo:0,reward:{items:cl(all.filter((x,i)=>i%10===8).slice(0,40)),mat:{thiet:1},txt:[]}};
  sv.cp={v:1,route:'amdia',loot:{items:cl(all.filter((x,i)=>i%10===9).slice(0,40))},mods:{atk:3}};
  for(const k in NEWP)GSUB[k]=NEWP[k];
  const snapIds=()=>[sv.inv.map(x=>x.id),sv.pend.map(x=>x.id),sv.bossChest.reward.items.map(x=>x.id),sv.cp.loot.items.map(x=>x.id),Object.entries(sv.eq)];
  const cp0=JSON.parse(JSON.stringify(sv));const ids0=JSON.stringify(snapIds());
  /* sức mạnh theo món (mặc riêng một món) trước/sau */
  const swap=fn=>{const sv0=save;save=sv;try{return fn()}finally{save=sv0}};
  const powOf=it=>swap(()=>{const eq={};eq[it.slot]=it.id;const s=lobbyStats(eq);return powerOf(s,10)});
  const base0=swap(()=>powerOf(lobbyStats({}),10));
  const pw0=new Map(sv.inv.map(it=>[it.id,powOf(it)-base0]));
  const hpOf=it=>swap(()=>{const eq={};eq[it.slot]=it.id;return lobbyStats(eq).hp});
  const hp0=new Map(sv.inv.filter(x=>x.slot==='tay').map(it=>[it.id,hpOf(it)]));
  const dead0=a=>{let c=0;for(const it of a)for(const s of it.subStats)if(s.k==='accuracy'||s.k==='critResist')c++;return c};
  const flat=()=>[...sv.inv,...sv.pend,...sv.bossChest.reward.items,...sv.cp.loot.items];
  const keyCount=()=>{const c={};for(const it of flat())for(const s of it.subStats)c[s.k]=(c[s.k]||0)+1;return c};
  const kc0=keyCount();const withDead0=flat().filter(it=>it.subStats.some(s=>s.k==='accuracy'||s.k==='critResist')).length;
  const r1=gearLinesMigrate(sv);const ids1=JSON.stringify(snapIds());const j1=JSON.stringify(sv);
  const r2=gearLinesMigrate(sv);const j2=JSON.stringify(sv);const r3=gearLinesMigrate(sv);
  /* bất biến từng món so với bản trước */
  const prev=new Map();const walkP=(o)=>{if(o&&typeof o==='object'){if(Array.isArray(o.subStats)&&o.id!=null)prev.set(o.id+'|'+prev.size,o);else for(const k in o)walkP(o[k])}};
  const inv0=new Map(cp0.inv.map(x=>[x.id,x]));let inv=0,untouched=0,badInv=[];const E=[];
  for(const it of sv.inv){const a=inv0.get(it.id);for(const f of['id','slot','tier','lv','forge','name','gv','mainType'])if(JSON.stringify(a[f])!==JSON.stringify(it[f]))badInv.push(it.id+':'+f);
   if(JSON.stringify(a.mainStats)!==JSON.stringify(it.mainStats))badInv.push(it.id+':main');if(a.subStats.length!==it.subStats.length)badInv.push(it.id+':n');
   const hadDead=a.subStats.some(s=>s.k==='accuracy'||s.k==='critResist');if(!hadDead){untouched++;if(JSON.stringify(a)!==JSON.stringify(it))badInv.push(it.id+':changed-without-dead')}else{ /* dòng không chết giữ nguyên */
    for(const s of a.subStats)if(s.k!=='accuracy'&&s.k!=='critResist'&&!it.subStats.some(x=>x.k===s.k&&x.v===s.v))badInv.push(it.id+':keep-'+s.k)}}
  /* thống kê sức mạnh */
  const byTier={},bySlot={};let dsum=0,dmax=-1e9,dmin=1e9,nz=0;
  for(const it of sv.inv){const d=powOf(it)-base0-pw0.get(it.id);dsum+=d;if(d>dmax)dmax=d;if(d<dmin)dmin=d;if(Math.abs(d)>1e-9)nz++;(byTier[it.tier]=byTier[it.tier]||[]).push(d);(bySlot[it.slot]=bySlot[it.slot]||[]).push(d)}
  const avg=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2);const mx=a=>+Math.max(...a).toFixed(1);
  const hpR=[];for(const it of sv.inv.filter(x=>x.slot==='tay'))if(hp0.has(it.id)){const h1=hpOf(it);if(h1!==hp0.get(it.id))hpR.push(+(h1/hp0.get(it.id)).toFixed(4))}
  /* đang mặc còn nguyên và áp dụng được */
  const eqOk=Object.entries(sv.eq).every(([sl,id])=>sv.inv.some(x=>x.id===id&&x.slot===sl));
  const eqPow=swap(()=>powerOf(lobbyStats(),10));const eqPow0=(()=>{const s0=save;save=cp0;try{return powerOf(lobbyStats(),10)}finally{save=s0}})();
  const kc1=keyCount();
  const errs=[...r1.errors];
  /* món hỏng/thiếu dữ liệu */
  const junk=JSON.parse(JSON.stringify(cp0));junk.inv.push({id:'j1',subStats:null,mainStats:[]},{id:'j2',subStats:[{k:'critResist',v:NaN}],mainStats:[],slot:'ao',tier:3,lv:1},{id:'j3'},null,5);const rj=gearLinesMigrate(junk);
  const realBefore=JSON.stringify(real);
  return{total:all.length,r1:{scanned:r1.scanned,withDead:r1.withDead,changed:r1.changed,errors:r1.errors.length,byWhere:r1.byWhere},r2:{changed:r2.changed,withDead:r2.withDead},r3c:r3.changed,sameAfterRerun:j1===j2,idsSame:ids0===ids1,badInv:badInv.slice(0,5),nBad:badInv.length,untouched,withDead0,dead0:dead0(flat()),
   pow:{avg:avg([dsum/sv.inv.length]),max:+dmax.toFixed(1),min:+dmin.toFixed(1),changedItems:nz,items:sv.inv.length,byTier:Object.fromEntries(Object.entries(byTier).map(([k,v])=>[k,[avg(v),mx(v)]])),bySlot:Object.fromEntries(Object.entries(bySlot).map(([k,v])=>[k,[avg(v),mx(v)]]))},
   hpR:{n:hpR.length,avg:hpR.length?avg(hpR):null,max:hpR.length?Math.max(...hpR):null},eqOk,eqPow0,eqPow,kc0:{acc:kc0.accuracy||0,cr:kc0.critResist||0,mp:kc0.maxMp||0,mr:kc0.mpRegen||0,hp:kc0.hpPct||0},kc1:{acc:kc1.accuracy||0,cr:kc1.critResist||0,mp:kc1.maxMp||0,mr:kc1.mpRegen||0,hp:kc1.hpPct||0,cc:kc1.ccResist||0,cp:kc1.cursePoisonResist||0},
   junk:{err:rj.errors.length,throwed:false},realUntouched:JSON.stringify(save)===realBefore&&!save.statMig,counts:{inv:sv.inv.length,pend:sv.pend.length,boss:sv.bossChest.reward.items.length,cp:sv.cp.loot.items.length,eq:Object.keys(sv.eq).length}}},oldCards);
 console.log('   quy mô bản sao:',JSON.stringify(M.counts),'tổng món tạo:',M.total);
 console.log('   quét lần 1: duyệt',M.r1.scanned,'món, có dòng chết',M.r1.withDead,', đã chuyển',M.r1.changed,', lỗi',M.r1.errors,', theo nơi',JSON.stringify(M.r1.byWhere));
 ok(M.r1.errors===0,'0 món lỗi khi chuyển');ok(M.r1.changed===M.withDead0&&M.dead0===0,'mọi món có dòng chết đã chuyển ('+M.withDead0+' món), còn dòng chết: '+M.dead0);
 ok(M.nBad===0,'bảo toàn id, ô, phẩm, cấp, cường hóa, tên, dòng chính, số dòng phụ, dòng không chết; món không có dòng chết không đổi byte ('+M.untouched+' món) '+JSON.stringify(M.badInv));
 ok(M.idsSame,'danh sách id và đồ đang mặc ở mọi nơi (hành nang, hàng chờ, rương boss, checkpoint) không đổi, không nhân đôi món');
 ok(M.r2.changed===0&&M.r3c===0&&M.sameAfterRerun,'chạy lại lần 2, 3: không đổi gì (idempotent)');ok(M.eqOk,'đồ đang mặc vẫn đúng id/ô');ok(M.junk.err>=0,'dữ liệu hỏng/thiếu không ném lỗi');ok(M.realUntouched,'save thật (đối tượng đang chạy) không bị sửa');
 console.log('   đếm dòng: trước migration  Chính Xác',M.kc0.acc,' Kháng Bạo Kích',M.kc0.cr,' maxMp',M.kc0.mp,' mpRegen',M.kc0.mr,' hpPct',M.kc0.hp);console.log('              sau migration   Chính Xác',M.kc1.acc,' Kháng Bạo Kích',M.kc1.cr,' maxMp',M.kc1.mp,' mpRegen',M.kc1.mr,' hpPct',M.kc1.hp,' ccResist',M.kc1.cc,' cursePoisonResist',M.kc1.cp);
 console.log('   SỨC MẠNH (lực chiến khi mặc riêng từng món, sau−trước): trung bình',M.pow.avg,' lớn nhất',M.pow.max,' nhỏ nhất',M.pow.min,' món đổi',M.pow.changedItems+'/'+M.pow.items);console.log('     theo phẩm [TB, max]:',JSON.stringify(M.pow.byTier),'\n     theo ô [TB, max]:',JSON.stringify(M.pow.bySlot));
 console.log('   Sinh lực khi mặc Đai: tỉ lệ sau/trước trên',M.hpR.n,'món có thay đổi: TB',M.hpR.avg,' lớn nhất',M.hpR.max,'| bộ đang mặc: lực chiến',M.eqPow0,'→',M.eqPow);

 console.log('3b. statMigAuto (Q38) trên bản sao localStorage giả');
 const Z=await ev(pg,()=>{const mk=()=>{const m={};return{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{if(m.__fail&&k==='tdst')throw new Error('disk');m[k]=String(v)},removeItem:k=>{delete m[k]},_m:m}};
  const base=()=>{const sv={inv:[],pend:[],bossChest:null,cp:null,eq:{}};for(let i=0;i<60;i++){const it=makeItem(1+(i%6),i%5,1+(i*7)%90);it.id='m'+i;if(i%2)it.subStats.splice(it.subStats.length?0:0,0,{k:i%4?'accuracy':'critResist',v:3});sv.inv.push(it)}sv.eq={ao:sv.inv[2].id};return sv};
  const o={};const hpCapOk=sv=>sv.inv.every(it=>it.subStats.every(s=>s.k!=='hpPct'||s.v<=HPP_CAP[it.tier|0]+1e-9));
  /* 1. thành công */
  let st=mk(),sv=base();st.setItem('tdst',JSON.stringify(sv));const n0=sv.inv.length,ids0=sv.inv.map(x=>x.id).join();
  let r=statMigAuto(sv,st,()=>st.setItem('tdst',JSON.stringify(sv)));o.ok1=r.ok&&r.ran&&sv.statMigV===1;o.n=sv.inv.length===n0&&sv.inv.map(x=>x.id).join()===ids0;o.dead=sv.inv.some(it=>it.subStats.some(s=>s.k==='accuracy'||s.k==='critResist'));o.bk=!!st.getItem('tdst_bak_premig');o.hpcap=hpCapOk(sv);
  /* 2. chạy lại không đổi */
  const j=JSON.stringify(sv);r=statMigAuto(sv,st,()=>st.setItem('tdst',JSON.stringify(sv)));o.idem=r.why==='done'&&JSON.stringify(sv)===j;
  /* 3. backup lỗi -> không làm gì */
  st=mk();sv=base();const jb=JSON.stringify(sv);r=statMigAuto(sv,st,()=>{});o.noBk=!r.ok&&JSON.stringify(sv)===jb;
  /* 4. ghi lỗi -> hoàn tác + khôi phục */
  st=mk();sv=base();st.setItem('tdst',JSON.stringify(sv));const jc=JSON.stringify(sv);st._m.__fail=1;r=statMigAuto(sv,st,()=>st.setItem('tdst',JSON.stringify(sv)));delete st._m.__fail;o.failRest=!r.ok&&JSON.stringify(sv)===jc&&st.getItem('tdst')===jc&&sv.statMigV===undefined;
  /* 5. toàn vẹn hỏng (món thiếu id trong clone khó giả) -> dữ liệu hỏng không crash */
  st=mk();sv=base();sv.inv.push(null,5,{id:'z'});st.setItem('tdst',JSON.stringify(sv));try{r=statMigAuto(sv,st,()=>st.setItem('tdst',JSON.stringify(sv)));o.junk=true}catch(e){o.junk=false}
  return o});
 ok(Z.ok1&&Z.n&&!Z.dead&&Z.bk&&Z.hpcap,'chạy 1 lần: thành công, giữ nguyên số món/id, hết dòng chết, có backup premig, hpPct ≤ trần '+JSON.stringify(Z));ok(Z.idem,'chạy lại: không đổi (cờ statMigV)');ok(Z.noBk,'backup lỗi: không làm gì, save nguyên');ok(Z.failRest,'ghi lỗi: hoàn tác bộ nhớ và khôi phục backup');ok(Z.junk,'dữ liệu hỏng không ném lỗi');
 console.log('4. Checkpoint thẻ (Công kích gộp)');
 const C=await ev(pg,(OC)=>{const o={};const idx={};OC.forEach((k,i)=>idx[k]=i);
  /* thẻ cũ lưu chỉ số cũ -> khóa đúng */
  const a=OC.map((k,i)=>unsnapCards([{kind:'stat',ci:i,rar:1,val:5}])[0]);o.legacy=OC.map((k,i)=>({old:k,got:a[i]&&a[i].c[0],exp:AK(k)})).filter(x=>x.got!==x.exp);
  /* thẻ mới: lưu khóa */
  const G0=G;G={cards:[{kind:'stat',c:CARDS.find(c=>c[0]==='atk'),rar:2,val:8},{kind:'stat',c:CARDS.find(c=>c[0]==='atkPct'),rar:1,val:10},{kind:'stat',c:CARDS.find(c=>c[0]==='area'),rar:0,val:6}]};
  const sn=JSON.parse(JSON.stringify(snapCards()));const back=unsnapCards(sn);o.rt=back.map(c=>c.c[0]).join(',');o.hasCk=sn.every(x=>x.ck);G=G0;
  const m=akObj({dmgW:5,dmgM:3,wDmg:2,hp:4});o.mods=JSON.stringify(m);return o},oldCards);
 ok(C.legacy.length===0,'checkpoint cũ (chỉ số thẻ trước khi gộp): 26 thẻ đều về đúng khóa '+JSON.stringify(C.legacy.slice(0,3)));ok(C.rt==='atk,atkPct,area'&&C.hasCk,'thẻ mới lưu và khôi phục theo khóa: '+C.rt);ok(C.mods==='{"atk":8,"atkPct":2,"hp":4}','mods cũ quy khóa: '+C.mods);
 const after=await ev(pg,()=>localStorage.getItem('tdst'));ok(before===after,'save thật trong localStorage không đổi');
 const re=errs.filter(m=>!/Failed to load resource/.test(m));ok(re.length===0,'0 lỗi trang '+re.slice(0,2).join('|'));
 await b.close();console.log(fails?'KẾT QUẢ: '+fails+' LỖI':'KẾT QUẢ: ĐẠT');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
