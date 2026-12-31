const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const O=process.argv[2],W=+process.argv[3]||2;(async()=>{const {b,pg,errs}=await L.open('/home/user/KhuTaDietMa/game',{gender:'nam',w:852,h:393,forge:6,dsf:2,compat:false});const fs=require('fs');fs.mkdirSync(O,{recursive:true});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(2500);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
await pg.evaluate(W=>{clearInterval(__auto);const G=TDST.G,P=TDST.P;G.ttlHold=0;P.kit.basic.cd=1e9;for(const e of G.enemies)e.dead=true;const q=['nguoigiay','cuongthi'];for(let i=0;i<9;i++)TDST.EV(`spawnEnemy('${['cuongthi','giaynhan','datxac','manu'][i%4]}',P.x+${120+(i%3)*45},P.y+${-45+(i/3|0)*45})`);G.enemies.filter(e=>!e.dead).forEach((e,i)=>{e.hp=e.mhp=i<3?900:900});window.S0=TDST.EV("P.kit.act.find(s=>s.def.id==='y2')");S0.lvl=1;S0.cd=0;P.mp=100},W);

console.log(await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,out={};for(const m of ['F']){for(const e of G.enemies)e.dead=true;P._pc=null;P.facing=1;const D=[42,70,90,110,130,150,180],E=[];
for(const [dx,dy] of [...D.map(d=>[d,0]),[45,50],[45,-50],[-45,0]]){const n=G.enemies.length;TDST.EV(`spawnEnemy('datxac',P.x+${dx},P.y+${dy})`);const e=G.enemies[G.enemies.length-1];e.hp=e.mhp=1e6;e._d=[dx,dy];E.push(e)}
const x=P.x,y=P.y,log=E.map(()=>[]);const hold=()=>{P.x=x;P.y=y;P.hp=TDST.S.hp;for(const e of E){e.x=x+e._d[0];e.y=y+e._d[1];e.spd=0}};hold();P.kit.basic.cd=1e9;
if(m==='F'){S0.cd=0;P.mp=100;TDST.EV("pmLien({x:P.x+42,y:P.y,hp:1,r:10},1)")}
for(let k=0;k<110;k++){hold();if(m==='F')P.kit.basic.cd=1e9;for(const q of P.kit.act)if(q!==S0)q.cd=99;const h=E.map(e=>e.hp);if(m==='C'&&k===5)TDST.EV("finishFist({angle:0,step:2,dir:1,plus6:1,basic:P.kit.basic})");__step(1000/60);E.forEach((e,i)=>{if(e.hp<h[i]-0.5)log[i].push(k+':'+Math.round(h[i]-e.hp))})}
out[m]=E.map((e,i)=>e._d+' r'+Math.round(e.r)+' : '+log[i].join(' ')+' '+G.state)}return JSON.stringify(out,null,1)}),errs.length,errs[0]);
await b.close()})()
