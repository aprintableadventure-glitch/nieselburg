"""Pinboard rollout part 4 (19.12.2026): big foes in the chunky style. Sizes (Lutz): animals and things 64x64, people 64x96,
bosses 128x128. Foes face left like the small ones. One function per foe, grouped by map; this file starts with the block.
Run: python3 art/bigfoes.py [names]  -> writes ST_FOES into src/game/03a-style-test.ts, preview /tmp/bigfoes.png"""
import json,re,os
from px import C,K,dark,light,render,snap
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

def paws(c,F,front,back):
    """four short legs with pink paws under a mouse or rat (faces left), drawn behind the body; the far pair is darker"""
    def put(x0,y0,x1,y1,col):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                if c.get(x,y) is None:c.px(x,y,col)
    for x in(front,back):
        for dx,f in((0,1),(8,.8)):
            col=dark(F,f) if f<1 else F
            put(x+dx,50,x+dx+3,60,col);put(x+dx-3,60,x+dx+3,62,PINK if f==1 else dark(PINK,f))

# ---------------- the block: Fight Club ----------------
def mouse():
    c=C(64,64);F='#a9adb8'
    c.ell(36,48,17,10,F);c.ell(18,46,10,8,F);c.poly([(4,48),(14,40),(14,52)],F);c.ell(22,36,5,6,F);c.ell(22,36,3,4,PINK)
    paws(c,F,20,40)
    c.line(52,50,60,44,PINK);c.line(60,44,62,36,PINK);c.line(52,51,60,45,PINK)
    shade3(c);eye(c,12,44,EYE,3,3);c.rect(3,47,5,49,PINK);c.line(6,52,12,50,'#f4efe6');return c
def leg(c,pts,col,w=2):
    """a jointed leg: thick line through the points"""
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        for d in range(w):c.line(x0+d,y0,x1+d,y1,col)
def roach():
    """from the side: flat body under two long wing covers, a neck shield, a small bowed head, six jointed legs, long feelers"""
    c=C(64,64);B='#8a6142';S='#a0703a';H='#5e3f28';L='#6e4a24'
    for pts in(((26,46),(20,49),(17,60)),((37,47),(37,53),(33,60)),((46,46),(54,50),(56,60))):leg(c,pts,'#3e2a1f')   # far legs
    c.poly([(16,44),(18,36),(26,31),(40,29),(52,33),(62,45),(52,49),(24,50)],B)
    c.ell(36,48,18,3,H)                                                              # belly under the wing covers
    c.ell(20,40,8,8,S);c.ell(10,44,6,6,H)                                            # neck shield and head
    for pts in(((22,48),(14,51),(10,60),(6,61)),((33,49),(28,54),(26,60),(22,61)),((42,48),(50,52),(48,60),(53,61))):leg(c,pts,L,3)
    shade3(c)
    d=H
    c.line(28,33,58,45,d);c.line(30,38,50,46,d);c.line(38,31,56,40,d)                # veins and the seam of the wing covers
    c.line(30,31,42,30,'#b58a62')
    c.rect(18,37,19,41,L);c.rect(22,37,23,41,L);c.rect(5,39,14,41,R);c.rect(14,41,16,45,R)          # training headband with its loose end
    for pts in(((8,37),(5,26),(9,14),(17,8)),((11,37),(12,26),(19,18),(28,15))):leg(c,pts,L,1);leg(c,[(x+1,y) for x,y in pts],K,1)
    eye(c,7,43,WH,3,3,False);c.rect(7,44,8,45,EYE);c.line(5,50,3,53,L);c.line(9,50,8,53,L)
    c.g=[[v and snap(v) for v in row] for row in c.g];return c                       # plain nearest tones, so the browns stay brown
def rat():
    c=C(64,64);F='#7a6f63'
    c.ell(36,46,19,12,F);c.ell(16,44,11,9,F);c.poly([(2,48),(12,38),(12,54)],F);c.ell(22,32,6,6,F);c.ell(22,32,3,4,PINK)
    paws(c,F,19,41)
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
    c.ell(38,46,18,14,F);c.ell(20,34,10,10,F);c.ell(17,15,3,13,F);c.ell(25,15,3,13,F);c.ell(17,13,1,8,PINK);c.ell(25,13,1,8,PINK)
    c.ell(56,46,4,4,'#f4efe6');c.rect(24,48,29,60,F);c.rect(20,58,29,61,light(F,.35));c.rect(36,58,52,61,light(F,.35))
    shade3(c);c.line(38,50,42,46,dark(F,.7));c.line(42,46,49,46,dark(F,.7));eye(c,14,31,EYE,3,4);c.rect(10,38,12,39,PINK);c.rect(13,41,16,43,WH);return c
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
            leg(c,((x0,y0),(mx,my),(x1,min(61,y1+16))),light(body,.12) if s<0 else dark(body,.8))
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
    c.poly([(52,40),(62,26),(62,46)],F);
    for x in(18,42):
        c.rect(x+7,50,x+11,59,dark(F,.75));c.rect(x,50,x+5,60,F);c.rect(x-2,59,x+5,61,dark(F,.55))   # four short legs, dark paws
    shade3(c);eye(c,9,35,EYE,3,3);c.rect(4,40,6,41,EYE);return c
# ---------------- the block: the old bunker (cats) ----------------
def cat_(c,fur,belly=None,stripes=None,s=1.0,eyec='#e9d14a',**kw):
    cx,cy=20,26
    c.ell(38,44,18,16,fur);c.poly([(52,48),(62,24),(64,30),(58,54)],fur)
    c.ell(cx,cy,12,11,fur);c.poly([(10,20),(10,8),(18,16)],fur);c.poly([(22,15),(30,6),(30,20)],fur)
    if belly:c.ell(32,48,8,10,belly)
    if stripes:
        for x in(36,42,48):c.rect(x,32,x+2,46,stripes)
    for x in(20,30):c.rect(x+1,44,x+6,58,fur);c.rect(x-1,58,x+6,61,belly or light(fur,.35))   # front legs with paws
    c.rect(40,58,51,61,belly or light(fur,.35))                                              # hind paw
    shade3(c)
    for x in(21,31,44):c.px(x,60,dark(fur,.5));c.px(x,61,dark(fur,.5))
    if not belly:c.line(28,46,28,57,dark(fur,.7));c.line(36,57,36,50,dark(fur,.7));c.line(36,50,41,45,dark(fur,.7));c.line(41,45,47,45,dark(fur,.7))   # leg and haunch
    catface(c,cx,cy,12,eyec,**kw);return c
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

# ---------------- market square ----------------
def man(c,top,legs,hair,skin=SK,shoes='#f4efe6',bald=False,cap=None,hood=None,sleeves=True):
    c.rect(21,64,30,86,legs);c.rect(34,64,43,86,legs);c.rect(21,64,43,70,legs)
    c.rect(18,86,31,92,shoes);c.rect(33,86,46,92,shoes);c.rect(18,91,31,92,K);c.rect(33,91,46,92,K)
    c.rect(19,42,45,66,top)
    if sleeves:c.rect(13,43,19,56,top);c.rect(45,43,51,56,top);c.rect(14,56,18,61,skin);c.rect(46,56,50,61,skin)
    else:c.rect(13,43,18,61,skin);c.rect(46,43,51,61,skin)
    hand(c,16,63,skin);hand(c,48,63,skin)
    c.rect(29,38,35,42,skin);head(c,skin)
    if hood:c.ell(32,22,19,19,hood);c.ell(32,29,13,12,skin)
    elif not bald:c.ell(32,15,16,8,hair);c.rect(16,14,20,26,hair);c.rect(44,14,48,26,hair)
    if cap:c.ell(32,13,16,8,cap);c.rect(16,14,48,17,cap);c.rect(4,16,22,19,cap)
def face_(c,mouth='flat',brows=None,y=27):
    eyes(c,y,22,35);nose(c,29,33)
    if mouth=='grin':c.rect(27,36,33,36,K);c.px(26,35,K);c.px(34,35,K)
    elif mouth=='sneer':c.rect(27,36,33,36,K);c.px(34,35,K)
    else:c.rect(27,36,33,36,K)
    if brows:c.line(20,y-3,25,y-1,brows);c.line(39,y-1,34,y-3 if False else y-1,brows)
def leglad():
    c=C(64,96);man(c,R,'#3a3f47','#7a4526',sleeves=False);c.rect(12,44,19,52,SK);c.rect(45,44,52,52,SK)
    c.rect(52,58,62,62,'#5a5f6b');c.rect(56,52,58,68,'#3a3f47')   # dumbbell
    shade3(c);face_(c,'grin');return c
def lad():
    c=C(64,96);man(c,'#8a8f99','#2b2f36','#1b1b22',cap='#1b1b22');c.rect(10,58,15,68,'#3f8a4a');c.rect(11,55,14,58,MT)
    shade3(c);face_(c,'sneer');return c
def smoker():
    c=C(64,96);man(c,'#5f8a3a','#3a3f47','#9aa1ad');c.rect(8,34,17,35,WH);c.rect(6,34,7,35,'#f2853a')
    for x,y in((4,28),(2,22),(5,16)):c.ell(x,y,2,2,'#c9ced6')
    shade3(c);face_(c);return c
def bus():
    c=C(64,64);G='#3f9a4a'
    c.rect(2,16,62,52,G);c.rect(2,40,62,44,Y);c.rect(2,14,62,18,dark(G,.8))
    for x in(6,20,34):c.rect(x,22,x+11,34,'#8fd0ff')
    c.rect(48,22,59,46,'#8fd0ff');c.ell(14,54,6,6,'#2b2b2b');c.ell(48,54,6,6,'#2b2b2b');c.ell(14,54,2,2,MT);c.ell(48,54,2,2,MT)
    c.rect(4,8,20,13,'#1b1b22');c.rect(6,9,18,12,Y)
    shade3(c);return c
def scooterkid():
    c=C(64,96);man(c,'#3b6fd1','#4a5a7a','#7a4526',cap=R);c.line(52,64,52,92,MD);c.rect(46,62,58,64,MD);c.rect(40,92,62,93,MD);c.ell(42,93,3,3,K);c.ell(60,93,3,3,K)
    shade3(c);face_(c,'grin');return c
def footy():
    c=C(64,96);man(c,'#4fae4f','#f4efe6','#7a4526');c.ell(10,84,7,7,WH);c.rect(8,80,11,83,K);c.rect(6,86,9,88,K)
    shade3(c);face_(c,'grin');return c
def teen():
    c=C(64,96);man(c,'#2b2f36','#3a3f47','#1b1b22',hood='#2b2f36')
    for y in(48,54,60):c.rect(19,y,45,y+1,'#4a4f5a')
    shade3(c);face_(c,'sneer',y=28);return c
def clothesbin():
    c=C(64,64);G='#2f7a4a'
    c.rect(10,8,54,60,G);c.rect(10,8,54,14,dark(G,.8));c.rect(20,20,44,28,'#1b1b22');c.rect(22,22,30,40,R);c.rect(34,22,40,34,'#3b6fd1');c.rect(16,46,48,52,'#f4efe6')
    shade3(c);eye(c,20,16,R,4,3,False);eye(c,40,16,R,4,3,False);return c
def trolley():
    c=C(64,64);M2='#b9bfc8'
    c.rect(8,14,52,40,M2)
    for x in range(10,52,6):c.rect(x,16,x+1,38,'#7d838d')
    for y in(22,30):c.rect(10,y,50,y+1,'#7d838d')
    c.rect(52,6,54,40,MD);c.rect(52,4,62,8,R);c.rect(12,40,50,44,MD);c.ell(16,52,5,5,'#2b2b2b');c.ell(44,52,5,5,'#2b2b2b')
    shade3(c);eye(c,20,24,R,3,3,False);eye(c,30,24,R,3,3,False);return c
def alarm():
    c=C(64,64);B='#3b6fd1'
    c.rect(4,30,60,48,B);c.poly([(14,30),(20,16),(46,16),(52,30)],B);c.rect(20,19,31,29,'#8fd0ff');c.rect(35,19,46,29,'#8fd0ff')
    c.ell(16,50,6,6,'#2b2b2b');c.ell(48,50,6,6,'#2b2b2b');c.rect(28,8,36,14,R);c.rect(2,36,6,40,Y);c.rect(58,36,62,40,'#f4efe6')
    for x,y in((20,6),(44,6),(32,2)):c.rect(x,y,x+1,y+3,Y)
    shade3(c);return c
def gull():
    c=C(64,64);bird(c,'#f4f1ea','#f2c14e',tail='#9aa1ad',legs='#f2c14e');c.ell(44,38,12,7,'#9aa1ad')
    shade3(c);eye(c,17,25,EYE,3,3);c.rect(4,30,10,31,R);return c
def warden():
    c=C(64,96);man(c,'#1f2a4a','#1f2a4a','#2b2420',shoes='#1b1b22',cap='#1f2a4a');c.rect(19,56,45,58,Y);c.rect(28,12,36,15,Y)
    c.rect(4,52,14,66,'#2b2f36');c.rect(6,54,12,58,'#8fd0ff')
    shade3(c);face_(c);return c
def wetrat():
    c=C(64,64);F='#5f7a8e'
    c.ell(36,46,19,11,F);c.ell(16,44,11,9,F);c.poly([(2,48),(12,38),(12,54)],F);c.ell(22,33,6,6,F);c.ell(22,33,3,4,PINK)
    paws(c,F,19,41);c.line(54,50,62,54,PINK)
    for x,y in((30,24),(44,28),(52,36)):c.ell(x,y,2,3,'#8fd0ff')
    c.rect(6,60,58,62,'#8fd0ff')
    shade3(c);eye(c,10,42,EYE,3,3);c.rect(1,47,3,49,PINK);return c
def carp():
    c=C(64,64);O='#f08a2a'
    c.ell(30,36,22,13,O);c.poly([(50,36),(62,24),(62,48)],O);c.poly([(24,24),(34,14),(40,24)],O);c.ell(28,42,12,5,'#f4c07a')
    for x,y in((26,32),(34,30),(38,38),(30,38)):c.ell(x,y,2,2,'#d8662a')
    shade3(c);eye(c,12,32,EYE,3,3);c.line(4,40,1,48,'#c9b36a');return c
def mergran():
    c=C(64,96);T='#3f9a8a'
    c.poly([(20,66),(44,66),(40,84),(52,94),(28,90),(24,80)],T)
    c.rect(19,42,45,66,'#8a5ab8');c.rect(13,43,19,56,'#8a5ab8');c.rect(45,43,51,56,'#8a5ab8');hand(c,16,60);hand(c,48,60)
    c.rect(29,38,35,42,SK);head(c);c.ell(32,16,17,10,'#e9ecef');c.rect(15,16,21,34,'#e9ecef');c.rect(43,16,49,34,'#e9ecef')
    c.rect(50,48,54,62,'#c8a040');c.rect(46,46,58,48,Y)
    shade3(c);face_(c,'grin');return c
def rollman():
    c=C(64,96);man(c,'#8a8f99','#3a3f47','#7a4526');c.rect(0,40,14,76,WH);c.ell(7,40,7,3,'#e9e3d8');c.ell(7,40,2,1,'#b9b3a8')
    shade3(c);face_(c);return c
def pigeon():
    c=C(64,64);bird(c,'#8a93a6','#4a4f5a',legs=R);c.ell(20,36,6,5,'#5aa07a')
    shade3(c);eye(c,17,25,'#e86a3a',3,3);return c
def dryer():
    c=C(64,64)
    c.rect(10,6,54,46,'#f4efe6');c.rect(14,40,50,44,'#c9ced6');c.rect(26,46,38,52,MT)
    for x in(22,30,38):c.line(x,54,x-2,62,'#8fd0ff')
    shade3(c);eye(c,18,16,R,8,4,False);eye(c,38,16,R,8,4,False);c.line(16,12,26,15,K);c.line(48,12,38,15,K);c.rect(22,28,42,32,K);c.rect(24,28,40,29,WH);return c
def door():
    c=C(64,96);D='#2f8a8a'
    c.rect(8,4,56,92,D);c.rect(14,10,50,40,dark(D,.85));c.rect(14,48,50,86,dark(D,.85));c.rect(20,18,44,22,R);c.rect(48,46,54,54,Y)
    shade3(c);eye(c,22,58,EYE,4,4);eye(c,38,58,EYE,4,4);c.rect(26,70,38,71,K);return c
def gaz():
    c=C(128,128);S=SK
    c.rect(38,86,58,118,'#2b2f36');c.rect(70,86,90,118,'#2b2f36');c.rect(32,116,58,124,WH);c.rect(70,116,96,124,WH)
    c.rect(34,52,94,90,WH);c.rect(18,54,34,84,S);c.rect(94,54,110,84,S);c.ell(26,86,8,8,S);c.ell(102,86,8,8,S)
    c.line(48,52,64,70,Y);c.line(80,52,64,70,Y);c.line(49,52,65,70,Y);c.line(79,52,63,70,Y);c.ell(64,72,3,3,Y)
    c.rect(56,44,72,54,S);c.ell(64,30,22,22,S);c.ell(42,32,3,5,S);c.ell(86,32,3,5,S)
    c.rect(104,74,116,90,R);c.rect(104,74,116,76,MT)   # a can
    shade3(c)
    eye(c,52,26,EYE,5,6);eye(c,70,26,EYE,5,6);c.rect(48,20,58,22,K);c.rect(68,20,78,22,K);c.rect(62,36,66,37,dark(S,.8));c.rect(56,42,72,43,K);c.px(73,41,K)
    for x,y in((50,42),(54,46),(60,48),(66,48),(72,46),(76,42)):c.rect(x,y,x+1,y,dark(S,.8))
    return c
def pidge():
    c=C(128,128);G='#9aa3b5'
    c.ell(72,76,40,32,G);c.poly([(104,70),(126,52),(124,92)],dark(G,.85));c.ell(40,44,20,20,G);c.ell(40,62,14,10,'#6aa88a')
    c.poly([(22,44),(4,50),(22,54)],'#4a4f5a');c.rect(56,104,60,122,R);c.rect(80,104,84,122,R);c.rect(50,120,64,124,R);c.rect(74,120,90,124,R)
    c.rect(26,14,54,24,Y);[c.poly([(x,14),(x+4,4),(x+8,14)],Y) for x in(26,36,46)];c.ell(40,19,2,2,R)
    shade3(c);eye(c,30,38,'#e86a3a',6,6);c.line(26,32,38,36,K);c.line(26,33,38,37,K);return c

# ---------------- the street: MKD and the care home ----------------
GREY='#e3e6ea'
def oldie(c,top,legs,hair=GREY,**kw):man(c,top,legs,hair,shoes='#5a4a3a',**kw)
def customer():
    c=C(64,96);man(c,R,'#3a3f47','#e3b04a',cap=Y);shade3(c);face_(c,'sneer');c.line(20,24,25,26,K);c.line(44,24,39,26,K);return c
def refill():
    c=C(64,96);man(c,Y,'#4a5a7a','#2b2420');c.rect(4,46,14,68,R);c.rect(4,46,14,48,WH);c.rect(10,36,11,46,WH)
    shade3(c);face_(c,'grin');return c
def kiosk():
    c=C(64,96);c.rect(14,8,50,92,'#e9ecef');c.rect(18,14,46,46,'#2b2f36');c.rect(22,18,42,24,R);c.rect(22,28,36,31,Y);c.rect(22,35,40,38,'#5aa845');c.rect(26,58,38,62,'#2b2f36')
    shade3(c);eye(c,24,40,'#8fd0ff',3,3,False);eye(c,36,40,'#8fd0ff',3,3,False);return c
def mascot():
    c=C(64,96);man(c,Y,R,'#e3b04a',bald=True)
    c.ell(32,24,24,18,'#e0a040');c.rect(8,26,56,32,'#4f9a3a');c.rect(10,32,54,38,'#8a4a2a');c.ell(32,40,22,6,'#e0a040')
    for x in(20,30,40):c.px(x,14,WH)
    shade3(c);eye(c,22,20,EYE,4,5);eye(c,38,20,EYE,4,5);c.rect(26,44,38,45,K);return c
def toddler():
    c=C(64,96)
    c.rect(24,72,30,88,'#3b6fd1');c.rect(34,72,40,88,'#3b6fd1');c.rect(22,88,31,92,R);c.rect(33,88,42,92,R)
    c.rect(20,52,44,74,'#e05a9a');c.rect(15,54,20,66,SK);c.rect(44,54,49,66,SK);hand(c,17,67);hand(c,47,67)
    c.ell(32,36,15,15,SK);c.ell(32,24,14,8,'#e3b04a');c.ell(18,30,3,3,'#e3b04a');c.ell(46,30,3,3,'#e3b04a')
    c.line(50,66,58,30,Y);c.line(51,66,59,30,R)
    shade3(c);eye(c,25,36,EYE,3,4);eye(c,36,36,EYE,3,4);c.ell(32,45,3,2,K);return c
def relative():
    c=C(64,96);man(c,'#5a4a6a','#2b2f36','#2b2420');c.rect(22,34,42,35,'#2b2420')
    shade3(c);face_(c);c.rect(20,23,26,24,K);c.rect(38,23,44,24,K);return c
def visitor():
    c=C(64,96);man(c,'#3b6fd1','#4a5a7a','#e3b04a')
    c.line(8,62,6,44,'#4f9a3a');c.ell(6,40,4,4,R);c.ell(2,44,3,3,R);c.ell(10,44,3,3,'#f07a9a')
    shade3(c);face_(c,'grin');return c
def inheritor():
    c=C(64,96);oldie(c,'#2b2f36','#2b2f36');c.poly([(27,42),(32,56),(37,42)],WH);c.rect(31,46,33,56,R)
    c.rect(0,62,16,76,'#6b4a2a');c.rect(4,58,12,62,'#6b4a2a')
    shade3(c);face_(c,'sneer');return c
def stan():
    c=C(64,96);oldie(c,'#8a5a34','#4a5a7a');c.ell(32,56,16,10,'#8a5a34')
    c.rect(0,52,18,56,'#c9ced6');c.ell(8,48,6,4,'#c06a2a');c.ell(14,48,3,3,'#5aa845')
    shade3(c);face_(c,'grin');return c
def trayman():
    c=C(64,96);oldie(c,'#9ab8d0','#4a5a7a');c.rect(0,58,22,60,R);c.ell(8,54,4,3,'#f4efe6');c.rect(14,52,18,57,'#c06a2a')
    shade3(c);face_(c);return c
def dinnerlady():
    c=C(64,96);oldie(c,'#f4efe6','#4a5a7a');c.ell(32,10,15,6,WH);c.rect(52,20,54,62,MT);c.ell(53,18,5,4,MT)
    shade3(c);face_(c,'sneer');return c
def pudding():
    c=C(64,64);M2='#b9bfc8'
    c.rect(8,26,52,46,M2)
    for x in range(10,52,6):c.rect(x,28,x+1,44,'#7d838d')
    c.rect(52,16,54,46,MD);c.rect(52,14,62,18,R);c.ell(16,54,5,5,'#2b2b2b');c.ell(44,54,5,5,'#2b2b2b')
    c.ell(30,20,14,8,'#f4d0a0');c.ell(30,14,10,6,'#f0a0c0');c.ell(30,6,3,3,R)
    shade3(c);return c
def temp():
    c=C(64,96);man(c,'#8fc0e8','#8fc0e8','#7a4526');shade3(c);face_(c);c.rect(20,31,26,32,'#9a8aa8');c.rect(37,31,43,32,'#9a8aa8');return c
def cleaner():
    c=C(64,96);man(c,'#2f8a7a','#3a3f47','#2b2420');c.rect(4,40,6,86,MD);c.rect(0,86,16,92,MT)
    shade3(c);face_(c);return c
def manager():
    c=C(64,96);man(c,'#2b2f36','#2b2f36','#5a3a2a');c.rect(0,48,14,70,'#8a5a34');c.rect(2,50,12,68,WH)
    shade3(c);face_(c,'sneer');return c
def matron():
    c=C(64,96);oldie(c,WH,WH,hair='#2b2420');c.rect(22,6,42,12,WH);c.rect(30,7,34,11,R);c.rect(30,50,34,56,R);c.rect(28,52,36,54,R)
    shade3(c);face_(c,'sneer');return c
def commando():
    c=C(64,96);oldie(c,'#4f6b3a','#4f6b3a',cap='#4f6b3a');c.rect(4,40,6,92,'#6b4a2a')
    shade3(c);face_(c,'sneer');c.line(20,24,26,26,K);c.line(44,24,38,26,K);return c
def spotter():
    c=C(64,96);oldie(c,'#8a6a44','#4a5a7a');shade3(c);face_(c)
    c.rect(20,24,30,32,'#2b2f36');c.rect(34,24,44,32,'#2b2f36');c.rect(22,26,28,30,'#8fd0ff');c.rect(36,26,42,30,'#8fd0ff');return c
def squadron():
    c=C(64,64)
    c.rect(4,40,56,50,R);c.rect(46,24,50,40,MD);c.rect(42,22,54,24,MD);c.ell(12,54,6,6,'#2b2b2b');c.ell(48,54,6,6,'#2b2b2b')
    c.rect(18,22,34,40,'#4f6b3a');c.ell(26,14,7,7,SK);c.ell(26,9,7,4,GREY)
    shade3(c);eye(c,22,13,EYE,2,2,False);eye(c,28,13,EYE,2,2,False);return c
def whisperer():
    c=C(64,96);oldie(c,'#6a4a9a','#3a3f47')
    for x,y in((6,38),(56,34)):c.ell(x,y,7,5,'#8a93a6');c.ell(x-4 if x<32 else x+4,y-4,4,4,'#8a93a6')
    shade3(c);face_(c,'grin');return c
def eileen():
    c=C(128,128);P='#9a6ac8';W2='#e9ecef'
    c.poly([(36,64),(92,64),(100,120),(28,120)],P);c.rect(24,66,36,100,P);c.rect(92,66,104,100,P);c.ell(30,104,6,6,SK);c.ell(98,104,6,6,SK)
    c.rect(106,40,110,122,'#6b4a2a');c.ell(102,40,8,5,'#6b4a2a')
    c.rect(56,52,72,64,SK);c.ell(64,36,24,24,SK)
    c.ell(64,22,28,16,W2);[c.ell(x,y,8,8,W2) for x,y in((38,26),(90,26),(48,10),(80,10),(64,6),(36,42),(92,42))]
    c.ell(48,80,4,4,Y);c.ell(48,80,2,2,R)
    shade3(c)
    for x in(48,68):c.rect(x,32,x+12,32,Y);c.rect(x,44,x+12,44,Y);c.rect(x,32,x,44,Y);c.rect(x+12,32,x+12,44,Y)
    c.rect(60,36,68,36,Y);c.line(48,44,40,64,Y)
    eye(c,52,36,EYE,4,5);eye(c,72,36,EYE,4,5);c.rect(56,52,72,53,R);c.line(46,28,58,30,K);c.line(82,28,70,30,K)
    return c

# ---------------- Hafenost (region): living objects of the harbour, warehouses and offices ----------------
CARD='#c9a46a';STEEL='#8a93a0';SAFE='#f2a23a';UNION=R;MGMT='#3b6fd1'
def mood(c,x1,x2,y,m='angry',col=EYE,w=4,h=5,mouth=True,my=None,mw=8):
    eye(c,x1,y,col,w,h);eye(c,x2,y,col,w,h)
    if m=='angry':c.line(x1-2,y-4,x1+w,y-1,K);c.line(x2+w+1,y-4,x2-1,y-1,K)
    elif m=='tired':c.rect(x1,y,x1+w-1,y+1,dark(SK,.9) if False else '#6d737d');c.rect(x2,y,x2+w-1,y+1,'#6d737d')
    elif m=='smug':c.line(x1-1,y-2,x1+w,y-3,K);c.line(x2-1,y-3,x2+w,y-2,K)
    if mouth:
        my=my or y+h+4;cx=(x1+x2+w)//2
        if m=='happy' or m=='smug':c.rect(cx-mw//2,my,cx+mw//2,my,K);c.px(cx-mw//2-1,my-1,K);c.px(cx+mw//2+1,my-1,K)
        elif m=='shout':c.ell(cx,my+1,3,3,K);c.ell(cx,my+2,1,1,R)
        else:c.rect(cx-mw//2,my,cx+mw//2,my,K);c.px(cx-mw//2-1,my+1,K);c.px(cx+mw//2+1,my+1,K)
def legs2(c,x1,x2,y,col=K,l=8):c.rect(x1,y,x1+2,y+l,col);c.rect(x2,y,x2+2,y+l,col);c.rect(x1-2,y+l,x1+3,y+l+1,col);c.rect(x2-1,y+l,x2+4,y+l+1,col)
def arms2(c,y,x1=6,x2=58,col=K):c.line(x1+8,y,x1,y+10,col);c.line(x2-8,y,x2,y+10,col)
def parcel():
    c=C(64,64);c.rect(10,14,54,52,CARD);c.rect(29,14,35,52,'#e8d8a0');c.rect(10,30,54,34,'#e8d8a0');c.rect(14,40,26,48,WH);legs2(c,18,42,52,K,6)
    shade3(c);mood(c,16,40,20,'happy');return c
def palletmimic():
    c=C(64,64);W2='#b8864a'
    for y in(30,40,50):c.rect(4,y,60,y+5,W2)
    for x in(4,30,56):c.rect(x,30,x+4,56,dark(W2,.85))
    c.poly([(8,30),(56,30),(50,20),(14,20)],'#5a2a1a');[c.poly([(x,30),(x+3,24),(x+6,30)],WH) for x in range(12,50,8)]
    shade3(c);eye(c,20,36,Y,4,3,False);eye(c,40,36,Y,4,3,False);return c
def forklift():
    c=C(64,64);c.rect(14,24,48,48,SAFE);c.rect(20,8,44,24,'#8fd0ff');c.rect(18,6,46,8,K);c.rect(4,10,7,56,STEEL);c.rect(0,50,14,53,STEEL)
    c.ell(22,54,6,6,'#2b2b2b');c.ell(42,54,6,6,'#2b2b2b')
    shade3(c);mood(c,24,36,13,'happy',w=3,h=4);c.ell(22,30,2,2,'#f07a9a');c.ell(44,30,2,2,'#f07a9a');return c
def hermit():
    c=C(64,64);B='#2f7a8a';c.rect(4,14,60,56,B)
    for x in range(8,60,6):c.rect(x,16,x+1,54,dark(B,.85))
    c.rect(26,30,38,56,'#1b1b22');c.ell(32,40,4,4,SK);c.rect(30,44,34,56,'#8a6a44');c.ell(32,36,5,3,GREY)
    shade3(c);eye(c,30,39,EYE,2,2,False);eye(c,33,39,EYE,2,2,False);return c
def clockin():
    c=C(64,64);c.rect(14,6,50,58,'#9aa1ad');c.rect(18,10,46,26,'#2b2f36');c.rect(20,12,44,24,'#5aa845');c.rect(24,40,40,52,CARD);c.rect(26,34,38,40,K)
    shade3(c);mood(c,22,36,14,'tired',col='#1b3a1b',w=4,h=4,mouth=False);c.rect(26,21,38,21,'#1b3a1b');return c
def locker():
    c=C(64,96);c.rect(14,4,50,92,'#5a7a9a');c.rect(14,4,50,6,dark('#5a7a9a',.8))
    for y in(10,14,18):c.rect(20,y,44,y+1,K)
    c.rect(44,46,47,54,MT)
    shade3(c);mood(c,22,36,30,'smug');c.rect(18,80,46,82,'#3a5a7a');return c
def urn():
    c=C(64,64);c.ell(32,34,18,22,MT);c.rect(14,14,50,18,STEEL);c.rect(28,6,36,14,STEEL);c.rect(46,40,58,44,STEEL);c.rect(54,44,58,50,STEEL);legs2(c,20,40,54,STEEL,4)
    for x,y in((26,2),(34,0),(40,4)):c.ell(x,y,2,2,WH)
    shade3(c);mood(c,22,36,28,'tired');return c
def pie():
    c=C(64,64);c.ell(32,40,26,14,'#d9a04a');c.ell(32,34,24,10,'#e8b860');[c.rect(x,30,x+3,32,'#a86a2a') for x in(18,30,42)];c.rect(10,44,54,50,'#c8903a')
    shade3(c);mood(c,22,38,34,'smug',w=3,h=4,my=44);return c
def poster():
    c=C(64,96);c.rect(8,6,56,90,WH);c.rect(12,10,52,50,'#6fb7ff');c.poly([(14,50),(32,22),(50,50)],'#8a93a0');c.rect(14,60,50,64,MGMT);c.rect(18,70,46,72,K);c.rect(20,76,44,78,K)
    shade3(c);mood(c,22,38,30,'happy',col=EYE,w=3,h=4);return c
def drone():
    c=C(64,64);c.rect(20,24,44,38,'#e9ecef');[c.rect(x,20,x+16,22,K) for x in(2,46)];c.rect(8,22,10,28,K);c.rect(52,22,54,28,K);c.line(20,26,10,22,K);c.line(44,26,54,22,K)
    c.rect(24,40,40,54,CARD);c.line(24,38,24,40,K);c.line(40,38,40,40,K)
    shade3(c);eye(c,26,28,MGMT,3,3);eye(c,35,28,MGMT,3,3);return c
def checkout():
    c=C(64,96);c.rect(10,30,54,92,'#e9ecef');c.rect(14,10,50,36,'#2b2f36');c.rect(16,12,48,34,'#5aa845');c.rect(10,56,54,60,'#2b2f36');c.rect(40,64,50,70,R)
    shade3(c);mood(c,20,36,18,'angry',col='#1b3a1b',w=4,h=4,mouth=False);c.rect(24,28,40,29,'#1b3a1b');c.rect(14,4,22,8,R);return c
def report():
    c=C(64,96);c.rect(10,8,54,90,WH);c.rect(10,8,54,20,MGMT);c.rect(16,30,48,31,K);c.rect(16,36,44,37,K)
    for i,h in enumerate((10,18,14,26)):c.rect(18+i*8,80-h,22+i*8,80,R if i==3 else MGMT)
    shade3(c);mood(c,20,38,42,'smug',w=3,h=4);return c
def flask():
    c=C(64,96);c.rect(20,20,44,88,'#5a8a6a');c.rect(22,10,42,20,STEEL);c.rect(24,4,40,10,'#5a8a6a');legs2(c,24,36,88,K,4)
    shade3(c);mood(c,24,36,40,'tired');return c
def picketsign():
    c=C(64,96);c.rect(8,6,56,44,WH);c.rect(12,12,52,18,UNION);c.rect(14,24,50,26,K);c.rect(30,44,34,92,'#8a5a34')
    shade3(c);mood(c,18,40,30,'shout',w=3,h=4,my=36);return c
def brazier():
    c=C(64,64);c.rect(14,24,50,60,'#6d737d');[c.rect(14,y,50,y+1,'#4a4f57') for y in(32,44,54)]
    c.poly([(16,24),(24,6),(30,18),(36,2),(42,16),(48,24)],SAFE);c.poly([(22,24),(28,12),(34,20),(40,10),(44,24)],Y)
    shade3(c);mood(c,22,36,36,'happy',w=3,h=4);return c
def rulebook():
    c=C(64,96);c.rect(8,10,56,88,'#8a2a2a');c.rect(10,12,54,86,'#a83a3a');c.rect(14,18,50,24,Y);c.rect(52,10,56,88,'#f4efe6')
    shade3(c);mood(c,18,38,40,'angry');c.rect(16,60,48,62,Y);return c
def scanback():
    c=C(64,64);c.rect(6,12,58,52,WH);[c.rect(x,16,x+(2 if x%3 else 1),40,K) for x in range(10,56,4)]
    c.rect(4,30,60,31,R)
    shade3(c);eye(c,20,44,EYE,3,3);eye(c,40,44,EYE,3,3);return c
def picker():
    c=C(64,96);c.rect(18,30,46,70,SAFE);c.rect(22,10,42,28,'#e9ecef');c.rect(30,70,34,82,STEEL);c.ell(32,86,10,4,'#2b2b2b')
    c.line(18,40,4,56,STEEL);c.line(46,40,60,30,STEEL);c.rect(56,24,62,30,STEEL)
    shade3(c);eye(c,26,16,R,4,4,False);eye(c,34,16,R,4,4,False);c.rect(24,50,40,56,WH);c.rect(26,52,38,53,K);return c
def conveyor():
    c=C(64,64);c.rect(2,30,62,40,'#3a3f47');[c.ell(x,35,4,4,STEEL) for x in(8,22,36,50)];c.rect(4,40,6,58,STEEL);c.rect(58,40,60,58,STEEL)
    c.rect(18,14,36,30,CARD);c.rect(40,20,52,30,CARD)
    shade3(c);mood(c,20,30,18,'angry',w=2,h=3,mouth=False);return c
def orgchart():
    c=C(64,96);c.rect(6,6,58,90,WH);c.rect(26,12,38,22,MGMT);c.line(32,22,32,30,K);c.line(14,30,50,30,K)
    for x in(10,26,42):c.line(x+6,30,x+6,36,K);c.rect(x,36,x+12,44,MGMT if x!=26 else R)
    shade3(c);mood(c,20,38,60,'smug',w=3,h=4);return c
def cranehook():
    c=C(64,96);c.rect(30,0,34,40,K);c.rect(22,40,42,52,SAFE);c.poly([(26,52),(38,52),(40,76),(32,88),(20,80),(24,76),(30,80),(32,74)],STEEL)
    shade3(c);eye(c,26,44,EYE,3,3);eye(c,35,44,EYE,3,3);return c
def lashing():
    c=C(64,64);c.rect(4,26,60,34,Y);c.rect(22,20,42,40,STEEL);c.rect(26,24,38,36,'#4a4f57')
    shade3(c);mood(c,26,34,26,'tired',w=3,h=3,mouth=False);return c
def foghorn():
    c=C(64,64);c.poly([(10,26),(54,6),(54,58),(10,38)],'#c9a040');c.rect(2,26,10,38,'#8a6a2a');c.rect(4,38,8,58,K)
    for x in(56,60):c.line(x,24,x+2,40,K)
    shade3(c);mood(c,26,40,26,'shout',w=3,h=4,my=34);return c
def minutes():
    c=C(64,96);c.rect(10,8,54,90,'#f4efe6');[c.rect(16,y,48,y,'#7d838d') for y in range(20,86,6)];c.rect(10,8,54,12,UNION)
    shade3(c);mood(c,20,38,36,'tired',w=3,h=4);return c
def sorterarm():
    c=C(64,96);c.rect(20,80,44,92,STEEL);c.rect(28,50,36,80,SAFE);c.line(32,50,52,24,SAFE);c.line(33,50,53,24,SAFE);c.line(34,50,54,24,SAFE);c.rect(48,14,58,24,STEEL)
    c.ell(32,50,6,6,'#4a4f57')
    shade3(c);eye(c,50,17,R,3,3,False);eye(c,54,17,R,2,3,False);return c
def tapegun():
    c=C(64,64);c.ell(24,26,16,16,'#8a6a2a');c.ell(24,26,6,6,'#c9a46a');c.rect(28,34,52,42,R);c.rect(40,42,48,60,R);c.rect(48,30,60,34,STEEL)
    shade3(c);mood(c,14,26,20,'smug',w=3,h=3,mouth=False);return c
def shrinkwrap():
    c=C(64,64);c.rect(4,14,60,56,'#9aa1ad');c.rect(12,22,52,48,'#2b2f36');c.ell(32,35,16,10,'#f2853a');c.rect(4,48,60,56,'#6d737d')
    shade3(c);eye(c,20,26,Y,4,4);eye(c,40,26,Y,4,4);c.rect(26,40,38,41,Y);return c
def dashboard():
    c=C(64,64);c.rect(2,8,62,48,'#2b2f36');c.rect(4,10,60,46,'#1f3a5a');c.rect(28,48,36,58,'#2b2f36');c.rect(18,58,46,60,'#2b2f36')
    for i,h in enumerate((8,14,10,20,26)):c.rect(8+i*10,42-h,13+i*10,42,'#5aa845' if i<4 else R)
    shade3(c);mood(c,14,44,14,'smug',col=WH,w=3,h=3,mouth=False);return c
def boxstack():
    c=C(64,96)
    for y,col in((60,'#c8323b'),(30,'#2f7a8a'),(0,SAFE)):c.rect(4,y+2,60,y+30,col);[c.rect(x,y+4,x+1,y+28,dark(col,.85)) for x in range(8,60,6)]
    shade3(c);mood(c,18,40,40,'angry');return c
def gullsteward():
    c=C(64,64);bird(c,'#f4f1ea','#f2c14e',tail='#9aa1ad',legs='#f2c14e');c.rect(26,34,46,38,UNION);c.rect(30,30,42,34,WH)
    shade3(c);eye(c,17,25,EYE,3,3);c.line(15,22,21,24,K);return c
def reefer():
    c=C(64,64);c.rect(4,8,60,58,'#e9ecef');[c.rect(8,y,56,y+1,'#b9bfc8') for y in range(14,56,6)];c.ell(32,32,12,12,'#8fd0ff');c.ell(32,32,3,3,STEEL)
    shade3(c);mood(c,12,46,14,'tired',w=3,h=3,mouth=False);return c
def galley():
    c=C(64,64);c.rect(8,20,56,60,'#2b2f36');c.rect(12,30,52,52,'#4a4f57');c.rect(8,14,56,20,'#6d737d');c.ell(22,12,6,3,'#8a2a2a');c.ell(42,12,6,3,'#8a2a2a')
    c.rect(16,40,48,44,SAFE)
    shade3(c);mood(c,20,38,30,'angry',col=Y,w=4,h=3,mouth=False);return c
def dvan():
    c=C(64,64);c.rect(2,18,48,48,WH);c.poly([(48,24),(58,30),(62,48),(48,48)],WH);c.rect(50,28,58,36,'#8fd0ff');c.rect(8,28,40,32,MGMT)
    c.ell(14,50,6,6,'#2b2b2b');c.ell(48,50,6,6,'#2b2b2b')
    shade3(c);eye(c,52,30,EYE,2,3);eye(c,56,30,EYE,2,3);return c
def cargobike():
    c=C(64,64);c.rect(4,26,30,44,'#5aa845');c.ell(12,52,8,8,'#2b2b2b');c.ell(50,52,8,8,'#2b2b2b');c.ell(12,52,5,5,'#9aa1ad');c.ell(50,52,5,5,'#9aa1ad')
    c.line(30,44,50,52,K);c.line(30,44,44,24,K);c.rect(40,20,50,22,K);c.line(44,24,40,44,K)
    shade3(c);mood(c,8,20,30,'tired',w=3,h=3,mouth=False);return c
def charger():
    c=C(64,96);c.rect(16,10,48,92,'#5aa845');c.rect(20,16,44,34,'#1b1b22');c.poly([(30,18),(26,28),(32,28),(28,34),(38,24),(32,24),(36,18)],Y)
    c.line(48,50,58,70,K);c.rect(54,70,60,78,K)
    shade3(c);mood(c,22,36,44,'angry',w=3,h=4);return c
def fridgelorry():
    c=C(64,64);c.rect(2,10,44,48,'#e9ecef');c.rect(44,22,62,48,MGMT);c.rect(48,26,58,34,'#8fd0ff');c.ell(12,50,6,6,'#2b2b2b');c.ell(50,50,6,6,'#2b2b2b')
    for i in range(5):c.poly([(8+i*7,24),(10+i*7,20),(12+i*7,24),(10+i*7,28)],Y if i<2 else '#b9bfc8')
    shade3(c);eye(c,50,28,EYE,2,3);eye(c,54,28,EYE,2,3);return c
def skittles():
    c=C(64,96)
    for x,y in((14,40),(32,30),(50,40)):c.ell(x,y+30,7,14,WH);c.ell(x,y+10,5,6,WH);c.rect(x-5,y+18,x+5,y+20,R)
    shade3(c)
    for x,y in((14,40),(32,30),(50,40)):eye(c,x-3,y+8,EYE,2,3,False);eye(c,x+1,y+8,EYE,2,3,False)
    return c
def bingo():
    c=C(64,96);man(c,'#8a2a6a','#2b2f36','#c9a040');c.ell(8,58,6,6,'#f2c14e');c.rect(6,56,10,60,K)
    shade3(c);face_(c,'grin');return c
def jukebox():
    c=C(64,96);c.ell(32,24,24,20,'#c8323b');c.rect(8,24,56,90,'#c8323b');c.ell(32,26,18,14,Y);c.rect(14,46,50,72,'#2b2f36');c.rect(14,80,50,86,'#8a2a2a')
    for i in range(6):c.rect(18+i*5,50,20+i*5,68,'#8fd0ff' if i%2 else '#f07a9a')
    shade3(c);mood(c,22,36,20,'shout',w=3,h=4,my=28);return c
def tombola():
    c=C(64,64);c.ell(32,30,22,20,'#f2c14e');c.ell(32,30,16,14,'#e88aa0');c.rect(28,50,36,58,STEEL);c.rect(16,58,48,60,STEEL);c.line(54,30,62,22,STEEL)
    for x,y in((26,24),(36,30),(30,36)):c.ell(x,y,3,2,'#c8323b')
    shade3(c);mood(c,22,36,18,'happy',w=3,h=3,mouth=False);return c
def cableloom():
    c=C(64,64)
    for i,col in enumerate((R,MGMT,Y,'#5aa845',K)):c.line(4,20+i*6,60,44-i*4,col);c.line(4,21+i*6,60,45-i*4,col)
    c.ell(32,32,12,10,'#2b2f36')
    shade3(c);eye(c,26,28,Y,3,3,False);eye(c,35,28,Y,3,3,False);return c
def chatbot():
    c=C(64,64);c.rect(10,10,54,44,'#e9ecef');c.poly([(18,44),(14,56),(28,44)],'#e9ecef');c.rect(30,2,34,10,STEEL);c.ell(32,2,3,3,R)
    shade3(c);eye(c,20,20,MGMT,5,6);eye(c,38,20,MGMT,5,6);c.rect(24,34,40,35,K);c.px(23,33,K);c.px(41,33,K);return c
def serverrack():
    c=C(64,96);c.rect(12,4,52,92,'#2b2f36')
    for y in range(10,88,10):c.rect(16,y,48,y+6,'#4a4f57');c.px(44,y+3,'#5aa845');c.px(40,y+3,R)
    for x,y in((20,0),(40,2)):c.ell(x,y,3,2,'#f2853a')
    shade3(c);mood(c,20,36,30,'tired',col=Y,w=4,h=3,mouth=False);return c
def aiassist():
    c=C(64,64);c.ell(32,32,22,22,'#8a5ab8');c.ell(32,32,16,16,'#b98ae8');c.ell(32,32,8,8,WH)
    for a in range(0,360,45):
        import math;x=32+int(28*math.cos(math.radians(a)));y=32+int(28*math.sin(math.radians(a)));c.ell(x,y,2,2,'#b98ae8')
    shade3(c);eye(c,26,28,EYE,3,4);eye(c,35,28,EYE,3,4);c.rect(28,38,36,38,K);return c
def chairstack():
    c=C(64,96)
    for i in range(4):y=20+i*16;c.rect(12,y,52,y+4,'#6d737d');c.line(14,y+4,10,y+14,'#4a4f57');c.line(50,y+4,54,y+14,'#4a4f57')
    shade3(c);mood(c,20,38,8,'angry',w=3,h=4,mouth=False);return c
def megaphone():
    c=C(64,64);c.poly([(14,26),(54,10),(54,54),(14,38)],WH);c.rect(44,10,54,54,UNION);c.rect(6,26,14,38,'#2b2f36');c.rect(14,38,20,52,'#2b2f36')
    shade3(c);mood(c,24,36,26,'shout',w=3,h=3,my=33);return c
def duplicator():
    c=C(64,64);c.rect(6,24,58,54,'#6d737d');c.ell(32,24,18,8,'#9aa1ad');c.rect(46,14,50,24,K);c.rect(50,12,58,16,K);c.rect(14,54,50,60,'#d8c8f8')
    shade3(c);mood(c,20,38,32,'tired',w=3,h=3);return c
def faxmachine():
    c=C(64,64);c.rect(6,26,58,54,'#e9e3d8');c.rect(10,30,30,40,'#2b2f36');c.rect(36,30,54,34,K);c.rect(14,10,50,26,WH);c.rect(2,20,10,44,'#2b2f36')
    shade3(c);mood(c,14,22,32,'smug',col='#5aa845',w=3,h=3,mouth=False);return c
def shelftower():
    c=C(64,96);c.rect(10,4,54,80,SAFE);[c.rect(12,y,52,y+2,'#8a5a1a') for y in(20,40,60)]
    for y in(8,26,46):c.rect(16,y,28,y+11,CARD);c.rect(32,y+2,46,y+11,'#2f7a8a')
    c.rect(12,80,52,86,'#2b2f36');c.ell(18,88,4,4,K);c.ell(46,88,4,4,K)
    shade3(c);eye(c,22,64,EYE,4,4);eye(c,38,64,EYE,4,4);return c
def gridshuttle():
    c=C(64,64);c.rect(8,22,56,48,'#2f7a8a');c.rect(8,18,56,22,'#5aa8b8');c.ell(14,52,4,4,K);c.ell(50,52,4,4,K);c.rect(24,4,40,18,CARD)
    shade3(c);mood(c,18,38,30,'happy',col=WH,w=4,h=3,mouth=False);return c
def blastfreezer():
    c=C(64,96);c.rect(8,4,56,92,'#e9ecef');c.rect(8,4,22,92,'#c9eaf8');c.rect(26,10,52,88,'#8fd0ff')
    for x,y in((30,20),(44,40),(34,64)):c.poly([(x,y),(x+3,y-4),(x+6,y),(x+3,y+4)],WH)
    shade3(c);mood(c,30,42,44,'shout',w=3,h=4,my=52);return c
def digitaltwin():
    c=C(64,96);man(c,'#3b9ae8','#2b6ab8','#5ab8f8',shoes='#8fd0ff',skin='#8fd0ff')
    for y in range(4,94,6):c.rect(0,y,63,y,None) if False else None
    shade3(c);eye(c,22,27,WH,3,4,False);eye(c,35,27,WH,3,4,False)
    for y in range(6,94,5):
        for x in range(64):
            if c.g[y][x] and c.g[y][x]!=K:c.g[y][x]=light(c.g[y][x],.35)
    return c
# Hafenost bosses (128x128)
def bigman(c,top,legs,hair,skin=SK,bald=False,cap=None,beard=None,shoes='#2b2f36'):
    c.rect(38,86,58,118,legs);c.rect(70,86,90,118,legs);c.rect(32,116,58,124,shoes);c.rect(70,116,96,124,shoes)
    c.rect(32,52,96,92,top);c.rect(18,54,32,86,top);c.rect(96,54,110,86,top);c.ell(25,90,7,7,skin);c.ell(103,90,7,7,skin)
    c.rect(56,44,72,54,skin);c.ell(64,30,22,22,skin);c.ell(42,32,3,5,skin);c.ell(86,32,3,5,skin)
    if not bald:c.ell(64,14,22,10,hair);c.rect(42,12,48,30,hair);c.rect(80,12,86,30,hair)
    if cap:c.ell(64,12,22,9,cap);c.rect(42,13,86,17,cap);c.rect(22,15,48,19,cap)
    if beard:c.rect(46,36,82,46,beard);c.ell(64,46,16,8,beard)
def bigface(c,m='angry',skin=SK):
    eye(c,52,26,EYE,5,6);eye(c,70,26,EYE,5,6)
    if m=='angry':c.line(46,20,58,24,K);c.line(46,21,58,25,K);c.line(82,20,70,24,K);c.line(82,21,70,25,K)
    else:c.rect(48,20,58,21,K);c.rect(70,20,80,21,K)
    c.rect(62,36,66,37,dark(skin,.8))
def brunhilde():
    c=C(128,128);bigman(c,UNION,'#2b2f36','#c8a040');c.ell(64,8,10,8,'#c8a040');c.rect(32,62,96,66,WH)
    c.rect(102,40,106,96,'#8a5a34');c.rect(92,20,124,42,WH);c.rect(96,26,120,30,UNION)
    shade3(c);bigface(c);c.ell(64,44,4,3,K);c.ell(64,45,2,1,R);return c
def kevin():
    c=C(128,128);bigman(c,MGMT,'#2b2f36','#e3b04a');c.poly([(56,52),(64,68),(72,52)],WH);c.rect(62,56,66,80,'#f2853a')
    c.rect(0,50,18,80,'#e9ecef');c.rect(2,54,16,60,'#5aa845');c.rect(2,64,12,70,R)
    shade3(c);bigface(c,'smug');c.rect(54,42,74,43,K);c.px(53,41,K);c.px(75,41,K);return c
def horst():
    c=C(128,128);bigman(c,'#8a2a2a','#3a3f47','#6b5a48',cap='#2b2f36',beard='#6b5a48');c.rect(32,70,96,74,Y)
    c.poly([(104,40),(122,30),(122,60),(104,50)],WH);c.rect(100,40,104,50,UNION)
    shade3(c);bigface(c);return c
def twins():
    c=C(128,128)
    for ox in(0,64):
        c.rect(ox+8,70,ox+56,90,SAFE);c.rect(ox+44,20,ox+50,70,'#2b2f36');c.rect(ox+38,16,ox+56,22,'#2b2f36');c.rect(ox+4,90,ox+60,96,STEEL);c.ell(ox+14,104,6,6,K);c.ell(ox+50,104,6,6,K)
    shade3(c)
    for ox in(0,64):mood(c,ox+16,ox+32,74,'angry',w=4,h=4,mouth=False)
    return c
def optimiser():
    c=C(128,128);c.rect(30,40,98,108,'#9aa1ad');c.rect(38,10,90,40,'#e9ecef');c.rect(42,14,86,36,'#1f3a5a');c.rect(40,108,52,124,STEEL);c.rect(76,108,88,124,STEEL)
    c.rect(10,50,30,58,STEEL);c.rect(98,50,118,58,STEEL);c.rect(46,56,82,96,'#2b2f36')
    for i in range(4):c.line(50,60+i*9,78,64+i*7,'#5aa845')
    shade3(c);eye(c,52,20,R,8,6,False);eye(c,70,20,R,8,6,False);c.rect(56,30,72,31,R);return c
def unit9():
    c=C(128,128);c.rect(34,44,94,104,'#2b2f36');c.ell(64,26,24,20,'#4a4f57');c.rect(40,104,56,124,'#4a4f57');c.rect(72,104,88,124,'#4a4f57')
    c.rect(14,48,34,90,'#4a4f57');c.rect(94,48,114,90,'#4a4f57');c.rect(44,56,84,70,Y);c.rect(48,60,80,66,K)
    c.rect(100,90,124,100,'#e9ecef')
    shade3(c);eye(c,50,20,R,10,6,False);eye(c,68,20,R,10,6,False);c.rect(54,34,74,35,R);return c

FOES={'mouse':mouse,'roach':roach,'rat':rat,'roomba':roomba,'goose':goose,'hen':hen,'rabbit':rabbit,'rooster':rooster,
      'ropekid':ropekid,'twolessons':twolessons,'champ':champ,'favourite':favourite,'spider':spider,'toad':toad,'marten':marten,'matriarch':matriarch,
      'cat':cat,'kitten':kitten,'tomcat':tomcat,'enforcer':enforcer,'bigred':bigred,
      'leglad':leglad,'lad':lad,'smoker':smoker,'bus':bus,'kid':scooterkid,'footy':footy,'teen':teen,'clothesbin':clothesbin,'trolley':trolley,'alarm':alarm,
      'gull':gull,'warden':warden,'wetrat':wetrat,'carp':carp,'mergran':mergran,'rollman':rollman,'pigeon':pigeon,'dryer':dryer,'door':door,'gaz':gaz,'pidge':pidge,
      'customer':customer,'refill':refill,'kiosk':kiosk,'mascot':mascot,'toddler':toddler,'relative':relative,'visitor':visitor,'inheritor':inheritor,
      'stan':stan,'trayman':trayman,'dinnerlady':dinnerlady,'pudding':pudding,'temp':temp,'cleaner':cleaner,'manager':manager,'matron':matron,
      'commando':commando,'spotter':spotter,'squadron':squadron,'whisperer':whisperer,'eileen':eileen,
      'parcel':parcel,'palletmimic':palletmimic,'forklift':forklift,'hermit':hermit,'clockin':clockin,'locker':locker,'urn':urn,'pie':pie,'poster':poster,'drone':drone,'checkout':checkout,'report':report,'flask':flask,'picketsign':picketsign,'brazier':brazier,'rulebook':rulebook,'scanback':scanback,'picker':picker,'conveyor':conveyor,'orgchart':orgchart,'cranehook':cranehook,'lashing':lashing,'foghorn':foghorn,'minutes':minutes,'sorterarm':sorterarm,'tapegun':tapegun,'shrinkwrap':shrinkwrap,'dashboard':dashboard,'boxstack':boxstack,'gullsteward':gullsteward,'reefer':reefer,'galley':galley,'dvan':dvan,'cargobike':cargobike,'charger':charger,'fridgelorry':fridgelorry,'skittles':skittles,'bingo':bingo,'jukebox':jukebox,'tombola':tombola,'cableloom':cableloom,'chatbot':chatbot,'serverrack':serverrack,'aiassist':aiassist,'chairstack':chairstack,'megaphone':megaphone,'duplicator':duplicator,'faxmachine':faxmachine,'shelftower':shelftower,'gridshuttle':gridshuttle,'blastfreezer':blastfreezer,'digitaltwin':digitaltwin,'brunhilde':brunhilde,'kevin':kevin,'twins':twins,'optimiser':optimiser,'horst':horst,'unit9':unit9}
# ---------------- trade grounds (scavenging, fishing, cooking, gardening, jewelling) ----------------
import math
FRIDGE='#e9ecef';SOIL='#6b4a2e';WATER='#3a6f8f';GOLD='#f2c14e'
def fridgemimic():
    c=C(64,96);c.rect(12,4,52,90,FRIDGE);c.rect(12,34,52,36,'#b9bfc8');c.rect(46,12,48,28,STEEL);c.rect(46,42,48,60,STEEL)
    c.rect(14,62,50,74,'#8a2a2a');[c.poly([(x,62),(x+3,68),(x+6,62)],WH) for x in range(15,48,7)];[c.poly([(x,74),(x+3,69),(x+6,74)],WH) for x in range(18,46,7)]
    c.rect(18,40,24,44,'#5aa845');c.rect(30,10,40,18,'#f07a9a')
    shade3(c);mood(c,18,34,44,'angry',col=Y,w=5,h=4,mouth=False);return c
def sortbot():
    c=C(64,96);c.rect(18,30,46,68,'#5aa845');c.rect(22,8,42,28,'#e9ecef');c.rect(28,68,36,80,STEEL);c.ell(32,86,12,5,'#2b2b2b')
    c.line(18,40,6,58,STEEL);c.line(46,40,58,58,STEEL);c.rect(2,58,10,64,STEEL);c.rect(54,58,62,64,STEEL)
    c.rect(24,44,40,56,'#2f7a3a');c.poly([(28,46),(36,46),(32,54)],WH)
    shade3(c);eye(c,25,14,'#5aa845',4,4,False);eye(c,35,14,'#5aa845',4,4,False);c.rect(27,22,37,22,K);return c
def bulkysofa():
    c=C(64,64);c.rect(4,22,60,52,'#8a5a3a');c.rect(0,30,10,54,'#7a4a2a');c.rect(54,30,63,54,'#7a4a2a');c.rect(10,38,54,46,'#a8704a')
    c.rect(6,54,10,60,K);c.rect(54,54,58,60,K);c.line(30,38,30,46,'#6a3a1a');c.rect(40,24,48,30,'#f2c14e')
    shade3(c);mood(c,18,36,28,'tired',w=5,h=3,mouth=True,my=36,mw=10);return c
def bucketcrab():
    c=C(64,64);c.poly([(16,26),(48,26),(44,58),(20,58)],WH);c.rect(14,22,50,26,'#c9ced6');c.rect(18,34,46,40,MGMT)
    c.ell(32,22,14,8,'#e8643a');c.ell(8,16,6,5,'#e8643a');c.ell(56,16,6,5,'#e8643a');c.line(14,20,18,22,'#e8643a');c.line(50,20,46,22,'#e8643a')
    c.rect(24,10,26,16,'#e8643a');c.rect(38,10,40,16,'#e8643a')
    shade3(c);eye(c,23,6,EYE,4,4);eye(c,37,6,EYE,4,4);return c
def wisheel():
    c=C(64,64)
    pts=[(4+i*2,32+int(10*math.sin(i/3.0))) for i in range(28)]
    for x,y in pts:c.ell(x,y,4,5,'#4a6a3a')
    c.ell(8,30,7,7,'#4a6a3a')
    for x,y in pts[6::5]:c.ell(x,y,2,2,GOLD)
    shade3(c);eye(c,4,26,Y,3,3);c.line(2,34,10,35,K);return c
def wellkeeper():
    c=C(64,64);c.ell(34,38,26,16,'#5a6a5a');c.poly([(58,38),(63,24),(63,52)],'#4a5a4a');c.ell(30,46,18,6,'#8a9a7a')
    c.line(10,40,0,50,K);c.line(10,42,2,56,K);c.line(12,36,0,30,K)
    for x in(26,36,46):c.ell(x,30,3,2,GOLD)
    shade3(c);mood(c,12,22,32,'smug',col=Y,w=4,h=4,mouth=False);c.rect(6,44,18,45,K);return c
def starter():
    c=C(64,64);c.poly([(18,24),(46,24),(48,60),(16,60)],'#c9eaf8');c.rect(16,18,48,24,'#c9ced6')
    c.ell(32,20,20,10,'#efe0b8');c.ell(14,30,6,10,'#efe0b8');c.ell(50,34,6,12,'#efe0b8');c.rect(18,32,46,58,'#efe0b8')
    for x,y in((24,40),(38,48),(30,54)):c.ell(x,y,2,2,'#d8c494')
    shade3(c);mood(c,22,36,24,'happy',w=4,h=4,my=34);return c
def runcrate():
    c=C(64,96);c.rect(10,20,54,60,'#c99a5a');[c.rect(10,y,54,y+1,'#8a6a3a') for y in(32,46)];c.rect(10,20,12,60,'#8a6a3a');c.rect(52,20,54,60,'#8a6a3a')
    for x,col in((18,'#5aa845'),(30,'#e8643a'),(42,'#f2c14e')):c.ell(x,18,5,5,col)
    legs2(c,20,40,60,K,24);c.line(10,30,2,44,K);c.line(54,30,62,44,K)
    shade3(c);mood(c,20,36,36,'shout',w=4,h=4,my=48);return c
def stockpot():
    c=C(64,64);c.rect(8,22,56,58,STEEL);c.ell(32,22,24,6,'#6a4a2a');c.rect(0,28,8,32,'#4a4f57');c.rect(56,28,63,32,'#4a4f57')
    for x,y in((20,10),(34,6),(44,12)):c.ell(x,y,3,3,'#e9e3d8')
    c.ell(18,22,3,2,'#8a5a3a');c.ell(42,22,4,2,'#c8a040')
    shade3(c);mood(c,18,38,34,'angry',w=5,h=4,my=46,mw=12);return c
def wormball():
    c=C(64,64)
    for i in range(40):a=i*0.9;r=6+(i%5)*3;x=32+int(r*math.cos(a));y=36+int(r*math.sin(a)*0.8);c.ell(x,y,3,3,'#d88a8a' if i%2 else '#c87a7a')
    shade3(c);eye(c,26,32,EYE,3,4);eye(c,36,32,EYE,3,4);c.rect(29,40,35,40,K);return c
def heaprat():
    c=rat_base('#8a7a5a');c.ell(48,30,10,6,'#5aa845');c.rect(44,26,52,28,'#8ac85a')
    shade3(c);eye(c,10,42,R,3,3);c.rect(1,47,3,49,PINK);return c
def rat_base(F):
    c=C(64,64)
    c.ell(36,46,19,12,F);c.ell(16,44,11,9,F);c.poly([(2,48),(12,38),(12,54)],F);c.ell(22,32,6,6,F);c.ell(22,32,3,4,PINK)
    paws(c,F,19,41);c.line(54,50,62,54,PINK);c.line(54,51,62,55,PINK);return c
def badger():
    c=C(64,64);c.ell(38,44,22,14,'#4a4a4a');c.ell(16,40,12,10,WH);c.poly([(2,44),(12,34),(14,50)],WH)
    c.rect(10,32,14,48,'#1b1b22');c.rect(20,32,24,48,'#1b1b22');c.rect(26,54,32,60,K);c.rect(46,54,52,60,K)
    c.rect(32,32,46,44,'#c8323b');c.rect(36,36,42,40,GOLD)   # committee rosette
    shade3(c);eye(c,11,38,WH,2,2,False);eye(c,21,38,WH,2,2,False);c.rect(1,44,4,46,K);return c
def nguard():
    c=C(64,96);man(c,'#2b3a5a','#1f2a40','#7a7a7a',shoes='#1b1b22',cap='#2b3a5a');c.rect(23,46,29,50,GOLD);c.rect(19,62,45,64,'#1b1b22')
    c.rect(50,56,56,70,'#4a4f57');c.ell(53,54,4,3,'#f8e08a')
    shade3(c);face_(c,'flat','#5a5a5a');return c
def cashcounter():
    c=C(64,64);c.rect(8,20,56,56,'#9aa1ad');c.rect(14,26,50,36,'#1f3a2a');c.rect(16,42,48,50,'#4a4f57');c.rect(20,8,44,20,'#7ac87a')
    for x in range(18,48,6):c.rect(x,8,x+2,20,'#5aa85a')
    shade3(c);c.rect(18,29,22,33,'#7af07a');c.rect(42,29,46,33,'#7af07a');c.rect(26,32,38,32,'#7af07a');return c
def lasergrid():
    c=C(64,64);c.rect(2,4,8,60,'#4a4f57');c.rect(56,4,62,60,'#4a4f57')
    for y in range(12,58,9):c.line(8,y,56,y+(4 if y%2 else -4),'#ff4a4a')
    for y in range(12,58,9):c.ell(5,y,2,2,R);c.ell(59,y,2,2,R)
    shade3(c);mood(c,22,36,24,'angry',col='#ff7a7a',w=4,h=3,mouth=False);return c
def tipmagnet():
    c=C(64,64);c.rect(30,0,34,14,K);c.ell(32,26,22,12,'#c8323b');c.rect(10,26,54,36,'#c8323b');c.rect(10,32,54,36,STEEL)
    for x,y,col in((16,46,'#e9ecef'),(30,50,GOLD),(44,44,MGMT)):c.rect(x,y,x+6,y+4,col)
    shade3(c);mood(c,20,38,24,'smug',col=Y,w=4,h=3,mouth=False);return c
def baler():
    c=C(64,96);c.rect(8,10,56,90,'#3b6fd1');c.rect(14,40,50,80,'#2b2f36');c.rect(14,40,50,46,'#9aa1ad');c.rect(18,60,46,78,CARD)
    c.rect(26,2,38,10,STEEL)
    shade3(c);mood(c,18,38,20,'angry',col=Y,w=5,h=4,my=32,mw=12);return c
def tippiano():
    c=C(64,64);c.rect(4,10,60,46,'#3a2a1a');c.rect(4,34,60,40,WH);[c.rect(x,34,x+2,37,K) for x in range(8,58,6)];c.rect(8,46,12,60,'#3a2a1a');c.rect(52,46,56,60,'#3a2a1a')
    c.rect(18,14,46,22,'#6a5a3a')
    shade3(c);mood(c,18,40,22,'tired',w=5,h=4,mouth=False);c.rect(26,30,38,30,K);return c
def canalmud():
    c=C(64,64);c.ell(32,42,26,18,'#5a4a32');c.ell(22,26,10,10,'#5a4a32');c.ell(44,24,8,8,'#5a4a32')
    c.rect(36,46,52,48,'#9aa1ad');c.ell(20,50,4,3,'#c8323b')   # a bit of trolley and a crisp packet
    shade3(c);mood(c,22,38,34,'smug',col=Y,w=4,h=4,my=44);return c
def lockpike():
    c=C(64,64);c.ell(36,34,24,9,'#5a7a4a');c.poly([(58,34),(63,24),(63,44)],'#4a6a3a');c.poly([(2,32),(14,28),(14,38)],'#5a7a4a')
    c.rect(4,30,14,31,WH);c.rect(20,40,34,42,'#d8e0c8')
    c.ell(20,48,6,6,'#c8323b');c.ell(20,48,3,3,None) if False else None;c.rect(18,42,22,44,STEEL)
    shade3(c);eye(c,12,28,Y,3,3);return c
def narrowboat():
    c=C(64,64);c.rect(2,30,62,46,'#2f6a3a');c.rect(10,18,50,30,'#c8323b');c.rect(2,42,62,46,'#1f4a2a')
    for x in(14,26,38):c.ell(x+3,24,3,3,GOLD)
    c.rect(54,10,56,30,K);c.ell(55,8,3,3,'#9aa1ad')
    shade3(c);mood(c,6,18,34,'angry',col=Y,w=4,h=4,mouth=False);return c
def icebag():
    c=C(64,64);c.poly([(14,10),(50,10),(56,58),(8,58)],'#3b9a5a');c.rect(14,6,50,12,'#2f7a4a');c.ell(32,40,14,10,'#7ac87a')
    for x,y in((26,38),(32,42),(38,38)):c.ell(x,y,3,3,'#5aa845')
    for x,y in((12,20),(52,30)):c.poly([(x,y),(x+2,y-3),(x+4,y),(x+2,y+3)],WH)
    shade3(c);mood(c,20,38,22,'tired',w=4,h=4,mouth=False);return c
def rogueice():
    c=C(64,64);c.rect(10,22,54,58,WH);c.ell(32,22,22,6,'#f0d0e0');c.rect(10,30,54,40,'#c8323b');c.rect(14,32,50,38,WH)
    c.ell(22,16,8,6,'#f8b8c8');c.ell(40,14,8,7,'#8a5a3a');c.ell(30,10,6,5,'#f8f0d8')
    shade3(c);mood(c,18,40,44,'smug',w=4,h=4,my=54);c.rect(18,34,46,35,R);return c
def freezerdoor():
    c=C(64,96);c.rect(6,2,58,94,'#c9ced6');c.rect(12,8,52,88,'#e9ecef');c.rect(44,40,52,52,STEEL);c.rect(12,8,52,14,'#8fd0ff')
    for x,y in((18,20),(40,24),(24,70)):c.poly([(x,y),(x+3,y-4),(x+6,y),(x+3,y+4)],'#c9eaf8')
    shade3(c);mood(c,18,32,32,'angry',col='#3b9ae8',w=5,h=5,my=46,mw=12);return c
def tunnelworm():
    c=C(64,64)
    for i in range(30):x=4+i*2;y=40+int(12*math.sin(i/4.0));c.ell(x,y,5,6,'#d88a8a' if i%3 else '#c87070')
    c.ell(6,38,8,8,'#d88a8a')
    shade3(c);eye(c,2,34,EYE,3,3);eye(c,8,34,EYE,3,3);c.rect(2,42,8,42,K);return c
def helmetmole():
    c=C(64,64);c.ell(34,44,22,14,'#3a3030');c.ell(16,42,10,9,'#3a3030');c.ell(4,44,4,3,PINK)
    c.ell(18,30,12,7,'#f2c14e');c.rect(6,32,30,34,'#d8a830');c.ell(8,46,5,3,'#f2b8b8');c.ell(46,56,6,3,'#f2b8b8')
    shade3(c);eye(c,12,38,EYE,2,2,False);return c
def rootball():
    c=C(64,64);c.ell(32,30,20,18,'#7a5a3a');c.ell(32,30,14,12,SOIL)
    for a in range(0,360,30):x=32+int(30*math.cos(math.radians(a)));y=30+int(28*math.sin(math.radians(a)));c.line(32,30,x,y,'#8a6a4a');c.line(33,30,x+1,y,'#8a6a4a')
    c.rect(26,10,30,14,'#5aa845')
    shade3(c);mood(c,22,36,26,'angry',col=Y,w=4,h=4,mouth=False);return c
def revdoor():
    c=C(64,96);c.ell(32,10,26,6,'#4a4f57');c.ell(32,88,26,6,'#4a4f57');c.rect(30,10,34,88,STEEL)
    c.rect(8,14,30,86,'#8fd0ff');c.rect(34,18,54,82,'#bfe6ff');c.rect(8,14,10,86,STEEL);c.rect(52,18,54,82,STEEL)
    shade3(c);mood(c,14,22,40,'tired',w=3,h=4,mouth=False);return c
def qticket():
    c=C(64,96);c.rect(26,40,38,90,'#4a4f57');c.rect(14,4,50,44,'#c8323b');c.rect(18,10,46,22,'#1b1b22');c.rect(30,44,34,60,WH)
    for i,x in enumerate((20,29,38)):c.rect(x,12,x+6,20,'#ff7a3a')
    c.rect(20,86,44,92,'#2b2f36')
    shade3(c);mood(c,20,36,28,'angry',col=Y,w=4,h=4,mouth=False);return c
def nightsafe():
    c=C(64,96);c.rect(10,14,54,90,'#6d737d');c.rect(16,22,48,30,'#2b2f36');c.rect(18,25,46,27,GOLD);c.ell(32,60,12,12,'#9aa1ad');c.ell(32,60,4,4,K)
    for a in range(0,360,45):c.px(32+int(9*math.cos(math.radians(a))),60+int(9*math.sin(math.radians(a))),K)
    shade3(c);mood(c,18,40,38,'smug',w=4,h=4,mouth=False);return c
def binbag():
    c=C(64,64);c.ell(32,40,24,20,'#2b2f36');c.poly([(26,22),(32,10),(38,22)],'#2b2f36');c.rect(28,8,36,10,Y)
    c.ell(20,34,4,6,'#4a4f57');c.ell(44,46,5,4,'#4a4f57')
    shade3(c);mood(c,22,36,34,'happy',col=Y,w=4,h=4,my=46);return c
def gasbubble():
    c=C(64,64);c.ell(30,36,24,22,'#b8d878');c.ell(22,28,6,5,'#e8f8c8');c.rect(52,6,54,26,'#e9d8a8');c.ell(53,4,3,4,'#f2853a');c.ell(53,2,2,2,Y)
    shade3(c);mood(c,20,34,34,'shout',w=4,h=4,my=44);return c
def compactor():
    c=C(64,64);c.rect(4,14,60,58,'#f2a23a');c.rect(10,22,54,50,'#2b2f36');c.rect(14,34,50,46,'#c8323b');c.rect(16,30,30,34,'#8fd0ff')
    c.rect(4,8,60,14,'#4a4f57');[c.rect(x,14,x+4,18,'#1b1b22') for x in range(6,58,8)]
    shade3(c);mood(c,16,40,26,'angry',col=Y,w=6,h=4,mouth=False);return c
def swimtrolley():
    c=C(64,64);c.rect(0,44,63,63,WATER);c.poly([(8,14),(56,14),(50,42),(14,42)],STEEL)
    for x in range(14,52,6):c.line(x,16,x+2,40,'#6d737d')
    c.rect(54,6,58,16,STEEL);c.rect(46,4,62,6,'#c8323b');c.line(0,46,63,46,'#8fd0ff')
    shade3(c);mood(c,22,36,24,'happy',col=EYE,w=4,h=4,mouth=False);return c
def keyshoal():
    c=C(64,64)
    for x,y in((10,14),(36,10),(22,30),(48,30),(12,46),(38,50)):
        c.ell(x+4,y+4,5,5,'#2b2f36');c.rect(x+8,y+3,x+18,y+5,MT);c.rect(x+14,y+5,x+16,y+8,MT)
    shade3(c)
    for x,y in((10,14),(36,10),(22,30),(48,30),(12,46),(38,50)):c.px(x+3,y+3,WH);c.px(x+5,y+3,WH)
    return c
def sunkferry():
    c=C(64,64);c.poly([(2,26),(62,30),(56,54),(8,52)],'#e9e3d8');c.rect(14,14,44,28,'#e9e3d8');c.rect(26,4,32,14,'#c8323b')
    c.rect(2,40,62,44,'#3b6fd1');c.ell(20,48,6,4,'#5a7a4a');c.ell(44,24,5,4,'#5a7a4a')
    for x in(18,26,34):c.ell(x,20,2,2,'#2b2f36')
    shade3(c);mood(c,14,40,32,'tired',col=EYE,w=5,h=4,mouth=False);return c
def dishwasher():
    c=C(64,64);c.rect(6,6,58,60,STEEL);c.rect(12,16,52,52,'#c9ced6');c.rect(12,8,52,14,'#2b2f36');c.rect(16,10,22,12,'#5aa845')
    for x,y in((10,20),(54,30),(8,48)):c.ell(x,y,3,3,'#e9f6ff')
    shade3(c);mood(c,20,38,26,'shout',w=4,h=4,my=38);return c
def flambe():
    c=C(64,64);c.ell(32,50,24,6,'#c9ced6');c.ell(32,46,18,6,'#a85a2a')
    c.poly([(16,44),(22,14),(28,30),(32,4),(38,28),(44,16),(48,44)],'#f2853a');c.poly([(22,44),(28,24),(32,34),(36,22),(42,44)],Y)
    shade3(c);mood(c,24,36,34,'happy',col=EYE,w=3,h=4,mouth=False);return c
def deepfryer():
    c=C(64,64);c.rect(6,20,58,58,STEEL);c.rect(10,14,54,22,'#c8a040');c.rect(14,4,18,20,K);c.rect(14,4,30,6,K);c.rect(40,30,52,38,'#2b2f36')
    for x,y in((22,10),(36,8),(46,12)):c.ell(x,y,2,2,'#e8d080')
    shade3(c);mood(c,14,28,30,'angry',col=Y,w=4,h=4,my=46);c.ell(46,34,2,2,R);return c
def rotpumpkin():
    c=C(64,64);c.ell(32,38,26,20,'#d8782a');[c.line(x,20,x,56,'#b8582a') for x in(20,32,44)];c.rect(30,12,34,20,'#5a4a2a');c.ell(46,46,6,4,'#6a8a4a')
    shade3(c);c.poly([(18,32),(26,32),(22,26)],'#2b1b12');c.poly([(38,32),(46,32),(42,26)],'#2b1b12');c.rect(22,42,42,46,'#2b1b12');c.rect(26,42,28,44,'#d8782a');return c
def fruitflies():
    c=C(64,64)
    for i in range(24):x=10+(i*17)%46;y=10+(i*29)%44;c.ell(x,y,2,2,'#3a2a1a');c.px(x-1,y-2,'#c9eaf8');c.px(x+1,y-2,'#c9eaf8')
    shade3(c)
    for i in range(24):x=10+(i*17)%46;y=10+(i*29)%44;c.px(x,y,R)
    return c
def slurrytank():
    c=C(64,64);c.ell(32,30,26,20,'#5a7a5a');c.rect(6,30,58,52,'#5a7a5a');c.ell(32,52,26,6,'#5a7a5a');c.rect(10,52,14,60,K);c.rect(50,52,54,60,K)
    c.poly([(44,34),(52,40),(60,58),(36,58)],'#7a6a3a');c.rect(28,8,36,12,STEEL)
    shade3(c);mood(c,18,36,26,'tired',col=Y,w=5,h=4,my=38);return c
def depositbox():
    c=C(64,64);c.rect(6,18,58,52,'#9aa1ad');c.rect(10,22,54,48,'#c9ced6');c.ell(46,35,4,4,STEEL);c.rect(10,44,54,50,'#8a2a2a')
    [c.poly([(x,44),(x+3,40),(x+6,44)],WH) for x in range(12,50,7)];c.rect(16,26,30,30,GOLD)
    shade3(c);mood(c,16,30,32,'angry',w=4,h=4,mouth=False);return c
def coinsorter():
    c=C(64,96);c.rect(14,20,50,84,'#3b6fd1');c.poly([(14,20),(50,20),(42,6),(22,6)],'#9aa1ad')
    for i,col in enumerate((GOLD,MT,'#c87a3a')):c.rect(18+i*10,66,24+i*10,82,col)
    c.rect(20,34,44,46,'#1b1b22');c.ell(32,4,4,2,GOLD)
    shade3(c);c.rect(23,38,26,42,'#7af07a');c.rect(38,38,41,42,'#7af07a');c.rect(28,52,36,52,K);return c
def goldtrolley():
    c=C(64,64);c.rect(6,36,58,44,STEEL);c.ell(14,50,5,5,K);c.ell(50,50,5,5,K);c.rect(54,14,58,36,STEEL)
    for x,y in((10,28),(24,28),(38,28),(17,20),(31,20),(24,12)):c.poly([(x,y+8),(x+2,y),(x+12,y),(x+14,y+8)],GOLD)
    shade3(c);mood(c,20,34,38,'smug',col=EYE,w=4,h=3,mouth=False);return c
# trade bosses (128x128)
def squawk():
    c=C(128,128);c.ell(70,80,40,30,'#f4f1ea');c.ell(40,48,22,20,'#f4f1ea');c.poly([(18,50),(0,56),(18,60)],'#f2c14e');c.ell(12,58,3,2,R)
    c.poly([(96,70),(126,50),(124,100)],'#9aa1ad');c.ell(80,82,22,14,'#d8dadf')
    c.rect(60,108,64,124,'#f2c14e');c.rect(80,108,84,124,'#f2c14e');c.rect(54,122,68,124,'#f2c14e');c.rect(76,122,90,124,'#f2c14e')
    c.poly([(26,30),(56,30),(52,20),(30,20)],'#1f2a40');c.poly([(30,20),(41,8),(52,20)],'#1f2a40');c.rect(26,28,56,30,GOLD);c.ell(41,18,3,3,GOLD)   # admiral's hat
    c.rect(58,70,82,74,GOLD);c.rect(58,78,82,82,GOLD)
    shade3(c);eye(c,32,40,EYE,5,5);c.line(28,34,40,38,K);c.line(28,35,40,39,K);return c
def ironjaw():
    c=C(128,128);c.ell(70,64,54,20,'#4a6a3a');c.poly([(118,64),(127,40),(127,88)],'#3a5a2a');c.poly([(0,60),(24,50),(24,74)],'#4a6a3a')
    c.ell(70,74,40,8,'#c8d8a8');c.poly([(60,44),(80,30),(90,46)],'#3a5a2a');c.poly([(60,84),(76,98),(84,84)],'#3a5a2a')
    for x in range(4,24,4):c.poly([(x,62),(x+2,58),(x+4,62)],WH)
    c.rect(2,62,24,63,K);c.ell(30,90,10,10,'#c8323b');c.ell(30,90,5,5,'#1b1b22');c.rect(26,74,34,82,STEEL)   # bike lock
    shade3(c);eye(c,20,54,Y,6,6);c.line(16,50,28,54,K);return c
def motherdough():
    c=C(128,128);c.poly([(30,60),(98,60),(104,124),(24,124)],'#c9eaf8');c.rect(26,52,102,60,STEEL)
    c.ell(64,52,48,24,'#efe0b8');c.ell(20,70,12,22,'#efe0b8');c.ell(108,76,12,24,'#efe0b8');c.rect(32,64,96,120,'#efe0b8')
    c.rect(54,6,74,30,WH);c.ell(64,8,16,8,WH)   # chef's hat
    for x,y in((44,80),(80,96),(60,108),(88,70)):c.ell(x,y,4,3,'#d8c494')
    shade3(c);mood(c,46,74,44,'smug',w=7,h=7,my=62,mw=20);return c
def champmarrow():
    c=C(128,128);c.ell(64,70,58,34,'#4a8a3a');[c.line(10,70+d,118,70+d//2,'#8ac85a') for d in(-16,0,16)]
    c.rect(110,62,124,72,'#6a5a2a');c.rect(16,22,40,46,'#c8323b');c.poly([(20,46),(16,60),(26,50),(36,60),(32,46)],'#c8323b');c.ell(28,34,6,6,GOLD)
    c.line(4,96,0,124,'#5aa845');c.line(120,96,126,124,'#5aa845')
    shade3(c);mood(c,44,72,60,'angry',col=EYE,w=7,h=7,my=80,mw=18);return c
def timelock():
    c=C(128,128);c.ell(64,64,58,58,'#6d737d');c.ell(64,64,48,48,'#9aa1ad');c.ell(64,64,14,14,'#4a4f57')
    for a in range(0,360,30):x=64+int(40*math.cos(math.radians(a)));y=64+int(40*math.sin(math.radians(a)));c.rect(x-2,y-2,x+2,y+2,K)
    for a in range(0,360,60):x=64+int(20*math.cos(math.radians(a)));y=64+int(20*math.sin(math.radians(a)));c.line(64,64,x,y,'#4a4f57')
    c.rect(38,92,90,106,'#1b1b22');c.rect(42,95,86,103,'#ff5a3a')
    shade3(c);mood(c,44,76,40,'angry',col=Y,w=8,h=6,mouth=False);c.rect(46,96,50,102,Y);c.rect(56,96,60,102,Y);c.rect(70,96,74,102,Y);c.rect(80,96,84,102,Y);return c
TRADE_FOES={n:globals()[n] for n in 'fridgemimic sortbot bulkysofa bucketcrab wisheel wellkeeper starter runcrate stockpot wormball heaprat badger nguard cashcounter lasergrid tipmagnet baler tippiano canalmud lockpike narrowboat icebag rogueice freezerdoor tunnelworm helmetmole rootball revdoor qticket nightsafe binbag gasbubble compactor swimtrolley keyshoal sunkferry dishwasher flambe deepfryer rotpumpkin fruitflies slurrytank depositbox coinsorter goldtrolley squawk ironjaw motherdough champmarrow timelock'.split()}
FOES.update(TRADE_FOES)

# ---------------- pets (Paket 5 G1, 21.12.2026): 64x64 like the other animals; drawn facing left like the foes, then
# flipped, because pets walk beside the hero and face right. Stored as pet_<id>, so spr('pet_'+id) shows them big ----------------
def _pet(f):
    def g():return f().flip()
    return g
def p_bunny():
    c=C(64,64);F='#a8aeb6';SP='#6c7380'
    c.ell(38,46,18,14,F);c.ell(20,34,10,10,F);c.ell(18,12,3,11,F);c.ell(26,12,3,11,F);c.ell(18,12,1,8,PINK);c.ell(26,12,1,8,PINK)
    c.ell(56,46,4,4,'#f4efe6');c.rect(22,56,30,59,F);c.rect(40,56,48,59,F)
    for x,y,r in((34,40,3),(44,48,4),(30,52,2),(48,38,2),(24,28,2)):c.ell(x,y,r,r-1 if r>2 else r,SP)
    shade3(c);eye(c,14,31,EYE,3,4);c.rect(10,38,12,39,PINK);return c
def p_chris():
    c=C(64,64);B='#2b2f36';bird(c,B,Y,comb=R,tail='#177d7d',legs=Y);c.ell(42,40,9,5,'#474d58')
    c.ell(54,52,5,4,'#f4efe6')   # the egg she just laid
    shade3(c);eye(c,17,25,Y,3,3);return c
def p_shinken():return cat_(C(64,64),'#7d838d',belly='#c9ced6',eyec='#f2c14e')
def p_luminol():return cat_(C(64,64),'#9aa3ad',belly='#d8ccbf',stripes='#6c7380',eyec='#94d26a')
def p_purli():
    c=C(64,64);F='#7d6450'
    c.ell(38,44,22,17,F);c.poly([(54,48),(62,24),(64,30),(58,54)],F)
    c.ell(20,26,13,12,F);c.poly([(9,20),(9,7),(18,15)],F);c.poly([(22,14),(31,5),(31,20)],F);c.ell(32,48,10,11,'#a99b8b')
    for x in(38,45,52):c.rect(x,30,x+2,46,'#4f463e')
    c.rect(26,57,33,61,F);c.rect(42,57,49,61,F)
    shade3(c);catface(c,20,26,12,'#f2c14e');return c
def p_vilma():
    c=C(64,64);F='#8a5a34'
    c.ell(36,44,22,9,F);c.ell(14,34,9,8,F);c.poly([(4,36),(10,32),(10,40)],F);c.ell(18,40,4,8,'#5e3f28')   # long body, snout, floppy ear
    c.line(56,40,62,32,F);c.line(56,41,62,33,F)
    for x in(18,26,44,52):c.rect(x,50,x+3,58,F)
    c.rect(12,22,16,25,'#2b2f36');c.ell(14,27,3,4,'#e8636d');c.line(14,22,24,20,'#2b2f36');c.ell(24,24,3,4,'#e8636d')   # headphones
    shade3(c);eye(c,9,31,EYE,3,3);c.rect(3,35,5,37,EYE);return c
def p_phrodo():
    c=C(64,64);G='#52a84a'
    c.ell(34,34,12,15,G);c.ell(24,18,9,9,G);c.ell(34,40,7,9,Y)
    c.poly([(16,16),(8,20),(12,26),(17,23)],'#faea9c');c.poly([(10,22),(12,27),(16,24)],K)
    c.poly([(38,46),(48,62),(42,62),(34,48)],'#c8323b');c.poly([(42,46),(54,60),(50,62),(38,48)],'#3b6fd1')
    c.ell(40,32,6,10,'#2e7a3e');c.rect(30,48,32,54,'#9aa3ad');c.rect(36,48,38,54,'#9aa3ad')
    shade3(c);eye(c,20,15,EYE,3,3);c.ell(21,16,4,4,None) if False else None;return c
def p_kipper():
    c=C(64,64);G='#9aa3ad'
    c.ell(38,30,14,9,G);c.rect(20,10,24,30,G);c.ell(20,10,6,5,G);c.poly([(14,9),(1,12),(14,13)],'#f2c14e')
    c.ell(44,30,10,6,'#6c7380');c.line(34,38,32,62,'#c49a22');c.line(42,38,44,62,'#c49a22')
    c.rect(14,2,28,5,'#1b2550');c.rect(17,0,25,2,'#1b2550');c.rect(19,3,23,3,'#f2c14e')   # admiral's hat
    shade3(c);eye(c,17,8,EYE,2,2);return c
def p_meatball():
    c=C(64,64);F='#e8c088';M='#4f463e'
    c.ell(36,42,20,15,F);c.ell(18,32,13,12,F);c.ell(14,36,7,6,M);c.ell(8,22,4,5,M);c.ell(28,22,4,5,M)
    c.ell(52,34,4,3,F);c.rect(22,54,28,60,F);c.rect(42,54,48,60,F)
    shade3(c);c.ell(13,29,3,3,WH);c.ell(22,29,3,3,WH);eye(c,12,28,EYE,3,3);eye(c,21,28,EYE,3,3);c.rect(12,40,14,41,K);c.rect(14,42,16,44,'#e8636d');return c
def p_slugsworth():
    c=C(64,64);B='#c9a06a'
    c.ell(30,54,24,6,B);c.rect(10,38,16,54,B);c.line(10,38,6,28,B);c.line(15,38,18,28,B);c.px(6,27,K);c.px(18,27,K)
    c.ell(38,40,14,14,'#a0703a');c.ell(38,40,9,9,'#cc9450');c.ell(38,40,4,4,'#a0703a')
    c.rect(6,16,16,26,'#1b1b22');c.rect(3,26,19,28,'#1b1b22');c.rect(6,23,16,24,'#c8323b')   # top hat
    shade3(c);eye(c,11,32,EYE,2,2);return c
def p_barry():
    c=C(64,64);O='#cc6526';W='#f4efe6'
    c.ell(34,42,18,11,O);c.ell(14,30,10,9,O);c.poly([(6,32),(0,36),(8,38)],O);c.poly([(8,24),(8,12),(16,20)],O);c.poly([(16,20),(22,10),(24,24)],O)
    c.ell(14,38,6,4,W);c.ell(34,48,10,4,W);c.ell(56,34,8,10,O);c.ell(60,28,4,5,W)
    for x in(22,28,42,48):c.rect(x,50,x+3,59,O);c.rect(x,58,x+3,59,K)
    c.rect(0,40,8,50,'#3b6fd1');c.rect(2,42,6,44,'#f2c14e')   # a crisp packet
    shade3(c);eye(c,10,28,EYE,3,3);c.rect(0,35,1,36,K);return c
def p_glint():
    c=C(64,64);BK='#2b2f36';W='#f4efe6';BL='#177d7d'
    c.ell(34,32,14,11,BK);c.ell(18,22,8,8,BK);c.poly([(12,20),(2,23),(12,26)],'#474d58')
    c.ell(34,36,8,6,W);c.ell(40,28,8,5,BL);c.poly([(46,32),(62,48),(60,52),(44,38)],BL)
    c.rect(30,42,32,54,'#6c7380');c.rect(38,42,40,54,'#6c7380')
    shade3(c);eye(c,16,19,EYE,3,3);c.ell(3,28,3,3,'#f2c14e');c.ell(3,28,1,1,None) if False else None;c.px(3,28,'#70dcc9');return c
PETS={'pet_'+n[2:]:_pet(globals()[n]) for n in 'p_bunny p_chris p_shinken p_luminol p_purli p_vilma p_phrodo p_kipper p_meatball p_slugsworth p_barry p_glint'.split()}
FOES.update(PETS)

# ---------------- shop owners and tenants as figures (Paket 5 G1, 21.12.2026): 64x96, facing left like the small ones ----------------
def longhair(c,col,low=48):c.ell(32,15,17,9,col);c.rect(14,14,20,low,col);c.rect(44,14,50,low,col)
def norbert():
    c=C(64,96);man(c,'#a8d6ff','#2b2f36','#9aa3ad');c.rect(30,43,33,62,'#c8323b');c.rect(29,42,34,44,'#97242c')
    c.rect(4,54,16,68,'#fbf7ee');c.rect(6,57,14,57,'#9aa3ad');c.rect(6,60,14,60,'#9aa3ad');c.rect(6,63,12,63,'#9aa3ad')   # papers
    shade3(c);face_(c,'flat','#6c7380');c.rect(20,25,27,31,None) if False else None;return c
def tiffani():
    c=C(64,96);longhair(c,'#f2c14e',50);man(c,'#bf3f85','#2b2f36','#f2c14e',shoes='#fbf7ee');longhair(c,'#f2c14e',50);c.ell(32,25,13,13,SK);c.ell(32,15,16,8,'#f2c14e')
    c.rect(19,52,45,55,'#fbf7ee');c.rect(10,30,13,33,'#f2c14e')
    shade3(c);eyes(c,27,22,35,lash=True);nose(c,29,33);c.rect(27,36,33,37,'#c8323b');return c
def mo():
    c=C(64,96);man(c,'#3b6fd1','#2b2f36','#3e2a1f');c.rect(36,46,41,51,'#fbf7ee')
    c.rect(2,52,14,70,'#1b1b22');c.rect(4,55,12,66,'#474d58');c.rect(6,57,10,62,'#6fa0f0')   # a cracked phone, held up
    c.line(5,56,11,64,'#c9ced6')
    shade3(c);face_(c,'grin');return c
def jess():
    c=C(64,96);man(c,'#52a84a','#474d58','#97242c',shoes='#fbf7ee');longhair(c,'#97242c',40);c.ell(32,25,13,13,SK);c.ell(32,15,16,8,'#97242c')
    c.rect(22,44,42,80,'#a99b8b');c.rect(28,54,36,58,'#5e3f28')   # apron with a burnt-in logo
    shade3(c);eyes(c,27,22,35,glasses=True);nose(c,29,33);c.rect(27,36,33,36,K);return c
def batrick():
    c=C(64,96);man(c,'#c8323b','#474d58','#cc6526',shoes='#5e3f28')
    for x in range(19,46,5):c.rect(x,42,x+1,66,'#5c1a24')
    for y in range(46,66,6):c.rect(19,y,45,y,'#5c1a24')
    c.ell(32,36,11,6,'#cc6526');c.rect(46,8,50,9,'#f2c14e')   # beard, pencil behind the ear
    c.rect(0,60,14,64,'#9aa3ad');[c.px(x,65,'#6c7380') for x in range(0,14,2)];c.rect(12,58,16,66,'#8a6142')   # saw
    shade3(c);eyes(c,27,22,35);nose(c,29,31);c.rect(27,34,33,34,K);return c
def vend():
    c=C(64,96);c.rect(6,4,58,92,'#c8323b');c.rect(10,8,40,70,'#1b2550')
    for i,(x,y) in enumerate((x,y) for y in range(12,64,12) for x in (13,22,31)):c.rect(x,y,x+5,y+7,['#f2c14e','#52a84a','#3b6fd1','#ee7ab4','#f09440'][i%5])
    c.rect(44,10,54,22,'#a8d6ff');[c.rect(44,y,54,y+2,'#c9ced6') for y in (28,34,40)];c.rect(44,48,54,54,'#1b1b22')
    c.rect(10,76,40,86,'#1b1b22');c.rect(6,88,58,92,'#5c1a24')
    shade3(c);mood(c,15,30,20,'tired',col=Y,w=4,h=3,mouth=False);return c
def hedda():
    c=C(64,96);man(c,'#f6a5a8','#474d58','#d8ccbf',shoes='#5e3f28');c.ell(32,17,18,11,'#d8ccbf');c.rect(14,16,20,34,'#d8ccbf');c.rect(44,16,50,34,'#d8ccbf');c.ell(32,27,12,11,SK)
    c.rect(24,42,26,66,'#f2c14e');c.rect(38,42,40,66,'#f2c14e')   # tape measure over the shoulders
    for y in range(44,66,4):c.px(25,y,K);c.px(39,y,K)
    c.rect(30,48,33,50,'#fbf7ee');c.rect(30,56,33,58,'#fbf7ee')
    shade3(c);eyes(c,28,22,35,glasses=True);nose(c,29,34);c.rect(27,37,33,37,K);return c
def volker():
    c=C(64,96);man(c,'#cc6526','#2b2f36','#6c7380',cap='#6c7380');c.ell(32,36,11,6,'#9aa3ad');c.rect(27,34,37,34,'#6c7380')
    c.rect(19,52,45,54,'#f2c14e');c.rect(4,46,7,72,'#474d58');c.line(4,46,10,42,'#474d58')   # hi-vis band, crowbar
    shade3(c);eyes(c,27,22,35);nose(c,29,31);c.rect(27,35,33,35,K);return c
def selin():
    c=C(64,96);man(c,'#fbf7ee','#1b2550','#1b1b22',shoes='#177d7d');c.ell(32,6,7,5,'#1b1b22')
    c.rect(16,18,48,20,'#2db3a6');c.ell(42,22,4,4,'#a8d6ff');c.rect(28,42,36,64,'#c9ced6');c.rect(22,48,25,52,'#2db3a6')   # loupe headband, coat
    c.rect(2,58,14,62,'#9aa3ad');c.rect(12,57,16,63,'#c8323b')   # a screwdriver
    shade3(c);eyes(c,27,22,35,lash=True);nose(c,29,33);c.rect(27,36,33,36,K);return c
def uwe():
    c=C(64,96);man(c,'#fbf7ee','#474d58','#d8ccbf',bald=True,shoes='#2b2f36');c.rect(14,22,17,30,'#a99b8b');c.rect(47,22,50,30,'#a99b8b')
    c.rect(21,46,43,84,'#f09440');c.rect(25,42,28,46,'#f09440');c.rect(36,42,39,46,'#f09440')   # apron
    c.rect(26,33,38,35,'#5e3f28')   # moustache
    for i in range(6):c.rect(2+i*2,48+i*3,5+i*2,50+i*3,'#c9ced6' if i%2 else '#474d58')   # a chain
    shade3(c);eyes(c,27,22,35);nose(c,29,30);c.rect(28,37,32,37,K);return c
def gloria():
    c=C(64,96);man(c,'#3b6fd1','#2b2f36','#5e3f28',shoes='#2b2f36');c.ell(32,6,7,5,'#5e3f28');c.rect(34,46,42,50,'#f2c14e')
    shade3(c);eyes(c,27,22,35,glasses=True);nose(c,29,33);c.rect(27,36,33,36,K);return c
def pulent():
    c=C(64,96);man(c,WH,'#2b2f36','#6c7380',shoes='#1b1b22');c.rect(18,0,46,12,WH);c.ell(22,3,6,5,WH);c.ell(32,1,6,5,WH);c.ell(42,3,6,5,WH);c.rect(18,10,46,13,'#c9ced6')
    for y in(48,56,64):c.rect(26,y,27,y+1,K);c.rect(37,y,38,y+1,K)
    c.rect(4,50,14,53,'#6c7380');c.ell(9,52,6,2,'#474d58')   # a pan
    shade3(c);eyes(c,27,22,35);nose(c,29,31);c.rect(25,33,39,35,'#2b2f36');return c
def krystal():
    c=C(64,96);man(c,'#177d7d','#1b1b22','#38215a',shoes='#1b1b22');c.rect(14,14,20,46,'#38215a');c.rect(44,14,50,46,'#38215a')
    c.ell(39,28,4,4,'#c9ced6');c.ell(39,28,2,2,'#a8d6ff')   # loupe in one eye
    c.px(16,34,'#f2c14e');c.px(48,34,'#f2c14e');c.rect(30,44,34,48,'#ee7ab4')
    shade3(c);eyes(c,27,22,35,lash=True);c.ell(39,28,3,3,'#c9ced6');c.ell(39,28,1,1,'#6fa0f0');nose(c,29,33);c.rect(27,36,33,36,'#bf3f85');return c
FOLK={n:globals()[n] for n in 'norbert tiffani mo jess batrick vend hedda volker selin uwe gloria pulent krystal'.split()}
FOES.update(FOLK)
# ---------------- Stadtalt (R2 part 1, 21.12.2026): Cathedral Square ----------------
COBC='#8e8378';STONE2='#9aa3ad';PHONE='#6fa0f0'
def selfiestick():
    c=C(64,64)
    for x,y in((4,6),(24,2),(42,12)):
        c.line(x+8,y+20,x+2,y+58,'#2b2f36');c.line(x+9,y+20,x+3,y+58,'#2b2f36');c.rect(x,y,x+16,y+20,'#2b2f36');c.rect(x+2,y+2,x+14,y+17,PHONE)
        c.rect(x+12,y+3,x+13,y+4,R)
    shade3(c)
    for x,y in((4,6),(24,2),(42,12)):eye(c,x+4,y+6,EYE,2,3,False);eye(c,x+10,y+6,EYE,2,3,False);c.rect(x+4,y+12,x+12,y+13,WH)
    return c
def cobble():
    c=C(64,64);c.rect(0,52,63,60,dark(COBC,.75))
    for x in range(0,64,12):c.rect(x,52,x+1,60,dark(COBC,.55))
    c.ell(32,36,24,18,COBC);c.ell(24,30,6,4,light(COBC,.2));c.ell(44,44,5,3,dark(COBC,.85))
    c.rect(52,46,62,52,'#5e3f28');c.rect(58,42,62,46,'#5e3f28')
    shade3(c);mood(c,20,38,30,'smug',col=Y,w=5,h=4,mouth=False);c.line(20,44,42,42,K);c.line(30,20,36,28,dark(COBC,.6));return c
def sausagestand():
    c=C(64,64);c.rect(8,24,56,54,'#8a6142');c.poly([(2,24),(10,8),(54,8),(62,24)],R)
    for x in range(6,58,10):c.poly([(x,24),(x+3,8),(x+8,8),(x+5,24)],WH)
    c.rect(12,28,52,38,'#1b1b22');c.rect(12,42,52,46,'#6c7380')
    for x in range(14,52,7):c.ell(x+2,44,3,2,'#c4926a')
    c.ell(18,56,6,6,'#2b2b2b');c.ell(46,56,6,6,'#2b2b2b')
    for x,y,col in((22,4,'#f09440'),(30,1,Y),(38,4,'#f09440'),(26,6,Y),(34,6,'#f09440')):c.ell(x,y,2,3,col)
    shade3(c);mood(c,20,38,30,'angry',col=Y,w=5,h=4,mouth=False);return c
def gargoyle():
    c=C(64,64);c.poly([(2,14),(18,26),(14,44)],dark(STONE2,.8));c.poly([(62,14),(46,26),(50,44)],dark(STONE2,.8))
    c.ell(32,42,18,16,STONE2);c.ell(32,22,15,12,STONE2);c.poly([(18,14),(22,2),(26,12)],STONE2);c.poly([(46,14),(42,2),(38,12)],STONE2)
    c.rect(20,56,28,62,dark(STONE2,.7));c.rect(36,56,44,62,dark(STONE2,.7))
    c.rect(44,6,56,12,WH);c.rect(46,8,48,10,R);c.line(42,10,44,9,K)
    for x,y in((6,8),(8,4),(4,2),(58,8),(56,4),(60,2)):c.px(x,y,'#9fd3ff');c.px(x+1,y,'#bdf2e6')
    shade3(c);mood(c,23,36,18,'angry',col=Y,w=5,h=4,mouth=False);c.rect(24,30,40,31,K);c.rect(26,32,27,34,WH);c.rect(37,32,38,34,WH);return c
FOES.update({'selfiestick':selfiestick,'cobble':cobble,'sausagestand':sausagestand,'gargoyle':gargoyle})
# ---------------- Stadtalt (R2 part 2, 21.12.2026): the two faction areas and their leaders ----------------
HGRN='#2e7a3e';SPUR='#8a5aa8';PARCH='#e8d4a0'
def audioguide():
    c=C(64,64);col='#474d58';c.rect(20,6,44,58,col);c.rect(24,10,40,24,'#9fd3ff')
    for y in(30,38,46):
        for x in(25,31,37):c.rect(x,y,x+3,y+3,WH)
    c.line(44,10,60,2,HGRN);c.line(45,10,61,2,HGRN);c.line(20,10,4,2,HGRN);c.line(19,10,3,2,HGRN)
    for x,y in((52,22),(56,28),(54,36)):c.rect(x,y,x+2,y+1,Y)
    shade3(c);mood(c,27,35,15,'happy',w=3,h=4,my=21,mw=6);return c
def loanarmour():
    c=C(64,64);c.ell(30,14,10,10,MT);c.rect(22,12,38,15,MD);c.rect(20,28,42,46,MT);c.rect(12,28,20,44,MT);c.rect(42,28,48,40,MT)
    c.line(31,28,31,46,MD);c.rect(22,46,29,60,MT);c.rect(33,46,40,60,MT);c.rect(33,56,42,61,WH)
    c.line(54,2,54,62,'#8a6142');c.line(55,2,55,62,'#8a6142');c.poly([(50,6),(62,0),(62,14)],'#c9ced6')
    shade3(c);c.rect(25,13,27,14,Y);c.rect(33,13,35,14,Y);return c
def gaslamp():
    c=C(64,64);c.rect(30,28,34,60,'#34373c');c.rect(22,58,42,62,'#34373c');c.poly([(18,6),(46,6),(40,28),(24,28)],'#34373c')
    c.rect(24,9,40,25,'#faea9c');c.ell(32,20,4,5,'#f09440');c.rect(28,0,36,5,'#34373c');c.rect(36,36,44,44,'#3b6fd1');c.rect(39,39,41,41,WH)
    for x,y in((12,4),(52,4),(14,16),(50,18)):c.rect(x,y,x+1,y+2,'#f09440')
    shade3(c);mood(c,27,35,12,'angry',col=EYE,w=3,h=3,mouth=False);c.line(28,22,36,22,R);return c
def charter():
    c=C(64,64);c.rect(14,10,50,52,PARCH);c.rect(10,4,54,10,'#b58a62');c.rect(10,52,54,58,'#b58a62')
    for y in(16,21,26):c.line(18,y,46,y,'#8a6142')
    c.ell(32,52,8,8,R);c.line(30,60,27,63,R);c.line(34,60,37,63,R)
    for x,y in((4,20),(58,26),(2,32)):c.px(x,y,'#9fd3ff');c.px(x+1,y,'#bdf2e6')
    shade3(c);mood(c,24,36,32,'smug',w=4,h=4,my=41,mw=10);c.ell(32,52,2,2,dark(R,.7));return c
def keybox():
    c=C(64,64);col='#6c7380';c.rect(14,8,50,52,col);c.rect(18,12,46,22,'#1b1b22');c.rect(23,15,26,18,'#52a84a');c.rect(38,15,41,18,R)
    for y in(28,35,42):
        for x in(21,30,39):c.rect(x,y,x+4,y+3,WH)
    c.rect(28,48,36,50,'#2b2f36');c.rect(31,52,33,58,Y);c.rect(28,58,36,62,Y)
    shade3(c);return c
def wheelcase():
    c=C(64,64);col='#2c4ba6';c.rect(12,20,50,54,col)
    for x in(20,31,42):c.rect(x,22,x+1,52,dark(col,.75))
    c.rect(26,2,36,5,'#34373c');c.rect(26,5,28,20,'#34373c');c.rect(34,5,36,20,'#34373c')
    c.rect(14,24,24,30,Y);c.rect(38,42,48,48,R);c.ell(18,58,4,4,EYE);c.ell(44,58,4,4,EYE)
    for x,y in((4,58),(6,52),(2,48)):c.rect(x,y,x+1,y+1,'#a99b8b')
    shade3(c);mood(c,22,36,32,'angry',w=4,h=4,mouth=False);return c
def checkintab():
    c=C(64,64);c.rect(6,6,58,42,'#2b2f36');c.rect(10,10,54,38,'#a8d6ff');c.rect(28,42,36,54,'#9aa3ad');c.rect(16,54,48,60,'#9aa3ad')
    c.ell(52,52,5,5,'#52a84a');c.ell(52,52,2,2,dark('#52a84a',.7))
    for x,y in((2,4),(60,8),(1,22)):c.rect(x,y,x+1,y+1,Y)
    shade3(c);mood(c,22,38,18,'smug',w=4,h=5,my=30,mw=12);return c
def fakereview():
    c=C(64,64);c.rect(6,12,58,44,WH);c.poly([(14,44),(24,44),(10,56)],WH)
    for x in(12,21,30,39,48):c.poly([(x+2,14),(x+4,19),(x+8,19),(x+5,22),(x+6,27),(x+2,24),(x-2,27),(x-1,22),(x-4,19),(x,19)],Y)
    for x,y in((2,8),(60,6),(58,52)):c.px(x,y,'#9fd3ff');c.px(x+1,y,'#bdf2e6')
    shade3(c);mood(c,22,38,30,'smug',col='#3b6fd1',w=4,h=4,my=38,mw=14);return c
def adelheid():
    c=C(128,128);bigman(c,HGRN,'#5e3f28','#f4efe6');c.ell(64,10,24,12,'#f4efe6');c.ell(42,14,6,6,'#f4efe6');c.ell(86,14,6,6,'#f4efe6')
    c.rect(32,52,96,56,'#d2efa6')
    for x in range(40,90,6):c.ell(x,58,2,2,WH)
    c.rect(100,50,126,84,'#c9a070');c.rect(104,56,122,58,K);c.rect(104,62,122,64,K);c.rect(104,68,118,70,K);c.rect(108,46,118,52,'#9aa3ad')
    c.rect(8,70,12,126,Y)
    for y in range(74,126,8):c.rect(8,y,10,y,K)
    shade3(c);bigface(c,'smug');c.rect(60,42,68,43,R);return c
def jonas():
    c=C(128,128);bigman(c,WH,'#3b6fd1','#6e4a24');c.rect(32,52,52,92,SPUR);c.rect(76,52,96,92,SPUR);c.rect(18,54,32,86,SPUR);c.rect(96,54,110,86,SPUR)
    for y in range(58,92,8):c.line(32,y,52,y,dark(SPUR,.8));c.line(76,y,96,y,dark(SPUR,.8))
    c.rect(44,6,84,12,'#1b1b22');c.rect(48,8,58,11,'#454b54');c.rect(70,8,80,11,'#454b54')
    c.rect(104,24,124,58,'#2b2f35');c.rect(107,28,121,52,'#6fb7ff');c.rect(2,84,24,112,'#6c7380');c.rect(6,90,10,94,'#52a84a');c.rect(14,90,18,94,R)
    shade3(c);bigface(c,'smug');c.rect(54,42,74,43,K);c.px(53,41,K);c.px(75,41,K);c.rect(56,44,72,45,WH);return c
FOES.update({'audioguide':audioguide,'loanarmour':loanarmour,'gaslamp':gaslamp,'charter':charter,'keybox':keybox,'wheelcase':wheelcase,'checkintab':checkintab,'fakereview':fakereview,'adelheid':adelheid,'jonas':jonas})
# ---------------- Stadtalt (R2 part 3, 21.12.2026): the two factions' second areas ----------------
BSTONE='#8a8070';LSTONE='#a09888'
def lovelock():
    c=C(64,64);col='#c49a22';c.rect(10,26,54,58,col);c.rect(18,6,22,26,MT);c.rect(42,6,46,26,MT);c.rect(18,4,46,8,MT)
    c.rect(0,12,63,14,'#34373c');c.rect(28,40,36,46,R);c.rect(26,38,30,42,R);c.rect(34,38,38,42,R);c.rect(30,46,34,49,R)
    c.rect(30,52,33,56,K);shade3(c);mood(c,20,44,32,'smug',w=3,h=3,mouth=False);return c
def busker():
    c=C(64,64);skin='#e8c4a0';c.ell(32,14,8,8,skin);c.rect(22,2,42,8,R);c.rect(24,24,40,48,'#5e544c')
    c.rect(8,26,56,40,'#a8323b')
    for x in range(12,54,6):c.rect(x,26,x+1,40,WH)
    c.rect(24,48,30,58,'#34373c');c.rect(34,48,40,58,'#34373c');c.rect(2,56,24,62,'#3e2a1f');c.rect(6,58,8,59,Y);c.rect(12,58,14,59,Y);c.rect(18,58,20,59,Y)
    shade3(c);mood(c,28,36,13,'happy',w=2,h=3,my=18,mw=6);return c
def floodlight():
    c=C(64,64);c.rect(8,6,56,40,'#34373c');c.rect(12,10,52,36,'#fbf7ee');c.ell(32,22,10,7,'#faea9c')
    c.rect(29,40,35,56,'#34373c');c.rect(18,56,46,60,'#34373c')
    for x,y in((2,4),(60,6),(2,24),(60,28),(6,44),(56,46)):c.rect(x,y,x+1,y+2,'#f09440')
    shade3(c);mood(c,24,40,18,'angry',w=3,h=3,mouth=False);c.line(26,30,38,30,R);return c
def stoneman():
    c=C(64,64);c.rect(8,40,56,62,BSTONE)
    for y in(48,54):c.line(10,y,54,y,dark(BSTONE,.8))
    c.ell(32,14,8,8,LSTONE);c.rect(24,22,40,40,LSTONE);c.rect(40,10,52,13,LSTONE);c.rect(46,13,50,24,LSTONE);c.rect(22,34,28,46,LSTONE);c.rect(36,34,42,46,LSTONE)
    for x,y in((4,10),(58,4),(2,30)):c.px(x,y,'#9fd3ff');c.px(x+1,y,'#bdf2e6')
    shade3(c);mood(c,28,36,13,'smug',w=2,h=2,my=18,mw=6);return c
def popup():
    c=C(64,64);c.rect(6,8,58,20,R)
    for x in range(6,58,10):c.rect(x,8,x+4,20,WH)
    c.rect(10,20,14,46,'#8a6142');c.rect(50,20,54,46,'#8a6142');c.rect(6,36,58,46,'#b58a62');c.rect(22,24,42,33,'#2b2f35');c.rect(25,27,39,28,WH)
    for y in(48,52,56,60):c.line(24,y,40,y-2,MT)
    shade3(c);mood(c,22,42,40,'angry',w=3,h=3,mouth=False);return c
def baristabot():
    c=C(64,64);c.rect(2,48,62,60,'#8a6142');c.rect(8,30,28,48,WH);c.rect(11,33,25,43,'#6fb7ff')
    c.line(26,28,42,12,MT);c.line(27,28,43,12,MT);c.line(28,28,44,12,MT);c.rect(40,8,56,26,'#c9ced6');c.rect(56,10,60,12,'#c9ced6')
    c.rect(36,36,48,48,'#e9e3c8');c.rect(36,34,48,36,'#52a84a')
    shade3(c);mood(c,14,22,37,'smug',col=K,w=2,h=2,my=41,mw=6);return c
def ringlight():
    c=C(64,64);c.ell(32,22,20,20,'#fbf7ee');c.ell(32,22,12,12,'#2b2f36');c.rect(25,13,39,31,'#2b2f35');c.rect(27,15,37,29,'#6fb7ff')
    c.line(32,42,32,50,'#34373c');c.line(32,50,18,62,'#34373c');c.line(32,50,46,62,'#34373c');c.line(32,50,32,62,'#34373c')
    for x,y in((2,4),(58,6),(1,24),(60,28)):c.rect(x,y,x+1,y+1,Y)
    shade3(c);mood(c,29,35,20,'angry',col=K,w=2,h=2,mouth=False);return c
def pricingboard():
    c=C(64,64);c.rect(4,6,60,46,'#1b1b22');c.rect(7,9,57,43,'#2b2f36')
    for y in(12,20):
        for x in(10,21,32,43):c.rect(x,y,x+7,y+5,Y)
    c.line(10,40,24,32,'#52a84a');c.line(24,32,34,35,'#52a84a');c.line(34,35,52,28,'#52a84a');c.rect(51,26,53,28,'#52a84a')
    c.rect(16,46,20,62,MT);c.rect(44,46,48,62,MT)
    for x,y in((1,2),(60,4),(58,54)):c.px(x,y,'#9fd3ff');c.px(x+1,y,'#bdf2e6')
    shade3(c);mood(c,18,46,30,'smug',col=WH,w=3,h=3,my=39,mw=16);return c
FOES.update({'lovelock':lovelock,'busker':busker,'floodlight':floodlight,'stoneman':stoneman,'popup':popup,'baristabot':baristabot,'ringlight':ringlight,'pricingboard':pricingboard})
# ---------------- Stadtalt (R2 part 5, 21.12.2026): the grounds you fight on against the beaten faction ----------------
BURLAP='#c8a878'
def saltsack():
    c=C(64,64);c.ell(32,40,22,20,BURLAP);c.rect(14,24,50,56,BURLAP);c.rect(24,8,40,22,BURLAP)
    c.rect(20,20,44,23,'#5e3f28');c.rect(17,18,20,21,'#5e3f28');c.rect(44,18,47,21,'#5e3f28');c.rect(20,48,44,51,R)
    for x,y in((54,54),(57,58),(52,61),(59,62)):c.rect(x,y,x+1,y+1,WH)
    shade3(c);mood(c,22,38,32,'angry',w=3,h=3,my=42,mw=8);return c
def vcturnstile():
    c=C(64,64);c.rect(22,18,42,58,STEEL);c.rect(25,22,39,34,'#2b2f35');c.rect(27,25,29,27,'#52a84a');c.rect(30,28,32,30,'#52a84a');c.rect(34,25,36,27,R);c.rect(34,29,36,31,R)
    c.line(42,38,62,30,MT);c.line(42,39,62,31,MT);c.line(42,42,62,50,MT);c.line(42,43,62,51,MT);c.line(22,40,2,38,MT);c.line(22,41,2,39,MT)
    c.rect(16,58,48,62,'#34373c')
    shade3(c);mood(c,26,35,40,'smug',col=K,w=2,h=2,my=47,mw=6);return c
def slideprojector():
    c=C(64,64);c.rect(8,28,46,52,'#6c7380');c.ell(26,20,16,7,'#34373c');c.ell(26,20,12,5,MT)
    c.rect(46,34,54,44,'#2b2f35');c.rect(48,37,51,41,'#faea9c')
    for i in range(5):c.line(55,38-i,63,34-i*4,'#faea9c');c.line(55,40+i,63,44+i*4,'#faea9c')
    c.rect(12,52,18,58,'#34373c');c.rect(36,52,42,58,'#34373c')
    shade3(c);mood(c,16,32,36,'angry',w=3,h=3,my=46,mw=8);return c
def objection():
    c=C(64,64);c.rect(8,12,50,58,'#2e7a3e');c.rect(14,8,54,54,WH)
    for y in(14,19,24):c.rect(20,y,48,y+1,MT)
    c.rect(18,30,50,38,R);c.rect(22,33,46,34,WH)
    for x,y in((4,6),(56,4),(60,20),(2,32),(58,48),(6,60),(60,60)):c.rect(x,y,x+1,y+2,'#f09440')
    c.rect(58,2,59,3,R);c.rect(3,4,4,5,R)
    shade3(c);mood(c,24,40,42,'angry',col=K,w=3,h=3,my=50,mw=10);return c
def smartlock():
    c=C(64,64);c.rect(18,6,46,58,'#2b2f35')
    for y in(12,20,28):
        for x in(23,31,39):c.rect(x,y,x+2,y+2,'#6fb7ff')
    c.rect(30,36,33,39,R);c.rect(22,46,40,50,STEEL);c.rect(40,46,60,50,STEEL);c.rect(58,42,61,50,STEEL)
    shade3(c);mood(c,23,37,40,'smug',col=WH,w=2,h=2,mouth=False);return c
def linencart():
    c=C(64,64);c.rect(6,28,58,52,STEEL)
    for y,col in((20,WH),(13,'#e9e3c8'),(6,WH)):c.rect(12,y,52,y+6,col)
    c.rect(28,2,36,5,WH);c.rect(32,0,34,2,WH)
    c.rect(10,52,16,60,'#34373c');c.rect(48,52,54,60,'#34373c')
    shade3(c);mood(c,20,40,34,'happy',w=3,h=3,my=44,mw=10);return c
def hottub():
    c=C(64,64);c.rect(4,32,60,60,'#8a6142')
    for x in range(10,60,10):c.rect(x,32,x+1,60,'#5e3f28')
    c.ell(32,32,26,5,'#6fb7ff')
    for x,y in((18,30),(36,31),(28,29)):c.rect(x,y,x+1,y+1,WH)
    c.ell(50,24,5,5,Y);c.rect(55,24,58,25,'#f09440')
    for x,y in((12,20),(14,12),(26,16),(28,8),(40,14),(42,6)):c.rect(x,y,x+1,y+1,'#e9ecef')
    shade3(c);mood(c,20,40,42,'angry',w=3,h=3,my=52,mw=10);return c
def guestbook():
    c=C(64,64);c.rect(4,20,31,54,WH);c.rect(32,20,59,54,WH);c.rect(31,20,32,54,MT);c.rect(4,54,59,57,'#8a5aa8')
    for x,y in((9,25),(18,32),(38,25),(48,32)):c.rect(x,y,x+3,y+3,Y)
    c.rect(32,4,34,20,R);c.rect(35,6,37,8,R)
    for x,y in((2,6),(58,8),(1,38),(62,34),(52,2)):c.rect(x,y,x+1,y+1,'#faea9c')
    shade3(c);mood(c,14,44,40,'smug',col=K,w=3,h=3,my=47,mw=14);return c
FOES.update({'saltsack':saltsack,'vcturnstile':vcturnstile,'slideprojector':slideprojector,'objection':objection,'smartlock':smartlock,'linencart':linencart,'hottub':hottub,'guestbook':guestbook})
# ---------------- Stadtalt (R2 part 6, 21.12.2026): the second grounds against the beaten faction (320-360) ----------------
STONE='#a89c8a';ICE='#9fd3ff'
def spiralstair():
    c=C(64,64);c.rect(26,4,38,62,STONE)
    for i,y in enumerate(range(6,60,10)):
        x0,x1=(6,30) if i%2==0 else (34,58);c.rect(x0,y,x1,y+5,'#c8bca8');c.rect(x0,y+5,x1,y+6,'#7d7267')
    shade3(c);mood(c,27,34,22,'angry',col=K,w=2,h=2,my=30,mw=6);return c
def towerjackdaw():
    c=C(64,64);c.ell(34,36,18,15,'#2b2f35');c.ell(20,22,11,10,'#2b2f35');c.ell(22,20,8,6,'#6c7380')
    c.poly([(46,32),(63,40),(48,46)],'#2b2f35');c.rect(4,24,10,26,'#34373c');c.rect(0,27,9,29,Y);c.rect(0,30,3,33,Y)
    c.line(28,50,26,58,'#c49a22');c.line(29,50,27,58,'#c49a22');c.line(40,50,42,58,'#c49a22');c.line(41,50,43,58,'#c49a22')
    c.rect(4,58,60,62,STONE)
    shade3(c);c.rect(15,19,18,22,WH);c.rect(16,20,17,21,K);return c
def arrowslit():
    c=C(64,64);c.rect(0,0,18,63,STONE);c.rect(7,10,11,52,'#3e3630');c.rect(2,26,17,31,'#3e3630')
    for (x,y,r) in((36,20,11),(44,38,13),(32,50,8)):c.ell(x,y,r,r-2,ICE)
    c.line(16,20,28,18,'#c9e8ff');c.line(16,36,30,38,'#c9e8ff');c.line(16,44,26,48,'#c9e8ff')
    for x,y in((60,8),(58,54),(62,30)):c.rect(x,y,x+1,y+1,WH)
    shade3(c);mood(c,36,48,32,'smug',col=K,w=3,h=3,my=42,mw=10);return c
def listedhearth():
    c=C(64,64);c.rect(4,14,59,60,STONE);c.rect(2,8,61,14,'#7d7267');c.rect(16,30,47,60,'#2b2f35')
    c.ell(31,52,10,8,'#f09440');c.ell(32,50,6,6,Y);c.rect(24,40,25,42,'#f09440');c.rect(38,38,39,40,'#f09440')
    c.rect(24,16,38,25,'#2e7a3e');c.rect(29,19,33,21,Y)
    c.rect(46,18,56,24,R)
    shade3(c);mood(c,8,18,18,'angry',col=K,w=3,h=3,my=26,mw=8);return c
def robovac():
    c=C(64,64);c.ell(32,42,28,16,'#2b2f35');c.ell(32,36,20,8,'#6c7380');c.rect(31,26,33,28,R)
    c.rect(4,48,12,52,STEEL);c.rect(52,48,60,52,STEEL)
    for x in(2,10,18):c.rect(x,60,x+1,61,'#c8a878')
    shade3(c);mood(c,22,38,34,'tired',col='#6fb7ff',w=3,h=3,my=44,mw=10);return c
def tumbledryer():
    c=C(64,64);c.rect(8,4,55,60,WH);c.rect(8,4,55,14,'#d8ccbf');c.rect(46,7,49,10,R);c.rect(40,7,43,10,'#52a84a')
    c.ell(31,38,17,17,'#6c7380');c.ell(31,38,13,13,ICE);c.rect(24,32,28,35,PINK);c.rect(33,42,37,45,Y)
    c.rect(10,60,16,63,'#34373c');c.rect(47,60,53,63,'#34373c')
    shade3(c);mood(c,24,35,32,'angry',col=K,w=3,h=3,my=44,mw=8);return c
def mangle():
    c=C(64,64);c.rect(8,20,55,48,STEEL);c.ell(31,22,22,5,'#6c7380');c.ell(31,46,22,5,'#6c7380')
    c.rect(10,30,53,36,WH);c.rect(0,32,10,34,WH);c.rect(10,48,16,60,'#34373c');c.rect(47,48,53,60,'#34373c')
    for x,y in((56,12),(60,6),(52,4),(62,18)):c.rect(x,y,x+1,y+1,Y)
    c.rect(57,9,58,10,'#6fb7ff')
    shade3(c);mood(c,22,36,38,'angry',col=K,w=3,h=3,my=24,mw=8);return c
def minibar():
    c=C(64,64);c.rect(8,8,40,60,'#34373c');c.rect(11,11,37,57,ICE)
    for y in(24,38):c.rect(11,y,37,y+1,MT)
    c.rect(15,14,19,22,'#6fb7ff');c.rect(28,27,31,36,R);c.rect(15,41,20,46,Y)
    c.poly([(40,8),(58,14),(58,54),(40,60)],'#6c7380');c.rect(45,20,55,30,WH);c.rect(46,22,52,23,K);c.rect(46,26,54,27,K)
    for x,y in((3,6),(2,30),(5,58)):c.rect(x,y,x+1,y+1,WH)
    shade3(c);mood(c,17,29,47,'smug',col=K,w=3,h=3,my=54,mw=8);return c
FOES.update({'spiralstair':spiralstair,'towerjackdaw':towerjackdaw,'arrowslit':arrowslit,'listedhearth':listedhearth,'robovac':robovac,'tumbledryer':tumbledryer,'mangle':mangle,'minibar':minibar})
# ---------------- Stadtalt (R2 part 7, 21.12.2026): the second minibosses (~360), 128x128 ----------------
BEIGE='#c8b88a'
def inspector():
    c=C(128,128);bigman(c,BEIGE,'#4a4f57','#9aa1ad',bald=True);c.ell(64,10,18,6,'#9aa1ad');c.ell(42,26,4,8,'#9aa1ad');c.ell(86,26,4,8,'#9aa1ad')
    c.rect(63,52,65,92,K)
    for y in(62,72,82):c.rect(56,y,58,y+2,K)
    c.rect(0,50,26,96,'#c9a070');c.rect(8,44,18,52,'#9aa1ad')
    for y in(58,66,74,82):c.rect(4,y,22,y+2,K)
    c.rect(100,36,110,56,'#8a6142');c.rect(94,56,116,66,R);c.rect(96,66,114,68,K)
    for x,y in((8,118),(20,124),(110,120),(122,112),(116,104)):c.rect(x,y,x+3,y+3,'#9fd3ff')
    shade3(c);c.rect(46,22,60,32,WH);c.rect(68,22,82,32,WH);c.rect(46,22,82,23,K);c.rect(46,32,60,33,K);c.rect(68,32,82,33,K);c.rect(60,26,68,27,K)
    eye(c,51,25,EYE,4,5);eye(c,73,25,EYE,4,5);c.rect(58,40,70,41,K);return c
def cleaningcrew():
    c=C(128,128)
    for ox in(0,60):
        c.ell(ox+34,30,16,16,SK);c.ell(ox+34,18,18,9,'#6fb7ff');c.rect(ox+16,18,ox+52,24,'#6fb7ff')
        c.rect(ox+16,50,ox+52,92,SPUR);c.rect(ox+8,52,ox+16,82,SPUR);c.rect(ox+52,52,ox+60,82,SPUR);c.ell(ox+12,86,5,5,SK);c.ell(ox+56,86,5,5,SK);c.rect(ox+26,58,ox+42,70,WH);c.rect(ox+20,92,ox+30,118,'#2b3440');c.rect(ox+38,92,ox+48,118,'#2b3440')
        c.rect(ox+16,116,ox+32,124,'#2b2f36');c.rect(ox+36,116,ox+52,124,'#2b2f36')
    c.rect(6,10,10,116,'#8a6142');c.rect(0,112,18,126,'#e9ecef')
    c.rect(104,66,126,116,STEEL);c.rect(104,66,126,76,WH);c.rect(104,80,126,88,'#f29aa8');c.rect(104,92,126,100,WH);c.ell(108,120,4,4,K);c.ell(122,120,4,4,K)
    shade3(c)
    for ox in(0,60):mood(c,ox+26,ox+38,28,'tired',w=4,h=4,my=40,mw=8)
    return c
FOES.update({'inspector':inspector,'cleaningcrew':cleaningcrew})
# ---------------- Stadtalt (R2 part 8, 21.12.2026): the third grounds against the beaten faction (360-400) ----------------
BLUE3='#3b6fd1';WOOD3='#8a6142'
def scaffold():
    c=C(64,64)
    for x in(8,30,52):c.rect(x,2,x+3,63,'#9aa3ad')
    for y in(16,34,52):c.rect(2,y,61,y+4,WOOD3)
    c.line(10,20,32,36,'#9aa3ad');c.line(11,20,33,36,'#9aa3ad');c.line(32,38,54,54,'#9aa3ad');c.line(33,38,55,54,'#9aa3ad')
    c.rect(34,20,50,32,Y)
    shade3(c);mood(c,37,44,23,'angry',col=K,w=2,h=2,my=28,mw=4);return c
def donationbox():
    c=C(64,64);c.rect(12,10,51,40,WOOD3);c.rect(26,40,37,58,'#5e3f28');c.rect(18,58,45,62,'#5e3f28')
    c.rect(20,14,43,18,'#c49a22');c.rect(22,16,41,16,K);c.rect(28,2,35,9,R)
    for x,y in((2,10),(56,14),(4,34),(58,30)):c.rect(x,y,x+3,y+2,Y)
    shade3(c);mood(c,20,36,24,'angry',col=K,w=3,h=3,my=34,mw=12);return c
def stainedglass():
    c=C(64,64);c.poly([(10,22),(32,2),(54,22),(54,63),(10,63)],STONE);c.poly([(15,24),(32,8),(49,24),(49,59),(15,59)],BLUE3)
    c.rect(24,26,40,54,R);c.ell(32,20,5,5,Y);c.rect(15,40,22,59,'#2b2f35')
    c.rect(15,37,49,38,'#2b2f35');c.rect(31,8,32,59,'#2b2f35')
    for x,y in((2,8),(58,6),(4,30)):c.rect(x,y,x+1,y+1,'#faea9c')
    shade3(c);mood(c,25,35,30,'angry',col=K,w=3,h=3,my=44,mw=8);return c
def restoplan():
    c=C(64,64);c.rect(8,12,55,50,'#e8d4a0');c.ell(7,31,5,20,'#c8b090');c.ell(56,31,5,20,'#c8b090')
    for x0 in(20,36):c.line(x0,44,x0,22,BLUE3);c.line(x0,22,x0+5,14,BLUE3);c.line(x0+5,14,x0+10,22,BLUE3);c.line(x0+10,22,x0+10,44,BLUE3)
    c.ell(46,40,5,5,WOOD3);c.ell(46,40,3,3,'#e8d4a0')
    for x,y in((2,4),(60,58),(4,58),(58,2)):c.rect(x,y,x+1,y+1,ICE)
    shade3(c);mood(c,14,24,28,'smug',col=K,w=3,h=3,my=36,mw=8);return c
def calendarsync():
    c=C(64,64);c.rect(4,12,36,46,WH);c.rect(4,12,36,18,R);c.rect(26,24,58,60,WH);c.rect(26,24,58,30,SPUR)
    c.rect(30,38,54,41,PINK);c.rect(30,43,54,46,'#6fb7ff')
    c.rect(42,4,54,5,'#52a84a');c.rect(54,2,55,7,'#52a84a');c.rect(6,56,18,57,'#52a84a');c.rect(5,54,6,59,'#52a84a')
    shade3(c);mood(c,8,20,26,'angry',col=K,w=3,h=3,my=36,mw=8);return c
def autoreply():
    c=C(64,64);c.ell(32,24,27,19,WH);c.poly([(16,38),(10,52),(28,42)],WH)
    c.rect(10,10,13,13,R);c.rect(50,10,53,13,R);c.rect(31,6,33,12,SPUR)
    c.line(24,42,22,60,K);c.line(25,42,23,60,K);c.line(38,42,40,60,K);c.line(39,42,41,60,K);c.rect(48,40,60,50,PINK)
    shade3(c);mood(c,20,38,18,'happy',col=K,w=4,h=4,my=30,mw=14);return c
def saunapod():
    c=C(64,64);c.ell(32,38,28,22,'#c8a878')
    for x in(14,24,34,44,54):c.rect(x,18,x+1,58,'#a8885a')
    c.ell(32,38,11,11,'#f09440');c.ell(32,38,6,6,Y);c.rect(12,58,18,63,'#5e3f28');c.rect(46,58,52,63,'#5e3f28')
    for x,y in((22,6),(32,2),(42,8),(28,10),(38,4)):c.rect(x,y,x+2,y+2,'#e9ecef')
    shade3(c);mood(c,25,35,34,'angry',col=K,w=3,h=3,my=44,mw=6);return c
def feecalc():
    c=C(64,64);c.rect(12,4,51,60,'#2b2f35');c.rect(17,9,46,22,'#bdf2e6')
    for y in(30,38,46,54):
        for x in(18,26,34,42):c.rect(x,y,x+4,y+4,WH if (x+y)%3 else Y)
    c.rect(42,50,46,58,R)
    for x,y in((4,10),(58,22),(2,40),(60,48)):c.rect(x,y,x+1,y+1,Y)
    shade3(c);mood(c,22,36,12,'smug',col=K,w=3,h=3,my=19,mw=8);return c
FOES.update({'scaffold':scaffold,'donationbox':donationbox,'stainedglass':stainedglass,'restoplan':restoplan,'calendarsync':calendarsync,'autoreply':autoreply,'saunapod':saunapod,'feecalc':feecalc})
# ---------------- Stadtalt (R2 part 9, 21.12.2026): the fourth grounds against the beaten faction (400-440) ----------------
def tomblid():
    c=C(64,64);c.rect(6,24,57,58,STONE);c.rect(2,12,54,26,'#c8bca8');c.rect(2,26,54,27,'#7d7267')
    c.rect(14,14,24,24,'#7d7267');c.rect(12,58,15,63,'#7d7267');c.rect(48,58,51,63,'#7d7267')
    shade3(c);mood(c,22,38,34,'angry',col=K,w=3,h=3,my=46,mw=10);return c
def cryptbat():
    c=C(64,64);c.poly([(2,18),(22,24),(28,38),(16,34),(6,40)],'#474d58');c.poly([(61,18),(41,24),(35,38),(47,34),(57,40)],'#474d58')
    c.ell(31,28,9,11,'#2b2f35');c.rect(24,14,26,18,'#2b2f35');c.rect(36,14,38,18,'#2b2f35')
    c.line(26,38,29,46,R);c.line(37,38,34,46,R);c.rect(24,46,39,58,WH);c.rect(27,51,36,53,BLUE3)
    shade3(c);mood(c,26,34,24,'happy',col=Y,w=3,h=3,my=32,mw=4);return c
def candlerack():
    c=C(64,64);c.rect(4,38,59,43,'#474d58');c.rect(10,44,13,63,'#474d58');c.rect(50,44,53,63,'#474d58')
    for x in(6,17,28,39,50):c.rect(x,22,x+7,37,WH);c.rect(x+3,14,x+4,20,'#f09440');c.rect(x+3,11,x+4,13,Y);c.rect(x+1,17,x+2,20,'#f09440')
    c.rect(6,38,7,48,WH);c.rect(56,38,57,45,WH)
    shade3(c);mood(c,20,38,27,'angry',col=K,w=3,h=3,my=33,mw=10);return c
def reliquary():
    c=C(64,64);c.poly([(10,20),(32,4),(53,20)],'#c49a22');c.rect(10,20,53,56,'#c49a22');c.rect(18,26,45,48,ICE);c.rect(24,38,39,48,R)
    c.rect(42,44,60,56,WH);c.rect(45,48,57,49,K);c.rect(45,52,54,53,K);c.rect(6,56,57,62,'#7d7267');c.rect(31,0,32,3,Y)
    shade3(c);mood(c,24,36,30,'smug',col=K,w=3,h=3,my=36,mw=8);return c
def standdesk():
    c=C(64,64);c.rect(4,24,59,29,WOOD3);c.rect(14,30,17,62,'#9aa3ad');c.rect(46,30,49,62,'#9aa3ad')
    c.rect(8,60,22,63,'#474d58');c.rect(40,60,54,63,'#474d58');c.rect(26,34,37,40,'#474d58')
    c.rect(18,4,45,22,'#2b2f35');c.rect(21,7,42,19,'#6fb7ff')
    shade3(c);mood(c,24,36,10,'angry',col=K,w=3,h=3,my=16,mw=8);return c
def smartspeaker():
    c=C(64,64);c.rect(20,16,43,58,'#2b2f35');c.ell(31,14,12,5,'#6fb7ff');c.ell(31,14,8,3,'#2b2f35');c.rect(17,58,46,61,'#474d58')
    for y in(24,38):c.rect(6,y,8,y+1,WH);c.rect(3,y+3,5,y+4,WH);c.rect(55,y,57,y+1,WH);c.rect(58,y+3,60,y+4,WH)
    shade3(c);mood(c,25,35,28,'smug',col='#6fb7ff',w=3,h=3,my=40,mw=8);return c
def serverfan():
    c=C(64,64);c.rect(4,4,59,59,'#474d58');c.ell(31,31,24,24,'#2b2f35')
    c.poly([(31,31),(20,10),(34,12)],BLUE3);c.poly([(31,31),(52,20),(50,34)],BLUE3);c.poly([(31,31),(42,52),(28,50)],BLUE3);c.poly([(31,31),(10,42),(12,28)],BLUE3)
    c.ell(31,31,6,6,'#9aa3ad')
    for x,y in((6,6),(56,6),(6,56),(56,56)):c.rect(x,y,x+1,y+1,ICE)
    shade3(c);mood(c,27,33,29,'angry',col=K,w=2,h=2,mouth=False);return c
def ratingengine():
    c=C(64,64);c.rect(6,6,57,46,'#2b2f35');c.rect(9,9,54,43,K)
    for x in(14,22,30,38,46):c.rect(x,14,x+4,18,Y)
    c.rect(46,14,50,18,'#faea9c');c.rect(28,46,35,54,'#9aa3ad');c.rect(16,54,47,60,'#9aa3ad')
    for x,y in((2,4),(60,10),(2,40),(60,36)):c.rect(x,y,x+1,y+1,Y)
    shade3(c);mood(c,20,38,26,'smug',col='#6fb7ff',w=3,h=3,my=36,mw=10);return c
FOES.update({'tomblid':tomblid,'cryptbat':cryptbat,'candlerack':candlerack,'reliquary':reliquary,'standdesk':standdesk,'smartspeaker':smartspeaker,'serverfan':serverfan,'ratingengine':ratingengine})
# ---------------- Stadtalt (R2 part 10, 21.12.2026): the end bosses (~440), 128x128 ----------------
def founder():
    c=C(128,128);ST='#a89c8a';LS='#c8bca8';MOSS='#5aa845'
    bigman(c,ST,ST,'#9a8e7c',skin=LS,beard='#9a8e7c',shoes='#7d7267')
    c.rect(44,0,84,10,'#c49a22')
    for x in(44,56,68,80):c.rect(x,-1,x+4,2,'#c49a22')
    c.rect(48,2,52,6,MOSS);c.rect(76,4,80,8,MOSS);c.rect(62,0,66,4,Y)
    c.rect(60,56,64,92,'#7d7267');c.line(40,64,48,76,'#7d7267');c.line(86,60,90,70,'#7d7267')
    c.rect(108,10,114,100,'#9aa3ad');c.rect(98,46,124,52,'#c49a22');c.rect(106,52,116,58,ST)
    c.rect(20,118,108,127,'#7d7267');c.rect(24,120,30,124,MOSS);c.rect(96,121,102,125,MOSS)
    shade3(c);bigface(c,skin=LS);return c
def algorithm():
    c=C(128,128);RK='#2b2f35';GRN='#5fb86c'
    c.rect(30,20,98,122,RK);c.rect(38,28,90,66,'#6fb7ff')
    for y in(74,88,102):c.rect(38,y,90,y+6,'#474d58');c.rect(92,y,96,y+4,GRN)
    c.rect(92,74,96,78,Y)
    c.poly([(30,70),(4,90),(10,96),(30,82)],'#3b6fd1');c.poly([(98,70),(124,90),(118,96),(98,82)],'#3b6fd1')
    c.poly([(4,16),(16,2),(28,16)],R);c.rect(12,16,20,30,R);c.poly([(100,16),(112,2),(124,16)],GRN);c.rect(108,16,116,30,GRN)
    c.rect(24,120,104,126,'#474d58')
    shade3(c);mood(c,48,72,40,'smug',col=K,w=4,h=4,my=56,mw=12);return c
FOES.update({'founder':founder,'algorithm':algorithm})
# ---------------- Hofamstadt (R3 part 1, 21.12.2026): the swan meadow, where the 12 stops ----------------
def grudgeswan():
    c=C(64,64);DW='#d8ccbf'
    c.poly([(34,36),(60,6),(62,24),(58,42)],DW);c.poly([(28,38),(46,2),(52,16),(48,38)],WH)
    for x0,y0,x1,y1 in((36,30,47,8),(42,32,51,18),(50,32,60,14)):c.line(x0,y0,x1,y1,'#a99b8b')
    c.ell(38,44,20,12,WH);c.poly([(52,42),(63,38),(58,50)],WH)
    c.rect(16,20,22,46,WH);c.ell(19,46,6,6,WH);c.ell(17,14,8,7,WH)
    c.rect(32,56,34,61,K);c.rect(44,56,46,61,K);c.rect(27,61,35,62,K);c.rect(39,61,47,62,K)
    shade3(c);c.rect(9,12,13,17,K);c.poly([(10,13),(0,17),(1,20),(10,19)],'#f09440');c.line(1,18,9,17,'#8a3d16')
    c.rect(14,11,17,14,R);c.px(14,11,WH);c.line(12,8,18,10,K);return c
def floodgolem():
    c=C(64,64);A1='#c9ced6';A2='#9aa3ad';SB='#b58a62'
    for i,y in enumerate((8,18,28,38)):c.rect(14,y,49,y+9,A1 if i%2 else A2);c.line(14,y+9,49,y+9,'#6c7380')
    c.rect(9,4,14,50,'#474d58');c.rect(49,4,54,50,'#474d58')
    c.ell(5,34,5,9,SB);c.ell(58,34,5,9,SB);c.ell(18,55,11,6,SB);c.ell(45,55,11,6,SB)
    shade3(c);c.line(15,40,48,40,'#4a7ea6');c.line(15,41,48,41,'#4a7ea6')
    for x in(18,26,37,44):c.line(x,42,x,45,'#4a7ea6')
    for y in(10,46):c.px(11,y,WH);c.px(52,y,WH)
    c.rect(16,53,20,54,'#5e3f28');c.rect(43,53,47,54,'#5e3f28')
    mood(c,24,39,17,'angry',col=Y,w=5,h=4,my=29,mw=12);return c
def icequeue():
    c=C(64,64);WF='#cc9450'
    for x,col in((50,'#94d26a'),(32,'#f6d8bc'),(14,'#ee7ab4')):
        c.poly([(x-10,32),(x+11,32),(x+1,62)],WF);c.ell(x,24,11,10,col);c.ell(x,13,8,6,light(col,.35));c.ell(x,6,2,2,R)
        for k in(-7,0,7):c.ell(x+k,32,3,3,col)
        for k in(0,6):c.line(x-7+k,38,x+1+k//2,54-k,'#a0703a');c.line(x+8-k,38,x+1-k//2,54-k,'#a0703a')
    shade3(c)
    for x in(50,32,14):eye(c,x-6,20,EYE,3,4);eye(c,x+3,20,EYE,3,4);c.rect(x-3,28,x+3,28,K);c.line(x-7,17,x-4,18,K);c.line(x+4,18,x+7,17,K)
    c.rect(0,34,9,45,WH);c.rect(0,34,9,34,'#a99b8b');c.rect(2,37,3,42,R);c.rect(5,37,7,37,R);c.rect(7,37,7,42,R)
    return c
def bikehydra():
    c=C(64,64);T='#2db3a6';B3='#3b6fd1';ST='#9aa3ad'
    for x in(15,48):
        c.ell(x,47,14,14,'#34373c');c.ell(x,47,10,10,None)
        for dx,dy in((10,0),(0,10),(7,7),(7,-7)):c.line(x-dx,47-dy,x+dx,47+dy,'#c9ced6')
        c.ell(x,47,2,2,ST)
    for d in(0,1,2):
        c.line(15+d,47,32+d,34,R);c.line(48+d,47,32+d,34,R);c.line(32+d,36,12+d,16,T);c.line(32+d,36,32+d,12,R);c.line(32+d,36,51+d,16,B3)
    c.rect(20,33,44,36,ST)
    for x,y in((12,13),(32,8),(52,13)):
        c.rect(x-9,y-6,x+9,y-4,'#474d58');c.rect(x-10,y-5,x-8,y-1,K);c.rect(x+8,y-5,x+10,y-1,K);c.ell(x,y,5,5,'#6c7380');c.ell(x,y,4,4,Y)
    shade3(c)
    for x,y in((12,13),(32,8),(52,13)):c.rect(x-3,y-2,x-2,y,K);c.rect(x+2,y-2,x+3,y,K);c.rect(x-2,y+2,x+2,y+2,K);c.px(x-1,y+3,WH);c.px(x+1,y+3,WH)
    for x,y in((3,24),(22,20),(43,22),(60,26)):c.px(x,y,'#faea9c');c.px(x+1,y+1,'#faea9c');c.px(x,y+2,'#faea9c')
    return c
FOES.update({'grudgeswan':grudgeswan,'floodgolem':floodgolem,'icequeue':icequeue,'bikehydra':bikehydra})
# ---------------- Hofamstadt (R3 part 2, 21.12.2026): the two faction areas and their leaders ----------------
def beermat():
    c=C(64,64);c.ell(32,31,27,27,'#e8d4a0');c.ell(32,31,23,23,WH);c.ell(38,38,13,13,'#d8ccbf');c.ell(38,38,10,10,WH)
    shade3(c)
    for x in(20,25,30,35):c.rect(x,12,x+1,20,R)
    c.line(17,20,39,12,R);c.line(17,21,39,13,R);c.rect(44,14,45,21,R)
    for x,y in((2,50),(6,56),(58,52),(54,58)):c.rect(x,y,x+2,y+1,Y)
    mood(c,20,37,28,'angry',w=5,h=5,my=43,mw=12);return c
def beerbench():
    c=C(64,64);WD='#cc9450';G='#2e7a3e'
    c.poly([(4,14),(56,3),(58,14),(6,25)],WD);c.poly([(6,36),(58,30),(58,41),(6,47)],WD);c.rect(46,14,54,32,'#a0703a')
    for a,b,d,e in((14,46,6,62),(17,46,24,62),(46,41,40,62),(49,41,57,62)):
        for k in(0,1,2):c.line(a+k,b,d+k,e,G)
    c.rect(9,56,22,57,G);c.rect(42,54,54,55,G)
    shade3(c)
    for x in range(10,44,7):c.poly([(x,25-(x-10)//6),(x+5,24-(x-10)//6),(x+2,31-(x-10)//6)],WH);c.poly([(x+3,36-(x-10)//9),(x+8,35-(x-10)//9),(x+5,30-(x-10)//9)],'#c9ced6')
    c.line(8,19,54,9,'#a0703a');c.line(10,41,56,36,'#a0703a')
    mood(c,17,33,12,'angry',col=K,w=5,h=5,mouth=False);return c
def stickfish():
    c=C(64,64)
    for k in(0,1,2):c.line(6+k,62,56+k,4,'#8a6142')
    c.ell(30,33,20,12,'#cc6526');c.poly([(46,30),(63,18),(60,50)],'#a0703a');c.poly([(24,22),(38,13),(40,24)],'#a0703a');c.poly([(26,44),(38,52),(38,42)],'#a0703a')
    shade3(c)
    for x in(28,35,42):c.line(x,24,x-4,42,'#5e3f28');c.line(x+1,24,x-3,42,'#5e3f28')
    c.line(22,24,20,42,'#8a3d16');eye(c,14,27,Y,5,5);c.rect(16,29,17,31,K);c.line(11,23,20,27,K);c.line(11,24,20,28,K)
    c.poly([(9,37),(22,35),(20,42),(12,41)],K)
    for x in(12,16):c.poly([(x,37),(x+3,37),(x+1,40)],WH)
    for x,y in((18,8),(28,4),(8,16),(46,56),(56,58),(34,58)):c.ell(x,y+2,2,3,'#f09440');c.rect(x,y+2,x+1,y+4,Y)
    return c
def floodstory():
    c=C(64,64);GL='#4a7ea6';WV='#7fb0d0'
    c.rect(44,33,56,37,WV);c.rect(53,35,58,52,WV);c.rect(44,49,56,53,WV);c.rect(12,28,45,62,GL)
    c.poly([(12,28),(15,8),(26,1),(42,2),(47,9),(38,8),(33,13),(35,20),(45,28)],WV);c.ell(16,27,6,4,WH);c.ell(27,28,6,4,WH);c.ell(39,27,7,4,WH)
    shade3(c)
    for x,y in((26,2),(34,2),(41,4),(46,9),(37,9),(20,5)):c.rect(x,y,x+2,y+1,WH)
    for x in(17,40):c.rect(x,34,x+1,58,WV)
    for y,n in((38,6),(46,4),(54,6)):c.rect(38,y,38+n,y+1,R)
    for x,y in((4,18),(56,14),(6,44),(60,24),(52,4)):c.rect(x,y,x+1,y+3,'#a8d6ff')
    mood(c,18,30,36,'shout',w=5,h=5,my=49);return c
def paintchart():
    c=C(64,64);T='#2db3a6'
    for i,(x,y,col) in enumerate(((0,18,'#d8ccbf'),(52,18,'#c9ced6'),(11,8,'#f6d8bc'),(41,8,'#fbf7ee'),(26,2,'#f4efe6'))):c.poly([(x,y),(x+12,y),(36,54),(28,54)],col)
    shade3(c)
    for a,b in((12,18),(23,8),(26,2),(38,2),(41,8),(52,18)):c.line(a,b,32,50,'#a99b8b')
    for x,y in((3,23),(15,13),(30,8),(45,13),(55,23)):c.rect(x,y,x+4,y+1,'#6c7380')
    c.ell(32,46,13,12,T);c.ell(32,58,3,3,'#c49a22');c.line(20,50,24,55,dark(T,.75));c.line(44,50,40,55,dark(T,.75))
    c.rect(29,13,36,14,R);c.line(29,17,35,20,R);c.line(35,17,29,20,R)
    mood(c,24,36,42,'smug',w=4,h=5,my=51,mw=8);return c
def lawnbot():
    c=C(64,64);G='#52a84a';BD='#474d58'
    c.ell(33,32,27,15,BD);c.rect(6,33,60,46,'#2b2f36');c.ell(38,24,14,6,'#2db3a6')
    c.ell(48,48,10,10,'#1b1b22');c.ell(15,51,7,7,'#1b1b22')
    shade3(c);c.ell(48,48,5,5,'#9aa3ad');c.ell(48,48,2,2,'#474d58');c.ell(15,51,3,3,'#9aa3ad')
    c.rect(8,30,28,37,K);c.rect(11,32,15,35,R);c.rect(20,32,24,35,R);c.px(11,32,WH);c.px(20,32,WH);c.line(9,27,17,31,K);c.line(27,27,19,31,K)
    c.rect(33,22,43,23,WH)
    for x in(0,4,8):c.poly([(x,46),(x+4,46),(x+1,54)],'#c9ced6')
    for x in range(0,64,4):c.line(x,63,x+(x//4)%3-1,58-(x//4)%2*2,G);c.line(x+1,63,x+1+(x//4)%3-1,59,G)
    for x,y in((58,18),(62,10),(54,8),(60,26)):c.line(x,y,x+1,y+3,'#94d26a')
    return c
def moodshower():
    c=C(64,64);ST='#9aa3ad'
    c.rect(50,4,55,62,ST);c.rect(24,4,52,8,ST);c.rect(4,10,46,22,'#c9ced6');c.rect(22,6,28,11,ST);c.rect(43,60,62,62,ST);c.rect(43,34,60,46,'#2b2f36')
    shade3(c)
    for i,col in enumerate(('#ee7ab4','#9a6dcf','#3b6fd1','#2db3a6','#94d26a',Y,'#f09440')):c.rect(4+i*6,23,9+i*6,25,col)
    c.rect(46,37,49,40,'#2db3a6');c.rect(52,37,55,40,R);c.rect(46,42,57,43,WH)
    for x,y in((7,29),(14,35),(22,29),(38,31),(9,44),(18,50),(36,48),(5,56),(26,58),(39,57)):c.rect(x,y,x+1,y+4,'#7fb0d0');c.px(x,y+4,'#4a7ea6')
    for x0,y0,x1,y1 in((30,28,24,38),(24,38,32,41),(32,41,26,53)):c.line(x0,y0,x1,y1,Y);c.line(x0+1,y0,x1+1,y1,'#faea9c')
    mood(c,15,30,13,'angry',w=4,h=4,my=20,mw=8);return c
def archmodel():
    c=C(64,64);GLS='#a8d6ff'
    c.rect(2,52,61,59,'#b58a62');c.rect(5,20,23,52,'#d8ccbf');c.rect(26,4,47,52,WH);c.rect(49,30,60,52,'#d8ccbf');c.rect(6,60,9,63,'#8a6142');c.rect(54,60,57,63,'#8a6142')
    shade3(c)
    for y in(25,32,39,46):c.rect(8,y,20,y+3,GLS);c.rect(14,y,14,y+3,'#d8ccbf')
    for y in(29,36,43):c.rect(29,y,44,y+3,GLS);c.rect(36,y,37,y+3,WH)
    for y in(34,41):c.rect(51,y,58,y+3,GLS)
    for x,y in((25,48),(48,46),(6,49),(56,49)):c.rect(x,y+3,x,y+4,'#5e3f28');c.ell(x,y,3,3,'#52a84a')
    for x,col in((16,R),(34,'#2db3a6'),(41,Y)):c.rect(x,53,x+1,56,col);c.px(x,52,SK)
    for x,y in((1,8),(12,10),(56,12),(60,22)):c.px(x,y,'#7fb0d0');c.rect(x,y+1,x+1,y+2,GLS)
    mood(c,30,40,11,'smug',w=4,h=5,my=22,mw=8);return c
def xaver():
    c=C(128,128);G='#2e7a3e';V='#6c7380'
    bigman(c,WH,'#5e3f28','#f4efe6',skin='#e8b48c');c.rect(32,52,56,92,V);c.rect(72,52,96,92,V);c.rect(32,84,96,92,'#474d58')
    c.ell(64,9,20,9,G);c.rect(34,14,94,20,G);c.rect(44,10,84,13,'#5e3f28');c.poly([(82,12),(96,-2),(92,14)],WH)
    c.rect(98,64,122,94,Y);c.rect(120,70,126,74,'#c9ced6');c.rect(124,70,127,88,'#c9ced6');c.rect(120,86,126,90,'#c9ced6');c.ell(103,62,6,5,WH);c.ell(111,60,7,5,WH);c.ell(119,63,5,4,WH)
    shade3(c)
    for x,y,col in((38,58,Y),(46,64,R),(38,72,'#c9ced6'),(80,58,'#c9ced6'),(88,66,Y),(80,74,G)):c.ell(x,y,3,3,col);c.px(x-1,y-1,WH)
    for y in(60,68,76):c.rect(62,y,64,y+1,'#8a6142')
    for x in(104,111,118):c.rect(x,70,x+1,90,'#c49a22')
    bigface(c,'angry',skin='#e8b48c');c.ell(56,42,9,4,WH);c.ell(73,42,9,4,WH);c.rect(44,42,48,46,WH);c.rect(81,42,85,46,WH);c.ell(64,37,3,3,'#e8636d');c.rect(61,47,68,48,K);return c
def clarissa():
    c=C(128,128);T='#2db3a6';H='#f4c430'
    bigman(c,'#fbf7ee','#474d58',H,shoes=WH);c.rect(38,14,47,50,H);c.rect(81,14,90,50,H);c.ell(64,12,25,11,H);c.poly([(54,52),(64,80),(74,52)],'#2b2f36')
    c.rect(48,48,80,56,T);c.rect(74,54,84,78,T)
    c.poly([(0,92),(44,68),(48,76),(4,101)],'#a8d6ff');c.ell(3,96,4,5,WH)
    c.rect(106,58,124,84,'#2b2f36')
    shade3(c);c.rect(108,61,122,80,'#a8d6ff');c.rect(110,70,114,80,WH);c.rect(116,65,120,80,WH);c.ell(3,96,2,3,'#7fb0d0')
    for k in(8,18,28):c.line(8+k,92-k//2,12+k,98-k//2,'#4a7ea6')
    c.rect(32,122,58,124,'#a99b8b');c.rect(70,122,96,124,'#a99b8b')
    bigface(c,'smug');c.rect(57,42,71,43,R);c.px(72,41,R);c.px(73,40,R);c.rect(44,38,45,41,T);c.rect(83,38,84,41,T);return c
FOES.update({'beermat':beermat,'beerbench':beerbench,'stickfish':stickfish,'floodstory':floodstory,'paintchart':paintchart,'lawnbot':lawnbot,'moodshower':moodshower,'archmodel':archmodel,'xaver':xaver,'clarissa':clarissa})
# ---------------- Hofamstadt (R3 part 3, 21.12.2026): the factions' second areas, the Old High Street and Phase One Lofts ----------------
def gummachine():
    c=C(64,64);BD='#474d58'
    c.rect(27,46,36,57,BD);c.rect(16,57,47,61,BD);c.poly([(16,32),(47,32),(43,49),(20,49)],R);c.ell(32,18,17,16,'#a8d6ff');c.rect(20,0,43,4,R);c.rect(28,-2,35,0,R)
    shade3(c)
    for i,(x,y) in enumerate(((21,25),(27,28),(33,28),(39,26),(44,22),(20,19),(26,22),(32,22),(38,20),(24,15),(43,15),(30,16),(35,14))):
        col=(Y,R,'#52a84a','#3b6fd1','#ee7ab4','#f09440')[i%6];c.ell(x,y,2,2,col);c.px(x-1,y-1,WH)
    c.line(20,10,24,6,WH);c.line(19,13,20,11,WH)
    eye(c,23,36,WH,5,5,False);eye(c,36,36,WH,5,5,False);c.rect(25,38,27,40,K);c.rect(36,38,38,40,K);c.line(21,33,28,36,K);c.line(42,33,35,36,K)
    c.rect(26,44,37,47,K);c.rect(30,44,33,45,Y);c.ell(50,40,4,4,'#c9ced6');c.rect(47,39,53,41,'#6c7380');return c
def shopdummy():
    c=C(64,64);S='#8a6142';WD='#b58a62';F='#e8c088'
    c.rect(30,46,33,57,WD);c.poly([(31,54),(16,62),(20,62),(33,57)],WD);c.poly([(32,54),(47,62),(43,62),(30,57)],WD)
    c.poly([(16,22),(47,22),(42,34),(45,48),(18,48),(21,34)],S);c.poly([(17,22),(4,34),(8,39),(20,30)],S);c.poly([(46,22),(58,8),(62,12),(48,32)],S)
    c.rect(28,16,35,22,F);c.ell(32,10,8,9,F);c.ell(5,38,3,3,F);c.ell(61,8,3,3,F)
    shade3(c);c.poly([(26,22),(38,22),(32,36)],WH);c.poly([(31,23),(33,23),(34,32),(32,35),(30,32)],R);c.line(25,22,31,38,'#5e3f28');c.line(39,22,33,38,'#5e3f28')
    for y in(40,44):c.rect(31,y,32,y+1,Y)
    for x in range(20,46,6):c.line(x,38,x,47,'#a0703a')
    c.poly([(44,38),(56,42),(53,52),(41,48)],Y);c.line(45,43,52,45,R);c.line(45,46,50,48,R);c.line(43,34,47,40,K)
    mood(c,26,34,8,'angry',w=4,h=4,my=15,mw=5);return c
def breadoven():
    c=C(64,64);B='#a85a3a'
    c.poly([(4,62),(4,24),(12,14),(52,14),(60,24),(60,62)],B);c.ell(18,11,10,5,'#cc9450');c.ell(44,11,10,5,'#cc9450')
    shade3(c)
    for y in range(22,62,7):
        c.line(5,y,59,y,'#5e3f28')
        for x in range(8+(y//7%2)*5,60,10):c.line(x,y,x,min(61,y+6),'#5e3f28')
    for x in(13,18,23,39,44,49):c.line(x,8,x-2,12,'#f6d8bc')
    c.ell(32,48,20,12,K);c.rect(12,48,52,60,K);c.rect(14,55,50,60,'#8a3d16')
    for x,h in((17,8),(23,13),(29,10),(35,15),(41,11),(46,7)):c.poly([(x-4,60),(x,60-h),(x+4,60)],'#f09440');c.poly([(x-2,60),(x,63-h),(x+2,60)],Y)
    for x in(18,26,34,42):c.poly([(x,38),(x+5,38),(x+2,43)],'#c9ced6')
    eye(c,17,25,Y,7,6,False);eye(c,40,25,Y,7,6,False);c.rect(20,28,22,30,K);c.rect(41,28,43,30,K);c.line(14,20,25,25,K);c.line(14,21,25,26,K);c.line(50,20,39,25,K);c.line(50,21,39,26,K)
    for x,y in((30,4),(32,1),(33,6)):c.rect(x,y,x+1,y+1,WH)
    return c
def closingsale():
    c=C(64,64);F='#4a7ea6'
    c.rect(6,16,58,62,F);c.rect(1,2,62,16,R)
    shade3(c)
    T={'S':('111','100','111','001','111'),'A':('111','101','111','101','101'),'L':('100','100','100','100','111'),'E':('111','100','110','100','111')}
    for i,ch in enumerate('SALE'):
        for y,row in enumerate(T[ch]):
            for x,b in enumerate(row):
                if b=='1':c.rect(9+i*12+x*3,3+y*2,11+i*12+x*3,4+y*2,WH)
    for i,x in enumerate(range(3,60,7)):
        c.rect(x,17,x+6,20,WH if i%2 else R);c.poly([(x+1,21),(x+5,21),(x+3,26+(i*3)%6)],'#a8d6ff')
    c.rect(10,29,27,43,Y);c.rect(37,29,54,43,Y);c.rect(10,43,27,44,'#5e3f28');c.rect(37,43,54,44,'#5e3f28')
    c.rect(16,33,20,41,K);c.rect(43,33,47,41,K);c.rect(16,33,17,35,WH);c.rect(43,33,44,35,WH);c.line(8,26,27,31,K);c.line(8,27,27,32,K);c.line(56,26,37,31,K);c.line(56,27,37,32,K)
    c.rect(20,49,43,62,K)
    for x in(22,28,34,40):c.poly([(x-1,49),(x+3,49),(x+1,54)],WH)
    c.poly([(47,48),(57,46),(58,54),(48,56)],WH);c.line(49,51,56,49,R);c.line(49,53,55,52,R);return c
def videobell():
    c=C(64,64);BD='#474d58';T='#2db3a6'
    c.rect(18,3,46,61,BD);c.rect(21,6,43,38,'#2b2f36');shade3(c)
    c.ell(32,22,12,12,WH);c.ell(30,22,7,7,T);c.ell(30,22,3,4,K);c.rect(26,17,28,19,WH);c.line(18,8,30,13,K);c.line(18,9,30,14,K);c.line(46,8,35,13,K);c.line(46,9,35,14,K)
    c.ell(32,49,9,9,T);c.ell(32,49,6,6,BD);c.ell(32,49,4,4,'#70dcc9');c.px(30,47,WH);c.rect(41,57,43,58,R)
    for r0 in(8,13):
        for k in(-1,0,1):c.rect(18-r0+abs(k)*2,22+k*6,19-r0+abs(k)*2,24+k*6,'#70dcc9');c.rect(45+r0-abs(k)*2,22+k*6,46+r0-abs(k)*2,24+k*6,'#70dcc9')
    return c
def rowerg():
    c=C(64,64);ST='#9aa3ad';BD='#474d58';T='#2db3a6'
    c.poly([(8,46),(62,36),(62,42),(8,52)],ST);c.poly([(12,48),(18,48),(14,62),(8,62)],BD);c.poly([(54,42),(60,41),(62,62),(56,62)],BD);c.rect(38,31,54,37,R);c.ell(19,25,17,17,BD)
    shade3(c);c.ell(19,25,12,12,'#2b2f36')
    for x,y in((19,14),(19,36),(8,25),(30,25)):c.rect(x-1,y-1,x+1,y+1,ST)
    eye(c,11,20,T,5,6);eye(c,23,20,T,5,6);c.line(8,16,16,20,K);c.line(8,15,16,19,ST);c.line(31,16,23,20,K);c.line(31,15,23,19,ST);c.rect(13,31,26,33,WH)
    for x in(16,19,22):c.line(x,31,x,33,K)
    c.line(35,22,54,10,'#c9ced6');c.line(35,23,54,11,'#6c7380')
    for k in range(4):c.line(50+k,3,56+k,19,'#a0703a')
    c.line(49,3,55,19,K);c.line(54,3,60,19,K);c.rect(40,28,50,30,'#2b2f36');return c
def outdoorkitchen():
    c=C(64,64);S='#c9ced6';ST='#9aa3ad'
    c.rect(5,34,59,57,S);c.poly([(8,26),(15,5),(49,5),(56,26)],ST);c.rect(2,30,62,34,'#474d58');c.rect(8,57,13,62,'#2b2f36');c.rect(51,57,56,62,'#2b2f36');c.rect(22,1,42,4,'#474d58')
    shade3(c);c.rect(10,26,54,30,K)
    for x in range(13,54,7):c.poly([(x-2,30),(x,25),(x+2,30)],'#a8d6ff');c.px(x,28,WH)
    for x0,y0 in((4,8),(59,10)):
        c.line(x0,y0,x0-3,y0+6,Y);c.line(x0-3,y0+6,x0+2,y0+7,Y);c.line(x0+2,y0+7,x0-1,y0+14,Y);c.line(x0+1,y0,x0-2,y0+6,'#faea9c')
    for x in(11,20,29):c.ell(x,40,3,3,'#474d58');c.rect(x,37,x,39,WH)
    c.rect(9,46,33,55,'#9aa3ad');c.rect(17,48,25,49,'#474d58');c.poly([(38,37),(56,40),(54,53),(36,50)],Y);c.line(40,42,52,44,R);c.line(40,46,49,47,R)
    mood(c,22,37,13,'angry',w=5,h=5,my=22,mw=12);return c
def concierge():
    c=C(64,64);M='#d8ccbf'
    c.rect(34,4,54,20,'#b58a62');c.rect(10,10,32,22,'#cc9450');c.rect(38,-2,50,4,'#cc9450');c.rect(3,28,60,62,M);c.rect(0,22,63,28,'#474d58')
    shade3(c);c.rect(43,4,46,20,Y);c.rect(19,10,22,22,WH);c.rect(12,13,16,16,WH);c.rect(49,13,53,17,WH)
    for pts in(((6,60),(16,46),(14,38),(20,30)),((44,61),(50,50),(48,42),(57,31)),((28,61),(33,55),(30,50))):
        for a,b in zip(pts,pts[1:]):c.line(a[0],a[1],b[0],b[1],'#a99b8b')
    c.ell(55,20,5,3,Y);c.rect(49,21,61,22,'#c49a22');c.rect(54,14,56,16,Y)
    c.line(11,30,11,42,K);c.line(12,30,12,42,K);c.rect(9,40,14,46,K);c.line(12,47,24,52,K);c.rect(24,51,27,53,R)
    mood(c,20,38,36,'smug',w=6,h=6,my=49,mw=14);return c
FOES.update({'gummachine':gummachine,'shopdummy':shopdummy,'breadoven':breadoven,'closingsale':closingsale,'videobell':videobell,'rowerg':rowerg,'outdoorkitchen':outdoorkitchen,'concierge':concierge})
# ---------------- Hofamstadt (R3 part 5, 21.12.2026): the grounds you fight on against the beaten faction ----------------
def outboard():
    c=C(64,64);B='#3b6fd1';ST='#9aa3ad';BD='#474d58'
    c.rect(2,33,26,39,'#8a6142');c.rect(26,30,38,52,ST);c.poly([(20,47),(48,47),(44,55),(20,55)],ST);c.poly([(24,55),(36,55),(26,63)],BD)
    c.poly([(16,8),(24,3),(46,3),(54,10),(54,30),(16,30)],B);c.rect(16,25,54,28,WH);c.rect(20,33,25,44,BD);c.rect(4,20,16,23,BD);c.rect(0,18,8,25,R)
    c.ell(50,43,3,6,Y);c.ell(50,59,3,5,Y);c.ell(50,51,3,3,BD)
    shade3(c);c.rect(41,6,49,8,WH);c.line(54,16,60,20,WH);c.rect(59,19,62,22,R)
    for x,y in((58,8),(61,4),(56,2)):c.rect(x,y,x+1,y+1,'#c9ced6')
    mood(c,23,38,12,'angry',w=5,h=5,my=21,mw=12);return c
def landnet():
    c=C(64,64);G='#2e7a3e';D='#1d4a30';M='#52a84a'
    c.poly([(40,36),(45,33),(62,59),(57,63)],'#8a6142');c.ell(25,24,23,21,'#9aa3ad');c.ell(25,24,20,18,D);c.poly([(8,32),(42,32),(33,55),(17,55)],D)
    shade3(c)
    for x in range(8,44,6):c.line(x,12 if 12<x<38 else 20,17+(x-8)*16//34,53,M)
    for y in(18,26,34,42,49):
        h=int(20*max(0,1-((y-24)/18)**2)**.5) if y<34 else int(17-(y-32)*.4);c.line(25-h,y,25+h,y,M)
    c.poly([(20,34),(28,34),(28,44),(37,45),(38,51),(20,51)],'#a0703a');c.line(20,51,38,51,'#3e2a1f');c.line(20,50,38,50,'#6e4a24');c.rect(25,37,28,38,Y);c.rect(25,41,28,42,Y)
    mood(c,14,30,18,'angry',col=WH,w=6,h=6,mouth=False);c.rect(17,21,19,23,K);c.rect(30,21,32,23,K);c.rect(47,42,50,46,R);return c
def fishfinder():
    c=C(64,64);BD='#474d58';T='#2db3a6';L='#94d26a'
    c.rect(26,48,38,56,'#9aa3ad');c.rect(16,56,48,61,'#9aa3ad');c.rect(4,8,59,48,BD);c.rect(8,12,46,44,'#2b2f36')
    shade3(c);c.rect(10,14,44,42,'#0e4650')
    for r0 in(8,14,20):
        for a in range(20,161,4):
            import math
            x=27+r0*1.3*math.cos(math.radians(a));y=43-r0*math.sin(math.radians(a))
            if 10<=x<=44 and 14<=y<=42:c.px(x,y,'#177d7d')
    for x in range(10,45):c.rect(x,40-(x*7%5)//2,x,42,T)
    c.rect(16,20,20,25,L);c.rect(33,20,37,25,L);c.rect(18,23,20,25,K);c.rect(33,23,35,25,K);c.line(14,16,21,19,L);c.line(39,16,32,19,L);c.line(20,32,33,32,L);c.px(19,31,L);c.px(34,31,L)
    c.ell(53,17,3,3,R);c.ell(53,27,3,3,Y);c.ell(53,37,3,3,'#52a84a')
    for x0,y0 in((56,50),(4,50)):
        c.line(x0,y0,x0-3,y0+5,Y);c.line(x0-3,y0+5,x0+3,y0+6,Y);c.line(x0+3,y0+6,x0,y0+12,Y);c.line(x0+1,y0,x0-2,y0+5,'#faea9c')
    return c
def clubsmoker():
    c=C(64,64);BD='#474d58'
    c.rect(34,2,42,18,'#6c7380');c.rect(31,1,45,3,'#6c7380');c.ell(26,34,21,20,BD);c.rect(5,34,47,52,BD);c.rect(8,52,12,62,'#2b2f36');c.rect(40,52,44,62,'#2b2f36');c.rect(44,14,63,16,'#9aa3ad')
    shade3(c);c.rect(11,38,41,51,K);c.rect(13,46,39,51,'#8a3d16')
    for x,h in((16,8),(21,11),(26,9),(31,12),(36,8)):c.poly([(x-3,51),(x,51-h),(x+3,51)],'#f09440');c.poly([(x-1,51),(x,53-h),(x+1,51)],Y)
    for x in(15,22,29,36):c.poly([(x-2,38),(x+2,38),(x,42)],'#c9ced6')
    for x in(50,58):c.line(x,17,x,19,'#9aa3ad');c.ell(x,25,2,6,'#cc9450');c.poly([(x-3,34),(x+3,34),(x,30)],'#a0703a');c.px(x-1,21,K);c.line(x,23,x,28,'#e8c088')
    c.rect(48,38,62,57,WH);c.line(48,58,62,58,'#a99b8b')
    for y in(42,45,48):c.line(50,y,60,y,'#9aa3ad')
    c.rect(54,52,60,54,R);c.rect(46,37,49,39,Y)
    for x,y in((28,2),(25,6),(48,4),(51,1)):c.ell(x,y,1,1,'#c9ced6')
    mood(c,14,33,24,'angry',col=Y,w=6,h=5,mouth=False);c.rect(17,26,19,28,K);c.rect(33,26,35,28,K);return c
def lounger():
    c=C(64,64);WD='#b58a62';T='#2db3a6'
    c.poly([(2,46),(33,46),(51,6),(60,10),(41,54),(2,54)],WD);c.rect(6,54,10,62,'#8a6142');c.rect(36,54,40,62,'#8a6142');c.line(52,24,60,60,'#8a6142');c.line(53,24,61,60,'#8a6142');c.line(54,24,62,60,'#8a6142')
    c.poly([(24,42),(42,2),(56,8),(38,48)],WH);c.poly([(8,40),(28,40),(28,49),(8,49)],WH)
    shade3(c)
    for k in(.12,.42,.72):
        x=24+18*k;y=42-40*k;c.poly([(x,y),(x+2.6,y-5.6),(x+16.6,y+.4),(x+14,y+6)],T)
    for x in(11,18,25):c.rect(x,41,x+2,48,T)
    c.poly([(26,18),(39,18),(38,26),(28,26)],K);c.poly([(43,18),(56,18),(54,26),(44,26)],K);c.rect(39,19,43,20,K);c.line(29,20,32,20,'#a8d6ff');c.line(46,20,49,20,'#a8d6ff');c.line(29,21,30,21,WH);c.line(46,21,47,21,WH)
    c.rect(33,33,44,33,K);c.px(45,32,K);c.px(32,32,K);c.rect(2,56,22,63,Y)
    for x in(5,9,13,17):c.rect(x,58,x+1,61,K)
    return c
def flamingo():
    c=C(64,64);P='#ee7ab4';D='#bf3f85'
    c.poly([(44,38),(63,20),(62,44)],'#f9c2dc');c.ell(36,48,26,13,P);c.rect(12,14,20,46,P);c.ell(21,12,11,9,P);c.poly([(12,8),(1,13),(2,20),(12,17)],WH)
    shade3(c);c.ell(36,42,14,4,D);c.poly([(1,14),(6,13),(7,18),(2,24)],K);c.ell(36,43,10,2,'#771e52')
    for x in(20,54):c.line(x,46,x-2,57,D)
    eye(c,17,8,WH,6,6,False);c.rect(17,10,19,12,K);c.line(14,4,24,8,K);c.line(14,5,24,9,K);c.rect(27,6,28,9,'#f9c2dc');c.line(15,18,15,34,'#f9c2dc')
    c.rect(28,49,46,60,WH);c.line(28,61,46,61,'#a99b8b');c.rect(31,51,32,57,R);c.rect(35,51,39,52,R);c.rect(38,53,39,53,R);c.rect(35,54,39,54,R);c.rect(35,55,36,55,R);c.rect(35,56,39,57,R);c.rect(42,51,43,57,R)
    for x,y in((5,58),(9,61),(58,60),(61,56)):c.rect(x,y,x+1,y,'#a8d6ff')
    return c
def patioheater():
    c=C(64,64);ST='#c9ced6';BD='#474d58'
    c.poly([(2,12),(20,3),(43,3),(61,12),(61,15),(2,15)],ST);c.rect(28,1,35,3,BD);c.rect(20,16,43,34,BD);c.rect(28,35,35,48,'#9aa3ad');c.poly([(20,46),(43,46),(48,62),(15,62)],ST)
    shade3(c);c.rect(22,16,41,33,'#cc6526')
    for x in range(23,42,3):c.line(x,16,x,33,'#8a3d16')
    for x,h in((24,5),(29,8),(34,6),(39,7)):c.poly([(x-2,33),(x,33-h),(x+2,33)],'#f09440');c.px(x,32,Y)
    mood(c,24,35,20,'angry',col=Y,w=5,h=5,mouth=False);c.rect(26,22,28,24,K);c.rect(35,22,37,24,K);c.rect(28,29,36,30,K)
    for x0,y0 in((12,20),(6,26),(50,20),(56,26)):
        for k in range(4):c.rect(x0+(k%2)*2,y0+k*3,x0+1+(k%2)*2,y0+2+k*3,('#f09440',Y)[k%2])
    c.ell(24,54,2,2,R);c.rect(30,52,42,53,BD);c.rect(30,56,38,57,BD);return c
def smartmirror():
    c=C(64,64);T='#2db3a6';S='#e8b48c'
    c.rect(12,1,51,56,'#c9ced6');c.rect(18,57,45,62,'#474d58')
    shade3(c);c.rect(15,3,48,53,'#faea9c');c.rect(17,5,46,51,'#a8d6ff')
    c.poly([(17,18),(30,5),(36,5),(17,24)],'#bdd8f6');c.poly([(20,51),(23,42),(40,42),(43,51)],T);c.poly([(28,42),(35,42),(31,47)],S)
    c.rect(28,36,35,43,S);c.ell(32,27,10,11,S);c.ell(32,16,11,5,'#a0703a');c.rect(21,16,24,26,'#a0703a');c.rect(40,16,43,24,'#a0703a');c.line(25,14,34,12,'#cc9450')
    c.rect(26,34,38,36,WH);c.line(26,33,38,33,K);c.line(27,37,37,37,K);c.px(25,32,K);c.px(39,32,K)
    mood(c,25,35,24,'smug',w=4,h=4,mouth=False);c.rect(37,43,46,49,Y);c.line(39,45,44,45,R);c.line(39,47,43,47,R)
    for x,y in((5,8),(58,12),(4,34),(59,38),(8,52),(56,54)):c.line(x-2,y,x+2,y,Y);c.line(x,y-2,x,y+2,Y);c.px(x,y,WH)
    return c
FOES.update({'outboard':outboard,'landnet':landnet,'fishfinder':fishfinder,'clubsmoker':clubsmoker,'lounger':lounger,'flamingo':flamingo,'patioheater':patioheater,'smartmirror':smartmirror})
# ---------------- Hofamstadt (R3 part 6, 21.12.2026): the second grounds against the beaten faction (320-360) ----------------
def beerbarrel():
    c=C(64,64);W2='#a0703a';ST='#9aa3ad';BD='#474d58'
    c.ell(32,32,28,26,W2);c.rect(16,6,48,58,W2)
    shade3(c)
    for x in(22,29,36,43):c.line(x,8,x,56,'#6e4a24')
    for y in(15,45):c.rect(8,y,56,y+3,ST);c.rect(8,y+4,56,y+4,BD);c.rect(14,y+1,15,y+2,BD);c.rect(48,y+1,49,y+2,BD)
    mood(c,17,38,25,'angry',col=WH,w=7,h=7,mouth=False);c.rect(17,29,19,31,K);c.rect(38,29,40,31,K)
    c.rect(26,34,34,37,Y);c.rect(29,30,31,34,Y);c.rect(27,29,33,30,'#c49a22');c.rect(26,38,28,41,Y);c.rect(26,45,27,50,'#faea9c');c.line(34,41,46,41,K);c.line(33,42,33,43,K);c.line(47,42,47,43,K)
    for x,y in((1,52),(4,57),(0,61),(59,56),(62,60)):c.rect(x,y,x+2,y+1,'#c9ced6')
    c.rect(20,10,30,11,'#e8c088');return c
def depositcrate():
    c=C(64,64);BR='#a0703a';G='#2e7a3e'
    c.rect(8,26,56,53,R)
    for i,x in enumerate((10,22,34,46)):
        b=(G,BR)[i%2];c.rect(x,14,x+8,26,b);c.rect(x+2,5,x+6,14,b);c.rect(x+2,3,x+6,5,Y)
    c.rect(16,54,21,62,G);c.rect(42,54,47,62,BR);c.poly([(8,34),(0,40),(2,45),(8,41)],'#97242c')
    shade3(c)
    for x in(12,24,36,48):c.rect(x,16,x,23,'#d2efa6' if x in(12,36) else '#e8c088')
    c.rect(8,26,56,27,'#e8636d');c.rect(12,48,52,50,'#97242c')
    mood(c,18,39,31,'angry',col=WH,w=7,h=6,mouth=False);c.rect(18,34,20,36,K);c.rect(39,34,41,36,K);c.rect(25,41,38,45,K)
    for x in(26,30,34):c.rect(x,41,x+2,42,WH)
    c.ell(3,35,3,3,Y);c.rect(2,33,3,37,'#806418');c.px(1,35,'#faea9c');return c
def iceblock():
    c=C(64,64);I='#a8d6ff';BD='#474d58'
    c.poly([(5,18),(16,6),(59,6),(59,46),(48,58),(5,58)],I)
    shade3(c);c.poly([(6,18),(17,7),(58,7),(48,18)],'#bdf2e6');c.poly([(48,19),(58,8),(58,45),(48,57)],'#6fa0f0')
    c.line(9,24,17,24,WH);c.line(9,25,9,33,WH);c.line(38,52,44,46,WH);c.line(41,53,45,49,WH);c.line(24,20,30,27,'#6fa0f0');c.line(30,27,27,31,'#6fa0f0')
    mood(c,13,33,28,'angry',col=WH,w=7,h=6,mouth=False);c.rect(13,31,15,33,K);c.rect(33,31,35,33,K);c.line(21,39,32,39,K);c.line(20,40,20,41,K);c.line(33,40,33,41,K)
    c.ell(25,49,8,3,'#f09440');c.poly([(33,49),(39,44),(39,54)],'#f09440');c.rect(19,48,20,49,K);c.line(24,47,28,47,'#f9c486')
    c.line(30,8,24,0,BD);c.line(31,8,25,0,BD);c.line(38,8,44,0,BD);c.line(39,8,45,0,BD);c.rect(22,0,47,1,BD)
    for x,y in((2,60),(9,62),(18,60),(27,62),(36,60),(46,62),(55,59),(61,61)):c.rect(x,y,x+2,y,'#e8c088')
    return c
def brewkettle():
    c=C(64,64);CU='#cc6526';BD='#474d58'
    c.poly([(13,26),(43,26),(31,9),(25,9)],CU);c.rect(24,0,32,10,CU);c.ell(28,36,24,16,CU);c.rect(9,50,47,53,BD);c.rect(9,54,12,62,BD);c.rect(44,54,47,62,BD)
    shade3(c);c.rect(5,29,51,31,Y);c.rect(5,32,51,32,'#806418');c.rect(23,8,33,9,Y);c.line(14,24,22,12,'#f9c486')
    for x in range(9,50,8):c.px(x,30,'#806418')
    mood(c,15,33,36,'angry',col=WH,w=7,h=6,mouth=False);c.rect(15,39,17,41,K);c.rect(33,39,35,41,K);c.line(20,47,34,47,K);c.line(19,48,19,48,K);c.line(35,48,35,48,K)
    for x,h in((17,6),(23,8),(29,6),(35,8),(40,5)):c.poly([(x-3,62),(x,62-h),(x+3,62)],'#f09440');c.poly([(x-1,62),(x,64-h),(x+1,62)],Y)
    c.rect(48,20,62,47,WH);c.rect(46,18,63,20,'#d8ccbf');c.rect(46,47,63,49,'#d8ccbf')
    for y,x1 in((24,59),(28,60),(32,58),(36,60)):c.line(50,y,x1,y,'#7d7267')
    c.ell(57,42,3,3,R);c.px(56,41,'#f6a5a8')
    for x,y in((37,3),(41,6),(18,4),(14,1)):c.ell(x,y,1,1,'#c9ced6')
    return c
def whitenoise():
    c=C(64,64);T='#2db3a6';BD='#474d58'
    c.ell(32,40,23,18,WH);c.rect(9,40,55,56,WH);c.ell(32,25,20,8,'#c9ced6');c.rect(14,57,20,60,BD);c.rect(44,57,50,60,BD)
    shade3(c)
    for y,x0,x1 in((21,24,40),(24,18,46),(27,16,48),(30,22,42)):
        for x in range(x0,x1+1,4):c.rect(x,y,x+1,y,BD)
    c.rect(9,46,55,47,T);mood(c,18,40,37,'angry',w=6,h=6,mouth=False);c.ell(32,51,7,3,K);c.rect(29,53,35,54,R)
    for x0,x1,y in((0,6,30),(2,9,22),(0,5,14),(57,63,30),(54,61,22),(58,63,14),(24,40,12),(18,46,7),(12,52,2)):
        for x in range(x0,x1+1):c.px(x,y+(1 if x%4<2 else 0),'#9aa3ad')
    return c
def massagechair():
    c=C(64,64);B='#474d58';A='#6c7380';T='#2db3a6'
    c.poly([(16,3),(46,3),(50,42),(12,42)],B);c.rect(12,38,51,51,B);c.rect(2,27,13,52,A);c.rect(50,27,61,52,A);c.ell(7,27,6,5,A);c.ell(56,27,6,5,A);c.rect(14,52,49,61,'#2b2f36')
    shade3(c);c.line(31,24,31,37,'#2b2f36');c.rect(14,44,49,44,'#2b2f36')
    mood(c,20,36,11,'angry',col=Y,w=7,h=6,mouth=False);c.rect(24,14,26,16,K);c.rect(36,14,38,16,K);c.line(24,22,39,22,K);c.px(23,21,K);c.px(40,21,K)
    for x in(22,40):c.ell(x,31,4,4,T);c.ell(x,31,2,2,'#0e4650');c.px(x-2,29,'#bdf2e6')
    c.rect(53,31,59,41,'#2b2f36');c.rect(55,33,56,34,R);c.rect(55,37,57,38,T)
    for x in(0,63):
        for y in(16,20,24):c.px(x,y,'#9aa3ad');c.px(abs(x-1),y+1,'#9aa3ad')
    c.rect(18,54,45,55,'#454b54');return c
def decibelmeter():
    c=C(64,64);BD='#474d58'
    for x1 in(12,31,50):c.line(31,46,x1,63,BD);c.line(32,46,x1+1,63,BD);c.line(33,46,x1+2,63,BD)
    c.rect(15,16,48,49,Y);c.ell(32,8,8,8,BD)
    shade3(c)
    for x,y in((28,5),(33,4),(37,8),(30,10),(35,12)):c.px(x,y,'#9aa3ad')
    c.rect(18,20,45,36,WH);c.poly([(36,20),(45,20),(45,29)],R)
    for x,y in((20,30),(22,25),(26,22),(31,21)):c.rect(x,y,x+1,y+1,'#52a84a')
    c.line(31,36,42,23,K);c.line(32,36,43,23,K);mood(c,23,34,27,'angry',w=4,h=5,mouth=False)
    c.rect(21,41,42,46,K)
    for x in(22,26,30,34,38):c.rect(x,41,x+2,43,WH)
    for s in(0,1):
        f=(lambda x:63-x) if s else (lambda x:x)
        for a,b,d,e in((6,8,11,17),(11,17,4,22),(4,22,10,33)):c.line(f(a),b,f(d),e,Y);c.line(f(a+1),b,f(d+1),e,'#faea9c')
    return c
def winefridge():
    c=C(64,64);BD='#474d58';B='#2b2f36'
    c.rect(14,1,49,56,B);c.rect(17,57,22,62,BD);c.rect(41,57,46,62,BD)
    shade3(c);c.rect(18,5,45,44,'#2c4ba6');c.rect(20,7,43,42,'#3b6fd1');c.line(22,18,31,8,'#6fa0f0');c.line(22,21,34,8,'#6fa0f0')
    for y in(28,37):
        for x in(23,31,39):c.ell(x,y,2,2,'#97242c');c.px(x-1,y-1,'#e8636d')
        c.rect(20,y+3,43,y+3,'#c9ced6')
    mood(c,23,35,13,'smug',col=WH,w=6,h=5,mouth=False);c.rect(23,14,25,16,K);c.rect(35,14,37,16,K);c.line(26,22,38,22,WH);c.px(39,21,WH)
    c.poly([(21,46),(31,50),(21,54)],R);c.poly([(42,46),(32,50),(42,54)],R);c.rect(30,48,33,52,'#97242c');c.rect(46,22,47,30,'#c9ced6')
    for x in(3,58):c.rect(x,34,x+2,62,Y);c.ell(x+1,32,2,2,Y);c.px(x,31,'#faea9c')
    for x in range(6,14):c.rect(x,38+int((x-6)*.9),x,40+int((x-6)*.9),R)
    for x in range(50,58):c.rect(x,45-int((x-50)*.9),x,47-int((x-50)*.9),R)
    for x,y in((6,8),(56,12),(8,20),(59,23)):c.line(x-1,y,x+1,y,'#a8d6ff');c.line(x,y-1,x,y+1,'#a8d6ff')
    return c
FOES.update({'beerbarrel':beerbarrel,'depositcrate':depositcrate,'iceblock':iceblock,'brewkettle':brewkettle,'whitenoise':whitenoise,'massagechair':massagechair,'decibelmeter':decibelmeter,'winefridge':winefridge})
# ---------------- Hofamstadt (R3 part 7, 22.12.2026): the second minibosses (~360), 128x128 ----------------
def lastbell():
    c=C(128,128);BR='#f2c14e';BR2='#c49a22';RP='#cc9450'
    c.rect(60,0,67,14,RP);c.rect(50,12,77,20,BR2)
    c.poly([(44,18),(84,18),(96,40),(100,84),(28,84),(32,40)],BR);c.poly([(28,82),(101,82),(115,102),(13,102)],BR);c.rect(12,98,116,106,BR2)
    c.poly([(32,60),(10,50),(8,58),(30,72)],BR2);c.poly([(96,60),(116,44),(121,50),(98,72)],BR2)
    c.rect(0,20,18,52,BR);c.rect(0,12,18,21,WH);c.ell(119,40,7,7,BR2)
    c.rect(60,106,67,116,'#474d58');c.ell(64,118,9,8,R)
    shade3(c)
    for y in(4,9):c.line(60,y+3,67,y,'#8a6142')
    c.rect(34,76,94,78,BR2);c.rect(3,26,5,46,'#faea9c');c.rect(9,26,11,46,'#faea9c')
    for x0,y0,y1 in((40,34,70),(43,28,46)):c.rect(x0,y0,x0+1,y1,'#faea9c')
    c.ell(54,46,6,6,WH);c.ell(78,46,6,6,WH);c.rect(53,46,57,50,K);c.rect(75,46,79,50,K)
    for d in range(4):c.line(44,34+d,60,41+d,K);c.line(88,34+d,72,41+d,K)
    c.rect(54,62,78,65,K);c.rect(51,65,54,68,K);c.rect(78,65,81,68,K)
    for f in(lambda x:x,lambda x:127-x):
        for x0,y0,y1 in((3,82,96),(8,78,88)):c.rect(min(f(x0),f(x0+1)),y0,max(f(x0),f(x0+1)),y1,'#c9ced6')
    return c
def noiseletter():
    c=C(128,128);T='#2db3a6';BD='#474d58';INK='#2c4ba6';LN='#a99b8b'
    c.rect(44,102,50,120,BD);c.rect(78,102,84,120,BD);c.rect(36,118,52,125,'#2b2f36');c.rect(76,118,92,125,'#2b2f36')
    c.poly([(28,4),(88,4),(102,18),(102,104),(28,104)],'#f4efe6');c.rect(28,8,86,19,T);c.poly([(88,4),(102,18),(88,18)],'#d8ccbf')
    c.poly([(28,56),(18,60),(20,68),(28,66)],BD);c.poly([(102,56),(116,40),(121,45),(102,68)],BD)
    c.poly([(0,40),(16,54),(16,72),(0,86)],R);c.rect(16,56,23,70,'#c9ced6');c.ell(119,38,6,6,BD)
    shade3(c)
    c.rect(34,11,42,16,WH);c.rect(46,12,72,13,WH);c.rect(46,15,64,16,WH)
    eye(c,46,34,EYE,8,9);eye(c,74,34,EYE,8,9)
    for d in range(3):c.line(42,25+d,56,31+d,K);c.line(86,25+d,72,31+d,K)
    c.rect(53,52,75,54,K);c.rect(50,54,53,57,K);c.rect(75,54,78,57,K)
    for y,x1 in((64,94),(70,90),(76,95),(82,72)):c.rect(36,y,x1,y+1,LN)
    c.rect(36,70,58,71,R)
    for x in(36,52,68):c.line(x,96,x+4,90,INK);c.line(x+4,90,x+6,97,INK);c.line(x+6,97,x+12,92,INK)
    c.ell(91,94,7,7,R);c.ell(91,94,3,3,'#97242c')
    return c
FOES.update({'lastbell':lastbell,'noiseletter':noiseletter})
# ---------------- Hofamstadt (R3 part 8, 22.12.2026): the third grounds against the beaten faction (360-400) ----------------
def raintub():
    c=C(64,64);G='#2e7a3e';DG='#1d4a30';ST='#9aa3ad'
    c.poly([(10,18),(50,18),(54,30),(54,46),(50,60),(10,60),(6,46),(6,30)],G);c.rect(7,12,53,18,DG);c.rect(53,0,59,14,ST);c.rect(42,7,59,13,ST)
    shade3(c)
    for y in(30,50):c.rect(6,y,54,y+1,DG);c.rect(7,y+2,53,y+2,'#52a84a')
    for x in(14,22,38,46):c.line(x,20,x,28,'#52a84a')
    c.rect(52,4,60,5,'#6c7380');c.rect(24,9,36,12,DG);c.rect(26,10,34,10,'#52a84a')
    mood(c,16,37,35,'angry',col=WH,w=7,h=7,mouth=False);c.rect(18,39,20,41,K);c.rect(38,39,40,41,K)
    c.rect(27,42,33,45,Y);c.rect(29,39,31,42,'#c49a22');c.rect(26,38,34,39,R);c.rect(27,46,29,48,Y);c.rect(28,50,28,53,'#6fa0f0');c.rect(28,56,28,58,'#6fa0f0')
    c.line(17,48,23,47,K);c.line(36,47,43,48,K)
    for x,y in((3,16),(1,26),(3,36),(57,20),(60,30),(57,40)):c.rect(x,y,x+1,y+4,'#6fa0f0');c.px(x,y,'#a8d6ff')
    for x in range(1,62,7):c.rect(x,61,x+4,62,'#3b6fd1');c.px(x+1,61,'#a8d6ff')
    return c
def jacketcrow():
    c=C(64,64);J='#2c4ba6';ST='#e8c088'
    c.rect(29,44,34,63,'#6e4a24');c.poly([(16,24),(47,24),(50,50),(13,50)],J);c.rect(4,25,18,33,J);c.rect(45,25,59,33,J);c.ell(31,14,11,11,ST);c.ell(31,6,19,3,Y);c.ell(31,3,10,4,Y)
    shade3(c);c.rect(21,5,41,6,R)
    c.poly([(24,25),(39,25),(31,40)],WH);c.poly([(27,27),(31,29),(27,31)],R);c.poly([(35,27),(31,29),(35,31)],R);c.line(23,25,30,41,'#1b2550');c.line(40,25,32,41,'#1b2550')
    c.rect(24,12,28,16,K);c.rect(34,12,38,16,K);c.px(25,13,WH);c.px(35,13,WH);c.line(21,9,28,11,K);c.line(41,9,34,11,K)
    c.line(23,20,39,20,K)
    for x in(25,29,33,37):c.line(x,19,x,21,K)
    c.rect(18,41,24,42,'#1b2550');c.rect(38,41,44,42,'#1b2550');c.px(31,43,Y);c.px(31,47,Y);c.rect(41,30,44,34,'#ee7ab4')
    for x,y in((0,26),(1,29),(0,32),(60,26),(61,29),(60,32)):c.line(min(x,3) if x<9 else x,y,(x+4) if x<9 else 63,y,Y)
    for i,x in enumerate(range(14,50,4)):c.line(x,51,x-1+i%3,56+i%2,Y)
    c.rect(52,34,60,41,'#8a6142');c.rect(54,33,58,34,'#5e3f28');c.rect(55,37,57,38,Y)
    return c
def lettucefence():
    c=C(64,64);G='#52a84a';L='#94d26a'
    c.ell(31,42,19,16,G);c.ell(17,40,8,11,'#2e7a3e');c.ell(45,40,8,11,'#2e7a3e');c.ell(31,38,14,13,L)
    shade3(c)
    for x0,y0,x1,y1 in((31,26,31,34),(20,32,25,37),(42,32,37,37),(14,34,17,46),(48,34,45,46),(24,52,28,56),(38,52,34,56)):c.line(x0,y0,x1,y1,'#d2efa6')
    mood(c,21,34,38,'angry',col=WH,w=7,h=7,mouth=False);c.rect(23,42,25,44,K);c.rect(35,42,37,44,K);c.rect(26,49,37,52,K)
    for x in(27,31,35):c.rect(x,49,x+1,50,WH)
    for x in(2,56):
        c.rect(x,12,x+5,62,'#8a6142');c.rect(x,12,x+1,62,'#b58a62');c.rect(x+5,12,x+5,62,'#5e3f28');c.rect(x,10,x+5,12,'#e8c088')
        for y in(20,33,58):c.rect(x+1,y,x+4,y+2,WH)
    for y in(21,34,59):
        for x in range(8,56):
            if y==34 and 19<=x<=43:continue
            c.px(x,y+(1 if x%8<4 else 0),'#c9ced6')
    for pts in(((12,20),(17,9),(20,14),(25,2)),((38,20),(42,10),(45,15),(51,4)),((9,34),(12,28),(14,32),(17,25))):
        for a,b in zip(pts,pts[1:]):c.line(a[0],a[1],b[0],b[1],Y);c.line(a[0]+1,a[1],b[0]+1,b[1],'#faea9c')
    c.rect(26,10,36,18,Y);c.poly([(32,11),(28,15),(31,15),(29,18),(34,14),(31,14)],K);return c
def standpipe():
    c=C(64,64);I='#474d58';ST='#9aa3ad';IC='#a8d6ff'
    c.rect(24,10,39,58,I);c.rect(19,6,44,16,I);c.rect(39,22,58,29,I);c.rect(51,29,58,35,I);c.rect(14,57,49,62,'#7d7267');c.rect(22,0,41,4,R);c.rect(29,4,34,7,ST)
    shade3(c);c.rect(24,40,39,52,'#b58a62')
    for y in(41,45,49):c.line(24,y,39,y+3,'#8a6142');c.line(24,y+1,39,y+4,'#e8c088')
    mood(c,21,35,18,'angry',col=WH,w=7,h=7,mouth=False);c.rect(23,22,25,24,K);c.rect(36,22,38,24,K);c.rect(26,32,37,34,K);c.px(25,35,K);c.px(38,35,K)
    c.rect(47,42,60,53,Y);c.rect(47,51,60,53,'#c49a22')
    for x in(50,57):c.rect(x,36,x+1,42,ST)
    c.rect(50,35,58,36,ST);c.rect(53,45,54,49,K)
    for x,y,h in((41,30,6),(45,30,9),(49,30,5),(20,17,5),(41,17,5),(26,53,3),(33,53,4)):
        for k in range(h):c.px(x,y+k,IC);c.px(x+1,y+k,'#6fa0f0') if k<h-2 else None
    c.rect(8,44,11,62,'#8a6142');c.rect(0,24,17,45,WH);c.rect(0,24,17,27,R);c.rect(3,30,14,31,K);c.rect(5,33,12,34,K);c.rect(3,37,14,37,ST);c.rect(3,40,10,40,ST)
    for x,y in((3,6),(12,14),(52,8),(60,14),(56,60)):c.line(x-2,y,x+2,y,IC);c.line(x,y-2,x,y+2,IC)
    return c
def kinetic():
    c=C(64,64);BD='#474d58';ST='#9aa3ad'
    c.rect(18,48,46,62,WH);c.rect(15,46,49,49,'#d8ccbf');c.ell(32,28,13,13,R)
    shade3(c);c.rect(31,42,33,46,BD);c.rect(31,4,33,14,BD);c.rect(24,54,40,56,'#c9ced6')
    for d in(0,1):c.line(3,19+d,20,23+d,ST);c.line(44,20+d,60,12+d,ST);c.line(6,42+d,22,36+d,ST);c.line(42,37+d,58,42+d,ST);c.line(18,3+d,46,6+d,ST)
    for x,y,r,col in((4,26,4,'#3b6fd1'),(59,18,4,Y),(7,48,5,'#2db3a6'),(57,49,4,'#f09440'),(17,8,3,'#ee7ab4'),(47,10,3,'#52a84a')):
        c.ell(x,y,r,r,col);c.px(x-1,y-2,WH);c.px(x-2,y-1,WH)
    mood(c,21,36,24,'angry',col=WH,w=7,h=7,mouth=False);c.rect(23,28,25,30,K);c.rect(37,28,39,30,K);c.line(26,36,38,36,K);c.px(25,37,K);c.px(39,37,K)
    for x0,x1,y in((0,6,10),(8,13,14),(52,58,4),(57,63,28),(12,16,54),(50,55,58)):c.line(x0,y,x1,y-1,'#c9ced6')
    return c
def canapes():
    c=C(64,64);LS='#c9ced6';BK='#2b2f36'
    c.ell(31,32,29,9,LS);c.ell(31,36,24,9,'#9aa3ad');c.rect(19,43,25,58,BK);c.rect(37,43,43,58,BK);c.rect(13,57,25,61,BK);c.rect(37,57,49,61,BK)
    shade3(c);c.ell(31,26,25,4,WH)
    for x,y,a in((6,17,R),(15,12,'#f09440'),(26,10,'#52a84a'),(37,12,'#e8636d'),(47,17,Y)):
        c.rect(x,y,x+8,y+4,a);c.rect(x,y+5,x+8,y+8,'#e8c088');c.rect(x,y+8,x+8,y+8,'#a0703a');c.rect(x+4,y-8,x+4,y-1,'#a0703a');c.ell(x+4,y-8,1,1,'#2e7a3e');c.rect(x+1,y,x+3,y,WH)
    mood(c,20,35,32,'angry',col=WH,w=7,h=7,mouth=False);c.rect(22,36,24,38,K);c.rect(36,36,38,38,K);c.line(26,42,36,42,K);c.px(25,41,K)
    c.poly([(52,36),(61,34),(62,53),(54,56)],WH);c.line(53,48,62,46,R);c.line(53,50,62,48,R);c.line(57,37,58,44,'#d8ccbf')
    c.rect(2,38,6,46,'#f6d8bc');c.rect(1,45,8,51,WH);c.rect(1,45,8,46,K)
    return c
def neonword():
    c=C(64,64);P='#ee7ab4';L='#f9c2dc';BD='#474d58'
    c.rect(4,12,59,46,'#2b2f36');c.rect(22,47,41,57,BD)
    shade3(c)
    for x in(14,48):c.line(x,0,x,11,'#9aa3ad');c.rect(x-1,11,x+1,13,'#9aa3ad')
    for d,col in((0,P),(1,P),(2,L)):
        pts=[(9,42),(13,33),(17,41),(21,33),(26,41),(30,34),(34,41),(39,33),(43,41),(48,35),(54,39)]
        for a,b in zip(pts,pts[1:]):c.line(a[0],a[1]-d,b[0],b[1]-d,col)
    for x in(15,38):c.rect(x,19,x+9,27,P);c.rect(x+2,21,x+7,27,L);c.rect(x+4,23,x+6,27,K)
    for d in range(2):c.line(12,14+d,25,18+d,'#f09440');c.line(51,14+d,38,18+d,'#f09440')
    c.rect(25,50,28,53,R);c.rect(31,50,34,53,Y);c.rect(37,50,38,53,'#1b1b22')
    for x,y,h in((8,62,9),(16,63,7),(48,63,8),(55,62,10),(28,63,5),(36,63,5)):c.poly([(x-3,y),(x,y-h),(x+3,y)],'#f09440');c.poly([(x-1,y),(x,y-h//2),(x+1,y)],Y)
    for x,y in((1,20),(1,34),(62,18),(62,36),(30,7),(36,5)):c.rect(x,y,x,y+2,L)
    return c
def reddot():
    c=C(64,64);GO='#c49a22'
    c.rect(3,2,54,57,GO);shade3(c);c.rect(6,5,51,54,'#f2c14e');c.rect(9,8,48,51,'#806418');c.rect(10,9,47,50,WH)
    for x,y in((4,3),(49,3),(4,52),(49,52)):c.rect(x,y,x+4,y+4,'#faea9c');c.px(x+2,y+2,'#806418')
    c.line(13,14,44,14,'#d8ccbf');c.line(13,46,40,46,'#d8ccbf')
    c.ell(29,30,18,18,'#97242c');c.ell(28,29,17,17,R);c.ell(20,19,4,3,'#e8636d');c.px(19,18,WH);c.px(20,18,WH)
    eye(c,19,25,WH,7,8);eye(c,33,25,WH,7,8);c.rect(22,29,24,32,K);c.rect(36,29,38,32,K);c.line(17,22,26,22,K);c.line(17,23,26,23,K);c.line(32,21,41,19,K);c.line(32,22,41,20,K)
    c.line(20,38,36,38,K);c.line(36,38,39,35,K);c.line(20,39,35,39,K)
    c.poly([(42,44),(63,44),(63,62),(42,62),(37,53)],WH);c.ell(42,53,1,1,GO);c.rect(47,48,59,49,K);c.rect(47,53,56,53,'#a99b8b');c.rect(47,57,59,58,R)
    for pts in(((60,6),(57,14),(61,16),(58,25)),((1,60),(6,58),(8,62),(14,59))):
        for a,b in zip(pts,pts[1:]):c.line(a[0],a[1],b[0],b[1],Y);c.line(a[0]+1,a[1],b[0]+1,b[1],'#faea9c')
    return c
FOES.update({'raintub':raintub,'jacketcrow':jacketcrow,'lettucefence':lettucefence,'standpipe':standpipe,'kinetic':kinetic,'canapes':canapes,'neonword':neonword,'reddot':reddot})
# ---------------- Hofamstadt (R3 part 9, 22.12.2026): the fourth grounds against the beaten faction (400-440) ----------------
def floodsack():
    c=C(64,64);S='#cc9450';D='#8a6142';L='#e8c088'
    c.ell(14,55,13,7,D);c.ell(49,55,13,7,D);c.ell(32,40,22,18,S);c.poly([(20,24),(44,24),(48,8),(38,13),(32,6),(26,13),(16,8)],S)
    shade3(c);c.rect(18,20,46,24,'#97242c');c.rect(18,20,46,21,R);c.rect(43,24,46,32,R);c.rect(39,24,41,29,'#97242c')
    for x in range(13,52,6):
        for y in(36,44,52):c.px(x+(y//4)%3,y,D)
    c.line(12,44,18,55,D);c.line(52,44,46,55,D)
    mood(c,21,36,32,'angry',col=WH,w=7,h=7,mouth=False);c.rect(23,35,25,38,K);c.rect(36,35,38,38,K);c.line(25,45,39,45,K);c.px(24,46,K);c.px(40,46,K)
    c.rect(27,49,37,55,WH);c.rect(29,51,35,51,K);c.rect(29,53,33,53,R)
    for x,y in((5,61),(9,62),(27,61),(33,62),(38,60),(58,62)):c.rect(x,y,x+2,y+1,L)
    for x in(3,11,43,53):c.rect(x,54,x+5,54,L)
    return c
def oldeel():
    c=C(64,64);G='#2e7a3e';DG='#1d4a30';B='#d2efa6'
    pts=[(16,20),(26,16),(38,20),(46,28),(42,38),(28,42),(18,48),(24,57),(40,58),(54,54),(60,46)]
    for a,b in zip(pts,pts[1:]):
        for i in range(24):
            t=i/23;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;w=7 if y<50 else (6 if x<46 else 4);c.ell(x,y,w,w,G)
    c.ell(14,19,12,9,G);c.poly([(54,50),(63,34),(63,52)],DG)
    shade3(c)
    for x,y in((28,11),(34,13),(40,16),(46,21),(50,28)):c.poly([(x,y+3),(x+4,y-5),(x+6,y+4)],DG)
    for x,y in((26,20),(34,23),(39,29),(35,35),(26,38),(17,43),(20,52),(30,59),(40,60)):c.ell(x,y,2,1,B)
    c.rect(3,22,16,23,K);c.px(2,21,K);c.px(17,21,K)
    for x in(5,9,13):c.rect(x,24,x+1,25,WH)
    eye(c,7,11,WH,6,7);eye(c,17,11,WH,6,7);c.rect(8,14,10,17,K);c.rect(18,14,20,17,K);c.line(5,9,13,11,K);c.line(24,9,17,11,K)
    c.ell(14,8,11,2,'#2c4ba6');c.ell(14,5,7,4,'#2c4ba6');c.rect(7,7,21,8,Y);c.px(14,4,Y)   # the ferryman's cap, never returned
    for x,y in((52,8),(56,14),(50,17),(4,36),(8,44)):c.ell(x,y,2,2,'#a8d6ff');c.px(x-1,y-1,WH)
    return c
def cellarpump():
    c=C(64,64);BL='#3b6fd1';ST='#9aa3ad';BD='#474d58'
    c.rect(14,24,46,52,BL);c.ell(31,24,16,10,BL);c.rect(8,52,54,58,BD);c.rect(12,58,20,62,K);c.rect(42,58,50,62,K);c.rect(47,30,60,39,ST);c.rect(55,16,62,39,ST);c.rect(0,36,14,44,ST);c.rect(26,4,36,14,ST)
    shade3(c);c.rect(53,13,63,17,BD);c.rect(0,34,3,46,BD);c.rect(24,2,38,5,R);c.rect(29,0,33,8,'#97242c')
    for x in(17,43):
        for y in(28,48):c.px(x,y,'#a8d6ff');c.px(x+1,y,BD)
    mood(c,20,35,26,'angry',col=WH,w=7,h=7,mouth=False);c.rect(22,29,24,32,K);c.rect(36,29,38,32,K)
    c.ell(31,43,8,5,K);c.poly([(24,41),(28,41),(26,44)],WH);c.poly([(33,41),(37,41),(35,44)],WH);c.poly([(26,47),(31,47),(28,44)],'#a8d6ff')
    for x,y0,h in((54,5,8),(58,2,11),(62,6,7),(50,8,4)):
        for y in range(y0,y0+h):c.px(x,y,'#a8d6ff' if y%3 else WH);c.px(x+1,y,'#6fa0f0')
    for x,y in((46,4),(44,10),(4,49),(1,55),(6,58)):c.ell(x,y,1,2,'#a8d6ff');c.px(x,y-1,WH)
    for x in(16,24,38,46):c.rect(x,50,x+1,55,'#bdf2e6');c.px(x,56,WH)
    c.rect(0,62,63,63,'#6fa0f0');c.rect(3,61,18,61,'#a8d6ff');c.rect(28,61,40,61,'#a8d6ff');return c
def floodsiren():
    c=C(64,64);G='#9aa3ad';BD='#474d58'
    c.rect(28,40,35,63,BD);c.poly([(22,12),(22,38),(2,46),(2,4)],R);c.poly([(41,12),(41,38),(61,46),(61,4)],R);c.ell(31,25,15,15,G)
    shade3(c);c.ell(3,25,3,18,'#5c1a24');c.ell(60,25,3,18,'#5c1a24');c.rect(26,2,37,8,'#f09440');c.rect(28,0,35,3,Y);c.rect(24,9,39,11,BD)
    mood(c,21,35,20,'angry',col=WH,w=7,h=7,mouth=False);c.rect(23,23,25,26,K);c.rect(36,23,38,26,K);c.ell(31,34,5,3,K);c.rect(29,36,33,36,R)
    c.rect(38,46,60,61,WH);c.rect(38,46,60,49,R);c.rect(41,52,57,52,K);c.rect(41,55,53,55,K);c.rect(41,58,56,58,G);c.rect(35,50,38,52,BD)
    c.rect(18,62,37,63,'#7d7267')
    for pts in(((8,50),(13,55),(9,57),(15,63)),((20,44),(16,49),(21,51),(17,57)),((42,1),(47,5),(44,8),(50,12))):
        for a,b in zip(pts,pts[1:]):c.line(a[0],a[1],b[0],b[1],Y);c.line(a[0]+1,a[1],b[0]+1,b[1],'#faea9c')
    return c
def politedoor():
    c=C(64,64);D='#2db3a6';DD='#177d7d';FR='#474d58'
    c.rect(8,0,55,62,FR);c.rect(13,5,50,62,D);c.rect(4,60,59,63,'#7d7267')
    shade3(c);c.rect(16,8,47,28,DD);c.rect(17,9,46,27,'#bdf2e6');c.rect(16,34,47,56,DD);c.rect(17,35,46,55,D);c.rect(31,9,32,27,DD)
    mood(c,19,37,14,'angry',col=WH,w=8,h=8,mouth=False);c.rect(22,17,24,20,K);c.rect(38,17,40,20,K);c.line(18,11,27,14,K);c.line(45,11,36,14,K)
    c.rect(22,39,41,43,K);c.rect(23,40,40,42,'#c9ced6');c.line(24,41,39,41,'#6c7380')   # the letter slot is the mouth
    for x in(26,31,36):c.rect(x,40,x+1,42,K)
    c.rect(44,29,48,35,'#1b1b22');c.rect(45,30,47,31,R);c.px(45,33,'#94d26a');c.px(47,33,WH)
    c.rect(20,49,43,55,'#8a6142');c.rect(22,51,41,51,'#e8c088');c.rect(24,53,38,53,'#e8c088')
    c.rect(0,24,8,28,'#c9ced6');c.rect(0,20,3,32,WH);c.rect(55,24,63,28,'#c9ced6');c.rect(60,20,63,32,WH)   # two bolts, already out
    for y in(12,48):c.rect(9,y,12,y+5,'#c49a22')
    c.px(4,6,D);c.px(59,8,D);c.line(2,8,5,11,D);c.line(61,10,58,13,D);return c
def trialbutler():
    c=C(64,64);W2='#c9ced6'
    c.rect(18,32,44,52,'#2b2f36');c.rect(20,2,43,28,W2);c.rect(28,28,35,32,'#6c7380');c.ell(31,57,15,5,'#474d58');c.rect(8,34,18,38,'#2b2f36');c.rect(44,34,54,38,'#2b2f36')
    shade3(c);c.rect(22,6,41,22,'#1b2550');c.line(31,-1,31,2,'#6c7380');c.rect(30,0,32,1,R)
    c.poly([(26,32),(37,32),(31,46)],WH);c.poly([(26,33),(30,35),(26,38)],R);c.poly([(37,33),(33,35),(37,38)],R);c.px(31,41,K);c.px(31,45,K)
    c.rect(24,10,29,15,'#70dcc9');c.rect(34,10,39,15,'#70dcc9');c.rect(26,12,27,14,K);c.rect(36,12,37,14,K);c.line(23,8,29,10,WH);c.line(40,8,34,10,WH);c.rect(27,19,36,19,'#70dcc9');c.px(37,18,'#70dcc9');c.px(38,17,'#70dcc9')
    c.rect(0,30,20,32,'#9aa3ad');c.rect(2,29,18,29,WH);c.ell(6,24,3,4,'#f2c14e');c.rect(12,22,16,28,'#8a6142');c.rect(13,20,15,21,K)   # your watch and your wallet, on a tray
    c.rect(50,38,55,42,W2);c.rect(46,42,63,58,WH);c.rect(46,42,63,45,R);c.rect(48,48,61,49,K);c.rect(48,52,58,52,'#9aa3ad');c.rect(48,55,60,55,R)
    c.ell(20,60,3,2,K);c.ell(42,60,3,2,K);c.rect(23,56,39,56,'#70dcc9')
    for y in(12,18):c.line(47,y,53,y-1,W2);c.line(10,y,16,y+1,W2)
    return c
def smarthob():
    c=C(64,64);BK='#2b2f36'
    c.rect(4,30,59,58,'#d8ccbf');c.poly([(10,18),(53,18),(62,31),(1,31)],BK);c.rect(8,58,14,63,K);c.rect(49,58,55,63,K)
    shade3(c)
    for x,y in((20,22),(43,22),(16,27),(46,27)):c.ell(x,y,7 if y>24 else 5,2,R);c.ell(x,y,4 if y>24 else 3,1,'#f09440')
    c.rect(8,34,55,54,'#474d58');c.rect(10,36,53,52,BK)
    mood(c,17,39,38,'angry',col=WH,w=8,h=7,mouth=False);c.rect(20,41,22,44,K);c.rect(40,41,42,44,K)
    c.rect(24,48,39,50,'#f09440');c.rect(26,49,37,49,Y)
    c.rect(28,29,35,34,Y);c.rect(29,25,30,29,'#c49a22');c.rect(33,25,34,29,'#c49a22');c.rect(29,24,34,25,'#c49a22');c.rect(31,31,32,33,K)   # the child lock
    for x,h in((14,14),(21,9),(42,12),(49,16)):
        c.poly([(x-5,20),(x,20-h),(x+5,20)],'#f09440');c.poly([(x-2,20),(x,20-h//2),(x+3,20)],Y)
    c.poly([(24,14),(31,2),(38,14)],'#cc6526');c.poly([(27,14),(31,6),(35,14)],'#f09440')
    for x,y in((8,4),(56,2),(26,3),(38,5)):c.rect(x,y,x+1,y+1,'#f9c486')
    c.rect(56,38,63,46,WH);c.rect(58,40,61,41,R);c.rect(58,43,60,43,K);return c
def thermostat():
    c=C(64,64);W2='#c9ced6';IC='#a8d6ff'
    c.ell(31,29,27,26,W2);c.rect(20,54,42,62,'#474d58')
    shade3(c);c.ell(31,29,21,20,'#1b2550')
    import math
    for i in range(33):
        a=math.radians(140+i*8.1);x=round(31+23.5*math.cos(a));y=round(29+22.5*math.sin(a));col='#3b6fd1' if i<11 else (IC if i<17 else (Y if i<25 else R));c.rect(x-1,y-1,x,y,col)
    c.line(31,8,31,3,WH);c.line(32,8,32,3,WH)
    eye(c,17,21,IC,9,8);eye(c,37,21,IC,9,8);c.rect(20,24,22,28,K);c.rect(40,24,42,28,K);c.line(15,18,26,20,WH);c.line(48,17,37,20,WH)
    c.line(24,36,38,36,IC);c.line(38,36,41,33,IC);c.rect(25,40,26,46,WH);c.rect(29,40,33,40,WH);c.rect(29,40,30,46,WH);c.rect(29,43,33,43,WH);c.rect(32,43,33,46,WH);c.rect(29,46,33,46,WH);c.rect(36,40,37,41,IC)
    for x in(22,29,36,41):c.poly([(x-2,55),(x+2,55),(x,63)],IC);c.px(x,56,WH)
    for x,y in((4,6),(58,8),(3,52),(60,50),(9,60)):c.line(x-3,y,x+3,y,IC);c.line(x,y-3,x,y+3,IC);c.px(x,y,WH)
    c.rect(48,44,63,60,WH);c.rect(48,44,63,47,'#2db3a6');c.rect(51,50,60,50,K);c.rect(51,53,58,53,'#9aa3ad');c.rect(51,56,60,57,R);return c
FOES.update({'floodsack':floodsack,'oldeel':oldeel,'cellarpump':cellarpump,'floodsiren':floodsiren,'politedoor':politedoor,'trialbutler':trialbutler,'smarthob':smarthob,'thermostat':thermostat})
# ---------------- Hofamstadt (R3 part 10, 22.12.2026): the end bosses (~440), 128x128 ----------------
def highwater():
    c=C(128,128);SEA='#4a7ea6';DS='#2f5a7a';FO='#bdf2e6';YD='#c49a22'
    c.poly([(26,122),(20,70),(26,34),(44,14),(72,6),(98,16),(112,42),(114,122)],SEA);c.ell(36,26,26,16,SEA);c.ell(14,40,6,12,SEA);c.rect(4,106,123,124,SEA);c.ell(12,108,11,8,SEA);c.ell(116,108,10,8,SEA)
    shade3(c)
    for x,y,rx,ry in((16,20,9,5),(30,12,11,5),(48,7,11,4),(68,4,11,4),(88,9,9,4),(102,20,6,4),(10,30,4,6),(12,52,4,4),(6,62,2,3)):c.ell(x,y,rx,ry,FO);c.ell(x-1,y-1,max(1,rx-4),max(1,ry-2),WH)
    for pts in(((30,40),(26,60),(28,82)),((104,40),(108,60),(106,84)),((94,24),(100,34),(102,40))):
        for a,b in zip(pts,pts[1:]):c.line(*a,*b,DS);c.line(a[0]+1,a[1],b[0]+1,b[1],DS)
    for y,x0,x1,col in((76,26,108,YD),(86,28,92,'#7fb0d0'),(95,40,110,'#7fb0d0')):c.rect(x0,y,x1,y+1,col)   # the years on the wall came along
    c.rect(56,72,78,81,YD);c.rect(58,74,76,79,'#faea9c')
    for x in(61,65,69,73):c.rect(x,75,x+1,78,K)
    eye(c,42,36,WH,15,15,False);eye(c,74,36,WH,15,15,False);c.rect(50,43,55,50,K);c.rect(76,43,81,50,K);c.rect(51,44,52,45,WH);c.rect(77,44,78,45,WH)
    for d in range(4):c.line(38,28+d,58,37+d,K);c.line(92,28+d,73,37+d,K)
    c.rect(52,59,80,62,K);c.rect(49,62,52,65,K);c.rect(80,62,83,65,K);c.rect(58,63,61,66,WH);c.rect(71,63,74,66,WH)
    c.rect(116,18,122,104,WH)
    for y in range(22,100,12):c.rect(116,y,122,y+5,R)   # a gauge rod it took along
    c.rect(18,92,28,108,R);c.rect(18,104,38,112,R);c.rect(18,92,28,94,'#97242c')   # somebody's left wellie
    c.rect(86,102,106,106,'#b58a62');c.rect(89,107,91,114,'#8a6142');c.rect(101,107,103,114,'#8a6142')   # and a bench from the beer garden
    for x,w in((2,18),(30,22),(62,16),(88,26)):c.rect(x,118,x+w,119,FO);c.rect(x+6,122,x+w-3,122,'#7fb0d0')
    return c
def showhome():
    c=C(128,128);W2='#c9ced6';BD='#474d58';T='#2db3a6'
    c.rect(10,24,117,112,W2);c.rect(2,14,125,25,BD);c.rect(18,112,109,118,'#a99b8b');c.rect(8,118,119,125,'#7d7267')
    c.rect(0,60,9,66,BD);c.rect(118,60,127,66,BD);c.ell(5,74,5,7,BD);c.ell(122,74,5,7,BD)
    shade3(c)
    for x in(20,72):
        c.rect(x-2,34,x+37,68,'#2b2f36');c.rect(x,36,x+35,66,Y);c.rect(x,36,x+35,40,'#faea9c')
    for x0,x1,y0,y1 in((20,55,40,50),(107,72,40,50)):   # curtains, drawn down like brows
        for d in range(0,9):c.line(x0,y0-d+2,x1,y1-d+2,T if d%3 else '#177d7d')
    c.rect(18,32,57,35,BD);c.rect(70,32,109,35,BD)
    c.rect(38,52,46,64,K);c.rect(81,52,89,64,K);c.rect(39,53,41,55,WH);c.rect(82,53,84,55,WH)
    c.rect(36,76,91,111,'#2b2f36');c.rect(39,79,88,111,K);c.rect(39,79,88,87,WH)   # the front door is open and showing its teeth
    for x in range(46,88,7):c.rect(x,79,x,87,'#9aa3ad')
    c.poly([(48,102),(80,102),(88,127),(40,127)],R);c.rect(48,112,80,113,WH);c.rect(46,118,82,119,WH)   # the doormat
    c.rect(92,2,108,14,'#8a6142')
    for x,y in((90,2),(96,0),(103,1),(110,3)):c.ell(x,y,5,4,'#52a84a')
    c.rect(20,4,22,14,BD);c.rect(14,2,28,5,BD);c.rect(20,0,22,2,R)
    c.rect(98,82,112,100,WH);c.rect(98,82,112,86,T);c.rect(101,90,109,91,K);c.rect(101,94,107,95,'#9aa3ad')   # the price list
    c.ell(23,92,6,6,'#2b2f36');c.ell(23,92,3,3,T);c.rect(22,91,24,93,WH)   # the bell camera
    return c
FOES.update({'highwater':highwater,'showhome':showhome})
# ---------------- Berggalgen (R4 part 1, 22.12.2026): the campus hill, where the 6 stops ----------------
def exampapers():
    c=C(64,64);P='#fbf7ee';P2='#d8ccbf';LN='#9aa3ad'
    for pts,col in((((2,8),(20,2),(25,20),(7,26)),P2),(((40,2),(60,8),(54,27),(35,20)),P),(((46,34),(63,31),(63,52),(50,54)),P2),(((0,36),(14,33),(17,53),(3,56)),P)):c.poly(pts,col)
    c.rect(16,18,47,60,P);shade3(c)
    for x,y,w in((9,10,9),(10,14,9),(11,18,8),(43,8,11),(42,12,11),(41,16,9),(51,38,9),(52,42,9),(52,46,8),(4,40,8),(5,44,8),(5,48,8)):c.line(x,y,x+w,y-w//5,LN)
    c.poly([(40,18),(48,18),(48,26)],P2);c.line(40,18,47,25,K)   # a dog-ear
    mood(c,24,39,27,'angry',col=K,w=4,h=6,my=39,mw=12)
    for y in(46,50,54):c.line(19,y,31,y,'#3b6fd1')
    for d in(0,1,2):c.rect(36+d,45,36+d,57,R)
    c.rect(36,45,44,47,R);c.rect(36,50,42,52,R);c.line(33,59,46,59,R)   # the mark
    return c
def oldbackpack():
    c=C(64,64);B='#2c4ba6';D='#1b2550';T='#2db3a6'
    c.rect(12,3,52,14,T);c.ell(12,8,4,6,T);c.ell(52,8,4,6,'#177d7d');c.rect(20,2,22,16,'#5e3f28');c.rect(42,2,44,16,'#5e3f28')
    c.rect(12,18,52,56,B);c.ell(32,20,20,6,B);c.rect(15,38,49,56,D);c.ell(8,36,5,11,D);c.ell(56,36,5,11,D);c.rect(4,46,11,52,MT);c.rect(53,46,60,52,MT)
    c.rect(17,57,27,61,'#5e3f28');c.rect(37,57,47,61,'#5e3f28')
    shade3(c);mood(c,22,41,25,'angry',col=Y,w=5,h=5,mouth=False)
    c.rect(14,36,50,41,K)
    for x in range(15,50,4):c.rect(x,36,x+1,38,Y);c.rect(x+2,39,x+3,41,Y)   # the zip is the mouth
    c.rect(50,41,52,46,Y)
    c.ell(22,48,4,4,R);c.rect(20,48,24,48,WH);c.rect(30,45,38,51,WH);c.line(31,47,37,47,K);c.line(31,49,35,49,K);c.ell(44,49,3,3,'#94d26a');c.px(43,48,K);c.px(45,48,K)
    c.poly([(47,18),(56,12),(60,20),(51,26)],WH);c.line(50,19,56,16,MD);c.line(51,22,57,19,MD);return c
def goulash():
    c=C(64,64);G='#cc6526';G2='#8a3d16'
    c.rect(8,34,55,59,MT);c.ell(32,59,23,3,MT);c.rect(1,38,8,44,MD);c.rect(55,38,62,44,MD)
    c.ell(32,28,26,11,G);c.ell(20,17,11,9,G);c.ell(44,19,10,8,G);c.rect(13,34,18,49,G);c.ell(15,50,3,3,G);c.rect(41,34,47,42,G);c.ell(44,43,4,3,G);c.rect(27,34,30,39,G)
    shade3(c)
    for x,y,rx,ry in((32,22,4,3),(9,28,4,3),(54,28,3,3),(24,36,3,2)):c.ell(x,y,rx,ry,G2);c.px(x-1,y-1,'#f09440')
    for x,y in((38,31),(14,23),(50,22)):c.rect(x,y,x+2,y+1,'#94d26a')
    c.ell(20,16,6,6,WH);c.ell(44,18,5,5,WH);c.rect(18,17,21,21,K);c.rect(42,18,45,22,K);c.px(18,17,WH);c.px(42,18,WH)
    for d in(0,1):c.line(12,8+d,26,11+d,K);c.line(38,12+d,51,9+d,K)
    c.rect(20,28,44,33,K)
    for x in(22,28,34,40):c.rect(x,28,x+2,30,WH)
    c.rect(26,48,40,55,WH);c.line(28,50,38,50,K);c.line(28,53,34,53,R)   # the date on the label
    c.line(56,8,60,32,MD);c.line(57,8,61,32,MD);c.ell(54,6,5,4,MT);c.ell(54,5,3,2,G2)
    for x,y in((6,4),(8,8),(5,12),(33,2),(31,6),(34,10)):c.rect(x,y,x+1,y+2,WH)
    return c
def facultyowl():
    c=C(64,64);B='#177d7d';D='#0e4650';V='#2db3a6';H='#2b2f36'
    c.ell(30,42,19,18,B);c.ell(30,24,18,13,B);c.ell(9,42,5,14,D);c.ell(50,38,5,10,D);c.ell(30,46,11,12,V)
    c.poly([(2,9),(30,2),(58,9),(30,16)],H);c.rect(16,10,44,16,H)
    c.rect(49,44,59,60,R);c.rect(20,59,27,62,Y);c.rect(33,59,40,62,Y)
    shade3(c)
    c.line(54,9,54,20,Y);c.line(55,9,55,20,Y);c.rect(52,20,57,25,Y)
    for y in(42,47,52):
        for x in range(23+(y%2)*3,39,6):c.line(x,y,x+1,y+1,B);c.line(x+2,y+1,x+3,y,B)
    for x in(21,39):c.ell(x,25,8,8,D);c.ell(x,25,7,7,Y);c.ell(x,25,5,5,'#faea9c')
    c.rect(20,23,22,26,K);c.rect(39,25,41,28,K);c.px(20,23,WH);c.px(39,25,WH)   # the pupils do not agree
    c.poly([(26,30),(35,30),(30,38)],'#f09440')
    c.rect(49,49,59,53,WH);c.line(54,45,52,49,Y);c.line(52,49,56,51,Y);c.line(56,51,53,57,Y);c.rect(51,43,57,43,MT)
    for x,y in((3,22),(60,30),(6,60)):c.line(x,y,x-2,y+3,'#faea9c');c.line(x-2,y+3,x+1,y+4,'#faea9c');c.line(x+1,y+4,x-1,y+8,'#faea9c')
    return c
FOES.update({'exampapers':exampapers,'oldbackpack':oldbackpack,'goulash':goulash,'facultyowl':facultyowl})
# ---------------- Berggalgen (R4 part 2, 22.12.2026): the two faction areas and their leaders ----------------
def yoghurt():
    c=C(64,64);P='#ee7ab4';G='#52a84a';G2='#94d26a'
    c.poly([(9,28),(55,28),(49,61),(15,61)],WH);c.ell(32,24,21,11,P);c.ell(16,17,7,6,G2);c.ell(30,12,6,5,P);c.ell(45,18,6,5,G)
    c.poly([(40,14),(46,1),(62,3),(60,24),(54,28)],MT)
    c.poly([(12,38),(52,38),(50,54),(15,54)],'#6fa0f0')
    shade3(c)
    for x,y in((13,15),(18,18),(16,13)):c.rect(x,y,x+1,y+1,'#d2efa6')
    for x,y in((44,17),(47,20)):c.rect(x,y,x+1,y+1,G2)
    c.line(47,6,57,8,WH);c.line(46,10,57,13,WH)
    for y in(42,46,50):c.rect(18,y,42-(y-42)*2,y+1,WH)
    for d in(0,1):c.line(17,41+d,46,52+d,R);c.line(17,52+d,46,41+d,R)   # every name on the label is crossed out
    mood(c,21,37,21,'angry',w=5,h=5,my=30,mw=10)
    c.ell(12,33,2,4,P);c.ell(51,35,2,5,P);return c
def lasagne():
    c=C(64,64);PA='#f2c14e';SA='#c8323b';ME='#8a3d16';D='#4a7ea6'
    c.rect(6,12,57,50,PA)
    for y in(19,28,38):c.rect(6,y,57,y+3,SA)
    for y in(23,33,43):c.rect(6,y,57,y+2,ME)
    c.ell(18,12,11,4,'#52a84a');c.ell(43,12,9,4,WH);c.ell(54,16,3,4,'#94d26a')
    c.poly([(1,46),(62,46),(57,60),(6,60)],D);c.rect(0,45,8,49,D);c.rect(55,45,63,49,D)
    shade3(c)
    for x,y in((13,11),(20,10),(24,13)):c.rect(x,y,x+2,y+1,'#94d26a')
    for x,n in((14,5),(30,3),(47,6)):c.rect(x,41,x+3,41+n,SA)
    c.ell(20,25,6,6,WH);c.ell(43,25,6,6,WH);c.rect(19,25,22,29,K);c.rect(41,25,44,29,K);c.px(19,25,WH);c.px(41,25,WH)
    for d in(0,1,2):c.line(12,15+d,26,20+d,K);c.line(50,15+d,37,20+d,K)
    c.rect(18,35,46,41,K)
    for x in(20,27,34,41):c.poly([(x,35),(x+4,35),(x+2,39)],PA)
    return c
def oldkebab():
    c=C(64,64);F='#9aa3ad'
    c.poly([(12,26),(52,26),(41,62),(23,62)],F);c.ell(32,24,24,11,'#e8c088');c.ell(32,17,19,9,'#8a3d16');c.ell(17,15,5,4,'#cc6526');c.ell(45,14,6,4,'#cc6526')
    c.ell(24,12,5,3,'#52a84a');c.ell(38,11,5,3,'#9a6dcf');c.poly([(8,18),(2,3),(16,11)],'#52a84a');c.poly([(56,18),(62,2),(48,11)],'#52a84a')
    shade3(c)
    for pts in(((20,36),(26,44),(22,54)),((44,36),(38,46),(42,56)),((32,48),(30,60),(34,60))):c.line(*pts[0],*pts[1],MD);c.line(*pts[1],*pts[2],MT)
    for x0,y0,x1,y1 in((12,18,22,22),(28,14,34,20),(42,19,52,17)):c.line(x0,y0,x1,y1,R);c.line(x0,y0+1,x1,y1+1,R)
    for x,y in((22,4),(31,1),(41,4)):c.ell(x,y+3,3,4,'#f09440');c.ell(x,y+4,1,2,Y)
    mood(c,20,39,28,'angry',col=Y,w=6,h=5,mouth=False);c.rect(22,30,23,32,K);c.rect(41,30,42,32,K)
    c.rect(23,38,41,44,K)
    for x in(24,30,36):c.poly([(x,38),(x+4,38),(x+2,42)],WH)
    c.rect(31,43,34,48,R);return c
def flatcheese():
    c=C(64,64);CH='#f2c14e';T='#2db3a6'
    c.rect(4,26,60,52,CH);c.poly([(4,26),(38,6),(60,26)],'#faea9c');c.rect(4,46,60,53,'#6fa0f0')
    c.rect(8,54,24,60,'#ee7ab4');c.rect(36,54,52,60,'#ee7ab4');c.ell(10,57,4,3,'#ee7ab4');c.ell(38,57,4,3,'#ee7ab4')
    for x,y,rx,ry in((14,21,6,3),(40,10,5,3),(57,30,4,5),(6,40,3,5)):c.ell(x,y,rx,ry,T)
    shade3(c)
    for x,y,r in((52,40,4),(31,20,3),(10,31,2),(46,20,2)):c.ell(x,y,r,r,'#c49a22');c.px(x+1,y+r-1,'#faea9c')
    for x,y in((12,20),(16,22),(39,9),(42,11),(57,28),(6,38)):c.rect(x,y,x+1,y+1,'#bdf2e6')
    for x in range(8,60,8):c.rect(x,47,x+3,52,WH)   # the towel of somebody who has only just got up
    c.ell(20,33,5,5,WH);c.ell(39,33,5,5,WH);c.rect(15,28,25,32,'#c49a22');c.rect(34,28,44,32,'#c49a22');c.rect(17,34,20,37,K);c.rect(36,34,39,37,K)
    c.rect(24,42,37,43,K);c.rect(33,41,45,42,'#8a6142');c.rect(44,40,47,43,WH)   # a toothpick
    c.rect(12,54,20,55,WH);c.rect(40,54,48,55,WH);return c
def petridish():
    c=C(64,64);GL='#a8d6ff'
    c.ell(32,32,29,29,GL);c.ell(32,32,24,24,'#f9c486')
    c.ell(22,26,8,8,'#52a84a');c.ell(42,26,8,8,'#ee7ab4');c.ell(32,45,11,6,'#9a6dcf')
    shade3(c)
    for x,y,r,col in((32,14,3,R),(14,38,3,Y),(50,39,3,R),(32,33,2,'#94d26a'),(24,13,2,'#2db3a6'),(41,14,2,'#2db3a6'),(18,47,2,'#ee7ab4'),(47,48,2,'#52a84a')):c.ell(x,y,r,r,col);c.px(x-1,y-1,WH)
    c.line(9,20,19,8,WH);c.line(10,21,20,9,WH);c.line(12,22,15,18,WH)
    mood(c,20,39,24,'smug',w=5,h=6,my=44,mw=12)
    for x in(26,31,36):c.rect(x,46,x+1,48,WH)
    c.rect(24,55,40,61,WH);c.line(27,57,36,57,K);c.line(27,59,33,59,R);return c
def labrat():
    c=C(64,64);F='#d8ccbf';H='#2b2f36';P='#f29aa8'
    c.ell(56,46,4,9,P);c.ell(54,46,3,7,None)
    c.poly([(20,34),(44,34),(49,60),(15,60)],WH);c.ell(30,22,14,11,F);c.poly([(4,27),(18,16),(20,31)],F);c.ell(43,14,6,6,F)
    c.ell(20,60,6,2,P);c.ell(42,60,6,2,P);c.poly([(10,8),(32,2),(54,8),(32,14)],H);c.rect(21,10,43,15,H)
    c.ell(12,44,3,3,P);c.ell(46,46,3,3,P);c.rect(15,38,21,44,WH);c.rect(43,38,48,45,WH)
    shade3(c);c.ell(43,17,3,2,P)
    c.line(52,8,55,20,Y);c.line(53,8,56,20,Y);c.rect(53,20,58,25,Y)
    eye(c,20,20,R,4,5);c.line(16,17,25,19,K);c.line(16,18,25,20,K);c.rect(3,25,6,28,'#e8636d');c.line(10,30,18,30,K)
    for a,b in((24,30),(27,33)):c.line(9,a,0,b-6,MT)
    c.line(32,38,32,58,MD);c.rect(36,42,43,48,'#3b6fd1');c.rect(38,40,38,43,R);c.rect(41,40,41,43,Y)
    c.line(12,44,2,34,'#8a6142');c.line(12,45,2,35,'#8a6142');c.rect(1,33,3,35,R)
    c.rect(44,46,58,58,WH);c.line(46,49,56,49,K);c.line(46,52,56,52,MD);c.line(46,55,52,55,MD);return c
def centrifuge():
    c=C(64,64);D='#474d58'
    c.rect(5,32,58,57,'#c9ced6');c.ell(32,32,27,9,'#c9ced6');c.poly([(8,24),(12,3),(52,3),(56,24)],'#9aa3ad')
    c.rect(9,58,17,61,'#2b2f36');c.rect(46,58,54,61,'#2b2f36')
    shade3(c);c.poly([(14,21),(17,7),(47,7),(50,21)],'#2db3a6');c.line(18,18,22,8,'#bdf2e6');c.line(19,18,23,8,'#bdf2e6')
    c.ell(32,31,22,6,D);c.ell(32,31,17,4,K)
    for x,y,col in((13,24,'#94d26a'),(22,20,R),(32,19,Y),(42,20,'#ee7ab4'),(50,24,'#a8d6ff')):c.rect(x-2,y,x+2,y+9,WH);c.rect(x-1,y+3,x+1,y+9,col)
    c.line(12,36,30,38,MT);c.line(34,38,52,36,MT)
    mood(c,14,30,44,'angry',col=K,w=5,h=5,my=53,mw=12)
    c.ell(48,48,7,7,WH);c.poly([(48,48),(54,44),(54,52)],R);c.line(48,48,53,50,K);c.rect(47,47,49,49,K)
    for pts in(((3,8),(7,15),(2,18),(6,27)),((61,6),(57,13),(62,17),(58,26))):
        for a,b in zip(pts,pts[1:]):c.line(*a,*b,Y);c.line(a[0]+1,a[1],b[0]+1,b[1],'#faea9c')
    return c
def minuseighty():
    c=C(64,64);IC='#a8d6ff';IC2='#bdf2e6'
    c.rect(11,2,53,59,WH);c.rect(47,24,50,44,MD);c.rect(13,60,20,62,'#2b2f36');c.rect(44,60,51,62,'#2b2f36')
    c.poly([(11,46),(2,50),(6,58),(11,58)],IC);c.poly([(53,40),(62,46),(58,58),(53,58)],IC)
    shade3(c)
    for y in(4,30,56):c.line(13,y,50,y,MT)
    c.rect(15,6,40,15,'#1b2550');c.rect(18,10,21,11,R)
    for x in(24,31):c.rect(x,8,x+4,13,'#6fa0f0');c.rect(x+1,9,x+3,10,'#1b2550')
    c.rect(26,12,27,12,'#1b2550');c.rect(33,10,34,12,'#1b2550');c.ell(47,10,3,3,R);c.px(46,9,WH)
    mood(c,19,36,22,'angry',col='#2c4ba6',w=5,h=6,mouth=False)
    c.rect(15,33,45,42,'#0e4650')
    for x in range(15,45,5):c.poly([(x,33),(x+5,33),(x+2,39)],IC2);c.poly([(x+2,42),(x+7,42),(x+5,38)],IC)
    for x in range(12,52,6):c.rect(x,47,x+3,49,MD);c.rect(x+4,48,x+5,48,'#474d58')
    c.rect(26,47,36,56,Y);c.rect(30,50,32,53,K);c.rect(39,51,50,58,'#faea9c');c.line(41,53,48,53,R);c.line(41,55,46,55,R)
    for x,y in((4,12),(7,28),(58,8),(60,28),(3,40)):c.rect(x-1,y,x+1,y,IC);c.rect(x,y-1,x,y+1,IC2)
    return c
def malte():
    c=C(128,128);G='#97242c';H='#8a6142'
    bigman(c,'#2e7a3e','#2c4ba6',H,skin='#e8b48c',beard=H,shoes='#ee7ab4');c.ell(64,2,8,7,H);c.rect(42,12,46,40,H);c.rect(82,12,86,40,H)
    c.rect(32,52,50,98,G);c.rect(78,52,96,98,G);c.rect(18,54,32,86,G);c.rect(96,54,110,86,G);c.rect(32,78,96,84,Y);c.rect(54,82,60,102,Y)
    c.rect(50,52,78,57,Y);c.rect(50,66,78,70,'#f09440')
    c.rect(106,34,111,94,'#cc9450');c.ell(108,26,9,13,'#cc9450')
    shade3(c)
    for x,y in((38,60),(86,60),(42,92),(88,92)):c.rect(x,y,x+3,y+3,'#c8323b')
    c.ell(108,24,5,7,'#a0703a');c.rect(20,62,30,72,WH);c.line(22,65,28,65,K);c.line(22,68,27,68,R)
    for x in(34,72):c.rect(x+4,116,x+18,118,WH)
    bigface(c,'angry',skin='#e8b48c');c.ell(64,44,5,2,K);c.rect(61,43,67,43,WH);return c
def edeltraud():
    c=C(128,128);S='#c9ced6';GL='#a8d6ff'
    bigman(c,'#fbf7ee','#474d58',S,shoes='#2b2f36');c.rect(38,14,47,44,S);c.rect(81,14,90,44,S);c.ell(64,12,25,10,S);c.rect(32,88,58,104,'#fbf7ee');c.rect(70,88,96,104,'#fbf7ee')
    c.poly([(52,52),(64,78),(76,52)],'#673c92')
    c.rect(2,62,26,98,'#8a6142');c.poly([(108,64),(116,64),(126,92),(98,92)],'#94d26a');c.rect(108,48,116,66,GL)
    shade3(c);c.rect(5,67,23,95,WH);c.rect(9,60,19,64,MD)
    for y in(72,76,80,84):c.line(8,y,20-(y%3)*2,y,MD)
    c.line(8,90,18,88,R);c.rect(106,46,118,48,WH)
    for x,y in((106,84),(114,78),(118,87),(111,58),(113,40),(108,34)):c.ell(x,y,2,2,'#d2efa6')
    c.line(64,79,64,103,MD);c.line(65,79,65,103,MD);c.rect(78,62,90,72,MT);c.rect(80,57,81,66,'#3b6fd1');c.rect(84,57,85,66,R);c.rect(88,57,88,66,K)
    bigface(c,'smug')
    for x in(47,66):
        c.rect(x,23,x+14,24,K);c.rect(x,34,x+14,35,K);c.rect(x,23,x+1,35,K);c.rect(x+13,23,x+14,35,K);c.line(x+3,32,x+6,26,GL)
    c.rect(61,27,66,28,K);c.rect(57,42,71,43,R);c.rect(56,41,57,42,R);return c
FOES.update({'yoghurt':yoghurt,'lasagne':lasagne,'oldkebab':oldkebab,'flatcheese':flatcheese,'petridish':petridish,'labrat':labrat,'centrifuge':centrifuge,'minuseighty':minuseighty,'malte':malte,'edeltraud':edeltraud})
# ---------------- Berggalgen (R4 part 3, 22.12.2026): the factions' second areas, Occupied Lecture Hall 3 and The Glasshouse ----------------
def foldseat():
    c=C(64,64);WD='#cc9450';IR='#474d58'
    c.rect(2,16,7,58,IR);c.rect(56,16,61,58,IR);c.rect(-1,58,13,61,IR);c.rect(50,58,64,61,IR);c.rect(11,3,52,31,WD);c.poly([(9,42),(54,42),(57,51),(6,51)],WD)
    shade3(c);c.rect(10,32,53,41,K)
    for x in range(11,51,7):c.poly([(x,32),(x+6,32),(x+3,37)],WH);c.poly([(x+3,41),(x+9,41),(x+6,37)],'#d8ccbf')
    for y in(9,26):c.line(14,y,49,y,'#a0703a')
    c.rect(28,5,36,10,Y);c.rect(31,6,33,9,K);c.line(41,20,48,23,'#5e3f28');c.line(41,23,47,19,'#5e3f28')
    c.line(12,46,26,46,'#5e3f28');c.line(14,48,22,48,'#5e3f28');c.ell(48,47,3,1,PINK)
    mood(c,18,37,15,'angry',w=6,h=6,mouth=False);return c
def sleepbag():
    c=C(64,64);B='#3b6fd1';D='#2c4ba6'
    c.ell(31,42,19,20,B);c.ell(31,22,20,20,B)
    shade3(c)
    for y in(40,47,54):c.line(14 if y<50 else 17,y,48 if y<50 else 45,y,D);c.line(15 if y<50 else 18,y+1,47 if y<50 else 44,y+1,D)
    c.ell(29,22,14,12,'#1b2550');c.rect(30,36,31,61,Y);c.rect(28,37,33,40,MD)
    for x in(19,33):c.rect(x,18,x+7,25,WH);c.rect(x+2,21,x+4,25,K);c.rect(x,18,x+7,20,'#6fa0f0');c.line(x,26,x+7,26,MD)
    c.ell(29,31,3,2,K);c.rect(29,32,30,33,PINK)
    c.rect(51,30,53,61,'#8a6142');c.rect(42,16,63,31,'#f4efe6')
    for y,x1 in((20,59),(24,56),(28,60)):c.rect(45,y,x1,y+1,R)
    c.rect(8,56,14,61,'#c9ced6');c.rect(9,54,13,55,'#8a3d16');return c
def powerstrip():
    c=C(64,64);IR='#2b2f36'
    c.rect(3,40,60,57,WH);c.rect(20,22,62,35,'#d8ccbf')
    shade3(c)
    for a,b in zip(((20,29),(10,28),(5,33),(10,39)),((10,28),(5,33),(10,39),(12,42))):c.line(*a,*b,MD);c.line(a[0],a[1]+1,b[0],b[1]+1,MD)
    for x in(13,29):c.ell(x,48,6,6,MD);c.ell(x,49,5,5,'#474d58');c.rect(x-3,48,x-2,50,Y);c.rect(x+2,48,x+3,50,Y)
    c.line(6,40,17,43,K);c.line(6,41,17,44,K);c.line(25,43,36,40,K);c.line(25,44,36,41,K);c.rect(17,55,26,55,K)
    c.rect(40,44,45,53,R);c.rect(41,45,44,48,'#f6a5a8');c.rect(49,44,54,53,R);c.rect(50,45,53,48,'#f6a5a8')
    for x in(25,37,49):c.rect(x,25,x+8,32,IR);c.rect(x+2,27,x+3,29,MT);c.rect(x+5,27,x+6,29,MT)
    for x,h in((26,13),(35,17),(45,12),(56,18)):
        c.poly([(x-5,22),(x-3,22-h//2),(x,22-h),(x+3,22-h//2),(x+5,22)],'#f09440');c.poly([(x-3,22),(x,22-h//2),(x+3,22)],Y);c.rect(x-1,20,x+1,21,WH)
    c.rect(6,58,12,60,IR);c.rect(50,58,56,60,IR);c.poly([(60,46),(64,40),(63,50)],R);return c
def agenda():
    c=C(64,64);P='#d8ccbf';IC='#a8d6ff'
    c.rect(11,9,52,53,WH);c.rect(6,2,57,11,P);c.rect(6,51,57,60,P);c.rect(1,3,6,10,'#8a6142');c.rect(57,3,62,10,'#8a6142');c.rect(1,52,6,59,'#8a6142');c.rect(57,52,62,59,'#8a6142')
    shade3(c)
    for x,l in((13,5),(20,8),(28,4),(37,7),(45,5),(50,9)):c.poly([(x-2,12),(x+2,12),(x,12+l)],IC)
    mood(c,20,37,21,'angry',w=6,h=6,my=31,mw=10)
    for i,y in enumerate((36,41,46)):
        c.rect(15,y,18,y+3,MT);c.rect(16,y+1,17,y+2,WH);c.rect(22,y+1,46-(i*7)%11,y+2,MD)
        if i<2:c.line(15,y+1,17,y+3,R);c.line(17,y+3,21,y-2,R)
    c.poly([(47,38),(62,34),(63,42),(49,45)],Y);c.line(50,41,60,38,R)
    for x,y in((4,20),(59,24),(6,40),(3,31)):c.rect(x-1,y,x+1,y,IC);c.rect(x,y-1,x,y+1,'#bdf2e6')
    return c
def flytrap():
    c=C(64,64);G='#52a84a';D='#2e7a3e';P='#cc6526'
    c.poly([(24,50),(50,50),(47,62),(27,62)],P);c.rect(22,46,52,50,P);c.poly([(35,46),(39,46),(45,30),(40,28)],D)
    c.poly([(38,46),(52,34),(63,36),(56,44)],D);c.poly([(36,46),(24,38),(13,41),(22,46)],D)
    c.ell(46,20,12,12,G);c.poly([(50,8),(20,0),(3,5),(2,12),(40,22)],G);c.poly([(52,30),(24,40),(6,38),(3,31),(40,20)],G)
    shade3(c);c.poly([(6,11),(40,20),(6,32)],'#97242c');c.poly([(14,15),(38,20),(14,28)],R)
    for x,y in((5,12),(12,13),(19,15),(26,17)):c.poly([(x,y-1),(x+4,y),(x+2,y+5)],WH)
    for x,y in((6,31),(13,29),(20,27),(27,25)):c.poly([(x,y),(x+4,y-1),(x+2,y-6)],WH)
    c.poly([(1,20),(17,18),(17,24)],'#f09440');c.line(8,20,9,22,P);c.line(18,20,22,17,'#94d26a');c.line(18,21,23,21,'#94d26a')
    eye(c,41,9,WH,7,7,False);c.rect(41,12,43,15,K);c.line(38,5,48,9,K);c.line(38,6,48,10,K)
    for x,y in((54,16),(50,26),(33,34),(24,5)):c.rect(x,y,x+1,y+1,'#94d26a')
    c.rect(30,53,43,58,WH);c.rect(32,55,40,55,D);c.rect(32,57,37,57,D);return c
def cactus():
    c=C(64,64);G='#52a84a';P='#cc6526'
    c.poly([(18,51),(46,51),(43,62),(21,62)],P);c.rect(16,47,48,51,P);c.rect(21,10,43,47,G);c.ell(32,11,11,9,G)
    c.rect(5,20,12,36,G);c.ell(8,20,3,4,G);c.rect(8,30,22,36,G);c.rect(51,12,58,28,G);c.ell(54,12,3,4,G);c.rect(42,22,56,28,G)
    shade3(c)
    for x in(26,32,38):
        for y in(4,33,40):c.line(x,y,x,y+3,'#2e7a3e')
    for x,y in((22,8),(41,7),(20,28),(44,34),(20,41),(44,43),(4,24),(4,31),(13,21),(59,17),(59,24),(50,14),(29,1),(36,1),(16,37),(48,29)):c.rect(x,y,x+1,y,WH)
    for x in(20,34):
        c.rect(x,14,x+10,23,K);c.rect(x+1,15,x+9,22,WH);c.rect(x+3,18,x+5,21,K)
    c.rect(31,17,33,18,K);c.line(20,11,29,12,K);c.line(35,12,44,11,K);c.rect(28,28,37,28,K);c.px(27,29,K);c.px(38,29,K)
    c.poly([(30,32),(34,32),(36,43),(32,47),(28,43)],R);c.line(30,38,34,36,Y);c.line(29,42,34,40,Y)
    c.ell(54,6,4,3,PINK);c.ell(54,6,1,1,Y);c.rect(48,38,62,49,'#8a6142');c.rect(50,40,60,47,WH);c.line(52,42,58,42,MD);c.rect(56,44,58,46,R);return c
def growlamp():
    c=C(64,64);H=MT;V='#9a6dcf';V2='#cdb2f0'
    c.rect(29,-2,34,4,'#474d58');c.poly([(16,4),(47,4),(61,28),(2,28)],H)
    shade3(c);c.rect(1,28,62,32,'#474d58');c.poly([(5,33),(58,33),(49,56),(14,56)],V);c.poly([(17,33),(46,33),(40,56),(23,56)],V2);c.poly([(26,33),(37,33),(34,50),(29,50)],'#fbf7ee')
    for x in range(6,60,6):c.rect(x,30,x+3,31,'#ee7ab4')
    c.line(3,33,1,61,'#474d58');c.line(4,33,2,61,'#474d58');c.line(60,33,62,61,'#474d58');c.line(59,33,61,61,'#474d58')
    c.poly([(22,54),(41,54),(38,63),(25,63)],'#cc6526');c.rect(31,46,32,54,'#2e7a3e');c.poly([(31,48),(22,42),(24,49)],'#94d26a');c.poly([(32,47),(41,41),(39,48)],'#94d26a')
    c.rect(24,43,28,44,'#2b2f36');c.rect(35,43,39,44,'#2b2f36')
    for x0 in(6,57):
        for a,b in zip(((x0,3),(x0-3,9),(x0+3,10)),((x0-3,9),(x0+3,10),(x0-1,17))):c.line(*a,*b,Y);c.line(a[0]+1,a[1],b[0]+1,b[1],'#faea9c')
    mood(c,20,37,13,'angry',w=6,h=6,my=23,mw=10);return c
def orchid():
    c=C(64,64);P='#ee7ab4';P2='#f9c2dc';D='#2e7a3e';IC='#a8d6ff'
    c.rect(3,51,60,55,'#8a6142');c.rect(6,55,10,63,'#5e3f28');c.rect(53,55,57,63,'#5e3f28');c.poly([(24,40),(40,40),(37,51),(27,51)],WH)
    c.poly([(30,40),(16,34),(8,40),(20,42)],D);c.poly([(34,40),(48,34),(57,41),(44,43)],D);c.rect(31,30,33,40,D)
    c.ell(32,7,8,8,P2);c.ell(17,16,12,8,P);c.ell(47,16,12,8,P);c.ell(22,28,7,7,P2);c.ell(42,28,7,7,P2)
    shade3(c)
    for a,b in(((8,16),(20,17)),((44,17),(56,16)),((10,12),(20,15)),((44,15),(54,12)),((32,1),(32,7))):c.line(*a,*b,'#bf3f85')
    c.ell(32,18,10,9,WH);c.poly([(25,26),(39,26),(36,34),(32,37),(28,34)],'#bf3f85');c.px(32,30,Y);c.rect(30,28,34,29,Y)
    mood(c,25,35,16,'smug',w=4,h=5,mouth=False);c.rect(29,24,35,24,K);c.px(36,23,K)
    c.rect(24,44,40,45,Y);c.rect(44,45,57,50,'#2b2f36');c.rect(42,42,59,44,'#2b2f36');c.rect(49,46,52,48,R);c.rect(7,46,19,50,'#f4efe6');c.line(9,48,16,48,MD);c.rect(8,44,18,45,Y)
    for x,y in((3,4),(60,5),(4,28),(60,29),(18,3)):c.rect(x-1,y,x+1,y,IC);c.rect(x,y-1,x,y+1,'#bdf2e6')
    return c
FOES.update({'foldseat':foldseat,'sleepbag':sleepbag,'powerstrip':powerstrip,'agenda':agenda,'flytrap':flytrap,'cactus':cactus,'growlamp':growlamp,'orchid':orchid})
# ---------------- Berggalgen (R4 part 5, 22.12.2026): the grounds you fight on against the beaten faction ----------------
def hammock():
    c=C(64,64);WD='#8a6142'
    c.poly([(7,17),(56,17),(54,34),(44,47),(32,51),(20,47),(9,34)],R)
    shade3(c)
    for a,b in((14,'#f2c14e'),(27,'#2db3a6'),(40,'#f2c14e')):c.poly([(a,18),(a+8,18),(a+7,45),(a+3,45)],b)
    c.poly([(6,15),(57,15),(50,23),(32,26),(13,23)],'#5c1a24');c.line(6,15,57,15,'#f4efe6');c.line(6,16,57,16,'#f4efe6')
    c.rect(0,4,5,62,WD);c.rect(58,4,63,62,WD);c.rect(0,4,1,62,'#b58a62');c.rect(58,4,59,62,'#b58a62');c.line(4,10,9,17,WH);c.line(59,10,54,17,WH)
    c.ell(20,19,6,4,'#6fa0f0');c.rect(41,12,50,20,WH);c.rect(43,14,48,15,MD);c.rect(43,17,47,17,MD)
    mood(c,17,37,28,'angry',w=8,h=7,my=41,mw=16)
    c.rect(48,40,52,52,WH);c.rect(48,51,58,55,WH);c.rect(48,43,52,44,R);c.rect(2,60,14,63,'#3d6b34');c.rect(50,60,62,63,'#3d6b34');return c
def frisbee():
    c=C(64,64);T='#2db3a6'
    c.ell(37,30,25,18,T);c.poly([(50,46),(56,38),(60,42),(54,50)],None)
    shade3(c);c.ell(37,26,19,10,'#70dcc9');c.ell(37,25,16,8,T);c.line(24,20,34,17,WH);c.line(25,21,33,18,WH)
    mood(c,24,42,20,'angry',w=8,h=8,my=36,mw=16)
    for x in(31,35,39,43):c.rect(x,36,x+1,38,WH)
    for y,x in((16,10),(24,6),(32,8),(40,13)):c.rect(0,y,x,y+1,MT)
    for x,y in((55,49),(59,45),(52,53)):c.rect(x,y,x+2,y+1,T)
    c.ell(37,58,17,3,'#2e4a2b')
    return c
def boombox():
    c=C(64,64);BD='#474d58'
    c.rect(8,20,55,56,BD);c.rect(4,26,59,50,BD)
    shade3(c);c.rect(14,8,17,20,MT);c.rect(46,8,49,20,MT);c.rect(14,6,49,9,MT)
    c.ell(32,42,15,12,'#191c20');c.ell(32,42,12,9,'#6c7380');c.ell(32,42,8,6,'#2b2f36');c.ell(32,42,3,2,MT)
    for x in(10,53):c.rect(x,40,x+2,50,'#2b2f36');c.rect(x,42,x+2,43,'#2db3a6')
    mood(c,13,41,23,'angry',col='#f2c14e',w=9,h=7,mouth=False);c.rect(27,24,37,27,'#0e4650');c.rect(28,25,29,26,'#94d26a');c.rect(31,25,35,26,'#94d26a')
    c.rect(10,56,16,59,K);c.rect(47,56,53,59,K);c.rect(50,52,53,54,R)
    for x,y in((3,6),(55,2)):
        c.rect(x+4,y,x+5,y+10,Y);c.rect(x+4,y,x+8,y+2,Y);c.ell(x+3,y+11,2,2,Y)
    for x0,s in((2,-1),(61,1)):
        c.line(x0,30,x0+s*2,36,Y);c.line(x0+s*2,36,x0-s,38,Y);c.line(x0-s,38,x0+s*2,46,Y)
    return c
def hillfire():
    c=C(64,64);OR='#f09440'
    c.poly([(8,50),(6,34),(13,20),(19,30),(24,12),(32,1),(38,14),(42,24),(50,12),(57,32),(55,50)],OR)
    shade3(c);c.poly([(15,50),(16,36),(22,28),(26,34),(32,15),(38,32),(44,26),(48,38),(48,50)],Y);c.poly([(24,50),(26,40),(32,30),(38,41),(39,50)],'#faea9c')
    c.poly([(4,46),(8,43),(60,56),(57,60)],'#8a6142');c.poly([(59,46),(55,43),(3,56),(6,60)],'#5e3f28')
    for x in(5,15,26,37,48,58):c.ell(x,60,5,3,'#9aa3ad');c.line(x-3,58,x+2,58,MT)
    mood(c,19,35,32,'angry',w=8,h=7,my=46,mw=14)
    c.poly([(46,24),(62,22),(63,42),(48,44)],WH);c.rect(49,27,59,29,R)
    for y in(33,36,39):c.rect(50,y,58-(y%4),y,MD)
    for x,y in((12,8),(46,5),(20,4),(56,14)):c.rect(x,y,x+1,y+1,Y)
    return c
def bunnysuit():
    c=C(64,64);BL='#6fa0f0'
    c.ell(32,15,15,14,WH);c.poly([(18,27),(46,27),(48,50),(16,50)],WH);c.poly([(17,28),(8,34),(5,48),(12,49),(19,38)],WH);c.poly([(47,28),(56,34),(59,48),(52,49),(45,38)],WH);c.rect(17,49,29,60,WH);c.rect(35,49,47,60,WH)
    shade3(c);c.rect(20,9,44,21,'#1b2550');c.rect(21,8,43,8,'#1b2550');c.line(22,19,27,10,'#2c4ba6');c.line(23,19,28,10,'#2c4ba6')
    c.rect(24,13,29,17,'#a8d6ff');c.rect(35,13,40,17,'#a8d6ff');c.line(23,11,29,13,WH);c.line(35,13,41,11,WH);c.rect(22,23,42,26,'#a8d6ff');c.line(25,24,39,24,WH)
    c.rect(31,28,32,49,'#a8d6ff');c.rect(4,46,12,52,BL);c.rect(52,46,60,52,BL);c.rect(15,57,30,62,BL);c.rect(34,57,49,62,BL)
    c.rect(36,32,44,37,WH);c.rect(36,32,44,33,R);c.rect(37,35,42,35,MD);c.line(19,42,27,44,MT);c.line(38,45,45,42,MT)
    for x,y in((6,10),(56,8),(8,24),(58,22)):c.line(x-2,y,x+2,y,'#a8d6ff');c.line(x,y-2,x,y+2,'#a8d6ff')
    return c
def pipettebot():
    c=C(64,64);T='#2db3a6';ST='#9aa3ad'
    c.rect(0,54,63,61,'#474d58');c.rect(3,8,8,54,ST);c.rect(3,8,16,13,ST);c.rect(14,3,55,27,WH)
    shade3(c);c.rect(18,7,51,20,'#1b2550')
    mood(c,22,40,9,'angry',col='#70dcc9',w=8,h=7,mouth=False);c.rect(31,17,38,18,'#70dcc9')
    c.rect(17,23,22,25,R);c.rect(24,23,35,25,MT)
    for x,h in((20,0),(29,3),(38,0),(47,3)):
        c.rect(x-2,28,x+3,33+h,ST);c.rect(x-1,34+h,x+2,38+h,'#a8d6ff');c.rect(x,39+h,x+1,42+h,'#a8d6ff')
    for i,x in enumerate((13,22,31,40,49)):c.rect(x,49,x+6,54,MT);c.rect(x+1,50,x+5,53,(T,R,Y,'#9a6dcf','#ee7ab4')[i])
    c.ell(39,46,1,2,T);c.rect(56,14,60,17,ST);c.rect(58,17,61,40,'#474d58');c.rect(56,40,63,43,'#474d58');c.rect(4,57,14,58,Y);c.rect(50,57,58,58,R);return c
def cutlaser():
    c=C(64,64);BD='#474d58'
    c.rect(4,30,59,56,BD);c.poly([(8,2),(55,2),(58,26),(5,26)],MD)
    shade3(c);c.poly([(12,6),(51,6),(53,22),(10,22)],'#5c1a24');c.rect(8,27,55,40,'#191c20');c.rect(8,38,55,40,'#cc9450')
    mood(c,18,37,9,'angry',col='#f2c14e',w=8,h=7,mouth=False);c.line(24,19,39,19,'#e8636d')
    c.rect(5,28,58,29,MT);c.rect(27,25,36,31,MT);c.rect(30,31,33,33,'#9aa3ad');c.rect(31,33,32,39,R);c.px(31,36,WH);c.px(31,34,WH)
    for a,b in(((31,38),(20,32)),((32,38),(44,31)),((31,38),(24,36)),((32,38),(41,36))):c.line(*a,*b,Y)
    for x,y in((17,30),(47,33),(21,35),(43,29)):c.rect(x,y,x+1,y+1,'#f09440')
    c.poly([(8,54),(15,42),(22,54)],Y);c.rect(14,46,15,50,K);c.rect(14,52,15,52,K);c.rect(27,45,40,52,'#0e4650');c.line(29,47,37,47,'#94d26a');c.line(29,50,34,50,'#94d26a')
    c.ell(50,48,5,5,Y);c.ell(50,48,3,3,R);c.rect(7,57,14,62,K);c.rect(49,57,56,62,K);return c
def emicroscope():
    c=C(64,64);ST='#9aa3ad'
    c.rect(2,46,61,58,MT);c.rect(10,10,30,46,WH);c.rect(14,1,26,10,ST)
    shade3(c);c.rect(17,-1,18,3,K);c.rect(22,-1,23,3,K);c.rect(8,18,32,20,ST);c.rect(8,38,32,40,ST)
    c.ell(20,29,10,9,'#474d58');c.ell(20,29,8,8,WH);c.ell(20,30,6,6,'#6fa0f0');c.ell(20,30,3,3,K);c.rect(16,26,18,28,WH);c.line(9,17,30,22,K);c.line(9,18,30,23,K);c.line(9,16,30,21,K)
    c.rect(36,10,62,34,'#474d58');c.rect(38,12,60,32,'#0e4650');c.ell(49,22,8,7,'#177d7d');c.ell(49,22,5,4,'#94d26a');c.ell(48,21,1,1,'#0e4650');c.ell(52,24,1,1,'#0e4650')
    c.line(40,14,45,14,R);c.line(58,30,53,30,R);c.line(40,14,40,18,R);c.line(58,30,58,26,R);c.rect(46,35,52,46,'#474d58')
    c.rect(6,50,18,53,R)
    for x in range(24,56,5):c.rect(x,50,x+2,51,'#474d58');c.rect(x,54,x+2,55,'#474d58')
    c.rect(4,59,11,62,K);c.rect(52,59,59,62,K)
    for x0,y0 in((4,8),(33,2)):c.line(x0,y0,x0-2,y0+5,Y);c.line(x0-2,y0+5,x0+2,y0+6,Y);c.line(x0+2,y0+6,x0-1,y0+12,Y)
    return c
FOES.update({'hammock':hammock,'frisbee':frisbee,'boombox':boombox,'hillfire':hillfire,'bunnysuit':bunnysuit,'pipettebot':pipettebot,'cutlaser':cutlaser,'emicroscope':emicroscope})
# ---------------- Berggalgen (R4 part 6, 22.12.2026): the second grounds against the beaten faction ----------------
def traytower():
    c=C(64,64);cols=['#cc6526','#9aa3ad','#2db3a6','#cc9450','#9aa3ad','#c8323b']
    for i,x in enumerate((9,5,10,6,11,7)):c.rect(x,55-i*7,x+45,61-i*7,cols[i])
    c.rect(17,10,46,19,WH)
    shade3(c)
    for i,x in enumerate((9,5,10,6,11,7)):c.rect(x+2,55-i*7,x+43,55-i*7,WH);c.rect(x+1,61-i*7,x+44,61-i*7,K)
    c.ell(31,14,14,5,WH);c.ell(31,13,10,3,'#c8323b');c.rect(24,12,28,13,Y);c.rect(35,13,38,14,'#94d26a')
    c.rect(48,8,56,19,'#a8d6ff');c.rect(49,13,55,18,'#f09440');c.rect(49,9,50,12,WH)
    c.line(5,16,16,6,MT);c.line(5,17,16,7,MT);c.rect(15,3,19,7,MT)
    mood(c,18,38,28,'angry',col=WH,w=8,h=8,my=44,mw=16);c.rect(20,31,23,35,K);c.rect(40,31,43,35,K)
    for x,y in((58,30),(2,34),(60,44)):c.rect(x,y,x+2,y+1,Y)
    c.rect(52,50,58,53,'#f4efe6');c.line(56,54,60,60,MD);return c
def borrowspoon():
    c=C(64,64);ST='#c9ced6'
    c.poly([(30,30),(36,25),(59,52),(61,59),(54,60)],ST);c.ell(22,21,18,17,ST)
    shade3(c);c.ell(21,20,13,12,'#9aa3ad');c.ell(20,19,11,10,ST);c.line(10,14,16,9,WH);c.line(10,15,17,9,WH);c.line(39,34,53,51,WH)
    mood(c,12,24,17,'angry',w=8,h=7,my=28,mw=10)
    c.poly([(40,26),(56,20),(62,30),(47,37)],'#f2c14e');c.rect(46,26,56,27,'#5e3f28');c.rect(48,30,57,31,'#5e3f28')
    for y,x in((44,20),(50,26),(56,34)):c.rect(6,y,x,y+1,MT)
    c.ell(47,56,2,2,'#806418');c.rect(4,6,5,10,WH);c.rect(2,8,7,8,WH);return c
def forkwave():
    c=C(64,64);BD='#d8ccbf'
    c.rect(2,14,61,57,BD)
    shade3(c);c.rect(6,19,43,51,'#474d58');c.rect(8,21,41,49,'#191c20');c.rect(10,23,39,47,'#5c1a24')
    c.rect(47,18,58,26,'#0e4650');c.rect(49,20,51,24,'#94d26a');c.rect(54,20,56,24,'#94d26a')
    for y in(30,35,40):
        for x in(48,52,56):c.rect(x,y,x+2,y+2,MD)
    c.rect(47,46,58,52,R);c.rect(44,22,45,48,MT)
    mood(c,13,29,26,'angry',col='#f2c14e',w=8,h=7,mouth=False)
    c.ell(25,46,12,2,WH);c.line(18,45,32,37,MT);c.line(18,44,32,36,MT);c.rect(31,34,36,36,MT);c.rect(31,38,36,39,MT)
    for a,b in(((36,34),(41,29)),((41,29),(38,27)),((38,27),(44,20)),((36,39),(41,42)),((41,42),(40,46))):c.line(*a,*b,'#faea9c')
    for x0,s in((8,1),(54,-1)):c.line(x0,1,x0+s*3,6,Y);c.line(x0+s*3,6,x0-s,7,Y);c.line(x0-s,7,x0+s*2,12,Y)
    c.rect(6,58,14,61,K);c.rect(49,58,57,61,K);c.rect(20,8,44,13,WH);c.rect(23,10,40,10,MD);return c
def saladbar():
    c=C(64,64);WD='#8a6142'
    c.rect(1,36,62,56,WD);c.poly([(8,8),(55,8),(61,28),(2,28)],'#a8d6ff');c.rect(3,28,60,36,'#c9ced6')
    shade3(c);c.poly([(11,11),(52,11),(56,25),(7,25)],'#bdf2e6');c.line(13,22,22,12,WH);c.line(14,23,23,13,WH);c.line(41,23,49,12,WH);c.rect(6,6,57,8,MT)
    for x,a,b in((5,'#52a84a','#94d26a'),(19,'#c8323b','#e8636d'),(33,'#f2c14e','#faea9c'),(47,'#9a6dcf','#cdb2f0')):
        c.rect(x,29,x+11,34,'#6c7380');c.ell(x+5,29,5,3,a);c.rect(x+2,27,x+4,28,b);c.rect(x+7,29,x+8,30,b)
    mood(c,18,38,40,'angry',w=8,h=6,my=51,mw=16)
    c.rect(48,40,60,52,'#474d58');c.rect(50,42,58,45,'#0e4650');c.rect(51,43,56,44,'#e8636d');c.rect(50,48,58,49,WH);c.rect(3,41,12,51,WH);c.rect(5,43,10,43,R);c.rect(5,46,10,46,MD);c.rect(5,49,8,49,MD)
    for x in(6,50):c.rect(x,57,x+7,61,K)
    for x,y in((5,16),(59,14),(31,2)):c.line(x-2,y,x+2,y,'#a8d6ff');c.line(x,y-2,x,y+2,'#a8d6ff')
    return c
def barriertape():
    import math
    c=C(64,64)
    c.ell(24,28,20,19,WH)
    for x in range(26,64):
        y=43+round(math.sin(x/6)*5);c.rect(x,y,x,y+9,R if ((x+3)//7)%2 else WH)
    shade3(c)
    for a in range(0,360,45):
        t=math.radians(a);u=math.radians(a+20);c.poly([(24+math.cos(t)*13,28+math.sin(t)*12),(24+math.cos(t)*20,28+math.sin(t)*19),(24+math.cos(u)*20,28+math.sin(u)*19),(24+math.cos(u)*13,28+math.sin(u)*12)],R)
    c.ell(24,28,13,12,'#f9c486');c.ell(24,28,12,11,'#e8c088')
    mood(c,14,26,24,'angry',w=7,h=7,my=35,mw=12)
    for y,x in((8,60),(16,62),(24,58)):c.rect(48,y,x,y+1,MT)
    for x in range(4,34,6):c.rect(x,58,x+3,59,MD)
    return c
def cementmixer():
    c=C(64,64);OR='#f09440'
    c.poly([(14,8),(30,3),(54,17),(56,34),(38,45),(18,37),(8,22)],OR);c.poly([(3,12),(15,5),(20,34),(9,31)],'#cc6526')
    c.rect(28,42,34,56,'#474d58');c.poly([(10,60),(30,44),(34,44),(56,60),(49,60),(32,49),(17,60)],'#474d58');c.rect(44,38,60,52,'#3b6fd1')
    shade3(c);c.ell(9,20,5,11,'#34373c');c.ell(9,24,4,6,MD);c.rect(4,29,9,36,MD);c.rect(5,37,7,42,MD);c.ell(6,45,3,2,MD)
    for a in((24,6,28,40),(40,10,44,41)):c.line(a[0],a[1],a[2],a[3],'#8a3d16');c.line(a[0]+1,a[1],a[2]+1,a[3],'#f9c486')
    mood(c,21,37,17,'angry',w=8,h=8,my=32,mw=14)
    c.rect(47,42,50,45,R);c.rect(53,42,57,43,WH);c.rect(53,46,57,47,WH);c.ell(12,59,5,4,K);c.ell(12,59,2,2,MT);c.ell(53,59,5,4,K);c.ell(53,59,2,2,MT);return c
def sitegen():
    c=C(64,64);BD='#c49a22'
    c.rect(4,20,59,52,Y);c.rect(8,16,55,20,BD)
    shade3(c);c.rect(44,6,48,16,MD);c.rect(43,4,52,7,MD)
    for x,y,q in((55,5,3),(59,2,2),(52,1,2)):c.ell(x,y,q,q,'#6c7380')
    for y in range(24,48,4):c.rect(42,y,55,y+1,'#806418')
    c.rect(8,24,37,42,'#34373c');mood(c,12,26,27,'angry',col='#f09440',w=8,h=7,mouth=False)
    for i in range(6):c.rect(12+i*4,38-(i%2)*2,14+i*4,40,'#f2c14e' if i%2 else R)
    c.rect(8,45,13,49,R);c.rect(16,45,21,49,'#2e7a3e');c.ell(29,47,3,3,WH);c.line(29,47,31,45,R)
    c.poly([(40,52),(44,40),(48,46),(51,37),(55,45),(58,52)],'#f09440');c.poly([(45,52),(48,48),(51,43),(54,52)],'#faea9c')
    c.rect(3,52,60,55,'#474d58');c.ell(13,58,5,4,K);c.ell(50,58,5,4,K);c.ell(13,58,2,2,MT);c.ell(50,58,2,2,MT)
    c.line(4,40,0,46,K);c.line(0,46,3,54,K);c.rect(18,10,34,15,WH);c.rect(20,12,31,12,'#3b6fd1');return c
def goldspade():
    c=C(64,64);G='#f2c14e'
    c.rect(28,8,35,32,'#8a6142');c.rect(20,2,43,8,'#8a6142');c.poly([(13,28),(50,28),(50,46),(42,57),(32,62),(21,57),(13,46)],G)
    shade3(c);c.rect(17,31,19,46,'#faea9c');c.rect(20,31,22,33,WH);c.rect(13,28,50,29,'#faea9c')
    mood(c,21,36,34,'angry',w=8,h=7,my=49,mw=14)
    c.poly([(31,18),(18,11),(16,24)],R);c.poly([(32,18),(45,11),(47,24)],R);c.ell(31,18,4,4,'#e8636d');c.poly([(29,21),(24,33),(29,32)],'#97242c');c.poly([(34,21),(36,32),(40,31)],'#97242c')
    c.poly([(2,63),(7,56),(17,58),(23,63)],'#a8d6ff');c.poly([(40,63),(46,56),(58,57),(62,63)],'#a8d6ff');c.rect(7,58,14,59,WH);c.rect(47,58,54,59,WH)
    for x,y in((6,14),(57,8),(6,38),(58,36)):c.line(x-3,y,x+3,y,'#a8d6ff');c.line(x,y-3,x,y+3,'#a8d6ff');c.px(x,y,WH)
    return c
FOES.update({'traytower':traytower,'borrowspoon':borrowspoon,'forkwave':forkwave,'saladbar':saladbar,'barriertape':barriertape,'cementmixer':cementmixer,'sitegen':sitegen,'goldspade':goldspade})
# ---------------- Berggalgen (R4 part 7, 22.12.2026): the second minibosses (~360), 128x128 ----------------
def dishrota():
    c=C(128,128);CORK='#cc9450';WOOD='#8a6142';OR='#cc6526';LN='#a99b8b';GL='#f2c14e'
    c.rect(38,100,46,118,WOOD);c.rect(82,100,90,118,WOOD);c.rect(18,4,110,104,WOOD);c.rect(22,8,106,100,CORK);c.rect(28,12,100,98,'#f4efe6');c.rect(28,16,100,28,OR)
    # arms are yellow rubber gloves: one fist holds a dish brush up, the other points at you
    c.poly([(108,50),(118,34),(126,38),(114,62)],GL);c.ell(120,30,7,7,GL);c.poly([(20,60),(8,66),(10,74),(20,74)],GL);c.ell(9,69,8,6,GL);c.rect(0,66,4,69,GL)
    c.rect(118,4,122,26,'#3b6fd1');c.rect(111,0,127,8,'#c9ced6')
    shade3(c)
    for x in range(112,127,3):c.rect(x,6,x+1,11,WH)
    c.ell(64,12,4,4,R);c.px(62,10,WH);c.rect(34,20,60,21,WH);c.rect(34,24,50,24,WH);c.rect(80,20,94,24,WH)
    eye(c,42,38,EYE,8,9);eye(c,70,38,EYE,8,9)
    for d in range(3):c.line(37,30+d,53,36+d,K);c.line(83,30+d,67,36+d,K)
    c.rect(50,55,70,57,K);c.rect(47,57,50,60,K);c.rect(70,57,73,60,K)
    # the names on the left, the empty DONE column on the right
    for i,y in enumerate(range(65,96,6)):
        w=(26,34,22,38,30,28)[i];c.rect(33,y,33+w,y+1,LN);c.rect(82,y-2,88,y+3,'#d8ccbf');c.rect(83,y-1,87,y+2,WH)
    c.rect(76,62,77,96,LN);c.rect(33,83,63,84,R)
    # suds and a stack of plates that nobody has done
    for x,y,q in((14,116,9),(30,120,7),(48,118,8),(66,121,6),(82,118,8),(100,120,7),(114,116,9),(24,110,5),(106,109,5)):c.ell(x,y,q,min(q,127-y),'#a8d6ff');c.ell(x-1,y-1,max(1,q-2),max(1,min(q-2,127-y)),WH);c.px(x+2,y+2,'#a8d6ff')
    return c
def reviewer2():
    c=C(128,128);CO='#6c7380';SKN='#e8b48c';HAIR='#9aa3ad'
    c.rect(46,104,58,122,'#2b2f36');c.rect(70,104,82,122,'#2b2f36');c.rect(40,118,58,125,'#4f463e');c.rect(68,118,86,125,'#4f463e')
    c.poly([(44,46),(84,46),(94,70),(100,112),(28,112),(34,70)],CO)
    c.poly([(40,50),(24,66),(16,80),(24,88),(42,72)],CO);c.poly([(88,50),(102,66),(108,86),(98,92),(84,74)],CO)
    c.rect(47,12,81,46,SKN);c.ell(64,11,18,7,HAIR);c.ell(47,32,3,5,SKN);c.ell(81,32,3,5,SKN);c.ell(18,84,7,7,SKN)
    # a manuscript under the arm, thick as a brick
    c.rect(88,76,122,104,'#f4efe6')
    # the red pen, carried like a lance
    c.poly([(2,20),(10,18),(26,118),(18,120)],R);c.poly([(2,20),(10,18),(3,4)],'#f4efe6')
    shade3(c)
    c.rect(2,3,4,9,K);c.line(11,30,24,110,'#f6a5a8');c.ell(18,84,6,5,SKN)
    # the review is anonymous: a black bar where the eyes should be
    c.rect(43,25,85,34,K)
    c.rect(56,41,72,42,K);c.rect(53,42,56,44,K);c.rect(72,42,75,44,K)
    c.poly([(54,47),(74,47),(64,60)],WH);c.poly([(61,52),(67,52),(69,78),(64,84),(59,78)],'#97242c');c.line(64,86,64,111,'#474d58')
    for y in(90,98,106):c.rect(67,y,69,y+2,'#2b2f36')
    # the badge: a red 2, no name
    c.rect(74,58,88,76,WH);c.rect(74,58,88,60,'#6fa0f0')
    for x0,y0,x1,y1 in((78,63,84,64),(83,64,84,68),(78,68,84,69),(78,69,79,73),(78,73,84,74)):c.rect(x0,y0,x1,y1,R)
    for i,y in enumerate(range(81,102,4)):c.rect(93,y,(116,110,118,114,117,106)[i],y+1,'#a99b8b')
    c.line(92,80,118,102,R);c.line(93,80,119,102,R);c.line(118,80,92,102,R);c.line(119,80,93,102,R);c.rect(122,78,124,106,'#d8ccbf');c.rect(90,105,124,107,'#a99b8b')
    return c
FOES.update({'dishrota':dishrota,'reviewer2':reviewer2})
# ---------------- Berggalgen (R4 part 8, 22.12.2026): the third grounds against the beaten faction (360-400) ----------------
def beanbag():
    c=C(64,64);P='#673c92';D='#38215a';L='#9a6dcf'
    c.ell(30,44,28,17,P);c.ell(25,23,17,15,P);c.poly([(21,10),(17,1),(26,3),(30,9)],D)
    shade3(c)
    for x0,y0,x1,y1 in((25,9,12,24),(25,9,39,24),(4,42,12,55),(55,40,49,54)):c.line(x0,y0,x1,y1,D)
    c.ell(16,14,4,2,L);c.ell(9,37,4,2,L)
    c.ell(30,43,19,7,K);c.ell(30,46,15,4,'#5c1a24')
    for x in range(14,46,7):c.poly([(x,37),(x+5,37),(x+2,42)],WH)
    mood(c,15,30,24,'angry',col=WH,w=8,h=7,mouth=False);c.rect(18,26,20,28,K);c.rect(30,26,32,28,K)
    for x,col,s in((36,R,0),(48,'#3b6fd1',3)):
        c.poly([(x,43),(x+7,43),(x+9,24+s),(x+3,24+s)],'#2c4ba6');c.line(x+3,25+s,x,42,'#6fa0f0');c.rect(x+2,21+s,x+9,23+s,WH);c.rect(x+1,13+s,x+13,20+s,col);c.rect(x+1,21+s,x+13,22+s,'#fbf7ee');c.rect(x+4,14+s,x+5,19+s,WH);c.rect(x+8,14+s,x+9,19+s,WH)
    for x,y in((2,60),(8,62),(14,61),(50,62),(57,60),(61,56),(3,54)):c.ell(x,y,1,1,WH)
    return c
def cuprun():
    c=C(64,64);BD='#474d58'
    c.poly([(15,16),(47,16),(42,50),(20,50)],R);c.rect(13,11,49,16,WH)
    shade3(c);c.rect(16,12,46,14,Y);c.rect(18,12,24,12,'#faea9c');c.rect(33,13,40,13,'#fbf7ee')
    for y in(38,42):c.line(19,y,43,y,'#97242c');c.line(19,y+1,43,y+1,'#e8636d')
    mood(c,20,35,22,'angry',col=WH,w=8,h=8,mouth=False);c.rect(25,25,27,28,K);c.rect(40,25,42,28,K)
    c.line(26,35,36,34,K);c.line(26,36,36,35,K);c.px(37,33,K)
    for d in(0,1):
        c.line(25+d,50,17+d,58,BD);c.line(37+d,50,46+d,53,BD);c.line(46+d,53,51+d,49,BD);c.line(17,30+d,7,36+d,BD);c.line(45,30+d,55,24+d,BD)
    c.rect(9,57,19,62,WH);c.rect(9,61,19,62,R);c.poly([(50,44),(58,47),(55,55),(49,52)],WH);c.line(58,47,55,55,R)
    c.ell(6,37,2,2,WH);c.ell(56,23,2,2,WH);c.rect(3,40,9,45,'#c49a22');c.ell(6,42,1,1,Y)
    c.ell(53,7,4,4,'#fbf7ee');c.px(51,5,WH);c.line(55,10,56,9,'#c9ced6')
    for x,y in((47,8),(44,5),(40,7)):c.px(x,y,'#c9ced6');c.px(x+1,y,'#c9ced6')
    for x,y in((20,6),(27,3),(33,7),(12,5)):c.ell(x,y,1,1,Y)
    for y,w in((20,8),(27,6),(48,9)):c.line(1,y,1+w,y,'#c9ced6')
    return c
def discoball():
    c=C(64,64);BD='#474d58'
    c.rect(20,0,43,5,WH);c.rect(23,6,40,7,'#c9ced6');c.rect(30,8,33,12,BD);c.ell(31,36,24,23,'#9aa3ad')
    shade3(c);c.ell(37,3,1,1,R);c.line(24,1,29,4,BD);c.line(29,4,27,6,BD)
    cols=['#c9ced6','#a8d6ff','#fbf7ee','#ee7ab4','#9aa3ad','#70dcc9','#c9ced6','#cdb2f0']
    for j,y in enumerate(range(15,57,5)):
        w=int(23*(1-((y+2-36)/24)**2)**.5)if abs(y+2-36)<24 else 0
        for i,x in enumerate(range(31-w,31+w-3,5)):
            col=cols[(i*3+j*5)%8]
            if x>43 or y>49:col='#6c7380' if (i+j)%2 else '#9aa3ad'
            c.rect(x,y,x+3,y+3,col)
    c.rect(14,28,27,40,BD);c.rect(35,28,48,40,BD)
    mood(c,16,37,30,'angry',col=WH,w=9,h=8,mouth=False);c.rect(21,33,23,36,K);c.rect(39,33,41,36,K)
    c.rect(21,46,41,50,K)
    for x in(23,28,33,38):c.rect(x,46,x+1,48,WH)
    for x0,y0,x1,y1,col in((8,18,1,11,Y),(5,30,0,28,'#ee7ab4'),(6,48,0,54,'#70dcc9'),(55,18,62,11,'#70dcc9'),(58,31,63,29,Y),(56,49,62,56,'#ee7ab4')):
        c.line(x0,y0,x1,y1,col);c.line(x0,y0+1,x1,y1+1,col)
    for x,y in((4,20),(59,42),(12,60),(50,61)):c.line(x-2,y,x+2,y,'#fbf7ee');c.line(x,y-2,x,y+2,'#fbf7ee')
    return c
def punchbowl():
    c=C(64,64);G='#7fb0d0';OR='#f09440'
    for x,h,w in((10,11,5),(19,20,6),(30,25,7),(41,19,6),(50,10,5)):c.poly([(x-w,27),(x-1,27-h),(x+w,27)],R if x!=30 else '#cc6526')
    c.ell(30,39,27,17,G);c.rect(3,26,57,38,G);c.rect(20,55,40,62,'#a8d6ff')
    shade3(c);c.rect(5,28,55,33,'#cc6526');c.rect(3,25,57,27,'#a8d6ff');c.line(5,25,30,25,'#fbf7ee')
    for x,h,w in((10,7,3),(19,14,4),(30,18,5),(41,13,4),(50,6,3)):c.poly([(x-w,31),(x-1,30-h),(x+w,31)],OR);c.poly([(x-w//2,31),(x,31-h//2),(x+w//2,31)],Y)
    for x,y in((14,31),(35,32),(46,31)):c.ell(x,y,3,1,Y);c.px(x,y,'#faea9c')
    mood(c,15,35,36,'angry',col=WH,w=9,h=8,mouth=False);c.rect(20,39,22,42,K);c.rect(37,39,39,42,K)
    c.rect(22,49,39,52,K);c.rect(25,49,27,50,WH);c.rect(33,49,35,50,WH);c.line(7,38,10,46,'#fbf7ee');c.line(8,38,11,46,'#fbf7ee')
    for d in(0,1):c.line(50+d,30,58+d,8,'#9aa3ad')
    c.rect(55,6,62,8,'#c9ced6');c.rect(23,58,37,59,'#fbf7ee')
    c.rect(44,42,63,62,WH);c.rect(44,42,63,45,R);c.rect(47,48,60,49,K);c.rect(47,52,57,52,'#a99b8b');c.rect(47,55,60,55,'#a99b8b');c.rect(47,58,54,59,R)
    for x,y in((4,10),(26,1),(55,1),(12,4)):c.rect(x,y,x+1,y+1,OR)
    return c
def rollshelf():
    c=C(64,64);G='#2e7a3e';D='#1d4a30';BD='#474d58'
    c.rect(6,2,48,56,G);c.rect(1,57,60,60,BD)
    shade3(c);c.rect(10,6,44,16,D);c.rect(10,36,44,53,'#1b1b22')
    cols=[R,'#f2c14e','#3b6fd1',WH,'#f09440','#9a6dcf','#2db3a6']
    x=11;i=0
    while x<43:
        w=2+(i*5)%3;c.rect(x,8+(i*3)%4,min(43,x+w-1),16,cols[i%7]);c.rect(x,12,min(43,x+w-1),12,'#fbf7ee' if i%3==0 else cols[i%7]);x+=w+1;i+=1
    # the lower shelf is the mouth: books hanging from the top like teeth and standing at the bottom
    for k,x in enumerate(range(11,43,5)):c.rect(x,36,x+3,41+(k*3)%4,WH if k%2 else '#d8ccbf');c.rect(x,48-(k*2)%4,x+3,53,cols[(k+2)%7])
    mood(c,13,32,20,'angry',col=WH,w=9,h=9,mouth=False);c.rect(18,24,20,27,K);c.rect(33,24,35,27,K)
    c.ell(53,30,9,11,BD);c.ell(53,30,6,8,'#9aa3ad');c.ell(53,30,4,6,G)
    for d in(0,1):c.line(47,30+d,59,30+d,'#9aa3ad');c.line(53+d,22,53+d,38,'#9aa3ad')
    c.ell(53,30,2,2,R)
    for x in(12,40):c.ell(x,59,3,2,'#9aa3ad');c.px(x,59,K)
    c.rect(0,62,63,63,'#9aa3ad')
    for y,w in((10,4),(24,3),(40,4),(50,3)):c.line(0,y,w,y,'#c9ced6')
    return c
def overdue():
    c=C(64,64);D='#97242c'
    c.poly([(1,12),(31,20),(31,54),(1,44)],R);c.poly([(62,12),(32,20),(32,54),(62,44)],R)
    shade3(c);c.poly([(5,8),(30,16),(30,47),(5,38)],WH);c.poly([(58,8),(33,16),(33,47),(58,38)],WH);c.rect(30,17,33,55,D);c.rect(31,19,31,53,'#e8636d')
    for k in range(3):c.line(5,39+k,30,48+k,'#d8ccbf' if k%2 else '#a99b8b');c.line(58,39+k,33,48+k,'#d8ccbf' if k%2 else '#a99b8b')
    c.rect(10,16,25,25,'#d8ccbf');c.rect(38,16,53,25,'#d8ccbf')
    mood(c,12,40,17,'angry',col='#faea9c',w=10,h=8,mouth=False);c.rect(18,20,20,23,K);c.rect(43,20,45,23,K)
    c.poly([(9,31),(30,37),(33,37),(54,31),(33,43),(30,43)],K)
    for x,y in((14,33),(21,35),(38,36),(45,34)):c.poly([(x,y),(x+4,y+1),(x+2,y+4)],WH)
    # the due slip, hanging out like a tongue: date after date, all red
    c.rect(26,40,39,62,'#faea9c');c.rect(26,40,26,62,'#c49a22')
    for y in range(43,60,4):c.rect(28,y,36,y+1,R)
    c.rect(28,59,33,60,K)
    for x,y in((3,3),(60,3),(9,55),(54,56),(16,60),(47,61)):c.ell(x,y,2,2,'#f2c14e');c.px(x,y,'#806418')
    for x0,y0,x1,y1 in((0,22,0,30),(63,22,63,30)):c.line(x0,y0,x1,y1,'#c9ced6')
    return c
def copier():
    c=C(64,64);LS='#c9ced6';BD='#474d58';OR='#f09440'
    c.rect(8,20,51,57,LS);c.poly([(6,15),(10,4),(52,4),(54,15)],BD);c.rect(12,58,20,62,'#2b2f36');c.rect(40,58,48,62,'#2b2f36')
    shade3(c);c.rect(6,16,54,19,'#faea9c');c.rect(9,17,50,17,'#fbf7ee');c.rect(12,6,48,7,'#6c7380')
    for x0,x1,y in((0,4,14),(0,4,20),(56,61,14),(56,61,20)):c.line(x0,y,x1,y,Y)
    mood(c,13,33,22,'angry',col=WH,w=9,h=8,mouth=False);c.rect(18,25,20,28,K);c.rect(35,25,37,28,K)
    c.rect(45,23,49,30,BD);c.rect(46,24,48,25,R);c.rect(46,28,47,29,'#52a84a')
    c.rect(11,36,48,46,K)
    for x,h,w in((16,7,4),(24,11,5),(33,9,5),(42,6,4)):c.poly([(x-w,46),(x,46-h),(x+w,46)],'#cc6526');c.poly([(x-w+2,46),(x,46-h//2),(x+w-2,46)],Y)
    c.poly([(0,43),(13,40),(14,46),(2,52)],WH);c.line(2,51,13,46,'#a99b8b');c.poly([(44,41),(62,38),(63,48),(46,46)],WH);c.poly([(57,39),(62,38),(63,44)],OR);c.line(49,42,56,41,'#a99b8b');c.line(49,44,58,43,'#a99b8b')
    c.rect(12,50,47,55,'#9aa3ad');c.rect(26,52,33,53,BD)
    for x,y,r in((20,1,2),(25,3,1),(39,2,2),(45,0,1)):c.ell(x,y,r,r,'#9aa3ad')
    return c
def cardcat():
    c=C(64,64);WD='#a0703a';DW='#6e4a24';BR='#c49a22';IC='#a8d6ff'
    c.rect(8,7,54,55,WD);c.rect(5,3,57,7,DW);c.rect(11,56,16,63,DW);c.rect(46,56,51,63,DW)
    shade3(c)
    for y in(10,34,45):
        for x in(11,26,41):
            if y>30 and x==26:continue
            c.rect(x,y,x+10,y+8,DW);c.rect(x,y,x+9,y+7,'#cc9450');c.rect(x+2,y+1,x+7,y+3,WH);c.rect(x+3,y+5,x+6,y+6,BR)
    mood(c,14,36,21,'angry',col=WH,w=11,h=9,mouth=False);c.rect(21,25,23,28,K);c.rect(37,25,39,28,K);c.line(23,30,38,30,DW)
    # the open drawer: cards for teeth, the brass handle in front
    c.rect(22,33,41,44,K);c.rect(20,44,43,58,DW);c.rect(21,45,42,57,'#cc9450')
    for x in range(23,41,4):c.rect(x,36+(x%3),x+2,44,WH);c.px(x,37+(x%3),R)
    c.rect(25,47,38,50,WH);c.rect(27,48,35,48,K);c.rect(29,53,34,55,BR);c.rect(30,54,33,54,K)
    for x,y,t in((0,16,1),(57,20,0),(1,38,0),(58,42,1),(50,0,0),(16,0,1)):
        c.poly([(x,y+t),(x+5,y+1-t),(x+5,y+4-t),(x,y+3+t)],WH);c.line(x+1,y+2,x+4,y+2,'#e8636d')
    for x,h in((9,5),(13,3),(48,6),(52,4)):
        for k in range(h):c.px(x,56+k,IC);c.px(x+1,56+k,'#6fa0f0') if k<h-2 else None
    for x,y in((3,28),(60,32),(4,54),(60,56)):c.line(x-2,y,x+2,y,IC);c.line(x,y-2,x,y+2,IC)
    return c
FOES.update({'beanbag':beanbag,'cuprun':cuprun,'discoball':discoball,'punchbowl':punchbowl,'rollshelf':rollshelf,'overdue':overdue,'copier':copier,'cardcat':cardcat})
# ---------------- Berggalgen (R4 part 9, 22.12.2026): the fourth grounds against the beaten faction (400-440) ----------------
def ballotbox():
    c=C(64,64);B='#3b6fd1';D='#2c4ba6'
    c.rect(9,18,52,54,B);c.rect(6,13,55,19,D);c.rect(14,55,20,62,'#474d58');c.rect(41,55,47,62,'#474d58')
    shade3(c);c.rect(18,15,43,16,K)
    c.poly([(24,15),(27,1),(41,4),(38,15)],WH);c.line(30,5,37,7,'#a99b8b');c.line(29,8,36,10,'#a99b8b');c.line(30,11,32,13,R);c.line(32,13,36,8,R)
    mood(c,15,35,24,'angry',col=WH,w=10,h=8,mouth=False);c.rect(21,28,23,31,K);c.rect(36,28,38,31,K)
    # the mouth: folded ballots above and below, and a tongue of counting tape
    c.rect(14,37,47,50,K)
    for x in range(15,45,8):c.poly([(x,37),(x+6,37),(x+3,43)],WH);c.poly([(x+3,50),(x+9,50),(x+6,45)],'#d8ccbf')
    c.rect(27,46,34,60,'#faea9c')
    for y in(49,52,55,58):c.rect(29,y,32,y,R)
    c.line(57,19,57,25,'#9aa3ad');c.line(61,19,61,25,'#9aa3ad');c.line(57,19,61,19,'#9aa3ad');c.rect(55,25,63,34,'#c49a22');c.rect(58,28,60,31,K);c.line(55,25,63,25,Y)
    for x,y in((0,5),(50,1),(1,28),(57,42),(1,48),(9,7)):
        c.poly([(x,y+1),(x+5,y),(x+6,y+5),(x+1,y+6)],WH);c.line(x+2,y+3,x+4,y+3,R)
    return c
def motionplane():
    c=C(64,64);LS='#c9ced6'
    c.poly([(2,12),(62,20),(33,36)],WH);c.poly([(2,12),(33,36),(24,56)],LS);c.poly([(62,20),(33,36),(42,53)],'#d8ccbf')
    shade3(c)
    # the motion, typed, with one paragraph struck out
    for k in range(3):c.line(9+k*3,15+k*2,18+k*2,17+k*2,'#a99b8b');c.line(50-k,21+k*2,57-k*3,22+k*2,'#a99b8b')
    mood(c,23,37,21,'angry',col=Y,w=8,h=7,mouth=False);c.rect(28,24,30,27,K);c.rect(37,24,39,27,K)
    for d in(0,1):c.line(20,16+d,31,21+d,R);c.line(47,18+d,37,21+d,R)
    c.poly([(26,30),(42,30),(34,36)],K);c.poly([(28,30),(31,30),(30,32)],WH);c.poly([(36,30),(39,30),(38,32)],WH)
    c.line(33,37,28,50,'#9aa3ad');c.line(35,37,39,48,'#a99b8b')
    # a red seal on the keel: seconded
    c.ell(18,37,4,4,R);c.ell(18,37,2,2,'#e8636d')
    for y,x0,x1 in((5,30,46),(9,44,60),(44,46,60),(50,48,58),(58,30,46),(33,2,10),(44,3,15),(52,6,18)):c.line(x0,y,x1,y,LS);c.line(x0+2,y+1,x1-3,y+1,'#fbf7ee')
    return c
def feedback():
    c=C(64,64);BD='#474d58';ST='#9aa3ad'
    c.rect(16,2,47,49,BD);c.rect(29,50,34,55,ST)
    for d in(0,1,2):c.line(30+d,53,14+d,62,ST);c.line(32+d,53,48+d,62,ST)
    c.rect(31,55,33,62,ST)
    shade3(c);c.rect(19,5,44,5,'#6c7380')
    for x,y in((18,4),(44,4),(18,46),(44,46)):c.rect(x,y,x+1,y+1,'#c9ced6')
    mood(c,20,35,11,'angry',col=Y,w=9,h=8,mouth=False);c.rect(25,15,27,18,K);c.rect(36,15,38,18,K)
    # the big cone is the mouth, wide open
    c.ell(32,34,13,12,'#2b2f36');c.ell(32,34,11,10,K);c.ell(32,36,7,6,'#97242c');c.ell(32,38,4,3,'#e8636d')
    for x in(24,29,34,39):c.poly([(x-2,26 if 26<x<37 else 28),(x+2,26 if 26<x<37 else 28),(x,31)],WH)
    # the howl: jagged rings on both sides, going round and round
    for k,col in((0,Y),(1,'#f09440'),(2,Y)):
        a=12-k*5
        for s in(0,1):
            f=(lambda v:63-v) if s else (lambda v:v)
            P=[(a,14-k*3),(a-3,22),(a,28),(a-3,36),(a,42),(a-2,50+k*3)]
            for (x0,y0),(x1,y1) in zip(P,P[1:]):c.line(f(x0),y0,f(x1),y1,col);c.line(f(x0),y0+1,f(x1),y1+1,col)
    c.line(34,53,52,60,K);c.line(52,60,60,58,K);c.rect(58,55,62,60,'#3b6fd1')
    return c
def speakerslist():
    c=C(64,64);P='#f4efe6';LS='#d8ccbf';IC='#a8d6ff';BD='#474d58'
    c.poly([(15,46),(48,46),(61,60),(3,60)],LS);c.rect(13,8,50,47,P);c.rect(8,2,55,11,LS)
    c.ell(7,7,4,5,'#a0703a');c.ell(56,7,4,5,'#a0703a')
    shade3(c);c.ell(7,7,1,2,'#6e4a24');c.ell(56,7,1,2,'#6e4a24');c.line(12,4,50,4,'#fbf7ee')
    mood(c,18,36,18,'angry',col=Y,w=10,h=8,mouth=False);c.rect(24,22,26,25,K);c.rect(37,22,39,25,K)
    c.rect(18,31,45,39,K)
    for x in range(19,44,6):c.poly([(x,31),(x+4,31),(x+2,35)],WH);c.poly([(x+2,39),(x+6,39),(x+4,36)],WH)
    # names, names, names: everybody in front of you has been crossed out, and you are still not next
    for i,y in enumerate((13,43,48,52,56)):
        a=19-max(0,i-1)*3;b=45+max(0,i-1)*3
        for x in range(a,b-4,9):c.rect(x,y,x+6,y+1,BD)
        if i<4:c.line(a-1,y+1,b-2,y,R)
    c.rect(41,55,55,58,'#faea9c');c.rect(43,56,49,57,K)
    # icicles from the rod, frost where the paper meets the floor
    for x,h in((11,7),(15,4),(47,5),(51,9)):
        for k in range(h):c.px(x,12+k,IC);c.px(x+1,12+k,'#6fa0f0') if k<h-2 else None
    for x,y in((3,24),(60,28),(5,42),(58,44),(3,54),(61,53)):c.line(x-2,y,x+2,y,IC);c.line(x,y-2,x,y+2,IC)
    c.rect(1,61,62,62,IC);c.rect(8,61,30,61,'#fbf7ee');return c
def formcabinet():
    c=C(64,64);S='#9aa3ad';LS='#c9ced6';BD='#474d58'
    c.rect(12,2,50,57,S);c.rect(14,58,19,62,'#2b2f36');c.rect(43,58,48,62,'#2b2f36');c.rect(6,39,56,52,LS)
    shade3(c);c.rect(15,5,47,6,LS);c.rect(15,25,47,25,'#6c7380')
    mood(c,18,35,12,'angry',col=WH,w=10,h=9,mouth=False);c.rect(24,16,26,19,K);c.rect(36,16,38,19,K)
    # the open drawer with its hanging files
    c.rect(14,28,48,38,K)
    for i,x in enumerate(range(15,46,6)):
        col=[Y,WH,'#52a84a','#f09440',WH,'#6fa0f0'][i];h=6+(i*3)%4;c.rect(x,39-h,x+4,38,col);c.rect(x+1,38-h,x+3,38-h,col)
    for x in(17,27,37):c.poly([(x,28),(x+6,28),(x+3,32)],LS)
    c.rect(22,42,40,46,WH);c.rect(24,43,36,43,K);c.rect(24,45,31,45,R);c.rect(26,49,36,50,BD);c.rect(26,48,36,48,'#fbf7ee')
    # red tape, wound round it twice and tied in a bow
    for d in(0,1,2):c.line(12,24+d,50,21+d,R);c.line(12,54+d,50,56+d,R)
    c.poly([(50,22),(59,16),(59,24)],R);c.poly([(50,23),(58,28),(53,32)],R);c.ell(50,23,2,2,'#97242c')
    for x,y in((0,6),(56,3),(1,24),(57,34),(2,56)):c.rect(x,y,x+5,y+6,WH);c.line(x+1,y+2,x+4,y+2,'#a99b8b');c.line(x+1,y+4,x+3,y+4,R)
    return c
def tubemail():
    c=C(64,64);RD='#97242c';BR='#c49a22'
    c.rect(14,18,50,46,'#7fb0d0');c.rect(6,15,14,49,RD);c.rect(50,15,58,49,RD);c.rect(3,20,6,44,BR);c.rect(58,20,61,44,BR)
    shade3(c);c.rect(16,23,48,42,WH);c.rect(16,20,44,20,'#fbf7ee');c.rect(16,44,48,45,'#4a7ea6')
    c.line(9,17,9,47,'#e8636d');c.line(53,17,53,47,'#e8636d')
    mood(c,20,36,26,'angry',col='#a8d6ff',w=9,h=8,mouth=False);c.rect(25,30,27,33,K);c.rect(37,30,39,33,K)
    c.rect(23,37,41,41,K);c.rect(26,37,28,38,WH);c.rect(35,37,37,38,WH)
    # the stamp: approved, seen from the wrong side of the glass
    c.rect(42,23,48,27,R);c.rect(43,24,47,26,'#e8636d');c.line(17,24,20,42,'#d8ccbf')
    for y,x0,x1 in((6,8,34),(10,0,20),(55,4,38),(59,0,22),(53,44,58),(9,40,54)):c.line(x0,y,x1,y,'#c9ced6');c.line(x0+3,y+1,x1-5,y+1,'#fbf7ee')
    for x,y in((52,4),(60,8),(56,57),(47,60)):c.line(x-2,y,x+2,y,Y);c.line(x,y-2,x,y+2,Y)
    return c
def paperjaws():
    c=C(64,64);BD='#474d58';OR='#f09440';D='#2b2f36'
    c.poly([(3,18),(7,3),(12,17)],OR);c.poly([(51,17),(57,1),(61,18)],OR)
    c.poly([(12,26),(51,26),(48,52),(15,52)],BD);c.rect(6,14,57,27,D)
    shade3(c);c.poly([(5,17),(7,9),(10,17)],Y);c.poly([(54,17),(57,8),(59,17)],Y)
    c.poly([(20,17),(23,0),(41,1),(43,17)],WH);c.line(26,4,38,5,'#a99b8b');c.line(26,7,38,8,'#a99b8b');c.rect(25,10,33,11,R)
    c.rect(11,16,52,22,K)
    for x in range(11,51,5):c.poly([(x,16),(x+4,16),(x+2,20)],'#c9ced6');c.poly([(x+2,22),(x+6,22),(x+4,18)],'#9aa3ad')
    mood(c,18,36,32,'angry',col=Y,w=10,h=8,mouth=False);c.rect(24,36,26,39,K);c.rect(37,36,39,39,K)
    c.rect(24,44,39,46,K);c.rect(26,44,28,45,WH);c.rect(34,44,36,45,WH);c.rect(53,24,54,25,R);c.rect(49,24,50,25,'#52a84a')
    # what is left of the last application
    for i,x in enumerate(range(14,50,3)):
        col=[WH,'#faea9c',WH,'#a8d6ff','#f6a5a8'][i%5];dx=((i*7)%5)-2;h=8+(i*5)%4
        c.line(x,50,x+dx,50+h,col);c.line(x+1,50,x+dx+1,50+h,col)
    for x,y in((3,30),(60,33),(5,44),(58,47),(7,60),(57,60)):c.line(x,y,x+2,y+3,WH);c.px(x+3,y+4,WH)
    return c
def overheads():
    c=C(64,64);S='#9aa3ad';BD='#474d58';LT='#faea9c'
    c.rect(5,34,49,56,S);c.rect(9,57,15,62,'#2b2f36');c.rect(39,57,45,62,'#2b2f36');c.rect(47,9,51,36,BD);c.rect(20,4,51,13,BD)
    shade3(c);c.poly([(23,15),(37,15),(44,31),(10,31)],LT);c.poly([(26,15),(34,15),(37,31),(17,31)],'#fbf7ee')
    c.rect(8,31,46,34,Y);c.rect(10,32,44,32,WH);c.rect(22,14,38,15,'#a8d6ff');c.ell(27,8,3,2,'#a8d6ff');c.px(26,7,WH)
    # the slide on the glass: a pie, and a very large slice of it is gone
    c.ell(27,24,5,4,'#3b6fd1');c.poly([(27,24),(33,20),(33,27)],LT)
    mood(c,12,31,39,'angry',col=WH,w=10,h=7,mouth=False);c.rect(18,42,20,45,K);c.rect(32,42,34,45,K)
    c.rect(14,49,40,54,K)
    for x in range(15,39,6):c.poly([(x,49),(x+4,49),(x+2,53)],WH)
    c.rect(44,38,47,41,R);c.rect(44,44,47,47,'#52a84a')
    # the beam goes out to the left, and the share comes back on the right
    for d in(0,1):c.line(19,6+d,1,1+d*2,Y);c.line(19,11+d,1,19+d,Y)
    c.line(17,8,2,9,LT);c.rect(53,16,63,33,WH);c.rect(53,16,63,17,R)
    c.line(55,30,61,20,R);c.line(56,30,62,20,R);c.ell(56,22,1,1,R);c.ell(60,28,1,1,R)
    for x,y in((55,42),(59,48),(54,54),(60,57)):c.ell(x,y,2,2,'#c49a22');c.px(x-1,y-1,LT)
    for x0,y0,x1,y1 in((2,26,5,28),(1,34,3,34),(55,8,60,5)):c.line(x0,y0,x1,y1,Y)
    return c
FOES.update({'ballotbox':ballotbox,'motionplane':motionplane,'feedback':feedback,'speakerslist':speakerslist,'formcabinet':formcabinet,'tubemail':tubemail,'paperjaws':paperjaws,'overheads':overheads})
# ---------------- Berggalgen (R4 part 10, 22.12.2026): the end bosses (~440), 128x128 ----------------
def sharedfridge():
    c=C(128,128);CR='#d8ccbf';IN='#a8d6ff';GO='#c49a22';ST='#c9ced6';BD='#474d58'
    c.rect(34,6,104,118,CR);c.rect(38,2,100,8,CR);c.rect(40,118,50,125,'#2b2f36');c.rect(88,118,98,125,'#2b2f36')
    c.poly([(34,50),(8,58),(8,124),(34,114)],'#f4efe6')   # the big door stands open to the left
    shade3(c)
    c.rect(34,46,104,48,BD);c.rect(38,51,100,113,K);c.rect(40,53,98,111,IN);c.rect(40,53,98,58,WH)
    for y in(72,91):c.rect(40,y,98,y+2,WH);c.rect(40,y+3,98,y+3,'#6fa0f0')
    # upper shelf: icicles for teeth, a yoghurt with a name on it, a pan, somebody's cheese
    for x in range(40,96,8):c.poly([(x,59),(x+7,59),(x+3,67)],WH)
    c.rect(44,64,52,71,'#ee7ab4');c.rect(43,62,53,64,WH);c.rect(46,67,50,68,WH)
    c.rect(62,65,78,71,'#474d58');c.rect(78,66,86,67,'#474d58');c.ell(70,64,7,2,'#f09440')
    c.poly([(88,71),(97,71),(97,63)],Y);c.px(94,69,GO);c.px(96,66,GO)
    # lower shelf: a lettuce with a view, a bottle, a box from 2011
    c.ell(49,86,7,5,'#52a84a');c.ell(47,84,3,2,'#94d26a');c.px(46,86,K);c.px(51,86,K)
    c.rect(60,80,65,90,'#2e7a3e');c.rect(61,75,64,80,'#2e7a3e');c.rect(60,84,65,87,WH)
    c.rect(72,79,93,90,'#cc9450');c.rect(72,79,93,81,'#a0703a')
    for x,h in((76,3),(81,3),(85,3),(89,3)):c.rect(x,84,x+1,84+h,K)
    # the bottom drawer hangs out like a tongue
    c.poly([(48,99),(88,99),(82,124),(44,124)],'#e8636d');c.rect(47,108,85,109,'#97242c');c.rect(62,111,68,117,WH);c.rect(63,112,67,113,R)
    # freezer door: eyes, brows of frost, notes and magnets
    eye(c,46,20,WH,16,16,False);eye(c,76,20,WH,16,16,False);c.rect(47,27,53,35,K);c.rect(77,27,83,35,K);c.rect(48,28,49,29,WH);c.rect(78,28,79,29,WH)
    for d in range(5):c.line(42,12+d,63,20+d,K);c.line(96,12+d,75,20+d,K)
    c.rect(65,32,73,43,Y);c.rect(67,35,71,35,K);c.rect(67,38,71,38,K);c.rect(68,31,70,33,R)
    c.rect(38,38,44,42,'#2db3a6');c.rect(94,37,100,43,'#ee7ab4')
    # inside of the open door: eggs and a voting card in the rack
    c.line(12,76,30,71,BD);c.line(12,100,30,94,BD)
    for x,y in((14,72),(20,70),(26,68)):c.ell(x,y,2,3,'#f6d8bc')
    c.rect(15,84,25,96,'#cc6526');c.rect(17,87,23,88,WH);c.rect(17,91,23,92,WH)
    # eleven padlocks down the right side, all of them open
    for i in range(11):
        y=8+i*10;x=108 if i%2 else 113
        c.rect(x,y+4,x+8,y+10,GO);c.rect(x,y+4,x+8,y+5,'#faea9c');c.rect(x+4,y+7,x+4,y+8,K)
        c.rect(x+1,y,x+2,y+3,ST);c.rect(x+2,y-1,x+6,y,ST);c.rect(x+7,y,x+7,y+1,ST)
    # cold air
    for x,y,w in((0,112,10),(2,48,12),(16,40,12),(0,126,30),(56,126,24),(100,123,16)):c.rect(x,y,x+w,y+1,WH)
    return c
def selfgrant():
    c=C(128,128);BD='#474d58';BL='#2c4ba6';ST='#9aa3ad';GO='#c49a22';LB='#6fa0f0'
    c.poly([(30,4),(98,4),(98,82),(30,82)],WH);c.poly([(86,4),(98,16),(86,16)],'#c9ced6')
    c.poly([(16,86),(112,86),(124,122),(4,122)],BD);c.rect(10,76,118,87,'#2b2f36');c.rect(4,74,14,89,ST);c.rect(114,74,124,89,ST)
    shade3(c)
    # the form: a letterhead, two ticked boxes for eyes, a dotted line that has been signed
    c.rect(34,8,82,13,LB);c.rect(34,16,62,17,ST);c.rect(34,20,54,21,ST)
    for x in(40,72):
        c.rect(x,30,x+17,46,K);c.rect(x+2,32,x+15,44,WH)
        for d in range(4):c.line(x+3,37+d,x+7,41+d,R);c.line(x+7,41+d,x+16,29+d,R)
    for d in range(4):c.line(36,22+d,57,28+d,K);c.line(93,22+d,72,28+d,K)
    c.rect(42,54,87,68,K)
    for x in range(43,86,7):c.poly([(x,54),(x+6,54),(x+3,60)],WH);c.poly([(x,68),(x+6,68),(x+3,63)],WH)
    for x in range(36,94,4):c.rect(x,76,x+1,76,BD)
    for a,b in(((50,75),(56,70)),((56,70),(58,76)),((58,76),(66,71)),((66,71),(68,75)),((68,75),(80,72))):c.line(*a,*b,BL);c.line(a[0],a[1]+1,b[0],b[1]+1,BL)
    # keys, pressed down by nobody
    for r,(y,x0,n) in enumerate(((92,22,11),(101,18,12),(110,14,13))):
        for i in range(n):
            x=x0+i*8-(r==2)*2;down=(i*5+r*3)%7==0
            c.ell(x+2,y+3+down,3,3,'#2b2f36');c.ell(x+2,y+2+down*2,3,2,Y if down else WH)
    c.rect(34,118,94,120,ST)
    # left arm: a paper strip with a fountain pen; right arm: the stamp that says yes
    for a,b in(((30,62),(18,56)),((18,56),(20,42)),((20,42),(10,34))):
        for d in range(4):c.line(a[0],a[1]+d,b[0],b[1]+d,WH);
        c.line(a[0],a[1]+4,b[0],b[1]+4,ST)
    c.poly([(4,8),(12,6),(16,34),(9,36)],BL);c.poly([(9,36),(16,34),(14,46)],GO);c.rect(6,17,14,19,GO);c.line(13,38,14,45,K)
    for a,b in(((98,62),(110,58)),((110,58),(108,48))):
        for d in range(4):c.line(a[0],a[1]+d,b[0],b[1]+d,WH)
        c.line(a[0],a[1]+4,b[0],b[1]+4,ST)
    c.ell(111,16,7,7,'#8a6142');c.rect(108,20,114,34,'#8a6142');c.rect(101,34,121,42,'#5e3f28');c.rect(100,43,122,47,R);c.ell(109,13,2,2,'#cc9450')
    # approvals nobody asked for, in the air
    for x,y in((0,58),(114,96),(1,96),(118,60)):c.rect(x,y,x+9,y+11,WH);c.rect(x+2,y+2,x+7,y+2,ST);c.rect(x+2,y+5,x+6,y+5,ST);c.rect(x+5,y+7,x+8,y+9,'#52a84a')
    return c
FOES.update({'sharedfridge':sharedfridge,'selfgrant':selfgrant})
# ---------------- Weinburging (R5 part 1, 22.12.2026): the new estate, where the 11 turns round ----------------
def cargobikes():
    c=C(64,64);T='#2db3a6';V='#9a6dcf';W2='#cc9450'
    def wheel(x,y,r):
        c.ell(x,y,r,r,'#474d58');c.ell(x,y,r-2,r-2,MT)
    wheel(52,52,9);wheel(35,54,7);wheel(12,54,7)
    c.rect(40,18,58,38,V);c.rect(25,14,45,38,Y);c.rect(3,20,31,49,T);c.rect(3,20,31,25,W2)     # the shield wall
    c.poly([(32,46),(48,50),(48,53),(32,50)],'#97242c');c.poly([(46,30),(49,30),(53,50),(50,50)],'#97242c');c.rect(42,28,54,31,'#2b2f36')
    shade3(c)
    for x,y,r in((52,52,5),(35,54,3),(12,54,3)):
        c.line(x-r,y,x+r,y,MD);c.line(x,y-r,x,y+r,MD);c.rect(x-1,y-1,x+1,y+1,K)
    for x,t,b,col in((7,2,20,R),(29,0,14,'#f09440'),(52,3,18,Y)):
        c.rect(x,t,x+1,b,K);c.poly([(x+2,t),(x+12,t+4),(x+2,t+8)],col)
    c.rect(28,17,42,18,'#c49a22');c.rect(48,22,55,23,'#673c92')
    mood(c,8,21,31,'angry',col=WH,w=5,h=5,my=41,mw=12)
    c.rect(9,33,10,35,K);c.rect(22,33,23,35,K)
    c.rect(6,44,14,47,WH);c.line(7,45,12,45,K);return c      # the number plate nobody asked for
def perfecthedge():
    c=C(64,64);G='#3d6b34';G2='#5a8a44';D='#2e4a2b'
    c.poly([(4,18),(12,11),(61,11),(61,54),(53,61),(4,61)],D);c.rect(4,18,53,61,G);c.poly([(4,18),(12,11),(61,11),(53,18)],G2)
    shade3(c)
    import random;rr=random.Random(11)
    for i in range(120):
        x,y=rr.randrange(6,50),rr.randrange(21,58);col=(G2,D,'#52803e')[i%3];c.px(x,y,col);c.px(x+1,y,col);c.px(x+(i%2),y+1,col)
    for i in range(26):
        x,y=rr.randrange(12,55),rr.randrange(13,17);c.px(x,y,'#94d26a');c.px(x+1,y,'#94d26a')
    c.rect(11,3,50,11,K);c.rect(12,4,49,10,Y);c.rect(12,9,49,10,'#c49a22');c.rect(25,5,36,8,'#94d26a');c.rect(29,5,31,8,WH);c.line(27,5,27,8,K);c.line(34,5,34,8,K)   # dead level
    for x,y,x1,y1 in((13,26,22,34),(34,26,43,34)):c.rect(x-1,y-1,x1+1,y1+1,D)
    mood(c,15,36,27,'angry',col=WH,w=6,h=6,my=43,mw=18);c.rect(15,29,17,32,K);c.rect(36,29,38,32,K)
    c.line(19,46,37,46,D)
    for d in(0,1,2):c.line(1,38+d,12,50+d,MT if d<2 else MD);c.line(1,50+d,12,38+d,MT if d<2 else MD)
    c.ell(14,53,3,3,R);c.ell(14,36,3,3,R);c.px(14,53,D);c.px(14,36,D)   # its own shears
    c.rect(44,50,53,56,WH);c.line(46,52,51,52,K);c.line(46,54,49,54,K);return c
def weedburner():
    c=C(64,64);BO='#c8323b'
    c.rect(56,6,58,56,MD);c.rect(48,6,58,8,MD);c.rect(30,57,60,60,MD);c.ell(56,57,6,6,'#2b2f36');c.ell(56,57,2,2,MT)
    c.rect(26,16,51,56,BO);c.ell(38,16,12,6,BO);c.rect(33,5,44,10,MT);c.rect(36,2,41,5,MD)
    c.poly([(26,46),(16,52),(16,55),(27,50)],'#2b2f36');c.poly([(14,53),(18,53),(14,26),(11,26)],MT);c.rect(9,20,17,27,'#b58a62')
    shade3(c)
    for pts,col in((((1,3),(6,10),(9,0),(14,9),(20,2),(22,13),(17,21),(8,21),(2,14)),'#cc6526'),(((5,10),(10,5),(14,11),(18,8),(18,15),(15,20),(9,20),(5,15)),'#f09440'),(((9,13),(12,10),(15,14),(14,19),(10,19)),'#faea9c')):c.poly(pts,col)
    mood(c,29,43,23,'angry',col=WH,w=5,h=5,my=36,mw=12);c.rect(30,25,31,27,K);c.rect(44,25,45,27,K)
    c.poly([(38,40),(47,53),(29,53)],K);c.poly([(38,42),(45,52),(31,52)],Y);c.rect(38,45,39,48,K);c.rect(38,50,39,50,K)
    for x,y in((4,58),(11,60),(20,59)):c.line(x,y,x-1,y-5,'#3d6b34');c.line(x+1,y,x+3,y-4,'#52a84a')   # the weeds are fine
    c.rect(2,61,24,62,'#a99b8b');return c
def solargnome():
    c=C(64,64);B='#3b6fd1';H='#c8323b';S='#2c4ba6'
    c.rect(16,38,48,56,B);c.ell(12,44,6,6,B);c.ell(52,44,6,6,B);c.rect(17,56,29,61,'#5e3f28');c.rect(35,56,47,61,'#5e3f28');c.rect(16,50,48,53,'#3e2a1f')
    c.ell(32,30,14,9,SK);c.poly([(35,0),(50,25),(15,25)],H)
    c.poly([(16,32),(48,32),(42,47),(32,55),(22,47)],WH);c.poly([(33,6),(45,22),(26,22)],S)
    c.rect(3,40,13,56,Y);c.rect(2,38,14,40,'#2b2f36');c.rect(3,56,13,58,'#2b2f36')
    shade3(c)
    for y in(12,17):c.line(29,y,41,y,'#6fa0f0')
    c.line(34,7,34,22,'#6fa0f0');c.line(39,14,39,22,'#6fa0f0')            # a solar panel where the bobble should be
    for x in(23,36):c.ell(x+2,30,4,3,'#faea9c');c.rect(x+1,29,x+3,31,Y);c.px(x+2,30,K)
    c.line(19,25,28,27,K);c.line(45,25,36,27,K);c.ell(32,34,3,2,'#c4926a');c.rect(27,40,37,41,K)
    c.rect(29,49,35,54,Y);c.rect(31,51,33,52,'#3e2a1f')
    c.rect(6,43,10,53,'#fbf7ee');c.line(8,42,8,54,'#faea9c')
    for x,y in((8,6),(55,8),(59,26),(3,22)):c.line(x,y,x-3,y+4,'#faea9c');c.line(x-3,y+4,x+1,y+5,'#faea9c');c.line(x+1,y+5,x-2,y+10,'#faea9c')
    return c
FOES.update({'cargobikes':cargobikes,'perfecthedge':perfecthedge,'weedburner':weedburner,'solargnome':solargnome})
# ---------------- Weinburging (R5 part 2, 22.12.2026): the two faction areas and their leaders ----------------
def ridemower():
    c=C(64,64);G='#94d26a'
    c.rect(4,26,36,46,R);c.poly([(4,26),(10,20),(34,20),(36,26)],R);c.rect(34,36,58,48,R)
    c.rect(42,18,56,24,'#474d58');c.rect(52,20,60,38,'#474d58');c.rect(20,48,46,54,Y)
    c.ell(14,53,8,8,'#2b2f36');c.ell(49,50,11,11,'#2b2f36')
    shade3(c)
    c.line(35,22,40,10,MT);c.line(36,22,41,10,MT);c.line(34,9,47,12,K);c.line(34,10,47,13,K)
    for x,y,r in((14,53,3),(49,50,4)):c.ell(x,y,r,r,Y);c.px(x,y,K)
    for k in range(4):c.rect([42,54,48,48][k],[49,49,42,57][k],[44,56,50,50][k],[51,51,44,59][k],'#474d58')
    mood(c,9,23,28,'angry',col=WH,w=6,h=6,mouth=False);c.rect(9,31,11,33,K);c.rect(23,31,25,33,K)
    c.rect(7,38,32,43,K)
    for x in range(8,32,5):c.rect(x,38,x+2,40,MT);c.rect(x+2,42,x+4,43,MT)
    c.rect(40,38,50,43,WH);c.line(42,40,48,40,K);c.line(42,42,46,42,K)                      # the number plate: it is registered
    for x,y in((26,57),(31,60),(36,57),(29,62),(40,61),(2,49),(22,60)):c.line(x,y,x+2,y-2,G)
    return c
def adletterbox():
    c=C(64,64);S='#aeb6c0'
    c.rect(27,42,36,60,'#6c7380');c.rect(18,59,45,62,'#6c7380');c.rect(8,12,56,43,S);c.poly([(5,13),(14,3),(50,3),(59,13)],'#6c7380')
    shade3(c)
    c.rect(43,33,53,40,WH);c.rect(45,35,46,38,K);c.rect(49,35,51,35,K);c.rect(49,37,51,37,K);c.rect(51,35,51,38,K)
    mood(c,18,38,16,'angry',col=WH,w=8,h=7,mouth=False);c.rect(19,19,21,22,K);c.rect(39,19,41,22,K)
    c.rect(12,26,52,32,K)
    for x in range(14,50,8):c.poly([(x,26),(x+4,26),(x+2,30)],WH);c.poly([(x+4,32),(x+8,32),(x+6,29)],WH)
    c.poly([(0,25),(15,27),(15,33),(0,35)],WH);c.line(1,28,13,29,'#ee7ab4');c.line(1,31,11,31,'#9a6dcf');c.line(1,33,8,32,'#3b6fd1')   # a brochure, half eaten
    c.rect(12,35,37,40,Y);c.line(15,37,34,37,K);c.line(15,39,29,39,R)
    for x,y,a in((3,46,'#f4efe6'),(13,52,'#f9c2dc'),(48,52,'#f4efe6'),(55,47,'#a8d6ff')):c.poly([(x,y),(x+6,y-2),(x+7,y+4),(x+1,y+5)],a);c.line(x+2,y+2,x+5,y+1,MD)
    return c
def gasbarbecue():
    c=C(64,64);D='#34373c';F='#f09440'
    c.poly([(8,24),(12,5),(52,5),(56,24)],D);c.rect(6,30,58,45,'#474d58');c.rect(0,32,6,36,'#8a6142');c.rect(58,32,63,36,'#8a6142')
    c.rect(18,47,31,60,R);c.rect(35,47,46,60,'#3b6fd1');c.rect(22,45,27,47,MT);c.rect(38,45,43,47,MT)
    shade3(c)
    c.line(10,46,7,62,MD);c.line(11,46,8,62,MD);c.line(53,46,56,62,MD);c.line(54,46,57,62,MD)
    for x in range(8,56,8):c.poly([(x,30),(x+4,19+(x//8)%3*2),(x+8,30)],F);c.poly([(x+2,30),(x+4,24),(x+6,30)],Y)
    for x in(12,27,42):c.rect(x,27,x+11,30,'#8a3d16');c.line(x+1,27,x+9,27,'#cc6526');c.px(x+3,28,K);c.px(x+7,28,K)
    mood(c,18,40,10,'angry',col='#faea9c',w=7,h=6,mouth=False);c.rect(20,12,22,15,R);c.rect(42,12,44,15,R)
    for i,x in enumerate(range(11,56,8)):c.ell(x,38,2,2,K);c.px(x,36,WH);c.px(x,43,'#94d26a' if i==2 else R)
    c.rect(22,51,28,55,Y);c.px(25,53,K);return c
def waterfeature():
    c=C(64,64);W1='#a8d6ff';W2='#bdf2e6';GR='#6c7380'
    c.rect(3,49,60,60,'#9aa3ad');c.ell(32,31,22,20,GR)
    shade3(c)
    for x,y in((20,20),(27,15),(43,20),(49,30),(46,41),(17,40),(24,46),(36,47),(14,30),(38,13)):c.rect(x,y,x+1,y,MT);c.px(x+1,y+1,'#474d58')
    c.rect(30,3,33,12,W1);c.rect(31,2,32,11,W2)
    for s in(-1,1):
        for a,b in(((32,4),(32+s*9,2)),((32+s*9,2),(32+s*17,10)),((32+s*17,10),(32+s*24,24)),((32+s*24,24),(32+s*25,48))):c.line(*a,*b,W1);c.line(a[0]-s,a[1]+1,b[0]-s,b[1]+1,W2)
    c.rect(5,49,58,51,W1);c.rect(9,50,26,50,W2);c.rect(36,50,52,50,W2)
    mood(c,20,37,25,'angry',col=WH,w=7,h=7,mouth=False);c.rect(20,28,22,31,'#2c4ba6');c.rect(37,28,39,31,'#2c4ba6');c.rect(24,39,40,40,K);c.rect(22,41,23,42,K);c.rect(41,41,42,42,K)
    for x in(8,16,24,40):c.poly([(x,60),(x+4,60),(x+2,63)],W2)                                # icicles under the basin
    c.rect(48,52,50,62,R);c.rect(54,52,56,62,R);c.ell(52,48,6,6,Y);c.ell(52,48,3,3,WH);c.rect(52,46,52,50,R)
    for x,y in((3,8),(59,6),(2,24),(61,22),(10,16)):c.rect(x-1,y,x+1,y,W2);c.rect(x,y-1,x,y+1,W2)
    return c
def cutoutfamily():
    c=C(64,64);CB='#cc9450';S='#f6d8bc'
    c.rect(3,59,60,62,CB);c.poly([(54,60),(62,34),(62,60)],'#a0703a')
    def fig(x,y,w,top,hair,longh=False):
        c.rect(x-w-1,y+12,x+w+1,59,WH);c.ell(x,y+4,9,10,WH);c.rect(x-w,y+13,x+w,59,top);c.ell(x,y+5,7,8,S);c.ell(x,y-1,8,4,hair)
        if longh:c.rect(x-8,y-1,x-6,y+13,hair);c.rect(x+6,y-1,x+8,y+13,hair)
    fig(15,8,9,'#3b6fd1','#5e3f28');fig(47,8,9,'#ee7ab4',Y,True);fig(31,24,7,Y,'#8a6142')
    # flat print: no shading, only a printed gleam, so that they stay cardboard
    c.noshade=set(v for r in c.g for v in r if v)
    shade3(c)
    for x,y in((15,8),(47,8),(31,24)):
        for d in(-4,3):c.rect(x+d,y+4,x+d+1,y+6,K)
        c.rect(x-4,y+9,x+4,y+11,WH);c.line(x-5,y+8,x+5,y+8,K);c.px(x-5,y+7,K);c.px(x+5,y+7,K);c.line(x,y+9,x,y+11,MT)
    c.line(26,24,40,12,WH);c.line(4,34,12,24,'#a8d6ff');c.line(5,36,14,25,'#a8d6ff')
    c.rect(36,44,57,54,WH);c.line(39,47,54,47,R);c.line(39,49,54,49,R);c.line(39,52,48,52,MD)   # the price of the kitchen behind them
    c.poly([(8,59),(12,52),(16,59)],CB);c.line(9,58,12,53,'#8a6142');return c
def balloonarch():
    c=C(64,64);P='#9a6dcf';PK='#ee7ab4';W0='#f4efe6'
    pts=((8,54),(7,43),(8,31),(13,20),(22,12),(33,9),(44,12),(52,20),(56,31),(57,43),(56,54));cs=(P,Y,W0,PK)
    for i,(x,y) in enumerate(pts):c.ell(x,y,7,7,cs[i%4])
    for i,(x,y) in enumerate(((15,48),(15,37),(18,27),(26,19),(40,19),(48,27),(50,37),(50,48))):c.ell(x,y,4,4,cs[(i+2)%4])
    c.rect(17,33,48,47,WH)
    shade3(c)
    for i,(x,y) in enumerate(pts):c.rect(x-4,y-4,x-3,y-2,WH)
    c.line(21,36,44,36,R);c.line(21,37,44,37,R);c.rect(21,40,25,44,'#94d26a');c.rect(28,42,32,44,'#94d26a');c.rect(35,41,39,44,Y);c.rect(42,39,45,44,R)   # this month's sales target
    mood(c,26,37,6,'angry',w=4,h=5,my=15,mw=8)
    for x in(6,54):c.line(x,60,x-3,63,K);c.line(x+4,60,x+6,63,K)
    c.line(14,57,20,62,PK);c.line(50,57,45,62,P);return c
def wallbox():
    c=C(64,64);D='#2b2f36'
    c.rect(26,4,58,46,WH);c.rect(33,47,39,60,MD);c.rect(47,47,53,60,MD);c.rect(29,59,57,62,'#6c7380')
    c.poly([(3,21),(20,21),(18,36),(5,36)],'#474d58')
    shade3(c)
    for a,b in(((28,42),(24,54)),((24,54),(14,58)),((14,58),(6,52)),((6,52),(9,37))):
        for d in(0,1,2):c.line(a[0]+d,a[1],b[0]+d,b[1],D)
    c.rect(5,14,8,21,MT);c.rect(14,14,17,21,MT);c.rect(6,25,9,28,R);c.rect(13,25,16,28,R);c.px(6,25,WH);c.px(13,25,WH);c.line(4,23,9,25,K);c.line(18,23,13,25,K);c.line(7,32,15,32,WH)
    c.rect(30,9,54,21,'#1b2550');c.rect(33,12,38,18,'#94d26a');c.rect(46,12,51,18,'#94d26a');c.line(32,10,39,13,K);c.line(52,10,45,13,K);c.rect(34,14,35,17,K);c.rect(47,14,48,17,K)
    c.poly([(45,24),(34,35),(41,35),(37,44),(50,32),(43,32),(48,24)],Y)
    c.rect(52,25,55,28,R)
    for x0,y0,x1,y1 in((2,10,5,4),(5,4,9,9),(9,9,12,2),(12,2,17,8),(20,14,24,10)):c.line(x0,y0,x1,y1,Y);c.line(x0+1,y0,x1+1,y1,'#faea9c')
    c.rect(26,49,31,55,WH);c.line(27,51,30,51,R);c.line(27,53,29,53,MD);return c
def heatpump():
    c=C(64,64);IC='#a8d6ff';I2='#bdf2e6'
    c.rect(4,10,60,55,'#f4efe6');c.rect(9,56,17,61,'#474d58');c.rect(46,56,54,61,'#474d58')
    shade3(c)
    c.ell(24,33,18,18,'#6c7380');c.ell(24,33,16,16,'#262a30')
    for pts in(((24,33),(17,19),(29,18)),((24,33),(39,33),(36,43)),((24,33),(14,45),(9,36))):c.poly(list(pts),MD);c.line(*pts[0],*pts[1],MT)
    c.ell(24,33,3,3,MT)
    for y in(23,43):c.line(11,y,37,y,'#474d58')
    mood(c,14,29,26,'angry',col=IC,w=6,h=6,mouth=False);c.rect(16,28,17,31,'#2c4ba6');c.rect(31,28,32,31,'#2c4ba6')
    c.rect(17,40,31,43,K)
    for x in(18,23,28):c.rect(x,40,x+1,41,WH)
    for y in(15,18,21,24):c.line(45,y,56,y,MD)
    c.poly([(43,28),(59,28),(59,44),(51,48),(43,44)],Y);c.ell(51,31,1,1,K);c.line(46,35,56,35,R);c.line(46,36,56,36,R);c.line(46,39,55,39,K);c.line(46,41,53,41,K)   # an introductory offer
    for x in range(5,60,6):c.poly([(x,55),(x+4,55),(x+2,59+x%3)],I2)
    for x in range(8,44,7):c.rect(x,9,x+4,10,WH)
    for a,b in(((2,20),(0,26)),((3,32),(0,36)),((2,44),(0,50))):c.line(*a,*b,IC)
    for x,y in((8,4),(20,5),(33,3),(56,5),(61,25)):c.rect(x-1,y,x+1,y,IC);c.rect(x,y-1,x,y+1,I2)
    return c
def roswitha():
    c=C(128,128);G='#5a8a44';GD='#3d6b34';H='#c9ced6'
    bigman(c,G,'#5e3f28',H,skin='#e8b48c',shoes=GD)
    for x,y in((44,16),(52,9),(64,6),(76,9),(84,16),(42,26),(86,26)):c.ell(x,y,7,7,H)
    c.rect(18,54,31,86,'#f4efe6');c.rect(97,54,110,86,'#f4efe6');c.poly([(52,52),(64,66),(76,52)],'#f4efe6')
    c.rect(106,30,111,92,Y);c.poly([(106,30),(111,32),(126,10),(121,7)],Y)
    c.rect(14,88,20,108,R);c.rect(29,88,35,108,R)
    shade3(c)
    for y in(62,72,82):c.line(33,y,95,y,GD);c.line(33,y+1,95,y+1,GD)
    for x in(44,84):c.line(x,54,x,91,GD)
    c.rect(63,66,65,91,Y);c.rect(76,58,90,66,WH);c.line(78,61,88,61,K);c.line(78,64,85,64,R)      # a badge: she made it herself
    for x0,x1 in((18,8),(31,41)):
        for d in(0,1,2,3):c.line(x0+d-1,90,x1+d-1,34,'#c9ced6' if d<2 else '#9aa3ad')
    c.ell(25,88,3,3,K)
    for y in range(38,90,8):c.rect(106,y,108,y,K)
    c.line(113,26,115,27,K);c.line(118,18,120,19,K)
    bigface(c,'angry',skin='#e8b48c')
    for x in(48,67):c.rect(x,32,x+12,33,'#97242c');c.rect(x,33,x+1,36,'#97242c');c.rect(x+11,33,x+12,36,'#97242c')   # half-moon glasses, for reading rules aloud
    c.rect(57,43,71,44,R);c.px(56,45,R);c.px(72,45,R);return c
def torsten():
    c=C(128,128);SU='#3b6fd1';S='#f6d8bc'
    bigman(c,SU,'#2c4ba6','#a0703a',skin=S,shoes='#8a6142');c.ell(64,12,25,13,'#e9ecef');c.rect(36,14,92,19,'#e9ecef');c.rect(60,0,68,14,'#e9ecef')
    c.poly([(52,52),(64,76),(76,52)],WH);c.ell(112,22,14,18,'#9a6dcf');c.poly([(108,42),(116,42),(112,37)],'#9a6dcf')
    c.poly([(0,58),(26,54),(28,92),(3,96)],WH)
    shade3(c)
    c.poly([(61,54),(67,54),(69,74),(64,80),(59,74)],'#f09440');c.line(51,53,58,74,'#2c4ba6');c.line(77,53,70,74,'#2c4ba6')
    c.line(112,42,106,66,K);c.line(106,66,104,88,K);c.ell(106,14,3,4,'#cdb2f0')
    c.poly([(4,62),(23,59),(24,75),(5,78)],'#94d26a');c.rect(9,66,18,74,WH);c.poly([(7,67),(14,61),(20,66)],R);c.line(6,83,22,81,R);c.line(6,86,18,84,MD);c.line(6,89,20,87,MD)
    c.rect(80,62,90,67,WH);c.line(82,64,88,64,'#f09440')
    for x in(38,46,54,74,82,88):c.px(x,10,WH)
    bigface(c,'smug',skin=S);c.rect(54,40,74,45,WH);c.line(53,39,75,39,K);c.line(55,46,73,46,K)
    for x in(58,62,66,70):c.line(x,40,x,45,MT)
    c.line(76,40,78,38,WH);return c
FOES.update({'ridemower':ridemower,'adletterbox':adletterbox,'gasbarbecue':gasbarbecue,'waterfeature':waterfeature,'cutoutfamily':cutoutfamily,'balloonarch':balloonarch,'wallbox':wallbox,'heatpump':heatpump,'roswitha':roswitha,'torsten':torsten})
# ---------------- Weinburging (R5 part 3, 22.12.2026): the factions' second areas, The Bin Shed and Phase Two ----------------
def numberedbin():
    c=C(64,64);G='#2e7a3e';G2='#52a84a'
    c.poly([(9,22),(54,22),(49,60),(15,60)],G);c.poly([(3,16),(46,3),(57,12),(9,24)],G2);c.rect(53,15,61,20,'#474d58');c.ell(47,56,7,7,'#2b2f36')
    shade3(c)
    c.rect(12,23,53,29,K)
    for x in range(14,50,7):c.poly([(x,23),(x+4,23),(x+2,27)],WH);c.poly([(x+3,30),(x+7,30),(x+5,27)],WH)
    c.ell(47,56,3,3,MT);c.px(47,56,K);c.line(14,18,42,9,'#94d26a')
    mood(c,18,36,34,'angry',col=WH,w=7,h=7,mouth=False);c.rect(18,37,20,40,K);c.rect(36,37,38,40,K)
    c.rect(21,45,39,57,WH);c.rect(24,47,25,55,K);c.rect(23,48,23,48,K);c.rect(29,47,35,48,K);c.rect(34,49,35,51,K);c.rect(29,51,35,52,K);c.rect(29,53,30,55,K);c.rect(29,54,35,55,K)   # number 12, in the approved typeface
    c.rect(6,28,13,35,Y);c.line(7,27,7,24,MT);c.line(12,27,12,24,MT);c.line(7,24,12,24,MT);c.rect(9,30,10,33,K)
    c.poly([(30,10),(34,1),(41,2),(38,9)],'#e8c088');c.line(35,3,38,4,'#a0703a');return c
def cardstack():
    c=C(64,64);A='#cc9450';B='#a0703a';T='#e8c088'
    c.rect(4,38,58,61,A);c.rect(9,17,51,37,B);c.rect(17,3,42,16,A)
    c.poly([(51,17),(62,8),(63,16),(52,25)],A);c.poly([(4,38),(-1,29),(8,31),(14,38)],B);c.poly([(17,3),(9,-1),(8,6),(17,9)],B)
    shade3(c)
    c.rect(28,38,34,61,T);c.rect(27,3,31,16,T);c.line(4,45,27,45,'#6e4a24');c.line(35,45,58,45,'#6e4a24')
    mood(c,17,35,22,'angry',col=WH,w=7,h=6,mouth=False);c.rect(17,24,19,27,K);c.rect(35,24,37,27,K)
    c.rect(19,32,42,35,K)
    for x in(21,28,35):c.rect(x,32,x+2,33,T)
    c.rect(39,48,55,58,WH);c.line(41,50,53,50,K);c.line(41,52,50,52,MD);c.rect(41,54,53,56,K)
    for x in range(42,53,3):c.rect(x,54,x,56,WH)
    c.line(12,49,12,57,K);c.line(8,53,12,49,K);c.line(16,53,12,49,K);c.line(20,49,20,57,K);c.line(16,53,20,49,K);c.line(24,53,20,49,K)   # this side up, every side
    c.rect(33,7,40,12,WH);c.line(34,9,39,9,R);c.line(34,11,37,11,MD)
    for x,y in((58,30),(2,25),(60,35)):c.ell(x,y,1,1,WH)
    return c
def ebikebattery():
    c=C(64,64);D='#34373c';F='#f09440'
    c.poly([(5,40),(59,40),(53,62),(11,62)],'#3b6fd1');c.poly([(17,9),(47,9),(51,24),(48,44),(16,44),(13,24)],D);c.rect(23,3,41,9,'#6c7380')
    shade3(c)
    for x,y,h in((2,38,18),(10,14,13),(52,38,21),(47,12,12),(57,30,10)):
        c.poly([(x-1,y),(x+1,y-h//2),(x+4,y-h),(x+7,y-h//2),(x+9,y)],F);c.poly([(x+2,y),(x+4,y-h//2),(x+6,y)],Y)
    c.rect(27,0,29,3,MT);c.rect(35,0,37,3,MT)
    mood(c,19,37,17,'angry',col=Y,w=7,h=7,mouth=False);c.rect(20,20,22,23,K);c.rect(38,20,40,23,K);c.line(17,13,26,17,F);c.line(46,13,37,17,F)
    c.poly([(21,28),(43,28),(39,33),(25,33)],F);c.line(25,30,39,30,Y)
    for i,x in enumerate(range(20,43,6)):c.rect(x,36,x+4,39,R if i==0 else '#6c7380')
    for x,h in((9,5),(17,7),(28,4),(38,7),(48,5)):c.poly([(x-3,43),(x-1,43-h),(x+6,42-h),(x+8,43)],WH);c.line(x,42-h+2,x+4,42-h+2,MD)
    c.rect(22,47,42,58,WH);c.line(25,49,39,49,K);c.line(25,52,39,52,MD);c.line(25,55,35,55,MD)
    for x,y in((8,5),(55,4),(60,12)):c.ell(x,y,2,2,'#6c7380');c.px(x-1,y-1,MT)
    return c
def bincalendar():
    c=C(64,64);I='#a8d6ff';I2='#bdf2e6';P='#f4efe6'
    c.rect(8,8,56,57,P);c.rect(8,8,56,19,'#3b6fd1');c.poly([(48,57),(57,48),(60,60)],'#d8ccbf')
    shade3(c)
    c.rect(30,0,33,5,MT);c.line(31,5,20,8,MD);c.line(32,5,43,8,MD)
    for x in(14,24,40,50):c.rect(x,5,x+1,11,MT)
    for x0,y0,x1,y1 in((20,12,20,16),(17,16,20,16),(24,12,24,16),(24,12,27,12),(27,12,27,16),(24,14,27,14),(31,12,31,16),(31,12,35,16),(35,12,35,16)):c.line(x0,y0,x1,y1,WH)   # JAN, in every month
    c.line(8,20,56,20,I);
    for x in range(10,55,5):c.poly([(x,20),(x+3,20),(x+1,23+(x*7)%4)],I)
    mood(c,18,38,27,'angry',w=7,h=6,mouth=False);c.rect(19,28,20,29,I);c.rect(39,28,40,29,I);c.rect(24,37,39,38,K);c.px(23,39,K);c.px(40,39,K)
    cs=['#52a84a','#d8ccbf','#f2c14e','#3b6fd1','#d8ccbf','#8a6142']
    for i in range(12):
        x=13+(i%6)*7;y=42+(i//6)*7;c.rect(x,y,x+4,y+4,cs[(i*5)%6]);c.rect(x,y,x+4,y,MD)
    c.line(39,48,46,54,R);c.line(39,49,46,55,R);c.line(46,48,39,54,R);c.line(46,49,39,55,R)
    for x in(10,20,31,43):c.poly([(x,58),(x+4,58),(x+2,63)],I2)
    for x,y in((3,12),(61,24),(3,40),(60,42),(5,58)):c.rect(x-1,y,x+1,y,I);c.rect(x,y-1,x,y+1,I2)
    return c
def wheelbarrow():
    c=C(64,64);G='#52a84a';W2='#a0703a'
    c.poly([(3,20),(51,20),(41,43),(14,43)],G);c.line(38,42,61,26,W2);c.line(38,43,61,27,W2);c.line(38,44,61,28,W2);c.rect(56,23,63,28,'#2b2f36')
    for d in(0,1,2):c.line(38+d,43,45+d,58,MD);c.line(18+d,43,13+d,52,MD)
    c.rect(41,57,51,60,MD);c.ell(13,52,9,9,'#2b2f36')
    for x,y in((9,12),(21,9),(33,12),(15,4),(27,2)):c.rect(x,y,x+11,y+7,'#c8323b')
    shade3(c);c.ell(13,52,4,4,MT);c.ell(13,52,1,1,K)
    c.rect(3,20,51,21,'#94d26a')
    mood(c,14,31,26,'angry',col=WH,w=7,h=6,mouth=False);c.rect(14,28,16,31,K);c.rect(31,28,33,31,K)
    c.rect(18,36,36,40,K);c.rect(20,36,24,38,WH);c.rect(30,36,33,38,WH)
    for x,y in((9,12),(21,9),(33,12),(15,4),(27,2)):c.line(x,y+7,x+11,y+7,'#5c1a24');c.line(x+11,y,x+11,y+7,'#5c1a24');c.line(x,y,x+10,y,'#e8636d')
    for y,l in((36,8),(44,10),(51,7)):c.line(63-l,y,63,y,MT)
    c.line(24,61,34,61,'#d8ccbf');c.line(28,58,33,58,'#d8ccbf');c.ell(38,62,1,1,'#d8ccbf');return c
def sitemixer():
    c=C(64,64);O='#f09440';I='#474d58'
    for d in(0,1,2):c.line(33+d,42,24+d,59,I);c.line(40+d,42,52+d,59,I)
    c.rect(20,58,58,61,I);c.rect(48,24,58,40,'#6c7380')
    c.poly([(6,14),(22,6),(42,10),(51,22),(50,36),(38,46),(18,42)],O);c.ell(54,54,7,7,'#2b2f36')
    shade3(c);c.poly([(4,13),(12,11),(21,41),(13,43)],'#262a30');c.poly([(10,31),(17,30),(20,40),(13,42)],MT)
    c.line(4,13,12,11,WH);c.ell(54,54,3,3,Y)
    for a,b in(((27,8),(33,44)),((41,11),(46,40))):c.line(*a,*b,'#cc6526')
    for x,y,s in((9,46,2),(5,52,3),(12,57,2),(2,60,1),(17,49,1)):c.ell(x,y,s,s,MT);c.px(x-1,y-1,WH)
    mood(c,23,37,18,'angry',col=WH,w=7,h=7,mouth=False);c.rect(23,21,25,24,K);c.rect(37,21,39,24,K);c.rect(25,31,40,34,K)
    for x in(27,32,37):c.rect(x,31,x+1,32,WH)
    c.rect(51,27,55,30,R);c.rect(51,33,55,36,'#94d26a')
    for a,b in(((14,4),(20,1)),((30,2),(38,3)),((48,8),(54,14))):c.line(*a,*b,MT)
    return c
def cabledrum():
    c=C(64,64);A='#cc9450';D='#2b2f36'
    c.ell(37,36,25,25,A);shade3(c);c.ell(37,36,18,18,D);c.ell(37,36,16,16,'#474d58');c.ell(37,36,14,14,D);c.ell(37,36,12,12,'#a0703a')
    for a,b in(((37,12),(37,17)),((37,55),(37,60)),((13,36),(18,36)),((56,36),(61,36)),((20,19),(23,22)),((51,50),(54,53)),((20,53),(23,50)),((51,22),(54,19))):c.line(*a,*b,'#6e4a24');c.rect(a[0],a[1],a[0]+1,a[1]+1,MT)
    mood(c,29,40,32,'angry',col=WH,w=6,h=6,mouth=False);c.rect(29,34,31,37,K);c.rect(40,34,42,37,K);c.rect(32,42,43,43,K)
    for d in(0,1,2,3):c.line(22,51+d,8,56+d,D);c.line(5+d,57,3+d,42,D);c.line(3+d,42,9+d,28,D)
    c.rect(4,16,17,28,'#f09440');c.rect(6,10,8,16,MT);c.rect(13,10,15,16,MT);c.rect(6,20,8,22,K);c.rect(13,20,15,22,K);c.line(4,18,9,20,K);c.line(17,18,12,20,K);c.line(7,25,14,25,K)
    for x0,y0,x1,y1 in((1,7,5,3),(5,3,9,7),(9,7,13,2),(13,2,18,6),(20,12,24,8),(1,14,0,19)):c.line(x0,y0,x1,y1,Y);c.line(x0+1,y0,x1+1,y1,'#faea9c')
    c.poly([(50,3),(61,3),(55,13)],Y);c.rect(55,6,56,9,K);c.px(55,11,K);return c
def damppatch():
    c=C(64,64);D='#4a7ea6';L='#7fb0d0';DK='#1f3a52';I='#bdf2e6'
    c.rect(3,5,60,56,'#f4efe6');c.rect(3,52,60,57,'#9aa3ad');c.poly([(60,5),(48,5),(60,15)],'#cc9450')
    shade3(c)
    for x,y in((6,10),(48,46),(8,47),(50,20)):c.line(x,y,x+6,y,'#d8ccbf');c.line(x+3,y+3,x+8,y+3,'#d8ccbf')
    for x,y in((46,8),(50,12)):c.line(x+4,y,x+9,y+2,'#a0703a')
    for x,y,rx,ry in((31,29,22,18),(47,17,6,6),(11,42,6,5),(51,38,5,6),(14,14,5,4)):c.ell(x,y,rx,ry,L)
    for x,y,rx,ry in((32,30,18,15),(48,18,3,3),(12,42,3,2),(20,22,8,7)):c.ell(x,y,rx,ry,D)
    c.ell(33,33,12,9,'#2f5a7a')
    mood(c,20,36,21,'angry',col=WH,w=8,h=8,mouth=False);c.rect(21,24,24,28,DK);c.rect(37,24,40,28,DK)
    c.rect(24,36,42,39,DK);c.rect(27,36,29,37,I);c.rect(36,36,38,37,I)
    for x,l in((18,8),(26,12),(36,9),(44,13)):c.line(x,44,x,44+l,D);c.line(x+1,44,x+1,43+l,L);c.ell(x,45+l,1,1,I)
    c.rect(6,58,46,60,L);c.line(12,58,30,58,I)
    c.rect(50,26,58,34,WH);c.line(51,28,57,28,R);c.line(51,30,57,30,MD);c.line(51,32,55,32,MD)      # the builder's note: "cosmetic"
    for x,y in((1,20),(62,24),(1,36),(30,2),(62,48)):c.rect(x-1,y,x+1,y,'#a8d6ff');c.rect(x,y-1,x,y+1,I)
    return c
FOES.update({'numberedbin':numberedbin,'cardstack':cardstack,'ebikebattery':ebikebattery,'bincalendar':bincalendar,'wheelbarrow':wheelbarrow,'sitemixer':sitemixer,'cabledrum':cabledrum,'damppatch':damppatch})
# ---------------- Weinburging (R5 part 5, 22.12.2026): the grounds you fight on against the beaten faction ----------------
def trampoline():
    c=C(64,64);B='#3b6fd1';ST='#9aa3ad'
    for x in(8,24,42,56):c.rect(x-1,46,x+1,61,'#474d58');c.rect(x-3,60,x+4,62,'#474d58')
    c.ell(32,42,29,11,B)
    for x in(4,20,43,59):c.rect(x,5,x+1,38,ST)
    shade3(c);c.ell(32,40,23,7,'#262a30')
    for x in range(6,58,6):c.line(x,8,x+6,16,MT);c.line(x+6,8,x,16,MT);c.line(x,16,x+6,24,MT);c.line(x+6,16,x,24,MT)
    c.rect(3,5,61,7,'#f09440');c.rect(4,3,5,4,R);c.rect(20,3,21,4,R);c.rect(43,3,44,4,R);c.rect(59,3,60,4,R)
    for x in range(8,58,7):c.line(x,36+(abs(x-32)//8),x+1,33+(abs(x-32)//8),WH)
    mood(c,18,37,20,'angry',col=WH,w=9,h=8,mouth=False);c.rect(19,23,21,26,K);c.rect(38,23,40,26,K)
    c.rect(22,40,42,44,K)
    for x in(23,29,35,40):c.poly([(x,40),(x+3,40),(x+1,43)],WH)
    c.rect(48,34,51,42,R);c.rect(48,41,55,44,R);c.rect(48,36,51,37,WH)                      # somebody's sock, since Easter
    c.rect(28,49,38,56,WH);c.line(30,51,36,51,R);c.line(30,53,36,53,MD);return c
def springhorse():
    c=C(64,64);H='#c8323b'
    c.poly([(3,22),(12,8),(24,7),(31,16),(33,24),(52,23),(59,31),(56,41),(46,45),(26,45),(19,36),(16,28),(6,31)],H);c.poly([(17,8),(21,0),(25,9)],H)
    shade3(c)
    c.poly([(23,4),(31,7),(36,24),(30,24),(26,13)],Y);c.poly([(57,27),(63,34),(61,46),(57,38)],Y)
    for i,y in enumerate(range(46,58,3)):c.line(29 if i%2 else 43,y,43 if i%2 else 29,y+3,'#6c7380');c.line(29,y,43,y,MT);c.line(29,y+1,43,y+1,MT)
    c.rect(20,58,52,62,'#474d58');c.rect(20,58,52,58,'#9aa3ad');c.rect(23,60,24,61,MT);c.rect(48,60,49,61,MT)
    c.poly([(37,22),(50,22),(48,32),(38,32)],'#3b6fd1');c.line(38,24,49,24,'#a8d6ff');c.rect(29,20,31,31,'#fbf7ee');c.rect(24,24,37,26,Y)
    eye(c,12,13,WH,8,8,False);c.rect(12,16,14,19,K);c.line(10,10,20,14,K);c.line(10,11,20,15,K)
    c.poly([(3,24),(17,24),(15,30),(6,31)],K)
    for x in(5,8,11,14):c.rect(x,24,x+1,26,WH)
    c.px(5,20,K);c.px(6,20,K)
    for x0,y0,x1,y1 in((60,6,63,11),(54,8,57,13),(1,40,5,47),(9,41,12,46)):c.line(x0,y0,x1,y1,MT)
    return c
def staticslide():
    c=C(64,64);Bl='#3b6fd1';I='#a8d6ff'
    c.poly([(36,8),(50,8),(28,56),(4,58),(2,50),(17,46)],Y);c.rect(48,5,51,62,Bl);c.rect(59,5,62,62,Bl)
    for y in range(14,60,9):c.rect(52,y,58,y+2,Bl)
    c.poly([(45,3),(63,3),(58,-2),(50,-2)],R)
    shade3(c);c.poly([(35,9),(38,9),(19,47),(3,51),(2,49),(16,45)],'#f09440');c.poly([(48,9),(50,9),(29,56),(26,56)],'#c49a22')
    mood(c,24,37,20,'angry',col=WH,w=7,h=8,mouth=False);c.rect(24,23,26,27,K);c.rect(37,23,39,27,K)
    c.poly([(20,37),(35,37),(32,43),(18,43)],K)
    for x in(21,25,29):c.rect(x,37,x+1,39,WH)
    for pts in(((4,26),(10,33),(5,35),(12,44)),((14,5),(20,11),(15,13),(22,19)),((36,48),(42,50),(39,54),(46,59)),((2,8),(6,13),(3,15),(7,20))):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):c.line(x0,y0,x1,y1,I);c.line(x0+1,y0,x1+1,y1,WH)
    for x,y in((13,24),(28,7),(35,60),(9,2)):c.rect(x-1,y,x+1,y,I);c.rect(x,y-1,x,y+1,I)
    for x,h in((30,4),(36,6),(43,4)):c.line(x,8,x-2,8-h,'#5e3f28')                          # the hair of the last child, still standing
    return c
def climbdragon():
    c=C(64,64);G='#52a84a';WD='#8a6142'
    c.poly([(2,20),(10,11),(26,10),(33,18),(33,34),(46,34),(55,26),(56,12),(63,18),(62,40),(52,52),(24,52),(19,44),(19,31),(6,31)],G)
    c.rect(22,50,28,62,WD);c.rect(46,49,52,62,WD)
    shade3(c)
    for x,y in((20,4),(29,8),(34,17),(35,26),(43,27),(52,20)):c.poly([(x,y+7),(x+3,y-1),(x+8,y+7)],'#f09440')
    for x,y in((25,38),(34,41),(43,44),(52,40),(27,47)):c.ell(x,y,2,2,'#2db3a6');c.px(x-1,y-1,'#bdf2e6')      # climbing holds
    eye(c,13,14,WH,9,8,False);c.rect(13,17,16,21,K);c.line(11,11,22,15,K);c.line(11,12,22,16,K)
    c.poly([(3,24),(20,24),(19,30),(7,30)],K)
    for x in(5,9,13,17):c.poly([(x,24),(x+2,24),(x+1,27)],WH)
    c.ell(4,19,1,1,K);c.poly([(3,30),(0,44),(5,57),(10,49),(14,54),(15,42),(12,31)],'#f09440');c.poly([(5,32),(4,43),(7,50),(11,42),(10,32)],Y);c.poly([(6,33),(6,41),(8,44),(9,34)],'#faea9c')
    for x,y,s in((3,12,2),(6,6,3),(1,3,2)):c.ell(x,y,s,s,MT)
    c.rect(33,36,49,49,WH);c.rect(33,36,49,38,R);c.line(37,41,45,47,R);c.line(38,41,46,47,R);c.line(45,41,37,47,R);c.line(46,41,38,47,R);return c
def boundstone():
    c=C(64,64);S='#9aa3ad';MU='#8a6142'
    c.poly([(13,54),(14,18),(23,7),(41,7),(50,18),(51,54)],S);c.ell(20,56,8,5,MU);c.ell(44,56,8,5,MU)
    shade3(c)
    c.rect(31,7,33,15,R);c.rect(24,10,40,12,R)
    for x,y in((18,28),(45,24),(20,48),(41,50),(38,19),(24,18),(47,40)):c.rect(x,y,x+1,y,'#6c7380');c.px(x+1,y+1,MT)
    c.line(44,30,48,36,'#474d58');c.line(48,36,45,41,'#474d58')
    mood(c,19,36,23,'angry',col=WH,w=9,h=8,mouth=False);c.rect(20,26,22,30,K);c.rect(37,26,39,30,K);c.rect(24,37,41,39,K);c.px(23,40,K);c.px(42,40,K)
    for x0,y0,x1,y1 in((26,43,26,49),(23,46,26,43),(23,46,29,46),(33,43,33,49)):c.line(x0,y0,x1,y1,'#474d58')
    for x in(14,18,22,38,42,47):c.rect(x,59,x+1,61,'#5e3f28')
    c.poly([(9,58),(12,47),(15,58)],'#52a84a');c.poly([(49,58),(53,46),(56,58)],'#52a84a')
    for x in(55,59,63):c.ell(x,62,1,1,MU)                                                    # the way it came
    c.line(56,40,61,37,MT);c.line(57,46,62,45,MT);return c
def soldsign():
    c=C(64,64);WD='#8a6142'
    c.rect(28,40,35,63,WD);c.poly([(3,8),(58,4),(61,40),(6,44)],WH)
    shade3(c);c.poly([(3,8),(58,4),(59,12),(4,16)],'#3b6fd1');c.line(8,12,30,10,WH);c.line(8,13,24,12,WH);c.poly([(46,11),(50,6),(55,10)],Y)
    mood(c,15,37,20,'angry',col='#f2c14e',w=9,h=7,mouth=False);c.rect(16,22,18,26,K);c.rect(38,22,40,26,K)
    c.poly([(5,32),(61,27),(62,38),(6,43)],R)
    def glyph(x,y,rows):
        for j,r in enumerate(rows):
            for i,ch in enumerate(r):
                if ch=='#':c.rect(x+i*2,y+j,x+i*2+1,y+j,WH)
    glyph(12,33,('####','#...','####','####','...#','####'));glyph(23,32,('####','#..#','#..#','#..#','#..#','####'));glyph(34,31,('#...','#...','#...','#...','#...','####'));glyph(45,30,('###.','#..#','#..#','#..#','#..#','###.'))
    for x0,y0,x1,y1 in((20,54,24,50),(16,59,22,57),(40,50,44,54),(42,57,48,59)):c.line(x0,y0,x1,y1,MT)
    c.rect(24,61,39,63,'#5e3f28');c.rect(22,62,41,63,'#5a8a44');return c
def tarboiler():
    c=C(64,64);D='#474d58';O='#f09440'
    c.rect(46,0,52,24,'#6c7380');c.rect(44,0,54,3,'#6c7380');c.rect(8,18,56,46,D);c.ell(32,18,24,7,D);c.line(56,40,63,34,D);c.line(56,41,63,35,D);c.line(56,42,63,36,D);c.ell(15,54,8,8,'#2b2f36');c.ell(49,54,8,8,'#2b2f36')
    shade3(c);c.ell(30,18,19,4,K);c.ell(22,17,3,1,'#6c7380');c.ell(36,18,2,1,'#6c7380');c.ell(15,54,3,3,MT);c.ell(49,54,3,3,MT)
    mood(c,17,37,27,'angry',col=Y,w=9,h=7,mouth=False);c.rect(18,29,20,33,K);c.rect(38,29,40,33,K)
    c.rect(20,38,44,42,K);c.line(21,40,43,40,O);
    for x,l in((23,8),(31,4),(39,10)):c.rect(x,42,x+2,42+l,K);c.ell(x+1,43+l,1,1,K)
    for x,h in((25,11),(31,14),(37,10)):c.poly([(x-3,63),(x,63-h),(x+4,63)],O);c.poly([(x-1,63),(x,63-h//2),(x+2,63)],Y)
    for x,y,s in((56,5,3),(61,1,2),(41,7,2),(10,8,2)):c.ell(x,y,s,s,MT)
    c.rect(9,42,13,45,Y);c.rect(51,30,54,33,R);return c
def theodolite():
    c=C(64,64);WD='#cc9450'
    for d in(0,1,2):c.line(26+d,42,10+d,62,WD);c.line(33+d,42,33+d,62,WD);c.line(40+d,42,55+d,62,WD)
    c.rect(18,6,52,35,Y);c.rect(23,35,47,41,'#474d58');c.rect(28,1,42,6,'#474d58');c.ell(21,20,13,13,'#474d58')
    shade3(c);c.ell(21,20,10,10,'#6fa0f0');c.ell(21,20,7,7,'#2c4ba6');c.ell(21,20,3,3,K);c.ell(17,16,2,2,WH);c.line(21,10,21,30,'#a8d6ff');c.line(11,20,31,20,'#a8d6ff');c.ell(21,20,3,3,K)
    c.line(9,6,30,11,K);c.line(9,7,30,12,K);c.line(9,5,30,10,K)
    c.rect(37,11,49,25,'#0e4650');c.line(39,14,47,14,'#94d26a');c.line(39,17,44,17,'#94d26a');c.line(39,20,46,20,'#94d26a');c.line(39,23,42,23,R)
    c.rect(37,28,40,31,R);c.rect(43,28,46,31,'#94d26a');c.rect(26,37,44,38,MT)
    for d in(0,1):c.line(0,27+d,10,22+d,R)
    c.ell(1,28,1,1,'#f6a5a8')
    for x0,s in((57,1),(5,-1)):c.line(x0,38,x0+s*3,43,Y);c.line(x0+s*3,43,x0-s,45,Y);c.line(x0-s,45,x0+s*2,52,Y)
    c.line(56,8,61,5,Y);c.line(56,14,62,15,Y);c.rect(9,61,14,63,R);c.rect(32,61,36,63,R);c.rect(54,61,59,63,R);return c
FOES.update({'trampoline':trampoline,'springhorse':springhorse,'staticslide':staticslide,'climbdragon':climbdragon,'boundstone':boundstone,'soldsign':soldsign,'tarboiler':tarboiler,'theodolite':theodolite})
# ---------------- Weinburging (R5 part 6, 22.12.2026): the second grounds against the beaten faction ----------------
def marblecake():
    c=C(64,64);T='#e8c088';D='#5e3f28'
    c.ell(32,55,31,6,WH);c.poly([(6,53),(5,36),(10,24),(20,17),(44,17),(54,24),(59,36),(58,53)],T)
    shade3(c);c.ell(32,20,12,4,D);c.ell(32,19,7,2,K)
    for x in(8,20,43,55):c.line(x,26 if 12<x<50 else 32,x-1,52,'#cc9450')                      # the ribs of the tin
    for x,y in((7,44),(20,49),(42,49),(50,43),(30,51)):c.poly([(x,y),(x+4,y-5),(x+9,y-2),(x+6,y+2)],D);c.line(x+2,y-2,x+6,y-3,'#8a6142')
    mood(c,17,38,30,'angry',col=WH,w=9,h=8,mouth=False);c.rect(18,33,20,37,K);c.rect(39,33,41,37,K)
    c.rect(22,42,42,46,K)
    for x in(24,30,36):c.poly([(x,42),(x+3,42),(x+1,45)],WH)
    c.rect(48,1,50,20,MT);c.rect(51,3,51,20,WH);c.rect(47,0,52,8,'#8a6142');c.px(49,3,Y);c.px(49,6,Y)      # the knife somebody lost their nerve with
    for x,y in((14,22),(24,16),(38,15),(45,20),(9,30),(54,30)):c.rect(x,y,x+2,y,WH)                 # icing sugar
    for x in range(3,62,6):c.ell(x,60,2,2,WH);c.px(x,60,MT)
    return c
def lostumbrella():
    c=C(64,64);U='#2c4ba6'
    c.rect(31,0,33,8,'#474d58');c.poly([(17,8),(46,8),(56,20),(38,50),(27,50),(8,20)],U);c.rect(31,50,34,61,'#8a6142');c.rect(22,59,34,62,'#8a6142');c.rect(20,53,23,61,'#8a6142')
    shade3(c)
    c.line(32,9,32,49,'#1b2550')
    for x0,x1 in((18,28),(24,30),(46,37),(40,35)):c.line(x0,9,x1,49,'#1b2550')
    c.poly([(8,20),(13,27),(18,21),(24,28),(32,22),(40,28),(46,21),(51,27),(56,20),(52,16),(12,16)],'#3b6fd1')
    mood(c,17,37,17,'angry',col=WH,w=9,h=8,mouth=False);c.rect(18,20,20,24,K);c.rect(38,20,40,24,K)
    c.rect(26,31,39,34,K);c.poly([(27,31),(29,31),(28,33)],WH);c.poly([(35,31),(37,31),(36,33)],WH)
    c.rect(26,40,39,43,R);c.rect(31,40,33,43,Y)                                             # the strap
    c.line(48,24,52,34,'#5e3f28');c.poly([(45,34),(60,32),(61,43),(47,45)],WH);c.line(48,37,57,36,'#474d58');c.line(48,40,55,39,'#474d58');c.line(47,42,59,34,R);c.line(47,43,59,35,R)
    for x0,x1,y in((0,6,30),(2,11,37),(0,8,44)):c.line(x0,y,x1,y,MT)
    for x,y in((12,54),(50,56),(44,60),(8,60)):c.px(x,y,'#7fb0d0');c.rect(x-1,y+1,x+1,y+2,'#a8d6ff')
    return c
def extlead():
    c=C(64,64);O='#f09440';OD='#cc6526'
    def cable(pts):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            for d in range(4):c.line(x0,y0+d,x1,y1+d,OD if d==3 else O)
    cable([(47,46),(58,50),(60,56),(50,59),(18,58),(6,53),(3,44),(8,36),(17,36),(23,31)])
    c.poly([(5,12),(17,3),(55,40),(43,50)],WH)
    shade3(c)
    for x,y in((28,25),(36,33),(44,41)):c.ell(x,y,4,4,'#474d58');c.px(x-2,y,K);c.px(x+2,y,K);c.px(x-1,y,K);c.px(x+1,y,K)
    c.rect(20,27,29,33,O);c.rect(18,29,20,31,OD)                                               # its own plug in its own socket
    c.poly([(47,35),(50,38),(47,41),(44,38)],R)
    mood(c,9,19,11,'angry',col=Y,w=7,h=7,mouth=False);c.rect(10,14,11,16,K);c.rect(20,14,21,16,K)
    c.line(14,22,19,20,K);c.line(14,23,19,21,K);c.line(12,24,9,28,R);c.line(9,28,6,28,R);c.line(9,28,9,32,R)
    for pts in(((34,2),(28,9),(36,11),(30,18)),((56,18),(49,24),(57,27),(51,34)),((2,2),(6,6),(1,8)),((26,44),(20,49),(28,51))):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):c.line(x0,y0,x1,y1,'#a8d6ff');c.line(x0+1,y0,x1+1,y1,WH)
    return c
def coldradiator():
    c=C(64,64);W='#f4efe6';I='#a8d6ff'
    for x in range(4,54,10):c.rect(x,16,x+8,54,W);c.ell(x+4,16,4,3,W);c.ell(x+4,54,4,3,W)
    c.rect(4,20,53,23,W);c.rect(4,47,53,50,W);c.rect(8,57,12,63,'#6c7380');c.rect(44,57,48,63,'#6c7380');c.rect(54,46,58,50,'#9aa3ad');c.rect(57,42,63,54,W)
    shade3(c)
    for x in range(13,53,10):c.line(x,17,x,53,MD)
    c.rect(57,47,63,48,R);c.rect(59,43,59,45,K)
    mood(c,13,34,25,'angry',col=I,w=10,h=8,mouth=False);c.rect(14,28,16,32,K);c.rect(35,28,37,32,K)
    c.rect(16,38,42,44,K)
    for x in range(18,42,5):c.poly([(x,38),(x+3,38),(x+1,42)],I)
    for x,h in((5,8),(12,5),(20,9),(27,4),(36,7),(43,10),(50,5)):c.poly([(x,57),(x+3,57),(x+1,57+h-3)],I);c.px(x+1,57,WH)
    c.rect(4,14,52,15,WH);c.rect(8,13,20,13,WH);c.rect(30,13,46,13,WH)                          # frost
    c.rect(28,7,30,14,'#8a6142');c.rect(21,0,38,9,R);c.line(24,3,35,3,WH);c.line(24,6,32,6,WH)      # the card it was voted down with
    for x,y in((2,8),(48,5),(58,14),(60,30),(10,4)):c.rect(x-1,y,x+1,y,I);c.rect(x,y-1,x,y+1,I)
    return c
def smallprint():
    c=C(64,64);IN='#474d58'
    c.poly([(16,2),(55,7),(50,47),(11,42)],WH)
    shade3(c)
    for y in range(25,43,2):
        for x in range(15+(y%3),50-(y*3)%8,5):c.rect(x,y+(x-15)//9,x+3,y+(x-15)//9,MD)
    c.rect(20,6,44,7,IN);c.rect(20,9,36,9,MD)
    mood(c,19,36,14,'angry',col='#f6a5a8',w=8,h=7,mouth=False);c.rect(20,17,21,20,K);c.rect(37,17,38,20,K);c.line(23,24,41,26,K);c.line(24,25,40,27,K)
    for pts in(((20,44),(14,51),(6,51),(4,55)),((40,47),(45,54),(43,61),(50,62))):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):c.line(x0,y0,x1,y1,IN);c.line(x0,y0+1,x1,y1+1,IN)
    for x,y,w in((12,57,6),(20,60,4),(27,56,7),(28,62,5),(52,52,5),(57,57,5),(1,61,6),(37,52,3)):c.rect(x,y,x+w-1,y,IN);c.px(x+w,y+1,IN)     # clauses that have got away
    c.poly([(54,14),(61,16),(60,20),(53,18)],Y);c.poly([(53,24),(60,26),(59,30),(52,28)],R)              # sign here, and here
    return c
def ringbinder():
    c=C(64,64);B='#2c4ba6'
    c.poly([(5,9),(39,4),(39,60),(5,62)],B);c.rect(40,7,54,57,WH)
    for y,col in((9,R),(19,Y),(29,'#52a84a'),(39,'#f09440'),(49,'#9a6dcf')):c.rect(55,y,61,y+7,col)
    shade3(c)
    for y in range(10,56,3):c.line(41,y,53,y,MT)
    c.line(39,5,39,59,'#1b2550')
    mood(c,9,25,17,'angry',col=WH,w=9,h=8,mouth=False);c.rect(10,20,12,24,K);c.rect(26,20,28,24,K)
    c.rect(9,31,34,43,K)
    for x in(13,21,29):c.rect(x,29,x+2,39,MT);c.px(x,30,WH);c.rect(x,40,x+2,41,MD)                    # the rings bite
    c.ell(22,52,5,5,MT);c.ell(22,52,2,2,K);c.rect(34,45,50,46,'#c8323b')
    c.poly([(42,57),(50,57),(49,63),(41,62)],WH);c.line(44,60,48,60,MD);return c
def hotlaminator():
    c=C(64,64);D='#474d58';O='#f09440'
    c.poly([(3,28),(11,16),(53,16),(61,28),(61,50),(3,50)],D);c.rect(7,51,14,55,'#2b2f36');c.rect(50,51,57,55,'#2b2f36')
    shade3(c);c.poly([(12,17),(52,17),(55,21),(9,21)],'#6c7380')
    mood(c,17,38,24,'angry',col=Y,w=9,h=7,mouth=False);c.rect(18,27,20,30,K);c.rect(39,27,41,30,K)
    c.rect(7,35,56,41,K);c.rect(8,36,55,39,O);c.rect(10,37,53,37,'#faea9c')
    c.poly([(15,38),(44,38),(39,62),(6,62)],'#a8d6ff');c.poly([(18,38),(41,38),(37,60),(10,60)],WH)            # a contract, sealed for ever
    for i,y in enumerate(range(42,56,3)):c.line(17-i,y,37-i,y,MD)
    c.line(24,58,33,57,'#2c4ba6');c.line(20,41,13,57,WH)
    c.rect(48,44,50,46,R);c.rect(53,44,55,46,'#94d26a')
    for x in(16,30,45):
        for y in range(1,13):c.px(x+[0,1,2,2,1,0][y%6],y,MT);c.px(x+1+[0,1,2,2,1,0][y%6],y,MT)
    return c
def fountainpen():
    c=C(64,64);N='#262a30'
    c.poly([(36,0),(52,8),(33,43),(16,34)],N);c.poly([(16,34),(33,43),(14,57)],Y)
    shade3(c)
    c.line(19,31,35,39,'#faea9c');c.line(19,32,35,40,'#c49a22');c.line(29,14,45,22,'#c49a22');c.line(29,13,45,21,Y)
    c.line(15,56,24,41,K);c.ell(24,41,1,1,K);c.poly([(47,7),(50,8),(40,29),(38,28)],Y)                      # nib slit, clip
    c.ell(28,21,4,4,WH);c.ell(38,26,4,4,WH);c.rect(26,21,28,23,'#2c4ba6');c.rect(36,26,38,28,'#2c4ba6');c.line(24,15,33,18,MT);c.line(35,20,43,25,MT);c.line(24,16,33,19,K);c.line(35,21,43,26,K)
    c.line(24,29,34,34,WH);c.line(25,30,33,34,WH)
    for pts in(((14,58),(22,50),(25,60),(31,51),(35,61),(40,54),(44,60),(62,52)),):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):c.line(x0,y0,x1,y1,'#3b6fd1');c.line(x0,y0+1,x1,y1+1,'#2c4ba6')
    c.ell(7,58,4,3,'#2c4ba6');c.px(5,57,'#a8d6ff')
    for x,y in((8,22),(4,36),(54,28),(58,40),(12,10)):c.rect(x-1,y,x+1,y,'#a8d6ff');c.rect(x,y-1,x,y+1,'#a8d6ff')
    return c
FOES.update({'marblecake':marblecake,'lostumbrella':lostumbrella,'extlead':extlead,'coldradiator':coldradiator,'smallprint':smallprint,'ringbinder':ringbinder,'hotlaminator':hotlaminator,'fountainpen':fountainpen})
# ---------------- Weinburging (R5 part 7, 22.12.2026): the second minibosses (~360), 128x128 ----------------
def generalmeeting():
    c=C(128,128);WD='#8a6142';WD2='#b58a62';ST='#9aa3ad';RD='#c8323b';GN='#52a84a'
    # the meeting behind the lectern: sleeves and hands, every card already up
    cards=((8,30,'#3b6fd1',RD),(30,12,'#673c92',GN),(54,4,'#177d7d',RD),(78,10,'#cc6526',RD),(100,26,'#2e7a3e',GN))
    for x,y,s,k in cards:c.rect(x+4,y+24,x+13,64,s);c.ell(x+8,y+20,5,5,'#e8b48c')
    # folding chairs left and right
    for x in(2,104):
        c.rect(x,84,x+21,90,ST);c.rect(x+2,68,x+19,78,ST);c.rect(x+2,78,x+4,84,ST);c.rect(x+17,78,x+19,84,ST)
        c.poly([(x+1,90),(x+5,90),(x+21,122),(x+17,122)],ST);c.poly([(x+16,90),(x+20,90),(x+4,122),(x,122)],ST)
    c.poly([(24,46),(104,46),(112,62),(16,62)],WD2);c.rect(28,62,100,112,WD);c.rect(20,112,108,122,WD2)
    shade3(c)
    for x,y,s,k in cards:c.rect(x-1,y-4,x+18,y+17,K);c.rect(x,y-3,x+17,y+16,k);c.rect(x+3,y+1,x+14,y+2,WH);c.rect(x+3,y+5,x+11,y+6,WH);c.rect(x,y+15,x+17,y+16,dark(k))
    # the face in the front panel
    eye(c,40,68,WH,14,13,False);eye(c,74,68,WH,14,13,False);c.rect(41,73,47,80,EYE);c.rect(75,73,81,80,EYE);c.px(42,74,WH);c.px(76,74,WH)
    for d in range(4):c.line(37,62+d,55,69+d,K);c.line(91,62+d,73,69+d,K)
    c.rect(44,88,84,96,K)
    for x in range(47,83,7):c.rect(x,88,x+3,90,WH)
    # the agenda hangs out of its mouth: one item
    c.rect(53,93,77,121,K);c.rect(54,93,76,120,WH);c.rect(57,97,73,98,'#2b2f36');c.rect(57,102,59,112,RD);c.rect(63,103,73,104,'#a99b8b');c.rect(63,107,70,108,'#a99b8b');c.rect(63,111,72,112,'#a99b8b');c.rect(57,116,73,117,'#d8ccbf')
    # gooseneck microphone, bent round to where you are standing
    neck=((30,50),(20,44),(10,48),(7,58),(11,68),(20,74))
    for (x0,y0),(x1,y1) in zip(neck,neck[1:]):
        for d in range(4):c.line(x0+d,y0,x1+d,y1,K)
        for d in range(1,3):c.line(x0+d,y0,x1+d,y1,'#6c7380')
    c.ell(26,78,8,8,K);c.ell(26,78,6,6,'#474d58')
    for i in range(-4,5,3):
        for j in range(-4,5,3):
            if i*i+j*j<30:c.px(26+i,78+j,'#c9ced6')
    c.rect(36,51,60,56,WH);c.rect(38,53,56,53,'#a99b8b');c.rect(80,50,90,56,'#a8d6ff');c.rect(80,49,90,50,WH)
    c.g=[[v and snap(v) for v in row] for row in c.g];return c   # plain nearest tones: the five sleeves shade into more colours than there are letters
def repaymentplan():
    c=C(128,128);IR='#474d58';RD='#c8323b';LN='#a99b8b';BK='#c8323b';LT='#c9ced6'
    # endless paper: out of the printer, one bend to the right, then the head comes down at you
    c.poly([(8,10),(70,4),(88,14),(92,36),(84,56),(66,70),(60,80),(62,98),(26,98),(26,78),(36,62),(54,50),(56,44),(12,48)],'#f4efe6')
    c.poly([(18,92),(74,92),(82,104),(82,122),(10,122),(10,104)],IR);c.rect(14,122,24,126,'#2b2f36');c.rect(68,122,78,126,'#2b2f36')
    # the house at the other end of the chain
    c.rect(96,96,124,122,'#e8c088');c.poly([(90,98),(110,78),(127,95),(127,98)],BK);c.rect(116,78,121,90,'#8a6142')
    shade3(c)
    # face: two red totals for eyes, a torn-off edge for teeth
    eye(c,18,18,WH,14,12,False);eye(c,46,15,WH,14,12,False);c.rect(18,22,25,29,RD);c.rect(46,19,53,26,RD);c.rect(20,24,22,27,EYE);c.rect(48,21,50,24,EYE)
    for d in range(4):c.line(13,12+d,34,18+d,K);c.line(64,8+d,44,15+d,K)
    c.poly([(12,36),(54,32),(56,46),(12,49)],K)
    for i in range(7):
        x=13+i*6;y=36-i*.6;c.poly([(x,y),(x+5,y),(x+2.5,y+7)],WH)
    # printed lines, year after year; the interest is red
    for y,a,b in((22,68,82),(28,68,84),(34,66,85),(40,64,84),(46,62,82),(52,60,78),(58,52,72),(64,44,64),(70,38,58),(76,34,54),(82,32,54),(88,32,54)):
        c.rect(a,y,b-8,y+1,LN);c.rect(b-5,y,b,y+1,RD if y%12==4 else '#6c7380')
    for x,y in((75,11),(83,17),(88,25),(89,34),(86,44),(80,53),(29,78),(29,85),(59,78),(59,85)):c.px(x,y,LN);c.px(x+1,y,LN)
    # printer: slot, keys, a display that has got to 35
    c.rect(20,95,70,98,K);c.rect(28,95,60,96,'#d8ccbf');c.rect(16,106,38,117,K);c.rect(17,107,37,116,'#1d4a30')
    for x,bars in((20,((0,0,5,1),(4,0,5,7),(0,3,5,4),(0,6,5,7))),(29,((0,0,5,1),(0,0,1,4),(0,3,5,4),(4,3,5,7),(0,6,5,7)))):   # 35
        for a,b,p,q in bars:c.rect(x+a,108+b,x+p,108+q,'#94d26a')
    for x,k in((48,'#52a84a'),(56,'#f2c14e'),(64,RD)):c.ell(x,111,2,2,k);c.px(x-1,110,WH)
    # house front and chain
    c.rect(100,102,107,109,K);c.rect(101,103,106,108,'#f2c14e');c.rect(113,104,120,121,K);c.rect(114,105,119,121,'#5e3f28');c.px(118,113,'#f2c14e');c.rect(103,103,103,108,K)
    for i,x in enumerate(range(78,102,5)):
        y=(118,122,124,124,121)[i];c.ell(x,y,3,2,K);c.ell(x,y,2,1,LT);c.px(x,y,K)
    return c
FOES.update({'generalmeeting':generalmeeting,'repaymentplan':repaymentplan})
# ---------------- Weinburging (R5 part 8, 22.12.2026): the third grounds against the beaten faction ----------------
def watchshed():
    c=C(64,64);W='#8a6142';D='#5e3f28';G='#2e7a3e'
    c.rect(8,26,55,59,W);c.poly([(30,5),(34,5),(63,27),(1,27)],G);c.rect(6,60,12,63,'#6c7380');c.rect(51,60,57,63,'#6c7380')
    shade3(c)
    for x in range(14,55,7):c.line(x,28,x,59,D)
    for k in range(3):c.line(26-k*8,11+k*6,38+k*8,11+k*6,'#1d4a30')                              # roofing felt
    for x in(10,40):c.rect(x,31,x+13,42,D);c.rect(x+1,32,x+12,41,Y)
    c.rect(18,34,21,39,K);c.rect(42,34,45,39,K);c.px(19,35,WH);c.px(43,35,WH);c.line(8,27,24,31,K);c.line(8,28,24,32,K);c.line(39,31,55,27,K);c.line(39,32,55,28,K)
    c.rect(26,38,37,59,K);c.rect(28,43,35,48,'#a8d6ff');c.rect(28,51,35,56,'#6fa0f0');c.rect(29,45,31,47,'#2e4a2b');c.rect(33,44,34,47,'#c8323b')     # monitors behind the door
    c.poly([(38,37),(44,34),(44,62),(38,59)],'#a0703a');c.rect(39,48,40,50,Y)
    c.rect(24,0,38,6,MT);c.rect(39,1,43,5,K);c.px(42,2,'#a8d6ff');c.rect(27,2,28,3,R);c.rect(31,6,33,9,MD)                                    # the camera on the ridge
    c.rect(10,47,23,55,WH);c.line(12,49,21,49,R);c.line(12,51,20,51,MD);c.line(12,53,18,53,MD)                                          # list of number plates
    c.rect(47,46,49,59,'#a0703a');c.rect(45,56,51,62,R);return c
def netcurtain():
    c=C(64,64);N='#f4efe6'
    c.poly([(7,7),(57,7),(60,57),(4,57)],N)
    shade3(c)
    c.rect(0,2,63,6,'#8a6142');c.ell(1,4,2,3,Y);c.ell(62,4,2,3,Y)
    for x in range(6,60,6):c.ell(x,7,1,1,Y)
    for x in(12,18,24,40,46,52):c.line(x,9,x+(x-32)//10,54,MT)
    c.poly([(28,8),(36,8),(42,42),(22,42)],K)                                                       # the gap that was not there a moment ago
    mood(c,15,39,21,'angry',col=Y,w=10,h=9,mouth=False);c.rect(20,24,23,29,K);c.rect(41,24,44,29,K);c.px(21,25,WH);c.px(42,25,WH)
    for x in range(5,60,6):
        c.ell(x+2,57,3,3,N);c.px(x+2,57,MD);c.px(x+1,52,MD);c.px(x+3,52,MD);c.px(x+2,51,MD);c.px(x+2,53,MD)                              # lace
    for x,y in((10,38),(16,45),(48,46),(53,37),(47,14),(14,14)):c.px(x,y,MD);c.px(x-1,y+1,MD);c.px(x+1,y+1,MD);c.px(x,y+2,MD)
    S='#e8b48c';c.rect(46,34,58,40,S);c.rect(58,33,63,42,'#9a6dcf')
    for y in(34,36,38,40):c.rect(41,y,47,y,S);c.px(41,y,'#c8323b')
    c.line(46,41,57,41,'#c4926a');return c
def groupchat():
    c=C(64,64);G='#52a84a'
    c.poly([(18,6),(45,6),(47,8),(47,58),(45,60),(18,60),(16,58),(16,8)],'#2b2f36')
    shade3(c);c.rect(19,11,44,52,'#1b2550');c.rect(28,8,35,8,MD);c.ell(31,56,2,1,MD)
    mood(c,21,34,17,'angry',col=WH,w=8,h=8,mouth=False);c.rect(26,20,28,24,K);c.rect(35,20,37,24,K)
    c.rect(22,30,41,36,K)
    for x in range(23,41,4):c.poly([(x,30),(x+2,30),(x+1,33)],WH)
    c.rect(21,40,34,43,WH);c.rect(29,46,42,49,G);c.rect(22,41,30,41,MD);c.rect(31,47,39,47,WH)
    c.ell(47,8,8,7,R)
    for x,p in((41,'101111001'),(45,'010110010'),(49,'111011111')):                                # 412 unread, and it is only Tuesday
        for i,b in enumerate(p):
            if b=='1':c.px(x+i%3,6+i//3*2,WH)
    def bub(x0,y0,x1,y1,k,ink,s):
        c.poly([(x0+1,y0),(x1-1,y0),(x1,y0+1),(x1,y1),(x0,y1),(x0,y0+1)],k);c.poly([(x1-3,y1),(x1,y1),(x1+3,y1+4)] if s>0 else [(x0,y1),(x0+3,y1),(x0-2,y1+4)],k)
        for y in range(y0+3,y1-1,3):c.line(x0+2,y,x1-2-(y%4),y,ink)
    bub(0,12,12,22,WH,MD,1);bub(1,30,12,37,'#faea9c',R,1);bub(0,45,13,56,WH,MD,1);bub(51,22,63,31,G,WH,-1);bub(51,40,62,48,G,WH,-1)
    for pts in(((8,1),(4,6),(10,6),(5,10)),((57,52),(53,56),(60,57),(55,63)),((60,12),(57,16),(62,17),(59,20))):
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):c.line(x0,y0,x1,y1,Y);c.line(x0+1,y0,x1+1,y1,'#faea9c')
    return c
def chiminea():
    c=C(64,64);T='#cc6526';I='#474d58'
    for x0,x1 in((18,8),(45,55),(32,32)):
        for d in range(3):c.line(x0+d,50,x1+d,62,I)
    c.poly([(25,5),(38,5),(39,22),(24,22)],T);c.ell(31,37,23,18,T);c.rect(22,3,41,7,'#f09440')
    shade3(c);c.ell(31,46,13,9,K)
    c.poly([(19,51),(21,41),(25,46),(28,36),(32,44),(36,35),(38,45),(42,41),(43,51)],'#f09440');c.poly([(24,53),(27,45),(30,49),(33,42),(36,49),(39,53)],Y);c.rect(29,50,34,53,'#faea9c')
    c.rect(18,51,45,52,I);[c.rect(x,47,x+1,54,I) for x in(21,27,33,39)]
    mood(c,16,37,25,'angry',col=Y,w=9,h=7,mouth=False);c.rect(21,28,23,31,K);c.rect(38,28,40,31,K);c.line(24,12,39,12,'#8a3d16');c.line(24,16,39,16,'#8a3d16')
    for x,y in((3,30),(50,31),(6,43),(47,44)):                                                      # four neighbours, four notes
        c.poly([(x,y),(x+10,y-1),(x+11,y+10),(x+1,y+11)],WH);c.line(x+2,y+2,x+8,y+2,R);c.line(x+2,y+5,x+8,y+4,MD);c.line(x+2,y+7,x+6,y+7,MD);c.px(x+5,y,R)
    for x,y,r in((33,1,2),(41,3,3),(49,6,3),(56,3,2),(60,9,2)):c.ell(x,y,r,r-1,MT)
    return c
def rooftruss():
    c=C(64,64);T='#cc9450'
    for d in range(6):c.line(2,46+d,31,4+d,T);c.line(32,4+d,61,46+d,T)
    c.rect(2,46,61,52,T)
    for d in range(4):c.line(16+d,46,30+d,19,T);c.line(44+d,46,30+d,19,T)
    c.rect(12,53,18,63,'#5e3f28');c.rect(45,53,51,63,'#5e3f28')
    shade3(c)
    for x,y in((27,7),(4,45),(50,45),(27,45)):c.rect(x,y,x+9,y+6,MT);[c.px(x+a,y+b,MD) for a in(2,5,8) for b in(1,4)]
    mood(c,17,37,28,'angry',col=WH,w=9,h=8,mouth=False);c.rect(22,31,24,35,K);c.rect(38,31,40,35,K)
    c.rect(21,40,42,44,K)
    for x in range(22,41,4):c.poly([(x,40),(x+2,40),(x+1,43)],MT)                                   # nails for teeth
    c.line(8,49,24,49,'#a0703a');c.line(40,50,57,50,'#a0703a');c.rect(11,58,20,63,'#2b2f36');c.rect(44,58,53,63,'#2b2f36')
    c.rect(52,20,62,28,WH);c.line(54,22,60,22,R);c.line(54,25,59,25,MD);c.line(52,28,49,32,MD);return c     # delivery note for a different house
def swaphat():
    c=C(64,64);H=Y
    c.ell(30,25,25,20,H);c.rect(0,28,63,50,None);c.rect(3,27,58,31,H);c.poly([(48,27),(63,31),(63,34),(44,34)],H)
    c.rect(11,35,49,47,K);c.line(18,48,12,56,'#474d58');c.line(19,48,13,56,'#474d58');c.line(20,48,14,56,'#474d58');c.line(40,48,49,54,'#474d58');c.line(41,48,50,54,'#474d58');c.line(42,48,51,54,'#474d58')
    c.poly([(8,54),(17,54),(17,62),(1,62),(1,58)],'#8a6142');c.poly([(47,51),(56,49),(62,55),(63,59),(50,61)],'#8a6142')
    shade3(c)
    c.rect(28,6,32,26,'#faea9c');c.line(17,10,14,26,'#c49a22');c.line(43,10,46,26,'#c49a22');c.line(4,31,56,31,'#c49a22')
    c.rect(18,14,42,24,WH)
    for y,x1 in((16,38),(19,40),(22,34)):c.line(20,y,x1,y,'#2c4ba6')
    c.line(19,16,39,16,R);c.line(19,19,41,19,R)                                                      # two names crossed out, the third is not dry yet
    c.rect(15,37,24,44,WH);c.rect(35,37,44,44,WH);c.rect(21,39,23,43,K);c.rect(41,39,43,43,K);c.line(13,35,25,37,Y);c.line(34,37,46,35,Y)
    c.rect(1,62,17,63,K);c.rect(50,60,63,62,K);c.line(10,33,8,45,'#a0703a');c.line(51,34,52,45,'#a0703a')
    for x0,x1,y in((0,6,38),(1,8,44),(0,5,50)):c.line(x0,y,x1,y,MT)
    return c
def anglegrinder():
    c=C(64,64);B='#177d7d'
    c.poly([(26,24),(40,16),(56,46),(43,55)],B);c.rect(29,3,35,20,'#2b2f36');c.poly([(44,50),(54,45),(58,53),(48,58)],'#2b2f36')
    shade3(c);c.ell(18,25,17,17,MD);c.ell(18,25,15,15,MT);c.ell(18,25,9,9,'#9aa3ad');c.ell(18,25,4,4,'#474d58');c.px(18,25,K)
    for a,b in(((8,14),(12,18)),((28,14),(24,18)),((7,35),(12,31)),((29,36),(24,32))):c.line(*a,*b,MD)
    c.poly([(18,7),(30,11),(36,22),(29,22),(24,15),(18,13)],'#474d58')                                    # the guard, on the wrong side
    mood(c,30,43,24,'angry',col=WH,w=8,h=7,mouth=False);c.rect(31,27,33,30,K);c.rect(44,27,46,30,K)
    c.poly([(36,37),(49,32),(51,37),(39,43)],K);[c.poly([(x,37-(x-38)//3),(x+2,36-(x-38)//3),(x+2,39-(x-38)//3)],WH) for x in(39,43,47)]
    c.rect(46,42,50,45,R)
    pts=((54,56),(60,60),(50,62),(36,60),(28,62))
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):c.line(x0,y0,x1,y1,K);c.line(x0,y0-1,x1,y1-1,K)
    for i in range(26):
        a=i*7%23;x=2+a+(i%3);y=42+(i*5)%20;k=(Y,'#f09440','#faea9c')[i%3];c.line(x,y,x-2,y+2,k)
    return c
def icebucket():
    c=C(64,64)
    c.poly([(33,1),(39,3),(38,13),(45,21),(41,32),(22,32),(27,18),(32,11)],'#2e7a3e');c.poly([(7,27),(56,27),(49,57),(14,57)],'#c9ced6');c.rect(18,58,45,62,'#6c7380')
    shade3(c)
    c.poly([(33,1),(39,3),(38,10),(31,8)],Y);c.poly([(28,17),(39,21),(37,26),(26,23)],'#faea9c')
    for x,y in((9,19),(17,16),(46,18),(21,22),(41,22)):c.poly([(x,y+2),(x+7,y),(x+9,y+7),(x+2,y+9)],'#a8d6ff');c.line(x+1,y+3,x+6,y+1,WH)
    c.rect(5,26,58,30,WH);c.rect(5,30,58,30,MD)
    c.ell(4,38,3,4,Y);c.ell(4,38,1,2,K);c.ell(59,38,3,4,Y);c.ell(59,38,1,2,K)
    mood(c,16,37,36,'angry',col='#6fa0f0',w=10,h=8,mouth=False);c.rect(22,39,24,43,K);c.rect(38,39,40,43,K)
    c.rect(22,48,41,53,K)
    for x in range(23,41,4):c.poly([(x,48),(x+3,48),(x+1,52)],'#a8d6ff')
    c.poly([(44,46),(61,43),(63,55),(46,58)],WH);c.line(47,49,59,47,R);c.line(48,52,59,50,MD);c.line(48,55,56,53,MD)   # reserved
    for x,y in((9,8),(20,5),(52,9),(58,17),(5,50),(3,14)):c.rect(x-1,y,x+1,y,'#a8d6ff');c.rect(x,y-1,x,y+1,'#a8d6ff');c.px(x,y,WH)
    for x in(12,52):c.poly([(x,57),(x+2,57),(x+1,62)],'#a8d6ff')
    return c
FOES.update({'watchshed':watchshed,'netcurtain':netcurtain,'groupchat':groupchat,'chiminea':chiminea,'rooftruss':rooftruss,'swaphat':swaphat,'anglegrinder':anglegrinder,'icebucket':icebucket})
# ---------------- Weinburging (R5 part 9, 22.12.2026): the fourth grounds against the beaten faction ----------------
def nogames():
    c=C(64,64)
    c.rect(28,38,34,60,MT);c.ell(31,21,22,20,R);c.poly([(1,42),(23,39),(25,55),(3,58)],WH);c.poly([(39,40),(61,43),(59,59),(37,55)],WH)
    shade3(c);c.ell(31,21,17,15,WH)
    mood(c,18,36,17,'angry',col=Y,w=9,h=8,mouth=False);c.rect(23,19,25,23,K);c.rect(37,19,39,23,K)
    c.rect(22,28,41,33,K)
    for x in range(23,41,4):c.poly([(x,28),(x+3,28),(x+1,31)],WH)
    c.ell(12,48,5,5,'#3b6fd1');c.line(3,43,22,54,R);c.line(3,44,22,55,R);c.line(4,56,22,41,R);c.line(5,57,23,42,R)           # NO BALLS, forbidden
    c.rect(44,46,53,48,K);c.rect(46,49,51,53,K);c.line(40,42,58,57,R);c.line(40,43,58,58,R);c.line(39,54,59,44,R);c.line(39,55,59,45,R)   # NO DOGS, forbidden
    for x,y in((31,3),(31,39),(11,21),(51,21)):c.px(x,y,WH);c.px(x+1,y,WH)
    for x in range(18,46,3):c.line(x,63,x+(x%2)-1,58+(x%3),'#52a84a')
    return c
def warnedball():
    c=C(64,64)
    c.ell(35,32,26,26,WH);shade3(c)
    for p in(((28,6),(43,6),(46,15),(35,21),(25,15)),((9,30),(16,27),(21,37),(16,46),(11,42)),((55,26),(61,30),(59,43),(51,42),(49,33))):c.poly(p,'#474d58')
    c.poly([(26,51),(44,51),(46,57),(35,59),(25,57)],'#474d58')
    for a,b in(((16,27),(25,15)),((46,15),(55,26)),((21,37),(26,51)),((49,33),(44,51))):c.line(*a,*b,MD)
    mood(c,22,40,26,'angry',col='#a8d6ff',w=9,h=8,mouth=False);c.rect(27,28,29,32,K);c.rect(41,28,43,32,K)
    c.rect(26,40,44,45,K)
    for x in range(27,44,4):c.poly([(x,40),(x+3,40),(x+1,43)],WH)
    for x,y in((10,10),(50,45),(14,49)):                                                        # three warnings, the last one in writing
        c.poly([(x,y+1),(x+9,y),(x+11,y+11),(x+2,y+12)],Y);c.line(x+2,y+3,x+8,y+2,R);c.line(x+3,y+6,x+8,y+5,'#806418');c.line(x+3,y+8,x+7,y+8,'#806418');c.px(x+5,y,R)
    for x0,x1,y in((0,6,24),(1,7,33),(0,5,42)):c.line(x0,y,x1,y,MT);c.line(x0,y+1,x1-2,y+1,MT)
    return c
def sensorlamp():
    c=C(64,64)
    c.rect(6,7,57,33,'#474d58');c.rect(25,0,38,8,MT);c.rect(26,33,37,38,MT);c.ell(31,42,9,7,WH)
    shade3(c);c.rect(10,11,53,29,'#faea9c');c.rect(12,13,51,27,WH)
    for x in range(18,50,7):c.line(x,13,x,27,'#d8ccbf')
    mood(c,16,38,17,'angry',col=Y,w=10,h=8,mouth=False);c.rect(22,19,24,23,K);c.rect(39,19,41,23,K);c.line(27,26,36,26,K)
    c.ell(31,43,5,4,'#2b2f36');c.ell(31,43,3,2,R);c.px(30,42,WH);c.line(24,40,24,45,MD);c.line(38,40,38,45,MD)
    for d in range(14):                                                                          # the beam, on you since you turned the corner
        for x in range(27-d*2,36+d*2):
            if (x+d)%3:c.px(x,50+d,'#faea9c' if (x+d)%2 else Y)
    c.rect(27,57,29,63,K);c.rect(33,57,35,63,K);c.rect(27,53,35,57,K)                            # somebody caught in it
    for a,b in(((1,3),(5,8)),((62,3),(58,8)),((0,19),(4,19)),((63,19),(59,19)),((1,36),(5,32)),((62,36),(58,32))):c.line(*a,*b,Y)
    return c
def nightsprinkler():
    c=C(64,64);B='#c49a22'
    c.rect(28,48,34,61,MD);c.rect(3,31,59,36,B);c.ell(31,36,17,15,Y);c.ell(4,33,3,4,B);c.ell(58,33,3,4,B)
    c.poly([(15,25),(46,25),(43,12),(54,13),(56,17),(48,4),(28,6)],'#2c4ba6')
    shade3(c);c.rect(13,23,48,27,WH);c.ell(56,19,3,3,WH)
    for x,y in((24,14),(33,18),(40,10),(30,9)):c.rect(x-1,y,x+1,y,'#faea9c');c.rect(x,y-1,x,y+1,'#faea9c')
    mood(c,19,35,33,'angry',col='#a8d6ff',w=9,h=7,mouth=False);c.rect(24,35,26,38,K);c.rect(36,35,38,38,K)
    c.rect(22,43,40,47,K)
    for x in range(23,40,4):c.poly([(x,43),(x+3,43),(x+1,46)],'#a8d6ff')
    for s,x0 in((-1,3),(1,59)):                                                                  # two arcs of very cold water
        for k in range(17):
            x=x0+s*(k%5)*0-s*(k-8)//3;y=30-k if s<0 else 37+k;c.rect(x,y,x+1,y,'#a8d6ff')
            if k%3==0:c.px(x-s*3,y,WH);c.px(x+s*2,y+1,'#6fa0f0')
    for x,y in((9,8),(12,19),(5,44),(9,53),(14,58),(52,52),(61,24),(47,60),(20,60)):c.px(x,y,WH);c.rect(x,y+1,x+1,y+3,'#a8d6ff')
    c.ell(47,50,9,9,WH);c.ell(47,50,9,9,MD);c.ell(47,50,7,7,WH);c.line(47,44,47,50,K);c.line(47,50,52,50,K);c.px(47,50,R)      # three o'clock
    for x in range(18,46,3):c.line(x,63,x+(x%2)-1,60,'#52a84a')
    return c
def haylounge():
    c=C(64,64);H='#c49a22'
    c.rect(10,55,15,63,'#5e3f28');c.rect(47,55,52,63,'#5e3f28');c.ell(31,33,27,25,Y)
    shade3(c)
    for rx in(23,19,14,9):
        for a in range(0,360,7):
            if a%3:c.px(31+math.cos(math.radians(a))*rx,33+math.sin(math.radians(a))*rx*.93,H)
    for x,y,s in((3,30,-1),(6,18,-1),(58,24,1),(59,36,1),(28,7,0),(38,8,0)):c.line(x,y,x+s*3,y-3,H)
    c.poly([(9,9),(26,5),(28,17),(12,21)],'#ee7ab4');c.poly([(36,5),(54,10),(51,21),(34,17)],'#2db3a6');c.line(10,10,25,6,'#f9c2dc');c.line(37,6,53,11,'#70dcc9')
    c.rect(15,26,28,34,K);c.rect(34,26,47,34,K);c.rect(28,27,34,29,K);c.line(8,25,15,28,K);c.line(47,28,54,25,K);c.line(17,32,22,27,MT);c.line(36,32,41,27,MT)   # sunglasses
    c.line(24,41,38,41,K);c.line(38,41,42,38,K);c.line(24,42,38,42,K)
    c.rect(5,46,58,54,'#9a6dcf');c.rect(5,46,58,47,'#cdb2f0');c.line(5,54,58,54,'#673c92')
    for x in(18,31,45):c.px(x,50,'#38215a');c.px(x+1,50,'#38215a')
    c.poly([(47,38),(62,42),(59,57),(44,52)],WH);c.line(49,42,58,45,R);c.line(49,43,58,46,R);c.line(48,47,56,49,MD);c.line(47,50,54,52,MD);return c
def viewkite():
    c=C(64,64);B='#3b6fd1'
    c.poly([(40,1),(63,22),(34,48),(14,15)],B)
    shade3(c)
    c.line(40,2,34,47,'#a0703a');c.line(39,2,33,47,'#a0703a');c.line(15,15,62,22,'#a0703a')
    for a,b in(((24,22),(35,24)),((44,8),(43,17)),((44,30),(52,31)),((42,24),(41,38)),((28,31),(38,33)),((52,14),(51,20))):c.line(*a,*b,'#a8d6ff')   # floor plan, 94 square metres
    mood(c,22,41,17,'angry',col=Y,w=9,h=8,mouth=False);c.rect(27,19,29,23,K);c.rect(42,19,44,23,K)
    c.poly([(28,31),(45,33),(42,39),(31,37)],K);[c.poly([(x,31+(x-28)//8),(x+3,31+(x-28)//8),(x+1,34+(x-28)//8)],WH) for x in(29,33,37,41)]
    P=((33,48),(26,50),(24,56),(15,54),(11,60),(3,58))
    for a,b in zip(P,P[1:]):c.line(*a,*b,K);c.line(a[0],a[1]+1,b[0],b[1]+1,K)
    for x,y,k in((27,50,R),(23,56,Y),(15,54,'#ee7ab4'),(10,60,'#2db3a6')):c.poly([(x-4,y-3),(x,y),(x-4,y+3)],k);c.poly([(x+5,y-3),(x,y),(x+5,y+3)],k)
    c.poly([(46,42),(61,39),(63,49),(48,52)],WH);c.line(49,44,59,42,R);c.line(49,47,58,45,MD);c.line(43,40,48,45,K)                    # the plan of somebody's garden, taken along
    for x0,x1,y in((0,9,8),(2,12,18),(0,8,28),(4,14,36)):c.line(x0,y,x1,y,MT)
    return c
def leftoverrockets():
    c=C(64,64);W='#8a6142'
    for x,h,k in((7,15,R),(18,8,'#3b6fd1'),(30,12,'#52a84a'),(42,18,'#9a6dcf')):c.rect(x,h,x+9,36,k);c.poly([(x-2,h+1),(x+12,h+1),(x+5,h-9)],Y)
    c.rect(4,33,55,60,W)
    shade3(c)
    for x,h in((7,15),(18,8),(30,12),(42,18)):
        for y in range(h+4,33,7):c.rect(x,y,x+9,y+1,WH)
    c.line(4,46,55,46,'#5e3f28');c.line(4,54,55,54,'#5e3f28')
    for x in(6,53):c.px(x,36,MT);c.px(x,50,MT);c.px(x,57,MT)
    mood(c,15,35,38,'angry',col=WH,w=9,h=7,mouth=False);c.rect(20,40,22,43,K);c.rect(36,40,38,43,K)
    c.rect(18,48,41,53,K)
    for x in range(19,41,4):c.poly([(x,48),(x+3,48),(x+1,51)],Y)
    c.line(54,40,59,34,'#474d58');c.line(55,40,60,34,'#474d58');c.line(59,34,58,27,'#474d58')
    c.poly([(54,26),(57,14),(60,20),(63,16),(63,27),(59,30)],'#f09440');c.poly([(57,26),(59,20),(62,26)],'#faea9c')
    for x,y in((52,9),(58,7),(62,10),(51,19),(55,3),(1,8),(14,3),(63,36)):c.rect(x-1,y,x+1,y,Y);c.rect(x,y-1,x,y+1,Y)
    c.poly([(44,54),(60,52),(61,61),(46,63)],WH);c.line(47,56,57,55,R);c.line(47,59,56,58,MD);return c
def uplift():
    c=C(64,64);S=MT
    c.rect(11,8,52,55,S);c.rect(27,0,36,8,'#474d58');c.line(29,0,29,8,K);c.line(33,0,33,8,K)
    shade3(c)
    c.rect(16,14,30,51,'#a8d6ff');c.rect(33,14,47,51,'#a8d6ff');c.rect(30,14,33,51,K)
    for x in(17,35):c.line(x,24,x+8,15,WH);c.line(x+2,49,x+11,38,WH)
    c.rect(22,8,41,12,K)
    for k in range(3):c.line(31-k,9+k,32+k,9+k,'#94d26a')
    c.rect(24,10,27,10,'#94d26a');c.rect(36,10,39,10,'#94d26a')                                    # up, and only up
    mood(c,18,36,22,'angry',col=Y,w=10,h=8,mouth=False);c.rect(24,24,26,28,K);c.rect(37,24,39,28,K)
    c.rect(22,36,42,46,K)
    for x in range(23,42,5):c.poly([(x,36),(x+4,36),(x+2,39)],WH);c.poly([(x,46),(x+4,46),(x+2,43)],WH)
    c.rect(48,28,51,40,'#2b2f36');[c.px(49,y,Y) or c.px(50,y,Y) for y in(30,33,36)];c.px(49,39,R)
    c.rect(14,57,49,58,'#faea9c');c.rect(18,59,45,60,Y);c.rect(23,61,40,62,'#f09440')
    for x,y in((4,20),(4,40),(59,20),(59,40)):                                                      # no shaft, no building, plenty of speed
        c.poly([(x-4,y+6),(x+5,y+6),(x,y-1)],Y);c.rect(x-1,y+6,x+1,y+11,Y)
    return c
FOES.update({'nogames':nogames,'warnedball':warnedball,'sensorlamp':sensorlamp,'nightsprinkler':nightsprinkler,'haylounge':haylounge,'viewkite':viewkite,'leftoverrockets':leftoverrockets,'uplift':uplift})
# ---------------- Weinburging (R5 part 10, 22.12.2026): the end bosses (~440), 128x128 ----------------
def houserules():
    c=C(128,128);G='#2e7a3e';GD='#1d4a30';GO='#c49a22';PG='#f4efe6';LN='#a99b8b';RD='#c8323b'
    # paper tabs first, they stick out behind the pages: one per amendment
    tabs=((104,16,RD),(106,27,'#f2c14e'),(103,38,'#6fa0f0'),(107,50,'#f09440'),(104,62,'#9a6dcf'),(106,74,'#2db3a6'),(103,86,RD),(106,98,'#f2c14e'))
    for x,y,k in tabs:c.rect(96,y,x+12,y+6,k)
    for x,k in((40,'#ee7ab4'),(56,'#f2c14e'),(74,'#6fa0f0')):c.rect(x,1,x+9,14,k)
    # the block of pages, the back cover and the front cover
    c.poly([(26,10),(100,10),(108,17),(108,120),(26,120)],PG);c.rect(30,117,110,122,GD);c.rect(16,8,92,121,G);c.rect(10,10,20,121,GD)
    # two arms: a folding rule on the left, a stamp on the right
    c.poly([(12,58),(2,68),(4,73),(14,66)],GD);c.poly([(88,66),(112,76),(114,82),(88,76)],GD)
    shade3(c)
    for x in(96,99,102,105):c.line(x,16+(x-96),x,65+(x-88)*10//24,LN);c.line(x,79+(x-88)*6//24,x,116,LN)   # not across the arm
    # tooled gold: corners, frame, the paragraph sign on the forehead
    c.rect(25,13,86,14,GO);c.rect(25,114,86,115,GO);c.rect(25,13,26,115,GO);c.rect(85,13,86,115,GO)
    for a,b,p,q in((22,9,1,1),(90,9,-1,1),(22,120,1,-1),(90,120,-1,-1)):c.poly([(a,b),(a+p*15,b),(a,b+q*15)],'#f2c14e');c.line(a+p*14,b,a,b+q*14,GO)
    for x0,y0,x1,y1 in((52,17,60,19),(50,19,52,23),(52,23,60,25),(50,25,52,30),(60,25,62,30),(52,30,60,32),(60,32,62,36),(52,36,60,38),(49,34,52,36),(60,19,63,21)):c.rect(x0,y0,x1,y1,'#f2c14e')
    # eyes with heavy lids, the brows are two bookmarks of brass
    eye(c,31,46,WH,18,15,False);eye(c,62,46,WH,18,15,False);c.rect(41,51,47,59,EYE);c.rect(64,51,70,59,EYE);c.rect(42,52,43,53,WH);c.rect(65,52,66,53,WH)
    for d in range(5):c.line(28,40+d,51,49+d,K);c.line(83,40+d,60,49+d,K)
    c.line(29,41,50,49,GO);c.line(82,41,61,49,GO)
    # the mouth is torn out of the cover: torn pages for teeth, the ribbon for a tongue
    c.poly([(29,70),(82,70),(79,98),(33,98)],K)
    for i in range(7):x=30+i*7.4;c.poly([(x,70),(x+7,70),(x+3.5,80)],WH);c.line(x+1,72,x+5,72,LN)
    for i in range(6):x=34+i*7.4;c.poly([(x,98),(x+7,98),(x+3.5,89)],PG)
    c.poly([(50,86),(62,86),(64,112),(57,106),(48,112)],RD);c.line(56,87,56,105,'#97242c');c.line(51,87,50,108,'#e8636d')
    # XIV on a small plate under the mouth, left and right of the ribbon
    c.rect(66,102,82,111,GO)
    for a in(((67,103),(71,110)),((71,103),(67,110)),((74,103),(74,110)),((77,103),(79,110)),((81,103),(79,110))):c.line(*a[0],*a[1],K)
    # folding rule, held like a cane, one metre twenty exactly
    c.rect(0,34,7,112,K);c.rect(1,35,6,111,'#f2c14e')
    for y in range(37,111,5):c.rect(1,y,3 if y%10 else 5,y,K)
    c.rect(0,66,9,73,GD);c.rect(0,66,9,66,G)
    # the stamp: NO
    c.ell(118,72,5,5,'#8a6142');c.rect(116,76,120,84,'#8a6142');c.rect(110,84,126,90,'#5e3f28');c.rect(109,91,127,95,RD);c.ell(116,70,1,1,'#cc9450')
    # combed grass, every blade the same height
    for x in range(0,128,4):c.poly([(x,127),(x+3,127),(x+1,118)],'#52a84a' if x%8 else '#94d26a')
    c.g=[[v and snap(v) for v in row] for row in c.g];return c   # plain nearest tones: more colours than there are letters
def onemorefloor():
    c=C(128,128);YE='#f2c14e';GO='#c49a22';CC='#a99b8b';CD='#7d7267';ST='#9aa3ad';BD='#474d58';RD='#c8323b';GL='#a8d6ff'
    # the arm across the top, the mast below, the counterweight on the right, the cabin as a head
    c.poly([(0,20),(126,20),(126,30),(0,30)],YE);c.poly([(58,20),(70,20),(66,3),(62,3)],YE)
    c.rect(54,76,76,118,YE);c.rect(104,30,124,52,CC);c.rect(38,32,90,78,YE);c.poly([(44,116),(86,116),(96,126),(34,126)],BD)
    # the storey it is carrying: slab, wall, another slab
    c.rect(0,66,30,71,CC);c.rect(2,72,28,92,'#f4efe6');c.rect(0,93,30,98,CC)
    # and the last floors it has already put down
    c.rect(98,92,126,96,CC);c.rect(100,97,124,109,'#e8c088');c.rect(98,110,126,113,CC);c.rect(100,114,124,125,'#e8c088')
    shade3(c)
    # lattice: cut the triangles out of the arm and the mast
    for i in range(12):
        x=2+i*10
        if 54<x<72:continue
        c.poly([(x,28),(x+8,28),(x+4,22)],K);c.line(x+4,22,x+9,28,GO)
    for i in range(4):
        y=80+i*9;c.poly([(58,y),(72,y),(65,y+7)],K);c.line(58,y+8,65,y+1,GO)
    for a in((64,4,2,20),(64,4,125,20)):c.line(*a,BD);c.line(a[0],a[1]+1,a[2],a[3]+1,ST)
    # cabin: two lit windows for eyes, an angry sun visor, a radiator grille full of teeth
    c.rect(41,43,61,60,K);c.rect(67,43,87,60,K);c.rect(43,45,59,58,GL);c.rect(69,45,85,58,GL);c.rect(43,45,59,47,WH);c.rect(69,45,85,47,WH)
    c.rect(51,49,57,57,RD);c.rect(71,49,77,57,RD);c.rect(53,51,55,55,EYE);c.rect(73,51,75,55,EYE)
    for d in range(6):c.line(38,36+d,62,45+d,K);c.line(90,36+d,66,45+d,K)
    c.rect(42,64,86,75,K)
    for x in range(43,85,7):c.poly([(x,64),(x+6,64),(x+3,70)],WH);c.poly([(x,75),(x+6,75),(x+3,71)],LTG)
    # warning stripes on the slewing ring, a number nobody painted there
    for x in range(54,77,6):c.poly([(x,78),(x+3,78),(x+1,81),(x-1,81)],K)
    # cable, hook block and chains down to the storey
    c.rect(14,30,15,48,K);c.rect(17,30,18,48,K);c.rect(10,46,22,55,K);c.rect(11,47,21,54,RD);c.rect(11,47,21,48,'#e8636d');c.rect(14,50,18,52,YE)
    c.rect(15,56,17,60,ST)
    for a in((16,59,1,66),(16,59,29,66)):c.line(*a,K);c.line(a[0],a[1]+1,a[2],a[3]+1,ST)
    c.rect(5,76,13,86,K);c.rect(6,77,12,85,GL);c.rect(6,77,8,79,WH);c.rect(18,76,25,92,K);c.rect(19,77,24,92,RD);c.px(23,85,YE)
    # counterweight: how many floors so far, in strokes
    for i in range(4):c.rect(108+i*4,36,109+i*4,46,K)
    c.line(105,46,123,36,K);c.line(105,47,123,37,K)
    for x,y in((104,101),(113,101),(104,118),(113,118)):c.rect(x,y,x+6,y+6,K);c.rect(x+1,y+1,x+5,y+5,YE if (x,y)==(113,101) else GL)
    # starter bars on top: ready for the next one
    for x in range(101,125,6):c.rect(x,86,x+1,91,CD)
    # red night lights and the shadow lines of a load that swings
    for x,y in((62,0),(0,16),(122,16)):c.rect(x,y,x+4,y+3,RD);c.px(x+1,y+1,'#f6a5a8')
    for x0,y0,x1,y1 in((33,70,37,68),(33,80,38,80),(33,90,37,92)):c.line(x0,y0,x1,y1,WH)
    c.g=[[v and snap(v) for v in row] for row in c.g];return c   # plain nearest tones: more colours than there are letters
LTG='#c9ced6'
FOES.update({'houserules':houserules,'onemorefloor':onemorefloor})
def rle(row):
    o='';i=0
    while i<len(row):
        j=i
        while j<len(row) and row[j]==row[i]:j+=1
        o+=row[i]+('{%d}'%(j-i-1) if j-i>3 else row[i]*(j-i-1));i=j
    return o
def build(only=()):
    """only: names to rewrite, every other stored foe stays as it is (python3 art/bigfoes.py mouse rat); empty = all"""
    out={};cells=[]
    for n,f in FOES.items():
        if only and n not in only:continue
        c=f();r,p=c.export();out[n]={'pal':p,'r':[rle(x) for x in r]};cells.append((n,r,p))
    ts=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game','03a-style-test.ts');t=open(ts).read()
    if only:
        kept=json.loads(re.search(r'/\*FOES\*/(.*?)/\*END FOES\*/',t,re.S)[1]);kept.update(out);out=kept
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
if __name__=='__main__':
    import sys
    build(sys.argv[1:])
