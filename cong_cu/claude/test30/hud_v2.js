const ROOT='/home/user/hoathan';const L=require(ROOT+'/cong_cu/claude/rec_lib');const [O,WH]=process.argv.slice(2);const [W,H]=WH.split('x').map(Number);require('fs').mkdirSync(O,{recursive:true});
(async()=>{const {b,pg,errs}=await L.open(ROOT+'/game',{w:W,h:H,dsf:2,forge:0});await pg.reload();await pg.waitForTimeout(2500);
 await pg.evaluate(()=>TDST.newRun(false,1));await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{clearInterval(__auto);for(let i=0;i<40;i++)__step(1000/60)});
 await pg.evaluate(()=>{const G=TDST.G,P=TDST.P;G.vd=[];for(let i=0;i<4;i++)G.vd.push({k:i%2?'soul':'coin',x:P.x+60+i*26,y:P.y+10,vx:0,vy:0,t:0.4,lt:G.t,hop:0,ph:i,mag:0});G.wave=3;G.wK=4;G.wTarget=10;G.kills=66;G.combo=16;G.comboT=9});
 for(let i=0;i<3;i++){await pg.evaluate(()=>__step(1000/60))}
 await pg.screenshot({path:O+'/a.png'});
 await pg.evaluate(()=>{for(let i=0;i<45;i++)__step(1000/60)});await pg.screenshot({path:O+'/b.png'});
 console.log('errors',errs.length,errs.slice(0,3),await pg.evaluate(()=>TDST.G.vd.length));await b.close()})();
