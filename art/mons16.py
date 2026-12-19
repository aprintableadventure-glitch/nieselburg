"""Trade grounds (step 7 part 4): The Compost Heap, the allotments' compost heap, the gardening ground (220-260).
A ball of worms that moves as one, a rat that ate the prize marrow, and the badger who chairs the allotment committee."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';GR='#5fb86c';BR='#6a4a2a';SOIL='#4a3424'
def wormball():
    # a ball of worms that thinks it is one worm: a writhing pink knot on a clump of soil, loose worm ends waving, two beady eyes in the middle
    c=C(24,24);col='#d98a8a'
    c.ell(12,19,9,3,SOIL);c.shade(cols={SOIL})
    c.ell(12,12,7,6,col);c.shade(cols={col})
    for (x0,y0,x1,y1) in((6,10,17,14),(7,15,16,8),(9,7,15,17),(5,13,18,11)):c.line(x0,y0,x1,y1,'#b86a6a')
    c.line(5,9,2,5,col);c.px(2,4,col);c.line(18,9,21,6,col);c.px(22,5,col);c.line(17,16,21,18,col);c.line(6,16,3,18,col)
    c.line(12,6,13,2,col);c.px(13,1,col)
    c.px(10,11,K);c.px(14,11,K);c.px(10,10,W);c.px(14,10,W)
    for (x,y) in((4,21),(9,22),(16,22),(20,21)):c.px(x,y,'#6a4a34')
    c.outline();return c
def heaprat():
    # a rat that ate the prize marrow: a fat brown rat with a round belly, a green marrow rind in its paws, a long pink tail curling behind
    c=C(24,24);col='#8a6a4a'
    c.ell(11,14,7,6,col);c.ell(17,9,4,4,col);c.shade(cols={col})
    c.ell(11,16,4,3,'#b8977a')
    c.px(19,6,'#d98a8a');c.px(15,6,'#d98a8a');c.px(18,9,K);c.px(18,8,W);c.px(21,10,'#d98a8a')
    c.line(20,11,23,10,'#d7ded9');c.line(20,12,23,13,'#d7ded9')
    c.rect(12,12,16,15,'#3d8a3a');c.line(12,13,16,13,'#7fc06a');c.px(16,12,'#e9dcc0')
    c.line(4,17,1,13,'#d98a8a');c.line(1,13,2,9,'#d98a8a');c.px(3,8,'#d98a8a')
    c.rect(7,20,9,21,'#5a3f2a');c.rect(13,20,15,21,'#5a3f2a')
    c.rect(1,22,22,22,SOIL)
    c.outline();return c
def badger():
    # the badger who chairs the allotment committee: a big grey badger standing up, black-and-white striped face, a red rosette on its chest, a clipboard under one arm
    c=C(24,24);col='#7d838d'
    c.ell(12,15,8,7,col);c.shade(cols={col})
    c.ell(12,6,5,5,W)
    c.line(10,2,10,9,K);c.line(14,2,14,9,K);c.line(9,3,9,8,K);c.line(15,3,15,8,K)
    c.px(10,6,R);c.px(14,6,R);c.rect(11,9,13,10,K)
    c.px(8,1,DG);c.px(16,1,DG)
    c.ell(10,14,2,2,R);c.px(10,14,Y);c.line(9,16,9,18,R);c.line(11,16,11,18,R)
    c.rect(16,12,21,18,'#c9a070');c.rect(17,13,20,17,W);c.line(18,14,20,14,DG);c.line(18,16,19,16,DG);c.rect(18,11,19,12,G)
    c.rect(6,21,9,22,'#3a3f47');c.rect(15,21,18,22,'#3a3f47')
    c.rect(0,23,23,23,SOIL)
    c.outline();return c
M17={'wormball':wormball(),'heaprat':heaprat(),'badger':badger()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M17.items()],scale=8,cols=3,path='/tmp/mons16.png')
