// Dấu báo Xả Thân Hàng Ma: chụp đủ máu, lóe, giữ, tắt, chung với V, quay trái, chạy, đấm. node xa_than.js <thư mục ra> [WxH]
const L=require('../../../cong_cu/claude/rec_lib'),fs=require('fs');(async()=>{const O=process.argv[2],[w,h]=(process.argv[3]||'852x393').split('x').map(Number);fs.mkdirSync(O,{recursive:true});const {b,pg,errs}=await L.open(require('path').resolve(__dirname+'/../../../game'),{gender:'nam',w,h,forge:6,dsf:2,compat:false});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2500);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}await pg.waitForTimeout(600);
await pg.evaluate(()=>{clearInterval(window.__auto);const E=x=>TDST.EV(x),G=TDST.G,P=TDST.P;G.ttlHold=0;for(const p of P.kit.pas)p.on=p.def.id==='tc_pas2_thattinh';E('recalc()');const c=P.kit.act.find(s=>s.def.id==='y3');c.lvl=1;TDST.S.crit=0;
 window.buoc=n=>{for(let i=0;i<n;i++){G.evT=1e9;G.spawnQ=[];P.kit.basic.cd=1e9;P.hp=TDST.S.hp;P.mp=TDST.S.mp;P.hongCd=99;for(const s of P.kit.act)if(s!==c)s.cd=99;for(const e of G.enemies)if(!(window.giu||[]).includes(e))e.dead=true;for(const e of window.giu||[]){e.x=e._x;e.y=e._y}__step(1000/60)}};
 window.tha=D=>{G.enemies.length=0;G.zones.length=0;G.fx.length=0;window.giu=D.map(([x,y])=>{E(`spawnEnemy('cuongthi',P.x+${x},P.y+${y})`);const e=G.enemies[G.enemies.length-1];e.hp=e.mhp=1e7;e.armor=0;e._x=e.x=P.x+x;e._y=e.y=P.y+y;return e});return giu};
 window.dam=n=>{P.chau=n;P.chauG=G.t;P._pc=null;P.av=0;c.lvl=1;P._c2={until:G.t+2,l:1,t0:G.t,sk:c,bonus:0};E('tcC2()')}});
const C=(n,z)=>pg.screenshot({path:`${O}/${n}.png`,clip:z||{x:w/2-105,y:h/2-140,width:210,height:180}});
await pg.evaluate(()=>{for(const p of TDST.P.kit.pas)if(p.def.id==='tc_pas5')p.on=true;TDST.EV('recalc()');window.mau=.9;const b=buoc;window.buoc=n=>{for(let i=0;i<n;i++){const S=TDST.S,h=S.hp;Object.defineProperty(TDST.P,'hp',{get:()=>h*window.mau,set(){},configurable:true});b(1)}};tha([]);TDST.P.facing=1;buoc(10)});
await C('0_du');await pg.evaluate(()=>{mau=.3;buoc(6)});await C('1_loe');await pg.evaluate(()=>buoc(8));await C('2');
for(let i=0;i<45;i++){await pg.evaluate(()=>buoc(3));await C('q'+String(i).padStart(2,'0'))}
await pg.evaluate(()=>{mau=.6;buoc(18)});await C('3_tat');await pg.evaluate(()=>buoc(30));await C('4_het');
await pg.evaluate(()=>{mau=.3;TDST.P._nm=null;TDST.P.st={};TDST.EV('pmNoMuc()');buoc(80)});await C('5_V');
await pg.evaluate(()=>{TDST.P._nm=null});await pg.keyboard.down('a');await pg.evaluate(()=>buoc(9));await C('6_trai');await pg.keyboard.up('a');
await pg.keyboard.down('d');for(let i=0;i<4;i++){await pg.evaluate(()=>buoc(7));await C('7_chay'+i)}await pg.keyboard.up('d');
await pg.evaluate(()=>{tha([[60,-6],[-70,20],[80,40]]);buoc(5);TDST.P.kit.basic.cd=0});for(let i=0;i<6;i++){await pg.evaluate(()=>{const b=TDST.P.kit.basic;if(b.cd>50)b.cd=0;__step(1000/60);buoc(4)});await C('8_dam'+i)}await C('9_man',{x:0,y:0,width:w,height:h});
console.log(errs.filter(e=>!/404|Failed/.test(e)));await b.close()})()
