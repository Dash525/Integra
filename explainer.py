from PIL import Image, ImageDraw, ImageFont
import numpy as np, math, subprocess, textwrap, os
from functools import lru_cache
W,H=1280,720
FPS=20
SECONDS=24
FONTPATH='/usr/share/fonts/truetype/dejavu/DejaVuSans'
@lru_cache(None)
def font(size,bold=False):
 return ImageFont.truetype(FONTPATH+('-Bold.ttf' if bold else '.ttf'),size)
def txt(d,x,y,s,size=24,color='#f3f6ff',bold=False,anchor='lt'):
 d.text((int(x),int(y)),s,font=font(size,bold),anchor=anchor,fill=color)
def rr(d,x,y,w,h,fill,r=16,stroke=None,sw=1):
 d.rounded_rectangle((int(x),int(y),int(x+w),int(y+h)),r,fill=fill,outline=stroke,width=sw)
def rect(d,x,y,w,h,fill):
 d.rectangle((int(x),int(y),int(x+w),int(y+h)),fill=fill)
def circle(d,x,y,r,c,outline=None,w=1):
 d.ellipse((int(x-r),int(y-r),int(x+r),int(y+r)),fill=c,outline=outline,width=w)
def wrap(d,tx,x,y,width,size=25,color='#b8c5dc',bold=False,leading=1.35):
 f=font(size,bold);row='';rows=[]
 for word in tx.split():
  new=(row+' '+word).strip()
  if row and d.textlength(new,font=f)>width:rows.append(row);row=word
  else:row=new
 if row:rows.append(row)
 for i,line in enumerate(rows):txt(d,x,y+i*size*leading,line,size,color,bold)
 return y+len(rows)*size*leading
def ease(v):return 1-(1-max(0,min(1,v)))**3
def badge(d,x,y,t,tone='#64eed7',fill='#14292b',size=18):
 w=d.textlength(t,font=font(size,True))+28
 rr(d,x,y,w,34,fill,17);txt(d,x+14,y+17,t,size,tone,True,'lm')
 return w
def mini_header(d,x,y,w,tone):
 rr(d,x,y,w,45,'#131d2d',12)
 for i,c in enumerate(['#ff7f83','#ffca7d','#65d9ad']):circle(d,x+18+18*i,y+22,4,c)
 rr(d,x+88,y+13,w-110,20,'#1c2b3b',9)
def card(d,x,y,w,h,title,desc='',tone='#80b2ff'):
 rr(d,x,y,w,h,'#141e30',12,'#30415c')
 txt(d,x+17,y+14,title,21,'#edf2ff',True)
 if desc:wrap(d,desc,x+17,y+45,w-34,17,'#b3c0d8')
def check(d,x,y,tone):
 circle(d,x,y,16,tone)
 d.line([(x-7,y),(x-2,y+6),(x+9,y-7)],fill='#091526',width=4,joint='curve')
def logo(d,x,y):
 for i,(height,offset,c) in enumerate([(19,9,'#56e2ff'),(28,0,'#5595ff'),(19,0,'#bb95ff')]):
  a=x+i*14;b=y+offset
  d.polygon([(a,b+height),(a+9,b+height),(a+20,b),(a+11,b)],fill=c)
 txt(d,x+58,y+16,'Integra',29,'#edf2ff',True,'lm')
