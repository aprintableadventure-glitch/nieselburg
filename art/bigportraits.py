"""Pinboard rollout part 3 (19.12.2026): 96x96 portraits in the chunky style, four moods each like portraits.py
(n neutral, h happy/smug, a annoyed, s surprised). Same people and looks as the 32x32 busts, one size up.
Run: python3 art/bigportraits.py  -> writes ST_PORT into src/game/03a-style-test.ts, preview /tmp/bigportraits.png"""
import json,re,os
from px import C,K,dark,light,render
from chunky import shade3,SK,EYE,WH
R='#d8343f';Y='#f4c430';MT='#c9ced6';MD='#7d838d'

def bust(top,skin=SK,neck=True):
    c=C(96,96)
    c.poly([(4,95),(10,80),(28,72),(68,72),(86,80),(92,95)],top)
    if neck:c.rect(40,60,56,76,skin)
    c.ell(48,40,24,26,skin);c.ell(24,44,3,6,skin);c.ell(72,44,3,6,skin)
    return c
def face(c,m,ey=40,my=57,skin=SK,brow=K,mouth=True,lips=None):
    L,Rx=36,56
    sh=dark(skin,.78);c.noshade.add(sh)
    if m=='h':
        for x in(L,Rx):c.rect(x,ey+2,x+4,ey+3,EYE);c.px(x-1,ey+4,EYE);c.px(x+5,ey+4,EYE)
        c.line(L-2,ey-6,L+6,ey-7,brow);c.line(Rx-2,ey-7,Rx+6,ey-6,brow)
        if mouth:c.rect(42,my,54,my+1,lips or EYE);c.rect(40,my-2,41,my-1,lips or EYE);c.rect(55,my-2,56,my-1,lips or EYE)
    elif m=='a':
        for x in(L,Rx):c.rect(x,ey+2,x+4,ey+5,EYE);c.px(x,ey+2,WH)
        c.line(L-3,ey-5,L+6,ey-1,brow);c.line(L-3,ey-4,L+6,ey,brow);c.line(Rx-2,ey-1,Rx+7,ey-5,brow);c.line(Rx-2,ey,Rx+7,ey-4,brow)
        if mouth:c.rect(42,my,54,my+1,lips or EYE);c.rect(40,my+2,41,my+3,lips or EYE);c.rect(55,my+2,56,my+3,lips or EYE)
    elif m=='s':
        for x in(L,Rx):c.rect(x-1,ey-1,x+5,ey+7,WH);c.rect(x,ey+1,x+4,ey+6,EYE);c.rect(x+1,ey+1,x+2,ey+2,WH)
        c.line(L-2,ey-9,L+6,ey-10,brow);c.line(Rx-2,ey-10,Rx+6,ey-9,brow)
        if mouth:c.ell(48,my+1,3,4,lips or EYE);c.ell(48,my+2,1,2,'#7a2a2a')
    else:
        for x in(L,Rx):c.rect(x,ey,x+4,ey+7,EYE);c.rect(x,ey,x+1,ey+1,WH)
        c.line(L-2,ey-6,L+6,ey-6,brow);c.line(Rx-2,ey-6,Rx+6,ey-6,brow)
        if mouth:c.rect(42,my,54,my+1,lips or sh)
    c.rect(46,ey+10,49,ey+11,sh)
def clear_face(c,skin=SK):
    # hair never covers the eyes and brows: the face window inside the head goes back to skin
    for y in range(31,48):
        for x in range(30,67):
            if ((x-48)/24)**2+((y-40)/26)**2<=1 and c.g[y][x] is not None:c.g[y][x]=skin
def make(draw,post,clear=True):
    out={}
    for m in 'nhas':
        c=draw()
        if clear:clear_face(c)
        shade3(c);post(c,m);out[m]=c
    return out
def specs(c,col,ey=40):
    for x in(33,53):c.rect(x,ey-3,x+10,ey-3,col);c.rect(x,ey+10,x+10,ey+10,col);c.rect(x,ey-3,x,ey+10,col);c.rect(x+10,ey-3,x+10,ey+10,col)
    c.rect(44,ey+1,52,ey+1,col)

def dale():
    HA='#6b5a48';TOP='#9aa3ad'
    def d():
        c=bust(TOP);c.ell(48,73,10,4,SK)
        c.rect(26,28,31,46,HA);c.rect(65,28,70,46,HA)
        for i,y in enumerate((18,21,24)):c.line(28+i,y+5,66-i*3,y,HA);c.line(28+i,y+6,66-i*3,y+1,HA)
        c.ell(40,86,4,3,'#c9b36a');c.rect(76,82,86,95,'#2b2f36');c.px(80,86,R);c.px(80,90,'#6fb7ff')
        return c
    def p(c,m):
        face(c,m,brow=dark(HA,.75),my=58)
        for x,y in((34,55),(38,59),(43,61),(48,62),(53,61),(58,59),(62,55),(36,51),(60,51),(41,64),(55,64),(46,65),(50,65)):c.rect(x,y,x+1,y,'#8b6e58')
        if m=='n':c.rect(35,40,41,41,dark(SK,.85));c.rect(55,40,61,41,dark(SK,.85))
    return make(d,p)
def sharon():
    HA='#c98a4a';TOP='#e05a9a'
    def d():
        c=C(96,96);c.ell(48,40,40,34,HA);c.rect(10,40,26,80,HA);c.rect(70,40,86,80,HA)
        for x,y in((12,78),(26,82),(70,82),(84,78),(8,50),(88,50),(20,10),(76,10),(48,6)):c.ell(x,y,7,7,HA)
        b=bust(TOP);[[c.px(x,y,b.g[y][x]) for x in range(96) if b.g[y][x]] for y in range(96)]
        c.ell(48,20,22,9,HA);c.poly([(26,22),(44,16),(30,36)],HA)
        c.poly([(40,72),(48,82),(56,72)],SK)
        c.rect(70,78,86,95,'#e7e2cf');c.rect(72,82,84,86,'#b9bfc8');c.rect(72,89,78,91,Y)
        return c
    def p(c,m):
        face(c,m,brow='#8a5a2a',lips=R)
        for x in(35,55):c.px(x-1,38,EYE);c.px(x+6,37,EYE)
        for x in(23,73):c.ell(x,54,4,4,Y);c.ell(x,54,2,2,None) if False else None;c.ell(x,54,2,2,SK)
        c.rect(30,50,32,51,'#f07a9a');c.rect(64,50,66,51,'#f07a9a')
    return make(d,p)
def vance():
    HB='#d9d2c0';BL='#5a2f4a'
    def d():
        c=bust(BL);c.poly([(38,72),(48,90),(58,72)],WH)
        c.ell(48,28,26,18,HB);c.rect(20,28,28,66,HB);c.rect(68,28,76,66,HB);c.poly([(26,24),(62,14),(36,36)],HB);c.poly([(62,14),(72,20),(70,30)],HB)
        c.ell(66,84,3,3,Y);c.ell(66,84,1,1,R)
        return c
    def p(c,m):
        face(c,m,brow='#8a7a5a',lips=R)
        for x in(35,55):c.px(x-1,38,EYE);c.px(x+6,37,EYE)
        c.ell(23,60,2,2,WH);c.ell(73,60,2,2,WH)
        if m=='h':c.ell(60,46,1,1,Y)
    return make(d,p)
def gloria():
    HA='#5a3a2a';TOP='#3b6fd1'
    def d():
        c=bust(TOP);c.ell(48,26,26,17,HA);c.ell(48,8,10,7,HA);c.rect(22,26,27,52,HA);c.rect(69,26,74,52,HA)
        c.rect(58,80,74,88,Y);c.rect(60,83,72,85,'#1f3a7a')
        return c
    def p(c,m):face(c,m,brow=HA);specs(c,MD)
    return make(d,p)
def pulent():
    def d():
        c=bust(WH);c.rect(26,0,70,18,WH);c.ell(32,4,9,7,WH);c.ell(48,2,9,7,WH);c.ell(64,4,9,7,WH);c.rect(26,18,70,22,'#d7ded9')
        c.rect(24,26,28,44,MD);c.rect(68,26,72,44,MD)
        for y in(78,86,94):c.ell(40,y,1,1,K);c.ell(56,y,1,1,K)
        return c
    def p(c,m):
        face(c,m,ey=38,my=60,brow=MD)
        c.ell(48,53,14,3,MD);c.ell(34,55,3,2,MD);c.ell(62,55,3,2,MD)
    return make(d,p)
