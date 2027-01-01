/* ART V2 · Combat HUD thanh tiến độ + Boss. Dữ liệu từ hv5Tick (o) và G có sẵn; KHÔNG thêm cơ chế. Chữ/số do code hiển thị. */
(function(){
 var T=null,C={},XL=166,XW=1076,EX=0;/* ống: từ x=166, dài 1076 trong sân khấu */
 function mk(cls,tag,txt){var e=document.createElement(tag||'i');e.className=cls;if(txt)e.textContent=txt;return e}
 function build(){var top=document.getElementById('top'),h5=document.getElementById('hb5');if(!top||!h5)return null;
  var r=document.createElement('div');r.id='hb2';r.setAttribute('aria-hidden','true');r.dataset.m='p';
  var st=mk('st','div');
  var q={};['bs','kh im','sg im','gh im','fl im','fs im','an im','qe im','qf im','fm','em im','bt im','bg im','bp im','tl tx','ct tx','pc tx'].forEach(function(c){var e=mk(c);st.appendChild(e);q[c.split(' ')[0]]=e});
  r.appendChild(st);top.insertBefore(r,top.firstChild);
  return {r:r,st:st,q:q,mk:[]}}
 function sk(cls){return T.q[cls]}
 function setTxt(k,el,v){if(C[k]!==v){C[k]=v;el.textContent=v}}
/* 28/12 RESPONSIVE: máy tính (chuột, ≥1000×640) co giãn CẢ HUD theo chiều cao màn: --hz = clamp(1, cao/720, 1.75). Màn 1280×720 giữ nguyên (hz=1); 1920×1080 → 1,5. Điện thoại không đổi hệ số (giữ cỡ nút chạm), chỉ thu thanh tiến độ còn ~13,5% chiều cao. */
 function hzUpd(){var d=innerWidth>=1000&&innerHeight>=640&&window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches,z=d?Math.min(1.75,Math.max(1,Math.min(innerHeight/720,innerWidth/1280))):1;z=Math.round(z*100)/100;var r=document.documentElement.style;if(r.getPropertyValue('--hz')!==String(z)){r.setProperty('--hz',String(z));C.lay=null}}
 hzUpd();addEventListener('resize',function(){hzUpd()});
 function layout(){var h5=document.getElementById('hb5');if(!h5)return;var W=h5.parentNode.clientWidth||h5.offsetWidth||400;
  var hz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz'))||1,vh=innerHeight/hz,Hmax=Math.max(vh<=520?40:44,Math.min(112,vh*(vh<=520?.133:.145))),k=Math.max(.1,Math.min(W/1494,Hmax/295));
  var key=W+'|'+Hmax;if(C.lay===key)return;C.lay=key;
  /* điện thoại: thanh dài thêm tối đa 15% (chủ game), chỉ kéo khúc giữa, còn chỗ tới đâu dài tới đó */EX=vh<=520?Math.max(0,Math.min(224,Math.floor(W/k-1494))):0;XW=1076+EX;C.mk=C.fl=null;T.r.style.setProperty('--ex',EX+'px');T.r.style.setProperty('--k',k.toFixed(4));document.documentElement.style.setProperty('--seal',(180*k).toFixed(1)+'px');var hh=Math.round(295*k);T.r.style.setProperty('--h2',hh+'px');h5.style.setProperty('--h2',hh+'px');
  T.r.style.width=Math.round((1494+EX)*k)+'px';T.r.style.left=Math.round((W-(1494+EX)*k)/2)+'px';
  /* chữ: cỡ hiệu dụng ≥10px ở mọi màn */
  T.r.style.setProperty('--fs',Math.max(44,Math.round((k<.18?9.8:11.4)/k))+'px')}
 /* tấm biển dài theo chữ; quá dài mới thu cỡ chữ */
 function vua(){var b=C.m==='b',el=sk('tl'),key=C.m+'|'+el.textContent+'|'+C.lay;if(C.vua===key)return;C.vua=key;el.style.fontSize='';var R=document.createRange();R.selectNodeContents(el);
  var k=parseFloat(T.r.style.getPropertyValue('--k'))||1,hz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz'))||1,w=R.getBoundingClientRect().width/k/hz,fs=parseFloat(getComputedStyle(el).fontSize),max=b?760:470;if(!w){C.vua='';return}
  if(w>max){el.style.fontSize=(fs*max/w).toFixed(1)+'px';w=max}C.bgT=Math.max(280,w-40)}
 function marks(o,G,p){/* mốc thật: tinh anh theo G.eliteMarks + phục kích 55% — đúng dữ liệu V1 (#wmarks) */
  var list=[];if(!o.isBoss&&!o.isClear&&!(G.am||G.arena)&&G.wave<10&&G.wTarget>0){var tg=Math.max(1,G.wTarget);for(var i=0;i<(G.eliteMarks||[]).length;i++){var ek=G.eliteMarks[i];list.push({p:Math.min(.95,Math.max(.05,ek/tg)),d:G.wK>=ek})}list.push({p:.55,d:!!G.ambush})}
  var key=list.map(function(m){return m.p.toFixed(3)+(m.d?1:0)}).join(',');if(C.mk===key)return;C.mk=key;
  var st=T.st,i;for(i=0;i<T.mk.length;i++)st.removeChild(T.mk[i]);T.mk=[];
  for(i=0;i<list.length;i++){var m=list[i],x=XL+XW*m.p,a=mk('mk im'+(m.d?' on':'')),b=mk('mk dn im'+(m.d?' on':''));a.style.left=b.style.left=x+'px';st.appendChild(a);st.appendChild(b);T.mk.push(a,b)}}
 window.ART2.tick=function(o,G){if(!T){T=build();if(!T)return}
  var r=T.r,boss=!!o.isBoss,q=T.q,dt=Math.max(0,Math.min(.1,G.t-(C.gt==null?G.t:C.gt))),moi=C.G!==G;C.gt=G.t;
  if(moi){C.G=G;C.d=null;C.tb=null;C.fs=null;C.qt=null;C.qn=null;C.m=null}
  /* Trùm xuất hiện: 0–0,2 ruột cam rút cạn; 0,2–0,65 biển mở rộng, máu đỏ dâng đầy */
  if(boss&&C.m==='p'&&C.tb==null){C.tb=G.t;C.tf=C.d||0}if(!boss)C.tb=null;
  var te=C.tb!=null?G.t-C.tb:9,rut=boss&&te<.2,m=boss&&!rut?'b':'p';if(C.m!==m){C.m=m;r.dataset.m=m;if(!rut)C.fs=null}
  if(!C.ro){C.ro=1;var h5=document.getElementById('hb5');try{new ResizeObserver(function(){C.lay=''}).observe(h5.parentNode)}catch(e){}addEventListener('resize',function(){C.lay=''})}
 if(C.lay===undefined||C.lay==='')layout();
  var p=Math.max(0,Math.min(1,o.ratio||0)),pw=Math.round(p*1000)/10;
  var an=(typeof HV5!=='undefined'&&!boss&&HV5.an)||null,e=an?G.t-an.t0:9,AN=an&&e>=0;
  /* hoạt ảnh xong ải, cùng nhịp hv5Tick: 0–0,35 lửa chạy hết ống; 0,35–0,62 nhảy vào ấn; ấn nhói tới 0,9 */
  if(AN&&e<.35){var z=e/.35;p=an.from+(1-an.from)*(1-(1-z)*(1-z));pw=Math.round(p*1000)/10}
  var lit=!!o.isClear&&(!AN||e>=.62);if(C.lit!==lit){C.lit=lit;r.classList.toggle('lit',lit)}
  var nh=AN&&e>=.62&&e<.9?(1+.14*Math.sin(Math.PI*(e-.62)/.28)).toFixed(3):'1';if(C.nh!==nh){C.nh=nh;r.style.setProperty('--an',nh)}
  var rk=boss&&window.hv5Rank?window.hv5Rank(o.boss):'';if(C.rk!==rk){C.rk=rk;r.dataset.rk=rk}
  /* quẻ: đủ 1/8 thì lóe một cái rồi đứng yên */
  var qn=lit?8:Math.min(8,Math.floor((boss?1-p:p)*8+1e-6));if(C.qn!==qn){if(C.qn!=null&&qn>C.qn&&!AN&&!rut){C.qt=G.t;r.style.setProperty('--ql',(qn-1)*45-22.5+'deg')}C.qn=qn;r.style.setProperty('--q',qn)}
  var qa=C.qt!=null?Math.max(0,1-(G.t-C.qt)/.5):0,qk=qa.toFixed(2);if(C.qk!==qk){C.qk=qk;q.qf.style.opacity=qk;q.qf.style.transform='scale('+(1+.16*(1-qa)*(qa>0?1:0)).toFixed(3)+')'}
  /* ruột trườn tới (~0,3 giây), đoạn vừa thêm sáng lên rồi dịu */
  var thuc=p;
  if(C.d==null||AN||p<C.d&&!boss)C.d=p;
  else if(rut)C.d=C.tf*(1-te/.2);
  else if(boss){if(te<.65)C.d=p*(1-Math.pow(1-(te-.2)/.45,3));else C.d=p}
  else if(p>C.d){if(C.fs==null||C.fa<=0)C.fs=C.d;C.fa=1;C.d+=(p-C.d)*(1-Math.exp(-dt/.09));if(p-C.d<.0005)C.d=p}
  p=C.d;if(C.fa>0&&thuc-p<.002)C.fa=Math.max(0,C.fa-dt/.4);if(boss||AN)C.fa=0;
  var cat=function(v){return 'inset(0 '+(1494+EX-XL-XW*v).toFixed(1)+'px 0 0)'},cl=cat(!boss&&!AN&&!o.isClear?Math.max(0,p-13/XW):p);/* góc vuông đầu ruột giấu trong lửa */if(C.fl!==cl){C.fl=cl;q.fl.style.clipPath=cl}
  var fk0=(C.fa>0?C.fa:0).toFixed(2);if(C.fk0!==fk0){C.fk0=fk0;q.fs.style.opacity=(fk0*.75).toFixed(2)}
  if(C.fa>0){var cf='inset(0 '+(1494+EX-XL-XW*p).toFixed(1)+'px 0 '+(XL+XW*C.fs).toFixed(1)+'px)';if(C.cf!==cf){C.cf=cf;q.fs.style.clipPath=cf}}
  if(boss){var cg=cat(typeof HV5!=='undefined'&&HV5.g&&te>.65?Math.max(p,HV5.g.v):p);if(C.gh!==cg){C.gh=cg;q.gh.style.clipPath=cg}
   /* mặt quỷ giáng xuống đầu thanh lúc 0,2–0,42, lóe rồi đứng yên */
   var ez=Math.min(1,Math.max(0,(te-.2)/.22)),es=(1+.9*(1-ez)*(1-ez)).toFixed(3),el_=te<.42?ez.toFixed(2):Math.max(0,1-(te-.42)/.35).toFixed(2);if(C.es!==es+el_){C.es=es+el_;q.em.style.transform='scale('+es+')';q.em.style.opacity=te<.42?ez.toFixed(2):'1';q.em.style.filter=te>=.42&&el_>0?'brightness('+(1+.8*el_).toFixed(2)+')':''}
   setTxt('pc',q.pc,o.pct||'')
  }
  {
   var show=!boss&&((!o.isClear&&o.center!=null)||(AN&&e<.62)),X=XL+Math.max(24,XW*p),Y=175,sc=1;
   if(AN&&e>=.35&&e<.62){var w=(e-.35)/.27;X=1242+123*w;Y=175-10*w-80*Math.sin(Math.PI*w);sc=1-.45*w}
   var fk=show?X.toFixed(1)+'|'+Y.toFixed(1):'-';if(C.fm!==fk){C.fm=fk;if(show)r.style.setProperty('--fx',X.toFixed(0)+'px');q.fm.style.display=show?'':'none';q.fm.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px) scale('+sc.toFixed(2)+')'}
   if(!boss)setTxt('ct',q.ct,(o.center||'').replace(/^Đã diệt đủ /,''));else if(rut)setTxt('ct',q.ct,'')}
  if(!rut)setTxt('tl',q.tl,o.label||'');vua();marks(o,G,p);
  /* biển mở rộng/thu lại êm */
  if(C.bgT){if(moi||C.bg==null||Math.abs(C.bgT-C.bg)<1)C.bg=C.bgT;else C.bg+=(C.bgT-C.bg)*(1-Math.exp(-dt/.08));var bk=Math.round(C.bg)+'px';if(C.bk!==bk){C.bk=bk;r.style.setProperty('--bg',bk)}}
  var ta=boss&&!rut?Math.min(1,Math.max(0,(te-.3)/.25)).toFixed(2):'1';if(C.ta!==ta){C.ta=ta;q.tl.style.opacity=ta;q.pc.style.opacity=ta}
 }
})();
