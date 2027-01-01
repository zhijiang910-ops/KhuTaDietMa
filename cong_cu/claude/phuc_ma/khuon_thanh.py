"""Khuôn thanh tiến độ + thanh máu/nội lực (1536x1024). Xám đồng = kim loại, xanh lá = lỗ để game tự đổ ruột."""
import sys
from PIL import Image,ImageDraw,ImageFont
K=2;i=Image.new('RGB',(1536*K,1024*K),(0,0,0));d=ImageDraw.Draw(i)
KL=(150,120,78);VI=(226,196,138);X=(0,255,0);TO=(74,58,38)
P=lambda p:[(x*K,y*K) for x,y in p]
def lat(x0,y0,x1,y1,v):return [(x0+v,y0),(x1-v,y0),(x1,y0+v),(x1,y1-v),(x1-v,y1),(x0+v,y1),(x0,y1-v),(x0,y0+v)]
def khoi(x0,y0,x1,y1,v,b=6):
  d.polygon(P(lat(x0,y0,x1,y1,v)),fill=VI);d.polygon(P(lat(x0+b,y0+b,x1-b,y1-b,v-b*.4)),fill=KL)
def lo(x0,y0,x1,y1,v=10):
  d.polygon(P(lat(x0-5,y0-5,x1+5,y1+5,v+2)),fill=TO);d.polygon(P(lat(x0,y0,x1,y1,v)),fill=X)
def dinh(x,y,r=9):d.ellipse([(x-r)*K,(y-r)*K,(x+r)*K,(y+r)*K],fill=VI);d.ellipse([(x-r+3)*K,(y-r+3)*K,(x+r-3)*K,(y+r-3)*K],fill=KL)
# 1 thanh tiến độ: ô tên | ống | hốc ấn
khoi(48,76,1440,172,26);d.ellipse([1368*K,64*K,1488*K,184*K],fill=VI);d.ellipse([1374*K,70*K,1482*K,178*K],fill=KL)
lo(74,96,396,152);lo(440,96,1352,152);dinh(418,124);d.ellipse([1383*K,79*K,1473*K,169*K],fill=TO)
# 2 máu + nội lực
khoi(48,290,1488,452,30);lo(82,310,1454,382);lo(82,402,1454,442,8);dinh(65,372);dinh(1471,372)
# 3 ấn, 4 mốc thường, 5 mốc đã qua, 6 đồng hồ
cx,cy=250,760;f=ImageFont.truetype(sys.argv[1],210*K)
for r,c in((170,VI),(160,KL),(132,TO),(124,(150,30,24))):d.ellipse([(cx-r)*K,(cy-r)*K,(cx+r)*K,(cy+r)*K],fill=c)
d.text((cx*K,cy*K),'敕',font=f,fill=(240,200,120),anchor='mm')
for x,c in((590,KL),(820,(255,200,90))):   # nêm nhỏ bám mép trên; game lật xuống cho mép dưới
  d.polygon(P([(x-90,690),(x+90,690),(x+90,725),(x,850),(x-90,725)]),fill=VI);d.polygon(P([(x-76,704),(x+76,704),(x+76,720),(x,828),(x-76,720)]),fill=c)
khoi(1000,690,1440,830,34);lo(1036,718,1404,802);[d.rectangle([(x-9)*K,640*K,(x+9)*K,692*K],fill=KL) for x in(1080,1360)]
i.resize((1536,1024),Image.LANCZOS).save('nguon/phuc_ma_v8/goi_gpt/107_KHUON_THANH.png')