meta={
 'redesign':dict(tone='#63ead9',dark='#115a55',title='Website Redesign',stage=[
 ('The first impression','An outdated site can make it difficult for a visitor to find what they need.'),
 ('A clearer design','We rebuild the experience around clear content, an obvious action, and a modern visual identity.'),
 ('Made for mobile','Visitors can navigate services, read the page and contact the business from any screen.'),
 ('Ready for launch','We test the contact flow, mobile layout and handoff before the redesigned site goes live.')
 ]),
 'voice':dict(tone='#89baff',dark='#264f8e',title='Voice AI Receptionist',stage=[
 ('A call comes in','A customer calls outside normal business hours. The assistant picks up.'),
 ('A natural conversation','The assistant asks what the customer needs and captures the relevant details.'),
 ('Check availability','The workflow looks up available slots and offers a time to the caller.'),
 ('The visit is booked','Once the caller agrees, the system can update the calendar and send confirmation.')
 ]),
 'lead':dict(tone='#c3a0ff',dark='#6543a2',title='Speed-to-Lead Automation',stage=[
 ('A new lead arrives','A prospect fills out a website form asking about a kitchen remodel.'),
 ('Instant follow-up','An automated text acknowledges the inquiry and asks a qualifying question.'),
 ('Qualify the opportunity','The conversation captures the project timeline and the prospect’s interest.'),
 ('Update the CRM','The workflow stores the details, assigns an owner, and creates a follow-up task.')
 ])
}
def northline(d,x,y,w,h,modern=False,form=False):
 rr(d,x,y,w,h,'#eef2f1' if modern else '#eeece4',12)
 mini_header(d,x,y,w,'#63ead9')
 top=y+45
 if not modern:
  rect(d,x,top,w,36,'#2d5481');txt(d,x+13,top+9,'NORTHLINE HOME SERVICES',17,'white',True)
  txt(d,x+13,top+53,'Welcome to our website!',25,'#14477c',True)
  for i,t in enumerate(['Serving homeowners since 2008','Click here for our list of services','We offer a variety of service options','To request help, please call our office.']):txt(d,x+13,top+97+i*33,t,17,'#36414b')
  rr(d,x+13,top+252,w-26,54,'#deded7',5)
  txt(d,x+24,top+269,'Home   |   About   |   Links   |   Contact',16,'#2e5e9a')
 else:
  rect(d,x,top,w,43,'#143d39');txt(d,x+14,top+13,'NORTHLINE',17,'#eefbe9',True)
  if w>=400:txt(d,x+w-14,top+14,'Services    About    Contact',13,'#cfe7d9',False,'rt')
  if form:
   txt(d,x+17,top+65,'Book a service visit',25,'#163f39',True)
   for j,t in enumerate(['Your name','Email address','What can we help with?']):
    yy=top+109+j*53;rr(d,x+15,yy,w-30,43,'white',7,'#a1b4ae');txt(d,x+26,yy+12,t,16,'#516a65')
   rr(d,x+15,top+279,w-30,44,'#193f37',7);txt(d,x+w/2,top+301,'Request appointment',16,'white',True,'mm')
  else:
   rect(d,x,top+43,w,h-88,'#e4eee6')
   txt(d,x+16,top+64,'Home maintenance.',max(18,int(w*.067)),'#163f39',True)
   txt(d,x+16,top+105,'Made simple.',max(19,int(w*.083)),'#163f39',True)
   wrap(d,'Trusted local service for the jobs that matter.',x+16,top+154,w-30,16,'#34524e')
   rr(d,x+16,top+214,min(w-32,170),42,'#18584f',8);txt(d,x+29,top+226,'Book a visit',17,'#fafbf8',True)
   for j,t in enumerate(['Plumbing','Electrical','Repairs']):
    if w>=450:
     ww=(w-44)/3;rr(d,x+16+j*(ww+6),top+270,ww,55,'#f7faf7',7);txt(d,x+24+j*(ww+6),top+289,t,15,'#193f36',True)
    elif j<2:
     rr(d,x+16,top+270+j*34,w-32,29,'#f7faf7',6);txt(d,x+25,top+278+j*34,t,13,'#193f36',True)
def browser_label(d,x,y,t,tone='#aab8ce'):
 txt(d,x,y,t,19,tone,True)
def redesign(d,i,t,x,y,tone):
 if i==0:
  browser_label(d,x+22,y+15,'BEFORE', '#ffc38a')
  northline(d,x+22,y+47,640,406)
  badge(d,x+40,y+467,'Hard to navigate','#ffc58b','#362a25')
 elif i==1:
  # clear before/after comparison, animated split
  w=392;left=x+3;right=x+200
  northline(d,left,y+76,w,373)
  # cover old behind new with clear offset
  off=30*(1-ease(t*1.8))
  northline(d,right+off,y+35,470,406,True)
  badge(d,left+7,y+461,'Before','#ffc58b','#362a25')
  badge(d,right+off+12,y+446,'After  ·  Redesigned',tone,'#14312e')
 elif i==2:
  northline(d,x+7,y+70,480,370,True)
  off=38*(1-ease(t*2))
  rr(d,x+447+off,y+15,220,449,'#0d1a23',24,'#8cbdb5',2)
  nw=x+455+off;ny=y+24
  # mobile interface drawn to fit exactly
  rr(d,nw,ny,204,428,'#e4eee6',17)
  rr(d,nw,ny,204,54,'#143d39',13)
  txt(d,nw+12,ny+20,'NORTHLINE',16,'white',True)
  txt(d,nw+12,ny+74,'Home',27,'#163f39',True);txt(d,nw+12,ny+110,'maintenance.',25,'#163f39',True)
  wrap(d,'Book local service from your phone.',nw+12,ny+156,180,16,'#34524e')
  rr(d,nw+12,ny+222,180,42,'#18584f',6);txt(d,nw+102,ny+242,'Book a visit',17,'white',True,'mm')
  for j,st in enumerate(['Plumbing','Electrical','Repairs']):
   rr(d,nw+12,ny+278+j*39,180,31,'#f7faf7',6);txt(d,nw+23,ny+286+j*39,st,14,'#193f36',True)
  badge(d,x+11,y+459,'Responsive layout',tone,'#14312e')
 else:
  northline(d,x+11,y+36,488,415,True,True)
  rr(d,x+336,y+160,333,224,'#10272c',19,'#63ead9')
  check(d,x+365,y+192,tone)
  txt(d,x+393,y+182,'Contact flow tested',23,'white',True)
  for j,st in enumerate(['Desktop layout','Mobile layout','Form submission confirmation']):
   check(d,x+366,y+236+j*38,tone);txt(d,x+390,y+226+j*38,st,18,'#bfe7dc')
  badge(d,x+342,y+397,'Ready for launch',tone,'#14312e')
