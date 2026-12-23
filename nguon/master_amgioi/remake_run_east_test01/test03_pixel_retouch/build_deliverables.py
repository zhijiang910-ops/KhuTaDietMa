import numpy as np,json,subprocess,os
from PIL import Image,ImageDraw,ImageFont
R='nguon/master_amgioi/remake_run_east_test01/';T=R+'test03_pixel_retouch/'
MP='/tmp/claude-0/s/576463594007/scratchpad/remake/MASTER_LOCK/KTDM_HUYEN_MAC_REMAKE_HANDOVER/01_MASTER/current_locked/01_MASTER_V3_18_FINAL_E1_E7_256x256.png'
M=np.array(Image.open(MP).convert('RGBA'));PAL={tuple(int(v) for v in c) for c in M[M[...,3]>0][:,:3]}
t1=[np.array(Image.open(R+'frames/huyen_mac_run_east_test01_f%d.png'%i).convert('RGBA')) for i in range(1,9)]
t2=list(t1);t2[5]=np.array(Image.open(R+'test02_inpaint_poc/F06_after.png').convert('RGBA'))
t3=[np.array(Image.open(T+'frames/huyen_mac_run_east_test03_f%d.png'%i).convert('RGBA')) for i in range(1,9)]
rep={}
for i in range(8):
    ch=(t3[i]!=t1[i]).any(-1);ys,xs=np.where(ch)
    bad=[1 for p in t3[i][ch] if tuple(int(v) for v in p[:3]) not in PAL]
    ok_alpha=bool((t3[i][...,3]==t1[i][...,3]).all());vals=np.unique(t3[i][...,3]).tolist()
    bt=int(np.where((t3[i][...,3]>0).any(1))[0].max())
    rep['F%02d'%(i+1)]=dict(changed_vs_TEST01=int(ch.sum()),bbox=None if not ch.any() else [int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())],alpha_identical_to_TEST01=ok_alpha,alpha_values=vals,off_palette=len(bad),bottom_y=bt)
    if ch.any():
        dm=np.zeros((256,256,3),np.uint8);dm[...]=(24,24,30);dm[t1[i][...,3]>0]=(70,70,80);dm[ch]=(255,60,60)
        Image.fromarray(dm).crop((60,90,200,200)).resize((560,440),Image.NEAREST).save(T+'diff_map_F%02d_TEST01_vs_TEST03.png'%(i+1))
json.dump(rep,open(T+'verify_test03.json','w'),indent=1);print(json.dumps(rep))
# spritesheet + storyboard 3 phiên bản
sh=Image.new('RGBA',(2048,256));[sh.paste(Image.fromarray(f),(k*256,0)) for k,f in enumerate(t3)];sh.save(T+'huyen_mac_run_east_test03_spritesheet_2048x256.png')
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',16)
def bg(f):
    b=Image.new('RGBA',(256,256),(40,40,48,255));b.alpha_composite(Image.fromarray(f));return b.convert('RGB')
board=Image.new('RGB',(8*256*2//2*2//2*1+0,1),(0,0,0))
s=2;W=8*256*s+110;board=Image.new('RGB',(W,3*(256*s+4)),(24,24,30));d=ImageDraw.Draw(board)
for r,(n,L) in enumerate((('TEST01',t1),('TEST02',t2),('TEST03',t3))):
    d.text((6,r*(256*s+4)+240),n,font=font,fill=(255,208,120))
    for k,f in enumerate(L):board.paste(bg(f).resize((256*s,256*s),Image.NEAREST),(110+k*256*s,r*(256*s+4)))
board.save(T+'storyboard_TEST01_TEST02_TEST03_2x.png')
# GIF 720 ms (90ms/khung) 1x và 0.25x
fr=[bg(f).resize((512,512),Image.NEAREST) for f in t3]
fr[0].save(T+'run_loop_TEST03_1x_720ms.gif',save_all=True,append_images=fr[1:],duration=90,loop=0)
fr[0].save(T+'run_loop_TEST03_0.25x_2880ms.gif',save_all=True,append_images=fr[1:],duration=360,loop=0)
