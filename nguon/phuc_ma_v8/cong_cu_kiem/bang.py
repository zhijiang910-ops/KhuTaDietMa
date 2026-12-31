import sys
from PIL import Image
S='/tmp/claude-0/s/992752166519/scratchpad';d=sys.argv[1];L=[int(x) for x in sys.argv[2].split(',')];r=int(sys.argv[3]) if len(sys.argv)>3 else 210
o=Image.new('RGB',(2000,376*((len(L)+4)//5)))
for i,n in enumerate(L):
  a=Image.open('%s/%s/%03d.jpg'%(S,d,n));W=a.width;h=round(r*2*.94);y=max(0,330-h//2);a=a.crop((W//2-r,y,W//2+r,y+h));o.paste(a.resize((400,376)),(i%5*400,i//5*376))
o.save(S+'/m.jpg',quality=92)
