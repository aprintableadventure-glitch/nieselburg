from px import *
I='#b05a2a';MT='#c9ced6';MD='#7d838d';WH='#f4efe6';RD='#c8323b';YL='#f2c14e';GR='#5aa845';SIL='#e9ecef';BOARD='#24302a'
SH={I,MT,MD,WH,GR}
IFIX={'a':I,'b':dark(I),'c':light(I,.22),'m':MT,'u':dark(MT),'M':light(MT,.22),'n':MD,'v':dark(MD),'N':light(MD,.22),
 'w':WH,'e':dark(WH),'E':light(WH,.22),'g':GR,'G':dark(GR),'q':light(GR,.22),'r':RD,'Y':YL,'x':SIL,'z':BOARD}
def thick(c,x0,y0,x1,y1,col,w=2):
    for d in range(w):c.line(x0+d,y0,x1+d,y1,col)
def clear(c,x0,y0,x1,y1):c.rect(x0,y0,x1,y1,None)
def tee(c,long=0):c.rect(4,4,11,14+long,I);c.rect(1,4,3,8,I);c.rect(12,4,14,8,I);c.px(7,4,None);c.px(8,4,None)
def trou(c,top=8 if False else 1,bottom=14):c.rect(3,top,12,top+2,I);c.rect(3,top+3,7,bottom,I);c.rect(8,top+3,12,bottom,I);c.rect(7,top+5,8,bottom,None)
def cordv(c,col=MD):c.line(3,1,8,8,col);c.line(12,1,8,8,col)
D={}
def ic(f):D[f.__name__.rstrip('_')]=f;return f
# ---- head
@ic
def cap(c):c.ell(7,9,5,4,I);clear(c,0,10,15,15);c.rect(8,9,14,10,I);c.px(7,4,WH)
@ic
def bikehelmet(c):c.ell(8,9,6,5,I);clear(c,0,11,15,15);c.rect(5,5,5,9,WH);c.rect(9,4,9,9,WH);c.line(3,11,5,14,K)
@ic
def crown(c):c.rect(3,7,12,12,I);c.poly([(3,7),(3,2),(6,7)],I);c.poly([(6,7),(7.5,1),(9,7)],I);c.poly([(9,7),(12,2),(12,7)],I);c.px(7,9,RD);c.px(4,10,RD);c.px(11,10,RD)
@ic
def eyepatch(c):c.line(0,5,15,10,MD);c.ell(8,9,3,3,K);c.px(7,8,'#3a3f47')
@ic
def beanie(c):c.ell(8,10,6,6,I);clear(c,0,12,15,15);c.rect(2,10,14,12,I);c.rect(2,10,14,10,dark(I))
@ic
def visor(c):c.rect(2,6,10,7,I);c.poly([(8,8),(15,8),(15,11),(8,10)],light(I,.22));c.rect(1,6,1,8,I)
@ic
def bobble(c):beanie(c);c.ell(8,3,2,2,WH)
@ic
def buckethat(c):c.ell(8,8,4,4,I);clear(c,0,10,15,15);c.poly([(0,13),(3,9),(12,9),(15,13)],I)
@ic
def strawhat(c):c.rect(4,4,11,9,I);c.ell(8,11,7,2,I);c.rect(4,8,11,8,RD)
@ic
def hardhat(c):c.ell(8,10,6,6,I);clear(c,0,11,15,15);c.rect(0,11,15,12,I);c.line(8,4,8,10,dark(I))
@ic
def peakedcap(c):c.rect(1,4,14,8,I);c.rect(3,9,12,10,K);c.rect(5,11,13,12,K);c.px(7,6,YL);c.px(8,6,YL)
@ic
def sweatband(c):c.ell(8,8,6,4,I);c.ell(8,8,4,2,None)
# ---- main hand
@ic
def broom(c):thick(c,2,13,12,3,I);c.rect(12,2,13,3,dark(I))
@ic
def knife(c):c.poly([(5,10),(12,2),(14,3),(7,12)],MT);thick(c,1,14,5,10,I)
@ic
def rake(c):thick(c,1,14,9,6,I);c.line(8,1,14,7,MD);[c.px(x-1,y+1,MD) for x,y in((9,2),(11,4),(13,6))]
@ic
def poker(c):thick(c,1,14,11,4,I);c.line(12,3,14,2,I);c.px(14,4,I);c.px(13,5,I)
@ic
def hockey(c):thick(c,10,1,6,11,I);c.poly([(1,12),(7,11),(8,14),(1,15)],I)
@ic
def gloves(c):c.ell(8,7,5,5,I);c.ell(3,8,2,2,I);c.rect(5,12,11,14,WH)
@ic
def shears(c):c.poly([(7,8),(14,1),(15,2),(9,9)],MT);c.poly([(8,7),(14,1),(14,3),(9,9)],MT);c.ell(4,11,2,2,I);c.ell(7,13,2,2,I);c.px(4,11,None);c.px(7,13,None)
@ic
def pipe(c):thick(c,2,13,11,4,I,3)
@ic
def ropepost(c):c.rect(6,4,8,13,I);c.ell(7,3,2,2,I);c.ell(7,14,4,1,I);c.line(9,5,15,9,RD)
@ic
def darts(c):c.line(11,4,14,1,MT);thick(c,7,8,10,5,I);c.line(4,11,6,9,MD);c.poly([(0,12),(3,9),(5,11),(2,15)],light(I,.22))
@ic
def flag(c):c.line(3,1,3,15,MD);c.rect(4,2,13,8,I);[c.px(x,y,WH) for x in(5,7,9,11) for y in(3,5,7) if (x+y)%4==0]
@ic
def tableleg(c):c.rect(6,3,9,13,I);c.rect(5,1,10,2,MD);c.rect(5,14,10,14,K)
@ic
def wrench(c):thick(c,2,13,9,6,I);c.ell(11,4,3,3,MD);c.rect(11,1,12,4,None)
@ic
def cue(c):c.line(1,14,14,1,I);c.line(1,13,4,10,dark(I));c.px(14,1,WH);c.px(15,0,'#6fb7ff')
@ic
def newspaper(c):thick(c,2,12,11,3,WH,3);c.px(5,9,MD);c.px(7,7,MD);c.px(9,5,MD);c.line(4,11,6,9,RD)
@ic
def bikelock(c):c.rect(4,3,5,9,MT);c.rect(10,3,11,9,MT);c.rect(4,1,11,2,MT);c.rect(2,9,13,14,I);c.px(8,11,K);c.px(8,12,K)
@ic
def picker(c):c.line(2,14,13,3,MD);c.rect(12,1,14,3,I);c.px(1,13,I);c.px(3,15,I)
@ic
def lollysign(c):c.rect(7,9,8,15,WH);c.ell(8,5,5,5,RD);c.ell(8,5,3,3,I);c.rect(6,5,10,5,K)
@ic
def crowbar(c):thick(c,2,14,11,5,I);c.line(11,4,13,2,I);c.px(14,3,I);c.px(1,13,I)
# ---- off hand
@ic
def lid(c):c.ell(8,8,6,6,I);c.ell(8,8,4,4,dark(I));c.rect(6,7,10,8,MD)
@ic
def bumper(c):c.rect(1,5,14,10,I);c.rect(1,7,14,8,K);c.px(13,6,RD)
@ic
def torch(c):c.rect(2,6,9,10,I);c.rect(10,4,13,12,I);c.rect(14,5,14,11,WH);c.px(5,8,K)
@ic
def clipboard(c):c.rect(3,2,12,14,I);c.rect(4,4,11,13,WH);c.rect(6,1,9,3,MD);[c.line(5,y,10,y,MD) for y in(6,8,10)]
@ic
def chalkboard(c):c.rect(1,3,14,12,I);c.rect(2,4,13,11,BOARD);[c.line(x,6,x,9,WH) for x in(4,6,8)];c.line(3,9,9,6,WH)
@ic
def bottle(c):c.rect(5,6,10,14,I);c.rect(6,3,9,5,I);c.rect(6,1,9,2,WH);c.rect(5,9,10,11,WH)
@ic
def cashtin(c):c.rect(2,6,13,13,I);c.rect(2,6,13,7,dark(I));c.rect(6,9,9,9,K);c.px(12,11,YL)
@ic
def boxlid(c):c.rect(1,3,14,12,I);c.rect(5,6,10,9,WH);c.rect(6,7,9,8,I)
@ic
def umbrella(c):c.poly([(2,3),(5,1),(13,10),(10,13)],I);c.line(11,12,13,14,MD);c.px(14,13,MD)
@ic
def pad(c):c.rect(2,2,13,13,I);[c.px(x,y,dark(I)) for x in(4,8,12) for y in(4,8,12)];[c.px(x,y,dark(I)) for x in(6,10) for y in(6,10)]
@ic
def bell(c):c.ell(8,9,5,4,I);clear(c,0,11,15,15);c.rect(3,11,13,12,I);c.rect(7,3,8,4,MD);c.px(12,8,WH)
@ic
def chalk(c):c.rect(4,6,11,13,I);c.poly([(4,6),(7,3),(14,3),(11,6)],light(I,.22));c.poly([(11,6),(14,3),(14,10),(11,13)],dark(I))
# ---- body
@ic
def tee_(c):tee(c)
@ic
def hoodie(c):tee(c);c.ell(8,3,4,2,I);c.px(7,6,WH);c.px(8,6,WH);c.rect(5,11,10,12,dark(I))
@ic
def jacket(c):tee(c);[c.rect(4,y,11,y,dark(I)) for y in(7,10,13)];c.line(8,4,8,14,MT)
@ic
def hivis(c):tee(c);c.rect(4,8,11,8,SIL);c.rect(4,11,11,11,SIL);c.rect(1,6,3,6,SIL);c.rect(12,6,14,6,SIL)
@ic
def tracktop(c):tee(c);c.line(1,4,1,8,WH);c.line(14,4,14,8,WH);c.line(8,5,8,14,WH)
@ic
def windbreaker(c):tee(c);c.line(8,5,8,14,dark(I));c.px(6,4,WH);c.px(9,4,WH);c.rect(4,9,11,9,light(I,.22))
@ic
def cloak(c):c.poly([(5,1),(10,1),(14,15),(1,15)],I);c.rect(6,1,9,2,dark(I));c.px(7,3,YL)
@ic
def sportshirt(c):tee(c);c.px(6,4,WH);c.px(9,4,WH);c.rect(4,8,11,9,WH)
@ic
def fleece(c):tee(c);c.line(8,5,8,14,dark(I));c.rect(5,11,6,12,dark(I));c.rect(10,11,11,12,dark(I))
@ic
def smock(c):tee(c,1);c.rect(5,10,10,12,dark(I))
@ic
def waistcoat(c):c.rect(4,3,11,14,I);c.rect(7,3,8,14,WH);c.px(8,6,K);c.px(8,9,K);c.px(8,12,K);c.poly([(4,3),(7,3),(7,7)],WH)
@ic
def anorak(c):tee(c,1);c.ell(8,3,4,2,I);c.px(8,8,WH);c.px(8,11,WH)
@ic
def apron(c):c.rect(5,3,10,6,I);c.rect(3,7,12,15,I);c.line(5,3,3,0,K);c.line(10,3,12,0,K);c.rect(6,9,9,10,dark(I))
@ic
def labcoat(c):c.rect(3,2,12,15,I);c.rect(0,3,2,10,I);c.rect(13,3,15,10,I);c.line(6,2,8,7,dark(I));c.line(9,2,8,7,dark(I));c.line(8,7,8,15,dark(I))
@ic
def overalls(c):c.rect(5,3,10,7,I);c.rect(3,8,12,15,I);c.rect(7,11,8,15,None);c.line(5,3,4,0,I);c.line(10,3,11,0,I);c.px(5,4,YL);c.px(10,4,YL)
# ---- legs
@ic
def trousers(c):trou(c)
@ic
def joggers(c):trou(c);c.line(3,4,3,14,WH);c.line(12,4,12,14,WH)
@ic
def cargo(c):trou(c);c.rect(3,8,5,10,dark(I));c.rect(10,8,12,10,dark(I))
@ic
def shorts(c):trou(c,1,8)
@ic
def waders(c):trou(c,4,13);c.rect(4,1,11,4,I);c.line(4,1,3,0,K);c.line(11,1,12,0,K);c.rect(3,13,7,14,K);c.rect(8,13,12,14,K)
@ic
def tights(c):c.rect(4,1,11,3,I);c.rect(4,4,7,14,I);c.rect(8,4,11,14,I);c.rect(7,6,8,14,None)
@ic
def kneepads(c):trou(c);c.rect(3,8,6,9,MD);c.rect(9,8,12,9,MD)
@ic
def reflective(c):trou(c);c.rect(3,11,6,11,SIL);c.rect(9,11,12,11,SIL)
# ---- feet
@ic
def trainers(c):c.poly([(2,7),(7,6),(14,10),(14,12),(2,12)],I);c.rect(2,12,14,13,WH);c.px(7,8,WH);c.px(9,9,WH)
@ic
def boots(c):c.rect(4,2,9,12,I);c.rect(4,9,13,12,I);c.rect(4,13,14,14,K);c.px(12,10,MD)
@ic
def socks(c):c.rect(5,2,9,10,I);c.rect(5,10,13,13,I);c.rect(5,3,9,3,WH);c.rect(5,5,9,5,WH)
@ic
def shoes(c):c.poly([(1,8),(6,7),(14,10),(14,12),(1,12)],I);c.rect(1,12,14,13,dark(I));c.px(10,9,WH);c.px(11,9,WH)
@ic
def wellies(c):c.rect(4,1,9,12,I);c.rect(4,10,13,13,I);c.rect(4,1,9,2,dark(I));c.rect(4,14,13,14,K)
@ic
def studs(c):trainers(c);c.rect(2,12,14,13,K);[c.px(x,14,MT) for x in(3,6,10,13)]
# ---- neck
def ring(c,col=MD):c.ell(8,6,6,5,col);c.ell(8,6,5,4,None)
@ic
def pendant(c):ring(c);c.poly([(7,10),(10,10),(8.5,15)],I)
@ic
def chain(c):ring(c,I);[c.px(x,y,dark(I)) for y in range(16) for x in range(16) if c.get(x,y)==I and (x+y)%2]
@ic
def medal(c):c.poly([(3,0),(6,0),(9,8),(7,8)],RD);c.poly([(10,0),(13,0),(9,8),(7,8)],'#3b6fd1');c.ell(8,11,3,3,I);c.px(8,11,WH)
@ic
def whistle(c):ring(c);c.rect(4,10,11,13,I);c.rect(11,10,14,11,I);c.px(7,10,K)
@ic
def pouch(c):ring(c);c.ell(8,12,4,3,I);c.rect(6,9,10,9,dark(I));c.px(8,12,YL)
@ic
def lanyard(c):c.line(3,0,6,9,I);c.line(12,0,9,9,I);c.rect(4,9,11,15,WH);c.rect(5,10,7,12,'#6fb7ff');c.line(8,13,10,13,MD)
@ic
def bowtie(c):c.poly([(1,4),(7,7),(1,11)],I);c.poly([(14,4),(8,7),(14,11)],I);c.rect(6,6,9,9,dark(I))
@ic
def key(c):ring(c);c.ell(8,10,2,2,I);c.px(8,10,None);c.rect(8,12,8,15,I);c.px(9,14,I);c.px(9,15,I)
@ic
def opener(c):ring(c);c.rect(6,10,10,15,I);c.ell(8,11,1,1,None)
@ic
def scarf(c):c.rect(1,3,14,6,I);c.rect(10,7,13,14,I);[c.px(x,15,I) for x in(10,12)];c.rect(1,4,14,4,dark(I))
@ic
def tape(c):ring(c);c.ell(8,11,4,4,I);c.ell(8,11,1,1,MT);c.rect(12,12,15,13,YL)
@ic
def twine(c):ring(c,I);c.ell(8,13,1,1,I)
# ---- trinkets
@ic
def bottlecap(c):c.ell(8,8,6,6,I);[c.px(8+round(6.5*math.cos(a/8*6.283)),8+round(6.5*math.sin(a/8*6.283)),I) for a in range(8)];c.ell(8,8,3,3,light(I,.22))
@ic
def rabbitfoot(c):c.ell(9,10,4,5,I);c.ell(8,14,3,1,I);c.ell(6,3,2,2,MT);c.ell(6,3,1,1,None);c.line(7,5,8,6,MT)
@ic
def belt(c):c.rect(0,6,15,9,I);c.rect(5,4,10,11,YL);c.rect(7,6,8,9,None)
@ic
def rosette(c):c.poly([(5,9),(7,9),(4,15),(2,15)],RD);c.poly([(9,9),(11,9),(14,15),(12,15)],RD);c.ell(8,6,5,5,I);c.ell(8,6,2,2,WH)
@ic
def bigkey(c):c.ell(4,4,3,3,I);c.ell(4,4,1,1,None);thick(c,6,6,13,13,I);c.rect(10,12,11,14,I);c.rect(12,10,14,11,I)
@ic
def earpiece(c):c.ell(5,5,3,3,I);c.rect(5,5,6,6,K);[c.px(6+i,9+((i//1)%2),MD) for i in range(8)];c.line(8,9,14,14,MD)
@ic
def flights(c):[c.poly([(x,y-3),(x+3,y),(x,y+3),(x-3,y)],I) for x,y in((4,4),(11,6),(6,11))]
@ic
def thermos(c):c.rect(5,4,10,14,I);c.rect(5,1,10,3,MD);c.rect(5,8,10,9,MT)
@ic
def carrot(c):c.poly([(4,5),(9,4),(3,15)],I);c.line(7,4,10,0,GR);c.line(8,4,12,2,GR);c.line(6,4,6,1,GR)
@ic
def ball(c):c.ell(8,8,6,6,I);c.ell(8,7,2,2,WH);c.px(5,4,WH)
@ic
def token(c):c.ell(8,8,6,6,I);c.ell(8,8,4,4,dark(I));c.ell(8,8,3,3,I);c.rect(8,6,8,10,WH)
@ic
def ring_(c):c.ell(8,10,5,4,I);c.ell(8,10,3,2,None);c.poly([(6,5),(10,5),(8,2)],WH);c.rect(6,5,10,6,WH)
@ic
def sweet(c):c.ell(8,8,3,3,I);c.poly([(5,8),(1,5),(1,11)],light(I,.22));c.poly([(11,8),(15,5),(15,11)],light(I,.22))
@ic
def bag(c):c.rect(2,3,13,14,'#d7ded9');c.rect(2,3,13,4,'#6fb7ff');c.poly([(4,7),(11,7),(11,12),(4,12)],I);c.rect(4,9,11,9,GR)

# ---- tenants (0.65): materials, gadgets, carpentry, vending prizes
@ic
def wheel(c):c.ell(8,8,6,6,'#3a3f47');c.ell(8,8,3,3,I);c.ell(8,8,1,1,MD);c.line(2,14,5,11,MD)
@ic
def cable(c):c.ell(7,8,5,4,I);c.ell(7,8,3,2,None);c.ell(9,7,3,3,None);c.ell(9,7,4,4,I);c.ell(9,7,2,2,None);c.line(12,10,15,15,I);c.rect(0,1,2,3,MT)
@ic
def battery(c):c.ell(8,8,5,6,I);c.rect(6,1,9,2,MT);c.rect(7,6,8,10,WH);c.rect(5,8,10,8,WH)
@ic
def board(c):c.rect(1,3,14,12,GR);[c.line(x,4,x,11,YL) for x in(3,12)];c.rect(5,5,10,9,K);c.line(3,7,5,7,YL);c.line(10,7,12,7,YL);c.px(4,10,MT);c.px(11,4,MT)
@ic
def rags(c):c.poly([(1,14),(3,6),(8,9),(12,4),(15,14)],I);c.line(3,12,8,9,dark(I));c.line(8,9,13,12,dark(I));c.rect(6,11,9,12,WH)
@ic
def stuffing(c):[c.ell(x,y,3,3,I) for x,y in((5,9),(9,6),(11,10),(7,12))];c.px(8,5,WH);c.px(4,8,WH)
@ic
def silk(c):[c.line(8,8,8+round(7*math.cos(a*.785)),8+round(7*math.sin(a*.785)),I) for a in range(8)];c.ell(8,8,4,4,None);c.ell(8,8,4,4,I);c.ell(8,8,3,3,None);c.ell(8,8,1,1,I)
@ic
def plank(c):thick(c,2,13,12,3,I,3);c.px(4,11,MT);c.px(10,5,MT);c.line(3,12,11,4,dark(I))
@ic
def chairleg(c):c.rect(7,1,9,14,I);c.ell(8,4,2,1,I);c.ell(8,9,2,1,I);c.rect(6,14,10,15,dark(I))
@ic
def feather(c):c.poly([(3,14),(6,6),(12,1),(10,8)],I);c.line(2,15,11,2,WH)
@ic
def yarn(c):c.ell(8,9,6,6,I);[c.line(4,4+i*3,12,8+i*3,dark(I)) for i in range(3)];c.line(13,12,15,15,I)
@ic
def spoon(c):c.ell(4,4,3,2,MT);c.line(6,6,9,9,MT);c.line(9,9,9,14,MT);c.px(8,10,MT)
@ic
def can(c):c.poly([(4,3),(12,3),(10,8),(12,13),(4,13),(6,8)],I);c.rect(4,3,12,4,MT);c.rect(4,12,12,13,MT);c.line(6,8,10,8,dark(I))
@ic
def phone(c):c.rect(4,1,11,14,K);c.rect(5,2,10,12,I);c.line(5,4,10,10,WH);c.px(7,13,MD)
@ic
def earbuds(c):c.ell(4,4,2,2,WH);c.ell(11,4,2,2,WH);c.line(4,6,7,11,I);c.line(11,6,8,11,I);c.line(7,11,8,15,I)
@ic
def powerbank(c):c.rect(3,2,12,14,I);c.rect(5,4,10,5,'#6fb7ff');c.rect(5,7,6,7,GR);c.rect(8,7,9,7,GR);c.rect(6,15,9,15,MD)
@ic
def watch(c):c.rect(6,0,9,15,I);c.rect(4,4,11,11,K);c.rect(5,5,10,10,'#3a3f47');c.line(7,7,7,9,GR);c.line(8,8,9,8,GR)
@ic
def headphones(c):c.ell(8,8,6,6,I);c.ell(8,8,4,4,None);clear(c,0,9,15,15);c.rect(1,8,4,13,I);c.rect(11,8,14,13,I);c.rect(2,9,3,12,K);c.rect(12,9,13,12,K)
@ic
def tablet(c):c.rect(2,1,13,14,K);c.rect(3,2,12,12,I);c.line(3,9,8,2,WH);c.line(6,12,12,5,WH);c.px(8,13,MD)
@ic
def bat(c):c.poly([(2,10),(9,3),(12,6),(5,13)],I);thick(c,10,5,13,2,I);c.rect(13,1,14,2,K);c.line(4,11,10,5,dark(I))
@ic
def mallet(c):thick(c,2,14,9,7,I);c.rect(7,1,14,7,dark(I));c.rect(8,2,13,6,I)
@ic
def door(c):c.rect(2,1,13,14,I);c.rect(4,3,11,7,dark(I));c.rect(4,9,11,12,dark(I));c.px(11,8,YL)
@ic
def capsule(c):c.ell(8,8,6,6,I);clear(c,0,8,15,15);c.ell(8,8,6,6,None) if False else None;c.ell(8,9,6,5,WH);clear(c,0,0,15,8);c.ell(8,8,6,6,I);clear(c,0,9,15,15);c.ell(8,10,6,4,WH);c.rect(2,8,14,8,MD)
@ic
def plushie(c):c.ell(8,10,5,5,I);c.ell(8,5,4,3,I);c.ell(4,2,1,2,I);c.ell(12,2,1,2,I);c.px(6,5,K);c.px(10,5,K);c.px(8,6,RD);c.rect(7,12,9,12,light(I,.22))
@ic
def card(c):c.rect(3,1,12,14,'#24302a');c.rect(4,2,11,13,I);c.ell(8,7,2,2,YL);[c.px(x,y,WH) for x,y in((5,4),(10,11),(6,11),(10,3))]
@ic
def keyring(c):c.ell(5,5,4,4,MT);c.ell(5,5,2,2,None);c.rect(8,8,13,14,I);c.rect(9,9,12,10,YL)
@ic
def paddle(c):thick(c,1,14,9,6,I);c.poly([(8,5),(12,1),(15,4),(11,8)],I);c.line(9,6,13,2,dark(I))
@ic
def easel(c):c.rect(2,1,13,8,WH);c.rect(2,1,13,1,I);c.line(4,4,7,4,RD);c.line(4,6,11,6,MD);c.line(7,9,3,15,I);c.line(8,9,12,15,I);c.line(8,9,8,14,I)
@ic
def oar(c):c.line(1,15,9,7,I);c.line(2,15,10,7,I);c.poly([(9,7),(12,2),(15,1),(14,4),(10,8)],I);c.line(10,6,14,2,dark(I))
@ic
def wrappole(c):thick(c,2,14,10,6,MD);c.rect(9,1,14,7,'#d7ded9');c.line(9,4,14,4,WH);c.rect(9,1,14,1,I)
@ic
def rail(c):thick(c,1,13,13,1,I,3);[c.px(x,y,MD) for x,y in((4,10),(7,7),(10,4))]
@ic
def gem(c):c.poly([(2,5),(5,2),(10,2),(13,5),(7.5,13)],I);c.poly([(2,6),(13,6),(7.5,13)],dark(I));c.line(5,2,4,5,light(I,.22));c.line(10,2,11,5,light(I,.22));c.px(6,3,WH);c.px(7,3,WH)
@ic
def gemround(c):c.ell(8,8,6,6,I);c.ell(9,10,4,4,dark(I));c.ell(8,8,4,4,I);c.px(6,5,WH);c.px(5,6,WH);c.px(7,5,light(I,.22))
@ic
def gemsk(c):c.poly([(4,2),(11,2),(14,7),(11,13),(4,13),(1,7)],I);c.poly([(1,8),(14,8),(11,13),(4,13)],dark(I));c.line(4,2,2,7,light(I,.22));c.line(8,4,6,8,WH);c.line(6,8,9,8,WH);c.line(9,8,7,11,WH)
@ic
def biscuit(c):c.ell(8,8,6,6,I);c.ell(8,8,4,4,light(I,.22));[c.px(x,y,dark(I)) for x,y in((6,6),(10,6),(8,8),(6,10),(10,10))]
@ic
def bingocard(c):c.rect(1,1,14,14,WH);c.rect(1,1,14,3,I);[c.rect(2+4*i,5+3*j,4+4*i,6+3*j,MD) for i in range(3) for j in range(3)];c.ell(7,9,2,2,RD);c.ell(11,12,2,2,RD)
IFIX.update({'d':'#d7ded9','D':dark('#d7ded9'),'B':'#6fb7ff','o':dark('#6fb7ff'),'s':'#3b6fd1','S':dark('#3b6fd1'),'t':'#3a3f47','T':light('#d7ded9',.22),'O':light('#6fb7ff',.22),'Q':light(BOARD,.22),'Z':dark(BOARD),'R':dark(RD),'y':dark(YL),'F':light('#3b6fd1',.22),'k':K})
def make(name):
    c=C(16,16);D[name](c);c.shade(cols=SH|{'#d7ded9','#6fb7ff','#3b6fd1'});c.outline();r,P=c.export(IFIX)
    extra={k:P[k] for k in P if k not in IFIX}
    return r,P,extra
if __name__=='__main__':
    items=[];bad={}
    for n in D:
        r,P,ex=make(n)
        if ex:bad[n]=ex
        items.append((n,(r,dict(IFIX))))
    print('extra',bad)
    sheet(items,scale=4,cols=14,path='/tmp/icons.png')
