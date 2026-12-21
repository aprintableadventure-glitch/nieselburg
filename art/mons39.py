"""V3 Stadtalt (R2 part 8, 21.12.2026): the third grounds against the beaten faction (360-400), 24x24, Classic look.
The Cathedral Masons' Lodge (Heritage Society ground) and the Booking Back Office (Holiday Let Syndicate ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';STONE='#a89c8a';WOOD='#8a6142';ICE='#9fd3ff';SPUR='#8a5aa8';BLUE='#3b6fd1'
def scaffold():
    # a tower of steel scaffolding poles and wooden boards, clamps for joints, a faded "1987" tag hanging off it
    c=C(24,24)
    for x in(3,11,19):c.line(x,1,x,23,STEEL)
    for y in(6,13,20):c.rect(1,y,22,y+1,WOOD)
    c.shade(cols={WOOD});c.line(3,6,11,13,STEEL);c.line(11,13,19,20,STEEL)
    c.rect(13,8,17,11,Y);c.px(14,9,K);c.px(16,9,K)
    c.px(6,9,K);c.px(9,9,K);c.line(6,11,9,11,K)
    c.outline();return c
def donationbox():
    # a wooden church donation box on a stand, a brass slot like a mouth, coins flying into it from all sides
    c=C(24,24);c.rect(5,4,18,15,WOOD);c.shade(cols={WOOD});c.rect(10,16,13,22,'#5e3f28');c.rect(7,22,16,23,'#5e3f28')
    c.rect(8,6,15,7,'#c49a22');c.line(9,7,14,7,K);c.px(8,10,K);c.px(15,10,K);c.line(9,12,14,13,K)
    c.rect(10,1,13,3,R)
    for x,y in((1,4),(21,6),(2,13),(22,12)):c.px(x,y,Y);c.px(x+1,y,'#c49a22')
    c.outline();return c
def stainedglass():
    # a pointed gothic window with a stained glass saint, half the panes missing, glowing angrily
    c=C(24,24);c.poly([(4,8),(12,1),(20,8),(20,23),(4,23)],STONE);c.poly([(6,9),(12,3),(18,9),(18,22),(6,22)],BLUE)
    c.rect(9,10,15,20,R);c.ell(12,8,2,2,Y);c.rect(6,15,8,22,'#2b2f35');c.line(6,14,18,14,'#2b2f35');c.line(12,3,12,22,'#2b2f35')
    c.px(10,12,K);c.px(14,12,K);c.line(10,16,14,16,K)
    for x,y in((1,3),(22,2),(2,12)):c.px(x,y,'#faea9c')
    c.outline();return c
def restoplan():
    # a huge rolled-out restoration plan with cathedral drawings, a coffee ring and frost on its edges
    c=C(24,24);c.rect(2,4,21,19,'#e8d4a0');c.shade(cols={'#e8d4a0'});c.ell(2,11,2,8,'#c8b090');c.ell(21,11,2,8,'#c8b090')
    c.line(8,16,8,8,BLUE);c.line(8,8,10,5,BLUE);c.line(10,5,12,8,BLUE);c.line(12,8,12,16,BLUE);c.line(14,16,14,10,BLUE);c.line(14,10,16,7,BLUE);c.line(16,7,18,10,BLUE)
    c.ell(17,15,2,2,'#8a6142');c.px(17,15,'#e8d4a0')
    c.px(6,11,K);c.px(9,11,K);c.line(6,13,9,13,K)
    for x,y in((1,2),(22,21),(3,21),(20,1)):c.px(x,y,ICE)
    c.outline();return c
def calendarsync():
    # a tangle of booking calendars stuck together with sync arrows, two guests' names on the same night
    c=C(24,24);c.rect(2,5,13,17,W);c.rect(2,5,13,7,R);c.rect(10,9,21,21,W);c.rect(10,9,21,11,SPUR);c.shade(cols={W})
    for x in(4,7,10):c.px(x,10,K)
    c.rect(12,14,19,15,'#f29aa8');c.rect(12,16,19,17,'#6fb7ff')
    c.line(16,2,20,2,'#52a84a');c.px(20,1,'#52a84a');c.px(20,3,'#52a84a');c.line(3,22,7,22,'#52a84a');c.px(3,21,'#52a84a');c.px(3,23,'#52a84a')
    c.px(4,13,K);c.px(8,13,K);c.line(5,15,7,15,K)
    c.outline();return c
def autoreply():
    # a speech bubble on little legs, full of hearts and exclamation marks, waving a thank-you card
    c=C(24,24);c.ell(12,9,10,7,W);c.shade(cols={W});c.poly([(6,14),(4,19),(10,15)],W)
    c.px(8,7,K);c.px(15,7,K);c.line(9,11,14,11,K);c.px(8,10,K);c.px(15,10,K)
    c.px(4,5,R);c.px(5,4,R);c.px(19,5,R);c.px(18,4,R);c.rect(12,3,12,5,SPUR)
    c.line(9,16,8,22,K);c.line(14,16,15,22,K);c.rect(18,15,22,19,'#f29aa8')
    c.outline();return c
def saunapod():
    # a barrel sauna pod of pale wood with a round window, steam pouring out and a red-hot glow inside
    c=C(24,24);c.ell(12,14,10,8,'#c8a878');c.shade(cols={'#c8a878'})
    for x in(6,10,14,18):c.line(x,7,x,21,'#a8885a')
    c.ell(12,14,4,4,'#f09440');c.ell(12,14,2,2,Y);c.px(10,13,K);c.px(14,13,K)
    c.rect(4,22,6,23,'#5e3f28');c.rect(17,22,19,23,'#5e3f28')
    for x,y in((8,3),(12,1),(16,4),(10,5),(14,2)):c.px(x,y,'#e9ecef')
    c.outline();return c
def feecalc():
    # a pocket calculator with a smug face on its display, the total going up by itself, sparks off its keys
    c=C(24,24);c.rect(5,2,18,22,'#2b2f35');c.shade(cols={'#2b2f35'});c.rect(7,4,16,8,'#bdf2e6')
    c.px(9,5,K);c.px(14,5,K);c.line(9,7,14,7,K)
    for y in(11,14,17,20):
        for x in(7,10,13,16):c.px(x,y,W if (x+y)%3 else Y)
    c.rect(15,19,16,21,R)
    for x,y in((2,4),(21,8),(1,15),(22,18)):c.px(x,y,Y)
    c.outline();return c
M40={'scaffold':scaffold(),'donationbox':donationbox(),'stainedglass':stainedglass(),'restoplan':restoplan(),
     'calendarsync':calendarsync(),'autoreply':autoreply(),'saunapod':saunapod(),'feecalc':feecalc()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M40.items()],scale=8,cols=4,path='/tmp/mons39.png')
