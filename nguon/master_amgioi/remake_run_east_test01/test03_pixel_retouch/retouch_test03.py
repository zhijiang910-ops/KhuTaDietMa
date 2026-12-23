# TEST03 — chỉnh pixel cục bộ có kiểm soát. 0 credit. Mọi màu lấy từ palette Master. Silhouette (alpha) KHÔNG đổi.
import numpy as np,json
from PIL import Image
from scipy import ndimage as ndi
R='nguon/master_amgioi/remake_run_east_test01/';T=R+'test03_pixel_retouch/'
MP='/tmp/claude-0/s/576463594007/scratchpad/remake/MASTER_LOCK/KTDM_HUYEN_MAC_REMAKE_HANDOVER/01_MASTER/current_locked/01_MASTER_V3_18_FINAL_E1_E7_256x256.png'
M=np.array(Image.open(MP).convert('RGBA'));PAL={tuple(int(v) for v in c) for c in M[M[...,3]>0][:,:3]}
S=(232,188,152);d=(198,152,122);k=(154,112,88);H=(244,208,176);O=(66,44,36);o=(108,74,58)
BRZ={(182,152,98),(146,118,74),(108,84,52)};SKN={S,d,k,H}
def load(i):
    p=R+'frames/huyen_mac_run_east_test01_f%d.png'%i
    if i==6: p=R+'test02_inpaint_poc/F06_after.png'   # F06 = kết quả Inpaint POC (đã chấp nhận kỹ thuật)
    return np.array(Image.open(p).convert('RGBA'))
F={i:load(i) for i in range(1,9)};orig={i:F[i].copy() for i in F}
def setpx(a,x,y,c):
    assert tuple(c) in PAL and a[y,x,3]==255;a[y,x,:3]=c
def fist(a,box,face=1,lines=(0.34,0.55,0.76),thumb=True):
    """vẽ lại bên trong silhouette hiện có thành nắm đấm: nền da, sáng góc trên-trái, bóng dưới, 3 rãnh ngón ở phía khớp ngón, rãnh ngón cái.
    mặt khớp ngón quay về hướng +x (face=1) hoặc -x."""
    x0,y0,x1,y1=box;reg=a[y0:y1+1,x0:x1+1];op=reg[...,3]==255
    fam=np.zeros(op.shape,bool)
    for c in SKN|BRZ|{o}: fam|=(reg[...,:3]==c).all(-1)
    m=op&fam                      # chỉ pixel thuộc họ màu da/đồng của bàn tay (loại áo, viền tối)
    m=ndi.binary_closing(m,np.ones((3,3)))&op
    m=ndi.binary_opening(m,np.ones((2,2)))|m if m.sum()>0 else m
    ys,xs=np.where(m);hx0,hx1,hy0,hy1=xs.min(),xs.max(),ys.min(),ys.max();w=hx1-hx0+1;h=hy1-hy0+1
    er=ndi.binary_erosion(m,np.array([[0,1,0],[1,1,1],[0,1,0]]))
    out=reg.copy()
    for y,x in zip(*np.where(m)):
        u=(x-hx0)/max(1,w-1);v=(y-hy0)/max(1,h-1)
        if face<0:u=1-u
        c=S
        if not er[y,x]: c=d if (v<0.5 or u<0.35) else k          # rìa: sáng ở nửa trên/trái, tối ở dưới/phải
        else:
            if u<0.42 and v<0.40: c=H
            elif v>0.72 and u<0.65: c=d
            if u>=0.52:
                for L in lines:
                    if abs(v-L)<0.5/max(1,h-1)*1.05: c=k
            if thumb and 0.40<=u<0.50 and 0.12<v<0.55: c=d
        out[y,x,:3]=c
    reg[...]=out
def denoise(a,box,keepdark=True):
    x0,y0,x1,y1=box;reg=a[y0:y1+1,x0:x1+1];ok=BRZ|SKN|{O,o,(16,16,20),(28,29,34),(66,44,38),(148,164,158),(100,120,116),(76,94,92),(126,146,140),(62,67,75),(44,47,54),(224,218,198),(194,186,164),(68,22,26),(108,34,38),(138,48,52)}
    cnt=0
    for y in range(reg.shape[0]):
        for x in range(reg.shape[1]):
            if reg[y,x,3]!=255: continue
            c=tuple(int(v) for v in reg[y,x,:3])
            if c in ok: continue
            nb=[tuple(int(v) for v in reg[yy,xx,:3]) for yy in range(max(0,y-1),min(reg.shape[0],y+2)) for xx in range(max(0,x-1),min(reg.shape[1],x+2)) if (yy,xx)!=(y,x) and reg[yy,xx,3]==255 and tuple(int(v) for v in reg[yy,xx,:3]) in BRZ]
            if len(nb)>=3:
                from collections import Counter
                reg[y,x,:3]=Counter(nb).most_common(1)[0][0];cnt+=1
    return cnt
log={}
# F03 tay xa
fist(F[3],(140,132,150,146));fist(F[3],(116,126,132,142));log['F03_hands']='far (140-150,132-146) + near (116-132,126-142)'
# F05 tay trước (knuckle quay phải, cổ tay phía dưới-trái)
fist(F[5],(145,111,162,128));log['F05_front_hand']='fist (145-162,111-128)'
# F07 hai bàn tay
fist(F[7],(158,120,174,136));fist(F[7],(88,136,108,154),face=1)
log['F07_hands']='fist front (158-174,120-136) + rear (88-108,136-154)'
# Bát Quái F4/F5: gỡ pixel nhiễu lệch vật liệu
log['F04_bagua_denoise']=denoise(F[4],(84,133,105,154));log['F05_bagua_denoise']=denoise(F[5],(84,135,103,153))
for i in F:
    Image.fromarray(F[i]).save(T+'frames/huyen_mac_run_east_test03_f%d.png'%i)
    ch=(F[i]!=orig[i]).any(-1)
    # KIỂM
    assert (F[i][...,3]==orig[i][...,3]).all(),'alpha đổi!'
    bad={tuple(int(v) for v in p[:3]) for p in F[i][ch] if tuple(p[:3]) not in PAL};assert not bad,bad
    log['F%02d_changed_px'%i]=int(ch.sum())
json.dump(log,open(T+'retouch_log.json','w'),indent=1);print(json.dumps(log,indent=1))