def annen():
    HA='#c9ced6';TOP='#2f6b4a'
    def d():
        c=bust(TOP);c.ell(48,26,26,17,HA);c.ell(48,8,10,9,HA);c.rect(22,26,27,48,HA);c.rect(69,26,74,48,HA)
        c.rect(38,70,58,74,'#e9e3c8')
        for x in range(38,60,4):c.ell(x,77,1,1,WH)
        return c
    def p(c,m):face(c,m,brow=MD);c.rect(33,54,35,55,dark(SK,.85));c.rect(61,54,63,55,dark(SK,.85))
    return make(d,p)
def gaz():
    def d():
        c=bust(WH);c.rect(8,78,24,95,SK);c.rect(72,78,88,95,SK)
        c.line(36,72,48,86,Y);c.line(37,72,49,86,Y);c.line(60,72,48,86,Y);c.line(59,72,47,86,Y);c.ell(48,88,2,2,Y)
        c.ell(48,38,26,28,SK)
        return c
    def p(c,m):
        face(c,m,my=60)
        for x,y in((34,58),(39,62),(44,64),(48,64),(52,64),(57,62),(62,58),(32,54),(64,54),(40,66),(56,66)):c.rect(x,y,x+1,y,dark(SK,.8))
        if m=='n':c.rect(33,32,43,34,K);c.rect(53,32,63,34,K)
    return make(d,p)
def eileen():
    HA='#e9ecef';TOP='#8a5ab8'
    def d():
        c=bust(TOP);c.ell(48,28,27,20,HA)
        for x,y in((24,26),(72,26),(34,12),(62,12),(48,9),(22,40),(74,40)):c.ell(x,y,7,7,HA)
        c.ell(28,82,3,3,Y);c.ell(28,82,1,1,R)
        return c
    def p(c,m):face(c,m,brow=MD);specs(c,Y);c.line(33,50,24,70,Y)
    return make(d,p)
def tiffani():
    HA=Y;TOP='#e05a9a'
    def d():
        c=bust(TOP);c.ell(48,28,26,18,HA);c.rect(68,28,76,72,HA);c.ell(72,74,5,6,HA);c.rect(20,28,26,50,HA);c.poly([(26,22),(56,16),(34,36)],HA)
        return c
    def p(c,m):
        face(c,m,brow='#b08a2a',lips=R)
        for x in(35,55):c.px(x-1,38,EYE);c.px(x+6,37,EYE)
        c.ell(23,54,2,3,'#7ad1d9')
    return make(d,p)
def mo():
    HA='#2b2420';TOP='#3b6fd1'
    def d():
        c=bust(TOP);c.ell(48,22,24,12,HA);c.rect(22,22,26,42,HA);c.rect(70,22,74,42,HA)
        c.rect(26,50,70,62,HA);c.ell(48,62,20,8,HA);c.rect(40,74,56,80,WH)
        return c
    def p(c,m):
        face(c,m,brow=HA,mouth=False)
        c.rect(40,56,56,58,SK);c.rect(42,57,54,57,EYE if m!='s' else '#7a2a2a')
    return make(d,p)
def jess():
    HA='#8c3a2a';TOP='#c9b29a'
    def d():
        c=bust(TOP);c.ell(48,26,27,17,HA);c.rect(18,26,26,62,HA);c.rect(70,26,78,62,HA)
        c.rect(24,18,72,26,'#3a3f47');c.rect(30,19,42,25,'#9fd3ff');c.rect(54,19,66,25,'#9fd3ff')
        c.rect(40,78,56,84,'#8c5a34')
        return c
    def p(c,m):face(c,m,brow=HA);[c.rect(x,52,x+1,53,dark(SK,.8)) for x in(32,35,38,58,61,64)]
    return make(d,p)
def batrick():
    TOP='#c8323b';CAP='#5a4a3a';BE='#9a6a3a'
    def d():
        c=bust(TOP)
        for x in(26,40,56,70):c.rect(x,72,x+1,95,'#7a1f26')
        c.rect(4,84,92,85,'#7a1f26')
        c.rect(22,10,74,24,CAP);c.rect(18,22,78,26,CAP)
        c.rect(26,48,70,62,BE);c.ell(48,62,20,8,BE);c.rect(72,28,74,38,Y)
        return c
    def p(c,m):
        face(c,m,brow=BE,mouth=False)
        c.rect(42,57,54,58,EYE if m!='s' else '#7a2a2a')
    return make(d,p)
def ray():
    def d():
        c=C(96,96);c.poly([(4,95),(10,80),(28,72),(68,72),(86,80),(92,95)],'#2b2f35');c.ell(48,40,22,25,'#1b1f27')
        c.rect(18,16,78,22,'#2b2f35');c.rect(28,2,68,16,'#2b2f35');c.noshade.add('#1b1f27');return c
    def p(c,m):
        e=Y;{'n':lambda:(c.rect(38,40,41,42,e),c.rect(55,40,58,42,e)),
             'h':lambda:(c.rect(38,40,41,41,e),c.rect(36,42,37,43,e),c.rect(55,40,58,41,e),c.rect(59,42,60,43,e)),
             'a':lambda:(c.rect(36,42,42,43,e),c.rect(54,42,60,43,e)),
             's':lambda:(c.rect(37,38,42,43,e),c.rect(54,38,59,43,e))}[m]()
    return make(d,p,clear=False)
def krystal():
    TEAL='#2f8a8a';HA='#3a2a3a';SILV='#c9ced6'
    def d():
        c=bust(TEAL);c.ell(48,28,27,19,HA);c.rect(18,28,26,62,HA);c.rect(70,28,78,62,HA)
        c.line(36,12,30,30,SILV);c.line(38,12,32,30,SILV);c.line(40,12,34,30,SILV)
        c.rect(38,72,58,76,WH);c.ell(48,82,2,2,Y)
        return c
    def p(c,m):
        face(c,m,brow=HA)
        c.ell(58,44,7,7,'#8a8f96');c.ell(58,44,5,5,'#9fd3ff');c.rect(55,41,56,42,WH);c.line(64,44,72,36,'#8a8f96')
        c.ell(23,52,2,2,Y);c.ell(23,57,2,2,'#7ad1d9');c.ell(73,52,2,2,Y);c.ell(73,57,2,2,'#7ad1d9')
    return make(d,p)
def hedda():
    # N8 part 1 (20.12.2026): Hedda of Second Chance, same look as her 32x32 bust
    ROSE='#c87a8a';GREY='#c9ced6';GL='#8a8f96'
    def d():
        c=bust(ROSE);c.ell(48,12,12,9,GREY);c.ell(48,28,26,16,GREY);c.rect(22,28,28,52,GREY);c.rect(68,28,74,52,GREY)
        c.poly([(34,72),(28,95),(32,95),(38,74)],Y);c.poly([(62,72),(68,95),(64,95),(58,74)],Y)
        for y in(80,88):c.ell(48,y,2,2,WH)
        return c
    def p(c,m):
        face(c,m,brow=GL)
        specs(c,GL);c.line(66,50,74,70,GL)
    return make(d,p)
def volker():
    # N8 part 2 (20.12.2026): Volker of Spoke & Sons, same look as his 32x32 bust
    ORG='#e07a2e';GREY='#9aa3ad';CAP='#2b6a8a';MTL='#c9ced6'
    def d():
        c=bust(ORG);c.rect(22,10,74,22,CAP);c.rect(60,20,84,26,CAP)
        c.ell(48,60,20,10,GREY);c.rect(24,44,30,58,GREY);c.rect(66,44,72,58,GREY)
        c.rect(22,80,26,95,MTL);c.rect(19,76,29,80,MTL);c.rect(23,76,25,78,ORG)  # spanner in the chest pocket
        for x in(40,56):c.rect(x,72,x+2,95,dark(ORG,.8))  # overall straps
        return c
    def p(c,m):
        face(c,m,brow=GREY,mouth=False)
        c.rect(42,58,54,59,EYE if m!='s' else '#7a2a2a');c.rect(64,46,68,48,'#3a3f47')  # mouth in the beard, grease smudge
    return make(d,p)
