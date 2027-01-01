# Sơ đồ bảng 2: bốn dáng chạy, thổi lông, trúng đòn. Gậy đi qua tay gần theo góc 'goc' (độ, dương = mũi chúc xuống); tay xa thả tự do.
# Xám = thân đầu, xanh dương = tay/chân GẦN, cam = tay/chân XA, đỏ = gậy (dài bằng nhau ở cả sáu ô).
from PIL import Image,ImageDraw,ImageFont
import math
W,H=1536,1024;im=Image.new('RGB',(W*2,H*2),'white');d=ImageDraw.Draw(im);F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s*2)
GAN,XA,THAN,GAY=(30,90,220),(240,130,20),(70,70,75),(200,20,20)
DAI=330;DAT=455
# đầu, cổ, hông, khuỷu/tay gần, khuỷu/tay xa, gối/chân gần, gối/chân xa, góc gậy (độ, 0 = ngang phải, dương = mũi chúc xuống), tỉ lệ gậy nằm sau tay gần
R=dict(goc=-24,truoc=150)
P=[
('1 CHẠY: CHÂN XA CHẠM ĐẤT',dict(dau=(282,222),co=(256,272),hong=(234,348),kg=(196,312),tg=(232,345),kx=(226,318),tx=(190,300),gg=(190,388),cg=(120,418),gx=(296,372),cx=(338,DAT-4),**R)),
('2 CHẠY: KÉO CHÂN GẦN LÊN',dict(dau=(282,208),co=(256,258),hong=(238,334),kg=(198,300),tg=(234,333),kx=(262,306),tx=(290,282),gg=(262,386),cg=(196,416),gx=(250,394),cx=(244,DAT),**R)),
('3 CHẠY: CHÂN GẦN CHẠM ĐẤT',dict(dau=(282,222),co=(256,272),hong=(234,348),kg=(196,312),tg=(232,345),kx=(292,312),tx=(330,284),gg=(296,372),cg=(338,DAT-4),gx=(190,388),cx=(120,418),**R)),
('4 CHẠY: KÉO CHÂN XA LÊN',dict(dau=(282,208),co=(256,258),hong=(238,334),kg=(198,300),tg=(234,333),kx=(262,306),tx=(280,296),gg=(250,394),cg=(244,DAT),gx=(262,386),cx=(196,416),**R)),
('5 THỔI LÔNG',dict(dau=(262,208),co=(244,260),hong=(232,344),kg=(190,290),tg=(150,300),kx=(300,300),tx=(338,232),gg=(206,396),cg=(184,DAT),gx=(278,396),cx=(300,DAT),goc=-90,truoc=175)),
('6 TRÚNG ĐÒN',dict(dau=(196,216),co=(206,268),hong=(246,344),kg=(226,318),tg=(270,314),kx=(252,282),tx=(312,262),gg=(226,400),cg=(186,DAT),gx=(300,392),cx=(338,DAT-10),goc=-50,truoc=190)),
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
im.resize((W,H),Image.LANCZOS).save('nguon/ngo_khong/04_SO_DO_CHAY.png')
