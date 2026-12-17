"""Bake a periodic cloud relief map. Only the texture is needed at runtime."""
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image
rng=np.random.default_rng(43)
W,H=3072,320
y,x=np.mgrid[:H,:W]
def soften(v,r):
 return gaussian_filter(v,r,mode=('nearest','wrap'))
def noise(s):
 a=soften(rng.normal(size=(H,W)),s)
 return a/a.std()
u=x+noise(14)*3+noise(3)*1.4
v=y+noise(16)*4+noise(4)*1.4+noise(1)*.45
frame=np.zeros_like(u)
for layer in range(3):
 field=np.full_like(u,-500)
 for k in range(32):
  cx=(k+rng.random())*W/32
  h=55+88*(1+np.cos(cx*.021+1.5))*.5+rng.uniform(-22,37)-layer*26
  for i in range(17):
   r=rng.uniform(19,67)
   a=cx+rng.normal()*42
   b=H-h+rng.normal()*30+r*.48
   idx=np.arange(int(a-90),int(a+91))%W
   dx=(u[:,idx]-a+W/2)%W-W/2
   field[:,idx]=np.maximum(field[:,idx],r-np.sqrt((dx*.87)**2+(v[:,idx]-b)**2))
 field=soften(field,2.2)
 alpha=np.clip(.55+field*.14,0,1)
 dy,dx=np.gradient(soften(field,7))
 l=np.clip(.49+.34*dy+.16*dx+.35*np.exp(-np.abs(field)/10)+.07*noise(6)+.014*noise(1),0,1)
 frame=frame*(1-alpha)+alpha*(.25+.75*l)
Image.fromarray(np.uint8(soften(frame,1.15)*255)).save('clouds.png')
