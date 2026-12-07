// Prompt 02: dữ liệu trang bị (7 phẩm, 13 mốc, 54 vũ khí), nâng mốc giữ hình, phẩm 6–7 khóa, save/reload
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
(async()=>{const r=await L.open(path.join(ROOT,'game'),{w:956,h:440});const {pg,errs}=r;await pg.waitForTimeout(1200);
 const A=await ev(pg,()=>{const o={};o.val=eqValidate();o.ms=EQ_MILESTONES.join(',');o.rar=EQ_RAR.map(x=>x.open);
  o.w={n:EQ_WEAPONS.length,sects:[...new Set(EQ_WEAPONS.map(w=>w.sect))].length,hidden:EQ_WEAPONS.some(w=>/cauhon|bachcot/.test(w.sect))};
  o.mid=eqWeaponAt('maoson',45).id;o.mid2=eqWeaponAt('maoson',165).id;
  const it=makeItem(1,3,60);it.forge=4;const before=JSON.stringify([it.tier,it.subStats,it.mainStats,it.forge]);const m0=eqMeta(it);
  const up=eqUpgradeLevel(it,75);o.upKeep=up&&JSON.stringify([up.tier,up.subStats,up.mainStats,up.forge])===before&&up.appearanceId===m0.appearanceId&&up.lv===75&&up.id===it.id&&it.lv===60;
  o.upBad=eqUpgradeLevel(it,70)===null&&eqUpgradeLevel(it,30)===null;
  o.cnt=eqSetCount([it,up]);o.tt=[eqTrantaMax('vk','attack'),eqTrantaMax('phu','support'),eqTrantaMax('ao','attack'),eqTrantaMax('vk','support')].join('');
  o.lock=[eqRarOpen(5),eqRarOpen(6),eqRarOpen(7)];let hi=0;for(let i=0;i<4000;i++){const x=makeItem(1,7,90);if(x.tier>4)hi++}o.hi=hi;
  o.pool=Object.fromEntries(Object.keys(GSUB).map(s=>[s,eqSubPool(s,7).length+'/'+eqSubPool(s,5).length]));
  o.poolBad=Object.keys(GSUB).some(s=>eqSubPool(s,7).some(k=>k==='accuracy'||k==='critResist'||!(k in GSTAT)));
  return o});
 ok(A.val.length===0,'eqValidate: '+JSON.stringify(A.val));ok(A.ms==='1,15,30,45,60,75,90,105,120,135,150,165,180','13 mốc '+A.ms);
 ok(A.rar.join('')==='1111100','phẩm 1–5 mở, 6–7 khóa');ok(A.w.n===54&&A.w.sects===6&&!A.w.hidden,'54 vũ khí, 6 phái, không phái ẩn');
 ok(A.mid==='maoson.w30'&&A.mid2==='maoson.w150','mốc giữa dùng lại vũ khí mốc gốc');ok(A.upKeep,'nâng mốc giữ id/hình/phẩm/dòng/cường hóa');ok(A.upBad,'mốc sai bị từ chối');
 ok(A.tt==='1100','Trấn Tà: vũ khí 1 tấn công, hộ phù 1 hỗ trợ, ô khác 0');ok(A.lock.join()==='true,false,false','eqRarOpen');ok(A.hi===0,'makeItem không rơi phẩm 6–7 (0/4000)');
 ok(!A.poolBad,'bể mở rộng chỉ khóa hợp lệ '+JSON.stringify(A.pool));
 // lưu/tải lại
 await pg.reload();await pg.waitForTimeout(1500);
 const B=await ev(pg,()=>({n:EQ_WEAPONS.length,v:eqValidate().length,mig:TDST.STAT_MIG_ON()}));ok(B.n===54&&B.v===0&&B.mig===true,'sau tải lại: dữ liệu giữ, migration bật');
 const real=errs.filter(e=>!/404|Failed to load resource|gpuTip/.test(e));ok(real.length===0,'0 lỗi trang '+real.slice(0,2));
 await r.b.close();console.log(fails?'FAILED '+fails:'ALL OK');process.exit(fails?1:0)})();
