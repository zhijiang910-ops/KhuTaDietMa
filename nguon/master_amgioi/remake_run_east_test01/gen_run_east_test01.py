import sys,json,base64,glob
sys.path.insert(0,'/home/user/KhuTaDietMa/cong_cu/claude')
import pl
S=json.load(open('skel.json'))
K={k:{p['label']:p for p in v['keypoints']} for k,v in S.items()}
order=['K01','K02','K03','K04']
frames=[]
for i in range(8):
    a=order[(i//2)%4]; b=order[(i//2+1)%4]; t=0.5 if i%2 else 0
    kp=[]
    for lbl,p in K[a].items():
        q=K[b][lbl]
        kp.append({'x':round(p['x']*(1-t)+q['x']*t,4),'y':round(p['y']*(1-t)+q['y']*t,4),'label':lbl,'z_index':p['z_index'] if t==0 else (p['z_index']+q['z_index'])/2})
    frames.append(kp)
R='/tmp/claude-0/s/576463594007/scratchpad/remake/'
f=glob.glob(R+'MASTER_LOCK/*/01_MASTER/current_locked/01_MASTER*.png')[0]
body={'description':'young Taoist swordsman with black hair in a topknot, pale grey-green robe with cream collar, red belt with a bagua medallion, black wrist wraps, black trousers and black boots, no weapon, empty hands',
 'action':'run','direction':'east','view':'side','seed':7,'no_background':True,
 'first_frame':{'type':'base64','base64':base64.b64encode(open(f,'rb').read()).decode()},
 'first_frame_keypoints':S['M']['keypoints'],'keypoints':frames}
json.dump({k:v for k,v in body.items() if k!='first_frame'},open('run_t01_params.json','w'))
pl.run('/animate-with-skeleton-v3',body,'out_t01','run7')
