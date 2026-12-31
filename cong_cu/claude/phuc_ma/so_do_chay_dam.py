# Sơ đồ chạy đấm: 6 nhịp chân chạy thật + mũi tên tay đấm -> 59 (tay xa), 60 (tay gần)
import os
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';G=R+'nguon/phuc_ma_v8/goi_gpt/'
import json
t=open(R+'game/view/hero_pm_data.js').read();D=json.loads(t[t.index('PM8_DATA=')+9:t.rindex(';')]);A=Image.open(R+'game/assets_v2/phuc_ma/atlas.webp').convert('RGBA')
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
def lay(n):
    r=D['f'][n];return A.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])),r
def ghep(ten,dam,mau,chu):
    o=Image.new('RGB',(1536,1120),(26,26,30));d=ImageDraw.Draw(o);C=512
    for i in range(6):
        im,r=lay(D['an']['run']['f'][i]);k=1.9;ox=i%3*C;oy=i//3*560;ax,ay=ox+165,oy+470
        # ghép thô ở đai: chân chạy thật + thân đấm thật, khóa đai áo chạy x=EO, đấm x=45 so với neo
        eo=[15,10,15,20,15,15][i];im=im.copy();px=im.load()
        for y in range(r[3]):
            for x in range(r[2]):
                gx,gy=r[4]+x,r[5]+y
                if gy<-92 or (gy<-60 and gx<eo-34) or (gy<-70 and gx>eo+30):px[x,y]=(0,0,0,0)
        ch=im.resize((round(r[2]*k),round(r[3]*k)),Image.LANCZOS);du,q=lay(D['an'][dam]['f'][1]);tr=du.crop((0,0,q[2],-88-q[5]));tr=tr.resize((round(tr.width*k),round(tr.height*k)),Image.LANCZOS)
        o.paste(ch,(round(ax+r[4]*k),round(ay+r[5]*k)),ch);o.paste(tr,(round(ax+(q[4]+eo-45)*k),round(ay+q[5]*k)),tr)
        d.line([(ox+20,ay+3),(ox+C-20,ay+3)],fill=(120,120,125),width=2);d.rectangle([ox,oy,ox+C-1,oy+559],outline=(90,90,95),width=2)
        d.text((ox+12,oy+500),'%d %s'%(i+1,['CHẠM GÓT','DỒN TRỌNG TÂM','ĐẠP ĐẤT','CHẠM GÓT (chân kia)','DỒN TRỌNG TÂM','ĐẠP ĐẤT'][i]),font=F,fill='white');d.text((ox+12,oy+528),chu,font=F,fill=mau)
    o.save(G+ten)
ghep('59_CHAY_DAM_TAY_XA.png','punch_left',(150,190,255),'đấm TAY XA, tay gần thủ ngực')
ghep('60_CHAY_DAM_TAY_GAN.png','punch_right',(64,224,192),'đấm TAY GẦN, tay xa thủ')
