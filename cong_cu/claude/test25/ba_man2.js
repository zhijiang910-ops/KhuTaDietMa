// 30/11 soi 3 màn: node ba_man2.js <ra> 852x393,...  (ảnh hn_worn, hn_other, nv, nv_chitiet, am, amraid)
const L=require('/home/user/hoathan/cong_cu/claude/rec_lib');const OUT=process.argv[2];require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{for(const [w,h] of process.argv[3].split(',').map(s=>s.split('x').map(Number))){
 const {b,pg,errs}=await L.open('/home/user/hoathan/game',{w,h,seed:true,dsf:+(process.env.DSF||2),mobile:true});await pg.waitForTimeout(1100);
 const tap=async sel=>{const r=await pg.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2]},sel);if(!r)return 'khong co '+sel;await pg.touchscreen.tap(r[0],r[1]);await pg.waitForTimeout(350)};
 const T=n=>pg.screenshot({path:`${OUT}/${n}_${w}x${h}.png`});const res={};
 await pg.evaluate(()=>{const inv=TDST.invList(),eq=TDST.eqMap();inv.length=0;for(const k in eq)delete eq[k];inv.push({id:'t1',slot:'vk',name:'Thanh Phong Kiếm',tier:0,lv:1,st:1,base:{dmgW:10,dmgM:4},aff:[]});eq.vk='t1';inv.push({id:'t2',slot:'vk',name:'Hàn Thiết Kiếm',tier:0,lv:1,st:1,base:{dmgW:22,dmgM:4},aff:[['crit',-6]]});TDST.persist()});
 await tap('#lbGrid .lbt[data-lb=inv]');await pg.waitForTimeout(500);
 await tap('#bag .item');await pg.waitForTimeout(300);await T('hn_worn');
 res.paperWorn=await pg.evaluate(()=>document.querySelector('#ipName').innerText+'|'+document.querySelector('#idet').innerText+'|'+document.querySelector('#ipStat').innerText+'|'+document.querySelector('#ipAct').innerText);
 await pg.evaluate(()=>{const e=[...document.querySelectorAll('#bag .item')].find(x=>x.dataset.id==='t2');e&&e.click()});await pg.waitForTimeout(300);await T('hn_other');
 res.paperOther=await pg.evaluate(()=>document.querySelector('#idet').innerText+'|'+document.querySelector('#ipStat').innerText+'|'+document.querySelector('#ipAct').innerText);
 await tap('#ipNav [data-nav=nhanvat]');await pg.waitForTimeout(600);await T('nv');
 await tap('#nvMore');await T('nv_chitiet');
 await tap('#fNav [data-nav=amgioi]');await pg.waitForTimeout(400);await T('am');
 await tap('.fcard');await pg.waitForTimeout(400);await T('amraid');
 console.log(w+'x'+h,JSON.stringify(res),'ERR',errs.length?errs.slice(0,3):0);await b.close()}})();
