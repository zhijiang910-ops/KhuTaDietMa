# Sơ đồ hiệu ứng Lướt Phục Ma Bộ: 6 khung, người thật lấy từ atlas, không vẽ mảng chỉ dẫn (Gemini chép luôn mảng thô). Ra 69_SO_DO_LUOT.png
import json,os
from PIL import Image,ImageDraw,ImageFilter
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';s=open(R+'game/view/hero_pm_data.js').read();D=json.loads(s[s.index('{'):s.rindex('}')+1]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
o=Image.new('RGB',(1536,1024),(0,0,0));K=1.02
# (người x, vệt từ x, tới x, bề dày, sáng)
F=[(135,95,160,34,1),(250,110,275,120,1),(365,120,395,140,1),(365,215,385,110,.75),(365,290,370,70,.4),(365,0,0,0,0)]
for i,(px,a,b,w,l) in enumerate(F):
  X,Y=i%3*512,i//3*512;dat=Y+400;g=Image.new('RGB',(512,512),(0,0,0));d=ImageDraw.Draw(g)
  o.paste(g,(X,Y));r=D['f'][D['an']['run']['f'][0]] if i<3 else D['f'][D['an']['run_stop']['f'][0]];im=A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]));im=im.resize((round(r[2]*K),round(r[3]*K)),Image.LANCZOS);o.paste(im,(round(X+px+r[4]*K),round(dat+r[5]*K)),im)
o.save(R+'nguon/phuc_ma_v8/goi_gpt/69_SO_DO_LUOT.png')
