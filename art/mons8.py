"""V3 Hafenost (R1 part 4): the second areas against the beaten faction (320-360).
MV Next Day Delivery: the union's ship at anchor, for heroes who beat Brunhilde and work for management now.
Last-Mile Van Depot: management's delivery depot, for heroes who beat Kevin and stand with the union."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';ICE='#9fd3ff';GR='#2f8a4a'
def boxstack():
    # a stack of shipping containers with a grudge: three boxes in red, blue and green, corrugated, two angry slot eyes in the top one
    c=C(24,24)
    for (x0,y0,x1,y1,col) in((2,15,21,22,R),(3,8,20,14,BL),(5,1,18,7,GR)):c.rect(x0,y0,x1,y1,col)
    c.shade(cols={R,BL,GR})
    for x in range(4,21,3):c.line(x,16,x,21,dark(R,.7))
    for x in range(5,20,3):c.line(x,9,x,13,dark(BL,.7))
    c.rect(7,3,9,4,W);c.rect(13,3,15,4,W);c.px(8,4,K);c.px(14,4,K);c.line(7,2,9,3,K);c.line(15,2,13,3,K)
    c.rect(9,17,14,19,Y);c.outline();return c
def gullsteward():
    # a seagull shop steward: white gull with grey wings, a red armband, a yellow beak open mid-speech, a chip in its claw
    c=C(24,24);c.ell(12,13,7,6,W);c.ell(10,8,4,4,W);c.shade(cols={W})
    c.poly([(13,10),(23,6),(20,14)],G);c.poly([(11,11),(1,7),(4,15)],G);c.line(2,8,8,11,DG)
    c.rect(14,13,18,15,R);c.px(9,7,K);c.poly([(5,8),(1,9),(5,10)],Y);c.px(2,10,OR)
    c.line(10,19,9,23,OR);c.line(14,19,15,23,OR);c.rect(16,20,19,21,'#e8c070')
    c.outline();return c
def reefer():
    # a reefer container unit on a work-to-rule: a white fridge box with a fan grille, frost on the corners, a sulking display
    c=C(24,24);c.rect(2,3,21,21,'#e4ebf3');c.shade(cols={'#e4ebf3'})
    c.ell(8,13,4,4,DG);c.line(5,13,11,13,G);c.line(8,10,8,16,G);c.ell(8,13,1,1,STEEL)
    c.rect(14,6,19,10,'#1a1f2a');c.px(15,7,ICE);c.px(18,7,ICE);c.line(16,8,17,8,ICE);c.px(15,9,ICE);c.px(18,9,ICE)
    for (x,y) in((3,4),(4,3),(20,4),(19,3),(3,20),(20,20)):c.px(x,y,ICE)
    c.rect(14,13,19,19,STEEL);c.px(16,16,DG);c.outline();return c
def galley():
    # the galley stove with seniority: a heavy iron ship's stove, a pot rattling on top, flames in the door, a union badge riveted on
    c=C(24,24);c.rect(3,9,20,22,'#4a4e54');c.shade(cols={'#4a4e54'});c.rect(2,8,21,9,'#35383c')
    c.rect(6,13,13,19,'#2b2f35');c.rect(7,15,12,19,'#e8643a');c.rect(8,17,11,19,Y)
    c.ell(16,5,4,3,STEEL);c.rect(12,5,20,7,STEEL);c.px(14,1,G);c.px(17,0,G);c.px(19,2,G)
    c.ell(17,15,2,2,R);c.px(17,15,W);c.px(9,11,ICE);c.px(10,11,K)
    c.outline();return c
def van():
    # a delivery van with a tight schedule: a small white van, headlight eyes narrowed, a parcel jammed in the door, a stopwatch on the roof
    c=C(24,24);c.rect(1,8,16,19,W);c.poly([(16,10),(21,12),(22,19),(16,19)],W);c.shade(cols={W})
    c.rect(17,12,20,15,'#2b3440');c.rect(3,10,13,12,Y);c.rect(10,14,14,18,'#c9a070')
    c.ell(5,20,2,2,'#2b2f35');c.ell(17,20,2,2,'#2b2f35');c.px(5,20,G);c.px(17,20,G)
    c.rect(21,16,22,17,Y);c.line(20,16,22,15,K)
    c.ell(8,5,2,2,STEEL);c.px(8,5,R);c.px(8,2,DG)
    c.outline();return c
def cargobike():
    # a cargo bike on probation: a long blue box bike, two wheels, a handlebar that looks like raised eyebrows, a box that is too full
    c=C(24,24);c.ell(4,19,3,3,'#2b2f35');c.ell(19,19,3,3,'#2b2f35');c.ell(4,19,1,1,G);c.ell(19,19,1,1,G)
    c.rect(1,10,11,16,BL);c.shade(cols={BL});c.rect(2,7,10,9,'#c9a070');c.rect(4,5,8,7,'#d9b45a')
    c.line(11,15,19,19,DG);c.line(15,16,16,9,DG);c.line(14,8,18,8,DG);c.rect(13,7,14,8,K);c.rect(18,7,19,8,K)
    c.px(4,12,W);c.px(8,12,W);c.px(4,13,K);c.px(8,13,K);c.line(5,14,7,14,K)
    c.outline();return c
def charger():
    # a fast charger at full power: a tall green charging post, a cable coiled like a tail, a screen grinning, sparks crackling
    c=C(24,24);c.rect(7,2,16,22,'#5fb86c');c.shade(cols={'#5fb86c'});c.rect(6,21,17,23,DG)
    c.rect(9,5,14,10,'#1a1f2a');c.px(10,7,ICE);c.px(13,7,ICE);c.line(10,9,13,9,ICE)
    c.line(16,13,20,14,'#2b2f35');c.line(20,14,21,18,'#2b2f35');c.line(21,18,18,20,'#2b2f35')
    c.poly([(11,12),(13,12),(11,15),(13,15),(10,19),(11,16),(9,16)],Y)
    for (x,y) in((3,4),(4,6),(20,3),(21,6),(2,10)):c.px(x,y,ICE)
    c.outline();return c
def fridgelorry():
    # the refrigerated lorry that rates you: a big cold lorry box with a rating panel of stars, an eye camera, icicles under the bumper
    c=C(24,24);c.rect(1,4,16,18,'#e4ebf3');c.rect(16,8,22,18,BL);c.shade(cols={'#e4ebf3',BL})
    c.rect(17,9,21,12,'#2b3440');c.ell(19,15,1,1,R)
    for x in(3,6,9,12):c.px(x,7,Y);c.px(x+1,7,Y)
    c.px(14,7,G);c.ell(8,12,3,3,'#2b2f35');c.ell(8,12,1,1,ICE);c.px(8,11,W)
    c.ell(5,19,2,2,'#2b2f35');c.ell(18,19,2,2,'#2b2f35')
    for x in(2,10,13):c.px(x,19,ICE);c.px(x,20,ICE)
    c.outline();return c
M9={'boxstack':boxstack(),'gullsteward':gullsteward(),'reefer':reefer(),'galley':galley(),'dvan':van(),'cargobike':cargobike(),'charger':charger(),'fridgelorry':fridgelorry()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M9.items()],scale=8,cols=4,path='/tmp/mons8.png')
