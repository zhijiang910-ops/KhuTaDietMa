import numpy as np,json,base64,io,sys
from PIL import Image
from scipy import ndimage as ndi
SRC='nguon/master_amgioi/remake_run_east_test01/frames/huyen_mac_run_east_test01_f6.png'
O='nguon/master_amgioi/remake_run_east_test01/test02_inpaint_poc/'
a=np.array(Image.open(SRC).convert('RGBA'))
CROP=(88,90,184,186)  # x0,y0,x1,y1 -> 96x96
SK=[(232,188,152),(198,152,122),(154,112,88),(244,208,176)]
sk=np.zeros(a.shape[:2],bool)
for c in SK: sk|=(a[...,:3]==c).all(-1)&(a[...,3]>0)
l,n=ndi.label(sk,np.ones((3,3)))
# bàn tay hình cầu: thành phần da có bbox (129..141, 121..135)
hand=None
for k in range(1,n+1):
    y,x=np.where(l==k)
    if x.min()==129 and x.max()==141 and y.min()==121: hand=(l==k)
assert hand is not None
m=ndi.binary_dilation(hand,np.ones((3,3)))&(a[...,3]>0)
x0,y0,x1,y1=CROP
crop=a[y0:y1,x0:x1].copy();mask=m[y0:y1,x0:x1]
assert mask.any() and (crop[...,3][mask]==255).all()   # mask nằm trọn trong vùng đặc
mi=np.zeros((96,96,3),np.uint8);mi[mask]=255
Image.fromarray(crop).save(O+'crop_before_96.png');Image.fromarray(mi).save(O+'mask_96.png')
Image.fromarray(a).save(O+'F06_before.png')
print('mask px',int(mask.sum()),'bbox',np.where(mask.any(0))[0][[0,-1]]+x0,np.where(mask.any(1))[0][[0,-1]]+y0)
b64=lambda p:{'type':'base64','base64':base64.b64encode(open(p,'rb').read()).decode()}
body=dict(description="a clean pixel-art human fist seen from the side, skin tone, with clearly separated curled fingers and a thumb, resting on the chest, the black cloth wrist wrap of the forearm connects naturally to the wrist, same pixel art style, thin dark outline, no weapon",
  image=b64(O+'crop_before_96.png'),mask_image=b64(O+'mask_96.png'),context_image=b64(O+'F06_before.png'),
  bounding_box=dict(x=x0,y=y0,width=96,height=96),no_background=False,output_method='Modify current layer',crop_to_mask=True,seed=7)
json.dump(body,open(O+'request_body.json','w'))
