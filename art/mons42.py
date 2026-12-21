"""V3 Hofamstadt (R3 part 1, 21.12.2026): foes of the arrival area on the swan meadow, where the 12 stops (24x24, Classic look)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';OR='#f09440';ICE='#a8d6ff'
def grudgeswan():
    # a swan hissing at you: wings half up, neck in an S, black mask, an orange beak and a very fixed look
    c=C(24,24);c.ell(14,16,7,5,W);c.poly([(12,13),(22,4),(22,14)],'#d8ccbf');c.poly([(10,14),(17,3),(18,12)],W)
    c.rect(6,6,8,14,W);c.rect(4,3,8,6,W);c.shade(cols={W})
    c.rect(3,4,4,5,K);c.rect(0,5,3,6,OR);c.px(6,4,R)
    c.rect(11,21,12,22,K);c.rect(16,21,17,22,K);c.rect(9,23,12,23,K);c.rect(14,23,17,23,K);c.outline();return c
def floodgolem():
    # a flood barrier that got up: aluminium planks stacked between two posts, sandbag feet, a tide mark across the chest
    c=C(24,24)
    for i,y in enumerate((4,8,12,16)):c.rect(5,y,18,y+3,STEEL if i%2 else '#c9ced6')
    c.shade(cols={STEEL,'#c9ced6'});c.rect(3,2,4,20,'#474d58');c.rect(19,2,20,20,'#474d58')
    c.rect(7,6,9,7,Y);c.rect(14,6,16,7,Y);c.px(8,7,K);c.px(15,7,K);c.line(8,10,15,10,K)
    c.line(5,14,18,14,'#4a7ea6');c.px(7,15,'#4a7ea6');c.px(15,15,'#4a7ea6')
    c.ell(6,21,3,1,'#b58a62');c.ell(17,21,3,1,'#b58a62');c.rect(0,9,2,13,'#b58a62');c.rect(21,9,23,13,'#b58a62');c.outline();return c
def icequeue():
    # a queue that melted into one: three giant cones shoulder to shoulder, the first one holds up a number
    c=C(24,24)
    for x,col in((17,'#94d26a'),(11,'#f6d8bc'),(5,'#ee7ab4')):
        c.poly([(x-3,11),(x+4,11),(x+1,22)],'#cc9450');c.line(x-2,13,x+1,18,'#a0703a');c.ell(x,8,3,4,col);c.px(x-1,5,light(col,.5))
        c.px(x-1,8,K);c.px(x+1,8,K);c.line(x-1,10,x+1,10,K)
    c.rect(0,1,4,5,W);c.line(2,2,2,4,R);c.px(2,6,STEEL)
    for x,y in((9,1),(15,2),(21,3)):c.px(x,y,ICE);c.px(x,y+1,ICE)
    c.outline();return c
def bikehydra():
    # a bicycle rack with too many bicycles in it: three handlebar heads with glowing dynamo lamps on long necks, two wheels, chains
    c=C(24,24)
    for x in(6,17):c.ell(x,18,5,5,'#34373c');c.ell(x,18,3,3,STEEL);c.ell(x,18,2,2,'#6c7380');c.px(x,18,W)
    c.line(6,18,12,13,R);c.line(17,18,12,13,R);c.line(12,13,4,6,'#2db3a6');c.line(12,13,12,4,R);c.line(12,13,20,6,'#3b6fd1')
    for x,y in((4,5),(12,3),(20,5)):
        c.line(x-3,y-2,x+3,y-2,'#474d58');c.px(x-3,y-1,K);c.px(x+3,y-1,K);c.rect(x-1,y-1,x+1,y+1,Y);c.px(x,y,'#faea9c');c.px(x,y+2,K)
    c.line(8,13,16,13,'#9aa3ad');c.outline();return c
M43={'grudgeswan':grudgeswan(),'floodgolem':floodgolem(),'icequeue':icequeue(),'bikehydra':bikehydra()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M43.items()],scale=8,cols=4,path='/tmp/mons42.png')
