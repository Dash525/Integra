from PIL import Image,ImageDraw,ImageFont
import math as m, numpy as np,subprocess as sp
from functools import lru_cache
W,H=960,600
@lru_cache(None)
def font(n,b):
 return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf',n)
def txt(x,y,s,n=28,col='white',b=False,anchor='mm'):d.text((x,y),s,font=font(n,b),anchor=anchor,fill=col)
def ease(t):return 1-(1-min(1,max(0,t)))**3
def box(x,y,w,h,c,r=26):d.rounded_rectangle((x,y,x+w,y+h),r,c)
def ring(x,y,r,c,w=2):d.ellipse((x-r,y-r,x+r,y+r),outline=c,width=w)
y,x=np.mgrid[:H,:W];bg=Image.fromarray(np.uint8([8,11,22]+np.exp(-((x[:,:,None]-260)**2+(y[:,:,None]-200)**2)/100000)*[6,22,44]+np.exp(-((x[:,:,None]-790)**2+(y[:,:,None]-460)**2)/85000)*[27,13,50]))
p=sp.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 960x600 -r 24 -i - -c:v libx264 -preset fast -crf 22 -pix_fmt yuv420p -movflags +faststart web/visit.mp4'.split(),stdin=sp.PIPE)
for frame in range(24*16):
 t=frame/24;im=bg.copy();d=ImageDraw.Draw(im)
 for j,col in enumerate(['#67e7ff','#658eff','#af91ff']):
  a=44+j*15;d.polygon([(a,65),(a+10,65),(a+22,38),(a+12,38)],col)
 txt(108,52,'Integra',25,'white',True,'lm');txt(915,52,'SAMPLE WORKFLOW',19,'#a8b9dd',False,'rm')
 if t<3.2:
  for j in range(3):
   f=(t*.7+j/3)%1;ring(480,241,72+f*100,(int(25+53*(1-f)),int(33+106*(1-f)),int(61+176*(1-f))),3)
  for i in range(-9,10):
   h=5+abs(m.sin(i*.45+t*6))*35*m.exp(-i*i/35)
   box(477+i*6,241-h,4,2*h,'#80dfff',2)
  txt(480,425,'Missed call from Sam',46,'white',True)
  txt(480,489,'6:42 PM   ·   After hours',28,'#aac2e6')
 elif t<12.7:
  txt(480,125,'Appointment request',32,'white',True)
  for j,(start,msg) in enumerate([(3.2,'Sorry we missed you. How can we help?'),(5.5,'My faucet leaks. Can you come tomorrow?'),(8.1,'We have 10 AM available. Does that work?'),(10.6,'Yes, please book it.')]):
   if t<start:break
   a=ease((t-start)*2);yy=178+j*87+int(28*(1-a));w=d.textlength(msg,font=font(27,False))+48;xx=880-w if j%2==0 else 80
   box(xx,yy,w,68,'#365ed4' if j%2==0 else '#2b374e')
   txt(xx+23,yy+33,msg,27,'white',False,'lm')
 else:
  a=ease((t-12.7)*1.5);ring(480,226,80*a,'#67f6d5',5)
  if a>.8:d.line([(440,225),(470,255),(523,197)],'#67f6d5',10,joint='curve')
  txt(480,365,'Visit confirmed',52,'white',True);txt(480,433,'Tomorrow at 10 AM   ·   Faucet repair',29,'#b2caff')
  if t>13.7:txt(480,498,'Calendar and customer record updated',23,'#67f6d5')
 p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
