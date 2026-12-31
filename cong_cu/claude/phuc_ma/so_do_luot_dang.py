# Ảnh gốc cho 4 dáng Lướt: hình thật nguyên vẹn trong bo_gang, cùng cỡ người. Ra 70_DANG_LUOT_GOC.png
import os,sys;I=os.path.dirname(os.path.abspath(__file__));src=open(I+'/so_do_chay_sach.py').read();src=src[:src.index("a,bg=tach(")].replace('__file__',"I+'/x.py'");exec(src)
o=Image.new('RGB',(1536,1024),(0,255,0));k=2.05
for i,(f,n,j,z) in enumerate((('D2a_phi_cuoc',3,0,1.82*1.06),('C4_chay_b',3,2,3.05*.98),('C3_chay_a',3,0,3.05*1.01),('C6_phanh_trung_don',3,0,3.18*1.02))):
    d=tach(f,n)[0][j];a=np.array(d).astype(int);g=a[...,1]-np.maximum(a[...,0],a[...,2])>110;a[g]=(0,255,0);d=Image.fromarray(a.astype('uint8'));d=d.resize((round(d.width*k/z),round(d.height*k/z)),Image.LANCZOS)
    X,Y=i%2*768,i//2*512;o.paste(d,(X+(768-d.width)//2,Y+475-d.height))
o.save(G+'70_DANG_LUOT_GOC.png')
