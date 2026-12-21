"""V3 Hofamstadt (R3 part 5, 21.12.2026): the grounds you fight on against the beaten faction (24x24, Classic look).
The Boathouse (Pub Regulars ground): an outboard motor, a landing net, a fish finder and the club smoker that sends bills.
The Infinity Pool (Riverside Lofts ground): a reserved sun lounger, an inflatable flamingo, a patio heater and the smart mirror."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';LS='#c9ced6';WOOD='#8a6142';TEAL='#2db3a6';BD='#474d58';OR='#f09440';PK='#ee7ab4'
def outboard():
    # an old outboard motor clamped to a plank: blue cowling with a face, tiller to the left, a bent propeller below, smoke instead of a start
    c=C(24,24);c.rect(10,11,14,19,STEEL);c.rect(1,12,9,14,WOOD);c.rect(6,2,19,11,'#3b6fd1');c.rect(6,9,19,10,W);c.rect(8,17,17,19,STEEL);c.shade()
    c.ell(18,18,1,3,Y);c.ell(18,18,0,1,BD);c.rect(9,20,12,22,BD);c.line(2,8,6,7,BD);c.rect(0,7,2,9,R)
    c.rect(8,4,10,6,W);c.rect(14,4,16,6,W);c.px(9,6,K);c.px(14,6,K);c.line(7,2,10,4,K);c.line(17,2,14,4,K);c.line(10,8,14,8,K)
    for x,y in((21,3),(22,1),(20,0)):c.px(x,y,LS)
    c.outline();return c
def landnet():
    # a landing net standing on its handle, the hoop as a wide open mouth, green mesh bag behind it and one old boot inside
    c=C(24,24);c.line(15,13,21,22,WOOD);c.line(16,13,22,22,WOOD);c.ell(9,8,8,7,'#2e7a3e');c.ell(9,8,6,5,'#1d4a30')
    for i in range(-4,5,3):c.line(9+i,3,9+i,13,'#52a84a')
    for i in(5,8,11):c.line(3,i,15,i,'#52a84a')
    c.rect(4,5,7,7,W);c.rect(11,5,14,7,W);c.px(5,7,K);c.px(11,7,K);c.line(3,3,7,5,K);c.line(15,3,11,5,K)
    c.rect(7,10,9,13,'#a0703a');c.rect(7,12,12,13,'#a0703a');c.px(8,10,Y);c.outline();return c
def fishfinder():
    # a fish finder on its bracket: a green sonar screen with one fish on it and it looks like you, sparks on the cable
    c=C(24,24);c.rect(2,3,21,17,BD);c.rect(9,18,14,20,STEEL);c.rect(6,21,17,22,STEEL);c.shade();c.rect(4,5,16,15,'#0e4650')
    for x in range(4,17):c.px(x,14-(x*5%3),'#2db3a6')
    c.rect(6,7,8,9,'#94d26a');c.rect(12,7,14,9,'#94d26a');c.px(7,9,K);c.px(12,9,K);c.line(8,12,12,12,'#94d26a');c.px(7,11,'#94d26a');c.px(13,11,'#94d26a')
    c.px(19,6,R);c.px(19,9,Y);c.px(19,12,'#52a84a');c.line(22,18,20,20,Y);c.line(20,20,23,21,Y);c.line(23,21,21,23,Y);c.line(0,1,2,2,Y);c.outline();return c
def clubsmoker():
    # the angling club's smoker: a black barrel on legs with a chimney, a glowing door, two smoked fish on hooks and an invoice
    c=C(24,24);c.rect(3,7,17,19,BD);c.rect(13,1,16,7,'#6c7380');c.rect(4,20,5,23,BD);c.rect(15,20,16,23,BD);c.shade()
    c.rect(5,14,15,18,K);c.rect(6,16,14,18,'#cc6526')
    for x in(7,10,13):c.line(x,18,x,15,OR);c.px(x,17,Y)
    c.rect(5,9,8,11,Y);c.rect(12,9,15,11,Y);c.px(7,11,K);c.px(13,11,K);c.line(4,7,8,9,K);c.line(16,7,12,9,K)
    for x in(20,22):c.line(x,5,x,10,'#cc9450');c.px(x,11,'#a0703a')
    c.line(17,4,23,4,STEEL);c.rect(18,14,23,21,W)
    for y in(16,18):c.line(19,y,22,y,STEEL)
    c.px(22,20,R);c.px(11,1,LS);c.px(10,3,LS);c.px(18,1,LS);c.outline();return c
def lounger():
    # a teak sun lounger with the back up, a striped towel over it: reserved since six in the morning, sunglasses on
    c=C(24,24);c.rect(1,17,16,19,'#b58a62');c.poly([(13,18),(20,2),(23,3),(17,19)],'#b58a62');c.rect(3,20,4,23,WOOD);c.rect(14,20,15,23,WOOD);c.shade()
    c.poly([(8,17),(14,2),(21,2),(15,17)],W)
    for y in(2,3,4,8,9,14,15):
        for x in range(24):
            if c.get(x,y)==W:c.px(x,y,TEAL)
    c.rect(1,15,8,16,W);c.rect(3,15,4,16,TEAL);c.rect(7,15,8,16,TEAL)
    c.rect(8,5,12,8,K);c.rect(15,5,19,8,K);c.rect(12,5,15,5,K);c.px(9,6,'#a8d6ff');c.px(16,6,'#a8d6ff');c.line(11,11,15,11,K);c.outline();return c
def flamingo():
    # an inflatable flamingo pool ring, neck like a question mark, a waiting-list number on a tag
    c=C(24,24);c.ell(13,17,10,5,PK);c.ell(13,15,5,1,'#bf3f85');c.rect(5,5,8,15,PK);c.ell(8,4,4,3,PK);c.shade()
    c.rect(1,4,4,6,W);c.rect(1,6,3,8,K);c.px(7,3,K);c.px(7,4,K);c.px(6,3,W);c.line(5,1,9,2,K);c.poly([(17,13),(23,8),(23,15)],'#f9c2dc')
    c.rect(12,17,18,21,W);c.line(13,18,13,20,R);c.line(15,18,15,20,R);c.line(17,18,17,20,R);c.px(6,18,W);c.px(5,17,W);c.outline();return c
def patioheater():
    # a gas patio heater, a steel mushroom with a burning head, heating the whole sky
    c=C(24,24);c.ell(12,4,10,2,LS);c.rect(8,6,16,11,BD);c.rect(11,12,13,18,STEEL);c.rect(7,18,17,22,STEEL);c.shade()
    c.rect(9,6,15,11,'#cc6526');c.rect(9,7,10,9,Y);c.rect(14,7,15,9,Y);c.px(10,9,K);c.px(14,9,K);c.line(8,6,10,7,K);c.line(16,6,14,7,K);c.line(11,11,13,11,K)
    for x,y in((4,8),(3,11),(20,8),(21,11),(5,14),(19,14)):c.px(x,y,OR);c.px(x,y+1,Y)
    c.px(9,20,R);c.line(11,20,15,20,BD);c.outline();return c
def smartmirror():
    # a tall smart mirror with a ring of light, a much better looking you inside, prices along the edge
    c=C(24,24);c.rect(4,1,19,21,LS);c.rect(7,22,16,23,BD);c.shade();c.rect(6,2,17,19,'#a8d6ff');c.line(7,5,10,2,W);c.line(14,19,17,16,W)
    c.ell(12,9,4,5,'#e8b48c');c.rect(8,3,15,6,'#a0703a');c.rect(9,8,10,9,K);c.rect(14,8,15,9,K);c.rect(10,12,14,12,W);c.px(9,11,K);c.px(15,11,K)
    c.rect(8,15,16,19,TEAL);c.rect(15,14,17,15,Y)
    for x,y in((1,3),(22,5),(1,13),(22,16),(2,20)):c.px(x,y,'#faea9c');c.px(x,y+1,Y)
    c.outline();return c
M46={'outboard':outboard(),'landnet':landnet(),'fishfinder':fishfinder(),'clubsmoker':clubsmoker(),'lounger':lounger(),'flamingo':flamingo(),
     'patioheater':patioheater(),'smartmirror':smartmirror()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M46.items()],scale=8,cols=4,path='/tmp/mons45.png')
