// 07/12 xuất hiện 2 lớp + chống spam + phần thưởng chính + hook Dị Sự Lục + idempotent sang ải mới.
// NODE_PATH=$(npm root -g) node disu_spawn.js <ra> [WxH]
const path=require('path');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');
const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'852x393').split('x').map(Number);
const step=(pg,n=1)=>pg.evaluate(n=>{for(let i=0;i<n;i++){if(TDST.P)TDST.P.inv=1;__step(1000/60)}},n);
const SEED={prof:{name:'Thu',gender:'nam',weapon:'kiem',hair:0,hairC:0,lv:12,exp:0,created:1},inv:[{id:'sw6',slot:'vk',tier:1,st:1,name:'Kiếm',base:{dmgW:5},aff:[],forge:0}],eq:{vk:'sw6'},forgeSeen:{6:1,9:1},tut:1,linhhon:0};
(async()=>{const {b,pg,errs}=await L.open(ROOT,{w:W,h:H,dsf:2,mobile:true,seed:false});
 const R=[];const ok=(c,m)=>R.push((c?'ĐẠT  ':'LỖI  ')+m);
 await pg.addInitScript(s=>{if(!sessionStorage.__sd){sessionStorage.__sd=1;localStorage.setItem('tdst',s)}},JSON.stringify(SEED));
 await pg.evaluate(()=>sessionStorage.clear());
 const calm=()=>pg.evaluate(()=>{const G=TDST.G;G.wTarget=1e9;G.waveDur=1e9;G.evT=1e9;for(const e of G.enemies)if(!e._di)e.dead=true;G.spawnQ=[];G.spawnAcc=-1e9});
 const fresh=async()=>{await pg.evaluate(()=>TDST.newRun());await pg.waitForTimeout(1800);await step(pg,20);await calm();await pg.evaluate(()=>{const G=TDST.G;G.sw=3;G.level=12;G.coins=300;TDST.saveCP('ready',3)})};
 const reload=async()=>{await pg.reload();await pg.waitForTimeout(3000);await pg.evaluate(()=>TDST.resumeCP());await pg.waitForTimeout(1800);await step(pg,20);await calm()};
 try{
 await pg.reload();await pg.waitForTimeout(3000);await fresh();
 // 1) lớp 2: tỉ lệ chặng đủ điều kiện theo hạt giống
 const p=await pg.evaluate(()=>{const d=TDST.diDeck();let n=0;for(let k=0;k<20000;k++)if(TDST.diRandAt(TDST.diHash(d.ps+'|'+k),0)<TDST.DISU_CFG.runP)n++;return n/20000});
 ok(Math.abs(p-0.24)<0.015,'Lớp 2: tỉ lệ chặng có Dị Sự ≈24%: '+p.toFixed(3));
 // 2) mô phỏng lượt hoàn chỉnh (5 ải), 1 hoặc 2 cơ hội/ải, điều kiện tự nhiên thật (map amdia, cấp 12)
 const sim=await pg.evaluate(()=>{const G=TDST.G,out={};G.level=12;TDST.save.linhhon=5;window.__diElig=null;const s=TDST.save.disu,dk0=JSON.stringify(s.deck);
  for(const opp of[1,2,3]){s.deck={k:0,p:0,used:0,ps:'sim'+opp,cl:{},clr:''};let hit=0,max=0;for(let r=0;r<3000;r++){TDST.EV('diRunNew()');let n=0;for(let sw=1;sw<=5;sw++){G.sw=sw;for(let i=0;i<opp;i++){G.ev=null;TDST.evRoll();if(G.ev&&G.ev.id==='disu')n++}G.ev=null;TDST.diDeckClear()}if(n)hit++;max=Math.max(max,n)}out[opp]={rate:+(hit/3000).toFixed(3),max}}
  s.deck=JSON.parse(dk0);TDST.EV('diRunNew()');return out});
 ok(sim[2].rate>=0.18&&sim[2].rate<=0.25&&sim[1].max<=1&&sim[2].max<=1&&sim[3].max<=1,'Tỉ lệ có Dị Sự / lượt hoàn chỉnh, tối đa 1 (cơ hội/ải: kết quả) '+JSON.stringify(sim));
 // 3) chống spam thoát vào lại: 30 lần vào lại không đổi chặng, không quay lại được điều kiện
 const spam=await pg.evaluate(()=>{const s=TDST.save.disu;s.deck={k:7,p:2,used:0,ps:'spam',cl:{},clr:''};const e0=TDST.diElig();let same=0;
  for(let i=0;i<30;i++){TDST.EV('diRunNew()');TDST.G.sw=1;if(TDST.diElig()===e0&&s.deck.k===7&&s.deck.p===2)same++}TDST.G.sw=1;TDST.diDeckClear();TDST.diDeckClear();TDST.diDeckClear();return{e0,same,p:s.deck.p,k:s.deck.k}});
 ok(spam.same===30&&spam.p===3&&spam.k===7,'Thoát vào lại 30 lần không vượt ải: chặng và điều kiện giữ nguyên; vượt 1 ải gọi 3 lần chỉ đếm 1 '+JSON.stringify(spam));
 const used=await pg.evaluate(()=>{const s=TDST.save.disu,G=TDST.G;let ps='';for(let i=0;i<500;i++){ps='u'+i;if(TDST.diRandAt(TDST.diHash(ps+'|0'),0)<.24)break}s.deck={k:0,p:0,used:0,ps,cl:{},clr:''};TDST.EV('diRunNew()');G.sw=3;G.level=12;const a=TDST.diElig();let got=0;for(let i=0;i<200&&!got;i++){G.ev=null;TDST.evRoll();if(G.ev&&G.ev.id==='disu')got=1}G.ev=null;const b=TDST.diElig();TDST.EV('diRunNew()');const c=TDST.diElig();for(let sw=1;sw<=5;sw++){G.sw=sw;TDST.diDeckClear()}return{a,got,b,c,d:TDST.diElig(),k:s.deck.k}});
 ok(used.a&&used.got&&!used.b&&!used.c&&used.k===1,'Đã gặp Dị Sự: hết lượt của chặng, vào lượt mới vẫn không gặp lại tới khi vượt đủ 5 ải '+JSON.stringify(used));
 // 4) phần thưởng chính + hook Dị Sự Lục
 await fresh();const rw=await pg.evaluate(()=>{const G=TDST.G,P=TDST.P,got=[];window.DISU_HOOKS.push(d=>got.push(d.kind));const m0=JSON.stringify(TDST.EV('mats()'));const n0=TDST.save.inv.length;
  G.ev=null;TDST.diStart('huyetquan');window.__diR=0;TDST.EV('evWin(G.ev,{c:1,g:"big"},"thử")');window.__diR=null;const it=TDST.save.inv.slice(n0).find(x=>x.excl);
  return{got,m0,m1:JSON.stringify(TDST.EV('mats()')),it:it&&{n:it.name,x:it.excl},lib:TDST.save.disu.lib.huyetquan}});
 ok(rw.it&&rw.it.x==='huyetquan'&&/^異 /.test(rw.it.n)&&rw.m0!==rw.m1,'Thưởng chính: đồ độc quyền + nguyên liệu cường hóa '+JSON.stringify(rw.it)+' '+rw.m0+'→'+rw.m1);
 ok(rw.got.includes('seen')&&rw.got.includes('rew')&&rw.lib.seen>=1&&rw.lib.done>=1&&rw.lib.rew.excl>=1&&rw.lib.found>0,'Hook Dị Sự Lục: lib '+JSON.stringify(rw.lib)+' sự kiện '+rw.got.join(','));
 // 5) idempotent: Châu Báu (−40% HP) ở ải 3, sang checkpoint ải 4 rồi tải lại 2 lần: HP đầy, tiền không cộng lại
 const c0=await pg.evaluate(()=>{const G=TDST.G;G.ev=null;TDST.P.hp=TDST.S.hp;TDST.diStart('huyetquan');window.__diR=0.95;TDST.hqOpen(G.ev,2);window.__diR=null;const hp3=+(TDST.P.hp/TDST.S.hp).toFixed(3);G.ev=null;TDST.P.hp=TDST.S.hp;G.sw=4;TDST.saveCP('ready',4);return{hp3,c:G.coins,cp:TDST.save.cp.coins}});
 await reload();const a1=await pg.evaluate(()=>({hp:+(TDST.P.hp/TDST.S.hp).toFixed(3),c:TDST.G.coins}));
 await reload();const a2=await pg.evaluate(()=>({hp:+(TDST.P.hp/TDST.S.hp).toFixed(3),c:TDST.G.coins}));
 ok(c0.hp3===0.6&&a1.hp===1&&a2.hp===1&&a1.c===a2.c&&a1.c===c0.c,'Idempotent: sang ải mới không trừ HP/tiền cũ, tải lại 2 lần như nhau '+JSON.stringify({c0,a1,a2}));
 }catch(x){R.push('DỪNG: '+x.message.split('\n')[0])}
 console.log(R.join('\n'));const E=errs.map(String).filter(x=>!/404/.test(x));console.log('lỗi trang (trừ 404):',E.length,E.slice(0,6));await b.close()})();
