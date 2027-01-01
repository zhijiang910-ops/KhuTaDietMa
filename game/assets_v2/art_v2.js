/* ART V2 · Combat HUD thanh tiến độ + Boss. Dữ liệu từ hv5Tick (o) và G có sẵn; KHÔNG thêm cơ chế. Chữ/số do code hiển thị. */
(function(){
 var T=null,C={},XL=166,XW=1076;/* ống: từ x=166, dài 1076 trong sân khấu */
 function mk(cls,tag,txt){var e=document.createElement(tag||'i');e.className=cls;if(txt)e.textContent=txt;return e}
 function build(){var top=document.getElementById('top'),h5=document.getElementById('hb5');if(!top||!h5)return null;
  var r=document.createElement('div');r.id='hb2';r.setAttribute('aria-hidden','true');r.dataset.m='p';
  var st=mk('st','div');
  var q={};['kh im','gh im','fl im','an im','qe im','fm','bt im','bg im','bp im','tl tx','ct tx','pc tx'].forEach(function(c){var e=mk(c);st.appendChild(e);q[c.split(' ')[0]]=e});
  var rc=mk('rc','img');rc.alt='';st.appendChild(rc);q.rc=rc;
  r.appendChild(st);top.insertBefore(r,top.firstChild);
  return {r:r,st:st,q:q,mk:[]}}
 function sk(cls){return T.q[cls]}
 function setTxt(k,el,v){if(C[k]!==v){C[k]=v;el.textContent=v}}
/* 28/12 RESPONSIVE: máy tính (chuột, ≥1000×640) co giãn CẢ HUD theo chiều cao màn: --hz = clamp(1, cao/720, 1.75). Màn 1280×720 giữ nguyên (hz=1); 1920×1080 → 1,5. Điện thoại không đổi hệ số (giữ cỡ nút chạm), chỉ thu thanh tiến độ còn ~13,5% chiều cao. */
 function hzUpd(){var d=innerWidth>=1000&&innerHeight>=640&&window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches,z=d?Math.min(1.75,Math.max(1,innerHeight/720)):1;z=Math.round(z*100)/100;var r=document.documentElement.style;if(r.getPropertyValue('--hz')!==String(z)){r.setProperty('--hz',String(z));C.lay=null}}
 hzUpd();addEventListener('resize',function(){hzUpd()});
 function layout(){var h5=document.getElementById('hb5');if(!h5)return;var W=h5.parentNode.clientWidth||h5.offsetWidth||400;
  var hz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz'))||1,vh=innerHeight/hz,Hmax=Math.max(44,Math.min(112,vh*(vh<=520?.168:.145))),k=Math.max(.1,Math.min(W/1494,Hmax/295));
  var key=W+'|'+Hmax;if(C.lay===key)return;C.lay=key;
  T.r.style.setProperty('--k',k.toFixed(4));document.documentElement.style.setProperty('--seal',(180*k).toFixed(1)+'px');var hh=Math.round(295*k);T.r.style.setProperty('--h2',hh+'px');h5.style.setProperty('--h2',hh+'px');
  T.r.style.width=Math.round(1494*k)+'px';T.r.style.left=Math.round((W-1494*k)/2)+'px';
  /* chữ: cỡ hiệu dụng ≥10px ở mọi màn */
  T.r.style.setProperty('--fs',Math.max(44,Math.round((k<.18?9.8:11.4)/k))+'px')}
 /* tấm biển dài theo chữ; quá dài mới thu cỡ chữ */
 function vua(){var b=C.m==='b',el=sk('tl'),key=C.m+'|'+el.textContent+'|'+C.lay;if(C.vua===key)return;C.vua=key;el.style.fontSize='';var R=document.createRange();R.selectNodeContents(el);
  var k=parseFloat(T.r.style.getPropertyValue('--k'))||1,hz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz'))||1,w=R.getBoundingClientRect().width/k/hz,fs=parseFloat(getComputedStyle(el).fontSize),max=b?760:470;if(!w){C.vua='';return}
  if(w>max){el.style.fontSize=(fs*max/w).toFixed(1)+'px';w=max}T.r.style.setProperty('--bg',Math.round(Math.max(280,w-40))+'px')}
 function marks(o,G,p){/* mốc thật: tinh anh theo G.eliteMarks + phục kích 55% — đúng dữ liệu V1 (#wmarks) */
  var list=[];if(!o.isBoss&&!o.isClear&&!(G.am||G.arena)&&G.wave<10&&G.wTarget>0){var tg=Math.max(1,G.wTarget);for(var i=0;i<(G.eliteMarks||[]).length;i++){var ek=G.eliteMarks[i];list.push({p:Math.min(.95,Math.max(.05,ek/tg)),d:G.wK>=ek})}list.push({p:.55,d:!!G.ambush})}
  var key=list.map(function(m){return m.p.toFixed(3)+(m.d?1:0)}).join(',');if(C.mk===key)return;C.mk=key;
  var st=T.st,i;for(i=0;i<T.mk.length;i++)st.removeChild(T.mk[i]);T.mk=[];
  for(i=0;i<list.length;i++){var m=list[i],x=XL+XW*m.p,a=mk('mk im'+(m.d?' on':'')),b=mk('mk dn im'+(m.d?' on':''));a.style.left=b.style.left=x+'px';st.appendChild(a);st.appendChild(b);T.mk.push(a,b)}}
 window.ART2.tick=function(o,G){if(!T){T=build();if(!T)return}
  var r=T.r,boss=!!o.isBoss,m=boss?'b':'p';if(C.m!==m){C.m=m;r.dataset.m=m}
  if(!C.ro){C.ro=1;var h5=document.getElementById('hb5');try{new ResizeObserver(function(){C.lay=''}).observe(h5.parentNode)}catch(e){}addEventListener('resize',function(){C.lay=''})}
 if(C.lay===undefined||C.lay==='')layout();
  var p=Math.max(0,Math.min(1,o.ratio||0)),pw=Math.round(p*1000)/10;
  var an=(typeof HV5!=='undefined'&&!boss&&HV5.an)||null,e=an?G.t-an.t0:9,AN=an&&e>=0,q=T.q;
  /* hoạt ảnh xong ải, cùng nhịp hv5Tick: 0–0,35 lửa chạy hết ống; 0,35–0,62 nhảy vào ấn; ấn nhói tới 0,9 */
  if(AN&&e<.35){var z=e/.35;p=an.from+(1-an.from)*(1-(1-z)*(1-z));pw=Math.round(p*1000)/10}
  var lit=!!o.isClear&&(!AN||e>=.62);if(C.lit!==lit){C.lit=lit;r.classList.toggle('lit',lit)}
  var nh=AN&&e>=.62&&e<.9?(1+.14*Math.sin(Math.PI*(e-.62)/.28)).toFixed(3):'1';if(C.nh!==nh){C.nh=nh;r.style.setProperty('--an',nh)}
  var qn=lit?8:Math.min(8,Math.floor((boss?1-p:p)*8+1e-6));if(C.qn!==qn){C.qn=qn;r.style.setProperty('--q',qn)}
  var cat=function(v){return 'inset(0 '+(1494-XL-XW*v).toFixed(1)+'px 0 0)'},cl=cat(p);if(C.fl!==cl){C.fl=cl;q.fl.style.clipPath=cl}
  if(boss){var cg=cat(typeof HV5!=='undefined'&&HV5.g?Math.max(p,HV5.g.v):p);if(C.gh!==cg){C.gh=cg;q.gh.style.clipPath=cg}
   var src=(typeof HV5!=='undefined'&&HV5.E&&HV5.E.c.rc)||'';if(C.rc!==src){C.rc=src;if(src)q.rc.src=src;else q.rc.removeAttribute('src')}
   setTxt('pc',q.pc,o.pct||'')
  }else{
   var show=(!o.isClear&&o.center!=null)||(AN&&e<.62),X=XL+Math.max(24,XW*p),Y=200,sc=1;
   if(AN&&e>=.35&&e<.62){var w=(e-.35)/.27;X=1242+123*w;Y=200+10*w-90*Math.sin(Math.PI*w);sc=1-.45*w}
   var fk=show?X.toFixed(1)+'|'+Y.toFixed(1):'-';if(C.fm!==fk){C.fm=fk;q.fm.style.display=show?'':'none';q.fm.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px) scale('+sc.toFixed(2)+')'}
   setTxt('ct',q.ct,(o.center||'').replace(/^Đã diệt đủ /,''))}
  setTxt('tl',q.tl,o.label||'');vua();marks(o,G,p)
 }
})();
