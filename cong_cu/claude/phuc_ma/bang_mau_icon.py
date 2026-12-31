"""Hai bảng tham chiếu gửi ChatGPT vẽ icon Phục Ma: python3 bang_mau_icon.py -> goi_gpt/96_MAU_NET_ICON.png (icon thật trong game), 97_MAU_3_ART_PHUC_MA.png (hình đã duyệt)"""
import os,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';N=R+'nguon/phuc_ma_v8/'
o=Image.new('RGB',(1536,1536))
for i,n in enumerate(('ms_ic_q','ms_c','ms_dash','ms_ic_ward2','ms_pas3','ms_pas4','ms_pas1','ms_f','ms_basic')):
  a=Image.open(R+'game/assets/ui/maoson/%s.webp'%n).convert('RGB').resize((500,500),3);o.paste(a,(i%3*512+6,i//3*512+6))
o.save(N+'goi_gpt/96_MAU_NET_ICON.png')
def lay(f,b,xanh=0):
  a=Image.open(N+f).convert('RGB').crop(b)
  if xanh:
    q=np.array(a).astype('float32');g=q[...,1]-np.maximum(q[...,0],q[...,2]);k=np.clip(1-g/60,0,1)[...,None];q[...,1]=np.minimum(q[...,1],np.maximum(q[...,0],q[...,2]));a=Image.fromarray((q*k+np.array([22,20,24])*(1-k)).astype('uint8'))
  return a
W=lambda f:Image.open(N+f).size
V=[lay('goi_gpt/22_MAU_NAM_TAY.png',(330,40,1280,660)),lay('vfx_qfcv/F_ho_quyen_2_gpt.png',(724,300,1086,680)),lay('vfx_qfcv/Q_trang_hat_gpt.png',(0,0,W('vfx_qfcv/Q_trang_hat_gpt.png')[0]//3,W('vfx_qfcv/Q_trang_hat_gpt.png')[1]//2))]   # nắm tay TRẦN, không găng (găng bát quái chỉ là vũ khí tạm, chủ game nhắc nhiều lần). Chỉ 3 hình của phái (chủ game: thống nhất 3 art thôi)
o=Image.new('RGB',(1536,512),(22,20,24))
for i,a in enumerate(V):
  k=min(490/a.width,490/a.height);a=a.resize((int(a.width*k),int(a.height*k)),3);o.paste(a,(i%3*512+(512-a.width)//2,i//3*512+(512-a.height)//2))
o.save(N+'goi_gpt/97_MAU_3_ART_PHUC_MA.png')
