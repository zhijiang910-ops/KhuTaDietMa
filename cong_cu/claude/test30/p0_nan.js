// Săn nguồn HP/MP NaN: chạy Lịch Luyện + Âm Giới 6 phái với sát thương thật (không bất tử), bọc hurtPlayer/recalc,
// báo chỗ đầu tiên ra số không hữu hạn. Không sửa giá trị NaN. NODE_PATH=$(npm root -g) node p0_nan.js <ra> [WxH] [giây/lượt]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const SEC=+(process.argv[4]||60);
const SECTS=[['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao'],['huyenlinh','quat'],['truyhon','cung'],['phucma','truong']];
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.evaluate(()=>{window.__nanLog=[];const fin=v=>typeof v!=='number'||Number.isFinite(v);
  const H0=window.hurtPlayer;window.hurtPlayer=function(d,src,o){if(!Number.isFinite(d))__nanLog.push('hurtPlayer d='+d+' src='+(src&&src.type)+' o='+o+' '+new Error().stack.split('\n').slice(2,5).join('|'));return H0.apply(this,arguments)};
  const R0=window.recalc;window.recalc=function(){const r=R0.apply(this,arguments);try{const S=TDST.S;for(const k in S)if(!fin(S[k]))__nanLog.push('S.'+k+'='+S[k])}catch(e){}return r}});
 const rep=[];
 for(const [sect,w] of SECTS)for(const mode of ['route','am']){
  await pg.evaluate(([s,w,m])=>{__nanLog.length=0;TDST.EV(`save.prof.sect='${s}';save.prof.weapon='${w}';persist();if(G&&G.state==='play'){G.paused=false;P.hp=0;endRun(false)}showLobby()`)},[sect,w,mode]);
  await pg.waitForTimeout(900);
  await pg.evaluate(m=>{if(m==='am')TDST.EV('amStartRun()');else{TDST.EV("document.querySelector('#lbGo').click()");setTimeout(()=>{const g=document.querySelector('#startBtn');g&&g.click()},700)}},mode);
  await pg.waitForTimeout(3500);
  let bad=null;
  for(let i=0;i<SEC&&!bad;i++){
   bad=await pg.evaluate(()=>{for(let f=0;f<60;f++){__step(1000/60);const P=TDST.P,G=TDST.G,S=TDST.S;if(!P||!G||G.state!=='play')continue;
     if(!Number.isFinite(P.hp)||!Number.isFinite(P.mp)||!Number.isFinite(S.hp)||!Number.isFinite(S.mp))return {hp:P.hp,mp:P.mp,S:S.hp,Smp:S.mp,log:__nanLog.slice(0,5),t:G.t};
     if(__nanLog.length)return {log:__nanLog.slice(0,5)};
     if(P.hp<S.hp*0.25)P.hp=S.hp;if(P.mp<20)P.mp=S.mp;/* giữ sống, KHÔNG đụng NaN */
     const br=document.querySelector('#brk');if(br&&!br.hidden){const c=document.querySelector('#cards .card,#cards button');c&&c.click();const cb=document.querySelector('#contBtn');if(cb){cb.disabled=false;cb.click()}}
     if(f===30){for(const e of G.enemies.slice(0,3))if(!e.dead&&!e.boss&&Math.random()<.4)try{TDST.kill(e)}catch(x){}
      for(const k of ['KeyQ','KeyF','KeyC','KeyX','KeyV'])try{TDST.EV(`requestHumanSkill&&requestHumanSkill('${k[3]}')`)}catch(x){}}}
    return null});
  }
  const st=await pg.evaluate(()=>({st:TDST.G&&TDST.G.state,t:TDST.G&&+(TDST.G.t||0).toFixed(1),hp:TDST.P&&Math.round(TDST.P.hp),w:TDST.P&&TDST.P.kit&&TDST.P.kit.w,kills:TDST.G&&TDST.G.kills}));
  rep.push(sect+'/'+mode+' '+JSON.stringify(st)+(bad?' NAN '+JSON.stringify(bad):' ok'));console.log(rep[rep.length-1]);
 }
 console.log('lỗi trang:',errs.length,[...new Set(errs.map(String))].slice(0,6));await b.close()})();
