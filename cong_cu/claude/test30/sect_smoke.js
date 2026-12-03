// Chạy thử 7 phái trong Luyện Công: tung hết chiêu, báo lỗi trang và ảnh bị tải MUỘN giữa trận (nghi tải thiếu / dùng chéo phái).
// NODE_PATH=$(npm root -g) node sect_smoke.js <WxH>
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const [W,H]=(process.argv[2]||'852x393').split('x').map(Number);
(async()=>{let bad=0;
const ONLY=process.argv[3];for(const [sect,wp] of [['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao'],['phucma','truong'],['huyenlinh','quat'],['truyhon','cung'],['cauhon','liem']].filter(x=>!ONLY||x[0]===ONLY)){
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.addInitScript(([a,c])=>{try{performance.setResourceTimingBufferSize(4000);const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
 await pg.reload();await pg.waitForTimeout(3500);
 const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{clearInterval(__auto);const f=document.querySelector('#trP');if(f)f.classList.add('fold')});
 const R=()=>pg.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name.replace(/^.*\/assets\//,'assets/').replace(/\?.*$/,'')).filter(n=>/^assets\//.test(n)));
 const st=async n=>{for(let i=0;i<n;i++)await pg.evaluate(()=>{__step(1000/60);TDST.P.hp=1e9})};
 await st(40);await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl);TDST.hudSkills()});
 const r0=await R();
 for(const k of ['KeyQ','KeyF','KeyC','KeyX','KeyV','KeyQ','KeyC']){await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.cd=0;P.kit.ult.cd=0;P.mp=999;P.facing=1});await pg.keyboard.press(k);await st(90)}
 await st(120);const r1=await R();const late=r1.filter(n=>!r0.includes(n));
 console.log(sect.padEnd(11),'lỗi trang:',errs.length,errs.slice(0,2).map(e=>String(e).slice(0,100)).join(' | '),'| ảnh tải muộn giữa trận:',late.length,late.slice(0,6).join(' '));
 if(errs.length)bad++;await b.close()}
process.exit(bad?1:0)})();
