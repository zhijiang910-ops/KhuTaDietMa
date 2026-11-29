// Nghiệm thu Hành Nang 29/11: node hanhnang_so_sanh.js <ra> 852x393,550x278,...
const L=require('/home/user/hoathan/cong_cu/claude/rec_lib');const OUT=process.argv[2];
(async()=>{for(const [w,h] of process.argv[3].split(',').map(s=>s.split('x').map(Number))){
 const {b,pg,errs}=await L.open('/home/user/hoathan/game',{w,h,seed:true,dsf:+(process.env.DSF||2),mobile:true});await pg.waitForTimeout(1100);
 const tap=async sel=>{const r=await pg.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2]},sel);if(!r)return 'không có '+sel;await pg.touchscreen.tap(r[0],r[1]);await pg.waitForTimeout(250)};
 // dữ liệu: 1 kiếm đang mặc (ngoại công +10), 1 kiếm trong túi (+22 ngoại công, -6 bạo kích), 1 đồ khóa cấp, 1 áo, 1 mũ hư
 await pg.evaluate(()=>{const inv=TDST.invList(),eq=TDST.eqMap();inv.length=0;for(const k in eq)delete eq[k];
  const mk=(id,slot,name,tier,base,aff,extra)=>Object.assign({id,slot,name,tier,lv:1,st:1,base,aff:aff||[]},extra||{});
  inv.push(mk('t1','vk','Thanh Phong Kiếm',0,{dmgW:10,dmgM:4},[]));eq.vk='t1';
  inv.push(mk('t2','vk','Hàn Thiết Kiếm',0,{dmgW:22,dmgM:4},[['crit',-6]]));
  inv.push(mk('t3','ao','Bố Y',0,{armor:4},[]));
  inv.push(mk('t4','non','Hành Giả Quan',4,{hp:30,armor:3},[]));
  inv.push(mk('t5','hai','Thảo Hài',0,{speed:3},[],{damaged:true}));
  inv.push(mk('t6','tay','Yêu Đai',0,{dmgW:5},[]));
  TDST.persist();});
 await tap('#lbGrid .lbt[data-lb=inv]');await pg.waitForTimeout(500);
 await pg.screenshot({path:`${OUT}/hn_chuachon_${w}x${h}.png`});
 const geom=await pg.evaluate(()=>{const r=s=>{const e=document.querySelector(s);if(!e)return null;const R=e.getBoundingClientRect();return [Math.round(R.left),Math.round(R.top),Math.round(R.right),Math.round(R.bottom)]};
  return {cells:[...document.querySelectorAll('.gs3')].map(e=>[e.dataset.k,...(r2=>[r2])(((R)=>[Math.round(R.left),Math.round(R.top),Math.round(R.right),Math.round(R.bottom)])(e.querySelector('.gc').getBoundingClientRect())),(()=>{const l=e.querySelector('.gsn3'),R=l.getBoundingClientRect();return [Math.round(R.left),Math.round(R.right),l.scrollWidth<=l.clientWidth+40,Math.round(R.bottom)]})()]),card:r('#eqCard'),act:r('#ipAct'),paper:r('#ipStat')}});
 // chọn kiếm t2 (tăng ngoại công, giảm bạo kích)
 await tap('#bag [data-id=t2]');
 await pg.screenshot({path:`${OUT}/hn_sosanh_${w}x${h}.png`});
 const pre=await pg.evaluate(()=>({cmp:[...document.querySelectorAll('#ipStat .cmpr')].map(e=>e.textContent),why:document.querySelector('#ipWhy').textContent,head:document.querySelector('#ipStat .cmph').textContent,A:TDST.lobbyStats(),B:TDST.lobbyStats({...TDST.eqMap(),vk:'t2'}),btn:!!document.querySelector('#deq')&&!document.querySelector('#deq').disabled,sel:[...document.querySelectorAll('.gs3.sel')].map(e=>e.dataset.k),selBag:document.querySelectorAll('.gb3.sel').length,actVisible:(()=>{const R=document.querySelector('#ipAct .btn').getBoundingClientRect();return R.bottom<=innerHeight&&R.top>=0})()}));
 const eqBefore=await pg.evaluate(()=>JSON.stringify(TDST.eqMap()));
 // đóng popup rồi mở lại: đồ phải như cũ
 await tap('#invBackTop');await pg.waitForTimeout(300);const eqAfterClose=await pg.evaluate(()=>JSON.stringify(TDST.eqMap()));
 await tap('#lbGrid .lbt[data-lb=inv]');await pg.waitForTimeout(400);
 await tap('#bag [data-id=t2]');await tap('#deq');
 const post=await pg.evaluate(()=>({eq:JSON.stringify(TDST.eqMap()),S:TDST.lobbyStats(),card:document.querySelector('#eqCard').textContent,vkLabel:document.querySelector('.gs3[data-k=vk] .item')?1:0}));
 await pg.screenshot({path:`${OUT}/hn_samac_${w}x${h}.png`});
 // ô trống, khóa cấp, hư hỏng, thường
 await tap('.gs3[data-k=hai] .gsn3');const emp=await pg.evaluate(()=>document.querySelector('#idet').textContent);
 await tap('#bag [data-id=t4]');const lockN=await pg.evaluate(()=>({why:document.querySelector('#ipWhy').textContent,dis:document.querySelector('#deq').disabled,head:document.querySelector('#ipStat .cmph').textContent}));
 await pg.screenshot({path:`${OUT}/hn_khoa_${w}x${h}.png`});
 await tap('#bag [data-id=t5]');const dmg=await pg.evaluate(()=>({why:document.querySelector('#ipWhy').textContent,dis:document.querySelector('#deq').disabled}));
 await tap('.gs3[data-k=vk] .gsn3');const wornSel=await pg.evaluate(()=>({btn:document.querySelector('#ipAct .btn').textContent,cmp:!!document.querySelector('#ipStat .cmp')}));
 console.log(w,h,JSON.stringify({geom,pre:{...pre,A:{dmgW:pre.A.dmgW,crit:pre.A.crit},B:{dmgW:pre.B.dmgW,crit:pre.B.crit}},eqBefore,eqAfterClose,post:{eq:post.eq,dmgW:post.S.dmgW,crit:post.S.crit,card:post.card},emp,lockN,dmg,wornSel,errs:errs.slice(0,3)}));
 await b.close()}process.exit(0)})();
