"""V3 Weinburging (R5 part 5, 22.12.2026): the grounds against the beaten faction (24x24, Classic look).
The Quiet Playground (Residents' Association ground): play equipment with opening hours. Plots 41 to 96 (Show Home Developers ground): pegs, signs and instruments on land that is sold already."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';OR='#f09440';B='#3b6fd1';B2='#2c4ba6';GL='#a8d6ff';WD='#8a6142';T='#2db3a6';SN='#d8ccbf'
def trampoline():
    # a garden trampoline standing on its edge springs, net up like raised hackles, one forgotten sock
    c=C(24,24);c.ell(12,14,11,5,B);c.shade(cols={B});c.ell(12,13,8,3,INK)
    for x in(2,8,15,21):c.line(x,2,x,12,ST)
    for x in(4,12,19):c.line(x,18,x-1,22,IR)
    c.outline()
    for x in range(3,21,3):c.line(x,4,x+2,6,LT);c.line(x+2,4,x,6,LT)
    c.line(2,3,21,3,OR);c.rect(6,8,8,10,WH);c.rect(14,8,16,10,WH);c.px(6,9,K);c.px(14,9,K);c.line(5,7,9,8,K);c.line(14,8,17,7,K);c.line(8,13,15,13,WH);c.px(9,14,WH);c.px(14,14,WH);c.rect(18,12,19,14,R);return c
def springhorse():
    # a spring rider horse facing left, all teeth, nobody on it
    c=C(24,24);c.poly([(1,7),(5,2),(10,3),(12,8),(20,8),(22,13),(18,16),(8,16),(6,10),(2,11)],R);c.shade(cols={R})
    for i,y in enumerate((17,19,21)):c.line(9,y,16,y,ST if i%2 else LT);c.line(16 if i%2 else 9,y,9 if i%2 else 16,y+1,IR)
    c.rect(6,22,19,23,IR);c.outline()
    c.poly([(8,1),(12,3),(13,9),(10,7)],Y);c.rect(5,4,7,6,WH);c.px(5,5,K);c.line(4,3,8,4,K);c.line(1,9,5,9,WH);c.px(2,10,K);c.px(4,10,K);c.rect(12,6,13,9,Y);c.line(12,5,16,5,Y);c.rect(14,9,18,11,B);c.line(21,9,23,12,Y);return c
def staticslide():
    # a plastic slide charged by a whole summer of trousers, sparks at the lower end
    c=C(24,24);c.poly([(14,3),(19,3),(8,21),(1,21),(1,18),(5,17)],Y);c.shade(cols={Y});c.rect(18,2,19,22,B);c.rect(22,2,23,22,B)
    for y in(6,10,14,18):c.line(19,y,22,y,B2)
    c.outline();c.line(15,4,5,18,OR)
    c.rect(9,8,11,10,WH);c.rect(13,8,15,10,WH);c.px(9,9,K);c.px(13,9,K);c.line(8,7,11,8,K);c.line(13,8,16,7,K);c.line(8,13,12,13,K)
    for a,b in(((1,10),(3,13)),((3,13),(1,14)),((1,14),(4,17)),((9,1),(7,3)),((7,3),(10,4)),((10,22),(13,20)),((13,20),(13,23))):c.line(*a,*b,GL)
    c.px(2,8,WH);c.px(14,19,WH);return c
def climbdragon():
    # the wooden climbing dragon with a red inspection sticker, smoking from both nostrils
    c=C(24,24);c.poly([(1,8),(7,4),(12,5),(13,12),(18,12),(23,6),(22,17),(18,20),(8,20),(7,12),(2,12)],G2);c.shade(cols={G2});c.rect(8,20,10,23,WD);c.rect(17,19,19,23,WD);c.outline()
    for x,y in((9,2),(13,7),(15,10),(19,10)):c.poly([(x,y+2),(x+1,y-1),(x+3,y+2)],OR)
    c.rect(6,5,8,7,WH);c.px(6,6,K);c.line(5,4,9,5,K);c.line(2,10,8,10,K);c.px(3,11,WH);c.px(5,11,WH);c.px(7,11,WH)
    c.line(0,12,0,17,OR);c.line(1,13,2,18,Y);c.line(3,13,3,16,OR);c.px(1,5,LT);c.px(3,3,LT)
    c.rect(11,14,16,18,WH);c.line(12,15,15,17,R);c.line(15,15,12,17,R);return c
def boundstone():
    # a granite boundary stone that has got up in the night, with muddy little feet
    c=C(24,24);c.poly([(5,20),(5,6),(9,2),(15,2),(19,6),(19,20)],ST);c.shade(cols={ST});c.rect(5,20,9,22,WD);c.rect(14,20,18,22,WD);c.outline()
    c.line(12,2,12,5,R);c.line(9,4,15,4,R);c.rect(7,8,9,11,WH);c.rect(14,8,16,11,WH);c.px(7,10,K);c.px(14,10,K);c.line(6,7,10,8,K);c.line(14,8,17,7,K);c.line(9,14,15,14,K)
    c.line(9,17,9,18,IR);c.line(11,16,11,18,IR);c.line(13,17,15,17,IR);c.rect(3,19,4,21,G2);c.rect(20,18,21,21,G2)
    for x,y in((2,23),(21,23),(23,22)):c.px(x,y,WD)
    return c
def soldsign():
    # an estate agent's sign, hopping on its post; SOLD in red over everything
    c=C(24,24);c.rect(2,3,21,15,W);c.shade(cols={W});c.rect(10,16,13,23,WD);c.outline();c.rect(2,3,21,5,B)
    c.rect(5,7,7,9,K);c.rect(15,7,17,9,K);c.px(5,7,WH);c.px(15,7,WH);c.line(4,6,8,7,K);c.line(15,7,18,6,K)
    c.rect(4,11,19,14,R)
    for x in(5,9,13,16):c.line(x,12,x+1,12,WH);c.px(x,13,WH)
    c.line(6,20,8,18,LT);c.line(16,18,18,20,LT);return c
def tarboiler():
    # a road crew's tar cooker with a burner under it and nobody who ordered a road
    c=C(24,24);c.rect(4,7,20,17,IR);c.ell(12,7,8,3,IR);c.rect(16,0,18,6,ST);c.shade(cols={IR,ST});c.ell(6,20,3,3,INK);c.ell(18,20,3,3,INK);c.outline();c.ell(11,7,6,2,K);c.px(9,6,LT)
    c.rect(6,10,8,12,Y);c.rect(14,10,16,12,Y);c.px(6,11,K);c.px(14,11,K);c.line(5,9,9,10,OR);c.line(14,10,17,9,OR);c.rect(8,14,14,15,K);c.px(9,16,K);c.px(9,17,K);c.px(13,16,K)
    for x in(9,12,15):c.poly([(x-1,22),(x,18),(x+2,22)],OR);c.px(x,21,Y)
    c.line(20,1,22,0,LT);c.px(21,3,LT);c.ell(6,20,1,1,ST);c.ell(18,20,1,1,ST);return c
def theodolite():
    # a surveying instrument on three legs, one lens for an eye, a red beam already on you
    c=C(24,24);c.rect(7,3,17,12,Y);c.ell(9,7,4,4,IR);c.shade(cols={Y});c.rect(10,1,14,2,IR);c.rect(9,13,15,14,IR);c.line(10,15,4,23,WD);c.line(12,15,12,23,WD);c.line(14,15,20,23,WD);c.outline()
    c.ell(9,7,3,3,GL);c.ell(9,7,1,1,K);c.px(8,6,WH);c.line(5,3,12,4,K);c.rect(14,5,16,9,'#0e4650');c.px(15,6,'#94d26a');c.px(15,8,'#94d26a')
    c.line(0,8,5,7,R);c.px(0,7,'#e8636d');c.px(1,5,Y);c.px(2,11,Y);c.line(20,3,21,5,GL);c.line(21,5,19,6,GL);c.line(19,6,21,9,GL);return c
M64={'trampoline':trampoline(),'springhorse':springhorse(),'staticslide':staticslide(),'climbdragon':climbdragon(),'boundstone':boundstone(),'soldsign':soldsign(),'tarboiler':tarboiler(),'theodolite':theodolite()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M64.items()],scale=8,cols=4,path='/tmp/mons63.png')
