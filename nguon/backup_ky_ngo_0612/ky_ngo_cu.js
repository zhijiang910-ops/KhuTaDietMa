// BACKUP Kỳ Ngộ cũ (trước khi thay bằng Event Engine Dị Sự), trích từ game/index.html commit 30b9ec4, 06/12
// --- HTML #kyngo (dòng 4670-4675)
<section id="kyngo" class="screen" hidden>
 <div class="kyp"><div class="kyh">Kỳ ngộ</div>
  <div class="kyb"><canvas id="evPic" width="96" height="96"></canvas><div><b id="evName"></b><p id="evSay"></p></div></div>
  <div class="kyt"><span>Thử thách</span><b id="evTask"></b></div><div class="kyt"><span>Phần thưởng</span><b id="evRew"></b></div>
  <div class="cbtns"><button id="evNo" class="btn">Từ chối</button><button id="evYes" class="btn gold">Nhận lời</button></div></div>
</section>
// --- evLabels/paintNpcPic/shop/rob (10680-10725)
function evLabels(h,a,b,no,yes){$('#kyngo .kyh').textContent=h;const sp=document.querySelectorAll('#kyngo .kyt span');sp[0].textContent=a;sp[1].textContent=b;$('#evNo').textContent=no;$('#evYes').textContent=yes;$('#kyngo .kyp').classList.toggle('rob',h==='Chặn đường')}
function paintNpcPic(cn,npc,bg){const g=cn.getContext('2d');cn.width=cn.height=128;const gr=g.createRadialGradient(64,60,8,64,64,80);gr.addColorStop(0,bg);gr.addColorStop(1,'#0c0806');g.fillStyle=gr;g.fillRect(0,0,128,128);const im=NPCIMG[npc]&&NPCIMG[npc].p;if(iok(im))g.drawImage(im,0,0)}
function openShop(){const e=G.ev,st=G.stage;if(!e.goods){const it=makeItem(st,Math.min(5,rollTier(st,false)+(Math.random()<.35?1:0))),fullP=mkPrice(it),saleP=Math.max(8,Math.round(fullP*0.55));
  const bkK=Math.random()<0.65?pick(Object.keys(BOOKS)):pick(Object.keys(PAS_TOMES)),bkM=tomeMeta(bkK);
  e.goods=[
   {k:'pot',it:'hp',n:'Bình Khí Huyết',g:statIco('pot_hp','fill'),ic3d:1,d:'Hồi 40% khí huyết · Giữ vĩnh viễn',old:12,p:7,c:'#ff6a5a'},
   {k:'pot',it:'mp',n:'Bình Nội Lực',g:statIco('pot_mp','fill'),ic3d:1,d:'Hồi 50% nội lực · Giữ vĩnh viễn',old:10,p:5,c:'#6fb8ff'},
   {k:'dan',it:'cuong',n:DAN.cuong.n,g:itemIco('cuong','fill'),ic3d:1,d:DAN.cuong.d,old:22,p:12,c:DAN.cuong.c},
   {k:'book',it:bkK,n:'Phôi '+bkM.n,g:tomeIcoOf(bkM.cat,'fill'),ic3d:1,d:bkM.d+' (Cất vào Túi Phôi Bí Tịch)',old:45,p:24,c:'#ffd36a'},
   {k:'gear',it,n:it.name,d:ilv(it)+TIERS[it.tier].n+' · '+SLOTS[it.slot].n,old:fullP,p:saleP,c:GEARC[it.tier]}];e.say=pick(TN_SAY);G.chestItems=[it]}
 $('#tnSay').textContent=e.say;paintNpcPic($('#tnPic'),'thuong','#3a1a50');renderShop();$('#tnshop').hidden=false}
