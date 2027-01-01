# Sơ đồ bảng 3: thổi lông bốn nhịp, cưỡi mây, chỉ trời. Gậy đi qua tay gần theo góc 'goc' (độ, dương = mũi chúc xuống); tay xa thả tự do.
# Xám = thân đầu, xanh dương = tay/chân GẦN, cam = tay/chân XA, đỏ = gậy (dài bằng nhau ở cả sáu ô).
from PIL import Image,ImageDraw,ImageFont
import math
W,H=1536,1024;im=Image.new('RGB',(W*2,H*2),'white');d=ImageDraw.Draw(im);F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s*2)
GAN,XA,THAN,GAY=(30,90,220),(240,130,20),(70,70,75),(200,20,20)
DAI=330;DAT=455
# đầu, cổ, hông, khuỷu/tay gần, khuỷu/tay xa, gối/chân gần, gối/chân xa, góc gậy (độ, 0 = ngang phải, dương = mũi chúc xuống), tỉ lệ gậy nằm sau tay gần
R=dict(kg=(190,292),tg=(150,304),gg=(206,396),cg=(184,DAT),gx=(278,396),cx=(300,DAT),goc=-90,truoc=176)
P=[
('1 NHỔ LÔNG',dict(dau=(260,210),co=(244,262),hong=(232,346),kx=(322,300),tx=(300,244),**R)),
('2 HÍT HƠI',dict(dau=(246,202),co=(236,256),hong=(232,344),kx=(300,304),tx=(326,226),**R)),
('3 THỔI MẠNH',dict(dau=(290,222),co=(262,270),hong=(234,346),kx=(326,306),tx=(384,252),**R)),
('4 THU TAY',dict(dau=(262,208),co=(246,260),hong=(232,344),kx=(300,312),tx=(340,304),**R)),
('5 CƯỠI MÂY',dict(dau=(310,246),co=(280,294),hong=(246,368),kg=(220,318),tg=(200,366),kx=(344,300),tx=(406,282),gg=(210,412),cg=(172,DAT),gx=(316,392),cx=(344,DAT),goc=22,truoc=150)),
('6 CHỈ TRỜI GỌI GẬY',dict(dau=(258,214),co=(244,264),hong=(232,346),kx=(330,222),tx=(350,122),**R)),
]
def L(a,b,c,w):d.line([tuple(2*v for v in a),tuple(2*v for v in b)],fill=c,width=w*2)
def O(p,r,c,vien=None):d.ellipse([2*(p[0]-r),2*(p[1]-r),2*(p[0]+r),2*(p[1]+r)],fill=c,outline=vien,width=6)
for i,(ten,p) in enumerate(P):
    ox,oy=(i%3)*512,(i//3)*512;q={k:((v[0]+ox,v[1]+oy) if isinstance(v,tuple) else v) for k,v in p.items()}
    d.rectangle([2*ox,2*oy,2*(ox+512),2*(oy+512)],outline=(170,170,170),width=4);L((ox+20,oy+DAT+6),(ox+492,oy+DAT+6),(190,190,190),3)
    L(q['hong'],q['gx'],XA,18);L(q['gx'],q['cx'],XA,18);L(q['cx'],(q['cx'][0]+26,q['cx'][1]),XA,16)
    L(q['co'],q['kx'],XA,15);L(q['kx'],q['tx'],XA,15)
    L(q['co'],q['hong'],THAN,46);O(q['hong'],26,THAN);O(q['dau'],50,(215,190,150),THAN);d.polygon([(2*(q['dau'][0]+46),2*(q['dau'][1]-10)),(2*(q['dau'][0]+66),2*(q['dau'][1]+4)),(2*(q['dau'][0]+46),2*(q['dau'][1]+16))],fill=THAN)
    L(q['hong'],q['gg'],GAN,20);L(q['gg'],q['cg'],GAN,20);L(q['cg'],(q['cg'][0]+28,q['cg'][1]),GAN,18)
    # gậy đi qua đúng hai bàn tay
    g,x=q['tg'],q['tx'];a=math.radians(p['goc'])
    t=p['truoc'];c,s=math.cos(a),math.sin(a);m=(g[0]+c*t,g[1]+s*t);n=(m[0]-c*DAI,m[1]-s*DAI);L(n,m,GAY,13);O(m,10,(190,150,50));O(n,10,(190,150,50))
    for e in (m,n):
        if not(ox+12<e[0]<ox+500 and oy+30<e[1]<oy+500):print('ra ngoài',ten,[round(v) for v in (e[0]-ox,e[1]-oy)])
    L(q['co'],q['kg'],GAN,17);L(q['kg'],q['tg'],GAN,17);O(q['tg'],14,GAN);O(q['tx'],13,XA)
    d.text((2*(ox+14),2*(oy+10)),ten,fill='black',font=F(20))
im.resize((W,H),Image.LANCZOS).save('nguon/ngo_khong/06_SO_DO_PHEP.png')
