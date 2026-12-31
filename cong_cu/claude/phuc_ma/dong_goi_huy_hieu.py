"""Huy hiệu phái Phục Ma: 4 phương án (2x2 ô 627, nền xanh lá) -> game/assets/ui/phai/phucma_quyen_c.png 128². PA = phương án đang dùng. Chỉ tách nền, khử ám xanh ở mép, thu nhỏ đều."""
import os,sys,numpy as np
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';PA=1
def cat(k,S):
  a=np.array(Image.open(R+'nguon/phuc_ma_v8/vfx_qfcv/HUY_HIEU_4_phuong_an_gpt.png').convert('RGB')).astype('float32')[k//2*627:k//2*627+627,k%2*627:k%2*627+627]
  m=np.maximum(a[...,0],a[...,2]);A=1-np.clip((a[...,1]-m-12)/200,0,1);c=(a-(1-A)[...,None]*np.array([0,255,0]))/np.maximum(A,.05)[...,None];c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2]));A[A<.06]=0
  ys,xs=np.nonzero(A>.5);w=max(xs.max()-xs.min(),ys.max()-ys.min())*1.04;x=round((xs.min()+xs.max()-w)/2);y=round((ys.min()+ys.max()-w)/2);w=round(w)
  p=np.zeros((w,w,4),'float32');q=np.dstack([c.clip(0,255)*A[...,None],A*255]);Y=slice(max(0,y),min(627,y+w));X=slice(max(0,x),min(627,x+w));p[Y.start-y:Y.stop-y,X.start-x:X.stop-x]=q[Y,X]
  p=np.dstack([np.array(Image.fromarray(p[...,j]).resize((S,S),Image.LANCZOS if S>=256 else Image.BOX)) for j in range(4)]);p[...,:3]/=np.maximum(p[...,3:]/255,.01);return Image.fromarray(p.clip(0,255).astype('uint8'),'RGBA')
if __name__=='__main__':cat(PA-1,128).save(R+'game/assets/ui/phai/phucma_quyen_c.png',optimize=True)