def selin():
    # N8 part 3 (20.12.2026): Selin of Display Doctor, same look as her 32x32 bust
    COAT='#f4efe6';HA='#2a1f2a';TEAL='#2fa3a3'
    def d():
        c=bust(COAT);c.ell(48,28,26,18,HA);c.rect(22,28,28,56,HA);c.rect(68,28,74,56,HA);c.ell(78,48,6,12,HA)
        c.rect(24,20,72,24,TEAL);c.ell(48,16,7,5,'#9fd3ff');c.rect(45,13,47,14,WH)  # magnifier band
        c.rect(36,72,60,76,TEAL);c.rect(60,82,70,86,'#3b6fd1')  # collar, "Dr." on the pocket
        return c
    def p(c,m):
        face(c,m,brow=HA)
    return make(d,p)

def norbert():
    # N8 part 4 (20.12.2026): Norbert of CopyFix, same look as his 32x32 bust
    SHIRT='#9fc3e6';HAIR='#8a7a6a';TIE='#c8323b';GL='#2b2f35'
    def d():
        c=bust(SHIRT);c.rect(28,18,68,21,HAIR);c.rect(24,22,28,40,HAIR);c.rect(68,22,72,40,HAIR)
        c.poly([(44,72),(52,72),(54,95),(42,95)],TIE);c.rect(42,70,54,76,TIE)  # the tie
        c.line(74,26,80,40,'#3b6fd1');c.line(75,26,81,40,'#3b6fd1')  # a pen behind the ear
        return c
    def p(c,m):
        face(c,m,brow=HAIR)
        for x in(32,52):
            c.rect(x,35,x+12,37,GL);c.rect(x,45,x+12,47,GL);c.rect(x,35,x+2,47,GL);c.rect(x+10,35,x+12,47,GL)
        c.rect(44,40,52,41,GL)  # thick glasses
    return make(d,p)

def uwe():
    # N8 part 5 (20.12.2026): Uwe Glück of Glück's Grill, same look as his 32x32 bust
    APRON='#e0782a';FR='#9aa3ad';VEST='#f4efe6'
    def d():
        c=bust(VEST);c.rect(22,30,28,50,FR);c.rect(68,30,74,50,FR)
        c.poly([(30,72),(66,72),(70,95),(26,95)],APRON);c.rect(34,64,38,72,APRON);c.rect(58,64,62,72,APRON)
        c.rect(68,66,82,74,'#c8323b')  # towel on the shoulder
        return c
    def p(c,m):
        face(c,m,brow=FR)
        c.rect(36,54,60,57,'#5a4a3a');c.rect(33,56,36,60,'#5a4a3a');c.rect(60,56,63,60,'#5a4a3a')  # the moustache
    return make(d,p)

CH={'dale':dale,'sharon':sharon,'vance':vance,'gloria':gloria,'pulent':pulent,'annen':annen,'gaz':gaz,'eileen':eileen,'tiffani':tiffani,'mo':mo,'jess':jess,'batrick':batrick,'ray':ray,'krystal':krystal,'hedda':hedda,'volker':volker,'selin':selin,'norbert':norbert,'uwe':uwe}

# ---------------- G2 (Paket 5, 21.12.2026): portraits for the small lodgers (neutral only, shown on their cards), Gran at the
# fountain and the two faction leaders of Hafenost. Built from one parametric bust: hair style, colours, a prop ----------------
SKD='#c4926a';SKB='#9a6a4c'
def hair(c,st,hc):
    if st in('short','spiky','buzz','bun','ponytail','bob','long','side','curly','perm','slick'):
        if st=='buzz':c.ell(48,22,25,11,hc);return
        if st=='side':c.rect(22,30,28,50,hc);c.rect(68,30,74,50,hc);[c.line(30,20+i*3,66,16+i*3,hc) for i in range(2)];return
        if st in('curly','perm'):
            r=8 if st=='curly' else 6
            for x,y in((26,26),(36,14),(48,10),(60,14),(70,26),(22,40),(74,40),(30,20),(66,20),(48,18)):c.ell(x,y,r,r,hc)
            return
        c.ell(48,24,26,15,hc);c.rect(22,24,28,46,hc);c.rect(68,24,74,46,hc)
        if st=='spiky':[c.poly([(x-6,16),(x,0),(x+6,16)],hc) for x in(30,42,54,66)]
        if st=='bun':c.ell(48,6,10,8,hc)
        if st=='ponytail':c.ell(78,40,7,14,hc);c.ell(76,24,5,5,hc)
        if st=='bob':c.rect(20,30,28,62,hc);c.rect(68,30,76,62,hc)
        if st=='long':c.rect(18,30,28,84,hc);c.rect(68,30,78,84,hc)
        if st=='slick':c.poly([(24,22),(72,12),(74,28)],hc)

def look_face(c,look,skin,brow,lips=None):
    """a character's own neutral face (Lutz 21.12.2026: different expressions): repaint eyes, brows and mouth"""
    L,Rx,ey,my=36,56,40,57;sh=dark(skin,.78);ml=lips or EYE
    for y in range(ey-9,my+5):
        for x in range(32,66):
            v=c.g[y][x]
            if v is not None and v!=skin and (y<ey+9 or 40<=x<=57) and not (46<=x<=49 and ey+10<=y<=ey+11):
                # keep glasses frames out of the way: only repaint pixels inside the eye/brow/mouth boxes
                if (ey-9<=y<=ey+8 and (L-3<=x<=L+7 or Rx-3<=x<=Rx+7)) or (my-3<=y<=my+4 and 39<=x<=57):c.g[y][x]=skin
    def eyes_open(dy=0,h=7):
        for x in(L,Rx):c.rect(x,ey+dy,x+4,ey+dy+h-1,EYE);c.rect(x,ey+dy,x+1,ey+dy+1,WH)
    if look=='tired':
        for x in(L,Rx):c.rect(x,ey+3,x+4,ey+6,EYE);c.rect(x-1,ey+2,x+5,ey+2,sh);c.rect(x,ey+9,x+4,ey+9,sh)
        c.line(L-2,ey-4,L+6,ey-3,brow);c.line(Rx-2,ey-3,Rx+6,ey-4,brow);c.rect(44,my,52,my+1,sh)
    elif look=='grumpy':
        eyes_open(2,5);c.line(L-3,ey-5,L+6,ey-1,brow);c.line(L-3,ey-4,L+6,ey,brow);c.line(Rx-2,ey-1,Rx+7,ey-5,brow);c.line(Rx-2,ey,Rx+7,ey-4,brow)
        c.rect(42,my+1,54,my+2,ml);c.rect(40,my+3,41,my+4,ml);c.rect(55,my+3,56,my+4,ml)
    elif look=='cheery':
        for x in(L,Rx):c.rect(x,ey+3,x+4,ey+4,EYE);c.px(x-1,ey+5,EYE);c.px(x+5,ey+5,EYE)
        c.line(L-2,ey-7,L+6,ey-8,brow);c.line(Rx-2,ey-8,Rx+6,ey-7,brow)
        c.rect(41,my-1,55,my,ml);c.rect(43,my+1,53,my+2,'#97242c');c.rect(39,my-3,40,my-2,ml);c.rect(56,my-3,57,my-2,ml)
        c.rect(30,my-6,33,my-5,'#e8636d');c.rect(63,my-6,66,my-5,'#e8636d')
    elif look=='sly':
        c.rect(L,ey+2,L+4,ey+6,EYE);c.rect(L,ey+2,L+1,ey+3,WH);c.rect(Rx,ey+4,Rx+4,ey+6,EYE)
        c.line(L-2,ey-8,L+6,ey-10,brow);c.line(Rx-2,ey-3,Rx+6,ey-3,brow);c.rect(44,my,54,my+1,ml);c.rect(55,my-2,56,my-1,ml)
    elif look=='nosy':
        for x in(L,Rx):c.rect(x-1,ey-1,x+5,ey+7,WH);c.rect(x+1,ey+1,x+4,ey+5,EYE);c.px(x+1,ey+1,WH)
        c.line(L-2,ey-10,L+6,ey-11,brow);c.line(Rx-2,ey-11,Rx+6,ey-10,brow);c.ell(48,my+1,2,2,ml)
    elif look=='stern':
        eyes_open(1,6);c.rect(L-3,ey-5,L+7,ey-4,brow);c.rect(Rx-3,ey-5,Rx+7,ey-4,brow);c.rect(41,my,55,my+1,ml)
    elif look=='dreamy':
        for x in(L,Rx):c.rect(x,ey,x+4,ey+5,EYE);c.rect(x+2,ey,x+3,ey+1,WH)
        c.line(L-2,ey-8,L+6,ey-8,brow);c.line(Rx-2,ey-8,Rx+6,ey-8,brow);c.rect(44,my,52,my,ml);c.px(43,my-1,ml);c.px(53,my-1,ml)
    elif look=='smug':
        for x in(L,Rx):c.rect(x,ey+3,x+4,ey+6,EYE);c.rect(x-1,ey+2,x+5,ey+2,EYE)
        c.line(L-2,ey-5,L+6,ey-7,brow);c.line(Rx-2,ey-7,Rx+6,ey-5,brow);c.rect(43,my,53,my+1,ml);c.rect(54,my-2,55,my-1,ml);c.rect(41,my-1,42,my,ml)
    elif look=='shout':
        eyes_open(0,7);c.line(L-3,ey-6,L+6,ey-3,brow);c.line(Rx-2,ey-3,Rx+7,ey-6,brow);c.rect(42,my-2,54,my+4,EYE);c.rect(44,my+2,52,my+3,'#e8636d');c.rect(43,my-2,53,my-2,WH)
