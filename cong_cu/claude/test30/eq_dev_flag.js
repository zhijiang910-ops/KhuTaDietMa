// DEV ?eq=p02: makeItem chỉ cho 13 mốc cấp (<=90: 1,15,30,45,60,75,90), gắn setId/appearanceId, KHÔNG ghi save; không cờ thì hệ cũ nguyên. node eq_dev_flag.js
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
const run=async flag=>{const r=await L.open(path.join(ROOT,'game'),{w:956,h:440});const {pg,errs}=r;await pg.goto('http://game.test/'+(flag?'?eq=p02':''));await pg.waitForTimeout(3500);
 const o=await pg.evaluate(()=>TDST.EV('('+(()=>{const _p=prof(),ol=_p.lv;_p.lv=90;const lvs={},sl={};let meta=0;for(let i=0;i<800;i++){const it=makeItem(1,i%5,1+(i%90),{slot:['vk','ao','hai','phu','nhan','boi','non','tay'][i%8]});lvs[it.lv]=1;if(it.setId&&it.appearanceId&&it.baseLv)meta++;if(!(it.mainStats&&it.mainStats.length))sl.bad=1}
  const mi=EQ_MILESTONES.slice(),v=eqValidate();const before=localStorage.getItem('tdst');persist();const after=localStorage.getItem('tdst');_p.lv=ol;return{ms:mi.length,ms90:mi.filter(m=>m<=90).length,val:JSON.stringify(v).slice(0,80),lvs:Object.keys(lvs).map(Number).sort((a,b)=>a-b),meta,bad:!!sl.bad,persisted:before!==after,on:typeof EQP_ON!=='undefined'&&EQP_ON}}).toString()+')')());
 const e=errs.filter(x=>!/404|Failed to load/.test(x));await r.b.close();return{o,e}};
(async()=>{const a=await run(true),b=await run(false);
 console.log(' cờ:',JSON.stringify(a.o));console.log(' không cờ:',JSON.stringify(b.o).slice(0,200));
 ok(a.o.ms===13&&a.o.ms90===7,'13 mốc P02, 7 mốc ≤ Lv90: '+a.o.ms+'/'+a.o.ms90);ok(a.o.val==='[]','eqValidate rỗng: '+a.o.val);
 ok(a.o.on&&a.o.lvs.every(l=>[1,15,30,45,60,75,90].includes(l)),'bật cờ: cấp chỉ nhận 13 mốc (≤90): '+a.o.lvs);ok(a.o.meta===800,'bật cờ: đủ setId/appearanceId/baseLv ('+a.o.meta+'/800)');ok(!a.o.bad,'mọi món có mainStats');
 ok(!a.o.persisted,'bật cờ: persist() KHÔNG ghi save');ok(!b.o.on&&b.o.lvs.length>20,'không cờ: hệ cũ, '+b.o.lvs.length+' giá trị cấp khác nhau');ok(a.e.length===0&&b.e.length===0,'0 lỗi trang '+a.e.concat(b.e).slice(0,2));
 console.log(fails?'KẾT QUẢ: '+fails+' LỖI':'KẾT QUẢ: ĐẠT');process.exit(fails?1:0)})();
