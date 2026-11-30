// Kiểm tải tài nguyên theo phái + trần DPR/hạt/vệt + không còn shadowBlur/filter.
// node sect_lazy.js <ra> [WxH] [dsf]   (cần NODE_PATH=$(npm root -g))
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const [O,WH='852x393',DSF='3']=process.argv.slice(2);const [W,H]=WH.split('x').map(Number);fs.mkdirSync(O,{recursive:true});
const GRP=(n)=>/\/vfx\/(ms_)/.test(n)?'maoson':/\/vfx\/(tc_|qc_(?!puff))/.test(n)?'thiencuong':/\/vfx\/(dh_|dhc_)/.test(n)?'tramyeu':/\/vfx\/ps_/.test(n)?'phasat':/\/vfx\/cu_/.test(n)?'cuuu':/\/vfx\/tn_/.test(n)?'truynguyet':/\/vfx\/ch_/.test(n)?'cauhon':/ui\/maoson\//.test(n)?'maoson':/ui\/quyen\//.test(n)?'thiencuong':/ui\/skill\/dh_/.test(n)?'tramyeu':/ui\/skill\/ps_/.test(n)?'phasat':/ui\/skill\/cu_/.test(n)?'cuuu':/ui\/skill\/tn_/.test(n)?'truynguyet':/ui\/skill\/ch_/.test(n)?'cauhon':null;
let fails=0;const ok=(c,m)=>{console.log((c?'  OK  ':' FAIL ')+m);if(!c)fails++};
async function res(pg){return pg.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name.replace(/^.*\/assets\//,'assets/').replace(/\?.*$/,'')).filter(n=>/^assets\//.test(n)))}
async function boot(sect,weapon){const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:+DSF,mobile:true});
 await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,weapon]);
 await pg.addInitScript(()=>{try{performance.setResourceTimingBufferSize(4000)}catch(e){}});await pg.reload();await pg.waitForTimeout(6500);return {b,pg,errs}}
