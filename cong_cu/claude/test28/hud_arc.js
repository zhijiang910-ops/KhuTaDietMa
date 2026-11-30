// node hud_arc.js <ra> <sect> <weapon> <WxH,...> [mobile=1]
const ROOT='/home/user/hoathan';const L=require(ROOT+'/cong_cu/claude/rec_lib');const [O,SECT,WP,WHS,MOB]=process.argv.slice(2);require('fs').mkdirSync(O,{recursive:true});
(async()=>{for(const WH of WHS.split(',')){const [W,H]=WH.split('x').map(Number);
 const {b,pg,errs}=await L.open(ROOT+'/game',{w:W,h:H,dsf:2,forge:6,mobile:MOB==='1'});
 await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[SECT,WP]);
 await pg.reload();await pg.waitForTimeout(2500);
 const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{clearInterval(__auto);const f=document.querySelector('#trP');if(f)f.classList.add('fold')});
 for(let i=0;i<40;i++)await pg.evaluate(()=>{__step(1000/60)});
 await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl);TDST.hudSkills()});
 for(let i=0;i<10;i++)await pg.evaluate(()=>{__step(1000/60)});
 const r=await pg.evaluate(()=>{const o={};const q=(n,s)=>{const e=document.querySelector(s);if(e){const r=e.getBoundingClientRect();o[n]=[r.x|0,r.y|0,r.width|0,r.height|0]}};q('skills','#skills');q('dash','#dashBtn');q('god','#godBtn');q('vbars','#vbars');q('joy','#joy');
  [...document.querySelectorAll('#skills .sk-slot,#skills .sk.emp')].forEach((e,i)=>{const r=e.getBoundingClientRect();o['s'+i]=[r.x|0,r.y|0,r.width|0,r.height|0]});return o});
 console.log(WH,JSON.stringify(r));
 await pg.screenshot({path:`${O}/${WH}.png`});console.log('errors',errs.length,errs.slice(0,2));await b.close()}})();
