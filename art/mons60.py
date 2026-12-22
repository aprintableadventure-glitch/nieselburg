"""V3 Weinburging (R5 part 1, 22.12.2026): foes of the arrival area in the new estate, where the 11 turns round (24x24, Classic look)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';ST='#9aa3ad';INK='#2b2f36';OR='#f09440';G='#3d6b34';G2='#5a8a44';SOL='#2c4ba6'
def cargobikes():
    # a phalanx of cargo bikes: the front box is the shield wall, two more boxes right behind it, every one with a pennant
    c=C(24,24)
    c.rect(14,8,21,14,'#9a6dcf');c.rect(9,7,16,14,Y);c.rect(1,9,11,17,'#2db3a6');c.shade(cols={'#9a6dcf',Y,'#2db3a6'})
    c.line(11,16,21,16,INK);c.line(17,10,20,17,INK)
    c.ell(5,20,2,2,ST);c.ell(19,19,3,3,ST);c.px(5,20,INK);c.px(19,19,INK);c.outline()
    for x,t,col in((3,1,R),(12,0,OR),(19,2,Y)):c.line(x,t,x,8 if x>3 else 9,INK);c.rect(x+1,t,x+3,t+2,col)
    c.rect(3,11,4,13,W);c.rect(8,11,9,13,W);c.px(3,13,K);c.px(8,13,K);c.line(2,9,5,10,K);c.line(7,10,10,9,K);c.line(4,15,8,15,K);return c
def perfecthedge():
    # a hedge cut so square that it has become a wall with an opinion; the spirit level on top agrees with it
    c=C(24,24)
    c.rect(2,6,21,21,G);c.rect(2,6,21,8,G2);c.shade(cols={G,G2})
    for i,(x,y) in enumerate(((4,11),(9,10),(14,12),(19,10),(3,16),(20,15),(6,20),(12,19),(17,20),(11,14))):c.px(x,y,G2 if i%2 else '#2e4a2b');c.px(x+1,y,G2 if i%2 else '#2e4a2b')
    c.rect(5,3,18,5,Y);c.rect(10,3,13,5,'#94d26a');c.px(11,4,W);c.outline()
    c.rect(6,11,8,13,W);c.rect(14,11,16,13,W);c.px(6,12,K);c.px(14,12,K);c.line(5,9,9,10,K);c.line(13,10,17,9,K);c.line(8,17,14,17,K)
    c.line(0,14,1,11,ST);c.line(0,11,1,14,ST);c.rect(0,15,1,17,R);return c
def weedburner():
    # a gas bottle on a hand trolley: the lance was meant for the weeds between the slabs
    c=C(24,24)
    c.rect(9,6,18,20,R);c.rect(11,4,16,5,R);c.shade(cols={R});c.rect(12,2,15,3,ST);c.line(20,3,20,20,ST);c.line(18,3,20,3,ST);c.ell(19,21,2,2,INK)
    c.line(9,17,5,15,INK);c.line(5,15,3,9,ST);c.outline()
    c.poly([(0,1),(3,4),(6,0),(6,7),(3,10),(0,7)],OR);c.rect(2,5,4,8,Y);c.px(3,7,W)
    c.rect(10,9,12,11,W);c.rect(15,9,17,11,W);c.px(10,10,K);c.px(15,10,K);c.line(9,7,12,8,K);c.line(15,8,18,7,K);c.line(11,14,16,14,K);c.rect(11,16,16,18,Y);c.px(13,17,K);c.px(14,17,K);return c
def solargnome():
    # a solar garden gnome after the longest day of the year: panel on the hat, lamps for eyes, far too much charge
    c=C(24,24)
    c.poly([(12,0),(18,10),(5,10)],R);c.rect(6,9,17,14,'#e8b48c');c.rect(5,17,18,21,'#3b6fd1');c.shade(cols={R,'#3b6fd1'})
    c.poly([(5,13),(19,13),(12,21)],W);c.rect(6,22,10,23,'#5e3f28');c.rect(13,22,17,23,'#5e3f28');c.poly([(12,3),(17,9),(11,9)],SOL)
    c.rect(1,14,4,20,Y);c.rect(1,13,4,13,INK);c.rect(20,16,21,20,'#3b6fd1');c.outline()
    c.line(12,6,15,6,'#6fa0f0');c.line(13,4,13,9,'#6fa0f0');c.rect(7,10,9,12,'#faea9c');c.rect(14,10,16,12,'#faea9c');c.px(8,11,Y);c.px(15,11,Y);c.rect(11,12,12,13,'#c4926a')
    c.rect(2,15,3,18,'#fbf7ee')
    for x,y in((21,2),(20,3),(21,4),(20,5),(2,3),(3,4),(2,5),(3,6)):c.px(x,y,'#faea9c')
    return c
M61={'cargobikes':cargobikes(),'perfecthedge':perfecthedge(),'weedburner':weedburner(),'solargnome':solargnome()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M61.items()],scale=8,cols=4,path='/tmp/mons60.png')
