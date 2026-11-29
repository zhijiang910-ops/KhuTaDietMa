// Nghiệm thu 3 màn Nhân Vật / Âm Giới / 18 Tầng: node ba_man.js <ra> 852x393,...
const L=require('/home/user/hoathan/cong_cu/claude/rec_lib');const OUT=process.argv[2];
(async()=>{for(const [w,h] of process.argv[3].split(',').map(s=>s.split('x').map(Number))){
 const {b,pg,errs}=await L.open('/home/user/hoathan/game',{w,h,seed:true,dsf:+(process.env.DSF||2),mobile:true});await pg.waitForTimeout(1100);
 const tap=async sel=>{const r=await pg.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const R=e.getBoundingClientRect();return [R.left+R.width/2,R.top+R.height/2]},sel);if(!r)return 'không có '+sel;await pg.touchscreen.tap(r[0],r[1]);await pg.waitForTimeout(350)};
 const vis=sel=>pg.evaluate(s=>{const e=document.querySelector(s);if(!e||e.hidden)return null;const R=e.getBoundingClientRect();return [Math.round(R.left),Math.round(R.top),Math.round(R.right),Math.round(R.bottom),innerWidth,innerHeight]},sel);
 const T=(n)=>pg.screenshot({path:`${OUT}/${n}_${w}x${h}.png`});
 const res={};
 await pg.evaluate(()=>{const inv=TDST.invList(),eq=TDST.eqMap();inv.length=0;for(const k in eq)delete eq[k];inv.push({id:'t1',slot:'vk',name:'Thanh Phong Kiếm',tier:0,lv:1,st:1,base:{dmgW:10,dmgM:4},aff:[]});eq.vk='t1';inv.push({id:'t2',slot:'vk',name:'Hàn Thiết Kiếm',tier:0,lv:1,st:1,base:{dmgW:22,dmgM:4},aff:[]});TDST.persist()});
 // Nhân Vật
 await tap('#lbGrid .lbt[data-lb=nhanvat]');await pg.waitForTimeout(500);await T('nv');
 res.nvStat=await pg.evaluate(()=>[...document.querySelectorAll('.fst')].map(e=>e.textContent));
 res.nvBtns=await pg.evaluate(()=>[...document.querySelectorAll('.fbt')].map(e=>{const R=e.getBoundingClientRect();return [Math.round(R.left),Math.round(R.top),Math.round(R.right),Math.round(R.bottom)]}));
 res.nvBack=await vis('#fX');
 await tap('#nvMore');await T('nv_chitiet');res.det=await pg.evaluate(()=>document.querySelector('#nvDet').innerText.slice(0,160));
 await tap('[data-nv=kynang]');res.kn=await pg.evaluate(()=>document.querySelector('#lbmT').textContent);await tap('#lbmX');res.back1=await pg.evaluate(()=>document.querySelector('#lbmT').textContent);
 // đổi đồ rồi so sánh
 const before=await pg.evaluate(()=>document.querySelector('#nvGrid').innerText);
 await pg.evaluate(()=>{TDST.eqMap().vk='t2';TDST.persist()});await tap('#fX');await tap('#lbGrid .lbt[data-lb=nhanvat]');await pg.waitForTimeout(300);
 res.statChange=[before.replace(/\n/g,' '),await pg.evaluate(()=>document.querySelector('#nvGrid').innerText.replace(/\n/g,' '))];
 await tap('#fX');res.nvBackLobby=await pg.evaluate(()=>document.querySelector('#lbm').hidden);
 // Âm Giới qua cổng
 const before2=await pg.evaluate(()=>TDST.GG?0:0);
 await tap('#lbDoor .lbtag');await pg.waitForTimeout(2600);await T('amgioi');res.amOpen=await pg.evaluate(()=>[document.querySelector('#lbmT').textContent,document.querySelector('.fcard')?.innerText]);
 await tap('.fcard');await pg.waitForTimeout(400);await T('amraid');
 res.amd=await pg.evaluate(()=>({t:document.querySelector('#lbmT').textContent,rows:document.querySelectorAll('.fr').length,go:document.querySelector('#amGo').innerText,goR:(R=>[Math.round(R.left),Math.round(R.top),Math.round(R.right),Math.round(R.bottom)])(document.querySelector('#amGo').getBoundingClientRect())}));
 res.runsBefore=await pg.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('tdst')||'{}').am||null));
 await pg.evaluate(()=>{const l=document.querySelector('#amList');l.scrollTop=l.scrollHeight});await pg.waitForTimeout(200);await T('amraid_18');
 res.go18=await pg.evaluate(()=>{const g=document.querySelector('#amGo').getBoundingClientRect(),l=document.querySelector('#amList'),last=l.lastElementChild.getBoundingClientRect();return {goBottom:Math.round(g.bottom),H:innerHeight,lastRow:[Math.round(last.top),Math.round(last.bottom)],listBottom:Math.round(l.getBoundingClientRect().bottom)}});
 await tap('#fX');res.backRaid=await pg.evaluate(()=>[document.querySelector('#lbmT').textContent,document.querySelectorAll('.fcard').length]);
 await tap('#fX');res.backAm=await pg.evaluate(()=>document.querySelector('#lbm').hidden);
 // menu trái: Hành Nang → Âm Giới → Back → về Hành Nang
 await tap('#lbGrid .lbt[data-lb=inv]');await pg.waitForTimeout(400);await tap('#ipNav [data-nav=amgioi]');await pg.waitForTimeout(300);
 res.menuAm=await pg.evaluate(()=>document.querySelector('#lbmT').textContent);await tap('#fX');res.menuBack=await pg.evaluate(()=>({inv:!document.querySelector('#inv').hidden}));
 // vào trận chỉ khi bấm nút
 await tap('#invBackTop');await tap('#lbDoor .lbtag');await pg.waitForTimeout(2600);await tap('.fcard');
 res.runsPre=await pg.evaluate(()=>JSON.stringify(save_am=JSON.parse(localStorage.getItem('tdst')||'{}').am||null));
 await tap('#amGo');await tap('#amGo');await pg.waitForTimeout(1500);
 res.inBattle=await pg.evaluate(()=>({lbmHidden:document.querySelector('#lbm').hidden,am:JSON.stringify(JSON.parse(localStorage.getItem('tdst')||'{}').am||null)}));
 console.log(w+'x'+h,JSON.stringify(res),'ERR',errs.length?errs.slice(0,3):0);await b.close();}})();