(async()=>{
 for(const [sect,weapon,other] of [['maoson','kiem','thiencuong'],['thiencuong','quyen','maoson']]){
  console.log('\n== lobby boot với phái',sect);const {b,pg,errs}=await boot(sect,weapon);const r=await res(pg);
  const g={};for(const n of r){const k=GRP(n);if(k)g[k]=(g[k]||0)+1}console.log('   đã tải theo phái:',JSON.stringify(g));
  ok(g[sect]>0,'phái đang chọn ('+sect+') đã tải ảnh riêng: '+(g[sect]||0));
  ok(Object.keys(g).filter(k=>k!==sect).length===0,'KHÔNG tải ảnh riêng của phái khác lúc mở sảnh: '+JSON.stringify(Object.keys(g).filter(k=>k!==sect)));
  const sh=await pg.evaluate(()=>({crest:TDST.SHARED_ASSETS.crests.length,t:TDST.SHARED_ASSETS.target.length,s:TDST.SHARED_ASSETS.status.length}));
  ok(r.filter(n=>/ui\/phai\/[a-z]+_c\.png/.test(n)).length>=7,'7 huy hiệu phái đã tải (shared)');
  ok(r.filter(n=>/ui\/target\//.test(n)).length===4,'4 khung ngắm đã tải (shared)');
  ok(r.filter(n=>/vfx\/status\//.test(n)).length===sh.s,'icon trạng thái đã tải (shared): '+r.filter(n=>/vfx\/status\//.test(n)).length+'/'+sh.s);
  ok(r.filter(n=>/ui\/hud\//.test(n)).length>=9,'9 sprite HUD đã tải (shared)');
  // nạp phái kia: một lần
  const n0=(await res(pg)).length;const ok1=await pg.evaluate(o=>TDST.loadSectAssets(o),other);const r1=await res(pg);const g1={};for(const n of r1){const k=GRP(n);if(k)g1[k]=(g1[k]||0)+1}
  ok(ok1===true,'loadSectAssets('+other+') trả true (không thiếu ảnh)');ok(g1[other]>0,'sau khi chọn '+other+' ảnh của nó mới được tải: '+(g1[other]||0));
  const n1=r1.length;await pg.evaluate(o=>TDST.loadSectAssets(o),other);await pg.evaluate(o=>TDST.loadSectAssets(o),sect);await pg.waitForTimeout(400);
  ok((await res(pg)).length===n1,'gọi lại loadSectAssets không tải thêm (loadedSects đệm)');
  const dup=r1.filter((n,i)=>r1.indexOf(n)!==i);ok(dup.length===0,'không tải trùng URL: '+dup.slice(0,3));
  // mọi tên trong registry tồn tại và đã tải xong
  const bad=await pg.evaluate(()=>{const o=[];for(const [id,reg] of Object.entries(TDST.SECT_ASSETS))for(const n of reg.vfx){const i=TDST.VFX[n];if(!(i&&i.complete&&i.naturalWidth>0))o.push(id+':'+n)}for(const n of TDST.SHARED_ASSETS.mapEnemy.vfx){const i=TDST.VFX[n];if(!TDST.imgOk(i))o.push('shared:'+n)}for(const n of TDST.SHARED_ASSETS.target)if(!TDST.imgOk(TDST.TGT[n]))o.push('tgt:'+n);return o});
  ok(bad.length===0,'mọi ảnh trong registry đã nạp, 0 thiếu '+JSON.stringify(bad));
  ok(errs.length===0,'0 lỗi trang ('+errs.length+')'+(errs.length?' '+JSON.stringify(errs.slice(0,2)):''));
  await b.close()}
 console.log('\n== DPR, trần hạt/vệt, công tắc Giảm hiệu ứng ('+WH+' @'+DSF+'x)');
 {const {b,pg,errs}=await boot('maoson','kiem');
  const g=await pg.evaluate(()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
  const st=()=>pg.evaluate(()=>{const cv=document.querySelector('canvas#game')||document.querySelector('canvas');const z=window.__zm();const r=cv.getBoundingClientRect();return {D:z.D,cw:cv.width,ch:cv.height,VW:z.VW,VH:z.VH,rw:Math.round(r.width),rh:Math.round(r.height),ow:innerWidth,oh:innerHeight,low:document.querySelector('#lowfx1')&&document.querySelector('#lowfx1').checked}});
  let s0=await st();console.log('   bình thường:',JSON.stringify(s0));
  ok(s0.D===2,'DPR trần 2 trên màn 3x (D='+s0.D+')');ok(s0.cw===Math.round(s0.VW*2),'canvas backing = CSS × 2 ('+s0.cw+' vs '+s0.VW+')');
  ok(Math.abs(s0.rw-s0.VW)<=1&&Math.abs(s0.rh-s0.VH)<=1,'canvas CSS giữ nguyên cỡ khung ('+s0.rw+'×'+s0.rh+')');
  const caps0=await pg.evaluate(()=>{const G=TDST.GG();G.parts.length=0;for(let i=0;i<500;i++)TDST.part(i,0,0,0,9,2,'#fff');G.fx.length=0;for(let i=0;i<120;i++)TDST.fx({k:'chghost',x:i,y:0,T:9,al:.3,an:'idle',fi:0,fc:1});return {p:G.parts.length,t:G.fx.filter(q=>q._tr).length,CP:TDST.CAPS.MAX_PARTICLES,CT:TDST.CAPS.MAX_TRAILS}});
  ok(caps0.p===60&&caps0.CP===60,'trần hạt 60 (đã đẩy bản cũ, còn '+caps0.p+')');ok(caps0.t===30&&caps0.CT===30,'trần vệt 30 (còn '+caps0.t+')');
  // bật Giảm hiệu ứng bằng công tắc thật trong menu
  await pg.evaluate(()=>{const e=document.querySelector('#lowfx1');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))});await pg.waitForTimeout(300);
  let s1=await st();console.log('   giảm hiệu ứng:',JSON.stringify(s1));
  ok(s1.D===1.5,'bật Giảm hiệu ứng → DPR 1,5 NGAY (D='+s1.D+')');ok(s1.cw===Math.round(s1.VW*1.5),'canvas backing co về ×1,5 ('+s1.cw+')');
  ok(Math.abs(s1.rw-s0.rw)<=1&&Math.abs(s1.rh-s0.rh)<=1,'cỡ CSS canvas không đổi sau khi đổi DPR');
  const caps1=await pg.evaluate(()=>{const G=TDST.GG();for(let i=0;i<500;i++)TDST.part(i,0,0,0,9,2,'#fff');for(let i=0;i<120;i++)TDST.fx({k:'chghost',x:i,y:0,T:9,al:.3,an:'idle',fi:0,fc:1});return {p:G.parts.length,t:G.fx.filter(q=>q._tr).length,CP:TDST.CAPS.MAX_PARTICLES,CT:TDST.CAPS.MAX_TRAILS,hd:!!window.__hdOffNow}});
  ok(caps1.p<=24&&caps1.CP===24,'Giảm hiệu ứng: trần hạt 24 (còn '+caps1.p+')');ok(caps1.t<=12&&caps1.CT===12,'Giảm hiệu ứng: trần vệt 12 (còn '+caps1.t+')');
  await pg.screenshot({path:O+'/lowfx_on.png'});
  await pg.evaluate(()=>{const e=document.querySelector('#lowfx1');e.checked=false;e.dispatchEvent(new Event('change',{bubbles:true}))});await pg.waitForTimeout(300);
  let s2=await st();ok(s2.D===2&&s2.cw===Math.round(s2.VW*2),'tắt Giảm hiệu ứng → về DPR 2, canvas ×2 (D='+s2.D+')');
  // chạm: kéo joystick giữa canvas vẫn đúng tọa độ CSS (không phụ thuộc DPR)
  const cdp=await pg.context().newCDPSession(pg);const p0=await pg.evaluate(()=>({x:TDST.P.x,y:TDST.P.y}));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:92,y:H-92}]});for(let i=1;i<=6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:92+i*8,y:H-92}]});await pg.waitForTimeout(600);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const p1=await pg.evaluate(()=>({x:TDST.P.x,y:TDST.P.y}));ok(p1.x-p0.x>20,'chạm cảm ứng kéo joystick sang phải: nhân vật chạy sang phải (Δx='+Math.round(p1.x-p0.x)+')');
  await pg.screenshot({path:O+'/lowfx_off.png'});
  ok(errs.length===0,'0 lỗi trang ('+errs.length+')');await b.close()}
 // tĩnh: không còn shadowBlur / ctx.filter trong script
 {const src=fs.readFileSync(ROOT+'/index.html','utf8');const code=src.replace(/\/\*[\s\S]*?\*\//g,'');const sb=(code.match(/\.shadowBlur\s*=/g)||[]).length,fl=(code.match(/\.filter\s*=/g)||[]).length;ok(sb===0,'0 lệnh gán shadowBlur (còn '+sb+')');ok(fl===0,'0 lệnh gán ctx.filter (còn '+fl+')')}
 console.log('\nTỔNG: '+(fails?fails+' LỖI':'ĐẠT'));process.exit(fails?1:0)})();