def person(top,st='short',hc='#5e3f28',skin=SK,glasses=None,brow=None,lips=None,beard=None,draw=None,moods='nhas',look=None):
    def d():
        c=bust(top,skin)
        if st=='long':c.rect(18,30,28,84,hc);c.rect(68,30,78,84,hc)
        c.ell(48,40,24,26,skin);c.ell(24,44,3,6,skin);c.ell(72,44,3,6,skin)
        hair(c,st,hc)
        if draw:draw(c)
        return c
    def pp(c,m):
        face(c,m,skin=skin,brow=brow or dark(hc,.75),lips=lips)
        if look and m=='n':look_face(c,look,skin,brow or dark(hc,.75),lips)
        if beard:
            for y in range(56,70):
                for x in range(28,69):
                    if ((x-48)/22)**2+((y-50)/20)**2<=1 and y>=56 and c.g[y][x] in(skin,dark(skin,.78)) and not(41<=x<=55 and 57<=y<=59):c.g[y][x]=beard
        if glasses:specs(c,glasses)
    out={}
    for m in moods:
        c=d();clear_face(c,skin);
        # keep the hat brim / headband drawn by draw() over the face window
        if draw:draw(c)
        shade3(c);pp(c,m);out[m]=c
    return out
def _guenther():return person('#8a6142','side','#a99b8b',glasses='#474d58',draw=lambda c:(c.rect(64,78,80,95,'#3b6fd1'),c.rect(66,82,78,82,WH),c.rect(66,86,76,86,WH)),look='sly')
def _waltraud():return person('#177d7d','bun','#9aa3ad',draw=lambda c:(c.rect(34,4,62,12,WH),c.rect(46,5,50,11,R),c.rect(44,7,52,9,R),c.rect(38,76,58,80,WH)),look='tired')
def _kevin():return person('#1b1b22','spiky','#2b2f36',draw=lambda c:(c.rect(40,78,56,90,R),c.line(70,70,88,94,'#e8c088'),c.line(72,70,90,94,'#e8c088'),c.line(10,94,26,70,'#e8c088'),c.line(12,94,28,70,'#e8c088')),look='shout')
def _brigitte():return person('#2c4ba6','short','#d8ccbf',draw=lambda c:(c.ell(48,16,27,13,'#c8323b'),c.rect(22,16,74,24,'#c8323b'),c.rect(60,24,66,30,'#c8323b'),c.rect(80,40,84,95,'#8a6142'),[c.rect(x,78,x+1,82,'#faea9c') for x in(34,40)]),look='stern')
def _uwe():return person('#97242c','buzz','#6e4632',skin=SKD,beard='#3e2a1f',draw=lambda c:(c.rect(4,66,34,95,'#cc9450'),c.rect(4,74,34,76,'#a0703a'),c.rect(12,82,26,86,'#1b1b22')),look='dreamy')
def _poelzl():return person('#673c92','perm','#c9ced6',glasses='#c49a22',lips=R,draw=lambda c:(c.line(33,50,26,80,'#c49a22'),c.line(63,50,70,80,'#c49a22'),c.rect(40,74,56,80,WH)),look='grumpy')
def _lars():return person('#8a6142','short','#3e2a1f',beard='#5e3f28',draw=lambda c:(c.ell(48,20,26,14,'#2e7a3e'),c.rect(22,22,74,28,'#177d7d'),c.rect(70,76,84,92,WH),c.rect(72,78,82,82,'#8a6142')),look='smug')
def _fredi():return person('#f2c14e','slick','#1b1b22',beard=None,draw=lambda c:(c.poly([(40,72),(48,84),(56,72)],'#c8323b'),c.line(32,74,48,90,'#c49a22'),c.line(64,74,48,90,'#c49a22')),look='sly')
def _hildegard():return person('#ee7ab4','curly','#d8ccbf',lips=R,draw=lambda c:(c.rect(70,40,78,70,'#2b2f36'),c.rect(72,44,76,64,'#6fa0f0')),look='nosy')
def _bodo():return person('#c8323b','buzz','#5e3f28',skin=SKD,draw=lambda c:(c.rect(22,18,74,22,WH),c.rect(4,78,24,95,SKD),c.rect(72,78,92,95,SKD),c.rect(36,60,60,76,SKD)),look='cheery')
def _renate():return person('#2e7a3e','bob','#f2c14e',lips=R,draw=lambda c:(c.rect(66,80,84,95,'#faea9c'),[c.rect(68,y,82,y,'#c8323b') for y in(84,88,92)]),look='smug')
def _juergen():return person('#6e4a24','short','#7d7267',beard='#7d7267',draw=lambda c:(c.ell(48,20,28,10,'#2e7a3e'),c.rect(18,22,78,26,'#2e7a3e'),c.rect(12,80,28,95,'#9aa3ad'),c.line(16,78,24,72,'#e8636d')),look='dreamy')
def _jasmin():return person('#ee7ab4','ponytail','#3e2a1f',skin=SKB,draw=lambda c:(c.rect(22,20,74,24,'#2db3a6'),c.rect(26,76,34,95,WH),c.rect(62,76,70,95,WH)),look='cheery')
def _detlef():return person('#474d58','short','#7d7267',glasses='#1b1b22',draw=lambda c:(c.ell(48,20,26,12,'#3b6fd1'),c.rect(48,24,84,28,'#3b6fd1'),c.rect(36,78,60,94,'#1b1b22'),c.ell(48,86,5,5,'#6fa0f0'),c.px(56,80,R)),look='nosy')
def _marianne():return person('#f6a5a8','bun','#c8323b',lips=R,draw=lambda c:(c.rect(30,74,66,95,WH),c.rect(64,82,88,95,'#a8d6ff'),c.rect(64,82,88,84,'#3b6fd1')),look='cheery')
def _klausdieter():return person('#52a84a','side','#fbf7ee',glasses='#474d58',draw=lambda c:(c.line(6,94,26,70,'#9aa3ad'),c.line(10,94,30,70,'#9aa3ad'),c.rect(8,84,14,95,R)),look='stern')
def _gisela():return person('#9a6dcf','perm','#a99b8b',lips=R,draw=lambda c:([c.rect(x,0,x+1,95,'#f4efe6') for x in range(0,18,4)],[c.rect(x,0,x+1,95,'#f4efe6') for x in range(80,96,4)]),look='nosy')
def _gernot():return person('#2c4ba6','short','#a99b8b',beard='#fbf7ee',draw=lambda c:(c.poly([(22,24),(48,-2),(74,24)],R),c.rect(76,70,80,95,'#8a6142'),c.line(78,70,72,60,'#8a6142'),c.line(78,70,86,60,'#8a6142')),look='grumpy')
def _gran():return person('#bf3f85','curly','#fbf7ee',glasses='#c49a22',moods='nhas',draw=lambda c:(c.ell(48,14,24,9,'#2c4ba6'),c.rect(26,14,70,22,'#2c4ba6'),c.line(80,30,92,95,'#8a6142'),c.line(80,30,70,10,'#c9ced6')),look='cheery')
def _brunhilde():return person('#c8323b','short','#cc6526',moods='nhas',draw=lambda c:(c.rect(30,72,66,95,'#f2c14e'),c.rect(34,76,62,80,'#c8323b'),c.rect(70,74,92,88,'#9aa3ad'),c.poly([(84,74),(95,66),(95,96),(84,88)],'#c9ced6')),look='stern')
def _fkevin():return person('#2b2f36','slick','#a0703a',moods='nhas',draw=lambda c:(c.poly([(40,72),(48,95),(56,72)],WH),c.rect(46,72,50,95,'#3b6fd1'),c.rect(22,36,26,58,'#1b1b22'),c.line(26,58,38,62,'#1b1b22'),c.rect(37,61,40,63,'#474d58')),look='smug')
# faction traders in Hafenost (G2 part 2, 21.12.2026): Fitter Dot (Union Workshop) and Procurement Officer Tamsin (Management Store)
def _dot():return person('#4a7ea6','short','#c9ced6',skin=SKD,draw=lambda c:(c.ell(48,18,26,11,'#c8323b'),c.rect(22,18,74,26,'#c8323b'),[c.rect(x,20,x+1,25,'#97242c') for x in range(26,72,6)],c.ell(48,7,5,4,'#c8323b'),c.rect(26,72,32,95,'#2c4ba6'),c.rect(64,72,70,95,'#2c4ba6'),c.ell(40,84,5,5,'#c8323b'),c.rect(38,83,42,85,'#fbf7ee'),c.rect(70,62,76,95,'#9aa3ad'),c.rect(67,58,79,64,'#9aa3ad'),c.rect(71,56,75,60,'#4a7ea6'),c.line(74,26,82,18,'#f2c14e'),c.px(82,18,'#1b1b22')),look='grumpy')
def _tamsin():return person('#1b2550','bob','#2b2f36',glasses='#1b1b22',lips=R,draw=lambda c:(c.poly([(40,72),(48,88),(56,72)],'#fbf7ee'),c.line(40,72,48,95,'#3b6fd1'),c.line(56,72,48,95,'#3b6fd1'),c.rect(44,86,52,95,'#fbf7ee'),c.rect(45,88,51,89,'#3b6fd1'),c.rect(6,70,26,95,'#cc9450'),c.rect(8,74,24,95,'#fbf7ee'),[c.rect(10,y,22,y,'#7d838d') for y in(79,83,87,91)],c.rect(12,68,20,72,'#9aa3ad')),look='smug')
LODGE_P={'lg_'+n[1:]:globals()[n] for n in '_guenther _waltraud _kevin _brigitte _uwe _poelzl _lars _fredi _hildegard _bodo _renate _juergen _jasmin _detlef _marianne _klausdieter _gisela _gernot'.split()}
CH.update(LODGE_P);CH.update({'gran':_gran,'brunhilde':_brunhilde,'fkevin':_fkevin,'dot':_dot,'tamsin':_tamsin})
# Stadtalt faction leaders (R2 part 2, 21.12.2026): Chairwoman Adelheid (Heritage Society) and Superhost Jonas (Holiday Let Syndicate)
def _adelheid():return person('#2e7a3e','perm','#f4efe6',glasses='#c49a22',lips=R,moods='nhas',draw=lambda c:(c.rect(30,74,66,78,'#d2efa6'),[c.ell(x,80,2,2,WH) for x in range(34,64,5)],c.rect(70,72,92,95,'#c9a070'),c.rect(74,78,88,79,K),c.rect(74,83,88,84,K),c.rect(78,68,84,73,'#9aa3ad')),look='stern')
def _jonas():return person('#fbf7ee','short','#6e4a24',moods='nhas',draw=lambda c:(c.rect(4,74,30,95,'#8a5aa8'),c.rect(66,74,92,95,'#8a5aa8'),[c.rect(6,y,28,y,'#673c92') for y in(80,86,92)],[c.rect(68,y,90,y,'#673c92') for y in(80,86,92)],c.rect(30,12,66,17,'#1b1b22'),c.rect(34,13,44,16,'#454b54'),c.rect(52,13,62,16,'#454b54')),look='smug')
CH.update({'adelheid':_adelheid,'jonas':_jonas})
# faction traders in Stadtalt (R2 part 11, 21.12.2026): Archivist Irmgard (Society Archive) and Wholesaler Marvin (Key Box Supplier)
def _irmgard():return person('#6e4a24','bun','#d8ccbf',glasses='#474d58',lips=R,draw=lambda c:(c.rect(36,74,60,80,'#2e7a3e'),c.rect(4,72,26,95,'#fbf7ee'),c.rect(6,76,24,77,'#9aa3ad'),c.rect(68,78,92,95,'#2e7a3e'),c.rect(70,82,90,83,'#d2efa6'),c.rect(70,88,90,89,'#d2efa6')),look='stern')
def _marvin():return person('#8a5aa8','short','#c49a22',beard='#a0703a',draw=lambda c:(c.rect(26,72,32,95,'#673c92'),c.rect(64,72,70,95,'#673c92'),c.rect(70,76,94,95,'#cc9450'),c.rect(72,82,92,84,'#a0703a'),c.rect(76,86,88,92,'#fbf7ee'),c.rect(6,80,20,95,'#9aa3ad'),c.ell(13,78,4,4,'#c49a22')),look='smug')
CH.update({'irmgard':_irmgard,'marvin':_marvin})
# small lodgers of the finished districts (21.12.2026): six for Hafenost, six for Stadtalt
def _ruediger():return person('#e0782a','buzz','#5e3f28',beard='#5e3f28',draw=lambda c:(c.ell(48,18,27,13,'#f2c14e'),c.rect(20,20,76,25,'#f2c14e'),c.rect(24,72,32,95,'#faea9c'),c.rect(64,72,72,95,'#faea9c')),look='cheery')
def _hinnerk():return person('#1f3a7a','short','#fbf7ee',beard='#fbf7ee',draw=lambda c:(c.ell(48,16,28,11,'#fbf7ee'),c.rect(22,20,74,26,'#1b2550'),c.rect(44,17,52,24,'#f2c14e'),[c.rect(x,y,x+3,y+3,'#f2c14e') for x in(38,56) for y in(78,88)]),look='dreamy')
def _petra():return person('#4a7ea6','ponytail','#cc6526',draw=lambda c:(c.rect(22,20,74,25,R),[c.rect(26,y,70,y+5,'#cc9450') for y in(76,84,92)],c.rect(32,74,36,95,'#a0703a'),c.rect(60,74,64,95,'#a0703a')),look='smug')
def _nico():return person('#2b2f36','spiky','#3e2a1f',skin=SKD,draw=lambda c:(c.rect(4,82,92,86,'#faea9c'),c.rect(68,66,86,80,'#f4efe6'),c.rect(70,70,84,71,'#7d7267'),c.rect(70,74,80,75,'#7d7267')),look='tired')
def _baerbel():return person('#177d7d','bob','#a99b8b',glasses='#c8323b',lips=R,draw=lambda c:(c.rect(62,72,88,95,'#8a6142'),c.rect(65,76,85,95,'#fbf7ee'),c.rect(70,70,80,75,'#9aa3ad'),[c.rect(67,y,82,y,'#7d7267') for y in(81,85,89)]),look='stern')
def _mareike():return person('#f2c14e','long','#f4c430',draw=lambda c:(c.ell(48,18,27,12,'#f2c14e'),c.rect(18,22,78,26,'#c49a22'),c.rect(76,66,80,95,'#8a6142'),c.line(78,68,70,58,'#8a6142'),c.line(78,68,88,58,'#8a6142'),c.line(70,58,88,58,R)),look='grumpy')
def _gerlinde():return person('#2c4ba6','bun','#7d7267',lips=R,draw=lambda c:(c.rect(82,20,85,95,'#8a6142'),c.poly([(84,20),(66,8),(66,30)],'#e0782a'),c.rect(34,74,62,79,'#e0782a')),look='cheery')
def _rosi():return person('#bf3f85','curly','#6e4632',skin=SKB,lips=R,draw=lambda c:(c.rect(4,70,28,95,'#2db3a6'),c.rect(8,74,10,95,'#177d7d'),c.rect(20,74,22,95,'#177d7d'),c.rect(10,58,12,70,'#9aa3ad'),c.rect(20,58,22,70,'#9aa3ad'),c.rect(10,56,22,58,'#1b1b22')),look='smug')
def _traugott():return person('#6e4a24','side','#d8ccbf',glasses='#1b1b22',beard='#d8ccbf',draw=lambda c:(c.poly([(40,72),(48,80),(56,72)],'#fbf7ee'),c.rect(42,78,54,83,'#97242c'),c.rect(66,72,92,95,'#97242c'),c.rect(69,76,89,78,'#c49a22'),c.rect(69,88,89,90,'#c49a22')),look='nosy')
def _mechthild():return person('#9a6dcf','perm','#fbf7ee',draw=lambda c:(c.rect(12,72,30,90,'#c49a22'),c.ell(21,80,7,7,'#fbf7ee'),c.line(21,80,21,75,'#1b1b22'),c.line(21,80,25,80,'#1b1b22'),c.rect(38,76,58,79,'#e9e3f8')),look='stern')
def _valentin():return person('#474d58','slick','#7d7267',draw=lambda c:(c.poly([(40,72),(48,92),(56,72)],'#fbf7ee'),c.rect(46,74,50,92,'#2e7a3e'),c.rect(66,74,90,95,'#fbf7ee'),[c.rect(69,y,86,y,'#7d7267') for y in(78,82,86)],c.ell(83,90,4,4,R)),look='sly')
def _ottilie():return person('#1b1b22','long','#97242c',lips=R,draw=lambda c:([c.rect(x,h,x+4,95,'#c9ced6') for x,h in((0,40),(7,30),(84,30),(91,40))],c.rect(36,74,60,79,'#fbf7ee')),look='shout')
CH.update({'lg_'+n[1:]:globals()[n] for n in '_ruediger _hinnerk _petra _nico _baerbel _mareike _gerlinde _rosi _traugott _mechthild _valentin _ottilie'.split()})
# small lodgers of Hofamstadt (R3 part 13, 22.12.2026)
def _kunibert():return person('#fbf7ee','short','#a99b8b',skin=SKD,beard='#a99b8b',draw=lambda c:(c.ell(48,17,26,10,'#c49a22'),c.rect(14,22,82,26,'#c49a22'),c.rect(24,18,72,21,'#97242c'),[c.rect(24,y,72,y+2,'#2c4ba6') for y in(76,83,90)],c.rect(82,2,86,95,'#8a6142')),look='dreamy')
def _walburga():return person('#177d7d','buzz','#f4efe6',lips=R,draw=lambda c:(c.ell(48,20,26,14,'#ee7ab4'),c.rect(22,22,74,27,'#ee7ab4'),[c.ell(x,y,3,3,'#fbf7ee') for x,y in((34,16),(48,10),(62,16))],c.rect(4,70,30,95,'#faea9c'),c.rect(66,70,92,95,'#faea9c'),c.rect(4,82,30,84,'#e0782a'),c.rect(66,82,92,84,'#e0782a')),look='cheery')
def _otto():return person('#c9a070','side','#cc6526',beard='#cc6526',draw=lambda c:(c.rect(32,74,64,95,'#5e3f28'),c.rect(34,70,38,76,'#5e3f28'),c.rect(58,70,62,76,'#5e3f28'),c.rect(70,70,88,95,'#f2c14e'),c.rect(68,64,90,71,'#fbf7ee'),c.rect(89,76,93,78,'#c9ced6'),c.rect(92,76,94,90,'#c9ced6'),c.rect(89,88,93,90,'#c9ced6')),look='smug')
def _schorsch():return person('#2c4ba6','short','#7d7267',beard='#7d7267',draw=lambda c:(c.ell(48,16,26,10,'#1b2550'),c.rect(22,19,74,25,'#1b2550'),c.rect(26,26,70,28,'#1b1b22'),c.ell(16,78,11,11,'#c8323b'),c.ell(16,78,7,7,'#2c4ba6'),c.rect(14,67,18,89,'#c8323b'),c.rect(5,76,27,80,'#c8323b')),look='grumpy')
def _traudl():return person('#52a84a','curly','#97242c',skin=SKB,lips=R,draw=lambda c:(c.line(2,64,94,64,'#fbf7ee'),c.poly([(6,65),(22,65),(20,84),(8,84)],'#faea9c'),c.rect(74,65,80,84,'#e0782a'),c.rect(74,80,88,85,'#e0782a')),look='nosy')
def _wiebke():return person('#f2c14e','bob','#2b2f36',glasses='#c8323b',draw=lambda c:(c.rect(46,72,50,95,'#c49a22'),c.rect(76,30,90,95,'#fbf7ee'),[c.rect(76,y,82,y+3,'#c8323b') for y in range(34,94,8)],[c.rect(76,y,86,y,'#1b1b22') for y in range(32,94,8)]),look='stern')
CH.update({'lg_'+n[1:]:globals()[n] for n in '_kunibert _walburga _otto _schorsch _traudl _wiebke'.split()})
# small lodgers of Berggalgen (R4 part 13, 22.12.2026)
def _ludger():return person('#2e7a3e','long','#9aa3ad',beard='#9aa3ad',draw=lambda c:(c.rect(36,72,60,77,'#97242c'),c.rect(38,77,45,95,'#97242c'),[c.rect(38,y,45,y+1,'#f2c14e') for y in(81,87,93)],c.rect(66,74,92,95,'#3b6fd1'),c.rect(69,78,89,86,'#fbf7ee'),c.rect(71,80,87,80,'#474d58'),c.rect(71,83,82,83,'#474d58')),look='dreamy')
def _klara():return person('#f09440','bun','#3e2a1f',skin=SKB,glasses='#2b2f36',lips=R,draw=lambda c:(c.line(56,12,72,2,'#f2c14e'),c.line(56,13,72,3,'#f2c14e'),c.rect(8,72,26,95,'#fbf7ee'),c.rect(8,78,26,82,'#c8323b'),c.rect(26,78,30,80,'#fbf7ee'),c.rect(29,80,31,88,'#fbf7ee'),c.rect(26,88,30,90,'#fbf7ee'),c.ell(17,72,8,2,'#5e3f28'),c.line(13,66,15,60,'#c9ced6'),c.line(20,66,22,60,'#c9ced6')),look='shout')
def _pia():return person('#fbf7ee','ponytail','#c49a22',draw=lambda c:(c.poly([(38,72),(48,88),(58,72)],'#2db3a6'),c.rect(26,20,70,27,'#7fb0d0'),c.rect(24,22,72,23,'#474d58'),c.rect(80,44,86,56,'#3b6fd1'),c.rect(81,56,85,76,'#d8ccbf'),c.rect(82,76,84,86,'#a8d6ff'),c.ell(83,91,2,3,'#94d26a')),look='smug')
def _bruno():return person('#4a7ea6','side','#5e3f28',skin=SKD,glasses='#c49a22',draw=lambda c:(c.poly([(42,72),(48,95),(54,72)],'#c8323b'),[(c.rect(4,y,30,y+3,'#fbf7ee'),c.rect(4,y+4,30,y+4,'#9aa3ad')) for y in(70,75,80,85,90)],c.rect(68,82,82,95,'#c9ced6'),c.rect(70,85,80,88,'#94d26a'),c.rect(66,27,84,30,'#f2c14e')),look='nosy')
def _hartmut():return person('#f2c14e','short','#7d7267',beard='#7d7267',draw=lambda c:(c.ell(48,17,27,13,'#c8323b'),c.rect(21,20,75,25,'#c8323b'),[c.poly([(x,9),(x+5,9),(x+3,19),(x-2,19)],'#2b2f36') for x in(34,46,58)],c.rect(26,26,28,62,'#2b2f36'),c.rect(68,26,70,62,'#2b2f36'),c.rect(8,78,88,82,'#c9ced6'),c.rect(8,88,88,92,'#c9ced6')),look='cheery')
def _sabine():return person('#8a5aa8','curly','#cc6526',lips=R,draw=lambda c:(c.rect(24,18,72,24,'#2db3a6'),c.poly([(70,18),(82,12),(80,26)],'#2db3a6'),c.rect(78,56,81,95,'#a0703a'),c.poly([(70,56),(89,56),(84,38),(75,38)],'#faea9c'),c.rect(70,55,89,57,'#c49a22'),c.rect(6,76,28,95,'#cc9450'),c.rect(6,76,28,78,'#8a6142')),look='sly')
CH.update({'lg_'+n[1:]:globals()[n] for n in '_ludger _klara _pia _bruno _hartmut _sabine'.split()})
# Hofamstadt faction leaders (R3 part 2, 21.12.2026): Head Regular Xaver (Pub Regulars) and Loft Curator Clarissa (Riverside Lofts)
def _xaver():return person('#6c7380','side','#f4efe6',skin='#e8b48c',beard='#f4efe6',moods='nhas',draw=lambda c:(c.ell(48,13,22,12,'#2e7a3e'),c.rect(16,20,80,26,'#2e7a3e'),c.rect(26,16,70,20,'#5e3f28'),c.poly([(66,18),(84,-2),(78,20)],'#fbf7ee'),c.rect(38,74,58,95,'#fbf7ee'),[c.ell(x,y,3,3,v) for x,y,v in((26,80,'#f2c14e'),(20,89,R),(30,91,'#c9ced6'))],c.rect(70,76,90,95,'#f2c14e'),c.ell(74,74,5,4,WH),c.ell(82,72,6,4,WH),c.ell(89,75,4,3,WH),[c.rect(x,81,x+1,95,'#c49a22') for x in(75,81,86)]),look='grumpy')
def _clarissa():return person('#fbf7ee','bob','#f4c430',lips=R,moods='nhas',draw=lambda c:(c.poly([(40,74),(48,95),(56,74)],'#2b2f36'),c.rect(34,70,62,77,'#2db3a6'),c.rect(56,76,64,94,'#2db3a6'),c.rect(24,52,26,57,'#2db3a6'),c.rect(70,52,72,57,'#2db3a6'),c.poly([(2,86),(24,72),(29,79),(6,95)],'#a8d6ff'),c.ell(4,91,4,4,WH)),look='smug')
CH.update({'xaver':_xaver,'clarissa':_clarissa})
# faction traders in Hofamstadt (R3 part 11, 22.12.2026): Bait Warden Resi (Fishing Shed) and Interior Stylist Fabienne (Sample Room)
def _resi():return person('#6e4a24','bun','#9aa3ad',skin=SKD,draw=lambda c:(c.rect(24,72,32,95,'#2e7a3e'),c.rect(64,72,72,95,'#2e7a3e'),c.rect(10,80,24,92,'#8a6142'),c.rect(10,80,24,82,'#5e3f28'),c.ell(82,84,9,8,'#c9ced6'),c.ell(82,81,7,3,'#5e3f28'),c.line(78,81,84,79,'#e8636d'),c.rect(24,18,72,22,'#2e7a3e'),c.line(62,18,68,10,'#f4c430'),c.line(63,18,69,10,'#c8323b')),look='sly')
def _fabienne():return person('#2b2f36','long','#1b1b22',glasses='#c8323b',lips=R,draw=lambda c:(c.rect(36,72,39,95,'#f4c430'),c.rect(57,72,60,95,'#f4c430'),[c.rect(x,y,x+1,y,'#1b1b22') for x in(36,57) for y in(78,84,90)],c.poly([(74,95),(66,78),(74,74),(84,95)],'#d2efa6'),c.poly([(80,95),(76,75),(84,75),(90,95)],'#2db3a6'),c.poly([(86,95),(86,76),(93,79),(95,95)],'#fbf7ee')),look='smug')
CH.update({'resi':_resi,'fabienne':_fabienne})
# faction traders in Berggalgen (R4 part 11, 22.12.2026): Shelf Keeper Bente (Swap Shelf) and Lab Technician Arno (Lab Stores)
def _bente():return person('#2db3a6','curly','#cc6526',skin='#e8b48c',lips=R,draw=lambda c:(c.rect(23,20,73,25,'#3b6fd1'),[c.rect(x,22,x+2,23,WH) for x in range(28,70,8)],c.poly([(60,20),(56,9),(65,14)],'#3b6fd1'),c.poly([(62,20),(74,9),(67,20)],'#3b6fd1'),c.rect(4,74,34,95,'#cc9450'),c.rect(4,74,34,76,'#8a6142'),c.rect(10,80,28,88,'#fbf7ee'),c.rect(12,83,26,83,'#1b1b22'),c.rect(12,86,22,86,'#1b1b22'),c.rect(14,62,18,74,'#8a6142'),c.ell(16,60,6,6,'#474d58'),c.rect(24,64,28,74,'#c8323b')),look='cheery')
def _arno():return person('#8a6142','buzz','#c9ced6',glasses='#474d58',beard='#c9ced6',draw=lambda c:(c.poly([(38,72),(48,86),(58,72)],'#3b6fd1'),c.rect(70,70,86,95,'#6e4632'),c.rect(74,62,82,70,'#6e4632'),c.rect(73,58,83,63,'#1b1b22'),c.rect(72,78,84,88,'#fbf7ee'),c.rect(74,82,82,82,'#474d58'),c.ell(18,86,7,7,'#c49a22'),c.ell(18,86,4,4,'#8a6142'),c.rect(16,92,17,95,'#c49a22'),c.rect(20,92,21,95,'#c49a22')),look='tired')
CH.update({'bente':_bente,'arno':_arno})
# faction traders in Weinburging (R5 part 11, 22.12.2026): Shed Treasurer Hiltrud (Garden Shed) and Upgrade Adviser Kilian (Extras Desk)
def _hiltrud():return person('#52a84a','bob','#d8ccbf',glasses='#97242c',lips=R,draw=lambda c:(c.ell(48,17,34,6,'#cc9450'),c.ell(48,11,20,9,'#cc9450'),c.rect(28,13,68,16,R),c.rect(34,76,62,95,'#8a6142'),c.rect(34,76,62,78,'#5e3f28'),c.rect(40,84,56,84,'#5e3f28'),c.rect(78,56,81,95,'#cc9450'),c.rect(70,52,89,55,'#5e3f28'),[c.rect(x,46,x+1,52,'#5e3f28') for x in(70,74,78,82,87)]),look='stern')
def _kilian():return person('#3b6fd1','slick','#cc6526',draw=lambda c:(c.poly([(38,72),(48,88),(58,72)],'#fbf7ee'),c.poly([(46,76),(50,76),(52,94),(44,94)],'#f2c14e'),c.rect(66,68,90,95,'#8a6142'),c.rect(69,72,87,95,'#fbf7ee'),c.rect(74,66,82,70,'#1b1b22'),[c.rect(72,y,84,y,'#1b1b22') for y in(77,81,85,89,93)],c.rect(14,80,28,88,'#f2c14e'),c.rect(16,83,26,83,'#1b1b22'),c.rect(16,85,23,85,'#1b1b22')),look='smug')
CH.update({'hiltrud':_hiltrud,'kilian':_kilian})
# small lodgers of Weinburging (R5 part 13, 22.12.2026)
def _carsten():return person('#c8323b','short','#5e3f28',beard='#5e3f28',draw=lambda c:([c.rect(x,72,x+3,95,'#97242c') for x in(28,40,54,66)],[c.rect(20,y,76,y+2,'#97242c') for y in(79,89)],c.rect(23,20,73,24,'#2b2f36'),c.rect(29,17,46,26,'#a8d6ff'),c.rect(50,17,67,26,'#a8d6ff'),c.rect(74,60,94,71,'#2db3a6'),c.rect(68,63,74,67,'#9aa3ad'),c.rect(60,64,68,65,'#c9ced6'),c.rect(82,71,90,86,'#2db3a6'),c.rect(80,86,93,92,'#2b2f36')),look='cheery')
def _lena():return person('#2db3a6','ponytail','#97242c',skin=SKB,lips=R,draw=lambda c:(c.ell(48,15,27,13,'#f2c14e'),c.rect(21,18,75,23,'#f2c14e'),[c.rect(x,6,x+3,17,'#2b2f36') for x in(34,46,58)],c.rect(4,72,34,95,'#a0703a'),c.rect(4,72,34,74,'#5e3f28'),c.ell(12,66,6,6,'#e8c088'),c.rect(6,58,18,63,'#3b6fd1'),c.ell(26,67,5,5,'#8a6142'),c.poly([(21,58),(24,63),(20,65)],'#5e3f28'),c.px(24,66,'#1b1b22'),c.px(28,66,'#1b1b22')),look='smug')
def _gudrun():return person('#3b6fd1','perm','#cc6526',lips=R,draw=lambda c:(c.rect(30,74,66,95,'#fbf7ee'),[c.rect(x,74,x+3,95,'#c8323b') for x in(32,42,52,62)],c.line(76,95,84,56,'#c9ced6'),c.line(78,95,86,56,'#9aa3ad'),c.line(88,95,90,56,'#c9ced6'),c.line(90,95,92,56,'#9aa3ad'),c.ell(87,50,8,4,'#8a4a24'),c.line(82,48,92,48,'#cc6526'),c.ell(12,88,9,7,'#2b2f36'),c.rect(4,86,20,87,'#e0782a'),c.line(10,76,8,68,'#c9ced6'),c.line(15,76,17,66,'#c9ced6')),look='cheery')
def _sieglinde():return person('#8a5aa8','bob','#c9ced6',glasses='#2b2f36',lips=R,draw=lambda c:([c.rect(x,46,x+5,95,'#a0703a') for x in(0,8,16)],[c.rect(x,42,x+5,95,'#a0703a') for x in(76,90)],c.rect(0,58,21,60,'#5e3f28'),c.rect(0,84,21,86,'#5e3f28'),c.rect(76,58,95,60,'#5e3f28'),c.rect(76,84,95,86,'#5e3f28'),c.rect(40,74,56,78,'#f2c14e')),look='nosy')
def _rainer():return person('#94d26a','side','#7d7267',glasses='#474d58',beard='#7d7267',draw=lambda c:(c.ell(48,18,32,5,'#e8c088'),c.ell(48,12,20,9,'#e8c088'),c.rect(28,14,68,17,'#2e7a3e'),c.rect(0,86,95,95,'#52a84a'),[c.rect(x,83,x+1,86,'#52a84a') for x in range(0,95,4)],c.line(76,84,86,66,'#c9ced6'),c.line(86,84,76,66,'#c9ced6'),c.ell(75,63,4,4,'#c8323b'),c.ell(87,63,4,4,'#c8323b'),c.ell(75,63,2,2,'#94d26a'),c.ell(87,63,2,2,'#94d26a')),look='stern')
def _werner():return person('#e0782a','buzz','#9aa3ad',skin=SKD,beard='#9aa3ad',draw=lambda c:(c.rect(26,72,31,95,'#faea9c'),c.rect(64,72,69,95,'#faea9c'),c.rect(24,18,72,24,'#2c4ba6'),c.ell(48,16,24,9,'#2c4ba6'),c.rect(66,23,82,26,'#1b2550'),c.rect(2,76,24,95,'#474d58'),c.rect(5,79,21,90,'#a8d6ff'),c.line(8,76,2,64,'#9aa3ad'),c.line(18,76,24,62,'#9aa3ad'),c.rect(76,54,79,95,'#c49a22'),c.poly([(70,56),(88,56),(84,40),(74,40)],'#ee7ab4')),look='sly')
CH.update({'lg_'+n[1:]:globals()[n] for n in '_carsten _lena _gudrun _sieglinde _rainer _werner'.split()})
# Berggalgen faction leaders (R4 part 2, 22.12.2026): Floor Speaker Malte (Student Collective) and Professor Edeltraud (Lab Administration)
def _malte():return person('#97242c','bun','#8a6142',skin='#e8b48c',beard='#8a6142',moods='nhas',draw=lambda c:(c.poly([(36,72),(60,72),(56,95),(40,95)],'#2e7a3e'),c.rect(36,72,60,76,'#f2c14e'),c.rect(39,84,57,87,'#f09440'),[c.rect(x,y,x+3,y+3,R) for x,y in((18,80),(26,90),(70,82),(78,91))],c.rect(80,62,84,95,'#cc9450'),c.ell(82,56,6,9,'#cc9450'),c.ell(82,55,3,5,'#a0703a')),look='sly')
def _edeltraud():return person('#fbf7ee','bob','#c9ced6',glasses='#1b1b22',lips=R,moods='nhas',draw=lambda c:(c.poly([(38,72),(48,92),(58,72)],'#673c92'),c.rect(64,80,78,90,'#c9ced6'),c.rect(66,76,67,85,'#3b6fd1'),c.rect(70,76,71,85,R),c.rect(74,76,75,85,'#1b1b22'),c.poly([(12,74),(18,74),(28,95),(2,95)],'#94d26a'),c.rect(12,62,18,76,'#a8d6ff'),c.rect(10,60,20,62,WH),c.ell(15,84,2,2,'#d2efa6'),c.ell(10,90,2,2,'#d2efa6')),look='stern')
CH.update({'malte':_malte,'edeltraud':_edeltraud})
# Weinburging faction leaders (R5 part 2, 22.12.2026): Hedge Warden Roswitha (Residents' Association) and Sales Director Torsten (Show Home Developers)
def _roswitha():return person('#5a8a44','perm','#c9ced6',glasses='#97242c',skin='#e8b48c',lips=R,moods='nhas',draw=lambda c:(c.poly([(38,72),(48,86),(58,72)],WH),[c.line(12+k,y,84-k,y,'#3d6b34') for y,k in((82,0),(83,0),(91,-4),(92,-4))],c.rect(47,86,49,95,'#f2c14e'),c.rect(62,76,76,81,WH),c.rect(64,78,74,78,K),[c.line(8+d,95,2+d,62,'#c9ced6') for d in(0,1,2)],[c.line(10+d,95,18+d,62,'#9aa3ad') for d in(0,1,2)],c.rect(86,64,90,95,'#f2c14e'),[c.rect(86,y,88,y,K) for y in(68,74,80,86,92)]),look='stern')
def _torsten():return person('#3b6fd1','short','#a0703a',skin='#f6d8bc',moods='nhas',draw=lambda c:(c.ell(48,19,28,14,'#e9ecef'),c.rect(16,22,80,28,'#e9ecef'),c.rect(44,4,52,20,WH),c.poly([(36,72),(48,94),(60,72)],WH),c.poly([(45,75),(51,75),(53,95),(43,95)],'#f09440'),c.ell(86,50,8,11,'#9a6dcf'),c.ell(83,46,2,3,'#cdb2f0'),c.line(86,61,84,95,K),c.rect(66,80,76,85,WH),c.rect(68,82,74,82,'#f09440')),look='sly')
CH.update({'roswitha':_roswitha,'torsten':_torsten})
def rle(row):
    o='';i=0
    while i<len(row):
        j=i
        while j<len(row) and row[j]==row[i]:j+=1
        o+=row[i]+('{%d}'%(j-i-1) if j-i>3 else row[i]*(j-i-1));i=j
    return o
