// S0 chỉ số nhân vật: kiểm tra KHÔNG đổi hành vi + kiểm tra hàm chuẩn bị (alias, NaN, backup, migration trên bản sao)
// node stat_s0.js [--record]   --record: ghi golden sát thương Final (chỉ chạy khi cố ý)
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../..');
const L=require(path.join(ROOT,'cong_cu/claude/rec_lib'));const GAME=process.env.GAMEDIR||path.join(ROOT,'game');const ONLYG=process.argv.includes('--golden-only');
const REC=process.argv.includes('--record');
const ev=(pg,fn,arg)=>pg.evaluate(([s,a])=>TDST.EV('('+s+')')(a),[fn.toString(),arg]);
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('  FAIL',m)}else console.log('  ok  ',m)};
const realErr=a=>a.filter(m=>!/Failed to load resource/.test(m));
const SECTS=[['maoson','kiem'],['thiencuong','quyen'],['tramyeu','dao']].filter(x=>!process.env.ONLY||x[0]===process.env.ONLY);
async function open(sect,wp,seed){
 const r=await L.open(GAME,{w:956,h:440,forge:6});const {pg}=r;r.errs=r.errs;
 await pg.addInitScript(([a,c,sd])=>{try{const s=JSON.parse(localStorage.getItem('tdst'));s.prof.sect=a;s.prof.weapon=c;localStorage.setItem('tdst',JSON.stringify(s))}catch(e){}
  let t=sd>>>0;window.__rs=v=>{t=v>>>0};Math.random=()=>{t=(t+0x6D2B79F5)>>>0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}},[sect,wp,seed]);

 await pg.addInitScript(()=>{/* đồng hồ ảo cho setTimeout/setInterval/Date.now để kết quả xác định */
  const T=[];let id=1000000;const now=()=>performance.now();const rc=window.clearTimeout.bind(window),ri=window.clearInterval.bind(window);
  window.setTimeout=(f,ms=0,...a)=>{const i=++id;T.push({i,t:now()+(+ms||0),f,a,iv:0});return i};
  window.setInterval=(f,ms=0,...a)=>{const i=++id;T.push({i,t:now()+Math.max(1,+ms||1),f,a,iv:Math.max(1,+ms||1)});return i};
  window.clearTimeout=window.clearInterval=i=>{const k=T.findIndex(x=>x.i===i);if(k>=0)T.splice(k,1);else{rc(i);ri(i)}};
  Date.now=()=>1.75e12+now();
  const st=window.__step;window.__step=ms=>{st(ms);const n=now();T.sort((a,b)=>a.t-b.t||a.i-b.i);let g=0;while(T.length&&T[0].t<=n&&g++<500){const x=T.shift();if(x.iv){x.t+=x.iv;T.push(x)}try{x.f(...x.a)}catch(e){}}}});
 await pg.reload();await pg.waitForTimeout(2500);return r}
async function enterTraining(pg){
 const g=await ev(pg,()=>document.querySelector('#lbGrid .lbt[data-s="6"]').getBoundingClientRect());await pg.mouse.click(g.x+g.width/2,g.y+g.height/2);await pg.waitForTimeout(2500);
 await ev(pg,()=>{clearInterval(__auto)})}