def phone(d,x,y,w,h):
 rr(d,x,y,w,h,'#111b2b',30,'#52617a',2);rr(d,x+12,y+12,w-24,h-24,'#0a111d',23)
 txt(d,x+26,y+29,'9:41',15,'#c2cee6',True)
 rr(d,x+w/2-40,y+19,80,16,'#05090e',8)
def voice(d,i,t,x,y,tone):
 if i==0:
  phone(d,x+152,y+10,360,482);cx=x+332
  for j in range(3):
   v=(t*.6+j/3)%1;r=48+v*47
   circle(d,cx,y+166,r,None,('#22436f','#315788','#396b9d')[j],2)
  circle(d,cx,y+166,48,'#204b8d');txt(d,cx,y+166,'☎',43,'#daeeff',True,'mm')
  txt(d,cx,y+256,'Incoming call',30,'#eff4ff',True,'mm')
  txt(d,cx,y+299,'After hours · Sam',22,'#b4c5e4',False,'mm')
  rr(d,cx-128,y+360,256,52,'#295b9b',24);txt(d,cx,y+386,'AI answers',22,'white',True,'mm')
 elif i==1:
  rr(d,x+12,y+18,655,452,'#0e1929',18,'#304868')
  for j in range(23):
   h=8+abs(math.sin(j*.62+t*5))*34*math.exp(-((j-11)/10)**2)
   rr(d,x+220+j*10,y+79-h,5,2*h,'#89baff',2)
  txt(d,x+340,y+137,'Voice conversation',26,'#b6d6ff',True,'mm')
  for j,(speaker,content) in enumerate([('ASSISTANT','Thanks for calling! How can I help?'),('SAM','My faucet is leaking. Can you come tomorrow?')]):
   yy=y+180+j*126;xx=x+34 if j==0 else x+107
   rr(d,xx,yy,538,111,'#203d66' if j==0 else '#202b3b',14)
   txt(d,xx+18,yy+14,speaker,16,tone,True);wrap(d,content,xx+18,yy+42,500,22,'white')
 elif i==2:
  rr(d,x+18,y+38,645,415,'#111c2c',18,'#304868')
  txt(d,x+40,y+60,'Service calendar',28,'white',True);txt(d,x+40,y+109,'TOMORROW',16,'#9db5d8',True)
  for j,st in enumerate(['9:00 AM · Unavailable','10:00 AM · Available','11:30 AM · Available','1:00 PM · Unavailable']):
   yy=y+145+j*67;c='#285285' if j==1 else '#1a273a';rr(d,x+40,yy,599,52,c,11,tone if j==1 else '#26374c')
   txt(d,x+58,yy+14,st,21,'white' if j==1 else '#b4c5df',j==1)
   if j==1:check(d,x+607,yy+26,tone)
 elif i==3:
  rr(d,x+44,y+43,590,408,'#10282e',20,'#4acbb6',2)
  circle(d,x+339,y+139,54,'#1b4946');check(d,x+339,y+139,'#6af1d0')
  txt(d,x+339,y+223,'Appointment confirmed',31,'#e3fff8',True,'mm')
  txt(d,x+339,y+275,'Tomorrow at 10 AM',26,'#8efbe0',True,'mm')
  txt(d,x+339,y+312,'Faucet repair · Sam',22,'#b7dcd8',False,'mm')
  rr(d,x+100,y+358,478,54,'#1c383d',11);txt(d,x+339,y+385,'Calendar + confirmation updated',20,'#d2f8f0',True,'mm')
