// Ảnh Ải 2 DEV: gameplay, collision debug, GIF phá vật thể, che khuất. NODE_PATH=... node ht2_visual.js <ra> [WxH]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);fs.mkdirSync(OUT,{recursive:true});
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true});
 await pg.goto('http://game.test/?dev=1&ht2='+(process.env.HTQ||'1'));await pg.waitForTimeout(9000);
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++)__step(1000/60)}});
 
 const cam=()=>pg.evaluate(()=>{const c=TDST.EV('[G.cam.x,G.cam.y,ZOOM,VW,VH]');return c});
 const shot=async (n,keepDev)=>{await pg.evaluate(k=>{for(const id of['trP','labP','perfHud'])document.getElementById(id)&&document.getElementById(id).style.setProperty('display','none','important');const d=document.getElementById('ht2P');if(d)d.style.setProperty('display',k?'':'none','important');__stp(6)},keepDev);await pg.screenshot({path:`${OUT}/${n}_${W}.png`})};
 const tp=(x,y)=>pg.evaluate(([x,y])=>{const G=TDST.G,P=TDST.P;G.enemies.length=0;P.x=x;P.y=y;P._hx=null;G.cam.x=x;G.cam.y=y;P.hp=1e9;__stp(30)},[x,y]);
 await shot('gp_entry',true);
 await tp(836,470);await shot('gp_giua');
 await tp(1330,250);await shot('gp_portal');
 await tp(236,640);await shot('gp_cong_da');  // gần cổng đá (che khuất mái cổng)
 await tp(1086,640);await shot('gp_cay');      // dưới tán cây
 // collision debug
 await pg.evaluate(()=>{__HT2.dbg=true});
 await tp(560,430);await shot('dbg_giua_trai',true);await tp(1180,420);await shot('dbg_giua_phai');
 // che khuất: chân sau gốc cây & dưới tán
 await pg.evaluate(()=>{__HT2.dbg=false});
 const occ=async(x,y,n)=>{await tp(x,y);const r=await pg.evaluate(()=>__HT2.occ.map(o=>o.k+':'+(()=>{const P=TDST.P;return P.x>o.x-45&&P.x<o.x+o.w+45&&P.y>o.y&&P.y-130<o.y+o.h&&P.y<o.sortY})()).join(' '));console.log(n,r);await shot(n)};
 await occ(1100,700,'occ_tree_behind');await occ(1100,930,'occ_tree_front');await occ(150,760,'occ_gate_behind');await occ(150,930,'occ_gate_front');
 // GIF phá vật thể (D01)
 await pg.evaluate(()=>{for(const id of['trP','labP','perfHud','ht2P'])document.getElementById(id)&&document.getElementById(id).style.setProperty('display','none','important');TDST.EV('ht2Dst()');const G=TDST.G,P=TDST.P,b=G.brk.find(x=>x.id==='D01');G.enemies.length=0;P.x=b.x+10;P.y=b.y+74;P._hx=null;G.cam.x=b.x;G.cam.y=b.y-30;P.hp=1e9});
 const frames=[];let brokenAt=-1;
 for(let f=0;f<60*5;f++){await pg.evaluate(()=>__stp(1));if(f%3===0){const c=await cam();const o=await pg.evaluate(()=>{const b=TDST.G.brk.find(x=>x.id==='D01');return{x:b.x,y:b.y,dead:b.dead}});if(o.dead&&brokenAt<0)brokenAt=f;const sx=(o.x-c[0])*c[2]+c[3]/2,sy=(o.y-c[1])*c[2]+c[4]/2;const w=Math.min(c[3],260),h=Math.min(c[4],200);
   const clip={x:Math.max(0,Math.min(c[3]-w,sx-w/2)),y:Math.max(0,Math.min(c[4]-h,sy-h*0.7)),width:w,height:h};await pg.screenshot({path:`${OUT}/gif_${String(frames.length).padStart(3,'0')}.png`,clip});frames.push(f)}
  if(brokenAt>=0&&f>brokenAt+60)break}
 console.log('vỡ ở khung',brokenAt,'số ảnh',frames.length);
 console.log('lỗi',errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String));await b.close()})();
