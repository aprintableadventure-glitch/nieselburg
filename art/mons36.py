"""V3 Stadtalt (R2 part 5, 21.12.2026): the grounds you fight on against the beaten faction (24x24, Classic look).
The Old Salt Store (Heritage Society ground): a salt sack from 1620, the visitor centre turnstile, a slide projector and the planning objection.
Stag Party Lane (Holiday Let Syndicate ground): a smart lock, a laundry trolley, a rooftop hot tub and the guest book of glowing reviews."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';GOLD='#c49a22';BURLAP='#c8a878';WOOD='#8a6142'
def saltsack():
    # a bulging burlap sack tied with rope at the top, SAL 1620 stencilled on it, salt trickling from one corner
    c=C(24,24);c.ell(12,15,8,7,BURLAP);c.rect(6,9,17,20,BURLAP);c.shade(cols={BURLAP})
    c.rect(9,4,14,8,BURLAP);c.line(8,8,15,8,'#5e3f28');c.px(7,7,'#5e3f28');c.px(16,7,'#5e3f28')
    c.px(9,12,K);c.px(14,12,K);c.line(8,10,10,11,K);c.line(15,10,13,11,K);c.line(10,15,13,15,K)
    c.line(8,18,15,18,R)
    for x,y in((19,20),(20,22),(18,23),(21,21)):c.px(x,y,W)
    c.outline();return c
def vcturnstile():
    # a waist-high steel visitor centre turnstile with three arms, a green arrow and a red cross on its little screen
    c=C(24,24);c.rect(8,8,15,22,STEEL);c.shade(cols={STEEL});c.rect(9,9,14,13,'#2b2f35');c.px(10,10,'#52a84a');c.px(11,11,'#52a84a');c.px(13,11,R);c.px(12,10,R)
    c.line(15,14,22,11,'#c9ced6');c.line(15,15,22,18,'#c9ced6');c.line(8,14,1,13,'#c9ced6')
    c.px(10,16,K);c.px(13,16,K);c.line(10,18,13,18,K)
    c.rect(6,22,17,23,'#34373c')
    c.outline();return c
def slideprojector():
    # an old carousel slide projector with a round slide tray on top, its lens throwing a hard yellow beam
    c=C(24,24);c.rect(4,11,17,19,'#6c7380');c.shade(cols={'#6c7380'});c.ell(10,8,6,3,'#34373c');c.ell(10,8,4,2,'#c9ced6')
    c.rect(17,13,20,16,'#2b2f35');c.px(18,14,'#faea9c')
    for i in range(4):c.line(21,14-i,23,13-i*2,'#faea9c');c.line(21,15+i,23,16+i*2,'#faea9c')
    c.px(8,14,K);c.px(12,14,K);c.line(8,17,12,17,K);c.rect(5,20,7,21,'#34373c');c.rect(14,20,16,21,'#34373c')
    c.outline();return c
def objection():
    # a fat ring binder of a planning objection, forty pages, a red OBJECTION stamp and the edges smouldering
    c=C(24,24);c.rect(4,5,19,21,'#2e7a3e');c.shade(cols={'#2e7a3e'});c.rect(6,4,20,20,W)
    for y in(7,9,11):c.line(8,y,18,y,'#9aa3ad')
    c.rect(7,13,18,16,R);c.line(8,14,17,14,W)
    c.px(9,18,K);c.px(15,18,K);c.line(10,20,14,20,K)
    for x,y in((2,3),(21,2),(22,8),(1,12),(21,18),(3,22)):c.px(x,y,'#f09440')
    c.px(22,1,'#c8323b');c.px(2,2,'#c8323b')
    c.outline();return c
def smartlock():
    # a black smart lock on a door handle, a glowing keypad face and a red light that says no
    c=C(24,24);c.rect(6,3,17,21,'#2b2f35');c.shade(cols={'#2b2f35'})
    for y in(6,9,12):
        for x in(8,11,14):c.px(x,y,'#6fb7ff')
    c.px(11,15,R);c.rect(9,17,14,18,STEEL);c.line(14,18,21,18,STEEL);c.px(21,17,STEEL)
    c.px(9,5,W);c.px(14,5,W)
    c.outline();return c
def linencart():
    # a laundry trolley piled with folded white sheets and towels, rattling on small wheels, a towel swan on top
    c=C(24,24);c.rect(3,10,20,19,STEEL);c.shade(cols={STEEL})
    for y,col in((7,W),(5,'#e9e3c8'),(3,W)):c.rect(5,y,18,y+2,col)
    c.px(11,1,W);c.px(12,0,W);c.rect(10,2,13,2,W)
    c.px(8,13,K);c.px(15,13,K);c.line(9,16,14,16,K)
    c.rect(4,20,6,22,'#34373c');c.rect(17,20,19,22,'#34373c')
    c.outline();return c
def hottub():
    # a round wooden hot tub, far too hot, bubbles and steam rising, a rubber duck holding on to the rim
    c=C(24,24);c.rect(2,12,21,21,WOOD);c.shade(cols={WOOD})
    for x in range(4,21,4):c.line(x,12,x,21,'#5e3f28')
    c.ell(11,12,9,2,'#6fb7ff');c.px(7,11,W);c.px(14,12,W);c.px(10,11,W)
    c.ell(18,9,2,2,Y);c.px(20,9,'#f09440')
    for x,y in((5,7),(6,4),(10,6),(11,3),(15,5),(16,2)):c.px(x,y,'#e9ecef')
    c.px(8,16,K);c.px(14,16,K);c.line(9,18,13,18,K)
    c.outline();return c
def guestbook():
    # an open guest book full of gold stars and hearts, a ribbon marker and sparkles all round it
    c=C(24,24);c.rect(2,8,11,20,W);c.rect(12,8,21,20,W);c.shade(cols={W});c.line(11,8,11,20,'#9aa3ad');c.rect(2,20,21,21,'#8a5aa8')
    for x,y in((4,10),(7,13),(14,10),(17,13)):c.px(x,y,Y);c.px(x+1,y,Y);c.px(x,y+1,Y);c.px(x+1,y+1,Y)
    c.px(6,17,K);c.px(16,17,K);c.line(8,18,14,18,K)
    c.line(12,2,12,8,R);c.px(13,3,R)
    for x,y in((1,3),(21,4),(0,14),(23,12),(19,1)):c.px(x,y,'#faea9c')
    c.outline();return c
M37={'saltsack':saltsack(),'vcturnstile':vcturnstile(),'slideprojector':slideprojector(),'objection':objection(),
     'smartlock':smartlock(),'linencart':linencart(),'hottub':hottub(),'guestbook':guestbook()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M37.items()],scale=8,cols=4,path='/tmp/mons36.png')
