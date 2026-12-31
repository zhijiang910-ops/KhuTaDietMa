# Đo chỗ bàn chân chạm đất từng khung theo từng động tác: chân trụ phải đứng yên giữa các khung liền nhau. python3 do_chan.py
import numpy as np
from do_dau import D,A
def chan(i):
    f=D['f'][i];a=np.asarray(A.crop((f[0],f[1],f[0]+f[2],f[1]+f[3])))[...,3]>128;c=np.where(a[-13:].any(0))[0]
    g=np.split(c,np.where(np.diff(c)>3)[0]+1);return [(int(q[0])+f[4],int(q[-1])+f[4]+1) for q in g if len(q)>9]
TR={'punch_left':(0,),'punch_right':(0,),'kick':(0,),'nem':(0,),'dam':(0,),'lien':(0,),'slam':(0,),'hit':(0,),'run_stop':(0,),'bay':(0,)}
print('đứng   ',chan(D['an']['idle']['f'][0]))
for n in TR:print(f'{n:12s}',' | '.join(' '.join(f'{a}..{b}' for a,b in chan(i)) for i in D['an'][n]['f']))
