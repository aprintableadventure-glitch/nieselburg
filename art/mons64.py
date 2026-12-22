"""V3 Weinburging (R5 part 6, 22.12.2026): the second grounds against the beaten faction (24x24, Classic look).
The Community Room (Residents' Association ground): what a meeting needs. The Signing Room (Show Home Developers ground): what a contract needs."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';OR='#f09440';B='#3b6fd1';B2='#2c4ba6';GL='#a8d6ff';WD='#8a6142';TN='#e8c088';CH='#5e3f28';PU='#673c92'
def marblecake():
    # a ring cake on a doily, light and dark, a knife stuck in it by somebody who lost their nerve
    c=C(24,24);c.poly([(3,19),(3,11),(7,6),(17,6),(21,11),(21,19)],TN);c.shade(cols={TN});c.rect(0,19,23,21,W);c.outline()
    c.ell(12,7,4,1,CH)
    for x,y in((3,15),(8,17),(13,16),(18,17)):c.line(x,y,x+2,y-2,CH);c.px(x+1,y,CH);c.px(x+3,y-2,CH)
    for x in(4,8,12,16,20):c.px(x,10+(x//4)%2,CH)
    c.rect(6,11,8,13,WH);c.rect(14,11,16,13,WH);c.px(6,12,K);c.px(14,12,K);c.line(5,9,9,11,K);c.line(14,11,17,9,K);c.line(9,16,14,16,K);c.px(8,17,K);c.px(15,17,K)
    c.line(18,0,18,6,LT);c.rect(17,0,19,2,WD)
    for x in range(1,23,3):c.px(x,21,LT)
    return c
def lostumbrella():
    # a folded umbrella leaving on its own, somebody's name label crossed out
    c=C(24,24);c.poly([(6,3),(17,3),(20,7),(13,19),(10,19),(3,7)],B2);c.shade(cols={B2});c.line(11,0,11,3,IR);c.outline()
    c.line(11,4,11,18,'#1b2550');c.line(7,4,10,17,B);c.line(16,4,12,17,B)
    c.rect(6,7,8,9,WH);c.rect(13,7,15,9,WH);c.px(6,8,K);c.px(13,8,K);c.line(5,6,9,7,K);c.line(13,7,16,5,K);c.line(8,12,14,12,WH)
    c.line(11,19,11,22,WD);c.line(12,19,12,22,WD);c.line(8,23,11,23,WD);c.line(7,21,7,22,WD)
    c.rect(17,11,21,14,WH);c.line(17,13,21,12,R);c.px(18,10,LT);c.line(1,12,3,12,LT);c.line(0,15,4,15,LT);return c
def extlead():
    # a socket strip that has plugged itself into itself, head up like a snake
    c=C(24,24);c.poly([(3,3),(8,1),(20,14),(16,18)],W);c.shade(cols={W});c.outline()
    for x,y in((11,9),(15,13)):c.ell(x,y,1,1,IR)
    c.rect(17,14,18,15,R)
    for a,b in(((17,17),(21,20)),((21,20),(17,23)),((17,23),(6,22)),((6,22),(2,18)),((2,18),(4,12)),((4,12),(8,14)),((8,14),(9,11))):c.line(*a,*b,OR);c.line(a[0],a[1]+1,b[0],b[1]+1,'#cc6526')
    c.rect(4,4,5,6,K);c.rect(8,4,9,6,K);c.px(4,4,Y);c.px(8,4,Y);c.line(3,2,5,3,K);c.line(8,3,10,2,K);c.px(6,8,K);c.px(7,8,K)
    for a,b in(((14,1),(12,4)),((12,4),(16,5)),((16,5),(14,8)),((1,7),(3,9)),((3,9),(0,11))):c.line(*a,*b,GL)
    return c
def coldradiator():
    # a ribbed radiator with frost on it, thermostat at 1, a voting card on top
    c=C(24,24)
    for x in(2,6,10,14,18):c.rect(x,6,x+3,20,W)
    c.shade(cols={W})
    for x in(5,9,13,17):c.line(x,6,x,20,LT)
    c.rect(2,21,4,23,IR);c.rect(18,21,20,23,IR);c.rect(21,16,23,19,LT);c.outline()
    c.rect(5,9,8,11,GL);c.rect(13,9,16,11,GL);c.px(5,10,K);c.px(13,10,K);c.line(4,7,9,9,K);c.line(13,9,17,7,K);c.rect(6,14,15,15,K)
    for x in(7,10,13):c.px(x,14,GL)
    for x,h in((3,2),(7,3),(12,2),(16,3),(20,1)):c.line(x,20,x,20+h-1,GL)
    c.rect(9,0,14,4,R);c.line(10,2,13,2,WH);c.line(12,4,12,6,WD);c.px(22,17,R);c.px(1,3,GL);c.px(19,3,GL);c.px(22,8,GL);return c
def smallprint():
    # a sheet of small print running off, its last lines already on the floor
    c=C(24,24);c.poly([(6,1),(20,3),(18,17),(4,15)],WH);c.shade(cols={WH});c.outline()
    for y in range(9,16):c.line(6+(y%2),y,16-(y%3),y+1,ST if y%2 else WH)
    c.rect(8,4,10,6,W);c.rect(14,5,16,7,W);c.px(8,5,R);c.px(14,6,R);c.line(7,2,11,4,K);c.line(14,4,17,4,K);c.line(8,8,15,9,K)
    c.line(8,16,5,20,IR);c.line(5,20,2,20,IR);c.line(14,17,17,20,IR);c.line(17,20,16,23,IR)
    for x,y in((7,22),(10,21),(12,23),(20,20),(22,22),(1,23)):c.px(x,y,IR);c.px(x+1,y,IR)
    c.px(21,6,R);c.line(21,2,21,4,R);return c
def ringbinder():
    # a fat binder, two rings for teeth, tabs down the side
    c=C(24,24);c.poly([(3,4),(15,2),(15,21),(3,22)],B2);c.rect(15,3,20,20,W);c.shade(cols={B2});c.outline()
    for y in range(5,20,2):c.line(16,y,19,y,LT)
    for y,col in((4,R),(8,Y),(12,G2),(16,OR)):c.rect(20,y,22,y+2,col)
    c.rect(5,6,7,8,WH);c.rect(10,6,12,8,WH);c.px(5,7,K);c.px(10,7,K);c.line(4,4,8,6,K);c.line(10,6,13,3,K)
    c.rect(4,12,13,16,K);c.line(5,12,5,15,LT);c.line(8,12,8,14,LT);c.line(11,12,11,15,LT);c.ell(9,19,1,1,LT);c.px(9,19,K);return c
def hotlaminator():
    # a small office laminator, glowing slot, a contract half swallowed
    c=C(24,24);c.poly([(2,10),(5,6),(19,6),(22,10),(22,19),(2,19)],IR);c.shade(cols={IR});c.rect(3,20,5,21,INK);c.rect(18,20,20,21,INK);c.outline()
    c.rect(7,9,9,11,Y);c.rect(14,9,16,11,Y);c.px(7,10,K);c.px(14,10,K);c.line(6,7,10,9,K);c.line(14,9,17,7,K)
    c.rect(4,14,20,15,OR);c.line(5,14,19,14,Y);c.poly([(6,15),(15,15),(13,22),(3,22)],WH)
    for y in(17,19,21):c.line(6,y,12,y,ST)
    c.line(5,16,3,21,GL);c.px(19,17,R);c.px(17,17,G2)
    for x in(7,12,17):c.line(x,1,x+1,2,LT);c.line(x+1,3,x,4,LT)
    return c
def fountainpen():
    # a black pen with a gold nib, standing on its point, signature already under it
    c=C(24,24);c.poly([(13,0),(19,3),(12,15),(6,12)],INK);c.poly([(6,12),(12,15),(5,21)],Y);c.shade(cols={INK,Y});c.outline()
    c.line(12,7,16,9,Y);c.line(5,20,9,14,K);c.line(17,4,14,11,Y)
    c.rect(10,4,12,6,WH);c.rect(14,6,16,8,WH);c.px(10,5,B);c.px(14,7,B);c.line(9,3,13,4,LT);c.line(14,5,17,6,LT);c.line(9,10,12,11,WH)
    for a,b in(((4,22),(8,19)),((8,19),(10,23)),((10,23),(13,19)),((13,19),(15,23)),((15,23),(22,20))):c.line(*a,*b,B)
    c.px(2,16,GL);c.px(1,18,GL);c.px(20,12,GL);c.px(3,10,GL);c.px(21,14,WH);return c
M65={f.__name__:f() for f in(marblecake,lostumbrella,extlead,coldradiator,smallprint,ringbinder,hotlaminator,fountainpen)}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M65.items()],scale=8,cols=4,path='/tmp/mons64.png')
