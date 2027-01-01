"""Khuôn ấn bát quái (1254x1254): vành đồng bát giác, 8 quẻ Hậu thiên xanh lá để game đổ màu, chữ 敕 giữa. Ảnh mẫu = thanh mẫu A cắt riêng."""
import math
from PIL import Image,ImageDraw,ImageFont
K=2;C=627*K;i=Image.new('RGB',(1254*K,1254*K),(0,0,0));d=ImageDraw.Draw(i)
bg=lambda r:[(C+math.cos(math.radians(22.5+45*n))*r*K,C+math.sin(math.radians(22.5+45*n))*r*K) for n in range(8)]
for r,c in((600,(226,196,138)),(586,(140,104,60)),(530,(70,50,32)),(518,(200,160,100)),(500,(90,24,20))):d.polygon(bg(r),fill=c)
def vach(r,hl,day,lien,th,c):
    for a,b in(((-hl,hl),) if lien else ((-hl,-16),(16,hl))):
        d.polygon([(C+(math.cos(th)*u+math.sin(th)*v)*K,C+(math.sin(th)*u-math.cos(th)*v)*K) for u,v in((a,r-day),(b,r-day),(b,r+day),(a,r+day))],fill=c)
for n,q in enumerate(('101','000','110','111','010','001','100','011')):   # Ly Khôn Đoài Càn Khảm Cấn Chấn Tốn, thuận kim đồng hồ từ trên
    for k,l in enumerate(q):
        for e,c in((7,(40,12,10)),(0,(0,255,0))):vach(280+k*66,104+k*24+e,20+e,l=='1',math.radians(45*n),c)
d.ellipse([C-212*K,C-212*K,C+212*K,C+212*K],fill=(200,160,100));d.ellipse([C-198*K,C-198*K,C+198*K,C+198*K],fill=(100,26,22))
d.text((C,C),'敕',font=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',270*K),fill=(226,180,100),anchor='mm')
i.resize((1254,1254),Image.LANCZOS).save('nguon/phuc_ma_v8/goi_gpt/113_KHUON_AN.png')
Image.open('nguon/phuc_ma_v8/goc/thanh_tien_do/mau_A_B_lan2.png').convert('RGB').crop((0,40,1536,430)).save('nguon/phuc_ma_v8/goi_gpt/114_MAU_THANH_A.png')
