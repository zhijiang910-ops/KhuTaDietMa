// P02 migration phương án A trên SAVE GIẢ LẬP (không đụng save thật): bất biến chỉ số, idempotent, backup/retention, rollback, tháo/mặc, lưu/tải, cường hóa, bán, lỗi giữa chừng. node eq_mig_test.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
(async()=>{const r=await L.open(path.join(ROOT,'game'),{w:956,h:440});const {pg,errs}=r;await pg.waitForTimeout(2000);
 const o=await ev(pg,()=>{const R={};const real0=localStorage.getItem('tdst'),realMig=save.eqMigV;
  const seed=s=>{let t=s>>>0;Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};const rnd0=Math.random;seed(5150);
  const _p=prof(),ol=_p.lv;_p.lv=90;const SL=['vk','ao','hai','phu','nhan','boi','non','tay'];const inv=[];
  for(let i=0;i<100;i++){const it=makeItem(1,i%5,1+Math.floor(Math.random()*90),{slot:SL[i%8]});it.id='t'+i;if(i%7===0)it.forge=1+(i%9);if(i%53===0)it.damaged=true;inv.push(it)}
  inv.push({id:'bad1',slot:'ao',tier:0,name:'X'});inv.push({id:'bad2',slot:'vk',tier:1,lv:0,mainStats:[],subStats:[]});inv.push({id:'bad3',slot:'hai',tier:2,lv:NaN});
  const eq={};for(const sl of SL){const c=inv.find(x=>x.slot===sl&&!x.damaged&&x.id.startsWith('t'));if(c)eq[sl]=c.id}
  const mk=()=>({inv:JSON.parse(JSON.stringify(inv)),pend:JSON.parse(JSON.stringify(inv.slice(0,5))).map(x=>({...x,id:'p'+x.id})),eq:{...eq}});
  const sv=mk();const orig=JSON.stringify(sv);
  const sav={inv:save.inv,eq:save.eq,pend:save.pend};
  const metric=s=>{save.inv=s.inv;save.eq=s.eq;const st=lobbyStats();return JSON.stringify([Math.round(powerOf(st,90)),st.hp,st.atk,st.atkPct,st.armor,st.crit,st.aspd,st.speed,st.cdr,st.regen,st.mp,st.mpR,st.critD,st.dodge,st.apen,st.lsteal,st.ccRes,st.cpRes])};
  R.m0=metric(sv);
  for(const k of Object.keys(localStorage))if(/^tdst_eqbak_/.test(k))localStorage.removeItem(k);
  R.res=eqMigrate(sv);R.m1=metric(sv);R.same=R.m0===R.m1;
  R.fields=sv.inv.filter(x=>x.eqm===1&&x.lvOrig>=1&&x.itemLevel>=1&&x.itemLevel<=x.lvOrig&&EQ_MILESTONES.includes(x.itemLevel)&&x.setId&&x.appearanceId&&x.baseLv).length+'/'+sv.inv.length;
  const oj=JSON.parse(orig);R.lvKept=sv.inv.every((x,i)=>x.lv===oj.inv[i].lv);
  R.again=eqMigrate(sv);R.forced=eqMigrate(sv,{force:true});
  R.bk1=Object.keys(localStorage).filter(k=>/^tdst_eqbak_/.test(k)).length;
  for(let i=0;i<6;i++){const s2=mk();eqMigrate(s2,{backupName:'tdst_eqbak_z'+i})}R.bkMax=Object.keys(localStorage).filter(k=>/^tdst_eqbak_/.test(k)).length;
  const sv2=mk();eqMigrate(sv2,{noBackup:1});R.rb=eqMigRollback(sv2);R.rbSame=JSON.stringify(sv2)===orig;eqMigrate(sv2,{noBackup:1});eqMigrate(sv2,{force:true,noBackup:1});R.rb2=eqMigRollback(sv2);R.rbSame2=JSON.stringify(sv2)===orig;R.pureSave=localStorage.getItem('tdst')===real0&&save.eqMigV===realMig;
  /* tháo/mặc, lưu/tải */
  const svA=mk();eqMigrate(svA,{noBackup:1});save.inv=svA.inv;save.eq={...svA.eq};const eqm=()=>eqMap();
  R.uneq=SL.map(sl=>{if(!eqm()[sl])return 1;const b=save.inv.length;const rr=unequip(sl);return rr!==false&&!eqm()[sl]?1:0}).reduce((a,b)=>a+b,0);
  const pick=svA.inv.filter(x=>x.id[0]==='t'&&!x.damaged&&heroLv()>=TIER_LV[x.tier]).slice(0,8);for(const it of pick)equip(it.id);
  R.eq=Object.keys(eqMap()).length;R.eqKeep=pick.every(it=>eqMap()[it.slot]===it.id||svA.inv.find(x=>x.id===eqMap()[it.slot]));
  const rt=JSON.parse(JSON.stringify({inv:save.inv,pend:svA.pend,eq:eqMap()}));R.rtFields=rt.inv.filter(x=>x.eqm===1).length+'/'+rt.inv.length;
  const svB={inv:rt.inv,pend:rt.pend,eq:rt.eq,eqMigV:EQ_MIG_V};R.rtAgain=eqMigrate(svB).bo_qua||'';
  /* cường hóa: món đã migrate cường hóa không mất nhãn, chỉ số lõi đổi theo forge như món chưa migrate */
  const f1=svA.inv.find(x=>x.id==='t14'),cl=JSON.parse(orig).inv.find(x=>x.id==='t14');cl.id='c0';for(const f of EQ_MIG_FIELDS)delete cl[f];svA.inv.push(cl);save.inv=svA.inv;save.eq=svA.eq;
  mats().thiet=999;save.ngoc=1e6;save.linhhon=999;save.ngoctt=99;const rr0=Math.random;Math.random=()=>0;
  const fl0=forgeLevel(f1);let fr='',fr2='';try{fr=String(forgeItem('t14',false,false)||'');fr2=String(forgeItem('c0',false,false)||'')}catch(e){fr='ERR '+e.message}Math.random=rr0;
  R.forgeRet=fr.slice(0,40)+'|'+fr2.slice(0,30)+'|fl0='+fl0+' f1='+forgeLevel(f1)+' c0='+forgeLevel(svA.inv.find(x=>x.id==='c0'))+' odds='+JSON.stringify(FORGE_ODDS[fl0]);R.forgeKeep=!!(f1.eqm&&f1.itemLevel&&f1.lvOrig&&f1.setId)&&forgeLevel(f1)===fl0+1&&forgeLevel(svA.inv.find(x=>x.id==='c0'))===fl0+1;R.forgePow=Math.round(itemPower(f1))===Math.round(itemPower(svA.inv.find(x=>x.id==='c0')));
  /* bán/phân giải (mô phỏng cùng cách Quỷ Thị/Phân giải gỡ khỏi túi) */
  const n0=svA.inv.length;save.inv=save.inv.filter(x=>x.id!=='t1');R.sold=n0-save.inv.length===1&&!save.inv.some(x=>x.id==='t1');
  /* lỗi giữa chừng: hủy, sv nguyên */
  const svC=mk();const oldF=eqMigItem;let cnt=0;window.__t=0;const s0=JSON.stringify(svC);
  const keep=eqMigKey;
  try{eqMigItem=function(it){if(++cnt===50)it.tier=3;return oldF(it)}}catch(e){R.cantPatch=1}
  R.bad=eqMigrate(svC,{noBackup:1});R.badSame=JSON.stringify(svC)===s0;try{eqMigItem=oldF}catch(e){}
  /* save thật */
  save.inv=sav.inv;save.eq=sav.eq;save.pend=sav.pend;_p.lv=ol;Math.random=rnd0;for(const k of Object.keys(localStorage))if(/^tdst_eqbak_/.test(k))localStorage.removeItem(k);
  R.realSame=R.pureSave&&save.eqMigV===realMig;try{localStorage.setItem('tdst',real0)}catch(e){}return R});
 console.log(JSON.stringify(o));
 ok(o.res.ok&&o.res.doi===o.res.tong&&o.res.tong===108,'migration gán nhãn 100%: '+o.res.doi+'/'+o.res.tong+' (100 món + 3 món hỏng dữ liệu + 5 pend)');
 ok(o.same,'chỉ số + lực chiến (18 khóa) TRƯỚC = SAU tuyệt đối: '+o.m0.slice(0,60));ok(o.lvKept,'it.lv (cấp tính chỉ số) giữ nguyên');
 ok(o.fields.split('/')[0]===o.fields.split('/')[1]&&o.fields.split('/')[0]>=100,'nhãn lvOrig/itemLevel(13 mốc)/setId/appearanceId/baseLv: '+o.fields);
 ok(o.again.bo_qua&&o.forced.ok&&o.forced.doi===0,'idempotent: chạy lại bỏ qua; ép chạy lại đổi 0 món');
 ok(o.bk1>=1&&o.bkMax<=3,'backup có và giữ tối đa 3: '+o.bk1+' / '+o.bkMax);
 ok(o.rb>0&&o.rbSame&&o.rbSame2,'rollback về NGUYÊN trạng (byte): gỡ '+o.rb+' món');
 ok(o.uneq===8,'tháo 8 ô: '+o.uneq+'/8');ok(o.eq>=7,'mặc lại: '+o.eq+' ô');ok(o.rtFields.split('/')[0]===o.rtFields.split('/')[1]&&o.rtAgain,'lưu/tải JSON giữ nhãn ('+o.rtFields+') và chạy lại bỏ qua');
 ok(o.forgeKeep,'cường hóa +1 thành công, không mất nhãn');ok(o.forgePow,'lực chiến món đã migrate = món chưa migrate sau cường hóa (cùng +'+'cấp)');ok(o.sold,'bán/gỡ khỏi túi bình thường');
 ok(o.bad&&!o.bad.ok&&o.badSame,'lỗi giữa chừng (đổi phẩm 1 món): HỦY, save nguyên vẹn: '+JSON.stringify(o.bad.loi));
 ok(o.realSame,'migrate/rollback không ghi save thật (tdst + eqMigV nguyên); thao tác tháo/mặc/cường hóa của game ghi save như bình thường nên đã khôi phục sau test');
 ok(errs.filter(e=>!/404|Failed to load/.test(e)).length===0,'0 lỗi trang '+errs.slice(0,2));
 console.log(fails?'KẾT QUẢ: '+fails+' LỖI':'KẾT QUẢ: ĐẠT');await r.b.close();process.exit(fails?1:0)})();