function renderShop(){const e=G.ev;if(!e||!e.goods)return;$('#tnCoin').textContent=G.coins;const p=pots();
 $('#tnList').innerHTML=e.goods.map((g,i)=>{const full=g.k==='pot'&&p[g.it]>=POTMAX,disc=g.old?Math.round((1-g.p/g.old)*100):45;return `<div class="tnr${g.sold?' sold':''}" style="--gc:${g.c}">${g.k==='gear'?itemEl(g.it,0):`<i class="tng${g.ic3d?' ic3d':''}">${g.g}</i>`}<div class="tni"><b>${g.n}<span class="saleb">-${disc}%</span> ${g.k==='gear'?gearDiffBadge(g.it):''}</b><small>${g.d}${g.k==='gear'?' · '+itemStats(g.it):''}</small></div><button class="btn gold" data-tn="${i}" ${g.sold||full||G.coins<g.p?'disabled':''}>${g.sold?'Đã mua':full?'Túi đầy':(g.old?`<span class="oldp">${g.old}</span>`:'')+g.p+' xu'}</button></div>`}).join('');
 const gearIdx=e.goods.findIndex(x=>x.k==='gear');if(gearIdx>=0){const d=$('#tnList').querySelector('.item');if(d)drawItemIcon(d.querySelector('canvas'),e.goods[gearIdx].it)}}
function buyShop(i){const e=G.ev,g=e&&e.goods&&e.goods[i];if(!g||g.sold||G.coins<g.p)return;G.coins-=g.p;g.sold=true;sfx('sword_wave',0.35,0);
 if(g.k==='pot'){const p=pots();p[g.it]++;persist();updPots(true)}else if(g.k==='dan')useDan(g.it,false);else if(g.k==='book'){const r=gainBook(g.it,true);notice('Mua Phôi Bí Tịch',r.n)}else{addItems([g.it]);persist()}renderShop()}
function closeShop(){const e=G.ev;$('#tnshop').hidden=true;G.paused=false;if(e){for(let i=0;i<18;i++)part(e.x+rnd(-20,20),e.y-rnd(10,90),rnd(-40,40),rnd(-80,-20),rnd(.5,.9),rnd(3,6),'#b88aff',1,-30);notice(NPCS.thuong.n,e.goods&&e.goods.some(g=>g.sold)?'Đa tạ. Hữu duyên gặp lại...':'Không mua thì thôi. Hừ.')}G.ev=null;renderQuests()}

/* ================= KẺ CƯỚP CHẶN ĐƯỜNG: RANDOM 3 TRƯỜNG HỢP ================= */
function robCost(){const pct=Math.round(rnd(10,20)),c=Math.max(2,Math.round((G.coins||0)*pct/100));return{pct,c,t:'Mất '+pct+'% tiền đồng đang mang ('+c+' xu)'}}
function openRob(){const e=G.ev,N=NPCS[e.npc],cost=robCost(),lv=G.level,sontrai=e.npc==='sontac';
 const r=e._forceCase!=null?e._forceCase:Math.random(),mode=r<0.33?'lose':r<0.67?'duel':'lair';
 e.cost=cost;e.robMode=mode;
 evLabels('Ác tặc chặn đường','Định mệnh','Kết quả','',mode==='lose'?'Đành chịu':mode==='duel'?'Rút binh khí!':'Theo vào Sào Huyệt!');$('#evNo').hidden=true;
 $('#evName').textContent=N.n;
 $('#evSay').textContent=mode==='lose'?'Hắc hắc, đường này do bọn ta cai quản! Khôn hồn để lại ít lộ phí rồi cút!':mode==='duel'?'Ái chà, tên tiểu tử này dám trừng mắt nhìn ta? Đỡ lấy một đao xem bản lĩnh tới đâu!':(sontrai?'Thú vị! Bắt sống hắn giải về Quỷ Môn Trại cho Đại Vương định đoạt!':'Grừ... mùi linh huyết thượng hạng! Kéo hắn xuống Ma Khuyển Huyệt!');
 const cards=`<div class="rob3">
  <div class="rcard${mode==='lose'?' on':''}"><b>1. Móc Túi Giữa Đường</b><small>Mất 10%–20% tiền đồng đang mang</small></div>
  <div class="rcard${mode==='duel'?' on':''}"><b>2. Truy Sát Tại Chỗ</b><small>Đánh gục tên cướp nhận Xu, Thuốc & cơ hội rơi Đồ</small></div>
  <div class="rcard${mode==='lair'?' on':''}"><b>3. Lần Về Sào Huyệt</b><small>Hạ Trùm Sào Huyệt mở Rương Báu rơi Bí Tịch & Đồ Hiếm</small></div>
 </div>`;
 $('#evTask').innerHTML=(mode==='lose'?cost.t:mode==='duel'?'Giao chiến trực tiếp với '+N.n+' ngay trên bản đồ (45 giây)':(sontrai?'Tiến vào Quỷ Môn Trại · Hạ âm binh và Quỷ Tướng':'Tiến vào Ma Khuyển Huyệt · Hạ bầy khuyển và Ma Khuyển Vương'))+cards;
 $('#evRew').textContent=mode==='lose'?'Không có phần thưởng':mode==='duel'?'Túi chiến lợi phẩm: Tiền đồng, Bình thuốc, cơ hội nhận Trang bị & Phôi Bí Tịch':'Bảo Rương Sào Huyệt: Tỷ lệ cao rơi Phôi Bí Tịch (3 hệ) + Trang bị cấp '+lv+'–'+(lv+9);
 $('#kyngo').hidden=false;paintNpcPic($('#evPic'),e.npc,'#4a1410')}
