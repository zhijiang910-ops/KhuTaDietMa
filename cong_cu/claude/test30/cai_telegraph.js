// Boss Telegraph Engine: hình cảnh báo = hình trúng, sát thương đúng tại T. NODE_PATH=$(npm root -g) node cai_telegraph.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true,forge:6});
 await pg.evaluate(()=>{TDST.EV("save.prof.sect='maoson';save.prof.weapon='kiem';persist();showLobby()")});await pg.waitForTimeout(900);
 await pg.evaluate(()=>{TDST.EV("document.querySelector('#lbGo').click()");setTimeout(()=>{const g=document.querySelector('#startBtn');g&&g.click()},700)});await pg.waitForTimeout(3500);
 const R=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,S=TDST.S;const out={};
  const shapes={
   circle:{h:{kind:'circle',r:90},in:[[0,0],[60,0]],outp:[[200,0]]},
   ring:{h:{kind:'circle',r:200,ring:120},in:[[160,0],[0,-170]],outp:[[0,0],[60,0],[400,0]]},
   cone:{h:{kind:'cone',r:200,ang:0,sp:1.6},in:[[120,0],[100,50]],outp:[[-100,0],[0,150],[300,0]]},
   line:{h:{kind:'line',ang:0,len:300,w:50},in:[[100,0],[250,10]],outp:[[100,80],[-80,0],[400,0]]},
   cross:{h:{kind:'cross',ang:0,len:300,w:50},in:[[100,0],[0,-100],[0,0]],outp:[[100,100],[-100,-100]]}};
  const hurt=[];const orig=TDST.EV("hurtPlayer");
  for(const [name,sp] of Object.entries(shapes)){out[name]={ok:true,detail:[]};
   for(const [kind,pts] of [['in',sp.in],['outp',sp.outp]])for(const [ox,oy] of pts){
    G.haz=[];G.enemies=[];G.spawnQ=[];G.eproj=[];if(G.cai)G.cai.on=false;P.inv=0;P.hp=S.hp;P.x=1200;P.y=1000;const h0=P.hp;
    const h=Object.assign({x:1200-ox,y:1000-oy,T:0.5,t:0,dmg:20,src:null},sp.h);G.haz.push(h);
    // trước T không được trúng
    for(let f=0;f<20;f++){__step(1000/60);P.x=1200;P.y=1000;P.inv=0;G.enemies=[];G.spawnQ=[];G.eproj=[]}
    const early=h0-P.hp;
    for(let f=0;f<30;f++){__step(1000/60);P.x=1200;P.y=1000;P.inv=0;G.enemies=[];G.spawnQ=[];G.eproj=[]}
    const dmg=h0-P.hp>0;const exp=kind==='in';
    const pred=TDST.EV("hazInside").call(null,h,1200,1000,P.r);
    out[name].detail.push({kind,ox,oy,early:early>0,hit:dmg,pred});
    if(early>0||dmg!==exp||pred!==exp)out[name].ok=false}}
  return out});
 console.log(JSON.stringify(Object.fromEntries(Object.entries(R).map(([k,v])=>[k,v.ok])),null,1));
 for(const [k,v] of Object.entries(R))if(!v.ok)console.log(k,JSON.stringify(v.detail));
 const ok=Object.values(R).every(v=>v.ok);
 console.log('lỗi trang:',errs.length,[...new Set(errs.map(String))].slice(0,5),ok?'PASS':'FAIL');await b.close()})();
