import cv2,numpy as np
q='nguon/quai_moi/SU_TU_DA_';sh={'chay':'1_CHAY','danhB':'2_DANH','danhA':'2_DANH_banA','vo':'3_VO_CHET'}
def o(n,i):
    im=cv2.imread(q+sh[n]+'_gpt.png');return im[i//3*512:i//3*512+512,i%3*512:i%3*512+512]
sf=cv2.SIFT_create(4000,contrastThreshold=.01)
ref=o('chay',4);m=np.zeros(ref.shape[:2],'uint8')
# dau khung chay 5: toa do tu anh ghep (900 px/3 o => x1.707)
m[100:270,48:200]=255
kr,dr=sf.detectAndCompute(cv2.resize(ref,None,fx=2,fy=2),cv2.resize(m,None,fx=2,fy=2))
for n in sh:
    for i in range(6):
        k,d=sf.detectAndCompute(cv2.resize(o(n,i),None,fx=2,fy=2),None)
        M=[a for a,b in cv2.BFMatcher().knnMatch(dr,d,k=2) if a.distance<.85*b.distance]
        A=np.float32([kr[a.queryIdx].pt for a in M]);B=np.float32([k[a.trainIdx].pt for a in M])
        T,inl=cv2.estimateAffinePartial2D(A,B,ransacReprojThreshold=8,maxIters=20000,confidence=.999)
        s=np.hypot(T[0,0],T[1,0]);print(n,i+1,f'co {s*100:.1f}%  lech {115*(s-1):+.1f}px goc {np.degrees(np.arctan2(T[1,0],T[0,0])):+.0f} diem {int(inl.sum())}/{len(M)}')
