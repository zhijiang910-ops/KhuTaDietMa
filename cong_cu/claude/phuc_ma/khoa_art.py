"""KHÓA BA BỘ ART. python3 khoa_art.py kiem  -> mã 1 nếu file mẫu bị đổi/mất · dung -> dựng lại 3 bảng mẫu · khoa -> ghi lại dấu vân tay (CHỈ khi chủ game cho đổi mẫu)"""
import sys,os,json,hashlib
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';J=R+'nguon/khoa_art/khoa.json';Q='nguon/quai_moi/';G='game/assets_v2/'
BO={'1_nhan_vat':['nguon/phuc_ma_v8/master/MASTER_GANG.png',Q+'net_moi/cuong_thi.png'],
'2_hieu_ung':[G+'phuc_ma/'+f+'.webp' for f in('vfx_abc_don','vfx_f_ho','vfx_x_lua','vfx_luot_ho','vfx_vuot')]+[G+'quai/vfx_quai.webp'],
'3_giao_dien':[G+'hud/tb_khung.webp',G+'combat_hud/mn_khung.webp',G+'combat_hud/vanh_dai.webp',G+'hud/tb_mat_do.webp','game/assets/ui/lobby/bien3_quymon.webp']+['game/assets/ui/quyen/'+f+'.webp' for f in('qc_f','qc_q','tc_c','tc_x')]}
h=lambda f:hashlib.sha256(open(R+f,'rb').read()).hexdigest() if os.path.exists(R+f) else 'MẤT'
def dung():
  from PIL import Image
  sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from do_net import tach
  for b,L in BO.items():
    K=Image.new('RGB',(2200,1200),(128,128,128) if b[0]=='1' else (58,56,66));x=y=0;H=560 if b[0]=='1' else 330
    for f in L:
      im=tach(R+f) if b[0]=='1' else Image.open(R+f).convert('RGBA');im=im.crop(im.getbbox());k=min(H/im.height,1000/im.width);im=im.resize((round(im.width*k),round(im.height*k)),3)
      if x+im.width>2200:x=0;y+=H+15
      K.paste(im,(x,y),im);x+=im.width+20
    K.crop((0,0,2200,min(1200,y+H))).save(R+f'nguon/khoa_art/MAU_BO_{b}.png')
c=sys.argv[1]
if c=='dung':dung()
elif c=='khoa':
  cu=json.load(open(J)) if os.path.exists(J) else {};k={f:v for f,v in cu.items() if f.startswith(Q+'net_moi/') and os.path.exists(R+f)};json.dump({**k,**{f:h(f) for L in BO.values() for f in L}},open(J,'w'),indent=1)
elif c=='duyet': # duyet <ten>: CHỈ chạy khi chủ game đã nói chốt con đó; net_moi/<ten>.png thành mẫu khóa
  f=Q+'net_moi/'+sys.argv[2]+'.png';d=json.load(open(J));assert h(f)!='MẤT',f;assert f not in d,'đã khóa, muốn đổi phải có lệnh chủ game';d[f]=h(f);json.dump(d,open(J,'w'),indent=1);print('ĐÃ KHÓA',f)
else:
  CO=dict(main=105,cuong_thi=66,ke_dat_xac=105,thu_linh=154,hung_thi=154,thi_vuong=193) # cỡ chủ game chốt 02/01/2027, đổi phải có lệnh
  co=json.load(open(R+'nguon/khoa_art/co.json'))
  s=[f for f,v in json.load(open(J)).items() if h(f)!=v]+[f'cỡ {k} phải {v}' for k,v in CO.items() if co[k]['cao']!=v];print('MẪU BỊ ĐỔI: '+', '.join(s) if s else 'Ba bộ mẫu còn nguyên');sys.exit(bool(s))
