// Bản test tổng thể ?test=1: mở link duy nhất, vào ải, đánh thường + Q + HUD. NODE_PATH=$(npm root -g) node test_all.js <ra> [WxH] [extraQuery]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);const XQ=process.argv[4]||'';
(async()=>{const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,dsf:2,mobile:true});
 await pg.addInitScript(()=>{try{const o=JSON.parse(localStorage.getItem('tdst'));if(o&&o.prof){o.prof.sect='maoson';o.prof.weapon='kiem';localStorage.setItem('tdst',JSON.stringify(o))}}catch(e){}});
 await pg.goto('http://game.test/?test=1'+(XQ?'&'+XQ:''));await pg.waitForTimeout(9000);
 console.log('url',await pg.evaluate(()=>location.search));
 await pg.evaluate(()=>{clearInterval(__auto);window.__stp=n=>{for(let i=0;i<n;i++){TDST.P.hp=1e9;__step(1000/60)}}});
 const st=await pg.evaluate(()=>({map:TDST.G.cfg&&TDST.G.cfg.map,route:!!TDST.G.route,state:TDST.G.state,kit:TDST.P.kit&&TDST.P.kit.w,hm318:!!(window.HM318&&HM318.ok),nkq:!!(window.NKQ&&NKQ.ok),msv7:!!window.MSV7,ttl:!!window.TTL,art2:!!window.ART2,av4:/av4=/.test(location.search)}));
 console.log(JSON.stringify(st));await pg.screenshot({path:OUT+'/t0_start.png'});
 await pg.evaluate(()=>__stp(240));await pg.screenshot({path:OUT+'/t1_240f.png'});await pg.evaluate(()=>{if(window.TTL&&TTL.snap)TTL.snap()});await pg.evaluate(()=>__stp(900));await pg.screenshot({path:OUT+'/t1b_play.png'});
 // chạy + đánh: ép vài quái gần, bấm Q
 await pg.evaluate(()=>{const P=TDST.P;for(const s of P.kit.act)s.cd=0;P.mp=999});
 await pg.keyboard.press('KeyQ');await pg.evaluate(()=>__stp(40));await pg.screenshot({path:OUT+'/t2_q.png'});await pg.evaluate(()=>__stp(60));await pg.screenshot({path:OUT+'/t3_after_q.png'});
 const info=await pg.evaluate(()=>({kills:TDST.G.kills,en:TDST.G.enemies.length,fx:TDST.G.fx.length,st:window.HM318&&HM318.state}));console.log(JSON.stringify(info));
 console.log('errs',[...new Set(errs.map(String))].filter(e=>!/404|Failed|net::/.test(e)).slice(0,6));await b.close()})();
