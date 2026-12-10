// CAI trong Combat Lab (DEV): 50 quái, CAI bật/tắt, đo FPS headless (KHÔNG đại diện điện thoại) + thống kê token/đòn hụt. NODE_PATH=$(npm root -g) node cai_lab.js [WxH] [quái] [giây]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const [W,H]=(process.argv[2]||'852x393').split('x').map(Number);const N=+(process.argv[3]||50),SEC=+(process.argv[4]||12);
(async()=>{const out={};
 for(const mode of['on','off']){const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:H<=520,forge:6,real:true});
  await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(3000);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  if(mode==='off')await pg.evaluate(()=>{window.__noCAI=1});
  await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
  await pg.evaluate(([n,s])=>{TDST.EV('LAB.T='+s);document.querySelector(`#labP [data-lab="${n}"]`).click();document.querySelector('#labP [data-lab=start]').click()},[N,SEC]);
  await pg.waitForTimeout((SEC+3)*1000);
  const r=await pg.evaluate(()=>({res:TDST.EV('LAB.res').slice(-1)[0],cai:(()=>{const C=TDST.G.cai;return C?{maxTm:C.maxTm,tmMax:C.tmMax,maxRf:C.maxRf,rfMax:C.rfMax,hit:C.hit,whiff:C.whiff,stuck:C.stuck}:null})()}));
  out[mode]={fps:r.res&&r.res.fps,p95:r.res&&r.res.p95ms,low1:r.res&&r.res.low1,quai:r.res&&r.res.quai_max,cai:r.cai,err:[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,3)};await b.close()}
 console.log(JSON.stringify(out));})();
