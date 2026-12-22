"""V3 Berggalgen (R4 part 3, 22.12.2026): the factions' second areas (24x24, Classic look).
Occupied Lecture Hall 3 (Student Collective): furniture and paperwork of a very long protest. The Glasshouse (Lab Administration): plants with third-party funding."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';STEEL='#9aa3ad';IRON='#474d58';WOOD='#cc9450';GR='#52a84a';GR2='#94d26a';DG='#2e7a3e';POT='#cc6526';GLASS='#a8d6ff'
def foldseat():
    # a folding lecture seat, half shut: the seat is the lower jaw
    c=C(24,24);c.rect(4,1,19,11,WOOD);c.rect(3,15,20,18,WOOD);c.shade(cols={WOOD});c.rect(4,12,19,14,K)
    for x in range(5,19,3):c.px(x,12,WH);c.px(x+1,14,WH)
    c.rect(1,6,2,21,IRON);c.rect(21,6,22,21,IRON);c.rect(0,22,4,22,IRON);c.rect(19,22,23,22,IRON)
    c.rect(7,5,8,7,K);c.rect(15,5,16,7,K);c.line(6,3,9,4,K);c.line(14,4,17,3,K);c.rect(11,2,12,3,Y);c.line(16,16,18,17,'#5e3f28');c.outline();return c
def sleepbag():
    # a sleeping bag standing up like a caterpillar, two tired eyes in the hood
    c=C(24,24);B='#3b6fd1';c.ell(12,14,7,9,B);c.ell(12,8,7,7,B);c.shade(cols={B});c.ell(12,8,5,4,'#1b2550')
    c.rect(8,7,10,9,WH);c.rect(14,7,16,9,WH);c.px(9,9,K);c.px(15,9,K);c.rect(8,7,10,7,STEEL);c.rect(14,7,16,7,STEEL)
    for y in(14,17,20):c.line(6,y,18,y,'#2c4ba6')
    c.line(12,13,12,22,Y);c.rect(17,13,22,17,W);c.line(18,14,21,14,R);c.line(18,16,20,16,R);c.line(20,18,20,21,'#8a6142');c.outline();return c
def powerstrip():
    # a power strip plugged into a power strip, both overheating
    c=C(24,24);c.rect(1,15,22,21,WH);c.rect(9,8,22,13,W);c.shade(cols={WH,W})
    for x in(5,11):c.ell(x,18,2,2,STEEL);c.px(x-1,18,K);c.px(x+1,18,K)
    c.line(3,15,7,16,K);c.line(9,16,13,15,K);c.rect(16,17,17,19,R);c.rect(20,17,21,19,R)
    for x in(12,16,20):c.rect(x,10,x+1,11,K)
    c.line(8,10,5,11,K);c.line(5,11,5,14,K)
    for x,y in((10,6),(14,5),(18,6),(21,4)):c.ell(x,y,1,2,'#f09440');c.px(x,y+1,Y);c.px(x,y-3,R)
    c.outline();return c
def agenda():
    # the agenda on an endless roll of paper, item nine half ticked, icicles on the top roll
    c=C(24,24);c.rect(4,4,19,19,WH);c.shade(cols={WH});c.rect(2,1,21,4,'#d8ccbf');c.rect(2,19,21,22,'#d8ccbf');c.rect(1,1,2,4,'#8a6142');c.rect(21,1,22,4,'#8a6142');c.rect(1,19,2,22,'#8a6142');c.rect(21,19,22,22,'#8a6142')
    for x in(5,9,14,18):c.px(x,5,GLASS);c.px(x,6,GLASS)
    c.rect(7,8,8,10,K);c.rect(14,8,15,10,K);c.line(5,6,9,7,K);c.line(13,7,17,6,K);c.line(9,12,13,12,K)
    for y in(14,16,18):c.px(6,y,R if y<18 else STEEL);c.line(8,y,16-(y%4),y,STEEL)
    c.outline();return c
def flytrap():
    # a flytrap in a pot, jaws open to the left, a carrot instead of a fly
    c=C(24,24);c.rect(9,18,18,22,POT);c.rect(8,17,19,18,POT);c.line(14,17,15,12,DG);c.line(13,17,14,12,DG);c.poly([(20,5),(1,0),(3,6),(15,10)],GR);c.poly([(20,6),(1,14),(6,15),(17,13)],GR);c.ell(18,8,4,4,GR);c.shade(cols={GR,POT})
    c.poly([(3,5),(14,8),(4,12)],'#97242c')
    for x,y in((3,6),(6,7),(9,7)):c.px(x,y,WH)
    for x,y in((5,12),(8,11),(11,10)):c.px(x,y,WH)
    c.rect(15,4,16,5,WH);c.px(15,5,K);c.line(14,2,17,3,K);c.line(4,9,9,9,'#f09440');c.px(10,8,GR2);c.poly([(16,16),(22,11),(23,15)],DG);c.outline();return c
def cactus():
    # a cactus with glasses, a tie and a post for life
    c=C(24,24);c.rect(7,18,16,22,POT);c.rect(6,17,17,18,POT);c.rect(8,3,15,17,GR);c.ell(12,3,3,2,GR);c.rect(3,8,5,13,GR);c.rect(5,12,8,13,GR);c.rect(18,5,20,11,GR);c.rect(15,10,19,11,GR);c.shade(cols={GR,POT})
    for x,y in((9,2),(14,3),(9,12),(14,14),(4,9),(19,6),(8,15),(3,11)):c.px(x,y,WH)
    c.rect(8,5,10,8,WH);c.rect(13,5,15,8,WH);c.px(9,7,K);c.px(14,7,K);c.line(11,6,12,6,K);c.line(8,4,10,4,K);c.line(13,4,15,4,K);c.line(10,10,13,10,K)
    c.rect(11,12,12,16,R);c.px(12,0,'#ee7ab4');c.px(13,1,'#ee7ab4');c.outline();return c
def growlamp():
    # a grow lamp on a tripod, purple light day and night, one seedling with sunburn
    c=C(24,24);c.poly([(5,2),(18,2),(22,10),(1,10)],STEEL);c.shade(cols={STEEL});c.rect(1,10,22,11,IRON)
    c.poly([(3,12),(20,12),(17,19),(6,19)],'#9a6dcf');c.poly([(7,12),(16,12),(14,19),(9,19)],'#cdb2f0')
    c.rect(7,5,8,7,K);c.rect(14,5,15,7,K);c.line(5,3,9,5,K);c.line(13,5,17,3,K);c.rect(11,0,12,1,IRON)
    c.line(2,12,1,22,IRON);c.line(21,12,22,22,IRON);c.rect(9,20,14,22,POT);c.line(11,17,11,19,GR);c.px(10,16,GR2);c.px(12,16,GR2)
    for x,y in((0,5),(1,4),(23,5),(22,4)):c.px(x,y,Y)
    c.outline();return c
def orchid():
    # the endowed orchid: a bloom with a haughty face, a cachepot on a small desk, a telephone it never answers itself
    c=C(24,24);P='#ee7ab4';c.ell(12,3,3,3,P);c.ell(6,7,4,3,P);c.ell(18,7,4,3,P);c.ell(8,12,3,2,P);c.ell(16,12,3,2,P);c.shade(cols={P});c.ell(12,8,4,4,'#f9c2dc');c.ell(12,11,2,1,'#bf3f85')
    c.rect(10,6,10,8,K);c.rect(14,6,14,8,K);c.line(8,5,10,5,K);c.line(14,5,16,5,K);c.line(12,13,12,16,DG)
    c.rect(9,16,15,19,WH);c.rect(2,20,21,21,'#8a6142');c.rect(3,22,4,23,'#5e3f28');c.rect(19,22,20,23,'#5e3f28');c.rect(17,18,20,19,K);c.px(18,17,R);c.rect(3,17,6,19,W);c.line(4,18,5,18,STEEL)
    for x,y in((1,2),(22,2),(1,13),(22,14)):c.px(x,y,GLASS);c.px(x,y+1,WH)
    c.outline();return c
M54={'foldseat':foldseat(),'sleepbag':sleepbag(),'powerstrip':powerstrip(),'agenda':agenda(),'flytrap':flytrap(),'cactus':cactus(),'growlamp':growlamp(),'orchid':orchid()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M54.items()],scale=8,cols=4,path='/tmp/mons53.png')
