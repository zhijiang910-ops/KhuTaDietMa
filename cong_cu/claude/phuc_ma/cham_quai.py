"""Chấm một con quái vẽ lại, đặt cạnh main và cương thi. python3 cham_quai.py <ảnh> <tên trong co.json> <ra.png> [y_đỉnh_người y_cằm y_đế theo px ảnh gốc]
Máy chỉ đo viền, vân, số tông; hình khối và dáng PHẢI mở ảnh ra xem. Chỉ chủ game được chốt."""
import sys,json,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from do_net import tach,R
def do(i,cao=720):
    b=np.array(i.resize((int(i.width*cao/i.height),cao),3).convert('RGBA'));al=b[...,3]>250;L=cv2.cvtColor(b[...,:3],cv2.COLOR_RGB2LAB)[...,0].astype(np.float32)
    li=cv2.erode(((L>45)&al).astype(np.uint8),np.ones((7,7)))>0;v=[]
    for y in range(30,cao-20,6):
        r=np.where(al[y])[0]
        for z in((L[y,r[0]:]<48),(L[y,:r[-1]+1][::-1]<48)) if len(r) else ():v.append(int(np.argmin(z)) if not z.all() else 0)
    return dict(vien=float(np.median(v))/cao*1000,van=float(np.abs(L-cv2.GaussianBlur(L,(0,0),2))[li].mean()),dam=float(cv2.cvtColor(b[...,:3],cv2.COLOR_RGB2HSV)[...,1][li].mean()),sang=float(L[li].mean()))
M=Image.open(R+'nguon/khoa_art/master_style/1_main.png').convert('RGBA').crop((30,30,477,796));m=np.array(M);h=np.abs(m[...,:3].astype(int)-150).max(2)<4
n,l,st,_=cv2.connectedComponentsWithStats(h.astype(np.uint8),connectivity=4)
for k in range(1,n):
    x,y,w,g,A=st[k]
    if A>200 or x==0 or y==0 or x+w==m.shape[1] or y+g==m.shape[0]:m[l==k,3]=0
M=Image.fromarray(m);C=tach(R+'nguon/quai_moi/net_moi/cuong_thi.png').convert('RGBA')
if __name__=='__main__':
    f,ten,ra=sys.argv[1:4];i=tach(f).convert('RGBA');co=json.load(open(R+'nguon/khoa_art/co.json'));a=[do(M),do(C)];b=do(i)
    for k,t in(('vien','Viền ngoài (phần nghìn cao)'),('van','Vân bề mặt'),('dam','Độ đậm (tham khảo)'),('sang','Độ sáng (tham khảo)')):
        lo,hi=min(x[k] for x in a),max(x[k] for x in a);kq='' if k in('dam','sang') else ('PASS' if lo*.75<=b[k]<=hi*1.35 else 'FAIL')
        print(f'{t}: {b[k]:.1f}  | main {a[0][k]:.1f}, cương thi {a[1][k]:.1f}  {kq}')
    if len(sys.argv)>6:
        y0,y1,y2=map(float,sys.argv[4:7]);p=(y1-y0)/(y2-y0)*100;print(f'Đầu/cao: {p:.0f}%','PASS' if 33<=p<=41 else 'FAIL',f'| đầu ở cỡ trận {(y1-y0)*co[ten]["cao"]/tach(f).height:.0f} px, main 32 px')
        print(f'Cỡ để đầu ngang main (lính thường): {32.5*tach(f).height/(y1-y0):.0f} px')
    else:print('Đầu/cao: UNVERIFIED (đưa y đỉnh sọ, cằm, đế)')
    # LUẬT CHỦ GAME 02/01: so với main thì mọi con phải về đúng cỡ quy ước (co.json), cấm kéo cao bằng nhau
    L=[('MAIN',M,co['main']['cao']),('CON MỚI',i,co[ten]['cao']),('CƯƠNG THI',C,co['cuong_thi']['cao'])];k=900/max(c for _,_,c in L)
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22);B=Image.new('RGB',(3400,1600),(150,)*3);d=ImageDraw.Draw(B);x=30
    for t,j,c in L:
        q=j.resize((int(j.width*c*k/j.height),int(c*k)),3);B.paste(q,(x,960-q.height),q);d.text((x,14),f'{t} {c}px = {c/co["main"]["cao"]:.2f} main',font=F,fill=0)
        z=j.resize((max(1,int(j.width*c/j.height)),c),3);z=z.resize((z.width*3,z.height*3),3);B.paste(z,(x,1580-z.height),z);x+=max(q.width,z.width,330)+50
    d.line((0,960-105*k,x,960-105*k),fill=(0,200,200),width=2);B.crop((0,0,x,1600)).save(ra);print('MỞ ẢNH RA XEM:',ra)
