# Bảng ảnh từ các khung THẬT đã ghi (không vẽ lại). python3 -I contact.py <thư mục khung> <ra.jpg> <pre giây> <ts,ts,...> <crop|full> <tiêu đề>
import sys,os
from PIL import Image,ImageDraw,ImageFont
d,out,pre,ts,mode,title=sys.argv[1:7];pre=float(pre);ts=[float(x) for x in ts.split(',') if x]
fs=sorted(f for f in os.listdir(d) if f.endswith('.jpg'));n=len(fs)
FN=None
for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/dejavu/DejaVuSans.ttf'):
    if os.path.exists(f):FN=ImageFont.truetype(f,14);break
tiles=[]
for t in ts:
    i=min(n-1,max(0,round((t+pre)*60)));im=Image.open(os.path.join(d,fs[i])).convert('RGB')
    if mode=='tight':im=im.crop((320,180,960,540))
    elif mode=='wide':im=im.crop((200,110,1080,610)).resize((640,364))
    else:im=im.resize((640,360))
    dr=ImageDraw.Draw(im);dr.rectangle((0,im.height-22,170,im.height),fill=(0,0,0));dr.text((6,im.height-19),f't = {t:.2f} s  (khung {i})',fill=(255,255,255),font=FN)
    tiles.append(im)
cols=3;rows=(len(tiles)+cols-1)//cols;th=tiles[0].height
S=Image.new('RGB',(640*cols,th*rows+30),(20,20,24));dr=ImageDraw.Draw(S);dr.text((8,6),title,fill=(255,255,255),font=FN)
for k,im in enumerate(tiles):S.paste(im,((k%cols)*640,30+(k//cols)*th))
S.save(out,quality=88)
