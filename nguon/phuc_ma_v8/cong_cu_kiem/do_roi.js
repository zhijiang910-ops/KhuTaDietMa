const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const M=process.argv[2],NS=process.argv[3];
(async()=>{const {b,pg,errs}=await L.open('/home/user/KhuTaDietMa/game',{gender:'nam',w:852,h:393,forge:6,dsf:1.5,compat:false});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2000);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
await pg.evaluate(M=>{clearInterval(__auto);const G=TDST.G,P=TDST.P;G.ttlHold=0;P.x=800;P.y=640;P.facing=1;
 for(const p of P.kit.pas)p.on=true;TDST.EV('recalc()');window.pin=()=>{P.inv=9;P.deadAt=0;P.hp=TDST.S.hp*0.35;P.mp=TDST.S.mp||100};
 window.keep=()=>{pin();for(const s of [...P.kit.act,P.kit.ult])if(s&&!s._mine)s.cd=99};
 for(let i=0;i<200;i++){keep();P.hongCd=9;P.kit.basic.cd=1e9;P.chau=108;P.chauG=1e9;G.enemies.length=0;__step(1000/60)}P.kit.basic.cd=0;P.chauG=G.t;
 for(let i=0;i<12;i++)TDST.EV(`spawnEnemy('cuongthi',P.x+${70+(i%4)*45},P.y+${((i/4|0)-1)*42})`);TDST.EV("spawnEnemy('elite',P.x+110,P.y-10);spawnEnemy('boss',P.x+230,P.y+10)");G.enemies.forEach(e=>{e.hp=e.mhp=1e6});G.nums.length=0;
 window.SK=k=>P.kit.act.find(s=>s.def.hotkey===k)||P.kit.ult;window.go=(k,x)=>{const s=SK(k);s.lvl=1;s.cd=0;window.SS=s;TDST.EV(`P.chau=Math.max(P.chau||0,72);SS.def.cast({x:P.x+${x},y:P.y,aimed:1},1,SS)`)};
 window.dam=()=>TDST.EV("P._c2={until:G.t+3,l:1,t0:G.t,sk:P.kit.act.find(s=>s.def.hotkey==='C'),bonus:0};P.chau=108;pmDam(P._c2)");
 window.PL=M==='that'?{6:()=>go('V',0),30:()=>go('Q',170),60:()=>{P.dAng=0;P._dAim=0;TDST.EV('dash()')},80:()=>go('C',60),105:dam,160:()=>go('X',150),215:()=>go('F',75),232:()=>TDST.EV('pmHong()')}
 :{6:()=>go('V',0),24:()=>go('Q',170),30:()=>go('X',170),40:dam,46:()=>TDST.EV('pmHong()'),58:()=>go('F',75)};window.n=0},M);if(NS==='0')await pg.evaluate(()=>{TDST.EV('SET.nums=false');TDST.G.nums.length=0});
const N=M==='that'?380:220;for(let k=0;k<N;k+=8){await pg.evaluate(()=>{for(let i=0;i<8;i++){keep();if(PL[n])PL[n]();n++;__step(1000/60)}});await pg.screenshot({path:`roi/${M}${NS}_${String(k).padStart(3,'0')}.jpg`,type:'jpeg',quality:88})}
console.log(M,errs.filter(e=>!/404/.test(e)).slice(0,3));await b.close()})()
