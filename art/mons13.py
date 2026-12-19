"""Trade grounds (step 7 part 1): The Tip, Bulky Waste, the scavenging ground (220-260).
A fridge that has stopped waiting to be collected, a sorting robot paid by the piece, and the sofa nobody wanted."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';ICE='#9fd3ff';OR='#e08a2a';GR='#5fb86c';PU='#8a5aa8'
def fridgemimic():
    # a fridge mimic: a tall white fridge, the door hanging open as a mouth with a row of teeth (shelves), frost breath, a magnet for an eye
    c=C(24,24);col='#e8eef0'
    c.rect(5,1,16,22,col);c.shade(cols={col});c.line(5,8,16,8,'#b8c2c8')
    c.rect(16,9,20,21,'#d7ded9');c.line(20,9,20,21,'#b8c2c8')
    c.rect(7,10,15,20,'#2b3440')
    for x in range(7,16,2):c.px(x,10,W);c.px(x+1,20,W)
    c.line(8,14,14,14,'#5a6a7a');c.px(9,13,ICE);c.px(13,15,ICE)
    c.rect(8,3,10,5,R);c.px(9,4,K);c.rect(12,3,14,5,Y);c.px(13,4,K)
    c.line(15,4,15,6,DG)
    for (x,y) in((21,8),(22,6),(23,9),(21,12),(1,4),(2,2)):c.px(x,y,ICE)
    c.rect(6,22,8,23,DG);c.rect(13,22,15,23,DG)
    c.outline();return c
def sortbot():
    # a waste-sorting robot on piecework: a squat yellow robot with a grabber claw, a tally counter on its head, three little bins on its back
    c=C(24,24);col='#e0b030'
    c.rect(6,9,17,18,col);c.shade(cols={col})
    c.rect(8,4,15,8,'#7d838d');c.rect(9,5,14,7,'#11161f');c.px(10,6,R);c.px(13,6,R)
    c.rect(10,1,13,3,DG);c.px(11,2,GR);c.px(12,2,GR)
    c.rect(7,11,9,13,'#2f8a4a');c.rect(10,11,12,13,'#3b6fd1');c.rect(13,11,15,13,'#9aa3ad')
    c.line(17,12,21,8,G);c.line(21,8,22,5,G);c.line(21,8,23,9,G);c.px(22,4,DG);c.px(23,10,DG)
    c.line(6,12,2,15,G);c.px(1,16,DG)
    c.rect(5,19,18,20,DG);c.ell(7,21,2,2,'#2b2f35');c.ell(16,21,2,2,'#2b2f35');c.px(7,21,G);c.px(16,21,G)
    for y in(14,16):c.line(0,y,1,y,'#d7ded9')
    c.outline();return c
def bulkysofa():
    # the sofa nobody wanted: a big purple sofa with sagging cushions, a spring sticking out like a horn, angry button eyes, a stain, a smouldering corner
    c=C(24,24);col=PU
    c.rect(2,6,21,13,col);c.rect(1,11,22,19,col);c.shade(cols={col})
    c.rect(1,9,4,19,'#7a4a98');c.rect(19,9,22,19,'#7a4a98')
    c.line(5,13,18,13,'#6a3a88');c.line(11,13,11,18,'#6a3a88')
    c.px(8,9,K);c.px(15,9,K);c.px(8,8,W);c.px(15,8,W);c.line(9,11,14,11,K)
    c.line(12,5,12,2,G);c.px(11,3,G);c.px(13,1,G);c.px(12,1,G)
    c.ell(16,16,1,1,'#b08a5a')
    c.rect(2,20,4,22,'#5b3d22');c.rect(19,20,21,22,'#5b3d22')
    for (x,y) in((21,5),(22,3),(23,6),(20,2)):c.px(x,y,OR)
    c.px(22,7,Y);c.px(21,4,R)
    c.outline();return c
M14={'fridgemimic':fridgemimic(),'sortbot':sortbot(),'bulkysofa':bulkysofa()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M14.items()],scale=8,cols=3,path='/tmp/mons13.png')
