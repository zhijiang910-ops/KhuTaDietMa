// mỗi loại quái: đứng yên 25 giây, đếm đòn/trúng/mất máu; chụp 4 nhịp
const L=require('/home/user/KhuTaDietMa/cong_cu/claude/rec_lib');const S=(process.argv[2]||require('os').tmpdir())+'/';
(async()=>{const {b,pg,errs}=await L.open('/home/user/KhuTaDietMa/game',{w:956,h:440,dsf:2,mobile:true,seed:false,compat:false,real:true});await pg.goto('http://game.test/');await pg.waitForTimeout(3500);
await pg.evaluate(()=>{document.querySelector('#crDice').click();document.querySelectorAll('#create .tnSect')[1].click();document.querySelector('#crGo').click()});await pg.waitForTimeout(1000);
await pg.evaluate(()=>TDST.EV("document.querySelector('#lbGo').click()"));await pg.waitForTimeout(400);await pg.evaluate(()=>document.querySelector('#startBtn').click());await pg.waitForTimeout(6000);
await pg.evaluate(()=>{document.querySelector('#tutSkip')?.click();TDST.EV("for(const t of ['giaynhan','cuongthi','manu','datxac','choda','tacvuong'])spawnEnemy(t,P.x+500,P.y);G.enemies.length=0")});await pg.waitForTimeout(2500);
const r=await pg.evaluate(()=>TDST.EV(`(()=>{const R={};const x0=P.x,y0=P.y;for(const t of ['giaynhan','cuongthi','manu','datxac','choda','tacvuong']){G.enemies.length=0;G.eproj.length=0;G.haz.length=0;G.t+=5;const e=spawnEnemy(t,x0+170,y0+30);let don=0,mat=0,lay=[],w0=0,o='',anh=[],gan=0;const dt=1/60;for(let i=0;i<60*25;i++){P.x=x0;P.y=y0;P.hp=S.hp;P.inv=0;P.kx=P.ky=0;G.t+=dt;e.hp=99;e.dead=false;buildGrid();caiTick(dt);updEnemy(e,dt);updHaz(dt);updProj(dt);if(Math.hypot(e.x-x0,e.y-y0)<e.r+P.r)gan++;if(P.hp<S.hp)mat++;if(e.st!==o){if(e.st==='wind')w0=G.t;if(o==='wind'){don++;lay.push(+(G.t-w0).toFixed(2))}o=e.st}}R[t]={don,matMau:mat,chamNguoi:+(gan/60).toFixed(1)+'s',layDa:lay.slice(0,5).join(' ')}}return R})()`));
for(const k in r)console.log(k,JSON.stringify(r[k]));
// chụp nhịp thật
await pg.evaluate(()=>TDST.EV("window.__ld=1;G.enemies.length=0;G.eproj.length=0;P.kit.basic.cd=999;P.inv=0;S.hp=9999;P.hp=9999;[['giaynhan',100,-50],['cuongthi',-110,-40],['cuongthi',120,50],['giaynhan',-100,60]].forEach(q=>{const e=spawnEnemy(q[0],P.x+q[1],P.y+q[2]);e.hp=e.mhp=99999})"));
for(let i=0;i<16;i++){await pg.evaluate(()=>TDST.EV("P.kit.basic.cd=999"));await pg.waitForTimeout(60);await pg.screenshot({path:S+`dq_${i}.png`,clip:{x:250,y:90,width:460,height:260}})}
console.log(errs.filter(x=>!/404/.test(x)));await b.close()})()
