// DOM node theo thời gian trong Combat Lab 50 quái; in biểu đồ lớp tăng nhiều nhất. NODE_PATH=... node dom_lab.js <v1|v2> [giây] [vòng]
const path=require('path');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const MODE=process.argv[2]||'v2',SEC=+(process.argv[3]||40),R=+(process.argv[4]||2);
(async()=>{for(let r=0;r<R;r++){
 const {b,pg}=await L.open(ROOT,{w:852,h:393,dsf:2,mobile:true,real:true});
 await pg.goto('http://game.test/?dev=1'+(MODE==='v2'?'&art=v2':''));await pg.waitForTimeout(3500);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
 await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
 await pg.evaluate(()=>{document.querySelector('#labP [data-lab="50"]').click();document.querySelector('#labP [data-lab=start]').click()});
 const cdp=await pg.context().newCDPSession(pg);
 const hist=()=>pg.evaluate(()=>{const h={};document.querySelectorAll('*').forEach(e=>{const k=e.tagName+(e.id?'#'+e.id:'')+(e.parentElement&&e.parentElement.id?'<'+e.parentElement.id:'');h[k]=(h[k]||0)+1});return h});
 let first=null,row=[];
 for(let t=0;t<=SEC;t+=5){const c=await cdp.send('Memory.getDOMCounters');const q=await pg.evaluate(()=>document.getElementsByTagName('*').length);row.push(c.nodes+'/'+q);if(t===5)first=await hist();await pg.waitForTimeout(5000)}
 const last=await hist();const d=Object.entries(last).map(([k,v])=>[k,v-(first[k]||0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5);
 console.log(MODE,'r'+r,'nodes(cdp/live) mỗi 5s:',row.join(' '),'| tăng:',JSON.stringify(d));await b.close()}})();
