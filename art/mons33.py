"""V3 Stadtalt (R2 part 1, 21.12.2026): foes of the arrival area on Cathedral Square. Tourist things that came alive (24x24, Classic look)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STONE='#9aa3ad';COB='#7d7267'
def selfiestick():
    # three selfie sticks flying in a bunch, each with a phone on top showing a grinning face
    c=C(24,24)
    for i,(x,y) in enumerate(((3,4),(10,2),(16,6))):
        c.line(x+3,y+8,x+1,y+18,'#2b2f35');c.rect(x,y,x+6,y+7,'#2b2f35');c.rect(x+1,y+1,x+5,y+6,'#6fa0f0')
        c.px(x+2,y+3,K);c.px(x+4,y+3,K);c.line(x+2,y+5,x+4,y+5,W)
    c.outline();return c
def cobble():
    # a cobblestone heaved up out of the square, a crack for a mouth and a foot stuck out to trip you
    c=C(24,24);c.ell(12,14,9,7,COB);c.shade(cols={COB})
    for x,y in((6,10),(15,9),(9,17),(17,16)):c.px(x,y,light(COB,.3))
    c.rect(8,11,10,12,Y);c.px(9,12,K);c.rect(14,11,16,12,Y);c.px(15,12,K);c.line(8,16,16,15,K)
    c.rect(0,20,23,22,dark(COB,.8))
    for x in range(0,24,5):c.line(x,20,x,22,dark(COB,.6))
    c.rect(19,17,23,19,'#5e3f28');c.outline();return c
def sausagestand():
    # a little sausage stand on wheels with a striped roof, a grill that breathes fire and two hungry eyes in the window
    c=C(24,24);c.rect(3,9,20,19,'#8a6142');c.poly([(1,9),(4,4),(19,4),(22,9)],R)
    for x in range(3,21,4):c.poly([(x,9),(x+1,4),(x+3,4),(x+2,9)],W)
    c.rect(5,11,18,14,'#1b1b22');c.rect(7,12,8,13,Y);c.rect(15,12,16,13,Y)
    for x in range(6,18,3):c.ell(x+1,16,1,1,'#c4926a')
    c.px(10,2,'#f08a4b');c.px(12,1,Y);c.px(14,2,'#f08a4b')
    c.ell(6,20,2,2,K);c.ell(17,20,2,2,K);c.outline();return c
def gargoyle():
    # a souvenir gargoyle grown far too big: grey stone, little wings, a price tag on one ear, crackling with stored lightning
    c=C(24,24);c.ell(12,15,7,7,STONE);c.ell(12,8,6,5,STONE);c.poly([(2,6),(6,10),(5,16)],dark(STONE,.8));c.poly([(22,6),(18,10),(19,16)],dark(STONE,.8))
    c.shade(cols={STONE})
    c.px(9,7,Y);c.px(14,7,Y);c.line(9,10,14,10,K);c.px(10,11,W);c.px(13,11,W)
    c.rect(16,2,19,4,W);c.px(17,3,R)
    c.px(3,3,'#9fd3ff');c.px(2,2,'#9fd3ff');c.px(21,3,'#9fd3ff');c.px(22,2,'#9fd3ff')
    c.rect(7,21,10,22,dark(STONE,.7));c.rect(14,21,17,22,dark(STONE,.7));c.outline();return c
M34={'selfiestick':selfiestick(),'cobble':cobble(),'sausagestand':sausagestand(),'gargoyle':gargoyle()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M34.items()],scale=8,cols=4,path='/tmp/mons33.png')
