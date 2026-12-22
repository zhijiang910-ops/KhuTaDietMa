# Đo foot sliding theo vận tốc runtime (210 px/s thế giới). Vị trí mũi chân tiếp đất (toe x, sprite px 256) đọc bằng thành phần liên thông
# ở 18 hàng thấp nhất của từng khung (xem REPORT), ghép chân theo liên tục thị giác trên storyboard 4x.
RS=120/195;V=210;G=V/RS  # px sprite/giây mà đất chạy lùi so với nhân vật
stance={'chân A':[('F1',162),('F2',165),('F3',134),('F4',101),('F5',71)],   # F5: đã nhấc gót (bot 230)
        'chân B':[('F5',161),('F6',146),('F7',118),('F8',86)]}              # F8: đã rời đất (bot 229)
for T in (600,640,720):
    dt=T/8/1000;g=G*dt;print('\nT=%d ms (%d ms/khung): đất chạy lùi %.1f px sprite/khung'%(T,T//8,g))
    tot=[]
    for n,seq in stance.items():
        for (a,xa),(b,xb) in zip(seq,seq[1:]):
            dx=xb-xa;sl=(dx+g);w=sl*RS/dt
            tot.append(abs(w));print('  %s %s→%s: chân dịch %+d px, trượt %+.1f px sprite = %+.0f px/s thế giới'%(n,a,b,dx,sl,w))
    ok=[t for t in tot]
    print('  trượt trung bình (|.|) %.0f px/s, lớn nhất %.0f px/s'%(sum(ok)/len(ok),max(ok)))
    # chỉ các đoạn chân đang chạm đất ổn định (bỏ đoạn chạm đất đầu F1→F2, F5→F6 và đoạn nhấc F4→F5, F7→F8)
    core=[('F2','F3'),('F3','F4'),('F6','F7')]
