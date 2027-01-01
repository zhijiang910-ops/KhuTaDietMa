# Sơ đồ 6 dáng đánh thường của Ngộ Không (que + gậy đúng dài, đúng góc) để ChatGPT vẽ theo.
# Xám = thân đầu, xanh dương = tay/chân GẦN, cam = tay/chân XA, đỏ = gậy (dài bằng nhau ở cả sáu ô).
from PIL import Image,ImageDraw,ImageFont
import math
W,H=1536,1024;im=Image.new('RGB',(W*2,H*2),'white');d=ImageDraw.Draw(im);F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s*2)
GAN,XA,THAN,GAY=(30,90,220),(240,130,20),(70,70,75),(200,20,20)
DAI=330;DAT=455
# đầu, cổ, hông, khuỷu/tay gần, khuỷu/tay xa, gối/chân gần, gối/chân xa, góc gậy (độ, 0 = ngang phải, dương = mũi chúc xuống), tỉ lệ gậy nằm sau tay gần
P=[
('1 LẤY ĐÀ BỔ',dict(dau=(296,212),co=(286,268),hong=(280,345),kg=(234,232),tg=(256,160),kx=(352,222),tx=(317,139),gg=(256,395),cg=(224,DAT),gx=(326,398),cx=(346,DAT),truoc=96)),
('2 BỔ XUỐNG',dict(dau=(262,222),co=(240,275),hong=(208,350),kg=(262,318),tg=(296,344),kx=(300,290),tx=(348,366),gg=(160,395),cg=(112,DAT),gx=(272,390),cx=(282,DAT),truoc=180)),
('3 RÚT VỀ HÔNG',dict(dau=(232,212),co=(226,268),hong=(216,350),kg=(150,300),tg=(170,344),kx=(276,310),tx=(262,338),gg=(168,398),cg=(140,DAT),gx=(278,395),cx=(300,DAT),truoc=205)),
('4 ĐÂM THẲNG',dict(dau=(246,232),co=(222,282),hong=(178,352),kg=(196,322),tg=(248,318),kx=(282,300),tx=(334,314),gg=(128,398),cg=(66,DAT),gx=(252,392),cx=(262,DAT),truoc=236)),
('5 NHẢY VUNG CAO',dict(dau=(292,182),co=(280,236),hong=(262,312),kg=(234,196),tg=(262,122),kx=(346,190),tx=(320,104),gg=(316,345),cg=(252,385),gx=(212,352),cx=(170,392),truoc=108)),
('6 ĐẬP XUỐNG ĐẤT',dict(dau=(230,266),co=(208,314),hong=(168,378),kg=(226,366),tg=(262,392),kx=(276,340),tx=(316,412),gg=(128,DAT-8),cg=(72,DAT),gx=(246,398),cx=(232,DAT),truoc=200)),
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
    g,x=q['tg'],q['tx'];a=math.atan2(x[1]-g[1],x[0]-g[0]);
    if x[0]<g[0]:a=math.atan2(g[1]-x[1],g[0]-x[0])
    t=p['truoc'];c,s=math.cos(a),math.sin(a);m=(g[0]+c*t,g[1]+s*t);n=(m[0]-c*DAI,m[1]-s*DAI);L(n,m,GAY,13);O(m,10,(190,150,50));O(n,10,(190,150,50))
    for e in (m,n):
        if not(ox+12<e[0]<ox+500 and oy+30<e[1]<oy+500):print('ra ngoài',ten,[round(v) for v in (e[0]-ox,e[1]-oy)])
    L(q['co'],q['kg'],GAN,17);L(q['kg'],q['tg'],GAN,17);O(q['tg'],14,GAN);O(q['tx'],13,XA)
    d.text((2*(ox+14),2*(oy+10)),ten,fill='black',font=F(20))
im.resize((W,H),Image.LANCZOS).save('nguon/ngo_khong/03_SO_DO_DANH.png')
