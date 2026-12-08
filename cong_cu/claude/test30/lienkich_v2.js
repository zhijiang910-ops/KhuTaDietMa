// Liên Kích V2: mốc, rã 3+5 s, đóng băng, thưởng chỉ số, SFX. NODE_PATH=$(npm root -g) node lienkich_v2.js <ra> [WxH]
const path=require('path'),fs=require('fs');const ROOT=path.resolve(__dirname,'../../../game');const L=require('../rec_lib');const OUT=process.argv[2]||'.';const [W,H]=(process.argv[3]||'956x440').split('x').map(Number);
(async()=>{fs.mkdirSync(OUT,{recursive:true});const R={};
 const {b,pg,errs}=await L.open(ROOT,{gender:'nam',w:W,h:H,forge:6,mobile:H<=520,dsf:H<=520?2:1});
 await pg.goto('http://game.test/?dev=1');await pg.waitForTimeout(2500);
 await pg.evaluate(()=>TDST.EV('startTraining()'));await pg.waitForTimeout(1500);
 await pg.evaluate(()=>clearInterval(__auto));
 const E=(f,a)=>pg.evaluate(f,a),st=async n=>{for(let i=0;i<n;i++)await E(()=>{__step(1000/60);TDST.P.hp=1e9})};
 await E(()=>{window.__sfxLog=[];const o=window.sfx;TDST.EV("window.__cbLog=[]")});
 await E(()=>TDST.EV('window.__cH=castHuman;castHuman=function(){}'));await st(30);
 // 1 rã từ 2000: lấy mẫu tại 3,0 3,5 4 5 6 7 8 s
 await E(()=>TDST.EV("comboReset();P.combo=2000;P.comboPeak=2000;comboLvCheck(false);G.maxCombo=2000"));
 const samp={};let t=0;for(const T of [3,3.5,4,5,6,7,8]){await st(Math.round((T-t)*60));t=T;samp[T]=await E(()=>TDST.EV('P.combo'))}R.decay=samp;
 // 2 đòn trúng làm mới
 await E(()=>TDST.EV("comboReset();P.combo=1500;P.comboPeak=1500;comboLvCheck(false)"));await st(60*4);const a=await E(()=>TDST.EV('P.combo'));await E(()=>TDST.EV('addCombo()'));await st(60*2);R.refresh={khiRa:a,sauHit:await E(()=>TDST.EV('P.combo')),idle:await E(()=>TDST.EV('+P.comboIdle.toFixed(2)'))};
 // 3 tạm dừng
 await E(()=>TDST.EV("comboReset();P.combo=1000;P.comboPeak=1000;comboLvCheck(false);G.paused=true"));await st(60*12);R.pause=await E(()=>TDST.EV('P.combo'));await E(()=>TDST.EV('G.paused=false'));
 await E(()=>TDST.EV('castHuman=window.__cH'));
 // 4 thưởng chỉ số ở từng mốc
 R.bonus={};for(const n of [0,99,100,249,250,499,500,999,1000,1999,2000,3000]){R.bonus[n]=await E(n=>TDST.EV(`(()=>{comboReset();P.combo=${n};comboLvCheck(false);return [P.cbLv,S.atkPct,S.speed,humanSkillManaCost({mp:100})]})()`),n)}
 // 5 SFX: leo từng đòn 0..2100 trong vài giây ảo; mỗi mốc 1 lần, cách >=1,5s
 await E(()=>TDST.EV("comboReset();window.__cbLog=[];G.t=0"));
 for(let i=0;i<2100;i++){await E(()=>TDST.EV('addCombo()'));if(i%10==0)await st(1)}R.sfxLeo=await E(()=>TDST.EV('window.__cbLog'));
 // 6 vượt nhiều mốc một lần
 await E(()=>TDST.EV("comboReset();window.__cbLog=[];P.combo=2500;comboLvCheck(true)"));R.sfxNhieuMoc=await E(()=>TDST.EV('window.__cbLog'));
 // 7 rơi rồi lên lại: không phát lại
 await E(()=>TDST.EV("comboReset();window.__cbLog=[];P.combo=99;comboLvCheck(false);addCombo()"));await st(60*3);await E(()=>TDST.EV('P.combo=99;comboLvCheck(false);addCombo()'));R.sfxLenLai=await E(()=>TDST.EV('window.__cbLog'));
 // 8 reset về 0 xóa lịch sử + tắt thưởng
 await E(()=>TDST.EV('comboReset()'));R.reset=await E(()=>TDST.EV('[P.cbLv,S.atkPct,S.speed,JSON.stringify(P.cbPlayed)]'));
 // 9 HUD: tierup + chữ thưởng + màu
 await E(()=>TDST.EV("comboReset();P.combo=99;comboLvCheck(false);addCombo()"));await st(5);
 R.hud=await E(()=>({cm:document.getElementById('combov').dataset.cm,tier:document.getElementById('combov').classList.contains('tierup'),bonus:document.getElementById('comboBonus').textContent,off:document.getElementById('comboBonus').classList.contains('off'),col:getComputedStyle(document.getElementById('comboDigits')).color}));
 await pg.screenshot({path:`${OUT}/lk_${W}x${H}_100.png`});
 await st(80);R.hudSau12s=await E(()=>document.getElementById('comboBonus').classList.contains('off'));
 R.err=[...new Set(errs.map(String))].filter(e=>!/404|Failed to load/.test(e)).slice(0,5);
 console.log(JSON.stringify(R,null,1));await b.close()})();
