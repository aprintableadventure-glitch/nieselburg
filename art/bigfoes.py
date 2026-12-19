"""Pinboard rollout part 4 (19.12.2026): big foes in the chunky style. Sizes (Lutz): animals and things 64x64, people 64x96,
bosses 128x128. Foes face left like the small ones. One function per foe, grouped by map; this file starts with the block.
Run: python3 art/bigfoes.py  -> writes ST_FOES into src/game/03a-style-test.ts, preview /tmp/bigfoes.png"""
import json,re,os
from px import C,K,dark,light,render
from chunky import shade3,eyes,nose,head,hand,SK,EYE,WH
R='#d8343f';Y='#f4c430';PINK='#f29aa8';MT='#c9ced6';MD='#7d838d'

def eye(c,x,y,col=EYE,w=3,h=4,glint=True,slit=False):
    c.rect(x,y,x+w-1,y+h-1,col)
    if slit:c.rect(x+w//2,y,x+w//2,y+h-1,EYE)
    if glint:c.px(x,y,WH)
def catface(c,cx,cy,r,eyec='#e9d14a',oneeye=False,scar=False):
    eye(c,cx-r//2-2,cy-2,eyec,4,5,True,True)
    if oneeye:c.rect(cx+r//2-2,cy-1,cx+r//2+3,cy+1,EYE);c.line(cx+r//2-3,cy-5,cx+r//2+4,cy+4,EYE)
    else:eye(c,cx+r//2-1,cy-2,eyec,4,5,True,True)
    c.rect(cx-1,cy+4,cx+1,cy+5,PINK)
    c.line(cx-r-4,cy+5,cx-r//2,cy+6,'#f4efe6');c.line(cx-r-4,cy+8,cx-r//2,cy+7,'#f4efe6')
    if scar:c.line(cx-r//2-3,cy-7,cx-r//2+3,cy+3,R)

# ---------------- the block: Fight Club ----------------
def mouse():
    c=C(64,64);F='#a9adb8'
    c.ell(36,48,17,10,F);c.ell(18,46,10,8,F);c.poly([(4,48),(14,40),(14,52)],F);c.ell(22,36,5,6,F);c.ell(22,36,3,4,PINK)
    c.rect(26,56,30,58,F);c.rect(40,56,44,58,F)
    c.line(52,50,60,44,PINK);c.line(60,44,62,36,PINK);c.line(52,51,60,45,PINK)
    shade3(c);eye(c,12,44,EYE,3,3);c.rect(3,47,5,49,PINK);c.line(6,52,12,50,'#f4efe6');return c
def roach():
    c=C(64,64);B='#6b3a1e'
    for x in(20,30,40):c.line(x,48,x-6,60,K);c.line(x+2,48,x+8,60,K)
    c.ell(36,44,20,11,B);c.ell(14,44,7,7,'#4a2814');c.line(36,34,36,54,dark(B,.6))
    c.line(10,38,2,22,'#4a2814');c.line(12,38,10,20,'#4a2814')
    shade3(c);eye(c,9,42,R,2,2,False);c.rect(18,40,22,41,R);return c
def rat():
    c=C(64,64);F='#7a6f63'
    c.ell(36,46,19,12,F);c.ell(16,44,11,9,F);c.poly([(2,48),(12,38),(12,54)],F);c.ell(22,32,6,6,F);c.ell(22,32,3,4,PINK)
    c.rect(24,56,29,58,F);c.rect(42,56,47,58,F)
    c.line(54,50,62,54,PINK);c.line(54,51,62,55,PINK)
    c.rect(18,24,30,27,'#2b2b2b');c.rect(21,18,27,24,'#2b2b2b');c.rect(21,22,27,23,R)   # a tiny bowler hat: the boss of the showers
    shade3(c);eye(c,10,42,R,3,3);c.rect(1,47,3,49,PINK);return c
def roomba():
    c=C(64,64);G='#a9b0ba'
    c.ell(32,46,28,10,dark(G,.75));c.ell(32,42,28,10,G);c.ell(32,40,12,4,'#8c939d');c.ell(32,40,4,2,Y)
    c.rect(4,44,60,46,dark(G,.75))
    shade3(c);c.rect(14,40,16,41,'#6fd36f');c.rect(46,40,48,41,R);return c
# ---------------- the block: Mrs Annen's garden ----------------
def bird(c,body,beak,comb=None,neck=False,tail=None,legs='#e8a33a'):
    c.ell(36,40,18,13,body)
    if neck:c.rect(16,16,24,40,body)
    c.ell(20,20 if neck else 28,8,8,body)
    if tail:c.poly([(50,34),(60,14),(62,40)],tail)
    c.poly([(12,20 if neck else 28),(2,23 if neck else 31),(12,26 if neck else 33)],beak)
    if comb:c.ell(20,11 if neck else 19,4,4,comb);c.ell(16,30 if not neck else 23,2,3,comb)
    c.rect(30,52,32,60,legs);c.rect(40,52,42,60,legs);c.rect(27,60,34,61,legs);c.rect(37,60,44,61,legs)
def goose():
    c=C(64,64);bird(c,'#f4f1ea','#f0902a',neck=True);c.ell(42,40,10,6,'#dedad0')
    shade3(c);eye(c,17,17,EYE,3,3);return c
def hen():
    c=C(64,64);bird(c,'#f4efe6','#f2c14e',comb=R);c.ell(42,38,10,6,'#e4ddd0')
    shade3(c);eye(c,17,25,EYE,3,3);return c
def rabbit():
    c=C(64,64);F='#c9b8a6'
    c.ell(38,46,18,14,F);c.ell(20,34,10,10,F);c.ell(18,12,3,11,F);c.ell(26,12,3,11,F);c.ell(18,12,1,8,PINK);c.ell(26,12,1,8,PINK)
    c.ell(56,46,4,4,'#f4efe6');c.rect(22,56,30,59,F);c.rect(40,56,48,59,F)
    shade3(c);eye(c,14,31,EYE,3,4);c.rect(10,38,12,39,PINK);c.rect(13,41,16,43,WH);return c
def rooster():
    c=C(64,64);bird(c,'#e2a640','#f2c14e',comb=R,tail='#2f6b3a');c.ell(42,38,10,6,'#c8423a')
    c.ell(20,12,3,4,R);c.ell(24,14,3,4,R)
    shade3(c);eye(c,17,25,EYE,3,3);return c
# ---------------- the block: the yard (people, 64x96) ----------------
def kid(c,top,shorts,hair,cap=None,gloves=None,skin=SK,headgear=None):
    c.rect(23,64,30,84,skin);c.rect(34,64,41,84,skin);c.rect(21,62,43,74,shorts)
    c.rect(20,84,31,92,'#f4efe6');c.rect(33,84,44,92,'#f4efe6');c.rect(20,90,31,92,R);c.rect(33,90,44,92,R)
    c.rect(19,42,45,64,top);c.rect(13,43,19,51,top);c.rect(45,43,51,51,top);c.rect(14,51,18,60,skin);c.rect(46,51,50,60,skin)
    if gloves:c.ell(16,63,6,6,gloves);c.ell(48,63,6,6,gloves)
    else:hand(c,16,63,skin);hand(c,48,63,skin)
    c.rect(29,38,35,42,skin);head(c,skin)
    c.ell(32,15,16,8,hair);c.rect(16,14,20,26,hair);c.rect(44,14,48,26,hair)
    if cap:c.ell(32,13,16,8,cap);c.rect(16,14,48,17,cap);c.rect(6,16,24,19,cap)
    if headgear:c.ell(32,20,18,16,headgear);c.ell(32,30,13,11,skin);c.rect(14,24,18,40,headgear);c.rect(46,24,50,40,headgear)
def ropekid():
    c=C(64,96);kid(c,'#f4efe6',R,'#7a4526')
    c.line(16,60,6,20,'#e0c030');c.line(6,20,20,2,'#e0c030');c.line(20,2,44,2,'#e0c030');c.line(44,2,58,20,'#e0c030');c.line(58,20,48,60,'#e0c030')
    shade3(c);eyes(c,27,24,37);nose(c);c.rect(29,35,35,35,K);return c
def twolessons():
    c=C(64,96);kid(c,'#4a5a7a','#2b3550','#e3b04a',cap='#3b6fd1',gloves=R)
    shade3(c);eyes(c,27,24,37);nose(c);c.rect(28,35,34,35,K);c.px(35,34,K);return c
def champ():
    c=C(64,96);kid(c,'#8a2a2a','#1b1b22','#2b2420',gloves='#3b6fd1')
    c.rect(19,62,45,66,Y);c.rect(28,61,36,67,'#f4efe6')    # an old title belt
    shade3(c);eyes(c,27,24,37);nose(c);c.rect(28,35,36,35,K);c.rect(22,24,26,24,K);c.rect(38,24,42,24,K);return c
def favourite():
    c=C(64,96);kid(c,R,'#3b6fd1','#2b2420',gloves=Y,headgear='#3b6fd1')
    for x,y in((6,8),(58,10),(4,30)):c.ell(x,y,2,2,Y)
    shade3(c);eyes(c,28,25,36);nose(c,31,34);c.rect(29,37,35,37,K);return c
# ---------------- the block: the old cellar ----------------
def spider_(c,body,mark=None,big=False):
    for i,(dx,dy) in enumerate(((-26,-14),(-28,0),(-26,12),(-20,20))):
        for s in(-1,1):
            x0,y0=32+s*6,40;x1,y1=32+s*(-dx)//1,40+dy
            mx,my=(x0+x1)//2,min(y0,y1)-8
            c.line(x0,y0,mx,my,K);c.line(mx,my,x1,y1+16,K)
    c.ell(36,40,16 if big else 13,12 if big else 10,body);c.ell(20,42,8,7,body)
    if mark:c.poly([(32,32),(40,32),(36,40)],mark);c.poly([(32,48),(40,48),(36,40)],mark)
def spider():
    c=C(64,64);spider_(c,'#4a4d57');shade3(c);[eye(c,x,40,R,2,2,False) for x in(14,18,22)];return c
def matriarch():
    c=C(64,64);spider_(c,'#5a3a2a',mark=R,big=True);shade3(c);[eye(c,x,y,Y,2,2,False) for x,y in((12,38),(16,36),(20,38),(14,42),(18,42))];return c
def toad():
    c=C(64,64);G='#5a9a4a'
    c.ell(32,46,24,14,G);c.ell(18,30,7,7,G);c.ell(40,30,7,7,G);c.ell(32,50,14,7,'#d9d28a')
    c.rect(8,56,18,60,G);c.rect(46,56,56,60,G)
    shade3(c);c.ell(18,30,4,4,Y);c.ell(40,30,4,4,Y);c.rect(17,29,19,31,EYE);c.rect(39,29,41,31,EYE);c.rect(14,42,50,42,dark(G,.5));return c
def marten():
    c=C(64,64);F='#8a5a34'
    c.ell(34,44,20,9,F);c.ell(14,38,9,8,F);c.ell(12,28,3,3,F);c.ell(20,28,3,3,F);c.ell(10,44,6,4,'#f4efe6')
    c.poly([(52,40),(62,26),(62,46)],F);c.rect(20,50,25,58,F);c.rect(42,50,47,58,F)
    shade3(c);eye(c,9,35,EYE,3,3);c.rect(4,40,6,41,EYE);return c
# ---------------- the block: the old bunker (cats) ----------------
def cat_(c,fur,belly=None,stripes=None,s=1.0,eyec='#e9d14a',**kw):
    cx,cy=20,26
    c.ell(38,44,18,16,fur);c.poly([(52,48),(62,24),(64,30),(58,54)],fur)
    c.ell(cx,cy,12,11,fur);c.poly([(10,20),(10,8),(18,16)],fur);c.poly([(22,15),(30,6),(30,20)],fur)
    if belly:c.ell(32,48,8,10,belly)
    if stripes:
        for x in(36,42,48):c.rect(x,32,x+2,46,stripes)
    c.rect(26,56,32,60,fur);c.rect(40,56,46,60,fur)
    shade3(c);catface(c,cx,cy,12,eyec,**kw);return c
def cat():return cat_(C(64,64),'#9aa1ad')
def kitten():
    c=C(64,64);return cat_(c,'#e9dcc0',belly='#f4efe6',eyec='#7ad19a')
def tomcat():return cat_(C(64,64),'#e08a3a',belly='#f4d3a0',stripes='#b8622a')
def enforcer():return cat_(C(64,64),'#6b6f78',oneeye=True,scar=True)
# boss: Big Red, 128x128
def bigred():
    c=C(128,128);F='#c8323b';Bl='#f2b0a0'
    c.ell(76,88,40,34,F);c.poly([(108,96),(126,40),(128,52),(118,110)],F)
    c.ell(40,52,26,24,F);c.poly([(18,40),(16,10),(36,30)],F);c.poly([(46,28),(62,8),(64,36)],F)
    c.ell(64,96,16,20,Bl);c.rect(50,116,64,124,F);c.rect(82,116,96,124,F)
    c.line(28,74,52,82,Y);c.line(52,82,76,74,Y);c.line(28,75,52,83,Y);c.line(52,83,76,75,Y);c.ell(52,86,4,4,Y)  # gold chain
    shade3(c)
    eye(c,26,46,'#f4e04a',7,9,True,True);eye(c,48,46,'#f4e04a',7,9,True,True)
    c.line(22,40,34,44,EYE);c.line(22,41,34,45,EYE);c.line(58,40,46,44,EYE);c.line(58,41,46,45,EYE)
    c.rect(37,60,41,62,PINK);c.line(30,66,38,64,EYE);c.line(40,64,48,66,EYE)
    c.line(52,34,58,56,'#7a1f26');c.line(53,34,59,56,'#7a1f26')
    c.poly([(30,66),(32,72),(34,66)],WH);c.poly([(44,66),(46,72),(48,66)],WH)
    return c

FOES={'mouse':mouse,'roach':roach,'rat':rat,'roomba':roomba,'goose':goose,'hen':hen,'rabbit':rabbit,'rooster':rooster,
      'ropekid':ropekid,'twolessons':twolessons,'champ':champ,'favourite':favourite,'spider':spider,'toad':toad,'marten':marten,'matriarch':matriarch,
      'cat':cat,'kitten':kitten,'tomcat':tomcat,'enforcer':enforcer,'bigred':bigred}
def rle(row):
    o='';i=0
    while i<len(row):
        j=i
        while j<len(row) and row[j]==row[i]:j+=1
        o+=row[i]+('{%d}'%(j-i-1) if j-i>3 else row[i]*(j-i-1));i=j
    return o
def build():
    out={};cells=[]
    for n,f in FOES.items():
        c=f();r,p=c.export();out[n]={'pal':p,'r':[rle(x) for x in r]};cells.append((n,r,p))
    ts=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game','03a-style-test.ts');t=open(ts).read()
    js=json.dumps(out,separators=(',',':'))
    if '/*FOES*/' not in t:t=t.replace('const ST_ART=','const ST_FOES=/*FOES*/{}/*END FOES*/ as Dict;\nconst ST_ART=',1)
    t=re.sub(r'/\*FOES\*/.*?/\*END FOES\*/',lambda m:'/*FOES*/'+js+'/*END FOES*/',t,flags=re.S);open(ts,'w').write(t)
    print('foes',len(js)//1024,'KB',len(out))
    from PIL import Image
    S=3;W=130*S//2+8;cols=7;im=Image.new('RGB',(W*cols,(100*S)*((len(cells)+cols-1)//cols)),(40,44,52))
    for i,(n,r,p) in enumerate(cells):
        sc=S if len(r)<=96 else S//2+1
        im.paste(render(r,p,sc if len(r)<=96 else 2),((i%cols)*W+4,(i//cols)*100*S+4))
    im.save('/tmp/bigfoes.png')
if __name__=='__main__':build()
