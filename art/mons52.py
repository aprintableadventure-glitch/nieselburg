"""V3 Berggalgen (R4 part 2, 22.12.2026): the two faction areas and their leaders (24x24, Classic look).
The Shared Kitchen (Student Collective): food that outlived its owners. Practical Lab 0.12 (Lab Administration): experiments on the loose.
Leaders: Floor Speaker Malte and Professor Edeltraud."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';STEEL='#9aa3ad';MOLD='#52a84a';MOLD2='#94d26a';GLASS='#a8d6ff'
def yoghurt():
    # a big yoghurt pot with the lid peeled back like a hat, something pink and furry looking over the rim
    c=C(24,24);c.poly([(4,10),(20,10),(18,22),(6,22)],WH);c.shade(cols={WH});c.ell(12,8,7,4,'#ee7ab4');c.ell(8,6,2,2,MOLD2);c.ell(16,5,2,2,MOLD)
    c.poly([(15,2),(23,0),(22,8),(18,8)],STEEL);c.line(17,3,21,2,W)
    c.rect(8,8,9,9,K);c.rect(14,8,15,9,K);c.line(7,6,9,7,K);c.line(14,7,16,6,K)
    c.rect(6,13,18,18,'#6fa0f0');c.line(8,15,15,15,W);c.line(7,17,16,14,R);c.line(7,14,16,17,R);c.outline();return c
def lasagne():
    # a slab of lasagne in its dish, layers like rock, one corner lifted as a mouth
    c=C(24,24);c.rect(1,17,22,21,'#4a7ea6');c.rect(3,5,20,17,Y);c.shade(cols={Y,'#4a7ea6'})
    for y in(8,12,16):c.rect(3,y,20,y,R);c.rect(3,y+1,20,y+1,'#8a3d16') if y<16 else None
    c.ell(8,4,4,1,MOLD);c.ell(17,5,2,1,MOLD2);c.rect(6,9,8,11,WH);c.rect(14,9,16,11,WH);c.px(7,11,K);c.px(14,11,K);c.line(5,7,9,8,K);c.line(13,8,17,7,K)
    c.rect(8,14,15,15,K);c.px(9,14,WH);c.px(12,14,WH);c.px(15,14,WH);c.outline();return c
def oldkebab():
    # a kebab in its foil, sauce still burning on top, two peppers for horns
    c=C(24,24);c.poly([(5,9),(19,9),(15,23),(9,23)],STEEL);c.shade(cols={STEEL});c.ell(12,8,8,4,'#e8c088');c.ell(12,6,6,3,'#8a3d16')
    c.ell(7,4,1,2,MOLD);c.ell(17,4,1,2,MOLD);c.line(8,3,10,6,R);c.line(14,6,16,3,R)
    c.rect(8,10,9,11,Y);c.rect(14,10,15,11,Y);c.line(7,8,10,9,K);c.line(13,9,16,8,K);c.rect(9,14,14,15,K);c.px(10,14,W);c.px(13,14,W)
    for x,y in((10,1),(13,0),(16,1),(7,1)):c.px(x,y,'#f09440');c.px(x,y+1,Y)
    c.outline();return c
def flatcheese():
    # a wedge of cheese that wears slippers and a towel and has lived here longest
    c=C(24,24);c.poly([(1,9),(15,2),(23,8),(23,19),(1,19)],Y);c.shade(cols={Y});c.poly([(1,9),(15,2),(23,8)],'#faea9c')
    for x,y,r in((19,12,2),(5,16,1),(16,17,1)):c.ell(x,y,r,r,'#c49a22')
    for x,y in((3,8),(9,5),(20,18),(2,18),(14,3)):c.ell(x,y,2,1,'#2db3a6');c.px(x,y,'#bdf2e6')
    c.rect(5,11,7,13,WH);c.rect(12,11,14,13,WH);c.px(5,13,K);c.px(12,13,K);c.rect(5,11,7,11,'#c49a22');c.rect(12,11,14,11,'#c49a22');c.line(7,16,12,16,K)
    c.rect(3,20,8,22,'#ee7ab4');c.rect(13,20,18,22,'#ee7ab4');c.outline();return c
def petridish():
    # a petri dish on edge: the colonies inside have arranged themselves into a face and a quorum
    c=C(24,24);c.ell(12,12,10,10,GLASS);c.shade(cols={GLASS});c.ell(12,12,8,8,'#f9c486');c.ell(8,9,3,3,MOLD);c.ell(16,9,3,3,'#ee7ab4');c.ell(12,17,4,2,'#9a6dcf')
    c.rect(8,9,9,10,K);c.rect(15,9,16,10,K);c.line(10,17,14,17,K);c.px(5,14,R);c.px(18,14,R);c.px(12,5,R);c.px(13,12,MOLD2);c.line(5,6,8,3,WH);c.outline();return c
def labrat():
    # a white rat on its hind legs: mortarboard, tiny lab coat, a pointer
    c=C(24,24);F='#d8ccbf';c.ell(11,16,5,6,WH);c.ell(10,8,5,4,F);c.poly([(1,9),(6,6),(6,11)],F);c.ell(14,5,2,2,F);c.shade(cols={F,WH});c.px(14,5,'#f6a5a8')
    c.rect(5,2,17,3,'#2b2f36');c.rect(8,4,13,4,'#2b2f36');c.line(17,3,18,7,Y);c.px(1,9,'#e8636d');c.rect(7,7,8,8,R);c.line(3,10,1,12,K)
    c.line(11,12,11,21,STEEL);c.rect(12,14,14,15,'#3b6fd1');c.line(6,14,1,18,'#8a6142');c.line(16,20,21,18,'#f6a5a8');c.line(21,18,22,12,'#f6a5a8');c.rect(7,22,9,22,'#f6a5a8');c.rect(13,22,15,22,'#f6a5a8');c.outline();return c
def centrifuge():
    # a bench centrifuge with its lid up, tubes flying round, sparks and a dial far in the red
    c=C(24,24);c.rect(2,12,21,21,W);c.shade(cols={W});c.ell(12,11,9,3,'#474d58');c.ell(12,11,6,2,'#2b2f36');c.poly([(4,8),(6,1),(20,1),(21,8)],STEEL)
    for x,y,v in((6,11,MOLD2),(11,10,R),(17,11,GLASS)):c.rect(x,y-2,x+1,y,v)
    c.rect(5,15,7,16,K);c.rect(13,15,15,16,K);c.line(4,13,8,14,K);c.line(12,14,16,13,K);c.line(7,19,13,19,K);c.ell(19,17,1,1,R)
    c.line(1,3,3,6,Y);c.line(3,6,0,8,Y);c.line(23,2,21,5,Y);c.line(21,5,23,8,Y);c.rect(3,22,5,22,'#2b2f36');c.rect(18,22,20,22,'#2b2f36');c.outline();return c
def minuseighty():
    # an ultra-cold freezer: a tall white box, chained, ice growing out of the door, a red alarm and bad temper
    c=C(24,24);c.rect(4,1,19,21,WH);c.shade(cols={WH});c.rect(6,3,14,6,'#1b2550');c.rect(7,4,8,5,R);c.rect(10,4,12,5,'#6fa0f0');c.rect(16,3,17,4,R)
    c.rect(7,9,8,11,K);c.rect(14,9,15,11,K);c.line(5,7,9,8,K);c.line(13,8,17,7,K)
    c.rect(5,14,18,16,'#0e4650')
    for x in(5,8,11,14,17):c.line(x,14,x,16+(x%2),'#bdf2e6')
    for x in range(4,20,2):c.px(x,18,STEEL)
    c.rect(11,18,13,20,Y)
    for x,y in((1,6),(2,14),(22,9),(21,17),(1,20)):c.px(x,y,GLASS);c.px(x,y+1,'#bdf2e6')
    c.rect(5,22,7,22,'#2b2f36');c.rect(16,22,18,22,'#2b2f36');c.outline();return c
def malte():
    # Floor Speaker Malte: a bun, a beard, three jumpers and a dressing gown, a wooden spoon for a gavel
    c=C(24,24);skin='#e8b48c';H='#8a6142';c.ell(12,7,4,4,skin);c.ell(12,4,5,2,H);c.ell(12,1,2,1,H);c.rect(9,9,15,10,H);c.px(10,6,K);c.px(14,6,K);c.line(11,9,13,9,K)
    c.rect(6,11,17,19,'#97242c');c.rect(10,11,13,19,'#2e7a3e');c.shade(cols={'#97242c','#2e7a3e'});c.rect(10,11,13,11,Y);c.line(10,14,13,14,'#f09440');c.rect(6,16,17,16,Y)
    c.rect(4,12,5,17,'#97242c');c.rect(18,12,19,15,'#97242c');c.line(20,16,20,6,'#b58a62');c.ell(20,5,1,2,'#cc9450')
    c.rect(8,20,11,21,'#2c4ba6');c.rect(13,20,16,21,'#2c4ba6');c.rect(7,22,11,22,'#ee7ab4');c.rect(13,22,17,22,'#ee7ab4');c.outline();return c
def edeltraud():
    # Professor Edeltraud: a silver bob, round glasses, a spotless lab coat, a clipboard and a flask that glows
    c=C(24,24);skin='#e8c4a0';c.ell(12,6,4,4,skin);c.ell(12,3,5,2,'#c9ced6');c.rect(7,3,8,9,'#c9ced6');c.rect(16,3,17,9,'#c9ced6');c.rect(9,5,11,7,GLASS);c.rect(13,5,15,7,GLASS);c.px(10,6,K);c.px(14,6,K);c.px(12,6,K);c.line(11,9,13,9,R)
    c.rect(6,11,17,20,WH);c.shade(cols={WH});c.rect(11,11,12,15,'#673c92');c.line(12,15,12,20,STEEL);c.px(8,13,'#3b6fd1');c.px(9,13,R)
    c.rect(4,12,5,17,WH);c.rect(18,12,19,16,WH);c.rect(1,13,5,19,'#8a6142');c.rect(2,14,4,18,W);c.poly([(20,13),(22,13),(23,18),(18,18)],MOLD2);c.rect(20,10,21,13,GLASS)
    c.rect(9,21,11,21,'#474d58');c.rect(13,21,15,21,'#474d58');c.rect(8,22,11,22,K);c.rect(13,22,16,22,K);c.outline();return c
M53={'yoghurt':yoghurt(),'lasagne':lasagne(),'oldkebab':oldkebab(),'flatcheese':flatcheese(),'petridish':petridish(),'labrat':labrat(),
     'centrifuge':centrifuge(),'minuseighty':minuseighty(),'malte':malte(),'edeltraud':edeltraud()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M53.items()],scale=8,cols=5,path='/tmp/mons52.png')