def lead(d,i,t,x,y,tone):
 if i==0:
  rr(d,x+35,y+34,605,414,'#f0f2f7',15)
  mini_header(d,x+35,y+34,605,tone);txt(d,x+61,y+103,'Request a consultation',28,'#202039',True)
  for j,(label,value) in enumerate([('Name','Jordan'),('Email','jordan@example.com'),('Project','Kitchen remodel')]):
   yy=y+160+j*70;txt(d,x+61,yy,label,15,'#5b5b71',True)
   rr(d,x+61,yy+24,550,36,'#fff',7,'#bcc0cf');txt(d,x+74,yy+32,value,18,'#25263f')
  rr(d,x+61,y+383,550,44,'#6747b1',9);txt(d,x+336,y+405,'Submit request',21,'white',True,'mm')
 elif i==1 or i==2:
  rr(d,x+27,y+20,625,470,'#17152b',18,'#59478d')
  txt(d,x+47,y+42,'New lead · SMS',23,'#dfd0ff',True);badge(d,x+452,y+36,'Delivered',tone,'#352955',15)
  messages=[('INTEGRA','Hi Jordan! When are you hoping to start your kitchen remodel?'),('JORDAN','Next month. Can we schedule a consultation?')]
  if i==2:messages.append(('INTEGRA','Absolutely. I’ll pass this to the team.'))
  for j,(speaker,content) in enumerate(messages):
   yy=y+106+j*116;xx=x+49 if j%2==0 else x+104
   rr(d,xx,yy,522,104,'#503981' if j%2==0 else '#28223e',12)
   txt(d,xx+17,yy+13,speaker,15,'#dfc8ff',True);wrap(d,content,xx+17,yy+37,485,21,'white')
 elif i==3:
  rr(d,x+13,y+22,650,458,'#16172b',18,'#51427b')
  txt(d,x+30,y+43,'Sales pipeline',28,'white',True)
  for j,(name,detail) in enumerate([('NEW','Website inquiry'),('QUALIFIED','Jordan · Kitchen remodel'),('ASSIGNED','Sales team')]):
   xx=x+29+j*207;rr(d,xx,y+104,194,210,'#211c37',12)
   txt(d,xx+12,y+121,name,16,tone,True);wrap(d,detail,xx+12,y+170,170,20,'#ebdfff',True)
   if j==2:badge(d,xx+12,y+265,'New task',tone,'#402b65',15)
  rr(d,x+29,y+344,607,100,'#241f3b',11,'#6650a1')
  check(d,x+58,y+372,'#85e5c9');txt(d,x+85,y+359,'Follow-up scheduled',23,'white',True)
  txt(d,x+85,y+400,'Source: Website · Timeline: next month',20,'#c7b9e6')
for key,m in meta.items():
 yy,xx=np.mgrid[0:H,0:W];base=np.zeros((H,W,3),np.float32)+[7,10,19];col=np.array(tuple(int(m['dark'][j:j+2],16) for j in (1,3,5)),np.float32)
 glow=np.exp(-((xx-925)**2+(yy-345)**2)/220000)[:,:,None];arr=base+glow*col*.9+np.exp(-((xx-90)**2+(yy-620)**2)/150000)[:,:,None]*[6,18,33]
 background=Image.fromarray(np.uint8(np.clip(arr,0,255)),'RGB')
 proc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart','-g',str(FPS*3),'web/'+key+'.mp4'],stdin=subprocess.PIPE)
 for f in range(SECONDS*FPS):
  sec=f/FPS;i=min(3,int(sec//6));t=sec%6;im=background.copy();d=ImageDraw.Draw(im)
  logo(d,48,33);txt(d,1230,52,'ILLUSTRATIVE DEMO',19,'#c0cbe2',True,'rm')
  # light panel divider, left copy and contextual visual.
  tone=m['tone'];step=m['stage'][i]
  txt(d,48,145,m['title'].upper(),21,tone,True)
  y0=217+18*(1-ease(t*2.2));end=wrap(d,step[0],48,y0,486,51,'#f3f6ff',True,1.14)
  wrap(d,step[1],48,end+25,470,27,'#ccd6e8',False,1.42)
  # animate directional step cue.
  for j in range(4):
   color=tone if j<=i else '#2d394e';rr(d,48+j*53,566,43,6,color,3)
  txt(d,48,592,'STEP '+str(i+1)+' OF 4',18,'#aab9cf',True)
  {'redesign':redesign,'voice':voice,'lead':lead}[key](d,i,t,544,125,tone)
  d.line([(48,652),(1232,652)],fill='#344157',width=1)
  txt(d,48,676,'Integra  •  Sample scenario',17,'#a8b8cf')
  txt(d,1232,676,'0:'+str(int(sec)).zfill(2)+' / 0:24',17,'#a8b8cf',False,'rt')
  if f==0:im.save('web/'+key+'.jpg',quality=88,optimize=True)
  proc.stdin.write(im.tobytes())
 proc.stdin.close()
 assert proc.wait()==0
 print(key,'complete',flush=True)
