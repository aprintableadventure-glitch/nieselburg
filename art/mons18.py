"""Trade grounds (step 7, stage 2 part 1): The Tip, The Sorting Line, the deeper scavenging ground (300-360).
An overhead magnet that picks its favourites, a cardboard baler that bales back, and the piano nobody could lift."""
from px import *
Y='#e0b030';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';ICE='#9fd3ff';BR='#8a6a44';BL='#3b6fd1';LT='#ffe27a'
def tipmagnet():
    # an overhead magnet: a yellow gantry trolley with a cable, a big round red magnet disc as a face, two grumpy eyes,
    # tin cans and a spanner stuck to its underside, little sparks
    c=C(24,24)
    c.rect(4,0,19,3,Y);c.shade(cols={Y});c.px(6,1,K);c.px(17,1,K)
    c.line(11,4,11,7,DG);c.line(12,4,12,7,DG)
    c.ell(11,13,9,5,R);c.shade(cols={R});c.rect(4,12,19,13,'#e8eef0')
    c.rect(7,10,9,11,W);c.px(8,11,K);c.rect(14,10,16,11,W);c.px(15,11,K);c.line(6,9,9,10,K);c.line(17,9,14,10,K)
    c.rect(5,19,7,22,G);c.px(5,19,DG);c.rect(10,19,11,23,'#7d838d');c.px(10,23,DG);c.rect(15,19,18,21,'#b9c0c7');c.px(16,20,R)
    for (x,y) in((1,10),(0,13),(2,16),(22,9),(23,13),(21,16)):c.px(x,y,LT)
    c.outline();return c
def baler():
    # a cardboard baler that bales back: a blue steel box with a press plate as a mouth, a cardboard bale in its jaws,
    # warning stripes, one red stop button eye and one green go button eye, baler wire like whiskers
    c=C(24,24)
    c.rect(4,3,19,21,BL);c.shade(cols={BL})
    c.rect(6,5,17,7,'#2a4a8e');c.ell(8,6,1,1,R);c.ell(15,6,1,1,'#5fb86c')
    c.rect(6,10,17,17,'#11161f');c.rect(7,11,16,13,'#b08a5a');c.line(7,12,16,12,'#8a6a44');c.line(11,11,11,13,G)
    for x in range(6,18,2):c.px(x,10,G)
    c.rect(4,18,19,19,Y);[c.px(x,18,K) for x in range(5,19,3)];[c.px(x+1,19,K) for x in range(5,19,3)]
    c.line(0,12,4,13,G);c.line(0,15,4,15,G);c.line(19,13,23,12,G);c.line(19,15,23,15,G)
    c.rect(5,22,7,23,DG);c.rect(16,22,18,23,DG)
    c.outline();return c
def tippiano():
    # the piano nobody could lift: an upright piano, dark wood, a soggy tarpaulin half over its top, the keyboard as a grin
    # with one missing key (the middle C), drips of rain turned to ice, castors
    c=C(24,24);wd='#5b3d22'
    c.rect(2,4,21,20,wd);c.shade(cols={wd})
    c.poly([(1,2),(22,3),(22,7),(16,9),(10,6),(4,9),(1,6)],'#3a5247');c.shade(cols={'#3a5247'},lit=False)
    c.rect(4,12,19,15,W);[c.line(x,12,x,15,'#c9c2b2') for x in range(5,19,2)]
    for x in(5,7,11,13,15,17):c.rect(x,12,x,13,K)
    c.rect(10,12,10,15,K)
    c.px(7,10,ICE);c.px(15,10,ICE);c.px(8,10,'#11161f');c.px(16,10,'#11161f')
    c.rect(4,17,19,18,'#7a5230')
    for (x,y) in((3,21),(9,22),(20,21),(1,10),(22,11)):c.px(x,y,ICE)
    c.rect(3,21,5,22,DG);c.rect(18,21,20,22,DG)
    c.outline();return c
M19={'tipmagnet':tipmagnet(),'baler':baler(),'tippiano':tippiano()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M19.items()],scale=8,cols=3,path='/tmp/mons18.png')
