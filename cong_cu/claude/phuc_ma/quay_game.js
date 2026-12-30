// Quay Phục Ma trong game thật: node quay_game.js <thư mục ra> [chay|danh|guc] [WxH] [&vfxcu=1]. Chụp 30 hình/giây bằng đồng hồ ảo, in các khung đã phát và lỗi trang.
const L=require('../rec_lib'),fs=require('fs'),path=require('path');(async()=>{const D=process.argv[2],M=process.argv[3]||'danh',[w,h]=(process.argv[4]||'852x393').split('x').map(Number);
const {b,pg,errs}=await L.open(path.resolve(__dirname,'../../../game'),{gender:'nam',w,h,forge:6,dsf:2});
await pg.addInitScript(()=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect='thiencuong';o.prof.weapon='quyen';localStorage.setItem('tdst',JSON.stringify(o))});
await pg.goto('http://game.test/?hw=1'+(process.argv[5]||''));await pg.waitForTimeout(3000);await pg.evaluate(()=>TDST.EV("if(window.TTL){TTL.onWave=function(){};TTL.reset()};newRun(true);startWave(1)"));
for(let i=0;i<50;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'&&PM8.ok&&PM8.vok))break}
await pg.waitForTimeout(600);await pg.evaluate(M=>{clearInterval(__auto);const t=document.querySelector('#gpuTip');if(t)t.remove();TDST.EV("G.ttlHold=0;G.evT=1e9;G.enemies.length=0;G.spawnQ=[];window.__e=null");if(M==='danh')TDST.EV("(function(){const e=spawnEnemy('tieu',P.x+75,P.y);window.__e=e||G.enemies[G.enemies.length-1]})()");TDST.EV("window.__sp=spawnEnemy;spawnEnemy=function(){return {}};P.kit.act.concat(P.kit.ult||[]).forEach(s=>{if(s)s.lvl=Math.max(1,s.lvl)})")},M);
fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});const seen={},N={chay:85,danh:120,guc:70,x:56}[M];
for(let k=0;k<N;k++){const c=await pg.evaluate(([k,M])=>{const P=TDST.P,K=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,bubbles:true}));
 if(M==='chay'){if(k===8)K('KeyD',1);if(k===42){K('KeyD',0);K('KeyA',1)}if(k===70)K('KeyA',0)}
 if(M==='danh'){TDST.EV('__e.hp=__e.max=1e7;__e.dmg=0;__e.x=P.x+'+(k<60?75:-75)+';__e.y=P.y;P.mp=999;P.hp=S.hp');if(k===92){TDST.EV('if(P.kit.ult)P.kit.ult.cd=0');K('KeyX',1)}if(k===93)K('KeyX',0)}
 if(M==='x'){TDST.EV('P.mp=999;P.hp=S.hp');if(k===0)TDST.EV('[60,130,190].forEach((d,i)=>{const e=__sp("tieu",P.x+d,P.y+[-20,25,-5][i]);const q=e||G.enemies[G.enemies.length-1];q.hp=q.max=1e7;q.dmg=0})');if(k===6){TDST.EV('if(P.kit.ult)P.kit.ult.cd=0');K('KeyX',1)}if(k===7)K('KeyX',0)}
 if(M==='guc'){if(k===8)TDST.EV('P.inv=0;P.shield=null;hurtPlayer(8,{x:P.x+60,y:P.y,r:16,type:"tieu",hp:1e6,max:1e6})');if(k===36)TDST.EV('P.inv=0;P.hp=1;P.shield=null;hurtPlayer(99999,null)')}
 __step(1000/60);__step(1000/60);const q=TDST.EV('[ZOOM,G.cam.x,G.cam.y,VW,VH]');return{x:(P.x-q[1])*q[0]+q[3]/2,y:(P.y-q[2])*q[0]+q[4]/2,c:PM8.clip+PM8.i}},[k,M]);seen[c.c]=(seen[c.c]||0)+1;
 await pg.screenshot({path:`${D}/${String(k).padStart(3,'0')}.jpg`,type:'jpeg',quality:88,...(M==='x'?{}:{clip:{x:Math.max(0,Math.min(w-400,c.x-200)),y:Math.max(0,Math.min(h-225,c.y-150)),width:400,height:225}})});fs.appendFileSync(D+'/log.txt',k+' '+c.c+'\n')}
console.log(M,JSON.stringify(seen),errs);await b.close()})()
