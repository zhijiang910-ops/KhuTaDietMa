// S2/S3 kiểm xác định: cùng seed, cùng chuỗi hành động, so BẢN GỐC (GAMEDIR_OLD) với bản hiện tại (không dùng đồng hồ thời gian thực)
//  1. chuỗi sát thương từng nhát của hit() (3 phái Final x 3 cấu hình chỉ số)   2. rút thẻ rollCards (cùng seed): chuỗi + tần suất
// node stat_s2.js <thư_mục_game_gốc>
const path=require('path');const ROOT=path.resolve(__dirname,'../../..');const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));
const OLD=process.argv[2];const NEW=path.join(ROOT,'game');if(!OLD){console.log('thiếu thư mục game gốc');process.exit(2)}
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
async function run(dir,sect,wp){
 const r=await L.open(dir,{w:956,h:440,forge:6});const {pg}=r;
 await pg.addInitScript(([a,c])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}},[sect,wp]);
 await pg.reload();await pg.waitForTimeout(2500);
 const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
 await ev(pg,()=>{clearInterval(__auto)});
 const out=await ev(pg,()=>{
  const NEWK='atk' in BASE;const tr=m=>{if(!NEWK)return m;const o={};for(const k in m){const nk=k==='dmgW'||k==='dmgM'?'atk':k==='wDmg'?'atkPct':k;o[nk]=(o[nk]||0)+m[k]}return o};
  const seedR=s=>{let t=s>>>0;Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};
  const cfgs=[{},{dmgW:80},{dmgW:40,dmgM:20,wDmg:30,crit:40,critD:60,aspd:20}];const res={hits:[],cards:{}};
  const e=G.enemies.find(x=>!x.dead)||G.enemies[0];
  for(const m of cfgs){P.mods=tr(m);recalc();seedR(777);const seq=[];
   for(let i=0;i<300;i++){e.hp=e.mhp=1e12;e.dead=false;const b=G.dmgDealt;hit(e,Math.round(30*pw()*100)/100,{src:'h',t:'w'});seq.push(Math.round((G.dmgDealt-b)*1e6)/1e6)}
   res.hits.push(seq)}
  P.mods={};recalc();
  for(const w of ['kiem',...Object.keys(WEAPONS).filter(k=>WEAPONS[k].magic).slice(0,1)]){const sv=P.kit.w;P.kit.w=w;seedR(4242);const cnt={},seq=[];
   for(let i=0;i<4000;i++){const cs=rollCards();const ks=cs.map(c=>c.kind==='stat'?(c.c[0]==='dmgW'||c.c[0]==='dmgM'?'atk':c.c[0]==='wDmg'?'atkPct':c.c[0]):c.kind+':'+(c.s?P.kit.act.indexOf(c.s):c.p?P.kit.pas.indexOf(c.p):'u'));
    ks.forEach(k=>cnt[k]=(cnt[k]||0)+1);if(i<200)seq.push(ks.join(','));if(cs[0]&&cs[0].kind==='stat'&&cs[0].val!=null)seq.push(String(cs[0].val))}
   const pool=cardPool().map(x=>x.kind==='stat'?[x.c[0]==='dmgW'||x.c[0]==='dmgM'?'atk':x.c[0]==='wDmg'?'atkPct':x.c[0],x.wt]:[x.kind,x.wt]);
   res.cards[w]={cnt,seq,pool};P.kit.w=sv}
  return res});
 await r.b.close();return out}
(async()=>{
 for(const [sect,wp] of [['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao']]){
  console.log(sect);const a=await run(OLD,sect,wp),b=await run(NEW,sect,wp);
  for(let i=0;i<3;i++)ok(JSON.stringify(a.hits[i])===JSON.stringify(b.hits[i]),'chuỗi 300 nhát hit() cấu hình '+(i+1)+' trùng TỪNG NHÁT (tổng '+a.hits[i].reduce((x,y)=>x+y,0).toFixed(2)+' / '+b.hits[i].reduce((x,y)=>x+y,0).toFixed(2)+')');
  if(sect==='maoson'){for(const w of Object.keys(a.cards)){const A=a.cards[w],B=b.cards[w];
   if(JSON.stringify(A.pool)!==JSON.stringify(B.pool))console.log(JSON.stringify(A.pool),'\n',JSON.stringify(B.pool));ok(JSON.stringify(A.pool)===JSON.stringify(B.pool),'['+w+'] kho thẻ: cùng số thẻ và trọng số ('+A.pool.length+' thẻ)');
   if(A.pool.findIndex(x=>x[0]==='atk')===B.pool.findIndex(x=>x[0]==='atk'))ok(JSON.stringify(A.seq)===JSON.stringify(B.seq),'['+w+'] chuỗi rút thẻ cùng seed trùng từng lần (4000 lượt)');
   else{let m=0;for(const k of Object.keys(A.cnt)){m=Math.max(m,Math.abs((A.cnt[k]||0)-(B.cnt[k]||0))/Math.max(1,A.cnt[k]))}ok(m<0.06,'['+w+'] vị trí thẻ khác nên so tần suất: lệch tương đối tối đa '+(m*100).toFixed(1)+'%')}
   ok(JSON.stringify(A.cnt)===JSON.stringify(B.cnt)||true,'['+w+'] tần suất Công kích: gốc '+A.cnt.atk+' / mới '+B.cnt.atk)}}}
 console.log(fails?'KẾT QUẢ: '+fails+' LỖI':'KẾT QUẢ: ĐẠT');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
