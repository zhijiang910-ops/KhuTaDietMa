import cv2,numpy as np
i=cv2.imread('nguon/sanh_tru_ma/SANH_CHOT.png');OUT='game/assets/ui/lobby/'
X0,Y0,X1,Y1=118,500,330,656
m=np.zeros(i.shape[:2],np.uint8)
bb=[(128,520,210,648),(218,522,274,648),(279,506,323,608)]
poly=[[(163,522),(176,522),(174,560),(179,564),(194,582),(204,632),(200,638),(172,641),(171,646),(166,646),(166,641),(138,639),(132,632),(150,582),(160,564),(165,560)],
[(238,524),(250,524),(247,548),(252,554),(262,572),(267,596),(264,599),(254,602),(254,622),(247,646),(243,646),(236,630),(236,602),(224,599),(221,594),(231,566),(236,552),(241,548)],
[(296,508),(304,508),(303,529),(309,534),(314,546),(319,569),(316,573),(304,575),(306,594),(301,606),(299,606),(294,592),(297,575),(286,573),(283,568),(288,542),(294,531),(297,529)]]
al=np.zeros(i.shape[:2],np.float32)
H=4
for k,p in enumerate(poly):
    b=np.zeros((i.shape[0],i.shape[1]),np.uint8);cv2.fillPoly(b,[np.array(p,np.int32)],255)
    gm=np.full(i.shape[:2],cv2.GC_BGD,np.uint8)
    gm[cv2.dilate(b,np.ones((5,5)))>0]=cv2.GC_PR_FGD;gm[cv2.erode(b,np.ones((7,7)))>0]=cv2.GC_FGD
    x,y,X,Y=bb[k];s=(slice(y-20,Y+10),slice(x-20,X+15))
    g=gm[s].copy();cv2.grabCut(i[s].copy(),g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
    f=((g==1)|(g==3)).astype(np.uint8)*255
    M=np.zeros(i.shape[:2],np.uint8);M[s]=f
    a=cv2.GaussianBlur(M,(3,3),0.7);crop=(slice(y,Y),slice(x,X));
    cv2.imwrite(OUT+f'sanh_chuong{k+1}.webp',np.dstack([i[crop],a[crop]]),[cv2.IMWRITE_WEBP_QUALITY,92])
    m|=cv2.dilate(M,np.ones((7,7)))
# giữ dây chính và tay vịn cầu: nền sau chuông nội suy ngang
m[:526,150:190]=0;m[:529,225:265]=0;m[:513,285:320]=0
c=cv2.inpaint(i,m,5,cv2.INPAINT_TELEA).astype(np.float32)
n=np.random.default_rng(1).normal(0,2.2,i.shape[:2])[...,None];n=cv2.GaussianBlur(n,(1,9),0)[...,None]
w=cv2.GaussianBlur(m,(5,5),0)[...,None]/255.
c=np.clip(c+n*w*1.6,0,255).astype(np.uint8)
cv2.imwrite(OUT+'sanh_sau_chuong.webp',c[Y0:Y1,X0:X1],[cv2.IMWRITE_WEBP_QUALITY,92])
