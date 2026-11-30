const ROOT='/home/user/hoathan';const L=require(ROOT+'/cong_cu/claude/rec_lib');
(async()=>{for(const WH of process.argv[2].split(',')){const [W,H]=WH.split('x').map(Number);
 const {b,pg,errs}=await L.open(ROOT+'/game',{w:W,h:H,dsf:1,forge:6,mobile:true});
 await pg.addInitScript(()=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect='maoson';s.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}});
 await pg.reload();await pg.waitForTimeout(2500);
 const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{clearInterval(__auto);const f=document.querySelector('#trP');if(f)f.classList.add('fold')});
 for(let i=0;i<30;i++)await pg.evaluate(()=>__step(1000/60));
 await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl);TDST.hudSkills()});
 for(let i=0;i<10;i++)await pg.evaluate(()=>__step(1000/60));
 const r=await pg.evaluate(()=>{const R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]};
  const items=[];[...document.querySelectorAll('#skills .sk-slot,#skills .skr.s2>.sk:not(.emp),#skills .sk.emp.ph')].forEach((e,i)=>items.push(['sk'+i,R(e)]));
  for(const [n,s] of [['dash','#dashBtn'],['god','#godBtn'],['bars','#vbars'],['kill','#killbox'],['joy','#joy'],['pause','#pauseBtn'],['quests','#quests']]){const e=document.querySelector(s);if(e&&e.getBoundingClientRect().width)items.push([n,R(e)])}
  const o=[];for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i][1],b=items[j][1];const ox=Math.min(a[2],b[2])-Math.max(a[0],b[0]),oy=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(ox>3&&oy>3)o.push(items[i][0]+'×'+items[j][0]+' '+ox.toFixed(0)+'x'+oy.toFixed(0))}
  const off=items.filter(([n,a])=>a[0]<0||a[1]<0||a[2]>innerWidth||a[3]>innerHeight).map(x=>x[0]);return {o,off}});
 console.log(WH,JSON.stringify(r),errs.length);await b.close()}})();
