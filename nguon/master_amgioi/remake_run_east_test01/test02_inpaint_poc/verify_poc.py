import numpy as np,json
from PIL import Image
O='nguon/master_amgioi/remake_run_east_test01/test02_inpaint_poc/'
MP='/tmp/claude-0/s/576463594007/scratchpad/remake/MASTER_LOCK/KTDM_HUYEN_MAC_REMAKE_HANDOVER/01_MASTER/current_locked/01_MASTER_V3_18_FINAL_E1_E7_256x256.png'
X0,Y0=88,90
before=np.array(Image.open(O+'F06_before.png').convert('RGBA'))
cb=np.array(Image.open(O+'crop_before_96.png').convert('RGBA'))
ca=np.array(Image.open(O+'raw/inpaint_00.png').convert('RGBA'))
mask=np.array(Image.open(O+'mask_96.png').convert('RGB'))[...,0]==255
print('crop after size',ca.shape)
# 1) byte ngoài mask trong crop
diff_crop=(ca!=cb).any(-1);out_diff=diff_crop&~mask
print('crop: pixel đổi trong mask %d/%d, ngoài mask %d'%(int((diff_crop&mask).sum()),int(mask.sum()),int(out_diff.sum())))
# ghép lại: chỉ pixel trong mask được lấy từ kết quả
after=before.copy();reg=after[Y0:Y0+96,X0:X0+96];reg[mask]=ca[mask]
Image.fromarray(after).save(O+'F06_after.png');Image.fromarray(ca).save(O+'crop_after_96.png')
full_diff=(after!=before).any(-1);full_mask=np.zeros(before.shape[:2],bool);full_mask[Y0:Y0+96,X0:X0+96]=mask
print('khung 256: pixel đổi %d, ngoài mask %d; so byte 65536 px: %s'%(int(full_diff.sum()),int((full_diff&~full_mask).sum()),'GIỐNG HỆT ngoài mask' if not (full_diff&~full_mask).any() else 'LỆCH'))
# 2) đường nối: tuyến viền mask, so pixel kề ngoài-mask (không đổi) — đo độ tương phản màu qua biên
from scipy import ndimage as ndi
ring=ndi.binary_dilation(full_mask,np.ones((3,3)))&~full_mask
# 3) palette + alpha
M=np.array(Image.open(MP).convert('RGBA'));pal={tuple(c) for c in M[M[...,3]>0][:,:3]}
newpx=after[full_diff]
bad=[tuple(int(v) for v in p[:3]) for p in newpx if tuple(p[:3]) not in pal]
print('màu vùng sửa ngoài palette Master:',len(bad),sorted(set(bad))[:10])
print('alpha giá trị khung sau:',np.unique(after[...,3]),'(trong vùng sửa:',np.unique(newpx[:,3]),')')
al=after[...,3]>0;ys=np.where(al.any(1))[0];xs=np.where(al.any(0))[0]
bal=before[...,3]>0;ysb=np.where(bal.any(1))[0]
print('bbox trước/sau',(np.where(bal.any(0))[0][[0,-1]].tolist(),ysb[[0,-1]].tolist()),(xs[[0,-1]].tolist(),ys[[0,-1]].tolist()),'-> anchor/đáy chân',int(ysb.max()),int(ys.max()))
# 4) màu mới
print('số màu vùng sửa:',len({tuple(p[:3]) for p in newpx}))
# diff map
dm=np.zeros((256,256,3),np.uint8);dm[...]=(20,20,28);dm[bal]=(60,60,70);dm[full_diff]=(255,40,40);dm[ring&~full_diff]=dm[ring&~full_diff]
Image.fromarray(dm).resize((768,768),Image.NEAREST).save(O+'pixel_diff_map_x3.png')
json.dump(dict(mask_px=int(mask.sum()),changed_in_mask=int((diff_crop&mask).sum()),outside_mask_changed=int(out_diff.sum()),frame_outside_changed=int((full_diff&~full_mask).sum()),off_palette=len(bad),alpha_vals=np.unique(after[...,3]).tolist(),bottom_before=int(ysb.max()),bottom_after=int(ys.max())),open(O+'verify.json','w'))