function robChoice(_){const e=G.ev;if(!e)return;$('#evNo').hidden=false;const mode=e.robMode||'duel',N=NPCS[e.npc];
 if(mode==='lair'){enterArena(e.npc==='sontac'?'sontrai':'langhuyet');return}
 if(mode==='duel'){
  const b=spawnEnemy('elite',clamp(e.x,120,AW-120),clamp(e.y,140,AH-120));
  b.bounty=true;b.nm=N.n;b.hp*=1.45;b.mhp=b.hp;
  e.type='bounty';e.on=true;e.target=b;e.t=45;e.txt='Hạ '+N.n;
  e.c={q:'Hạ '+N.n,txt:'Hạ '+N.n+' trong 45s',T:45,rew:{c:32+18*G.stage,pot:1,gear:0.45,book:0.35}};
  sfx('taiji_open',0.5,0);notice('Truy sát '+N.n,'Đánh bại hắn ngay tại chỗ để đoạt bảo vật!');renderQuests();return;
 }
 const c=e.cost||robCost(),v=Math.min(G.coins,c.c);G.coins=Math.max(0,G.coins-v);
 notice('Bị móc túi',v>0?`Mất ${v} tiền đồng (${c.pct}%)`:'Túi đang rỗng, tên cướp hậm hực bỏ đi');
 for(let i=0;i<14;i++)part(e.x+rnd(-20,20),e.y-rnd(10,80),rnd(-50,50),rnd(-60,-10),rnd(.4,.8),rnd(3,6),'#555',0,-20);G.ev=null;G.evT=rnd(60,95);renderQuests()}
