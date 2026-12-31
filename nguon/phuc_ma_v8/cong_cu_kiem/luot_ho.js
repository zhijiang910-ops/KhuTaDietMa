const L=require('../../../cong_cu/claude/rec_lib');
(async()=>{const {b,pg,errs}=await L.open(require('path').resolve(__dirname+'/../../../game'),{gender:'nam',w:852,h:393,forge:6,dsf:2,compat:false});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2000);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
const r=await pg.evaluate(()=>{clearInterval(__auto);const G=TDST.G,P=TDST.P,o={};G.ttlHold=0;const st=k=>__step(1000/60*k);
 const dat=()=>{for(let i=0;i<50;i++){P.kit.basic.cd=1e9;for(const s of P.kit.act)s.cd=99;G.enemies.length=0;st(1)}P.x=800;P.y=640;P.dashCd=0;P.hp=TDST.S.hp;P.mp=100;TDST.EV("spawnEnemy('cuongthi',P.x+190,P.y)");G.enemies.forEach(e=>{e.hp=e.mhp=1e6});P._dAim=0;P.nmT=G.t+6;TDST.EV('dash()');P._dAim=null};
 const hien=(f)=>{for(let i=1;i<40;i++){if(f)f(i);st(1);if(!TDST.EV('pmAn()'))return i}return -1};
 dat();o.thuong=hien();
 dat();P.kit.basic.cd=0;let n0=P._abcT,at=-1;for(let i=1;i<40;i++){st(1);if(P._abcT!==n0){at=i;break}}o.tuDanhSauFrame=at;
 for(const k of ['Q','F','C','V']){dat();const s=P.kit.act.find(s=>s.def.hotkey===k);s.lvl=1;o['bam'+k]=hien(i=>{if(i===11){s.cd=0;P.mp=100;TDST.EV(`requestHumanSkill('a${P.kit.act.indexOf(s)}')`)}})}
 dat();const e=G.enemies[0];const h0=P.hp;let mat=0;for(let i=0;i<17;i++){TDST.EV("hurtPlayer(10,null)");st(1);if(P.hp<h0-1&&TDST.EV('pmAn()'))mat++}o.anDonLucAn=mat;
 dat();TDST.EV("P.hp=0.5;");o.nan=[P.x,P.y,P.hp].every(isFinite);return o});
console.log(JSON.stringify(r),errs.filter(e=>!/404/.test(e)).slice(0,3));await b.close()})()
