"""V3 Stadtalt (R2 part 6, 21.12.2026): the second grounds against the beaten faction, 320-360 (24x24, Classic look).
The Patrician Tower (Heritage Society ground): a spiral staircase, a tower jackdaw, the draught from an arrow slit and the listed fireplace.
The Turnover Laundry (Holiday Let Syndicate ground): a robot vacuum, a tumble dryer, a steam mangle and the minibar."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';STONE='#a89c8a';WOOD='#8a6142';ICE='#9fd3ff'
def spiralstair():
    # a column of worn stone steps winding round itself, each step a little higher than it should be
    c=C(24,24);c.rect(9,2,14,22,STONE);c.shade(cols={STONE})
    for i,y in enumerate(range(3,22,4)):
        x0,x1=(3,10) if i%2==0 else (13,20);c.rect(x0,y,x1,y+2,'#c8bca8');c.line(x0,y+2,x1,y+2,'#7d7267')
    c.px(10,9,K);c.px(13,9,K);c.line(10,12,13,12,K);c.line(9,7,11,8,K);c.line(14,7,12,8,K)
    c.outline();return c
def towerjackdaw():
    # a grey-naped jackdaw with a pale eye and a key in its beak, sitting on a ledge it has rented for decades
    c=C(24,24);c.ell(12,13,7,6,'#2b2f35');c.ell(7,8,4,4,'#2b2f35');c.ell(8,8,3,2,'#6c7380');c.shade(cols={'#2b2f35'})
    c.px(6,7,W);c.px(6,8,K);c.line(2,9,4,9,'#34373c');c.line(0,10,3,10,Y);c.px(0,11,Y)
    c.poly([(17,12),(23,15),(18,16)],'#2b2f35');c.line(10,19,9,22,'#c49a22');c.line(14,19,15,22,'#c49a22')
    c.rect(2,22,21,23,'#a89c8a')
    c.outline();return c
def arrowslit():
    # a cold blue draught pouring through a narrow arrow slit in a stone wall, swirling into a face
    c=C(24,24);c.rect(0,0,7,23,STONE);c.rect(3,4,5,19,'#3e3630');c.rect(1,10,7,12,'#3e3630')
    for (x,y,r) in((13,8,4),(16,14,5),(12,18,3)):c.ell(x,y,r,r-1,ICE)
    c.shade(cols={ICE});c.line(6,8,10,7,'#c9e8ff');c.line(6,13,11,14,'#c9e8ff')
    c.px(14,12,K);c.px(18,12,K);c.line(14,16,18,16,K)
    for x,y in((22,4),(21,20),(23,11)):c.px(x,y,W)
    c.outline();return c
def listedhearth():
    # a grand stone fireplace with a coat of arms, a red listed-building plaque and flames it is not allowed to have
    c=C(24,24);c.rect(2,5,21,22,STONE);c.shade(cols={STONE});c.rect(1,3,22,5,'#7d7267');c.rect(6,11,17,22,'#2b2f35')
    c.ell(11,19,4,3,'#f09440');c.ell(12,18,2,2,Y);c.px(9,15,'#f09440');c.px(14,14,'#f09440')
    c.rect(9,6,14,9,'#2e7a3e');c.px(11,7,Y);c.px(12,7,Y)
    c.rect(17,7,20,9,R);c.px(4,8,K);c.px(7,8,K);c.line(4,10,7,10,K)
    c.outline();return c
def robovac():
    # a round robot vacuum cleaner on its third lap, bumper dented, one blinking eye and a trail of crumbs it missed
    c=C(24,24);c.ell(12,15,10,6,'#2b2f35');c.shade(cols={'#2b2f35'});c.ell(12,13,7,3,'#6c7380')
    c.px(9,13,'#6fb7ff');c.px(15,13,'#6fb7ff');c.line(10,16,14,16,K);c.px(12,10,R)
    c.line(2,18,5,20,STEEL);c.line(22,18,19,20,STEEL)
    for x in(1,4,7):c.px(x,22,'#c8a878')
    c.outline();return c
def tumbledryer():
    # a white tumble dryer with a round door, towels spinning inside, a timer that never reaches zero
    c=C(24,24);c.rect(3,2,20,22,W);c.shade(cols={W});c.rect(3,2,20,5,'#d8ccbf');c.px(17,3,R);c.px(15,3,'#52a84a')
    c.ell(11,14,6,6,'#6c7380');c.ell(11,14,4,4,'#9fd3ff');c.px(9,13,'#f29aa8');c.px(12,15,Y)
    c.px(9,12,K);c.px(13,12,K);c.line(9,17,13,17,K)
    c.rect(4,22,6,23,'#34373c');c.rect(17,22,19,23,'#34373c')
    c.outline();return c
def mangle():
    # a big steam mangle: two heavy rollers, a sheet being fed through and sparks from its old wiring
    c=C(24,24);c.rect(3,8,20,18,STEEL);c.shade(cols={STEEL});c.ell(11,9,8,2,'#6c7380');c.ell(11,16,8,2,'#6c7380')
    c.rect(4,11,19,13,W);c.line(0,12,4,12,W);c.px(8,14,K);c.px(14,14,K);c.line(9,10,13,10,K)
    c.rect(4,18,6,22,'#34373c');c.rect(17,18,19,22,'#34373c')
    for x,y in((21,5),(22,3),(19,2),(23,7)):c.px(x,y,Y)
    c.px(20,4,'#6fb7ff');c.px(1,4,'#e9ecef');c.px(2,2,'#e9ecef')
    c.outline();return c
def minibar():
    # a small hotel fridge with its door open, a price list taped to it, frost and a tiny bottle of water at 9.50
    c=C(24,24);c.rect(4,4,15,22,'#34373c');c.shade(cols={'#34373c'});c.rect(5,5,14,21,ICE)
    for y in(9,14):c.line(5,y,14,y,'#c9ced6')
    c.rect(7,6,8,8,'#6fb7ff');c.rect(11,10,12,13,'#c8323b');c.rect(7,15,9,17,Y)
    c.poly([(15,4),(21,6),(21,20),(15,22)],'#6c7380');c.rect(17,8,20,12,W);c.line(17,9,19,9,K);c.line(17,11,20,11,K)
    c.px(8,18,K);c.px(12,18,K);c.line(8,20,12,20,K)
    for x,y in((2,3),(1,12),(3,21)):c.px(x,y,W)
    c.outline();return c
M38={'spiralstair':spiralstair(),'towerjackdaw':towerjackdaw(),'arrowslit':arrowslit(),'listedhearth':listedhearth(),
     'robovac':robovac(),'tumbledryer':tumbledryer(),'mangle':mangle(),'minibar':minibar()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M38.items()],scale=8,cols=4,path='/tmp/mons37.png')
