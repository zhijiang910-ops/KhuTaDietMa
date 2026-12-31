// Kiểm khung bộ chiêu, các nội tại + bỏ khiên cú đá C. node noi_tai.js
const L=require('../../../cong_cu/claude/rec_lib');(async()=>{const {b,pg,errs}=await L.open(require('path').resolve(__dirname+'/../../../game'),{gender:'nam',w:852,h:393,forge:6,dsf:1,compat:false});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2500);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{clearInterval(window.__auto);const E=x=>TDST.EV(x),G=TDST.G,P=TDST.P,S=()=>TDST.S,out=[],ok=(t,c,v)=>out.push((c?'DAT  ':'LOI  ')+t+'  '+v);G.ttlHold=0;window.C={};
 const don=()=>{G.enemies.length=0;G.spawnQ=[];P._pc=null;P.av=0;P.combo=0};
 const buoc=(n,f)=>{for(let i=0;i<n;i++){G.evT=1e9;P.kit.basic.cd=C.b?P.kit.basic.cd:1e9;for(const s of P.kit.act)s.cd=99;if(!C.a)P.hongCd=99;G.spawnQ=[];for(const e of G.enemies)if(!C.giu.includes(e))e.dead=true;C.giu.forEach(e=>{e.x=e._x;e.y=e._y});f&&f(i);__step(1000/60)}};
 const tha=(D,w)=>{don();C.giu=D.map(([dx,dy])=>{E(`spawnEnemy('cuongthi',P.x+${dx},P.y+${dy})`);const e=G.enemies[G.enemies.length-1];e.hp=e.mhp=1e7;e._x=e.x;e._y=e.y;Object.assign(e,w||{});return e});return C.giu[0]};
 ok('Khung bo chieu: 4 chu dong, 1 buff, 5 noi tai, khong trigger, khong an',P.kit.pas.length===5&&!P.kit.pas.some(p=>p.def.id==='chusa')&&P.kit.act.filter(s=>s.def.kind!=='auto').length+1===5&&P.kit.act.filter(s=>s.def.kind==='auto').length===0,'noi tai '+P.kit.pas.map(p=>p.def.name).join(', '));
 for(const id of ['tc_pas2_thattinh','tc_pas3_phamacuong','tc_pas4_bachho','tc_pas5']){const p=P.kit.pas.find(x=>x.def.id===id);p.on=true}E('recalc()');
 const tb=(e,n,an,opt)=>{let t=0,c=0;for(let i=0;i<n;i++){P.combo=0;if(C.mau)P.hp=C.mau;e.chuSa=an;e.chuSaT=an?G.t+9:0;e.chuSaS='quyen';e._trao=1e9;window.Q=e;const h=e.hp;E(`hit(Q,100,H(${opt||'{}'}),P.x,P.y)`);const d=h-e.hp;t+=d;if(d>130*(C.nen||1))c++}return{t:t/n,c:c/n}};
 let e=tha([[60,0]],{armor:50});P.hp=S().hp;const KC=v=>{P.kit.pas.find(x=>x.def.id==='tc_pas3_phamacuong').on=v;E('recalc()')};KC(false);const a0=tb(e,3000,0);KC(true);const a1=tb(e,3000,0);ok('Kim Cang Pha Ta: luon co, danh dau hon',a1.t/a0.t>1.1&&a1.t/a0.t<1.35,'x'+(a1.t/a0.t).toFixed(3));
 e.armor=0;KC(false);const c0=tb(e,4000,0);KC(true);const c1=tb(e,4000,0);ok('  bao kich +10 diem',Math.abs(c1.c-c0.c-.1)<.03,(c0.c*100).toFixed(1)+'% -> '+(c1.c*100).toFixed(1)+'%');
 C.mau=S().hp*.3;const x1=tb(e,2000,0);C.mau=0;P.hp=S().hp;const x0=tb(e,2000,0);ok('Xa Than: duoi 40% mau +15%',Math.abs(x1.t/x0.t-1.15)<.03,'x'+(x1.t/x0.t).toFixed(3));
 P.hp=S().hp*.3;const h0=P.hp;window.Q=e;const m0=e.hp;E("hit(Q,100,H({}),P.x,P.y)");ok('  hut mau 5%',Math.abs((P.hp-h0)/(m0-e.hp)-.05)<.02,((P.hp-h0)/(m0-e.hp)*100).toFixed(1)+'%');P.hp=S().hp;
 e=tha([[60,0]],{armor:50});let h=e.hp;window.Q=e;E("hit(Q,100,H({fcrit:1}),P.x,P.y)");const quaiThuong=e.brkT||0;e.elite=1;E("hit(Q,100,H({fcrit:1}),P.x,P.y)");ok('Ho Trao Liet Giap: bao kich chi xe giap Tinh Anh, 4 giay',!quaiThuong&&Math.abs((e.brkT||0)-4)<.1&&e.brk>=50,'quai thuong '+quaiThuong+', Tinh Anh '+e.brkT);
 C.a=1;P.kit.pas.find(x=>x.def.id==='tc_auto').on=true;E('recalc()');
 const thu=(ten,D,mau,mong,nghi)=>{const e=tha(D);P.hp=S().hp*mau;P.hongCd=nghi||0;const hs=C.giu.map(q=>q.hp);buoc(40);const tr=C.giu.filter((q,i)=>hs[i]-q.hp>0).length;ok('Phuc Ho Hong: '+ten,(tr>0)===mong,'trung '+tr+', hoi '+P.hongCd.toFixed(1))};
 thu('mau 50%, 3 quai sat: khong gam',[[60,0],[-60,0],[0,50]],0.5,false);thu('mau 15%, co quai gan: gam',[[60,0]],0.15,true);thu('mau 15% nhung dang hoi: khong gam',[[60,0]],0.15,false,10);thu('mau 15%, quai o xa: khong gam',[[320,0]],0.15,false);P.hp=S().hp;C.a=0;
 tha([[50,0]]);P.shield=null;C.b=1;P.kit.basic.cd=0;P.kit.basic.step=0;E('weaponForge=()=>6');let an=0;buoc(200,()=>{an=Math.max(an,C.giu[0].chuSa||0)});C.b=0;ok('Cu da C: khong khac an, khong khien, co hat chau',an===0&&!(P.shield&&P.shield.hp>0)&&P.chau>0,'an '+an+', hat '+P.chau);
 e=tha([[60,0]],{armor:0});window.Q=e;E('chuSaAdd(Q,1)');ok('Phuc Ma khong tao duoc an',!(e.chuSa>0),'an '+(e.chuSa||0));
 return out});
console.log(r.join('\n'));console.log('loi trang',errs.filter(e=>!/404|Failed/.test(e)));await b.close()})()
