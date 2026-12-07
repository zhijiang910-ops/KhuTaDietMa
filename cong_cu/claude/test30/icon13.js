// 13 icon: sảnh (l_*.png) + outline (o_*.png) — kiểm tải, 404, ảnh chụp
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const out=process.argv[2]||'/tmp/ic13';fs.mkdirSync(out,{recursive:true});
(async()=>{for(const [w,h] of (process.argv[3]||'956x440,550x278,852x393,1280x720').split(',').map(x=>x.split('x').map(Number))){
 const r=await L.open(path.join(ROOT,'game'),{w,h,dsf:2});const {pg,errs}=r;const bad=[];pg.on('response',x=>{if(x.status()>=400&&/icons\//.test(x.url()))bad.push(x.url())});
 await pg.waitForTimeout(1500);await pg.evaluate(()=>{document.querySelector('#gpuTip')?.remove()});await pg.waitForTimeout(800);
 await pg.screenshot({path:`${out}/sanh_${w}x${h}.png`});
 const sz=await pg.evaluate(()=>[...document.querySelectorAll('#lobby .lbt')].map(b=>{const i=b.querySelector('i'),r=i&&i.getBoundingClientRect();return [b.dataset.lb,r&&Math.round(r.width),r&&Math.round(r.height)]}));
 console.log(w+'x'+h,JSON.stringify(sz));
 for(const k of ['nhanvat','inv']){await pg.evaluate(k=>document.querySelector('#lobby .lbt[data-lb="'+k+'"]').click(),k);await pg.waitForTimeout(900);await pg.screenshot({path:`${out}/${k}_${w}x${h}.png`});await pg.evaluate(()=>{const x=document.querySelector('#lbmX,#invBackTop');x&&x.click()});await pg.waitForTimeout(400)}
 const urls=await pg.evaluate(()=>[...document.images].map(i=>i.src).filter(s=>/icons\/o_/.test(s)));
 console.log('  outline imgs:',urls.length,'404:',bad.length,bad.slice(0,3),'errs:',errs.filter(e=>!/404|Failed to load/.test(e)).length);
 await r.b.close()}})();