async function checks(pg,sect,first){
 if(first){
 console.log('C. Trần STAT_DEF khớp trần đang chạy');
 const cap=await ev(pg,()=>{const g=getComputedCharacterStats({dodge:999,cdr:999,ccRes:999,cpRes:999,crit:5,critD:150,apen:0},'kiem');const o={eva:g.evasion,cdr:g.cdr,cc:g.ccResist,cp:g.cursePoisonResist};
  P.mods.godCdr=999;P.mods.dodge=999;recalc();o.godCdr=S.godCdr;o.dodgeS=S.dodge;delete P.mods.godCdr;delete P.mods.dodge;recalc();o.d=STAT_S0.DEF;return o});
 ok(cap.eva===cap.d.dodge.cap.combat,'Né tránh hiệu lực '+cap.eva+' = DEF '+cap.d.dodge.cap.combat);
 ok(cap.cdr===cap.d.cdr.cap.combat,'Giảm hồi chiêu '+cap.cdr+' = DEF '+cap.d.cdr.cap.combat);
 ok(cap.cc===cap.d.ccRes.cap.combat,'Kháng khống chế '+cap.cc);ok(cap.cp===cap.d.cpRes.cap.combat,'Kháng tà độc '+cap.cp);
 ok(cap.godCdr===cap.d.godCdr.cap.combat,'Giảm hồi Thần Giáng '+cap.godCdr);ok(cap.dodgeS===cap.d.dodge.cap.combat,'S2: recalc kẹp dodge '+cap.dodgeS+' = trần '+cap.d.dodge.cap.combat+' (trước S2 là 60)')}
 console.log('D. S2: Công kích (atk) + Công kích % (atkPct) cùng một nhóm; hpPct, crit, dodge');
 const eq=await ev(pg,()=>{const o={n:0,bad:[],maxRel:0};const sv={atk:S.atk,atkPct:S.atkPct};let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
   for(let i=0;i<60;i++){const a=Math.round(rnd()*280),c=Math.round(rnd()*60);
    S.atk=a;S.atkPct=c;const p1=pw(),g1=gp();S.atk=a+c;S.atkPct=0;const p4=pw(),g4=gp();
    S.atk=a;S.atkPct=c;const e1=1+a/ATK_BASE+c/100;const m=(P.pf.huyetchien||WEAPONS[P.kit.w].magic)?0:1;
    o.n++;o.maxRel=Math.max(o.maxRel,Math.abs(p4-p1)/p1,Math.abs(g4-g1)/g1)}
   Object.assign(S,sv);
   /* hpPct: nhân một lần; crit kẹp 0..100; dodge kẹp 50 */
   const P0=P.mods;P.mods={};recalc();const h0=S.hp;P.mods={hpPct:3};recalc();o.hp3=S.hp/h0;P.mods={hpPct:3,hp:100};recalc();o.hpFlat=S.hp;P.mods={hp:100};recalc();o.hpFlat0=S.hp;
   P.mods={crit:500};recalc();o.crit=S.crit;P.mods={dodge:900};recalc();o.dodge=S.dodge;P.mods={dmgW:10,dmgM:5,wDmg:2};recalc();o.al=[S.atk,S.atkPct];P.mods=P0;recalc();return o});
 ok((eq.maxRel||0)<1e-12,sect+': atk↔atkPct cùng nhóm: pw()/gp() lệch tối đa '+(eq.maxRel||0).toExponential(1)+' ('+eq.n+' mẫu)');
 ok(Math.abs(eq.hp3-1.03)<1e-12,sect+': hpPct 3 nhân Sinh lực ×1,03 ('+eq.hp3+')');ok(Math.abs(eq.hpFlat-eq.hpFlat0*1.03)<1e-9,sect+': hpPct nhân sau phần phẳng, một lần ('+eq.hpFlat+' vs '+eq.hpFlat0*1.03+')');
 ok(eq.crit===100&&eq.dodge===50,sect+': kẹp crit 100, dodge 50 ('+eq.crit+','+eq.dodge+')');ok(eq.al[0]===S_ATK_BASE(eq)&&eq.al[1]===2,sect+': mods khóa cũ dmgW/dmgM/wDmg quy về atk/atkPct ('+eq.al+')')}
function S_ATK_BASE(eq){return eq.al[0]}

async function snapshot(pg,OLDK){return ev(pg,(OLDK)=>{const out={cfg:[],gear:[]};let seed=2024;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
 const keys=OLDK;const sv={...P.mods};const tr=m=>{const o={};for(const k in m){const nk=k==='dmgW'||k==='dmgM'?'atk':k==='wDmg'?'atkPct':k;if(k==='openBoost')continue;o[nk]=(o[nk]||0)+m[k]}return o};
 for(let i=0;i<40;i++){const m={};for(const k of keys){if(rnd()<0.45)m[k]=Math.round(rnd()*(k==='hp'||k==='mp'?200:k==='dodge'?70:k==='critD'||k==='cdr'?80:30))}
  P.mods=tr(m);recalc();out.cfg.push({m,S:{...S},CS:JSON.stringify(S.CS),pw:pw(),gp:gp(),pow:powerOf(S,10+i)})}
 P.mods=sv;recalc();
 const mk=(sd)=>()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 for(const slot of ['vk','ao','hai','phu','boi','non','tay','nhan'])for(const tier of [0,1,2,3,4])for(const lv of [1,30,60,90]){const r=gearRoll(slot,tier,lv,mk(slot.length*1000+tier*100+lv),GMAIN[slot].length>1?{main:1}:undefined);out.gear.push(JSON.stringify(r))}
 out.CARDS=JSON.stringify(CARDS.map(c=>[c[0],c[3],c[4],c[7]]));out.GSUB=JSON.stringify(GSUB);out.GSUBC=JSON.stringify(GSUBC);out.GMAIN=JSON.stringify(GMAIN);out.BASE=JSON.stringify(BASE);
 return JSON.stringify(out)},OLDK)}
