# Dựng game/assets/ui/hud_v5/ từ 3 gói gốc (COMBAT HUD V5 · Bát Quái PASS 46 · Dark Wuxia).
# python3 -I hud_v5_build.py <thư mục chứa bq/ dw/ v5/> <ra>
# Mỗi ảnh: thử WebP lossless, chỉ dùng WebP khi nhỏ hơn PNG VÀ giống hệt từng pixel RGBA; không thì giữ PNG.
import sys,os,io
from PIL import Image
SRC,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT,exist_ok=True)
V='v5/COMBAT_HUD_MASTER_V5/'
L=[]  # (đường gốc, tên ra)
for n in ['bagua_left_thaicuc','bagua_left_thaicuc_lit','bagua_right_sac_dim','bagua_right_sac_lit']:L.append(('bq/1_an_bat_quai_2_dau/'+n+'_1x.png','bq_'+n))
for n in ['tbar_bq_mid','tbar_bq_mid_lit']:L.append(('bq/2_mang_dong_co_3slice/'+n+'_1x.png','bq_'+n))
for k in ['solid','hollow','lit']:
 for p in ['left','mid','right']:L.append(('bq/2_mang_dong_co_3slice/wbar_bq_%s_%s_1x.png'%(k,p),'bq_wbar_%s_%s'%(k,p)))
for f in ['f1','f2']:L.append(('bq/3_ngon_lua_linh_hoa/wflame_%s_1x.png'%f,'bq_wflame_'+f))
for p in ['left','mid','right']:L.append(('dw/3_tach_3slice_co_gian_moi_man_hinh/tbar_%s.png'%p,'dw_tbar_'+p))
for k in ['solid','hollow']:
 for p in ['left','mid','right']:L.append(('dw/3_tach_3slice_co_gian_moi_man_hinh/wbar_%s_%s.png'%(k,p),'dw_wbar_%s_%s'%(k,p)))
V5=['02_notice/notice_banner_cinnabar_warn','02_notice/notice_banner_brass_guide','02_notice/notice_banner_jade_clear','02_notice/sub_timer_frame_3slice','02_notice/sub_timer_fill_amber',
 '03_hp_mp/hp_frame_3slice','03_hp_mp/mp_frame_3slice','03_hp_mp/hp_fill_blood_jade','03_hp_mp/mp_fill_spirit_jade','03_hp_mp/orb_huyet_chau','03_hp_mp/orb_linh_chau',
 '03_hp_mp/overlay_hp_damage_trail','03_hp_mp/overlay_hp_heal','03_hp_mp/overlay_hp_critical_rim','03_hp_mp/overlay_hp_shield_gold','03_hp_mp/overlay_mp_insufficient',
 '04_currency/currency_frame_combat_3slice','04_currency/icon_dong_te','04_currency/icon_linh_hon',
 '05_divine_rage/divine_avatar_frame','05_divine_rage/divine_rage_track_empty','05_divine_rage/divine_rage_ring_texture','05_divine_rage/divine_rage_full_rim','05_divine_rage/divine_rage_ready_glow',
 '06_character_exp/char_avatar_frame','06_character_exp/exp_bar_frame_3slice','06_character_exp/exp_bar_fill_bronze_gold',
 '07_quest_panel/quest_panel_9slice','08_controls/btn_pause']
for p in V5:
 g,n=p.split('/')
 for d in ['1x','2x']:L.append((V+g+'/'+d+'/'+n+'.png','v5_'+n+'_'+d))
tot=[0,0]
for s,n in L:
 im=Image.open(os.path.join(SRC,s)).convert('RGBA');raw=open(os.path.join(SRC,s),'rb').read()
 b=io.BytesIO();im.save(b,'WEBP',lossless=True,quality=100,method=6);w=b.getvalue()
 same=list(Image.open(io.BytesIO(w)).convert('RGBA').getdata())==list(im.getdata())
 # pixel trong suốt hoàn toàn: so cả RGB nên có thể khác do WebP bỏ màu dưới alpha=0 -> so lại theo alpha>0
 if not same:
  A=im.getdata();B=Image.open(io.BytesIO(w)).convert('RGBA').getdata()
  same=all(a==b or (a[3]==0 and b[3]==0) for a,b in zip(A,B))
 if same and len(w)<len(raw):open(os.path.join(OUT,n+'.webp'),'wb').write(w);fn=n+'.webp';sz=len(w)
 else:open(os.path.join(OUT,n+'.png'),'wb').write(raw);fn=n+'.png';sz=len(raw)
 tot[0]+=len(raw);tot[1]+=sz;print(fn,im.size,len(raw),'->',sz,'giống' if same else 'KHÁC')
# 3-slice V5: tách thành _L/_M/_R (đỡ phụ thuộc border-image trên Safari); inset theo manifest @1x
SL={'02_notice/notice_banner_cinnabar_warn':86,'02_notice/notice_banner_brass_guide':86,'02_notice/notice_banner_jade_clear':86,'02_notice/sub_timer_frame_3slice':10,
 '03_hp_mp/hp_frame_3slice':18,'03_hp_mp/mp_frame_3slice':18,'04_currency/currency_frame_combat_3slice':14,'06_character_exp/exp_bar_frame_3slice':8}
for p,ins in SL.items():
 g,n=p.split('/')
 for d,k in [('1x',1),('2x',2)]:
  im=Image.open(os.path.join(SRC,V+g+'/'+d+'/'+n+'.png')).convert('RGBA');W,H=im.size;c=ins*k
  for tag,box in [('L',(0,0,c,H)),('M',(c,0,W-c,H)),('R',(W-c,0,W,H))]:
   pc=im.crop(box);b=io.BytesIO();pc.save(b,'WEBP',lossless=True,quality=100,method=6);fn='v5_%s_%s_%s.webp'%(n,tag,d);open(os.path.join(OUT,fn),'wb').write(b.getvalue());tot[1]+=len(b.getvalue())
  for ext in ('.webp','.png'):
   f=os.path.join(OUT,'v5_%s_%s%s'%(n,d,ext))
   if os.path.exists(f):tot[1]-=os.path.getsize(f);os.remove(f)
print('tổng',tot)
