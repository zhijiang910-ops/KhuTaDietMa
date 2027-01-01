# Khung ảnh đại diện mẫu A (nửa trên khung.png, ChatGPT; nằm cao hơn mẫu B đúng 511px nên dời xuống rồi dùng chung toạ độ): vòng + bảng son + dây đỏ + ổ cấp (ka_vong) tách khỏi bảng tên (ka_giua lát giữa, ka_dau đầu phải). Ruột EXP xanh ngọc từ bon_ruot.
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage as N
a=np.array(Image.open('nguon/phuc_ma_v8/goc/khung_avatar/khung.png').convert('RGB')).astype(float);_g=a;a=np.zeros_like(a);a[511:1011]=_g[:500];m=a.max(-1);R='game/assets_v2/ttl/khung/';import os;os.makedirs(R,exist_ok=True)
yy,xx=np.mgrid[:1024,:1536];CX,CY,RI,RO=282,768.5,140.5,177  # khớp đường tròn, sai số <2px
def mem(x):return np.array(Image.fromarray((x*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7)))
def luu(al,x0,y0,x1,y1,ten,src=a):Image.fromarray(np.dstack([src,al])[y0:y1,x0:x1].clip(0,255).astype('uint8')).save(R+ten,quality=93,method=6)
if __name__=='__main__':
    d=np.hypot(xx-CX,yy-CY)
    sang=(m>26)&(yy>548)&(yy<980)
    may=Image.new('L',(1536,1024),0);D=ImageDraw.Draw(may);D.rectangle((112,548,447,660),fill=255);D.rectangle((112,655,443,746),fill=255);D.polygon([(443,700),(462,712),(462,746),(443,746)],fill=255);D.rectangle((50,736,170,870),fill=255);D.rectangle((395,736,512,790),fill=255);D.rectangle((395,790,486,806),fill=255);D.polygon([(222,905),(248,886),(320,886),(348,905),(348,955),(322,978),(246,978),(222,955)],fill=255)
    trong=(d<RO+1)|(np.array(may)>0);v=(sang&trong)|((d>RI)&(d<RO-2)&(yy>655))
    v=N.binary_closing(v,iterations=3);l,n=N.label(v);z=N.sum(v,l,range(1,n+1));v=l==1+np.argmax(z)
    cap=(abs(xx-284)<59)&(abs(yy-931)<41)&(abs(xx-284)+abs(yy-931)<74);long_=(d<RI-3)&~N.binary_dilation((m>26)&trong,iterations=2)&~cap
    v=(N.binary_fill_holes(v)|cap)&~long_;v=N.binary_dilation(v,iterations=1)
    luu(mem(v),40,546,524,982,'ka_vong.webp')
    # bảng: lát giữa sạch + đầu phải
    b=a.copy();fg=N.binary_closing(m>9,iterations=4);fg&=(yy>648)&(yy<884);l,n=N.label(fg);fg=l==l[740,900];fg=N.binary_fill_holes(fg)
    for y0,y1 in((690,791),(803,843)):b[y0:y1,520:1346]=np.array([15,14,15])
    # nẹp gốc hơi dốc và đổi dày mỏng: lát giữa = nửa phải + gương của nó, nên mọi mép nối đều trùng cột x=1290 với ka_dau
    al=mem(fg);g=np.dstack([b,al])[648:884,1050:1290];g=np.hstack([g[:,::-1],g]);Image.fromarray(g.clip(0,255).astype('uint8')).save(R+'ka_giua.webp',quality=93,method=6)
    luu(mem(fg),1290,648,1488,884,'ka_dau.webp',b)
    r=np.array(Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/bon_ruot.png').convert('RGB').crop((32,76,1504,227)).resize((840,86),Image.LANCZOS)).astype(float).max(-1)/255.;r=r**.75
    Image.fromarray(np.dstack([r*96,r*226,r*178]).astype('uint8')).save(R+'ka_exp.webp',quality=92)
