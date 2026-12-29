// Dò mọi lần gọi Math.random trong lúc update() chạy và nơi gọi: node rng_scan.js  → danh sách hàm còn dùng ngẫu nhiên chung
const path=require('path');const L=require('../rec_lib');
(async()=>{for(const [sect,w] of [['maoson','kiem'],['thiencuong','quyen']]){const {b,pg}=await L.open(path.join(__dirname,'../../../game'),{gender:'nam',w:852,h:393});
 await pg.addInitScript(([s,w])=>{const o=JSON.parse(localStorage.getItem('tdst'));o.prof.sect=s;o.prof.weapon=w;localStorage.setItem('tdst',JSON.stringify(o))},[sect,w]);await pg.reload();await pg.waitForTimeout(2500);
 console.log(sect,await pg.evaluate(()=>{const E=x=>TDST.EV(x);clearInterval(__auto);E('render=function(){};loadGate=function(){};window.__LOADING=false;if(window.TTL){TTL.onWave=function(){};TTL.reset()}');
  const C={},M=Math.random;let ph='dựng';Math.random=function(){const st=new Error().stack.split('\n').slice(2,6).map(l=>(l.match(/at (?:Object\.)?([\w.$<>]+)/)||[])[1]).filter(n=>n&&!/^(rnd|pick|Object.*|Array.*)$/.test(n));const k=ph+':'+(st[0]||'?')+'<'+(st[1]||'');C[k]=(C[k]||0)+1;return M()};
  E('newRun(true)');E('startWave(1)');E('G.evT=1e9;G.ttlHold=0');ph='trận';for(const s of TDST.P.kit.act)s.lvl=1;for(let i=0;i<1200;i++){if(i%70===0){for(const s of TDST.P.kit.act)s.cd=0;TDST.P.mp=99;dispatchEvent(new KeyboardEvent('keydown',{code:['KeyQ','KeyF','KeyC','KeyX','Space'][(i/70)%5]}))}__step(1000/60)}
  return Object.entries(C).sort((a,b)=>b[1]-a[1]).filter(([k])=>!/part|burst|num|Fx|fx|sfx|draw|hud|cracks|Mist/.test(k.split('<')[0])).map(([k,v])=>k+' '+v).join('\n  ')}));await b.close()}})();