// --- Kỳ Ngộ (11693-11752)
const NPCS={kiemtien:{n:'Kiếm Tiên Thanh Vân',say:'Kiếm ý của ngươi còn non. Thử qua một trận, ta xem ngươi được mấy phần.'},
 tangdia:{n:'Tảo Địa Tăng',say:'A di đà phật. Lão tăng quét lá đã ba mươi năm, hôm nay muốn nhờ thí chủ một việc.'},
 capmo:{n:'Cáp Mô Lão Quái',say:'Ộp ộp! Tiểu tử, đánh cho lão xem một màn ra trò, lão thưởng hậu!'},
 langkhach:{n:'Lãng Khách Nón Lá',say:'Giang hồ hiểm ác. Dám nhận lời thách đấu của kẻ lang bạt này không?'},
 laoan:{n:'Lão Ăn Mày',say:'Hề hề, lão có chút tiền lẻ, chỉ trao cho kẻ có gan.'},
 ungkhach:{n:'Ưng Khách Tuyết Sơn',say:'Chim ưng của ta thấy yêu khí dày đặc dưới thung. Ngươi dọn giúp, ta không để ngươi thiệt.',snow:1},
 balao:{n:'Bà Lão Nấu Trà',say:'Trời rét cắt da, uống bát trà gừng đã. Rồi giúp bà đuổi lũ yêu quấy phá quanh đây nhé.',snow:1},
 thoren:{n:'Thợ Rèn Phương Bắc',say:'Lò rèn của ta cần thử lửa. Đánh cho ta xem, đồ tốt chỉ trao người xứng tay.',snow:1},
 thuong:{n:'Thương Nhân Thần Bí',say:''},
 sontac:{n:'Quỷ Sai Gác Đường',say:'Đường này thuộc Quỷ Môn Trại! Muốn qua thì để lại tiền mãi lộ, không thì xuống âm phủ mà trả.'},
 langnhan:{n:'Ma Khuyển Sứ',say:'Grừ... ngươi thơm mùi dương khí. Giao một bình thuốc, hoặc theo ta xuống Ma Khuyển Huyệt.'},
 thosan:{n:'Thợ Săn Hươu Tuyết',say:'Suỵt... có con yêu vật lẩn trong rừng thông. Ngươi dám săn cùng ta không?',snow:1},
 tudi:{n:'Thổ Địa',say:'Ngưu Ma Vương sắp tới! Nếu ngươi hạ được nó mà khí huyết chưa từng xuống dưới ba phần, lão tặng bảo vật.'}};
const NPCIMG={};for(const k of Object.keys(NPCS).concat(['dansu'])){const m=new Image(),q=new Image(),o={};lazyImg(o,'m',m,'assets/npc/'+k+'_m.png');lazyImg(o,'p',q,'assets/npc/'+k+'_p.png');NPCIMG[k]=o}
const iok=i=>i&&i.complete&&i.naturalWidth>0;
const EVC={
 slay:st=>({q:'Hạ '+(25+6*G.sw)+' yêu binh',txt:'Hạ '+(25+6*G.sw)+' yêu binh trong 25 giây',n:25+6*G.sw,T:25,rew:{c:30+15*st}}),
 nohit:st=>({q:'Không trúng đòn',txt:'Không trúng đòn trong 15 giây',T:15,rew:{c:20+10*st,pot:1}}),
 bounty:st=>({q:'Hạ yêu vật truy nã',txt:'Hạ yêu vật truy nã trong 40 giây',T:40,rew:{c:45+20*st,gear:0.25}})};
