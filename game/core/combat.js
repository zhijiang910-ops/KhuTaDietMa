/* KTDM 2.0 · core/combat.js — COMBAT CORE.
 * Tách nguyên công thức từ bản legacy (6418e6f), KHÔNG đổi hệ số. Kiểm: cong_cu/claude/remake/parity.js so từng tick.
 * Quy tắc: file này không gọi fx/sfx/num/notice, không đụng DOM. Muốn hiện gì thì emit sự kiện, lớp game/view nghe và vẽ.
 * X = ngữ cảnh do game truyền vào (G, P, S, dữ liệu, móc từng phái); rng = luồng ngẫu nhiên riêng cho mô phỏng. */
(function (root) {
'use strict';
const KT = root.KT || (root.KT = {});
KT.createCombat = function (X, bus, rng) {
const emit = bus.emit;
function buildGrid(){X.grid.clear();for(const e of X.G.enemies){if(e.dead)continue;const k=Math.floor(e.x/X.CELL)*4096+Math.floor(e.y/X.CELL);let a=X.grid.get(k);if(!a){a=[];X.grid.set(k,a)}a.push(e)}}
function enemiesIn(x,y,r){const out=[];const c0=Math.floor((x-r-50)/X.CELL),c1=Math.floor((x+r+50)/X.CELL),r0=Math.floor((y-r-50)/X.CELL),r1=Math.floor((y+r+50)/X.CELL);
 for(let cx=c0;cx<=c1;cx++)for(let cy=r0;cy<=r1;cy++){const a=X.grid.get(cx*4096+cy);if(!a)continue;for(const e of a){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,rr=r+e.r;if(dx*dx+dy*dy<rr*rr)out.push(e)}}if(X.G.brk)for(const b of X.G.brk){if(b.dead)continue;const dx=b.x-x,dy=b.y-10-y,rr=r+b.r;if(dx*dx+dy*dy<rr*rr)out.push(b)}return out}
function nearest(x,y,R,ex){let b=null,bd=R*R;for(const e of X.G.enemies){if(e.dead||(ex&&ex.has(e)))continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;b=e}}return b}
function randEnemy(x,y,R){const l=X.G.enemies.filter(e=>!e.dead&&(e.x-x)**2+(e.y-y)**2<R*R);return l.length?rng.pick('combat',l):null}
function densest(x,y,R){let b=null,bn=-1;const l=X.G.enemies.filter(e=>!e.dead&&(e.x-x)**2+(e.y-y)**2<R*R);for(let i=0;i<Math.min(16,l.length);i++){const e=l[(rng.combat()*l.length)|0];const n=enemiesIn(e.x,e.y,90).length+(e.boss?6:e.elite?3:0);if(n>bn){bn=n;b=e}}return b}
function arc(x,y,ang,r,sp,dmg,o,c,dir){for(const e of enemiesIn(x,y,r)){const a=Math.atan2(e.y-y,e.x-x);if(Math.abs(X.angDiff(a,ang))<=sp/2+0.2||Math.hypot(e.x-x,e.y-y)<e.r+16)hit(e,dmg,o,x,y)}emit('area.arc',{x,y,ang,r,sp,o,c,dir})}
function circ(x,y,r,dmg,o,c){for(const e of enemiesIn(x,y,r))hit(e,dmg,o,x,y);if(c)emit('area.circ',{x,y,r,c})}
function line(x,y,ang,len,w,dmg,o,c){const ca=Math.cos(ang),sa=Math.sin(ang);for(const e of enemiesIn(x+ca*len/2,y+sa*len/2,len/2+w)){const dx=e.x-x,dy=e.y-y,al=dx*ca+dy*sa,pp=Math.abs(-dx*sa+dy*ca);if(al>-e.r&&al<len+e.r&&pp<w/2+e.r)hit(e,dmg,o,x,y)}if(c)emit('area.line',{x,y,ang,len,w,c})}
function shoot(x,y,ang,spd,o){emit('shot',{x,y,ang,kind:o.kind});X.G.pproj.push({x,y,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,spd,r:o.r||8,dmg:o.dmg,pierce:o.pierce||1,life:o.life||1,L:o.life||1,hit:new Set(),kind:o.kind,home:o.home,c:o.c,o:o.o,src:o.o.src,onEnd:o.onEnd,w:o.w,tails:o.tails,tail:o.tail,wob:o.wob,stick:o.stick,vol:o.vol,img:o.img,msb:o.msb})}
function addZone(z){z.t=0;z.acc=0;z.src=z.src||'h';if(z.follow){z.x=X.P.x;z.y=X.P.y}X.G.zones.push(z)}
function later(t,fn,src){X.G.later.push({t,fn,src:src||null})}
function hit(e,dmg,o,sx,sy){
 if(e.isBrk){X.hitBrk(e);return}
 if(!Number.isFinite(dmg)){emit('error.nan',{at:'hit',value:dmg,skill:o&&o.src,e});return}/* P0: chặn NaN tại cửa vào */
 if(e.dead)return;let d=dmg;if(o&&o.src==='h'&&(e.boss||e.elite)&&X.P._pz&&X.P._pz.until>X.G.t)X.poiseAdd(e);
 if(e.eva>0&&o.src==='h'&&rng.combat()>X.csHitChance(X.S.CS||X.getComputedCharacterStats(X.S),X.getComputedCharacterStats(e))){emit('dodge',{who:'enemy',e});return}/* 05/12 chính xác vs né (quái hiện chưa có né, e.eva=0) */
 if(o.far&&Math.hypot(e.x-X.P.x,e.y-X.P.y)>140)d*=1.3;
 if(o.detn&&X.P.gfx&&X.P.gfx.sealDmg)d*=1.15;/* 05/12 đặc hiệu Thiên Phẩm: +15% sát thương kích nổ ấn */
 if(e.vuln>0)d*=1.2;
 if(e.tanHon>X.G.t)d*=1.18;let tyCr=0,tyEx=0;if(X.dhOn()&&o.tyx&&X.P.pf.ty_pas5&&e.mhp>0&&!e.isBrk){if(!e.elite&&!e.boss&&e.hp<e.mhp*0.15)tyEx=1;else if((e.elite||e.boss)&&e.hp<e.mhp*0.25)tyCr=1}/* 05/12 Trảm Yêu Nội tại 5: xử trảm quái thường <15%, chắc chắn bạo kích Tinh Anh/Trùm <25% */if(o.exec&&e.hp<e.mhp*o.exec[0])d*=1+o.exec[1];/* 28/11 Quyền Cước: Tán Hồn +18%, Trảm Tà */
 if(!X.msOn()&&o.swordBasic&&e.swordMarkUntil>X.G.t){d*=1.10;e.swordMarkUntil=0;emit('mark.pop',{e})}/* ấn bùa nổ kim quang */
 if(o.mark&&!X.msOn())e.swordMarkUntil=X.G.t+3;if(o.src==='h'&&X.msOn()&&X.P.pf.ms_pas4_nguphong&&X.msBlades3())d*=1.15;
 if(o.cu&&!e.dead){X.coAdd(e,o.cu);X.uGain(1);if(o.cu3)e.cuMk=X.G.t+4}if(o.bc)X.bcToai(e,o.bc);if(o.weak&&!e.dead)e.weakT=Math.max(e.weakT||0,X.G.t+o.weak);if(o.chuSa)X.chuSaAdd(e,o.chuSa);if(o.comboX)for(let i=0;i<o.comboX;i++)X.addCombo();if(o.cb&&o.cb.n>0){const n=o.cb.n;o.cb.n=0;for(let i=0;i<n;i++)X.addCombo()}
 const reward=X.comboReward(X.P.combo);
 const pha=X.pmPha(e,o),xa=o.src==='h'&&X.pmXa();if(xa)d*=1+X.PMN.dg;const doan=X.pmDoan(e,o);if(doan===2)d*=1+X.PMN.kl;
 const eCR=e.crRes||0,crit=o.fcrit||tyCr||rng.combat()*100<Math.min(100,Math.max(0,X.S.crit+(pha?X.PMN.cr:0)+reward.crit+(X.P.tnCloakT>X.G.t?30:0)-eCR));if(crit){if(X.P.gfx&&X.P.gfx.critMp&&!(X.G.t<(X.P._gcm||0))){X.P._gcm=X.G.t+2;X.P.mp=Math.min(X.S.mp,X.P.mp+3)}if(o.lkb&&X.msOn())X.msNL();d*=Math.max(1.25,(X.S.critD-eCR*0.5)/100);if(!o.hpb)X.hpSummon()}
 d*=1+reward.dmg/100;if(X.bcOn()&&X.P.pf.bc_pas1&&e.toaiN>0&&e.toaiT>X.G.t)d*=1+0.04*e.toaiN;if(X.bcOn()&&X.P.pf.bc_pas2&&e.toaiN>=3&&e.toaiT>X.G.t&&X.G.t-(X.P._bcHeal||0)>0.6){X.P._bcHeal=X.G.t;heal(X.S.hp*0.012,true)}if(o.tyB&&e.bleedN>0&&e.bleedT>0)d*=o.tyB;
 const arm=Math.max(0,e.armor-(e.brkT>0?e.brk:0))*(1-(o.pierceArmor||0))*(pha?1-X.PMN.xg:1)*((e.elite||e.boss)&&X.S.apen?1-Math.min(100,X.S.apen)/100:1)*(X.dhOn()&&e.tyArmT>X.G.t?0.75:1);d*=50/(50+arm*(1-(X.P.kit&&X.P.kit.w==='quyen'&&X.P.pf.tc_pas3_phamacuong&&X.P.ckT>X.G.t?0.04*(X.P.ckN||0):0)));
 d=Math.max(1,d*rng.range('combat',0.92,1.08));if(tyEx)d=Math.max(d,e.hp+1);d*=X.ttMul(e);/* P03 Trấn Tà: sau giáp, bạo kích, nhiễu; trước khiên/hút máu */
 if(e.shield>0){e.shT=0;const sd=d*(o.mark?2:1);e.shield-=sd;if(e.shield>0){e.flash=0.06;emit('shield.hit',{e,amount:sd});X.addCombo();return}d=Math.max(1,-e.shield);e.shield=0;e.stun=Math.max(e.stun,1.6);emit('shield.break',{e})}
 if(e.boss&&!X.ET[e.type].htv&&X.G.route&&X.G.star>=5&&!e.phase2&&e.hp-d<e.mhp*0.5){e.phase2=true;X.bossPhase2(e)}
 if(doan===1&&e.hp-d<e.mhp*X.PMN.giet)d=Math.max(d,e.hp+0.01);/* Đoạn Nghiệp Quyền: quái thường tụt dưới mốc thì chết luôn */
 e.hp-=d;{const hm=X.S.lsteal+(X.P.nmT>X.G.t?8:0)+(xa?X.PMN.hut:0);/* +8: Kim Cang Nộ Mục; Xả Thân Hàng Ma */if(o.src==='h'&&hm>0)heal(d*hm/100,true)};if(!o.noflash){e.flash=0.09;e.artHit=X.G.t;}X.G.dmgDealt+=d;X.G.wD+=d;emit('hit.impact',{e,o,sx,sy,amount:d,crit:!!crit});
 const ct=X.P.pf.conthe&&o.src==='h';
 if(o.kb&&!e.boss){const a=Math.atan2(e.y-sy,e.x-sx);const k=o.kb*(ct?1.4:1)*(e.elite?0.3:1)*3;e.kx+=Math.cos(a)*k;e.ky+=Math.sin(a)*k}
 if(o.pull&&!e.boss){/* giật tụ về phía người chơi (kx tắt dần 7/s nên vận tốc = quãng × 7), không kéo dính vào người */const dx=X.P.x-e.x,dy=X.P.y-e.y,dd=Math.hypot(dx,dy)||1,m=Math.min(o.pull*(e.elite?0.5:1),Math.max(0,dd-e.r-X.P.r-30));e.kx+=dx/dd*m*7;e.ky+=dy/dd*m*7}
 const ecc=(o.stun||o.slow||o.root||o.frz)?X.eCC(e):1;if(o.stun&&!e.boss)e.stun=Math.max(e.stun,o.stun*(ct?1.6:1)*(e.elite?0.5:1)*ecc);
 if(o.slow){e.slowT=Math.max(e.slowT,(o.slowT||2)*ecc);e.slowF=Math.max(e.slowF,o.slow)}
 if(o.brk){e.brk=o.brk;e.brkT=5;e.vuln=5}
 if(o.burn){e.burnT=Math.max(e.burnT||0,o.burnT||2);e.burnD=Math.max(e.burnD,o.burn)}
 if(o.root&&!e.boss)e.rootT=Math.max(e.rootT||0,o.root*(e.elite?0.5:1)*ecc);
 if(o.frz&&!e.boss){const ft=o.frz*(e.elite?0.5:1)*ecc;e.frzT=Math.max(e.frzT||0,ft);e.stun=Math.max(e.stun,ft)}
 if(o.poison){e.poisT=Math.max(e.poisT||0,o.poisT||4);e.poisD=Math.max(e.poisD||0,o.poison)}
 if(o.bleed){e.bleedT=Math.max(e.bleedT||0,o.bleedT||4);e.bleedD=Math.max(e.bleedD||0,o.bleed)}
 if(X.P.kit&&X.P.kit.w==='liem'&&o.src==='h'&&!o.phb)e.bleedT=Math.max(e.bleedT||0,3),e.bleedD=Math.max(e.bleedD||0,X.qcP(6)*X.pw());/* 30/11 Song Liềm Xích rạch: Chảy Máu 3 s */
 X.tcPassHit(e,d,o,crit);if(X.dhOn()&&o.src==='h'){if(o.ty&&!e.dead&&e.hp>0)X.tyBleed(e,o.ty);if(X.tyVOn())heal(d*0.08,true);if(e.boss&&X.P.pf.ty_pas1)X.tyBossChunk(e)}
 emit('hit.resolved',{e,o,sx,sy,amount:d,crit:!!crit});
 if(o.swordBasic&&o.stop)X.G.hitstop=Math.max(X.G.hitstop||0,o.stop);
 if(o.mp2)X.qcMpBack(o.mp2);if(X.msOn()&&o.src==='h'&&!o.msbd&&!o.detn&&e.msBindT>X.G.t)later(0,()=>X.msBindBoom(e),'h');/* 05/12 F Định Thân: đòn Mao Sơn đầu tiên kích nổ bùa */
 X.addCombo();
 if(e.hp<=0)kill(e);
}
function rawDmg(e,d,tt){if(e.dead)return;if(!Number.isFinite(d)){emit('error.nan',{at:'rawDmg',value:d,e});return}if(tt)d*=X.ttMul(e);e.hp-=d;X.G.dmgDealt+=d;X.G.wD+=d;emit('dot',{e,amount:d});if(e.hp<=0)kill(e)}
function kill(e){
 if(e._di){X.diKill(e);return}if(e.dead)return;try{if(e.type&&!(X.G&&X.G.training)){const _m=X.tbcRec().mon||(X.tbcRec().mon={});_m[e.type]=(_m[e.type]|0)+1}}catch(_e){}e.dead=true;if(X.dhOn()&&!e.boss)X.tyP1();if(X.bcOn()&&X.P.pf.bc_pas4&&e.toaiN>=3&&e.toaiT>X.G.t)X.bcNova(e);X.G.kills++;X.soulDrop(e);X.coinDrop(e);X.ltDrop(e);X.cuDrop(e);if(e.elite&&!e.boss&&X.G.route&&rng.loot()<(X.G.path==='trai'&&X.G.sw>=3&&X.G.sw<5?0.4:0.12)+(X.S.luck||0)*0.004)X.G.orbs.push({x:e.x,y:e.y,k:'mat',v:1,it:'duoc',vx:rng.range('loot',-50,50),vy:rng.range('loot',-50,50),mag:0,t:0});if(e.boss&&X.G.route&&X.G.keo){X.G.keoDone=X.G.keoN>=2;emit('wager.done',{ok:X.G.keoDone})}if(!X.G.arena&&!e._phu)X.G.wK++;if(e.ta)X.taChet(e);if(X.G.arena&&e.nm){const x=e.x,y=e.y;later(0.9,()=>X.arenaChest(x,y))}X.qHook('kill',1);if(e.elite)X.qHook('elite',1);if(X.G.ev&&X.G.ev.on&&!X.G.ev.fail)X.evKill(e);if(X.coHinh(e.type)&&X.G.corpses.length<60)X.G.corpses.push({type:e.type,x:e.x,y:e.y,f:e.f||1,t:0,sc:e.trSc});emit('kill',{e});
 if(X.G.am&&e.amG){X.amGuardKill(e);return}
 if(e.boss){if(X.G.route)X.recordBossVictory();X.G.boss=null;X.G.slow=1.6;if(e._quan)for(const b of e._quan)if(!b.dead){b.dead=true;b.bt=0}emit('boss.down',{e});const bx=e.x,by=e.y;later(1.2,()=>{for(const o of X.G.enemies)if(!o.dead){emit('dismiss',{e:o});o.dead=true}X.G.spawnQ=[];X.G.eproj=[];X.G.haz=[];X.dropChest(bx,by+(X.ET[e.type].htv?96:0))});return}
 const L=X.S.luck;
 X.dropOrb(e.x,e.y,'xp',e.xp);
 if(rng.loot()<(0.22+L*0.004)*(e._rw||1)||e.elite)X.dropOrb(e.x+rng.range('loot',-8,8),e.y+rng.range('loot',-8,8),'coin',Math.round((e.elite?12:1+(rng.loot()<.3))*(1+0.4*((X.G.stage||1)-1))));
 if(rng.loot()<(0.05+L*0.001)*(e._rw||1)||e.elite)X.dropOrb(e.x+rng.range('loot',-10,10),e.y,'hp',1);
 if(rng.loot()<(0.06+L*0.001)*(e._rw||1))X.dropOrb(e.x+rng.range('loot',-10,10),e.y,'mp',1);
 X.addRage(e.elite?10:1.6);
 if(X.S.lifeKill)heal(X.S.lifeKill,true);
 if(X.S.boom&&rng.combat()<0.1*X.S.boom&&X.P.form==='human'){const x=e.x,y=e.y;later(0.05,()=>{circ(x,y,62,14*X.pw(),X.H({kb:60}),'#ff8a3a');emit('blast',{x,y,r:50})},'h')}
 emit('kill.end',{e});
}
function heal(v,quiet){if(!Number.isFinite(v)){emit('error.nan',{at:'heal',value:v});return}const b=X.P.hp;X.P.hp=Math.min(X.S.hp,X.P.hp+v);emit('heal',{amount:X.P.hp-b,quiet:!!quiet})}
function hurtPlayer(d,src,origin){
 if(X.P.inv>0||X.P.hidden>0||X.P.transT>0||X.G.state!=='play'||X.G.paused)return;
 if(!Number.isFinite(d)){emit('error.nan',{at:'hurtPlayer',value:d,src,origin});return}
 if(X.G.training&&X.G.trGod)return;
 if(X.diModOn('oanhi'))d*=1.15;/* Dị Khí Oán Hỉ (07/12) */
 {const pc=X.S.CS||X.getComputedCharacterStats(X.S),ev={evasion:Math.min(X.CS_CAP.eva,pc.evasion+(X.P.ward&&X.P.ward.k==='ms'?20:0))},ac=X.getComputedCharacterStats(src&&src.mhp!=null?src:{mhp:1,acc:100});if(rng.combat()>X.csHitChance(ac,ev)){emit('dodge',{who:'player'});X.P.inv=0.2;return}}X.P.lastHurtT=X.G.t;
 const d0=d;
 d*=15/(15+X.S.armor);d=Math.max(1,d);if(origin!=='trap')d*=X.ttHodao();/* P03 Hộ Đạo: chỉ sát thương từ quái, sau giáp */if(X.P.saDR>X.G.t)d*=0.8;/* 05/12 Cấp 5: −20% khi thi triển */if(X.psOn()&&X.psBanner())d*=0.7;if(X.bcOn()&&X.P.pf.bc_pas3&&X.P.hp<X.S.hp*0.4)d*=0.85;if(X.bcOn()&&X.P.bcV&&X.P.bcV.until>X.G.t)d*=0.8;
 if(src&&X.dhOn()&&src.x!=null&&Math.hypot(src.x-X.P.x,src.y-X.P.y)<(src.r||16)+70)X.tyWardShot(); if(src&&src.weakT>X.G.t)d*=0.8;if(src&&src.coT>X.G.t&&src.coN&&X.cuOn()&&X.P.pf.cu_pas1)d*=1-0.04*src.coN;
 if(X.chauDo)d*=X.chauDo();
 if(X.P.kit&&X.P.kit.w==='quyen'){if(X.P.pf.tc_pas3_phamacuong&&X.P.ckT>X.G.t)d*=1-0.03*(X.P.ckN||0);if(X.P.tcDashT>X.G.t)d*=0.75;if(X.P.pf.tc_pas2_thattinh){X.P.tcHitN=(X.P.tcHitN||0)+1;if(X.P.tcHitN>=5){X.P.tcHitN=0;X.tcP2()}}X.tcCounter(src);X.tcP5Hit()}
 if(X.cuOn()&&X.P.cuV&&X.P.cuV.until>X.G.t)d*=0.85;
 if(X.P.ward){const w=X.P.ward;if(w.k==='bell'){d*=0.7;if(src&&!src.dead)rawDmg(src,d0*0.25,1)}const t=Math.min(d,w.hp);w.hp-=t;w.abs=(w.abs||0)+t;d-=t;if(w.hp<=0)X.wardEnd(true);if(d<=0){emit('block',{src});X.P.inv=0.3;return}}
 if(X.P.shield&&X.P.shield.until>X.G.t&&X.P.shield.hp>0){const t=Math.min(d,X.P.shield.hp);X.P.shield.hp-=t;d-=t;if(d<=0){emit('block',{src});X.P.inv=0.3;return}}
 X.P.hp-=d;X.P.inv=0.45;X.P.hurt=0.2;X.G.noHit=0;if(X.P.gfx&&X.P.gfx.lowShield&&X.P.hp>0&&X.P.hp<X.S.hp*0.3&&!(X.G.t<(X.P._gls||0))){X.P._gls=X.G.t+20;if(!X.P.shield||X.P.shield.until<=X.G.t)X.P.shield={hp:0,until:0};X.P.shield.hp=Math.max(X.P.shield.hp,X.S.hp*0.15);X.P.shield.until=Math.max(X.P.shield.until,X.G.t+5);emit('guard.save',{})}if(X.G.ev&&X.G.ev.on)X.evHurt(d);X.G.wT+=d;emit('player.hurt',{amount:d,src,origin});
 X.addRage(2+d*0.15);
 if(src&&X.S.thorns&&!src.dead)rawDmg(src,X.S.thorns*(1+X.S.atk/100),1);
 X.wardAuto();
 if(X.P.hp<=0){X.P.hp=0;emit('player.down',{src,origin});X.endRun(false)}
}
function purge(src){X.G.pproj=X.G.pproj.filter(p=>p.src!==src);X.G.zones=X.G.zones.filter(z=>z.src!==src);X.G.later=X.G.later.filter(l=>l.src!==src)}
function hazInside(h,px,py,pr){
 const dx=px-h.x,dy=py-h.y,dd=Math.hypot(dx,dy);
 if(h.kind==='circle')return dd<h.r+pr*0.5&&(!h.ring||dd>h.ring-pr);
 if(h.kind==='cone')return dd<h.r+pr&&Math.abs(X.angDiff(Math.atan2(dy,dx),h.ang))<h.sp/2;
 const ca=Math.cos(h.ang),sa=Math.sin(h.ang),al=dx*ca+dy*sa,pp=-dx*sa+dy*ca;
 if(h.kind==='cross')return (Math.abs(al)<h.len/2+pr&&Math.abs(pp)<h.w/2+pr)||(Math.abs(pp)<h.len/2+pr&&Math.abs(al)<h.w/2+pr);
 return al>-pr&&al<h.len+pr&&Math.abs(pp)<h.w/2+pr;
}
function updHaz(dt){
 if(X.G.vung){/* vũng máu của Huyết Thi Vương: đứng trong thì chậm */for(const v of X.G.vung){v.t+=dt;if(v.t>0.25&&v.t<v.T-0.8&&Math.hypot(X.P.x-v.x,(X.P.y-v.y)/0.6)<v.r){addStatus('cham',0.3,0.35);if(!(X.P.dash>0)){if(!stOn('doc'))emit('player.poisoned',{});addStatus('doc',2,X.S.hp*0.02)}/* huyết độc (TẠM): 2% máu tối đa mỗi giây, ra khỏi vũng còn ngấm 2 giây; đang Lướt thì không dính */}}X.G.vung=X.G.vung.filter(v=>v.t<v.T)}
 for(const h of X.G.haz){h.t+=dt;if(h.t<h.T)continue;h.done=1;if(h.mine||!h.dmg){continue}
  const inside=hazInside(h,X.P.x,X.P.y,X.P.r);
  if(inside)hurtPlayer(h.dmg,h.src&&!h.src.dead?h.src:null);
  emit('haz.land',{h,inside});
 }
 X.G.haz=X.G.haz.filter(h=>!h.done);
 for(const p of X.G.eproj){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(Math.hypot(X.P.x-p.x,X.P.y-20-p.y)<p.r+X.P.r){hurtPlayer(p.dmg,p.src&&!p.src.dead?p.src:null);p.life=0;emit('eshot.hit',{p})}emit('eshot.fly',{p})}
 X.G.eproj=X.G.eproj.filter(p=>p.life>0);
}
function updProj(dt){
 for(const p of X.G.pproj){
  p.life-=dt;
  if(p.home){const tg=nearest(p.x,p.y,300,p.hit);if(tg){const cur=Math.atan2(p.vy,p.vx),a=Math.atan2(tg.y-p.y,tg.x-p.x),na=cur+X.clamp(X.angDiff(a,cur),-7*dt,7*dt);p.vx=Math.cos(na)*p.spd;p.vy=Math.sin(na)*p.spd}}
  p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.kind==='tnarrow')X.tnArrowStep(p);
  for(const e of enemiesIn(p.x,p.y,p.r)){if(p.hit.has(e))continue;p.hit.add(e);emit('shot.touch',{p,e});if(p.kind==='tnarrow')X.tnHit(p,e);else hit(e,p.dmg,p.o,p.x-p.vx*0.02,p.y-p.vy*0.02);p.pierce--;if(p.x75)p.dmg*=0.75;emit('shot.hit',{p,e});if(p.vol){p.vol.hit.add(e);if(!p.vol.hs&&p.vol.hit.size>=3){p.vol.hs=1;X.G.hs2=Math.max(X.G.hs2||0,0.033)}}if(p.stick&&p.pierce<=0)emit('shot.stick',{p,e});
   if(p.kind==='ring'){const n=nearest(p.x,p.y,300,p.hit);if(n){const a=Math.atan2(n.y-p.y,n.x-p.x);p.vx=Math.cos(a)*p.spd;p.vy=Math.sin(a)*p.spd;p.life=Math.max(p.life,0.6)}else p.pierce=0}
   if(p.pierce<=0){p.life=0;break}}
  if(p.x<0||p.x>X.AW||p.y<0||p.y>X.AH){p.x=X.clamp(p.x,2,X.AW-2);p.y=X.clamp(p.y,2,X.AH-2);if(!(p.kind==='tnarrow'&&X.tnBounce(p,'wall')))p.life=0}
  if(p.life<=0&&p.onEnd&&!p.ended){p.ended=1;p.onEnd(p)}
  if(p.kind==='fire'||p.kind==='talisman')emit('shot.fly',{p});
 }
 X.G.pproj=X.G.pproj.filter(p=>p.life>0);
}
function addStatus(k,T,v){if(!X.P||!X.STX[k]||X.STX[k].b)return;if(k!=='doc'&&X.P.saUntil>X.G.t)return;/* 05/12 Bá Thể Cấp 3+ */if(k!=='doc'&&X.P.ward&&X.P.ward.ba>X.G.t)return;if(k!=='doc'&&X.P.dhImm>X.G.t)return;if(k!=='doc'&&X.P.pf&&X.P.pf.ty_pas4&&X.tyVOn())return;if(k!=='doc'&&X.P.psBuffT>X.G.t)return;if(X.bfOn('hothe'))return;X.P.st=X.P.st||{};const o=X.P.st[k];
 if(k==='choang'&&(X.P.form==='god'||X.P.hidden>0))return;
 if(k==='choang'){T=X.caiCC(k,T);if(!(T>0))return}/* CAI: chống khống chế liên tục */
 {const pc=X.S&&(X.S.CS||X.getComputedCharacterStats(X.S));if(pc){if(k==='choang'||k==='cham')T*=1-Math.min(0.65,pc.ccResist/100);else if(k==='doc'){const r=1-Math.min(0.65,pc.cursePoisonResist/100);T*=r;v=(v||0)*r}}}
 if(o){o.t=Math.max(o.t,T);o.T=Math.max(o.T,o.t);o.v=Math.max(o.v||0,v||0)}else X.P.st[k]={t:T,T,v:v||0}}
function stOn(k){return !!(X.P&&X.P.st&&X.P.st[k]&&X.P.st[k].t>0)}
function runLater(dt){const L=X.G.later;X.G.later=[];const keep=[];for(const l of L){l.t-=dt;if(l.t<=0){if(X.G.state==='play'||!l.src)l.fn()}else keep.push(l)}X.G.later=X.G.later.concat(keep)}
function statusTick(dt){/* đồng hồ khống chế + Độc trên người chơi */if(!X.P.st)return;for(const k in X.P.st){const o=X.P.st[k];o.t-=dt;
  if(k==='doc'&&X.G.state==='play'&&!(X.P.hidden>0)){o.acc=(o.acc||0)+dt;X.P.hp-=o.v*dt;if(o.acc>=0.5){o.acc=0;emit('player.dot',{amount:o.v*0.5})}if(X.P.hp<=0){X.P.hp=0;delete X.P.st[k];emit('player.down',{origin:'doc'});X.endRun(false);return}}
  if(o.t<=0)delete X.P.st[k]}}
return {buildGrid, enemiesIn, nearest, randEnemy, densest, arc, circ, line, shoot, addZone, later, hit, rawDmg, kill, heal, hurtPlayer, purge, hazInside, updHaz, updProj, addStatus, stOn, runLater, statusTick};
};
})(typeof window !== 'undefined' ? window : globalThis);
