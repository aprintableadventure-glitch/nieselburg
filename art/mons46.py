"""V3 Hofamstadt (R3 part 6, 21.12.2026): the second grounds against the beaten faction, 320-360 (24x24, Classic look).
The Old Brewery (Pub Regulars ground): a beer barrel, a bottle crate, an ice block from 1962 and the brew kettle with the purity law.
The Quiet Lounge (Riverside Lofts ground): a white noise machine, a massage chair, a decibel meter and the wine fridge with a door policy."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';LS='#c9ced6';WOOD='#a0703a';BD='#474d58';OR='#f09440';TEAL='#2db3a6';ICE='#a8d6ff'
def beerbarrel():
    # a fat oak barrel on the roll, two iron hoops, a dripping tap for a nose
    c=C(24,24);c.ell(12,12,10,9,WOOD);c.rect(6,3,18,21,WOOD);c.shade()
    for x in(9,12,15):c.line(x,4,x,20,'#6e4a24')
    c.line(4,7,20,7,STEEL);c.line(3,17,21,17,STEEL);c.line(4,8,20,8,BD);c.line(3,18,21,18,BD)
    c.rect(6,10,8,12,W);c.rect(14,10,16,12,W);c.px(6,12,K);c.px(14,12,K);c.line(5,9,8,10,K);c.line(17,9,14,10,K)
    c.rect(10,13,12,14,Y);c.px(9,15,Y);c.px(9,16,'#faea9c');c.line(13,15,17,15,K)
    for x in(0,2):c.px(x,21,LS);c.px(x+1,23,LS)
    c.outline();return c
def depositcrate():
    # a red bottle crate on two bottle legs, green and brown bottles looking over the rim, one hand out for the deposit
    c=C(24,24);c.rect(3,9,20,19,R);c.shade()
    for i,x in enumerate((4,8,12,16)):
        b=('#2e7a3e','#a0703a')[i%2];c.rect(x,5,x+3,9,b);c.rect(x+1,1,x+2,4,b);c.rect(x+1,1,x+2,1,Y)
    c.rect(6,11,8,13,W);c.rect(14,11,16,13,W);c.px(6,13,K);c.px(14,13,K);c.line(5,10,8,11,K);c.line(17,10,14,11,K);c.rect(8,16,14,17,K)
    c.rect(6,20,7,22,'#2e7a3e');c.rect(15,20,16,22,'#2e7a3e');c.line(0,14,3,13,'#97242c');c.ell(1,12,1,1,Y);c.outline();return c
def iceblock():
    # a cloudy block of river ice with iron tongs still in it, sawdust at its feet and a fish that has been in there since 1962
    c=C(24,24);c.poly([(3,7),(7,3),(21,3),(21,17),(17,21),(3,21)],ICE);c.shade();c.poly([(3,7),(7,3),(21,3),(17,7)],'#bdf2e6');c.rect(17,8,20,17,'#6fa0f0')
    c.rect(5,9,7,11,W);c.rect(12,9,14,11,W);c.px(5,11,K);c.px(12,11,K);c.line(4,8,7,9,K);c.line(15,8,12,9,K);c.line(7,13,12,13,K)
    c.ell(10,17,3,1,OR);c.poly([(13,17),(15,15),(15,19)],OR);c.px(8,17,K);c.line(11,3,9,0,BD);c.line(14,3,16,0,BD)
    for x in(1,6,12,19,22):c.px(x,22,'#e8c088')
    c.outline();return c
def brewkettle():
    # a copper brew kettle with a long neck, fire under it and a sealed scroll of the purity law hanging from the rim
    c=C(24,24);c.ell(10,13,9,6,'#cc6526');c.poly([(4,9),(16,9),(11,3),(9,3)],'#cc6526');c.rect(9,0,11,3,'#cc6526');c.rect(3,19,17,20,BD);c.shade()
    c.line(2,12,18,12,Y);c.rect(5,13,7,15,W);c.rect(12,13,14,15,W);c.px(5,15,K);c.px(12,15,K);c.line(4,12,7,13,K);c.line(15,12,12,13,K);c.line(7,17,12,17,K)
    for x in(4,8,12,16):c.line(x,23,x,21,OR);c.px(x,22,Y)
    c.rect(17,9,23,18,W);c.line(18,11,22,11,STEEL);c.line(18,13,22,13,STEEL);c.line(18,15,20,15,STEEL);c.px(22,16,R);c.px(22,17,R);c.outline();return c
def whitenoise():
    # a round white noise machine: a grille for a mouth, a teal ring and a great many opinions coming out
    c=C(24,24);c.ell(12,15,8,6,W);c.rect(4,15,20,20,W);c.ell(12,10,7,3,LS);c.shade();c.line(4,17,20,17,TEAL)
    for x in range(8,17,2):c.px(x,9,BD);c.px(x+1,11,BD)
    c.rect(7,13,9,15,K);c.rect(14,13,16,15,K);c.px(7,13,W);c.px(14,13,W);c.rect(10,18,13,20,K)
    for x0,x1,y in((0,2,8),(1,3,4),(21,23,8),(20,22,4),(10,13,2),(8,15,5)):c.line(x0,y,x1,y,LS)
    c.outline();return c
def massagechair():
    # a black leather massage chair, padded arms wide open for a hug, rollers moving under the skin
    c=C(24,24);c.poly([(6,2),(17,2),(18,15),(5,15)],BD);c.rect(4,14,19,19,BD);c.rect(1,10,5,19,'#6c7380');c.rect(18,10,22,19,'#6c7380');c.rect(5,20,18,22,'#2b2f36');c.shade()
    c.rect(7,5,9,7,Y);c.rect(14,5,16,7,Y);c.px(9,7,K);c.px(14,7,K);c.line(6,4,9,5,K);c.line(17,4,14,5,K);c.line(9,10,14,10,K);c.px(8,9,K);c.px(15,9,K)
    c.ell(9,13,1,1,TEAL);c.ell(14,13,1,1,TEAL);c.line(7,17,16,17,STEEL);c.px(20,12,R);c.px(20,14,TEAL);c.outline();return c
def decibelmeter():
    # a decibel meter on a tripod, foam ball on top, the needle in the red and sparks all round
    c=C(24,24);c.line(9,18,5,23,BD);c.line(14,18,18,23,BD);c.line(12,18,12,23,BD);c.rect(6,6,17,18,Y);c.ell(12,3,3,3,BD);c.shade()
    c.rect(7,8,16,13,W);c.line(14,8,16,10,R);c.px(15,8,R);c.line(11,13,15,9,K);c.rect(8,9,9,10,K);c.rect(12,9,13,10,K);c.line(8,16,14,16,K);c.px(7,15,K)
    for x0,y0,x1,y1 in((1,4,3,7),(3,7,1,9),(1,9,3,12),(22,4,20,7),(20,7,22,9),(22,9,20,12)):c.line(x0,y0,x1,y1,'#faea9c')
    c.outline();return c
def winefridge():
    # a tall wine fridge in a bow tie: bottles behind blue glass, a red rope in front, arms folded
    c=C(24,24);c.rect(5,1,18,21,'#2b2f36');c.rect(6,22,8,23,BD);c.rect(15,22,17,23,BD);c.shade();c.rect(7,3,16,17,'#3b6fd1')
    for y in(11,14):
        for x in(8,11,14):c.rect(x,y,x+1,y+1,'#97242c');c.px(x+1,y,'#e8636d')
        c.line(7,y+2,16,y+2,LS)
    c.rect(8,5,10,7,W);c.rect(13,5,15,7,W);c.px(8,6,K);c.px(13,6,K);c.line(7,5,10,4,K);c.line(13,4,16,5,K);c.line(9,9,14,9,W)
    c.poly([(8,18),(11,19),(8,21)],R);c.poly([(15,18),(12,19),(15,21)],R);c.px(17,10,LS)
    c.line(1,13,1,23,Y);c.line(22,13,22,23,Y);c.line(1,15,5,18,R);c.line(18,18,22,15,R)
    for x,y in((2,3),(21,5),(3,8)):c.px(x,y,ICE)
    c.outline();return c
M47={'beerbarrel':beerbarrel(),'depositcrate':depositcrate(),'iceblock':iceblock(),'brewkettle':brewkettle(),'whitenoise':whitenoise(),'massagechair':massagechair(),
     'decibelmeter':decibelmeter(),'winefridge':winefridge()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M47.items()],scale=8,cols=4,path='/tmp/mons46.png')
