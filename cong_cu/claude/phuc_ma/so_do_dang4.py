# Sơ đồ vẽ lại dáng 4 (bật lao) giữa dáng 3 và dáng 5 -> 57_SO_DO_DANG_4.png
import os
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/nguon/phuc_ma_v8/';G=R+'goi_gpt/'
a=Image.open(R+'bo_gang/D8_van_suc.png').convert('RGB');b=Image.open(G+'52_SO_DO_VAN_SUC.png').convert('RGB')
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26);C=800
o=Image.new('RGB',(C*3,C*2+20),(24,24,28));d=ImageDraw.Draw(o)
def dat(im,x,y,t,mau='white'):
    o.paste(im.resize((C-10,C-70),Image.LANCZOS),(x*C+5,y*(C+10)+5));d.text((x*C+14,y*(C+10)+C-54),t,font=F,fill=mau)
W,H=790,730
def cat(x,y):return a.crop((x,y,x+W,y+H))
s=b.crop((3,563,508,1066))
dat(cat(1690,60),0,0,'DÁNG 3 (đã xong, ngay TRƯỚC)')
dat(s,1,0,'DÁNG 4 CẦN VẼ: xanh ngọc = tay ĐẤM','#40E0C0')
dat(cat(890,900),2,0,'DÁNG 5 (đã xong, ngay SAU)')
dat(cat(70,900),0,1,'SAI: đấm bằng tay XA','#FF5040')
d.line([(60,C+60),(C-60,C*2-90)],fill='#FF3020',width=14);d.line([(C-60,C+60),(60,C*2-90)],fill='#FF3020',width=14)
T=['Dáng 4 nằm GIỮA dáng 3 và dáng 5:','','- nắm đấm tay GẦN vừa rời hông, đang','  phóng ngang qua bụng, khuỷu còn GẬP','- nắm đấm che một phần thân, thấy trọn','- tay XA rút về hông bên kia, gần khuất','- chân trước bước dài, thân đổ tới','- tóc và đai vừa bắt đầu hất ra sau']
for i,t in enumerate(T):d.text((C+60,C+110+i*62),t,font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',38),fill='white')
o.resize((1536,round(1536*o.height/o.width)),Image.LANCZOS).save(G+'57_SO_DO_DANG_4.png')
