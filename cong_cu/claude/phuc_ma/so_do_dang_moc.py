# Sơ đồ 6 dáng đấm móc có hạ tấn lấy đà (chủ game 31/12). Tay đấm = xanh ngọc, tay thủ = xám
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KhuTaDietMa/';N=512;F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19)
W=Image.new('RGB',(N*3,(N+40)*2),(24,24,28));Y0=470
# đầu(x,y) cổ hông | gối/chân sau, gối/chân trước | khuỷu/nắm tay đấm | khuỷu/nắm tay thủ
K=[('1 HẠ TẤN, tay đấm thả xuống',(262,205),(250,272),(232,372),(176,398),(160,Y0),(312,396),(306,Y0),(292,330),(300,392),(196,322),(232,268)),
('2 THẤP NHẤT, nắm đấm ngang gối',(290,262),(268,322),(220,404),(158,404),(158,Y0),(318,404),(306,Y0),(312,384),(342,430),(214,360),(258,318)),
('3 ĐẠP CHÂN BẬT, tay qua bụng',(276,218),(262,286),(236,376),(180,410),(160,Y0),(306,404),(306,Y0),(312,346),(366,318),(200,326),(222,270)),
('4 VỌT LÊN, tay ngang mặt',(258,166),(254,236),(246,340),(206,404),(170,462),(292,398),(306,464),(318,268),(346,186),(190,282),(202,346)),
('5 ĐỈNH, tay duỗi thẳng, chân rời đất',(238,150),(244,222),(250,322),(214,392),(188,448),(306,352),(292,424),(290,158),(306,62),(182,262),(170,330)),
('6 ĐÁP ĐẤT, tay vẫn giơ cao',(242,172),(246,244),(242,346),(190,400),(160,Y0),(296,396),(306,Y0),(294,184),(308,88),(188,290),(186,352))]
for i,(t,h,n,p,g1,c1,g2,c2,e1,f1,e2,f2) in enumerate(K):
  C=Image.new('RGB',(N,N),(24,24,28));d=ImageDraw.Draw(C);d.line((20,Y0+14,492,Y0+14),fill=(90,88,84),width=3)
  def L(a,col,w):
    d.line(a,fill=col,width=w,joint='curve')
    for q in a:d.ellipse((q[0]-w/2,q[1]-w/2,q[0]+w/2,q[1]+w/2),fill=col)
  sh=(n[0]+16,n[1]+4)
  L([sh,e1,f1],(63,200,176),26);d.ellipse((f1[0]-31,f1[1]-29,f1[0]+31,f1[1]+29),fill=(63,224,192))
  L([p,g2,c2],(150,92,66),32);L([n,p],(178,112,78),58);L([p,g1,c1],(196,126,88),32)
  for c in(c1,c2):d.ellipse((c[0]-22,c[1]-10,c[0]+34,c[1]+12),fill=(120,76,54))
  d.ellipse((h[0]-52,h[1]-50,h[0]+52,h[1]+50),fill=(226,186,150));d.polygon([(h[0]+50,h[1]-6),(h[0]+66,h[1]+6),(h[0]+50,h[1]+16)],fill=(226,186,150))
  L([(n[0]-14,n[1]+6),e2,f2],(105,108,120),26);d.ellipse((f2[0]-29,f2[1]-27,f2[0]+29,f2[1]+27),fill=(125,128,140))
  d.ellipse((f1[0]-31,f1[1]-29,f1[0]+31,f1[1]+29),fill=(63,224,192))
  if i in(1,2,3):# hướng đi của nắm đấm
    a=f1;b=K[i+1][9];x,y=b[0]-a[0],b[1]-a[1];l=(x*x+y*y)**.5;x/=l;y/=l;s=(a[0]+x*38,a[1]+y*38);z=(a[0]+x*92,a[1]+y*92);d.line([s,z],fill=(255,255,255),width=6);d.polygon([(z[0]-y*13,z[1]+x*13),(z[0]+y*13,z[1]-x*13),(z[0]+x*24,z[1]+y*24)],fill=(255,255,255))
  d.rectangle((1,1,N-2,N-2),outline=(95,95,105),width=2);ox,oy=i%3*N,i//3*(N+40);W.paste(C,(ox,oy));ImageDraw.Draw(W).text((ox+12,oy+N+8),t,font=F,fill=(235,235,235))
W.save(R+'nguon/phuc_ma_v8/goi_gpt/35_SO_DO_DANG_MOC.png')
