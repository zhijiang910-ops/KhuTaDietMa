// Đo trượt chân: mỗi tick ghi quãng người dời khi khung đang vẽ KHÔNG phải khung chạy. node truot.js [thư mục game]
const L=require('../../../cong_cu/claude/rec_lib');const R=require('path').resolve(process.argv[2]||__dirname+'/../../../game');(async()=>{
const {b,pg,errs}=await L.open(R,{gender:'nam',w:852,h:393,forge:6,dsf:1,compat:false});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2500);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}await pg.waitForTimeout(800);
const run=(ten,o)=>pg.evaluate(([ten,o])=>{clearInterval(window.__auto);const E=x=>TDST.EV(x),G=TDST.G,P=TDST.P,H=window.PM8;E('weaponForge=()=>6');G.ttlHold=0;G.spawnQ=[];for(const e of G.enemies)e.dead=true;for(let i=0;i<50;i++){G.evT=1e9;P.kit.basic.cd=1e9;P.hp=TDST.S.hp;__step(1000/60)}for(const e of G.enemies)e.dead=true;
 for(const d of o.d)E(`spawnEnemy('cuongthi',P.x+${d},P.y+4)`);for(const e of G.enemies)if(!e.dead)e.hp=e.mhp=9e4;
 const f=E("P.kit.act.find(s=>s.def.id==='y2')");f.lvl=1;P.mp=TDST.S.mp;f.cd=0;P._pc=null;P.av=0;
 const key=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true}));
 if(o.giu)key(o.giu,1);if(o.f)E("requestHumanSkill('a'+P.kit.act.findIndex(s=>s.def.id==='y2'))");P.kit.basic.cd=o.f?1e9:0;
 let tr={},tong=0,chay=0,x=P.x,y=P.y,doi=0,truoc='',ds=[];for(let i=0;i<o.n;i++){P.hp=TDST.S.hp;G.evT=1e9;for(const s of P.kit.act)if(s!==f||!o.f)s.cd=99;if(o.f)P.kit.basic.cd=1e9;__step(1000/60);const v=Math.hypot(P.x-x,P.y-y);x=P.x;y=P.y;const c=H.clip+H.i;if(c!==truoc){doi++;ds.push(i+':'+c);truoc=c}if(H.clip==='run'||H.clip==='cdx'||H.clip==='cdg'||H.hop>0||H.clip==='run_start')chay+=v;else if(v>.05){tong+=v;tr[c]=(tr[c]||0)+v}}
 if(o.giu)key(o.giu,0);for(const k in tr)tr[k]=+tr[k].toFixed(1);return ten+' | truot '+tong.toFixed(1)+' px | chay '+chay.toFixed(1)+' px | doi khung '+doi+' | '+JSON.stringify(tr)+(o.ds?'\n   '+ds.join(' '):'')},[ten,o]);
for(const [t,o] of [['F gan 60',{f:1,d:[60],n:110}],['F 120',{f:1,d:[120],n:110,ds:1}],['F 200',{f:1,d:[200],n:110,ds:1}],['F trai 200',{f:1,d:[-200],n:110}],['F xa 400',{f:1,d:[400],n:110}],['F giu phim chay',{f:1,d:[120],giu:'KeyD',n:110}],['AB dung',{d:[60],n:200}],['AB vua chay',{d:[90,300,500],giu:'KeyD',n:200}]])console.log(await run(t,o));
console.log('loi trang',errs.filter(e=>!/404|Failed/.test(e)).length);await b.close()})()
