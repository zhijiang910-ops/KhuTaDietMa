// Dị Sự trên map DEV có mặt nạ (Ngoại/Nội Vi): vị trí Dị Sự + quái Dị Sự phải nằm trong vùng đi được, không xuyên vật cản. NODE_PATH=... node ht2_disu.js <ra.json> [WxH] [sw]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'ht2_disu.json';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const SW=process.argv[4]||'1';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:1,mobile:true});
 await pg.goto('http://game.test/?dev=1&ht2=route&sw='+SW);await pg.waitForTimeout(9000);
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;TDST.P.inv=1;__step(1000/60)}}});
 await pg.addStyleTag({content:'#trP,#labP{display:none!important}'});
 const R={map:await pg.evaluate(()=>TDST.G.cfg.map),keys:{}};
 for(const k of['quytannuong','huyetquan','ambinh','daotuong','quythi']){
  const rr=[];
  for(const at of[[700,700],[1300,420],[300,600],[1000,850],[600,360]]){
   const o=await pg.evaluate(([k,at])=>{const G=TDST.G,P=TDST.P;G.ev=null;G.qs=[];for(const e of G.enemies)e.dead=true;G.spawnQ=[];G.spawnAcc=-1e9;G.evT=1e9;P.x=at[0];P.y=at[1];P._hx=null;G.cam.x=P.x;G.cam.y=P.y;const e=TDST.diStart(k);const E=G.ev;
    const pos=[];if(E)pos.push(['ev',E.x,E.y]);for(const x of G.enemies)if(!x.dead&&x._di)pos.push(['mob',x.x,x.y,x.r]);return{started:!!e,pos:pos.map(p=>({t:p[0],x:+p[1].toFixed(0),y:+p[2].toFixed(0),sdf:+ht2Sdf(p[1],p[2]).toFixed(1)}))}},[k,at]);
   await pg.evaluate(()=>__stp(60*6));
   const o2=await pg.evaluate(()=>{const G=TDST.G;const bad=[];let n=0;for(const x of G.enemies)if(!x.dead&&x._di){n++;const c=ht2Clr(x.r*0.8),s=ht2Sdf(x.x,x.y);if(s<c-1.5)bad.push([x.x|0,x.y|0,+s.toFixed(1)])}return{mobs:n,bad,ev:G.ev?{mode:G.ev.mode,x:+G.ev.x.toFixed(0),y:+G.ev.y.toFixed(0),sdf:+ht2Sdf(G.ev.x,G.ev.y).toFixed(1)}:null}});
   rr.push({at,start:o,after6s:o2})}
  R.keys[k]=rr}
 R.errs=errs.filter(e=>!/404|Failed to load|net::/.test(String(e))).slice(0,6).map(String);
 fs.writeFileSync(OUT,JSON.stringify(R,null,1));
 for(const k in R.keys)console.log(k,R.keys[k].map(r=>(r.start.started?'ok':'KHÔNG')+' minSdf '+Math.min(...r.start.pos.map(p=>p.sdf),999)+' bad '+r.after6s.bad.length).join(' | '));console.log('errs',R.errs);await b.close()})();
