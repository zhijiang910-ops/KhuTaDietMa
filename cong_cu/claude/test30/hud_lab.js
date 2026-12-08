// Combat Lab Stress Test + HUD playable. Chạy THẬT (không đồng hồ ảo) trong Chromium PC headless: số FPS KHÔNG đại diện điện thoại thật.
// NODE_PATH=$(npm root -g) node hud_lab.js <ra> [WxH,...] [số quái] [giây]
const path=require('path'),fs=require('fs');const ROOT=process.env.GAME||path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';
const VS=(process.argv[3]||'550x278,667x375,740x360,852x393,956x440,1280x720,1920x1080').split(',');const N=+(process.argv[4]||50),SEC=+(process.argv[5]||12);
const IDS=['#topRow','#wtime','#quests','#diBar','#vbars','#stBar','#potBar','#godBtn','#dashBtn','#joy','#killbox','#ava','#labP','.sk'];
(async()=>{fs.mkdirSync(OUT,{recursive:true});const all=[];
 for(const v of VS){const [W,H]=v.split('x').map(Number);const mob=H<=520;
  const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:mob?2:1,mobile:mob,forge:6,real:true});
  await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(3000);await pg.evaluate(()=>document.querySelector('#gpuTip')?.remove());
  await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(2500);
  await pg.evaluate(()=>{const f=document.querySelector('#trP [data-t=fold]');if(f&&!/Mở bảng/.test(f.textContent))f.click()});
  const hasLab=await pg.evaluate(()=>!!document.getElementById('labP'));
  await pg.evaluate(n=>{TDST.EV('LAB.T='+(+n))},SEC);
  await pg.evaluate(n=>{document.querySelector(`#labP [data-lab="${n}"]`).click();document.querySelector('#labP [data-lab=start]').click()},N);
  await pg.waitForTimeout(2500);
  const ov=await pg.evaluate(ids=>{const R={};const els=[];for(const s of ids){if(s==='.sk'){document.querySelectorAll('#skills .sk:not(.emp)').forEach((e,i)=>els.push(['.sk'+i,e]))}else els.push([s,document.querySelector(s)])}for(const [s,e] of els){if(!e||e.hidden)continue;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);if(!r.width||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)continue;R[s]=[r.left,r.top,r.right,r.bottom].map(Math.round)}
   const hit=[];const K=Object.keys(R);for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){const a=R[K[i]],c=R[K[j]];const ox=Math.min(a[2],c[2])-Math.max(a[0],c[0]),oy=Math.min(a[3],c[3])-Math.max(a[1],c[1]);if(ox>2&&oy>2&&!(K[i]==='#topRow'&&K[j]==='#wtime')&&!(K[i].startsWith('.sk')&&K[j].startsWith('.sk')))hit.push(K[i]+'×'+K[j]+' '+ox+'x'+oy)}
   const out=K.filter(k=>{const a=R[k];return a[0]<-1||a[1]<-1||a[2]>innerWidth+1||a[3]>innerHeight+1});
   return {R,hit,out,st:document.querySelectorAll('#stBar .sti').length,pot:!document.getElementById('potBar').hidden,qVis:getComputedStyle(document.getElementById('quests')).visibility,di:!document.getElementById('diBar').hidden}},IDS);
  await pg.screenshot({path:`${OUT}/lab_${v}.png`});
  await pg.waitForTimeout(SEC*1000);
  const res=await pg.evaluate(()=>TDST.EV('LAB.res'));
  // reset + save sandbox
  const s1=await pg.evaluate(()=>{const s0=localStorage.getItem('tdst');document.querySelector('#labP [data-lab=reset]').click();return {same:localStorage.getItem('tdst')===s0}});
  all.push({v,hasLab,res:res&&res[res.length-1],ov:{hit:ov.hit,out:ov.out,st:ov.st,pot:ov.pot,qVis:ov.qVis,di:ov.di},err:[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,4)});
  console.log(JSON.stringify(all[all.length-1]));await b.close()}
 fs.writeFileSync(OUT+'/lab_ketqua.json',JSON.stringify(all,null,1))})();
