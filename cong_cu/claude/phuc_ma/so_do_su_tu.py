"""Sơ đồ dáng 18 khung Sư Tử Đá (3 tấm 3x2, 1536x1024) để kèm prompt. Chạy: python3 so_do_su_tu.py <thư mục ra>
Đỏ = chân gần người xem, xanh = chân xa. Toạ độ trong ô 512, đất y=410."""
import sys, math
from PIL import Image, ImageDraw, ImageFont
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
G=410; DO=(225,40,40); XA=(40,95,225)
# tên: (vai, hông, đầu, trước gần, trước xa, sau gần, sau xa, ghi chú)
T={
'1_CHAY':[
 ('1 CO NGƯỜI, HỔNG ĐẤT',(270,255),(390,250),(150,232),(318,372),(296,380),(338,376),(360,366),'4 chân gom dưới bụng, KHÔNG chạm đất'),
 ('2 CHÂN SAU CHẠM',(270,250),(392,268),(146,218),(206,350),(176,338),(322,G),(350,G),'2 chân sau đạp dưới bụng, trước nhấc'),
 ('3 CHÂN SAU ĐẠP',(262,250),(372,272),(132,220),(160,350),(128,336),(452,G),(428,G),'sau duỗi thẳng ra sau, trước vươn'),
 ('4 DUỖI DÀI, HỔNG ĐẤT',(262,256),(385,256),(128,228),(140,330),(118,312),(492,348),(470,362),'duỗi hết cỡ, KHÔNG chân nào chạm đất'),
 ('5 CHÂN TRƯỚC CHẠM',(266,270),(388,248),(138,246),(214,G),(184,G),(490,322),(468,336),'trước chống đất, sau còn ở phía sau'),
 ('6 CHÂN TRƯỚC ĐẨY',(262,276),(384,246),(138,252),(338,G),(308,G),(426,362),(404,350),'trước lùi dưới bụng, sau co kéo tới'),
],
'2_DON_DANH':[
 ('1 CÀO: LẤY ĐÀ',(292,262),(408,272),(178,236),(250,108),(196,G),(430,G),(372,G),'chân GẦN giơ cao sau tai, 3 chân trụ'),
 ('2 CÀO: TÁT TRÚNG',(262,262),(388,262),(168,226),(92,306),(208,G),(428,G),(360,G),'chân GẦN vươn hết cỡ, dưới cằm'),
 ('3 CÀO: THEO ĐÀ',(250,280),(380,258),(130,272),(170,G),(228,G),(428,G),(362,G),'chân GẦN đã xuống đất, đầu cúi'),
 ('4 NỆN: DỰNG NGƯỜI',(296,172),(374,284),(216,118),(124,206),(112,168),(414,G),(350,G),'đứng 2 chân sau, thân chéo 55 độ'),
 ('5 NỆN: GIÁNG XUỐNG',(232,292),(372,250),(112,290),(134,G),(92,G),(420,G),(360,G),'2 chân trước đập đất, mông cao hơn vai'),
 ('6 NỆN: NGẨNG DẬY',(262,290),(390,272),(138,244),(216,G),(158,G),(428,G),(366,G),'4 chân trên đất, đầu đang ngẩng'),
],
'3_VO_VA_CHET':[
 ('1 VỒ: ÉP ĐẤT',(262,322),(404,292),(142,300),(182,G),(112,G),(430,G),(376,G),'ngực sát đất, mông cao, chân sau gập'),
 ('2 VỒ: BAY',(262,252),(384,272),(136,206),(122,318),(94,290),(492,370),(464,384),'4 chân rời đất, vuốt chìa, miệng há'),
 ('3 VỒ: ĐÁP',(250,284),(376,246),(128,268),(198,G),(160,G),(438,G),(470,378),'trước chịu lực, 1 chân sau còn hổng'),
 ('4 TRÚNG ĐÒN',(300,252),(412,284),(190,182),(262,G),(200,366),(440,G),(392,G),'đầu hất ngược, thân giật lùi'),
 ('5 NỨT VỠ',(270,318),(404,294),(146,300),(226,G),(128,G),(440,G),(384,G),'khuỵu, khe nứt toác, mảnh bắt đầu rời'),
 ('6 ĐỐNG ĐÁ',None,None,(170,342),0,0,0,0,'đầu còn nguyên, mắt tắt, thân là đống đá'),
]}
def chan(d,a,p,m,w,l=0):
    dx,dy=p[0]-a[0],p[1]-a[1]; q=math.hypot(dx,dy); l=max(72,q/2*1.03); assert q<=190,(a,p,q)
    h=math.sqrt(max(0,l*l-q*q/4)); mx,my=(a[0]+p[0])/2,(a[1]+p[1])/2; nx,ny=-dy/q,dx/q
    if nx<0:nx,ny=-nx,-ny
    k=(mx+nx*h,my+ny*h); d.line([a,k,p],fill=m,width=w,joint='curve')
    for z,r in((a,w//2),(k,w//2)):d.ellipse([z[0]-r,z[1]-r,z[0]+r,z[1]+r],fill=m)
    d.rounded_rectangle([p[0]-26,p[1]-15,p[0]+10,p[1]],7,fill=m)
def ve(ten,ds,ra):
    im=Image.new('RGB',(1536,1024),(236,236,236)); t=ImageDraw.Draw(im)
    for i,(n,S,H,D,tg,tx,sg,sx,gc) in enumerate(ds):
        c=Image.new('RGB',(512,512),(236,236,236)); d=ImageDraw.Draw(c)
        d.line([(0,G),(512,G)],fill=(110,110,110),width=3)
        if S:
            chan(d,(S[0]-22,S[1]),tx,XA,17); chan(d,(H[0]-18,H[1]),sx,XA,17)
            d.line([D,S],fill=(120,120,120),width=78); d.line([S,H],fill=(120,120,120),width=104)
            for z in(S,H): d.ellipse([z[0]-52,z[1]-52,z[0]+52,z[1]+52],fill=(120,120,120))
            u=(H[0]+54,H[1]-62); d.ellipse([u[0]-24,u[1]-24,u[0]+24,u[1]+24],outline=(90,90,90),width=10)
            chan(d,H,sg,DO,21); d.ellipse([D[0]-62,D[1]-62,D[0]+62,D[1]+62],fill=(95,95,95)); chan(d,S,tg,DO,21)
        else:
            d.polygon([(215,G),(250,320),(330,285),(410,315),(470,G)],fill=(130,130,130)); d.ellipse([D[0]-62,D[1]-62,D[0]+62,D[1]+62],fill=(95,95,95))
        if S: d.polygon([(D[0]-60,D[1]-12),(D[0]-82,D[1]+10),(D[0]-54,D[1]+28)],fill=(95,95,95))
        d.ellipse([D[0]-42,D[1]-18,D[0]-26,D[1]-2],fill=(255,255,255))
        k=Image.new('RGB',(512,512),(236,236,236)); k.paste(c.resize((450,450),3),(31,G-round(G*450/512))); c=k; d=ImageDraw.Draw(c); d.line([(0,G),(512,G)],fill=(110,110,110),width=3)
        d.text((12,10),n,font=F(23),fill=(20,20,20)); d.text((12,452),gc,font=F(17),fill=(20,20,20))
        d.rectangle([0,0,511,511],outline=(170,170,170)); im.paste(c,(i%3*512,i//3*512))
    im.save(f'{ra}/SU_TU_DA_so_do_{ten}.png')
for k,v in T.items(): ve(k,v,sys.argv[1])
