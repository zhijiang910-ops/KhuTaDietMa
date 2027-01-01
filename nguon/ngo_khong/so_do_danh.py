# Sơ đồ 6 dáng đánh thường của Ngộ Không (que + gậy đúng dài, đúng góc) để ChatGPT vẽ theo.
# Chấm vàng viền đỏ = đầu gậy CẠNH TAY GẦN, theo dõi suốt sáu ô: cùng một đầu, không được tự đổi chỗ.
# Xám = thân đầu, xanh dương = tay/chân GẦN, cam = tay/chân XA, đỏ = gậy (dài bằng nhau ở cả sáu ô).
from PIL import Image,ImageDraw,ImageFont
import math
W,H=1536,1024;im=Image.new('RGB',(W*2,H*2),'white');d=ImageDraw.Draw(im);F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s*2)
GAN,XA,THAN,GAY=(30,90,220),(240,130,20),(70,70,75),(200,20,20)
DAI=330;DAT=455
# đầu, cổ, hông, khuỷu/tay gần, khuỷu/tay xa, gối/chân gần, gối/chân xa, góc gậy (độ, 0 = ngang phải, dương = mũi chúc xuống), tỉ lệ gậy nằm sau tay gần
P=[
('1 LẤY ĐÀ BỔ',dict(dau=(306,222),co=(286,276),hong=(280,350),vg=(262,280),kg=(206,232),tg=(238,142),vx=(312,280),kx=(372,214),tx=(338,110),gg=(256,398),cg=(222,DAT),gx=(326,400),cx=(348,DAT),truoc=136)),
('2 BỔ XUỐNG',dict(dau=(262,212),co=(236,268),hong=(200,346),vg=(218,278),kg=(290,312),tg=(346,382),vx=(262,284),kx=(298,352),tx=(252,345),gg=(152,394),cg=(106,DAT),gx=(266,390),cx=(278,DAT),truoc=120)),
('3 RÚT VỀ HÔNG',dict(dau=(246,214),co=(236,270),hong=(226,348),vg=(214,278),kg=(140,296),tg=(166,352),vx=(262,280),kx=(308,318),tx=(292,346),gg=(176,398),cg=(146,DAT),gx=(290,395),cx=(312,DAT),truoc=232)),
('4 ĐÂM THẲNG',dict(dau=(246,226),co=(220,280),hong=(178,352),vg=(204,290),kg=(176,346),tg=(240,324),vx=(250,290),kx=(296,300),tx=(344,318),gg=(128,398),cg=(66,DAT),gx=(252,392),cx=(262,DAT),truoc=244)),
('5 NHẢY VUNG CAO',dict(dau=(296,202),co=(276,256),hong=(258,328),vg=(252,260),kg=(194,214),tg=(226,124),vx=(302,260),kx=(362,196),tx=(326,92),gg=(312,360),cg=(248,400),gx=(208,368),cx=(166,408),truoc=136)),
('6 ĐẬP XUỐNG ĐẤT',dict(dau=(230,258),co=(204,312),hong=(168,384),vg=(188,320),kg=(262,344),tg=(322,408),vx=(230,326),kx=(272,386),tx=(224,377),gg=(128,DAT-8),cg=(72,DAT),gx=(246,404),cx=(236,DAT),truoc=146)),
]
def L(a,b,c,w):d.line([tuple(2*v for v in a),tuple(2*v for v in b)],fill=c,width=w*2)
def O(p,r,c,vien=None):d.ellipse([2*(p[0]-r),2*(p[1]-r),2*(p[0]+r),2*(p[1]+r)],fill=c,outline=vien,width=6)
for i,(ten,p) in enumerate(P):
    ox,oy=(i%3)*512,(i//3)*512;q={k:((v[0]+ox,v[1]+oy) if isinstance(v,tuple) else v) for k,v in p.items()}
    d.rectangle([2*ox,2*oy,2*(ox+512),2*(oy+512)],outline=(170,170,170),width=4);L((ox+20,oy+DAT+6),(ox+492,oy+DAT+6),(190,190,190),3)
    L(q['hong'],q['gx'],XA,18);L(q['gx'],q['cx'],XA,18);L(q['cx'],(q['cx'][0]+26,q['cx'][1]),XA,16)
    L(q['vx'],q['kx'],XA,15);O(q['vx'],12,XA);O(q['kx'],11,'white',XA);L(q['kx'],q['tx'],XA,15)
    L(q['co'],q['hong'],THAN,46);O(q['hong'],26,THAN);O(q['dau'],50,(215,190,150),THAN);d.polygon([(2*(q['dau'][0]+46),2*(q['dau'][1]-10)),(2*(q['dau'][0]+66),2*(q['dau'][1]+4)),(2*(q['dau'][0]+46),2*(q['dau'][1]+16))],fill=THAN)
    L(q['hong'],q['gg'],GAN,20);L(q['gg'],q['cg'],GAN,20);L(q['cg'],(q['cg'][0]+28,q['cg'][1]),GAN,18)
    # gậy đi qua đúng hai bàn tay
    g,x=q['tg'],q['tx'];a=math.atan2(x[1]-g[1],x[0]-g[0]);
    if x[0]<g[0]:a=math.atan2(g[1]-x[1],g[0]-x[0])
    t=p['truoc'];c,s=math.cos(a),math.sin(a);m=(g[0]+c*t,g[1]+s*t);n=(m[0]-c*DAI,m[1]-s*DAI);L(n,m,GAY,13);O(m,10,(190,150,50));O(n,10,(190,150,50));dd=m if i in(1,5) else n;O(dd,15,(255,230,0),(200,20,20))
    for e in (m,n):
        if not(ox+12<e[0]<ox+500 and oy+30<e[1]<oy+500):print('ra ngoài',ten,[round(v) for v in (e[0]-ox,e[1]-oy)])
    L(q['vg'],q['kg'],GAN,17);O(q['vg'],16,GAN);L(q['kg'],q['tg'],GAN,17);O(q['kg'],12,'white',GAN);O(q['tg'],14,GAN);O(q['tx'],13,XA)
    d.text((2*(ox+14),2*(oy+10)),ten,fill='black',font=F(20))
im.resize((W,H),Image.LANCZOS).save('nguon/ngo_khong/02_SO_DO_DANH.png')
