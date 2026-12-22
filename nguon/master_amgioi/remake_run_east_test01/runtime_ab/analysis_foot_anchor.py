import json,numpy as np
from PIL import Image
RS=120/195; V=210
A=json.load(open('game/assets_v2/huyen_mac_v318/anim.json'));at=Image.open('game/assets_v2/huyen_mac_v318/atlas.webp').convert('RGBA')
Bs=Image.open('game/dev/run_ab/B_run.png').convert('RGBA')
def A_fr(i): c=A['cols'];return np.array(at.crop(((i%c)*256,(i//c)*256,(i%c)*256+256,(i//c)*256+256)))
runA=[(f['i'],f['d']) for f in A['anims']['run']]
FA=[(A_fr(i),d) for i,d in runA]
FB=[(np.array(Bs.crop((k*256,0,k*256+256,256))),90) for k in range(8)]
def m(fr):
    a=fr[...,3]>0;ys=np.where(a.any(1))[0];bot=ys.max();top=ys.min()
    xs=np.where(a[bot-5:bot+1].any(0))[0] # foot cluster, lowest rows
    # lowest foot: connected cluster of lowest rows nearest to bottom
    fx=xs.mean()
    tor=a[70:150];tx=np.where(tor.any(0))[0];tcx=np.average(np.where(tor)[1])
    return dict(bot=int(bot),top=int(top),foot=float(fx),tx=float(tcx))
def rep(name,F,cyc):
    M=[m(f) for f,_ in F];n=len(F);out=[]
    print(name,'cycle',sum(d for _,d in F),'ms')
    for k in range(n):
        a,b=M[k],M[(k+1)%n];dt=F[k][1]/1000
        both=abs(a['bot']-235)<=4 and abs(b['bot']-235)<=4
        # nếu cùng chân tiếp đất: vận tốc chân trong thế giới = dx*RS/dt ; kỳ vọng -V
        slide=None
        if both and abs(b['foot']-a['foot'])<40: slide=(b['foot']-a['foot'])*RS/dt+V
        out.append(slide)
        print(' f%d bot=%d top=%d footx=%.1f torsoX=%.1f slide=%s'%(k+1,a['bot'],a['top'],a['foot'],a['tx'],None if slide is None else '%.0f px/s'%slide))
    bots=np.array([x['bot'] for x in M])*RS;tx=np.array([x['tx'] for x in M])*RS
    print(' bottom y std %.2f px world (range %.1f..%.1f); torso-x std %.2f px; height range %.1f..%.1f px'%(bots.std(),bots.min(),bots.max(),tx.std(),(np.array([x['bot']-x['top'] for x in M])*RS).min(),(np.array([x['bot']-x['top'] for x in M])*RS).max()))
    # loop seam
    a,b=M[-1],M[0];print(' seam last->first: footΔ %.1f px, torsoΔ %.1f, botΔ %d'%((b['foot']-a['foot'])*RS,(b['tx']-a['tx'])*RS,b['bot']-a['bot']))
    # frame-to-frame max pixel diff of silhouette
    d=[]
    for k in range(n):
        x=F[k][0][...,3]>0;y=F[(k+1)%n][0][...,3]>0;d.append(100*(x^y).sum()/max(1,(x|y).sum()))
    print(' silhouette XOR %% between consecutive:',' '.join('%.0f'%v for v in d))
rep('A Gemini',FA,720);rep('B PixelLab @90ms',FB,720)