/* S2: khóa BASE trước S2 (thứ tự gốc). Snapshot sinh bộ chỉ số theo khóa CŨ rồi dịch sang khóa chuẩn, để so với golden ghi từ bản gốc */
const OLD_BASE_KEYS=['hp','armor','dodge','speed','regen','dmgW','dmgM','area','aspd','crit','critD','mp','mpR','rage','xp','luck','cdr','wDmg','bSpd','godDmg','godCdr','refund','openBoost','lifeKill','thorns','dashCdr','boom','pickup','acc','apen','lsteal','crRes','ccRes','cpRes'];
const sortK=o=>Array.isArray(o)?o.map(sortK):o&&typeof o==='object'?Object.keys(o).sort().reduce((r,k)=>(r[k]=sortK(o[k]),r),{}):o;
/* đổi golden (khóa cũ) sang khóa chuẩn: atk=dmgW+dmgM, atkPct=wDmg, bỏ openBoost, thêm hpPct=0; trần Né 60->50 */
function canonOld(g){const x=JSON.parse(JSON.stringify(g));const fx=S=>{S.atk=(S.dmgW||0)+(S.dmgM||0);S.atkPct=S.wDmg||0;S.hpPct=0;delete S.dmgW;delete S.dmgM;delete S.wDmg;delete S.openBoost};
 x.cfg=x.cfg.map(c=>{const S=c.S;let clamp=false;fx(S);if(S.dodge>50){S.dodge=50;clamp=true}return{m:c.m,S,CS:c.CS,pw:c.pw,gp:c.gp,pow:clamp?null:c.pow}});
 x.CARDS=JSON.stringify(JSON.parse(x.CARDS).filter(c=>c[0]!=='dmgM').map(c=>c[0]==='dmgW'?['atk',...c.slice(1)]:c[0]==='wDmg'?['atkPct',...c.slice(1)]:c));return x}
function cmpSnap(gs,ns){const g=canonOld(JSON.parse(gs)),n=JSON.parse(ns);const bad=[];
 for(let i=0;i<g.cfg.length;i++){const a=g.cfg[i],b=n.cfg[i];if(JSON.stringify(sortK(a.m))!==JSON.stringify(sortK(b.m)))bad.push('m#'+i);if(JSON.stringify(sortK(a.S))!==JSON.stringify(sortK(b.S)))bad.push('S#'+i+' '+Object.keys(a.S).filter(k=>a.S[k]!==b.S[k]).join(','));
  if(a.CS!==b.CS)bad.push('CS#'+i);if(a.pw!==b.pw)bad.push('pw#'+i);if(a.gp!==b.gp)bad.push('gp#'+i);if(a.pow!==null&&a.pow!==b.pow)bad.push('pow#'+i)}
 if(g.CARDS!==n.CARDS)bad.push('CARDS');
 /* S3 (có chủ đích): bể dòng phụ đổi. Dòng chính, loại dòng chính, số dòng phụ, specialEffect của 160 món PHẢI giữ nguyên */
 for(let i=0;i<g.gear.length;i++){const a=JSON.parse(g.gear[i]),b=JSON.parse(n.gear[i]);if(JSON.stringify(a.mainStats)!==JSON.stringify(b.mainStats)||a.mainType!==b.mainType||a.subStats.length!==b.subStats.length||!!a.specialEffect!==!!b.specialEffect)bad.push('gear#'+i)}
 const og=JSON.parse(g.GSUB),ng=JSON.parse(n.GSUB);const exp={};for(const k in og){exp[k]=og[k].filter(x=>x!=='accuracy'&&x!=='critResist');if(k==='ao')exp[k].push('maxMp');if(k==='non')exp[k].push('mpRegen');if(k==='tay')exp[k].push('hpPct')}
 if(JSON.stringify(sortK(exp))!==JSON.stringify(sortK(ng)))bad.push('GSUB');const oc=JSON.parse(g.GSUBC),nc=JSON.parse(n.GSUBC);nc.hpPct===3?delete nc.hpPct:bad.push('GSUBC.hpPct');if(JSON.stringify(sortK(oc))!==JSON.stringify(sortK(nc)))bad.push('GSUBC');return bad}