function evWave(n){G.ev=null;if(n===10){const p=evSpot(120);G.ev={on:false,npc:'tudi',x:p.x,y:p.y,life:12,boss:1,c:{q:'Hạ trùm, máu ≥ 30%',txt:'Hạ trùm, khí huyết không dưới 30%',rew:{c:100+40*G.stage,gear:1}}};later(1.6,()=>{if(G.ev&&G.ev.boss&&!G.ev.asked){G.ev.asked=1;openEv()}})}}
function evSpot(d){for(let i=0;i<20;i++){const a=rnd(0,TAU),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*0.8;if(x>120&&x<AW-120&&y>160&&y<AH-120)return{x,y}}return{x:clamp(P.x+d,120,AW-120),y:P.y}}
function evTick(dt){if(G.arena||G.am)return;
 if(!G.ev){if(G.wave>=10)return;G.evT-=dt;if(G.evT<=0){G.evT=rnd(70,110);const r=Math.random();if(r<0.2){const p=evSpot(rnd(300,420));G.ev={kind:'shop',on:false,npc:'thuong',x:p.x,y:p.y,life:35};notice('Thương nhân thần bí','Có kẻ bày hàng lạ gần đây')}else if(r<0.38&&G.wave>=2){const p=evSpot(rnd(430,520)),k=pick(['sontac','langnhan']);G.ev={kind:'rob',on:false,npc:k,x:p.x,y:p.y,life:60};notice('Có kẻ bám theo ngươi','Cẩn thận túi tiền')}else{const p=evSpot(rnd(300,420)),ty=pick(['slay','nohit','bounty']);G.ev={on:false,npc:pick(['kiemtien','tangdia','capmo','langkhach','laoan'].concat(curMap()==='tuyet'?['ungkhach','balao','thoren','thosan']:[])),x:p.x,y:p.y,life:28,type:ty,c:EVC[ty](G.stage)};notice('Kỳ ngộ','Có người đang chờ ngươi (theo mũi tên vàng)')}}return}
 const e=G.ev;
 if(!e.on){if(e.kind==='rob'&&!e.asked){const a=Math.atan2(P.y-e.y,P.x-e.x),d=Math.hypot(P.x-e.x,P.y-e.y);if(d>60){e.x+=Math.cos(a)*165*dt;e.y+=Math.sin(a)*165*dt}e.life=Math.max(e.life,3)}
  e.life-=dt;if(e.life<=0){G.ev=null;return}if(Math.hypot(P.x-e.x,P.y-e.y)<70&&!e.asked){e.asked=1;openEv()}return}
 if(e.fail||e.won)return;
 if(e.boss){e.prog=Math.round(P.hp/S.hp*100)+'% máu';if(P.hp<S.hp*0.3)evFail('Khí huyết xuống dưới 30%');renderQuests();return}
 e.t-=dt;
 if(e.type==='slay')e.prog=e.k+'/'+e.c.n+' · '+Math.ceil(e.t)+'s';
 else if(e.type==='nohit')e.prog=Math.ceil(e.t)+'s';
 else e.prog=Math.ceil(e.t)+'s';
 if(e.t<=0){if(e.type==='nohit')evWin();else evFail('Hết thời gian')}
 if(((e.t*4)|0)!==((e.t*4+dt*4)|0))renderQuests()}
function openEv(){const e=G.ev,N=NPCS[e.npc];G.paused=true;joy.on=false;joyEl.hidden=true;if(e.kind==='shop'){openShop();return}if(e.kind==='rob'){openRob();return}evLabels('Kỳ ngộ','Thử thách','Phần thưởng','Từ chối','Nhận lời');$('#evNo').hidden=false;
 const rw=e.c.rew;const r=[rw.c?rw.c+' tiền':'',rw.pot?'1 bình thuốc':'',rw.gear?(rw.gear>=1?'1 món trang bị':'cơ hội nhận trang bị'):''].filter(Boolean).join(' · ');
 $('#evName').textContent=N.n;$('#evSay').textContent=N.say;$('#evTask').textContent=e.c.txt;$('#evRew').textContent=r;$('#kyngo').hidden=false;paintEvPortrait(e.npc)}
function closeEv(acc){const e=G.ev;$('#kyngo').hidden=true;G.paused=false;if(!e)return;if(e.kind==='rob'){robChoice(acc);return}
 if(!acc){notice(NPCS[e.npc].n,'Hữu duyên gặp lại');G.ev=null;renderQuests();return}
 e.on=true;e.txt=e.c.q||e.c.txt;e.t=e.c.T||0;e.k=0;
 if(e.type==='bounty'){const p=evSpot(380);const b=spawnEnemy('elite',p.x,p.y);b.bounty=true;b.hp*=1.6;b.mhp=b.hp;e.target=b}
 sfx('taiji_open',0.4,0);renderQuests()}
