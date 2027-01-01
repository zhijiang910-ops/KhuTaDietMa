/* ART V2 · Combat HUD thanh tiến độ + Boss. Dữ liệu từ hv5Tick (o) và G có sẵn; KHÔNG thêm cơ chế. Chữ/số do code hiển thị. */
(function(){
 var T=null,C={},MIN_FS=10;
 function mk(cls,tag,txt){var e=document.createElement(tag||'i');e.className=cls;if(txt)e.textContent=txt;return e}
 function build(){var top=document.getElementById('top'),h5=document.getElementById('hb5');if(!top||!h5)return null;
  var r=document.createElement('div');r.id='hb2';r.setAttribute('aria-hidden','true');r.dataset.m='p';
  var st=mk('st','div');
  var L=[['p im if'],['p im bg'],['p im fl'],['p im fr'],['p im sl'],['p im tf'],['p tx tl'],['p tx pc'],['p im bm'],['p tx ct'],['p im fm'],
   ['b im if'],['b im bg'],['b im gh'],['b im fl'],['b im ru'],['b im fr'],['b im sL'],['b im sR'],['b im em'],['b im fm'],['b tx nm'],['b tx pc'],['b tx ct']];
  var q={};for(var i=0;i<L.length;i++){var e=mk(L[i][0]);st.appendChild(e);q[L[i][0]]=e}
  var rc=mk('b rc','img');rc.alt='';st.appendChild(rc);q.rc=rc;
  r.appendChild(st);top.insertBefore(r,top.firstChild);
  return {r:r,st:st,q:q,mk:[],ru:[]}}
 function sk(cls){return T.q[cls]}
 function setTxt(k,el,v){if(C[k]!==v){C[k]=v;el.textContent=v}}
/* 28/12 RESPONSIVE: máy tính (chuột, ≥1000×640) co giãn CẢ HUD theo chiều cao màn: --hz = clamp(1, cao/720, 1.75). Màn 1280×720 giữ nguyên (hz=1); 1920×1080 → 1,5. Điện thoại không đổi hệ số (giữ cỡ nút chạm), chỉ thu thanh tiến độ còn ~13,5% chiều cao. */
 function hzUpd(){var d=innerWidth>=1000&&innerHeight>=640&&window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches,z=d?Math.min(1.75,Math.max(1,innerHeight/720)):1;z=Math.round(z*100)/100;var r=document.documentElement.style;if(r.getPropertyValue('--hz')!==String(z)){r.setProperty('--hz',String(z));C.lay=null}}
 hzUpd();addEventListener('resize',function(){hzUpd()});
 function layout(){var h5=document.getElementById('hb5');if(!h5)return;var W=h5.parentNode.clientWidth||h5.offsetWidth||400;
  var hz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz'))||1,vh=innerHeight/hz,Hmax=Math.max(34,Math.min(70,vh*(vh<=520?.108:.124))),k=Math.min(W/1197,Hmax/150);k=Math.max(.12,k);
  var key=W+'|'+Hmax;if(C.lay===key)return;C.lay=key;
  T.r.style.setProperty('--k',k.toFixed(4));document.documentElement.style.setProperty('--seal',(140*k).toFixed(1)+'px');var hh=Math.round(182*k);T.r.style.setProperty('--h2',hh+'px');h5.style.setProperty('--h2',hh+'px');
  T.r.style.width=Math.round(1197*k)+'px';T.r.style.left=Math.round((W-1197*k)/2)+'px';
  /* chữ: cỡ hiệu dụng ≥10px ở mọi màn */
  var fs=Math.max(34,Math.round(MIN_FS*1.12/k)),fs2=Math.max(30,Math.round(MIN_FS*1.15/k));T.r.style.setProperty('--fs',fs+'px');T.r.style.setProperty('--fs2',fs2+'px')}
 /* chữ trên tấm biển không được tràn: thu cỡ vừa khung; bảng tên Trùm rộng theo tên */
 function vua(){var b=C.m==='b',el=sk(b?'b tx nm':'p tx tl'),key=C.m+'|'+el.textContent+'|'+C.lay;if(C.vua===key)return;C.vua=key;el.style.fontSize='';var R=document.createRange();R.selectNodeContents(el);
  var k=parseFloat(T.r.style.getPropertyValue('--k'))||1,hz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hz'))||1,w=R.getBoundingClientRect().width/k/hz,fs=parseFloat(getComputedStyle(el).fontSize),max=b?760:198;
  if(w>max){el.style.fontSize=(fs*max/w).toFixed(1)+'px';w=max}if(b)T.r.style.setProperty('--bw',Math.round(w+170)+'px')}
 function marks(o,G,p){/* mốc thật: tinh anh theo G.eliteMarks + phục kích 55% — đúng dữ liệu V1 (#wmarks) */
  var list=[];if(!o.isBoss&&!o.isClear&&!(G.am||G.arena)&&G.wave<10&&G.wTarget>0){var tg=Math.max(1,G.wTarget);for(var i=0;i<(G.eliteMarks||[]).length;i++){var ek=G.eliteMarks[i];list.push({p:Math.min(.95,Math.max(.05,ek/tg)),d:G.wK>=ek})}list.push({p:.55,d:!!G.ambush})}
  var key=list.map(function(m){return m.p.toFixed(3)+(m.d?1:0)}).join(',');if(C.mk===key)return;C.mk=key;
  var st=T.st;for(var i=0;i<T.mk.length;i++)st.removeChild(T.mk[i]);T.mk=[];T.ru=[];
  for(var i=0;i<list.length;i++){var m=list[i],x=51+1096*m.p,a=mk('p im mk'+(m.d?' on':' off')),b=mk('p im mk dn'+(m.d?' on':' off'));a.style.left=b.style.left=x+'px';st.appendChild(a);st.appendChild(b);T.mk.push(a,b);
   var u=mk('p im ru');u.style.left=x+'px';st.appendChild(u);T.ru.push(u);if(m.d&&C.mkn!=null&&C.mkn<i+1){u.classList.add('on');(function(u){setTimeout(function(){u.classList.remove('on')},1200)})(u)}}
  C.mkn=list.filter(function(m){return m.d}).length}
 window.ART2.tick=function(o,G){if(!T){T=build();if(!T)return}
  var r=T.r,boss=!!o.isBoss,m=boss?'b':'p';if(C.m!==m){C.m=m;r.dataset.m=m}
  if(!C.ro){C.ro=1;var h5=document.getElementById('hb5');try{new ResizeObserver(function(){C.lay=''}).observe(h5.parentNode)}catch(e){}addEventListener('resize',function(){C.lay=''})}
 if(C.lay===undefined||C.lay==='')layout();
  var p=Math.max(0,Math.min(1,o.ratio||0)),pw=Math.round(p*1000)/10;
  if(!boss){
   /* hoạt ảnh xong ải, cùng nhịp hv5Tick: 0–0,35 lửa chạy hết ống; 0,35–0,62 nhảy vào ấn; ấn nhói tới 0,9 */
   var an=(typeof HV5!=='undefined'&&HV5.an)||null,e=an?G.t-an.t0:9,AN=an&&e>=0;
   if(AN&&e<.35){var z=e/.35;p=an.from+(1-an.from)*(1-(1-z)*(1-z));pw=Math.round(p*1000)/10}
   var lit=!!o.isClear&&(!AN||e>=.62);if(C.lit!==lit){C.lit=lit;r.classList.toggle('lit',lit)}
   var nh=AN&&e>=.62&&e<.9?(1+.16*Math.sin(Math.PI*(e-.62)/.28)).toFixed(3):'1';if(C.nh!==nh){C.nh=nh;r.style.setProperty('--an',nh)}
   var f=sk('p im fl'),cl='inset(0 '+(100-pw)+'% 0 0)';if(C.fl!==cl){C.fl=cl;f.style.clipPath=cl}
   var fm=sk('p im fm'),show=(!o.isClear&&o.center!=null)||(AN&&e<.62),X=51+1096*p,Y=124,sc=1;
   if(AN&&e>=.35&&e<.62){var w=(e-.35)/.27;X=1147-20*w;Y=124+30*w-70*Math.sin(Math.PI*w);sc=1-.5*w}
   var fk=show?X.toFixed(1)+'|'+Y.toFixed(1):'-';if(C.fm!==fk){C.fm=fk;fm.style.display=show?'':'none';fm.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px) scale('+sc.toFixed(2)+')'}
   setTxt('tl',sk('p tx tl'),o.label||'');setTxt('pc',sk('p tx pc'),o.pct||'');setTxt('ct',sk('p tx ct'),(o.center||'').replace(/^Đã diệt đủ /,''));
   var bm=(!o.boss&&/xuất hiện|giáng lâm/.test(o.center||''))?'1':'0';if(C.bm!==bm){C.bm=bm;r.dataset.bm=bm}
   vua();marks(o,G,p)
  }else{
   var f=sk('b im fl'),g=sk('b im gh');var cl='inset(0 '+(100-pw)+'% 0 0)';if(C.bf!==cl){C.bf=cl;f.style.clipPath=cl}
   var gv=(typeof HV5!=='undefined'&&HV5.g)?Math.round(Math.max(p,HV5.g.v)*1000)/10:pw,cg='inset(0 '+(100-gv)+'% 0 0)';if(C.bg!==cg){C.bg=cg;g.style.clipPath=cg}
   setTxt('nm',sk('b tx nm'),o.label||'');setTxt('bpc',sk('b tx pc'),o.pct||'');setTxt('bct',sk('b tx ct'),o.center||'');
   vua();var rc=T.q.rc,src=(typeof HV5!=='undefined'&&HV5.E&&HV5.E.c.rc)||'';if(C.rc!==src){C.rc=src;if(src)rc.src=src;else rc.removeAttribute('src')}
  }
 }
})();
