"""V3 Weinburging (R5 part 2, 22.12.2026): the two faction areas and their leaders (24x24, Classic look).
Hedge Close (Residents' Association): the equipment of a very orderly street. Show Home Park (Show Home Developers): everything that comes with the brochure.
Leaders: Hedge Warden Roswitha and Sales Director Torsten."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';G='#3d6b34';G2='#5a8a44';LG='#94d26a';OR='#f09440';B='#3b6fd1';GL='#a8d6ff';PU='#9a6dcf'
def ridemower():
    # a ride-on mower, far too big for the lawn it was bought for; nobody is in the seat and it does not mind
    c=C(24,24)
    c.rect(1,10,13,17,R);c.rect(13,14,21,18,R);c.shade(cols={R});c.rect(16,6,21,8,INK);c.rect(20,7,22,14,INK);c.line(12,10,14,5,ST);c.line(12,5,16,5,INK)
    c.rect(8,18,17,20,Y);c.ell(5,20,3,3,INK);c.ell(19,19,4,4,INK);c.ell(5,20,1,1,Y);c.ell(19,19,1,1,Y);c.outline()
    c.rect(2,11,4,13,WH);c.rect(8,11,10,13,WH);c.px(2,12,K);c.px(8,12,K);c.line(1,9,5,10,K);c.line(8,10,11,9,K);c.rect(2,15,10,16,INK)
    for x in(3,5,7,9):c.px(x,15,LT)
    for x,y in((12,22),(14,23),(10,23),(22,13)):c.px(x,y,LG)
    return c
def adletterbox():
    # a letterbox on a post; the flap is a mouth, the sticker says no, a rolled brochure has been bitten in half
    c=C(24,24)
    c.rect(10,15,13,22,ST);c.rect(7,22,16,23,ST);c.rect(3,4,20,15,LT);c.poly([(3,4),(6,1),(18,1),(20,4)],ST);c.shade(cols={LT,ST});c.outline()
    c.rect(6,5,8,7,WH);c.rect(14,5,16,7,WH);c.px(6,6,K);c.px(14,6,K);c.line(5,3,9,4,K);c.line(13,4,17,3,K)
    c.rect(5,9,18,11,INK)
    for x in(6,9,12,15):c.px(x,9,W);c.px(x+1,11,W)
    c.rect(0,9,5,11,WH);c.line(0,10,4,10,'#ee7ab4');c.rect(9,13,15,14,Y);c.line(10,14,14,13,R);return c
def gasbarbecue():
    # a gas barbecue with six burners: lid open like a jaw, sausages for a tongue, two gas bottles underneath
    c=C(24,24)
    c.poly([(3,9),(5,2),(18,2),(20,9)],INK);c.rect(2,11,21,16,'#474d58');c.shade(cols={INK,'#474d58'});c.rect(0,12,2,13,'#8a6142');c.rect(21,12,23,13,'#8a6142')
    c.line(5,17,4,22,ST);c.line(18,17,19,22,ST);c.rect(7,18,11,22,R);c.rect(13,18,16,22,B);c.outline()
    c.rect(7,4,9,6,'#faea9c');c.rect(14,4,16,6,'#faea9c');c.px(8,5,R);c.px(15,5,R);c.line(6,3,9,3,K);c.line(14,3,17,3,K)
    for x in(4,8,12,16):c.poly([(x,11),(x+2,7),(x+4,11)],OR);c.px(x+2,10,Y)
    c.rect(6,10,10,11,'#8a3d16');c.rect(13,10,17,11,'#8a3d16')
    for x in(4,7,10,13,16,19):c.px(x,14,R if x!=10 else LG)
    return c
def waterfeature():
    # a granite ball fountain, spotless, with a winner's rosette and water that is colder than it has to be
    c=C(24,24)
    c.rect(1,18,22,22,ST);c.ell(12,11,8,7,'#6c7380');c.shade(cols={ST,'#6c7380'});c.outline()
    for x,y in((8,6),(15,8),(17,13),(6,14),(12,16),(10,9)):c.px(x,y,LT)
    c.rect(11,1,12,4,GL);c.line(9,2,6,5,GL);c.line(14,2,17,5,GL);c.line(4,9,3,17,GL);c.line(20,9,21,17,GL);c.line(5,17,18,17,GL)
    c.rect(7,9,9,11,WH);c.rect(13,9,15,11,WH);c.px(7,10,K);c.px(13,10,K);c.line(6,7,10,8,K);c.line(13,8,16,7,K);c.line(8,14,14,14,K)
    c.ell(18,17,2,2,Y);c.px(18,17,R);c.line(17,20,17,22,R);c.line(19,20,19,22,R)
    for x,y in((2,3),(21,4),(1,12),(22,8)):c.px(x,y,'#bdf2e6')
    return c
def cutoutfamily():
    # the show home family: printed on cardboard, three smiles, one stand, perfectly flat
    c=C(24,24)
    for x,y,top,hair,h in((5,4,B,'#5e3f28',21),(17,4,'#ee7ab4',Y,21),(11,10,Y,'#8a6142',21)):
        c.rect(x-3,y+5,x+3,h,top);c.ell(x,y+2,3,3,'#f6d8bc');c.rect(x-3,y-1,x+3,y,hair)
    c.outline()
    for x,y in((5,6),(17,6),(11,12)):c.px(x-1,y,K);c.px(x+1,y,K);c.rect(x-1,y+2,x+1,y+2,WH)
    c.line(2,22,21,22,'#cc9450');c.rect(1,23,22,23,'#8a6142');c.poly([(20,22),(23,14),(23,22)],'#cc9450');c.rect(14,16,19,18,WH);c.line(15,17,18,17,R);return c
def balloonarch():
    # an arch of balloons that has let go of the door and runs on its two ends
    c=C(24,24);cs=(PU,Y,WH,'#ee7ab4')
    pts=((3,20),(3,15),(4,10),(7,6),(12,4),(17,6),(20,10),(21,15),(21,20))
    for i,(x,y) in enumerate(pts):c.ell(x,y,2 if i in(0,8) else 3,2 if i in(0,8) else 3,cs[i%4])
    c.shade(cols=set(cs));c.rect(7,11,17,15,WH);c.line(8,13,16,13,R);c.line(9,15,12,15,ST);c.outline()
    c.rect(9,3,10,4,K);c.rect(14,3,15,4,K);c.line(8,1,10,2,K);c.line(14,2,16,1,K);c.line(11,6,14,6,K)
    c.line(2,22,0,23,K);c.line(4,22,5,23,K);c.line(20,22,19,23,K);c.line(22,22,23,23,K);return c
def wallbox():
    # an electric car charger torn off its wall: the plug is a snake, the car was never delivered
    c=C(24,24)
    c.rect(9,2,21,17,WH);c.shade(cols={WH});c.rect(11,4,19,7,'#1b2550');c.outline()
    c.poly([(16,8),(13,12),(15,12),(13,16),(18,11),(16,11),(18,8)],Y)
    c.rect(12,5,13,6,LG);c.rect(17,5,18,6,LG);c.line(10,3,13,4,K);c.line(17,4,20,3,K)
    for a,b in(((12,18),(12,21)),((12,21),(5,21)),((5,21),(3,16)),((3,16),(5,12))):c.line(*a,*b,INK);c.line(a[0]+1,a[1],b[0]+1,b[1],INK)
    c.rect(1,7,7,12,'#474d58');c.rect(1,5,2,7,LT);c.rect(5,5,6,7,LT);c.px(2,9,R);c.px(5,9,R)
    c.line(1,2,2,4,Y);c.line(6,1,5,4,Y);c.rect(18,18,20,22,ST);return c
def heatpump():
    # the outdoor unit of a heat pump: one enormous fan, ice on the grille, a price tag with small print
    c=C(24,24)
    c.rect(1,4,22,20,W);c.shade(cols={W});c.rect(3,21,6,22,INK);c.rect(17,21,20,22,INK);c.outline()
    c.ell(8,12,6,6,'#474d58');c.ell(8,12,5,5,INK)
    for a,b in(((8,12),(8,7)),((8,12),(13,13)),((8,12),(4,16))):c.line(*a,*b,ST);c.line(a[0]+1,a[1],b[0]+1,b[1],ST)
    c.rect(6,10,7,11,GL);c.rect(10,10,11,11,GL);c.line(4,7,7,9,K);c.line(10,9,13,7,K)
    for y in(6,8,10):c.line(16,y,20,y,ST)
    c.rect(16,12,21,17,Y);c.line(17,14,20,14,R);c.line(17,16,19,16,R)
    for x in(2,5,8,11,14):c.line(x,20,x,21+x%2,'#bdf2e6')
    for x,y in((0,8),(1,14),(0,18),(23,2),(3,1),(9,2)):c.px(x,y,GL)
    return c
def roswitha():
    # Hedge Warden Roswitha: short grey perm, quilted green waistcoat, hedge shears in one hand and a folding rule in the other
    c=C(24,24);S='#e8b48c'
    c.ell(12,6,4,4,S);c.ell(12,3,5,3,LT);c.rect(7,4,8,7,LT);c.rect(16,4,17,7,LT);c.px(10,6,K);c.px(14,6,K);c.line(9,5,11,5,INK);c.line(13,5,15,5,INK);c.line(11,9,13,9,R)
    c.rect(6,11,17,19,G2);c.shade(cols={G2});c.line(8,12,8,19,G);c.line(15,12,15,19,G);c.line(6,15,17,15,G);c.line(12,11,12,19,Y);c.rect(4,12,5,17,WH);c.rect(18,12,19,17,WH)
    c.rect(8,20,11,21,'#5e3f28');c.rect(13,20,16,21,'#5e3f28');c.rect(7,22,11,23,G);c.rect(13,22,17,23,G);c.outline()
    c.line(4,17,1,5,LT);c.line(4,17,5,5,LT);c.rect(3,18,4,21,R);c.line(20,17,20,8,Y);c.line(20,8,23,4,Y);c.px(20,12,K);c.px(20,15,K);return c
def torsten():
    # Sales Director Torsten: a helmet without a scratch, a blue suit, a balloon and a brochure
    c=C(24,24);S='#f6d8bc';SU='#2c4ba6'
    c.ell(12,7,4,4,S);c.ell(12,3,5,3,'#c9ced6');c.rect(11,0,13,3,WH);c.rect(5,5,19,5,ST);c.px(10,7,K);c.px(14,7,K);c.rect(10,9,14,10,WH);c.line(10,9,14,9,K)
    c.rect(6,11,17,19,SU);c.shade(cols={SU,WH});c.poly([(10,11),(14,11),(12,15)],WH);c.line(12,12,12,16,OR);c.rect(4,12,5,17,SU);c.rect(18,12,19,16,SU)
    c.rect(8,20,11,21,SU);c.rect(13,20,16,21,SU);c.rect(7,22,11,23,'#8a6142');c.rect(13,22,17,23,'#8a6142');c.outline()
    c.line(20,16,21,7,INK);c.ell(21,4,2,3,PU);c.px(20,3,'#cdb2f0');c.rect(0,13,5,19,WH);c.rect(1,14,4,16,LG);c.line(1,18,4,18,R);return c
M62={'ridemower':ridemower(),'adletterbox':adletterbox(),'gasbarbecue':gasbarbecue(),'waterfeature':waterfeature(),'cutoutfamily':cutoutfamily(),'balloonarch':balloonarch(),
     'wallbox':wallbox(),'heatpump':heatpump(),'roswitha':roswitha(),'torsten':torsten()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M62.items()],scale=8,cols=5,path='/tmp/mons61.png')