function evKill(en){const e=G.ev;if(!e.on)return;if(e.type==='slay'){e.k++;if(e.k>=e.c.n)evWin()}else if(e.type==='bounty'&&en===e.target)evWin();else if(e.boss&&en.boss)evWin()}
function evHurt(){const e=G.ev;if(!e.on||e.fail||e.won)return;if(e.type==='nohit')evFail('Đã trúng đòn')}
function evFail(why){const e=G.ev;e.fail=true;notice('Kỳ ngộ thất bại',why);renderQuests();setTimeout(()=>{if(G&&G.ev===e){G.ev=null;renderQuests()}},2500)}
function evWin(){const e=G.ev;e.won=true;const rw=e.c.rew,st=G.stage;let msg=[];
 if(rw.c){G.coins+=rw.c;msg.push('+'+rw.c+' tiền')}
 if(rw.pot){const k=Math.random()<.55?'hp':'mp',p=pots();if(p[k]<POTMAX){p[k]++;persist();updPots(true);msg.push('+1 '+POT[k].n)}}
 if(rw.gear&&Math.random()<rw.gear){const it=makeItem(st,Math.min(4,Math.max(1,rollTier(st,true))));addItems([it]);persist();msg.push(it.name)}
 if(rw.book&&Math.random()<rw.book){const bk=gainBook(undefined,true);msg.push('Phôi '+bk.n)}
 sfx('taiji_open',0.6,0);notice('Kỳ ngộ thành công',msg.join(' · '));fx({k:'ring',x:P.x,y:P.y,r0:20,r1:200,c:'#ffe08a',T:0.6});
 if(e.target&&!e.target.dead)e.target.bounty=false;setTimeout(()=>{if(G&&G.ev===e){G.ev=null;renderQuests()}},2000);renderQuests()}
function paintEvPortrait(npc){const cn=$('#evPic'),g=cn.getContext('2d');cn.width=cn.height=128;g.clearRect(0,0,128,128);const im=NPCIMG[npc]&&NPCIMG[npc].p;
 if(iok(im)){g.drawImage(im,0,0);return}const prev=X;X=g;drawChar(64,124,LOOK.tudi,{f:1,t:0,w:'con',atk:-1,aa:0,sc:2.6});X=prev}
function drawNpc(){const e=G.ev;if(!e||e.on)return;const c=X,bob=Math.sin(G.t*3)*2;
 c.fillStyle='rgba(0,0,0,.35)';ell(e.x,e.y,20,6);if(e.kind==='shop'){c.save();c.globalCompositeOperation='lighter';const gr=c.createRadialGradient(e.x,e.y-50,6,e.x,e.y-50,80);gr.addColorStop(0,'rgba(170,90,255,.35)');gr.addColorStop(1,'rgba(120,40,200,0)');c.fillStyle=gr;c.fillRect(e.x-80,e.y-130,160,160);c.restore()}c.save();c.globalAlpha=0.5+0.3*Math.sin(G.t*4);c.strokeStyle=e.kind==='shop'?'#c9a0ff':e.kind==='rob'?'#e0483a':'#ffe08a';c.lineWidth=2;c.beginPath();c.ellipse(e.x,e.y,30,11,0,0,TAU);c.stroke();c.restore();
 {const im=NPCIMG[e.npc]&&NPCIMG[e.npc].m;if(iok(im)){c.save();c.translate(e.x,e.y);if(P.x<e.x)c.scale(-1,1);c.drawImage(im,-im.width/2,-im.height+2+Math.sin(G.t*2.4)*0.8);c.restore()}else drawChar(e.x,e.y,LOOK.tudi,{f:P.x<e.x?-1:1,t:G.t,mv:0,w:'con',atk:-1,aa:0})}
 const im0=NPCIMG[e.npc]&&NPCIMG[e.npc].m,H=iok(im0)?im0.height:90,y=e.y-H-34+bob,KC=e.kind==='shop'?['#2a0e3a','#c9a0ff','#3a1050','?','#e6ccff']:e.kind==='rob'?['#2a0604','#e0483a','#fff0e0','!','#ff9a8a']:['#3a1406','#f0c45a','#7a1d12','!','#ffe08a'];c.fillStyle=KC[0];c.fillRect(e.x-9,y-12,18,22);c.fillStyle=KC[1];c.fillRect(e.x-7,y-10,14,18);c.fillStyle=KC[2];c.font='700 15px "Noto Serif",serif';c.textAlign='center';c.fillText(KC[3],e.x,y+4);
 c.font='700 11px "Be Vietnam Pro",sans-serif';c.lineWidth=3;c.strokeStyle='#000';c.strokeText(NPCS[e.npc].n,e.x,e.y-H-6+bob);c.fillStyle=KC[4];c.fillText(NPCS[e.npc].n,e.x,e.y-H-6+bob)}
