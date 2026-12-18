"""V3 Hafenost (R1 part 5): the third areas against the beaten faction (360-400), behind the second miniboss.
The Dockers' Social Club: the union's club behind the quay, for heroes who work for management now.
The Cloud: management's server room under the glass office, for heroes who stand with the union."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';ICE='#9fd3ff';GR='#5fb86c'
def skittles():
    # three skittle pins standing shoulder to shoulder like a picket, red bands round their necks, frowning
    c=C(24,24)
    for x0 in(3,10,17):
        c.ell(x0+2,5,2,2,W);c.rect(x0+1,8,x0+3,9,W);c.ell(x0+2,16,3,6,W)
        c.rect(x0,9,x0+4,10,R)
    c.shade(cols={W})
    for x0 in(3,10,17):c.px(x0+1,5,K);c.px(x0+3,5,K);c.line(x0+1,4,x0+2,4,K)
    c.rect(1,22,22,23,'#b07a3a');c.outline();return c
def bingo():
    # a bingo caller on a roll: a small man in a sparkly waistcoat behind a ball cage, a microphone, a ball flying out
    c=C(24,24);c.ell(8,5,3,3,'#e0b48a');c.rect(5,1,11,2,DG);c.px(7,5,K);c.px(10,5,K);c.line(7,7,10,7,K)
    c.rect(4,9,12,19,'#7a2a8a');c.shade(cols={'#7a2a8a'})
    for (x,y) in((5,11),(9,13),(6,16),(11,17)):c.px(x,y,Y)
    c.line(13,8,13,12,DG);c.ell(13,7,1,1,DG)
    c.ell(18,15,4,4,STEEL);c.ell(18,15,3,3,None);c.px(17,14,R);c.px(19,16,BL);c.px(18,17,Y)
    c.line(18,19,18,22,DG);c.rect(15,22,21,23,DG)
    c.ell(21,6,1,1,R);c.px(21,6,W)
    c.rect(5,20,7,23,'#2b2f35');c.rect(9,20,11,23,'#2b2f35')
    c.outline();return c
def jukebox():
    # a jukebox stuck on a protest song: arched cabinet, rainbow tubes, a record behind glass, lightning crackling at the top
    c=C(24,24);c.ell(11,7,8,6,'#b07a3a');c.rect(3,7,19,22,'#b07a3a');c.shade(cols={'#b07a3a'})
    c.ell(11,7,6,4,'#2b2f35');c.ell(11,8,3,3,'#1b1b22');c.px(11,8,R)
    for i,col in enumerate((R,OR,Y,GR,BL)):c.line(4+i,11,4+i,21,col)
    c.rect(11,13,18,16,'#2b3440');c.px(12,14,ICE);c.px(14,14,ICE);c.px(16,14,ICE)
    c.rect(11,18,18,21,DG);c.px(13,19,W);c.px(16,19,W)
    for (x,y) in((2,1),(4,0),(19,1),(21,3),(20,0)):c.px(x,y,ICE)
    c.outline();return c
def tombola():
    # the meat raffle tombola: a big drum on a stand full of tickets, frost creeping over it, a frozen joint of meat on top
    c=C(24,24);c.ell(11,12,8,7,'#9aa3ad');c.shade(cols={'#9aa3ad'});c.ell(11,12,6,5,'#d7ded9')
    for (x,y,col) in((8,10,Y),(12,13,R),(14,10,Y),(10,14,'#5fb86c'),(9,12,W)):c.rect(x,y,x+1,y,col)
    c.line(19,12,22,12,DG);c.line(22,12,22,15,DG)
    c.line(5,19,3,23,DG);c.line(17,19,19,23,DG)
    c.ell(11,3,3,2,'#e8a0a8');c.px(10,3,W);c.line(14,2,16,1,W)
    for (x,y) in((4,7),(5,6),(17,6),(18,7),(3,13),(19,15),(6,18)):c.px(x,y,ICE)
    c.px(8,11,K);c.px(14,11,K)
    c.outline();return c
def serverrack():
    # a server rack running hot: a black cabinet, blinking slots, a red-hot glow at the bottom, heat shimmer rising from the top
    c=C(24,24);c.rect(5,3,18,22,'#2b2f35');c.shade(cols={'#2b2f35'},lit=False)
    for y in range(5,19,3):
        c.line(7,y,16,y,'#1b1b22');c.px(8,y+1,GR);c.px(10,y+1,Y if y%2 else GR)
    c.rect(7,19,16,21,'#e8643a');c.line(8,20,15,20,Y)
    c.px(9,6,R);c.px(14,6,R)
    for (x,y) in((7,1),(9,0),(12,1),(15,0),(17,1)):c.px(x,y,OR)
    c.outline();return c
def chatbot():
    # a help desk chatbot that cannot help: a floating speech bubble with a smiley face, three dots, a tiny headset
    c=C(24,24);c.ell(11,9,9,7,'#6fb7ff');c.poly([(5,14),(3,21),(10,15)],'#6fb7ff');c.shade(cols={'#6fb7ff'})
    c.px(8,7,K);c.px(14,7,K);c.line(8,11,14,11,K);c.px(7,10,K);c.px(15,10,K)
    c.line(3,6,3,11,DG);c.line(3,4,6,2,DG);c.rect(2,9,3,11,'#2b2f35')
    for x in(14,17,20):c.px(x,19,W)
    c.outline();return c
def cableloom():
    # a cable loom with ambitions: a thick bundle of cables rearing up like a snake, plug head with two pin fangs, cable ties as scales
    c=C(24,24);col='#3b6fd1'
    for (x0,y0,x1,y1) in((3,21,12,21),(12,21,16,16),(16,16,12,10),(12,10,10,6)):
        for d in(-1,0,1):c.line(x0+d,y0,x1+d,y1,col)
    c.line(4,22,13,22,'#f2c14e');c.line(4,20,12,20,'#c8323b')
    c.shade(cols={col})
    c.rect(7,1,13,6,'#2b2f35');c.px(8,3,R);c.px(12,3,R);c.line(8,7,8,8,STEEL);c.line(12,7,12,8,STEEL)
    for (x,y) in((13,19),(15,14),(13,11)):c.px(x,y,W)
    c.outline();return c
def aiassist():
    # the AI productivity assistant: a glowing tablet with a giant friendly eye, a halo of notifications, a lightning bolt as a tie
    c=C(24,24);c.rect(5,4,18,21,'#2b2f35');c.rect(6,5,17,19,'#11161f')
    c.ell(11,10,4,3,'#9fd3ff');c.ell(11,10,2,2,'#3b6fd1');c.px(11,10,W)
    c.poly([(11,14),(13,14),(11,16),(13,16),(10,19),(11,17),(9,17)],Y)
    for (x,y,col) in((2,2,R),(20,1,R),(1,10,OR),(22,9,R),(21,17,OR)):c.rect(x,y,x+1,y+1,col)
    c.rect(10,22,13,23,DG)
    c.outline();return c
M11={'skittles':skittles(),'bingo':bingo(),'jukebox':jukebox(),'tombola':tombola(),'serverrack':serverrack(),'chatbot':chatbot(),'cableloom':cableloom(),'aiassist':aiassist()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M11.items()],scale=8,cols=4,path='/tmp/mons10.png')
