# V5.3: tách ký tự phù văn khỏi lát L/R của dải Phù Văn V5 (giữ nguyên asset, chỉ tách lớp).
# Ra: v5_notice_banner_<v>_<L|R>_clean_<1x|2x>.webp (nền không ký tự) + v5_notice_rune_<v>_<L|R>_<1x|2x>.webp (ký tự, alpha theo độ lệch so với nền).
import sys,os
from PIL import Image
import numpy as np
D=sys.argv[1] if len(sys.argv)>1 else 'game/assets/ui/hud_v5'
for v in ['brass_guide','cinnabar_warn','jade_clear']:
  for res,k in (('2x',1),('1x',.5)):
    M=np.array(Image.open(f'{D}/v5_notice_banner_{v}_M_{res}.webp').convert('RGBA')).astype(float)
    for s in 'LR':
      a=np.array(Image.open(f'{D}/v5_notice_banner_{v}_{s}_{res}.webp').convert('RGBA')).astype(float)
      H,W=a.shape[:2]
      c0,c1=(int(round(100*k)),int(round(152*k))) if s=='L' else (int(round(20*k)),int(round(72*k)))
      ref=M[:,int(10*k):int(10*k)+1,:]
      box=a[:,c0:c1]
      d=np.abs(box[:,:,:3]-ref[:,:,:3]).max(2)
      d[d<6]=0
      r0,r1=int(round(7*k)),int(round(53*k));d[:r0]=0;d[r1:]=0
      ys,xs=np.nonzero(d)
      # màu đậm nhất của nét = màu ký tự gốc
      i=np.argmax(d);C=box.reshape(-1,4)[i,:3]
      den=np.maximum(np.abs(C-ref[:,0,:3]).max(1),1)[:,None]
      al=np.clip(d/den,0,1)
      rune=np.zeros((H,c1-c0,4));rune[...,:3]=C;rune[...,3]=al*255
      x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
      Image.fromarray(rune[y0:y1,x0:x1].round().astype('uint8')).save(f'{D}/v5_notice_rune_{v}_{s}_{res}.webp',lossless=True,exact=True)
      clean=a.copy()
      # thay vùng ký tự bằng dải giữa tương ứng (nền dải giống hệt M)
      f0,f1=(int(round(74*k)),W) if s=='L' else (0,int(round(98*k)))
      for x in range(f0,f1):clean[:,x]=M[:,(x-f0+int(20*k))%M.shape[1]]
      Image.fromarray(clean.round().astype('uint8')).save(f'{D}/v5_notice_banner_{v}_{s}_clean_{res}.webp',lossless=True,exact=True)
      print(v,s,res,'rune',(x1-x0,y1-y0),'max alpha',al.max().round(2))
