// node hd2d_fps.js <ra> <sect> <weapon>  — đo ms/khung render() có và không HD-2D ở 8 cỡ, chụp ảnh
const ROOT='/home/user/hoathan';const L=require(ROOT+'/cong_cu/claude/rec_lib');const [O,SECT='maoson',WP='kiem']=process.argv.slice(2);require('fs').mkdirSync(O,{recursive:true});
const SZ=[[550,278],[811,260],[667,375],[852,393],[932,430],[956,440],[1100,620],[1280,720]];
(async()=>{for(const [W,H] of SZ){const {b,pg,errs}=await L.open(ROOT+'/game',{w:W,h:H,dsf:1,real:true});
 await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[SECT,WP]);
 await pg.reload();await pg.waitForTimeout(2500);
 const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(3500);
 await pg.evaluate(()=>{const f=document.querySelector('#trP');if(f)f.classList.add('fold')});
 const r=await pg.evaluate(()=>{const meas=()=>{const a=[];for(let i=0;i<150;i++){const t=performance.now();render();a.push(performance.now()-t)}a.sort((x,y)=>x-y);return a[75]};
  const on=meas();window.__hd0=1;const off=meas();window.__hd0=0;return {on:+on.toFixed(2),off:+off.toFixed(2),state:TDST.GG().state}});
 await pg.screenshot({path:`${O}/${W}x${H}.png`});
 // LOWFX tắt sạch
 const lf=await pg.evaluate(()=>{const c=document.querySelector('#lowfx3');c.checked=true;c.dispatchEvent(new Event('change'));let n=0;const o=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(im,...a){if(im&&im.width===200&&im.height===160)n++;return o.call(this,im,...a)};render();CanvasRenderingContext2D.prototype.drawImage=o;return n});
 console.log(W+'x'+H,JSON.stringify(r),'lowfx rim-draws=',lf,'errs',errs.length);await b.close()}})();