function drawNpcArrow(c){const e=G.ev;if(!e||e.on)return;const sx=(e.x-G.cam.x)*ZOOM+VW/2,sy=(e.y-G.cam.y)*ZOOM+VH/2;if(sx>30&&sx<VW-30&&sy>30&&sy<VH-30)return;
// --- renderQuests dòng sự kiện + listener
 if(G.ev&&G.ev.on){const e=G.ev;h+=`<div class="qi ev${e.fail?' fail':''}"><i class="qic"></i><span>${e.txt}</span><em>${e.prog||''}</em></div>`}
$('#evYes').addEventListener('click',()=>closeEv(true));$('#evNo').addEventListener('click',()=>closeEv(false));
// --- hook
if(G.ev&&G.ev.on&&!G.ev.fail)evKill(e);
  if(G.ev&&!G.ev.on)ents.push({isNpc:1,y:G.ev.y});{const _ch=G.chest||G.waveChest||(G.arena&&G.arena.chest)||(G.am&&G.am.chest);if(_ch)ents.push({isChest:1,y:_ch.y});const _pts=(G.am&&G.am.portal)?[G.am.portal]:(G.wavePortals||[]);for(const _p of _pts)ents.push({isPortal:1,pt:_p,y:_p.y+2})}ents.push(P);for(const a of G.allies)ents.push(a);if(G.brk)for(const b of G.brk)if(Math.abs(b.x-cx)<VW/ZOOM&&Math.abs(b.y-cy)<VH/ZOOM)ents.push(b);if(MAPS[G.cfg.map].ground)for(const d of decor)if(!d.flat&&Math.abs(d.x-cx)<VW/ZOOM/2+300&&d.y-cy<VH/ZOOM/2+460&&cy-d.y<VH/ZOOM/2+60)ents.push(d);ents.sort((a,b)=>a.y-b.y);
  for(const e of ents){if(e.isNpc){drawNpc();continue}if(e.isChest){drawChest(c);continue}if(e.isPortal){drawAmPortalVortex(c,e.pt);continue}if(e.k==='p'){drawProp(e);continue}if(e.isBrk){drawBrk(e);continue}if(e===P){if(P.form==='god'&&!godSprite())pixWrap(P.x,P.y,170,190,drawPlayer);else drawPlayer()}else if(e.k==='khi'){drawMonkey(e)}else if(e.T){if(!drawCloneSprite(e))pixWrap(e.x,e.y,150,170,()=>{drawChar(e.x,e.y,LOOK.wukong,{f:e.f,t:G.t+e.T,mv:e.mv,w:'bong',atk:e.atk>0?1-e.atk/0.22:-1,aa:e.aAng,sw:1,al:0.6+0.2*Math.sin(G.t*8)})})}else if(e.type==='hoa')pixWrap(e.x,e.y,90,90,()=>drawEnemy(e));else drawEnemy(e)}
  pm('nhân vật + quái');  for(const e of G.enemies)if(e.swordMarkUntil>G.t&&!e.dead)drawSwordMarkTop(e);for(const e of G.enemies)if(e.chuSaT>G.t&&!e.dead)drawChuSa(e);if(cuOn())for(const e of G.enemies)if(e.coT>G.t&&e.coN&&!e.dead)drawCoDoc(e);tyTop(ctx);bcDraw(ctx);/* lá ấn bùa lớp trên cùng */
  if(G.ev&&G.ev.on&&G.ev.target&&!G.ev.target.dead&&G.ev.target.bounty){const t=G.ev.target,y=t.y-t.r*3.6-10+Math.sin(G.t*6)*2;c.fillStyle='#b3261e';c.beginPath();c.moveTo(t.x,y+10);c.lineTo(t.x-7,y);c.lineTo(t.x+7,y);c.fill();c.font='700 11px "Be Vietnam Pro"';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText('Truy nã',t.x,y-4);c.fillStyle='#ff8a70';c.fillText('Truy nã',t.x,y-4)}
