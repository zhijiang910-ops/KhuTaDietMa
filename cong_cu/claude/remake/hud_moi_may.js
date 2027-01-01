// HUD trong trận trên mọi cỡ điện thoại/máy tính bảng thật: không đè nhau, không ra khỏi vùng an toàn, thanh máu đúng giữa, tiền tệ ngang hàng nút dừng, không chữ bị cắt.
// node hud_moi_may.js [thư_mục_ảnh|-] [phần i/n, ví dụ 0/2]
const L=require('../rec_lib'),path=require('path'),out=process.argv[2];
// [tên, rộng, cao, tai thỏ trái phải, thanh Home dưới]; 'S' = Safari còn thanh địa chỉ
const MAY=[['16/15',852,393,59,21],['16 S',734,343,0,21],['16 Pro',874,402,62,21],['16 Pro Max / 17 Pro Max',956,440,62,21],['16 Pro Max S',832,390,0,21],['16 Plus / 15 Pro Max',932,430,59,21],['17 Air',912,420,68,21],['13/14',844,390,47,21],['13 S',750,342,0,21],['13 mini',812,375,50,21],['XR/11',896,414,48,21],['SE',667,375,0,0],['SE S',667,331,0,0],['SE1',568,320,0,0],
 ['Galaxy S',780,360,32,0],['Galaxy S Ultra',915,412,32,0],['Pixel',892,412,40,0],['Android 360',640,360,0,0],['Android 360 tab',740,300,0,0],['Fold mở',884,1104/1.5|0,0,0],['iPad mini',1133,744,0,20],['iPad',1180,820,0,20],['iPad Pro',1366,1024,0,20]];
const [pi,pn]=(process.argv[3]||'0/1').split('/').map(Number),DS=MAY.filter((_,i)=>i%pn===pi);
(async()=>{const {b,pg,errs}=await L.open(path.resolve(__dirname,'../../../game'),{gender:'nam',w:852,h:393,forge:6,dsf:1,mobile:true,compat:false});
await pg.goto('http://game.test/?hw=1');await pg.waitForTimeout(1200);await pg.evaluate(()=>TDST.EV("newRun(true);startWave(2)"));
for(let i=0;i<60;i++){await pg.waitForTimeout(200);if(await pg.evaluate(()=>!window.__LOADING&&TDST.G&&TDST.G.state==='play'))break}
await pg.evaluate(()=>{const q=document.querySelector('#quests');if(!q.querySelector('.ttlSeal')&&window.TTL){const s=document.createElement('img');s.className='ttlSeal';q.appendChild(s)}TDST.EV("save.ngoc=12500;save.linhhon=340;P.combo=128")});
const c=await pg.context().newCDPSession(pg);let hong=0;
for(const [ten,w,h,t,d] of DS){await c.send('Emulation.setSafeAreaInsetsOverride',{insets:{left:t,right:t,bottom:d,top:0}});await pg.setViewportSize({width:w,height:h});await pg.waitForTimeout(900);
 const r=await pg.evaluate(([t])=>{const loi=[],W=innerWidth,H=innerHeight,R=e=>{if(typeof e==='string')e=document.querySelector(e);if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width&&s.visibility!=='hidden'&&s.display!=='none'?r:null};
  const K={'khung tên':R('#ava .avn'),'ảnh':R('#avaBtn'),'nhiệm vụ':R('#quests'),'thanh ải':R('#hb2')||R('#hb5'),'đồng':R('#coins'),'hồn':R('#souls'),'dừng':R('#pauseBtn'),'liên kích':R('#combov'),'máu':R('#vbars'),'thần giáng':R('#godBtn'),'chữ thần giáng':R('#godTxt'),'lướt':R('#dashBtn')};
  document.querySelectorAll('#skills .sk').forEach((e,i)=>{const r=R(e);if(r)K['nút '+(e.dataset.i||i)]=r});const J=window.joyCenter?joyCenter():null;{const j=R('#joy');if(j)K['cần']=j}
  const tron=n=>/^nút|lướt|thần giáng$|cần/.test(n),N=Object.keys(K).filter(n=>K[n]),ok=new Set(['khung tên|ảnh','thần giáng|chữ thần giáng']);
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=K[N[i]],b=K[N[j]];if(ok.has(N[i]+'|'+N[j]))continue;let de;
   if(tron(N[i])&&tron(N[j])){const q=(a.width+b.width)/2-Math.hypot(a.left+a.width/2-b.left-b.width/2,a.top+a.height/2-b.top-b.height/2);de=q>2.5}else de=Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;if(de)loi.push(N[i]+' đè '+N[j])}
  for(const n of N){const r=K[n];if(r.left<t*.3-3||r.right>W-t*.3+3||r.top<-2||r.bottom>H+2)loi.push(n+' sát/ra mép '+[r.left,r.top,r.right,r.bottom].map(Math.round))}
  const m=K['máu'];if(m&&Math.abs((m.left+m.right)/2-W/2)>3)loi.push('máu lệch giữa '+Math.round((m.left+m.right)/2-W/2));
  const mid=r=>(r.top+r.bottom)/2;if(K['đồng']&&K['dừng']&&Math.abs(mid(K['đồng'])-mid(K['dừng']))>3)loi.push('tiền và nút dừng lệch hàng');
  for(const s of['#coinv','#soulv','#qHead b','#godTxt','#dashBtn>span','#ava .nm'])document.querySelectorAll(s).forEach(e=>{if(R(e)&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=='visible')loi.push('chữ bị cắt '+s)});
  return loi},[t]);if(r.length)hong++;console.log(r.length?'HỎNG':'đạt ',ten,w+'x'+h,r.join(' | '));if(out&&out!=='-')await pg.screenshot({path:`${out}/may_${w}x${h}.png`})}
const e=errs.filter(x=>!/404/.test(x));console.log(hong||e.length?'HỎNG':'ĐẠT',(DS.length-hong)+'/'+DS.length,e);await b.close();process.exit(hong?1:0)})()
