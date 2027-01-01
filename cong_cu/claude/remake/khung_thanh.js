// Ruột thanh máu / nội lực / khiên / tiến độ / Trùm có nằm TRONG khung ở mọi cỡ màn không (kể cả phóng Windows, đổi cỡ cửa sổ giữa trận, máu đầy/vượt).
// node cong_cu/claude/remake/khung_thanh.js [dpr] [thư_mục_ảnh|-] [0|1 = chạy nửa danh sách]
const L=require('../rec_lib'),path=require('path'),dpr=+(process.argv[2]||1),out=process.argv[3];
const CO0=[[1280,720],[1366,768],[1093,614],[1000,640],[999,700],[1536,730],[1920,1080],[1920,940],[2560,1440],[3440,1440],[1024,1366],[1600,500],[852,393],[956,440],[667,375],[550,278],[811,260]],nua=process.argv[4],CO=nua?CO0.filter((_,i)=>i%2==+nua):CO0;
(async()=>{const {b,pg,errs}=await L.open(path.resolve(__dirname,'../../../game'),{gender:'nam',w:1280,h:720,forge:6,dsf:dpr,compat:false});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(1500);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));
for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
await pg.evaluate(()=>clearInterval(__auto));let hong=0,n=0;
const cdp=await pg.context().newCDPSession(pg);
for(const [w,h] of CO){const tho=h<=450&&w>800?59:0;/* iPhone ngang có tai thỏ */await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{left:tho,right:tho,bottom:tho?21:0,top:0}});await pg.setViewportSize({width:w,height:h});
 for(const kich of ['day','khien','trum']){
  const r=await pg.evaluate(async kich=>{const P=TDST.P,S=TDST.S,G=TDST.G;G.ttlHold=0;
   if(kich==='trum'&&!G.boss){G.wave=10;G.boss=TDST.spawnEnemy('boss',P.x+260,P.y)}
   for(let i=0;i<14;i++){P.hp=S.hp*(kich==='khien'?.9:1);P.mp=S.mp;P.ward=kich==='khien'?{k:'x',hp:S.hp*2,until:1e9}:null;if(G.boss)G.boss.hp=G.boss.mhp;if(kich!=='trum'&&!G.boss)G.wK=G.wTarget-1;__step(1000/60)}
   await new Promise(r=>setTimeout(r,kich==='day'?1300:60));for(let i=0;i<8;i++){P.hp=S.hp*(kich==='khien'?.9:1);P.mp=S.mp;if(G.boss)G.boss.hp=G.boss.mhp;__step(1000/60)}
   const R=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.width?r:null},loi=[],V=R('#vbars'),k=V.width/1488;
   // lòng ống thật trong ảnh khung 1488x220: x 196..1372, máu y 45..112, nội lực 115..167 (sai số 1px khung)
   const ong={'#hpfill':[45,112],'#hpshd':[45,112],'#mpfill':[115,167]};
   if(Math.abs(V.width/V.height-1488/220)>.12)loi.push('khung máu méo '+(V.width/V.height).toFixed(2));
   for(const s in ong){const r=R(s);if(!r){if(s!=='#hpshd')loi.push('mất '+s);continue}const y=ong[s],e=Math.max(1,2*k);
    if(r.left<V.left+196*k-e||r.right>V.left+1372*k+e||r.top<V.top+y[0]*k-e||r.bottom>V.top+y[1]*k+e)loi.push(s+' lòi '+[r.left-V.left-196*k,r.right-V.left-1372*k,r.top-V.top-y[0]*k,r.bottom-V.top-y[1]*k].map(x=>x.toFixed(1)))}
   const H=R('#hb2 .kh'),F=R('#hb2 .fl');if(H&&F){const q=H.height/295;if(H.width/q<1494-20||H.width/q>1494+224+20)loi.push('khung trên méo');if(Math.abs(F.left-H.left)>1||Math.abs(F.width-H.width)>1||Math.abs(F.top-H.top-142*q)>1||Math.abs(F.height-64*q)>1)loi.push('ruột trên lệch '+[F.left-H.left,F.width-H.width,F.top-H.top-142*q,F.height-64*q].map(x=>x.toFixed(1)))}else loi.push('mất thanh trên');
   if(V.left<0||V.right>innerWidth||V.bottom>innerHeight)loi.push('khung máu ra ngoài màn');const de=(a,b)=>a&&b&&a.left<b.right-2&&a.right>b.left+2&&a.top<b.bottom-2&&a.bottom>b.top+2;
   for(const s of['#godBtn','#godTxt','#dashBtn','#skills .sk'])if(de(V,R(s)))loi.push('khung máu đè '+s);{const A=R('#ava .avn'),B=R('#hb2');if(A&&B&&A.right>B.left-3)loi.push('bảng tên chạm thanh tiến độ '+(A.right-B.left).toFixed(0));const Q=R('#quests');if(A&&Q&&A.width>Q.width*.82)loi.push('bảng tên dài '+(A.width/Q.width*100).toFixed(0)+'% thẻ nhiệm vụ');const Vg=R('#avaBtn .av4v');if(Vg&&Vg.left<0)loi.push('vòng ảnh bị mép màn cắt')}if(de(R('#comboDigits'),R('#pauseBtn')))loi.push('Liên kích đè Tạm dừng');return loi},kich);
  n++;if(r.length){hong++;console.log('HỎNG',w+'x'+h,'dpr'+dpr,kich,r.join(' | '))}
  if(out&&out!=='-'&&kich==='khien')await pg.screenshot({path:`${out}/kt_${w}x${h}_${dpr}.png`})}}
const e=errs.filter(x=>!/404/.test(x));console.log(hong||e.length?'HỎNG':'ĐẠT',(n-hong)+'/'+n,'dpr',dpr,e);await b.close();process.exit(hong||e.length?1:0)})()
