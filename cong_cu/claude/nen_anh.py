# Nén ảnh webp không mất nét > 60 KB của game sang chất lượng 92 (kênh trong suốt giữ nguyên). Chỉ ghi khi nhẹ đi > 25% và sai khác trung bình < 3/255. Chạy: python3 cong_cu/claude/nen_anh.py
import os,io,glob
import numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
F=[f for f in glob.glob('game/**/*.webp',recursive=True) if os.path.getsize(f)>60000 and b'VP8L' in open(f,'rb').read(64) and not any(k in f for k in ('f_east','q_nkq','vfx_v7'))]
def g(f):
    i=Image.open(f).convert('RGBA');a=np.asarray(i).astype(int);o=io.BytesIO();i.save(o,'WEBP',quality=92,method=6,alpha_quality=100);b=o.getvalue();n=os.path.getsize(f)
    c=np.asarray(Image.open(io.BytesIO(b)).convert('RGBA')).astype(int);m=a[...,3]>40;e=np.abs(a-c)[...,:3][m].mean() if m.any() else 0;ok=len(b)<n*.75 and e<3
    if ok:open(f,'wb').write(b)
    return f,n,len(b) if ok else n,round(float(e),2),ok
R=list(ThreadPoolExecutor(4).map(g,F));print(len(R),'ảnh',sum(r[1] for r in R)//1024,'KB ->',sum(r[2] for r in R)//1024,'KB; sai khác lớn nhất',max(r[3] for r in R if r[4]),'; giữ nguyên',sum(not r[4] for r in R))
