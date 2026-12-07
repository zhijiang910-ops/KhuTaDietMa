#!/usr/bin/env python3
"""Đổi asset HUD V2 (gói ChatGPT) sang webp lossless -> game/assets/ui/hud_v2/.
Dùng: python3 -I cong_cu/claude/hud_v2_build.py <thư mục hud_asset_v2_baseline_claude> <game/assets/ui/hud_v2>"""
import sys,os
from PIL import Image
src,dst=sys.argv[1],sys.argv[2];os.makedirs(dst,exist_ok=True)
P=lambda *a:os.path.join(src,'png',*a)
A1,A2,A3,A4='01_phu_an_tran_ta','02_phu_van_diem_sang_hoan_thanh','03_ngoc_gian_tru_ta','04_tien_te_moc_the_tinh'
L=[]
for n in ['phap_an_dau_trai','phap_an_dau_phai','than_ong_giua_tile']:L+= [(A1,n+'_1x',n+'_1x'),(A1,n+'_2x',n+'_2x')]
L+=[(A1,'ranh_ngoc_den_tile_2x','bed_2x'),(A1,'ghim_canh_bao_tinh_anh_2x','ghim_elite_2x')]
for c in ['vang','xanh','do']:
  L+=[(A1,'loi_tien_do_%s_tile_48x23_1x'%c,'core_%s_1x'%c),(A1,'loi_tien_do_%s_tile_96x46_2x'%c,'core_%s_2x'%c),
      (A2,'phu_van_sang_%s_tile_288x23_1x'%c,'rune_%s_1x'%c),(A2,'phu_van_sang_%s_tile_576x46_2x'%c,'rune_%s_2x'%c),
      (A2,'diem_sang_dau_thanh_%s_1x'%c,'tip_%s_1x'%c),(A2,'diem_sang_dau_thanh_%s_2x'%c,'tip_%s_2x'%c)]
L+=[(A2,'phu_van_chim_tile_288x23_1x','rune_dim_1x'),(A2,'phu_van_chim_tile_576x46_2x','rune_dim_2x')]
for n in ['ngoc_gian_thu_gon_9slice','ngoc_gian_mo_rong_9slice','dong_nhiem_vu_dang_chay_3slice','dong_nhiem_vu_hoan_thanh_3slice']:
  L+=[(A3,n+'_1x',n.replace('_9slice','').replace('_3slice','')+'_1x'),(A3,n+'_2x',n.replace('_9slice','').replace('_3slice','')+'_2x')]
L+=[(A3,'dong_nhiem_vu_ky_ngo_3slice_2x','dong_disu_2x'),(A3,'loi_tien_do_nhiem_vu_vang_2x','qfill_vang_2x'),(A3,'loi_tien_do_nhiem_vu_xanh_2x','qfill_xanh_2x'),(A3,'diem_sang_tien_do_nhiem_vu_2x','qtip_2x'),
    (A4,'the_lenh_thanh_rong_3slice_1x','the_rong_1x'),(A4,'the_lenh_thanh_rong_3slice_2x','the_rong_2x'),(A4,'moc_sac_thanh_nghieng_2x','moc_2x')]
tot=0
for d,s,o in L:
  im=Image.open(P(d,s+'.png')).convert('RGBA');f=os.path.join(dst,o+'.webp');im.save(f,'WEBP',lossless=True,quality=100,method=6);tot+=os.path.getsize(f)
for f in os.listdir(os.path.join(src,'spritesheets')):
  if f.startswith(('ss_dong_tien_xoay','ss_dong_tien_loe','ss_linh_hoa_bay','ss_linh_hoa_loe','ss_giang_moc')):
    im=Image.open(os.path.join(src,'spritesheets',f)).convert('RGBA');o=f[3:-4]+'.webp';im.save(os.path.join(dst,o),'WEBP',lossless=True,quality=100,method=6);tot+=os.path.getsize(os.path.join(dst,o))
print(len(os.listdir(dst)),'file',tot//1024,'KB')