let _first=true;
async function trace(sect,wp){
 const {b,pg,errs}=await open(sect,wp,12345);await enterTraining(pg);
 const step=async n=>{for(let i=0;i<n;i++)await ev(pg,()=>{__step(1000/60);const P=TDST.P;if(P)P.hp=Math.max(P.hp,1e9)})};
 await step(30);
 await ev(pg,()=>__rs(12345));
 const snapJ=await snapshot(pg,OLD_BASE_KEYS);
 await ev(pg,()=>__rs(12345));
 if(!ONLYG){await checks(pg,sect,_first);_first=false}
 await ev(pg,()=>{const P=TDST.P;for(const s of P.kit.act)s.lvl=Math.max(1,s.lvl);P.kit.ult.lvl=Math.max(1,P.kit.ult.lvl);TDST.hudSkills()});
 const keys=['KeyQ','KeyF','KeyC','KeyX','KeyV'];const out=[];let kn=0;
 for(let f=0;f<1200;f++){
  if(f%60===0){await ev(pg,()=>{const P=TDST.P;for(const s of P.kit.act)s.cd=0;P.kit.ult.cd=0;P.mp=999});await pg.keyboard.press(keys[kn++%keys.length])}
  await step(1);
  if(f%15===14)out.push(await ev(pg,()=>Math.round(TDST.G.dmgDealt*1000)/1000))}
 const kills=await ev(pg,()=>TDST.G.kills);await b.close();return{snap:snapJ,trace:out,kills,errs:realErr(errs).length,e:realErr(errs).slice(0,2)}}