def diff(a,b):
    out=[]
    for y,(ra,rb) in enumerate(zip(a,b)):
        x=0
        while x<len(ra):
            if ra[x]!=rb[x]:
                s=x;t=''
                while x<len(ra) and ra[x]!=rb[x]:t+=rb[x];x+=1
                out.append([y,s,t])
            else:x+=1
    return out
def build():
    out={};cells=[]
    for n,f in CH.items():
        moods=f()
        for m,c in moods.items():
            for y in range(96):
                for x in range(96):
                    pass
            cells.append((f'{n}_{m}',)+c.export())
        cs=cells[-len(moods):];base=cs[0]
        # one palette for the four moods
        pal={};inv={}
        for _,r,p in cs:
            for k,v in p.items():
                if v not in inv:
                    ch=next(x for x in 'abcdefghijlmnopqrstuvxyzABCDEFGHIJLMNPRSTUVXZ0123456789!#$%&()*+,-/:;<=>?@^_|' if x not in pal);pal[ch]=v;inv[v]=ch
        def rr(r,p):return [''.join('.' if x=='.' else inv[p[x]] for x in row) for row in r]
        R0=rr(base[1],base[2])
        out[n]={'pal':pal,'n':[rle(x) for x in R0],'d':{nm[-1]:diff(R0,rr(r,p)) for nm,r,p in cs[1:]}}
    ts=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game','03a-style-test.ts');t=open(ts).read()
    js=json.dumps(out,separators=(',',':'))
    if '/*PORT*/' not in t:t=t.replace('const ST_ART=','const ST_PORT=/*PORT*/{}/*END PORT*/ as Dict;\nconst ST_ART=',1)
    t=re.sub(r'/\*PORT\*/.*?/\*END PORT\*/',lambda m:'/*PORT*/'+js+'/*END PORT*/',t,flags=re.S);open(ts,'w').write(t)
    print('portraits',len(js)//1024,'KB',len(out))
    from PIL import Image
    S=2;W=96*S+4;cols=8;im=Image.new('RGB',(W*cols,W*((len(cells)+cols-1)//cols)),(40,44,52))
    for i,(n,r,p) in enumerate(cells):im.paste(render(r,p,S),((i%cols)*W+2,(i//cols)*W+2))
    im.save('/tmp/bigportraits.png')
if __name__=='__main__':build()
