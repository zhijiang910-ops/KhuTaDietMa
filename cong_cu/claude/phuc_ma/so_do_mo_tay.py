# Sơ đồ mở rộng tay móc trên chính 6 dáng đang dùng -> 47_SO_DO_MO_TAY.png
import os
from PIL import Image,ImageDraw,ImageFont
R=os.path.dirname(os.path.abspath(__file__))+'/../../../nguon/phuc_ma_v8/goi_gpt/'
im=Image.open(R+'39_DANG_MOC.png').convert('RGB');d=ImageDraw.Draw(im);F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
for sh,cu,t,p,tx in [((1317,292),(1390,304),(1480,318),(1170,14),'3 TAY RA XA, NGANG BỤNG'),((305,765),(348,690),(452,722),(340,810),'4 RA XA,\nNGANG VAI'),((805,706),(817,562),(912,604),(890,690),'5 DUỖI CHÉO\n45 ĐỘ'),((1318,712),(1330,592),(1442,642),(1376,740),'6 DUỖI CHÉO\n35 ĐỘ')]:
    d.line([sh,t],fill=(255,0,200),width=12);r=36;d.ellipse([t[0]-r,t[1]-r,t[0]+r,t[1]+r],outline=(255,0,200),width=9)
    for s in(1,-1): d.line([cu[0]-24,cu[1]-24*s,cu[0]+24,cu[1]+24*s],fill=(255,30,30),width=9)
    d.multiline_text(p,tx,font=F,fill=(0,0,0))
for x,t in((140,'1 GIỮ NGUYÊN'),(650,'2 GIỮ NGUYÊN')): d.text((x,14),t,font=F,fill=(0,0,0))
im.save(R+'47_SO_DO_MO_TAY.png')