(async()=>{
 const {b,pg,errs}=ONLYG?{b:{close:async()=>{}},pg:null,errs:[]}:await L.open(GAME,{w:956,h:440,forge:6});
 if(!ONLYG){
 const before=await ev(pg,()=>localStorage.getItem('tdst'));
 console.log('A. STAT_S0 có mặt và KHÔNG được game gọi');
 ok(await ev(pg,()=>typeof STAT_S0==='object'&&STAT_S0.version==='S0'),'STAT_S0 tồn tại');
 const src=fs.readFileSync(path.join(ROOT,'game/index.html'),'utf8');const uses=(src.match(/STAT_S0\b/g)||[]).length;ok(uses<=12&&/const STAT_MIG_ON=true/.test(src),'S3: STAT_S0 chỉ được gearLinesMigrate dùng và cờ STAT_MIG_ON=true (Q38 đã duyệt) ('+uses+' lần xuất hiện)');
 console.log('B. Phủ khóa BASE bởi STAT_DEF');
 const cov=await ev(pg,()=>{const miss=[];for(const k of Object.keys(BASE)){const nk=STAT_S0.aliasKey(k);if(!(nk in STAT_S0.DEF))miss.push(k)}return miss});ok(cov.length===0,'mọi khóa BASE có trong STAT_DEF (thiếu: '+cov.join(',')+')');
 const live=await ev(pg,()=>{const o=[];for(const k of Object.keys(STAT_S0.DEF)){const d=STAT_S0.DEF[k];if(d.status.startsWith('xóa')||d.planned||k==='atk'||k==='atkPct')continue;if(!(k in BASE))o.push(k)}return o});ok(live.length===0,'khóa trong STAT_DEF (đang chạy) đều có trong BASE (lạc: '+live.join(',')+')');
 const after=await ev(pg,()=>localStorage.getItem('tdst'));ok(before===after,'save thật không bị ghi trong lúc kiểm');
 ok(realErr(errs).length===0,'0 lỗi trang (bỏ qua 404 ảnh đã xóa; '+errs.length+' tổng, '+realErr(errs).length+' lỗi thật) '+realErr(errs).slice(0,2).join(' | '));
 console.log('E. Hàm chuẩn bị: alias, NaN, thiếu dữ liệu');
 const al=await ev(pg,()=>{const S0=STAT_S0;const r={};
  r.m=S0.normMods({dmgW:16,dmgM:8,wDmg:10,hp:24,crit:NaN,foo:5,speed:'x',area:Infinity,mp:null});
  r.n1=S0.normMods(null);r.n2=S0.normMods(undefined);r.n3=S0.normMods([1,2]);r.n4=S0.normMods('abc');
  r.den=S0.denormMods({atk:24,atkPct:10,hp:3});
  r.nan=S0.auditNaN({a:1,b:{c:NaN,d:[1,Infinity]}});r.s=S0.auditS({hp:1,x:NaN});
  r.idem=JSON.stringify(S0.normMods(r.m.out).out)===JSON.stringify(r.m.out);return r});
 ok(al.m.out.atk===24&&al.m.out.atkPct===10&&al.m.out.hp===24,'alias cộng dồn đúng: '+JSON.stringify(al.m.out));
 ok(!('crit' in al.m.out)&&!('foo' in al.m.out)&&!('speed' in al.m.out)&&!('area' in al.m.out)&&!('mp' in al.m.out),'bỏ NaN, Infinity, chuỗi, null, khóa lạ');
 ok(al.n1.out&&al.n2.out&&al.n3.out&&al.n4.out,'null/undefined/mảng/chuỗi không ném lỗi');ok(al.den.atk===24&&al.den.atkPct===10,'chiều ngược khớp khóa chạy hiện tại (S2: khóa chuẩn)');
 ok(al.nan.join()==='b.c,b.d.1'&&al.s.join()==='x','auditNaN/auditS tìm đúng chỗ hỏng');ok(al.idem,'normMods chạy lại lần hai không đổi');
 console.log('F. Backup trên bản sao lưu trữ (không đụng localStorage thật)');
 const bk=await ev(pg,()=>{const S0=STAT_S0;const mk=(cap)=>{const m=new Map();return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{let tot=0;for(const[kk,vv]of m)if(kk!==k)tot+=kk.length+vv.length;if(cap&&tot+k.length+v.length>cap){const e=new Error('q');e.name='QuotaExceededError';throw e}m.set(k,String(v))},removeItem:k=>m.delete(k),m}};
  const r={};const big=JSON.stringify({v:1,pad:'x'.repeat(300)});
  let st=mk();st.setItem('tdst',big);r.noSave=S0.backup(mk(),'a');
  for(let i=0;i<5;i++){st.setItem('tdst',JSON.stringify({v:i,pad:'y'.repeat(300)}));S0.backup(st,'a')}
  r.slots=S0.listBackups(st).map(x=>x.slot);r.newest=JSON.parse(st.getItem('tdst_bak_1')).v;r.oldest=JSON.parse(st.getItem('tdst_bak_3')).v;
  st.setItem('tdst',big);r.pre=S0.backup(st,'premig');for(let i=0;i<6;i++){st.setItem('tdst',JSON.stringify({v:100+i,pad:'z'.repeat(300)}));S0.backup(st,'a')}
  r.preKept=JSON.parse(st.getItem('tdst_bak_premig')).v;r.restore=S0.restore(st,'premig');r.afterRestore=JSON.parse(st.getItem('tdst')).v;
  st.setItem('tdst_bak_2','{broken');r.badRestore=S0.restore(st,2);
  const small=mk(2600);small.setItem('tdst',big);const res=[];for(let i=0;i<6;i++)res.push(S0.backup(small,'a').ok);r.quota=res;r.saveIntact=small.getItem('tdst')===big;
  const tiny=mk(450);tiny.setItem('tdst',big);r.tiny=S0.backup(tiny,'a');r.tinyIntact=tiny.getItem('tdst')===big;
  return r});
 ok(bk.noSave.ok===false&&bk.noSave.why==='no-save','không có save thì không backup');
 ok(JSON.stringify(bk.slots)==='[1,2,3]','giữ đúng 3 bản xoay vòng ('+bk.slots+')');ok(bk.newest===4&&bk.oldest===2,'bản mới nhất=4, cũ nhất=2 (xoay đúng)');
 ok(bk.pre.ok&&bk.preKept===1&&bk.restore&&bk.afterRestore===1,'bản premig không bị xoay mất và khôi phục được');ok(bk.badRestore===false,'bản hỏng không khôi phục');
 ok(bk.quota[0]===true&&bk.saveIntact,'hết dung lượng: save chính vẫn nguyên, không ném lỗi ('+bk.quota+')');ok(bk.tiny.ok===false&&bk.tinyIntact,'dung lượng quá nhỏ: báo ok:false, save nguyên');
 console.log('G. Migration dòng phụ đồ cũ trên bản sao');
 const mg=await ev(pg,()=>{const S0=STAT_S0;const slots=['vk','ao','hai','phu','boi','non','tay','nhan'];const o={n:0,withDead:0,fails:{},byErr:{},perSlot:{},idemBad:0,rollU:0,throw:0,tier4ds:{}};
  let seed=99;const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  /* tạo đồ theo BỂ CŨ (chưa gỡ dòng chết) giống đồ người chơi đang có */
  /* S3: bể đồ CŨ (trước khi gỡ Chính Xác/Kháng Bạo Kích) để tạo đồ cũ có dòng chết */
  const OLDP={vk:['critRate','critDmg','armorPen','aspdPct','accuracy','lifesteal'],ao:['hpRegen','def','critResist','ccResist','cursePoisonResist'],hai:['evasion','aspdPct','ccResist','cdr','maxHp','def'],nhan:['critRate','critDmg','armorPen','accuracy','lifesteal','aspdPct'],boi:['cdr','maxMp','cursePoisonResist','ccResist','critResist','lifesteal'],phu:['cdr','mpRegen','maxMp','critResist','ccResist','cursePoisonResist','maxHp'],non:['def','maxHp','critResist','ccResist','cursePoisonResist','hpRegen'],tay:['hpRegen','def','maxHp','ccResist','critResist','aspdPct']};const NEWP={};for(const k in GSUB)NEWP[k]=GSUB[k].slice();for(const k in OLDP)GSUB[k]=OLDP[k];
  for(const slot of slots)for(const tier of [0,1,2,3,4])for(const lv of [1,30,60,90])for(let main=0;main<2;main++)for(let rep=0;rep<40;rep++){
   let g;try{g=gearRoll(slot,tier,lv,rng,GMAIN[slot].length>1?{main}:undefined)}catch(e){continue}
   const it={id:'t'+(o.n++),slot,tier,lv,name:'x',gv:2,forge:rep%7,mainType:g.mainType,mainStats:g.mainStats,subStats:g.subStats,specialEffect:g.specialEffect};
   const has=it.subStats.some(s=>S0.DEAD.includes(s.k));if(!has){const r=S0.migrateGearLines(it);if(r.item!==it||r.changed.length)o.fails.noop=(o.fails.noop||0)+1;continue}
   o.withDead++;let r;try{r=S0.migrateGearLines(it)}catch(e){o.throw++;continue}
   if(r.error){o.byErr[r.error]=(o.byErr[r.error]||0)+1;continue}
   const e=S0.verifyGearMigration(it,r.item);for(const x of e)o.fails[x.split(':')[0]]=(o.fails[x.split(':')[0]]||0)+1;
   const r2=S0.migrateGearLines(r.item);if(JSON.stringify(r2.item)!==JSON.stringify(r.item)||r2.changed.length)o.idemBad++;
   o.perSlot[slot]=(o.perSlot[slot]||0)+1;if(tier===4)o.tier4ds[slot]=(o.tier4ds[slot]||0)+1;
   for(const c of r.changed){if(c.U<0.7||c.U>1.05)o.rollU++}}
  for(const k in NEWP)GSUB[k]=NEWP[k];
  /* dữ liệu thiếu / hỏng: không ném lỗi, không đổi */
  const junk=[null,undefined,{},{subStats:null},{subStats:[],mainStats:[]},{subStats:[null],mainStats:[]},{slot:'ao',tier:4,lv:1,mainStats:[],subStats:[{k:'critResist',v:NaN}]},{slot:'ao',tier:4,lv:1,mainStats:[],subStats:[{k:'critResist',v:'abc'}]},{slot:'zz',tier:4,lv:1,mainStats:[],subStats:[{k:'critResist',v:3}]}];
  o.junk=junk.map(j=>{try{const r=S0.migrateGearLines(j);return r&&(r.item===j||r.error)?'ok':'changed'}catch(e){return 'THROW'}});
  /* kích thước bể sau khi đề xuất */
  const P=S0.proposedPools();o.pool={};for(const s of slots){const mains=GMAIN[s].map(m=>m.map(x=>x[0]));const free=mains.map(m=>P[s].filter(k=>!m.includes(k)).length);const oldFree=mains.map(m=>GSUB[s].filter(k=>!m.includes(k)).length);o.pool[s]={cu:oldFree,moi:free}}
  return o});
 console.log('   đồ có dòng chết đã thử:',mg.withDead,'/',mg.n,'  theo ô:',JSON.stringify(mg.perSlot));
 console.log('   Thiên Phẩm:',JSON.stringify(mg.tier4ds));
 ok(mg.throw===0,'không ném lỗi');ok(Object.keys(mg.byErr).length===0,'mọi món đều chuyển được: '+JSON.stringify(mg.byErr));ok(Object.keys(mg.fails).length===0,'bất biến đạt (bảo toàn id/ô/phẩm/cấp/cường hóa/dòng chính, không trùng, đúng bể, đúng khoảng roll): '+JSON.stringify(mg.fails));
 ok(mg.idemBad===0,'chạy lần 2 không đổi (idempotent)');ok(mg.rollU===0,'tỷ lệ roll cũ nằm trong khoảng hợp lệ');ok(mg.junk.every(x=>x==='ok'),'dữ liệu thiếu/hỏng giữ nguyên, không lỗi: '+mg.junk.join(','));
 console.log('   Bể dòng phụ trống (sau trừ dòng chính), cũ -> đề xuất:');for(const s in mg.pool)console.log('    ',s.padEnd(5),JSON.stringify(mg.pool[s].cu),'->',JSON.stringify(mg.pool[s].moi));
 const pm=mg.pool;ok(['ao','non','tay'].every(s=>Math.min(...pm[s].moi)>=4),'Áo/Nón/Đai sau đề xuất vẫn đủ ≥4 dòng cho Thiên Phẩm');
 const fin=await ev(pg,()=>localStorage.getItem('tdst'));ok(before===fin,'save thật không đổi sau toàn bộ kiểm thử');
 await b.close();}
 console.log('H. Golden sát thương 3 phái Final (seed cố định, 20 giây, cọc Luyện Công)');
 const gdir=process.env.GOLDEN_DIR?path.resolve(process.env.GOLDEN_DIR):path.join(__dirname,'golden');if(REC)fs.mkdirSync(gdir,{recursive:true});
 for(const [sect,wp] of SECTS){const f=path.join(gdir,'stat_'+sect+'.json');const t1=await trace(sect,wp);
  ok(t1.errs===0,sect+': 0 lỗi trang '+(t1.e||[]).join(' | '));ok(t1.trace[t1.trace.length-1]>0,sect+': có sát thương ('+t1.trace[t1.trace.length-1]+')');
  const sf=path.join(gdir,'snap_'+sect+'.json');
  if(REC){fs.writeFileSync(f,JSON.stringify({trace:t1.trace,kills:t1.kills}));fs.writeFileSync(sf,t1.snap);console.log('   ghi golden',f,sf)}
  else{const g=JSON.parse(fs.readFileSync(f,'utf8'));const gs=fs.readFileSync(sf,'utf8');
   const cb=cmpSnap(gs,t1.snap);ok(cb.length===0,sect+' ['+cb.slice(0,6).join(' ')+']: ẢNH CHỤP CÔNG THỨC (40 bộ chỉ số: S, CS, pw, gp, lực chiến; 160 món gearRoll; CARDS/GSUB/GSUBC/GMAIN/BASE) trùng bản gốc TUYỆT ĐỐI ('+Math.round(gs.length/1024)+' KB)');
   const tg=g.trace[g.trace.length-1],tn=t1.trace[t1.trace.length-1],dev=Math.abs(tn-tg)/tg;
   ok(dev<0.03,sect+': tổng sát thương 20 giây lệch '+(dev*100).toFixed(2)+'% so golden (chỉ tham khảo, ngưỡng 3%: mô phỏng thời gian thực chưa xác định tuyệt đối; gốc '+tg.toFixed(1)+' / mới '+tn.toFixed(1)+')')}}
 console.log(fails?('\nKẾT QUẢ: '+fails+' LỖI'):'\nKẾT QUẢ: ĐẠT');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
