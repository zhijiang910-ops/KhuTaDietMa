// Phân rã thời gian theo loại sự kiện (Chromium trace) cho V1 / V2 / V2 tắt từng phần. NODE_PATH=$(npm root -g) node hudv2_trace.js <ra.json> [giây]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const SEC=+(process.argv[3]||6);
const CFG={V1:'',V2:'art=v2','V2-joy':'art=v2&artoff=joy','V2-btn':'art=v2&artoff=btn'};
(async()=>{const out={};
 for(const k of Object.keys(CFG)){
  const {b,pg}=await L.open(ROOT,{w:852,h:393,dsf:2,mobile:true,real:true});
  await pg.goto('http://game.test/?dev=1'+(CFG[k]?'&'+CFG[k]:''));await pg.waitForTimeout(3500);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
  await pg.evaluate(()=>{document.querySelector('#labP [data-lab="50"]').click();document.querySelector('#labP [data-lab=start]').click()});await pg.waitForTimeout(2500);
  const br=pg.context().browser();await br.startTracing(pg,{categories:['devtools.timeline','disabled-by-default-devtools.timeline','cc','viz','gpu','blink']});
  await pg.waitForTimeout(SEC*1000);const buf=await br.stopTracing();const tr=JSON.parse(buf.toString());
  const sum={};for(const e of tr.traceEvents){if(e.ph==='X'&&e.dur){const n=e.name;sum[n]=(sum[n]||0)+e.dur/1000}}
  out[k]=Object.entries(sum).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([n,v])=>[n,+(v/SEC).toFixed(1)]);console.log(k,JSON.stringify(out[k].slice(0,16)));await b.close()}
 fs.writeFileSync(process.argv[2]||'trace.json',JSON.stringify(out,null,1))})();
