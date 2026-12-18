"""V3 Hafenost (R1): foes of the arrival area at Gate 3. Everyday logistics things that came alive."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';CARD='#c9a070';TAPE='#d9b45a';WOOD='#b08a5a'
def parcel():
    # a cardboard box on two little legs, tape across the top, a shipping label and a very determined face
    c=C(24,24);c.rect(5,7,18,18,CARD);c.poly([(5,7),(8,4),(21,4),(18,7)],light(CARD,.2));c.poly([(18,7),(21,4),(21,15),(18,18)],dark(CARD,.8))
    c.rect(11,4,12,18,TAPE);c.shade(cols={CARD,TAPE})
    c.rect(6,13,10,16,W);c.line(7,14,9,14,K);c.line(7,15,8,15,K)
    c.px(14,10,K);c.px(16,10,K);c.line(14,12,16,12,K);c.line(13,9,14,9,K);c.line(16,9,17,9,K)
    c.line(8,19,6,22,'#5b452c');c.line(15,19,17,22,'#5b452c');c.rect(4,22,7,22,'#3a3f47');c.rect(16,22,19,22,'#3a3f47')
    c.outline();return c
def palletmimic():
    # a wooden pallet that opens like a mouth, nails for teeth and two eyes between the boards
    c=C(24,24)
    for y in(9,13,17):c.rect(2,y,21,y+2,WOOD);c.line(2,y,21,y,light(WOOD,.25))
    for x in(2,10,19):c.rect(x,9,x+2,20,dark(WOOD,.82))
    c.poly([(2,9),(5,3),(21,3),(21,8)],WOOD);c.line(5,3,21,3,light(WOOD,.25));c.line(4,5,21,5,dark(WOOD,.8))
    for x in range(4,21,3):c.px(x,8,'#d7ded9');c.px(x+1,9,'#d7ded9')
    c.rect(6,11,8,12,Y);c.px(7,12,K);c.rect(14,11,16,12,Y);c.px(15,12,K)
    c.rect(2,21,21,21,dark(WOOD,.6));c.outline();return c
def forklift():
    # a little yellow forklift with big sad headlight eyes and a heart sticker on the mast
    c=C(24,24);c.rect(8,9,20,18,Y);c.rect(10,4,19,9,'#3a3f47');c.rect(11,5,18,8,'#9fd3ff');c.shade(cols={Y})
    c.rect(4,2,5,20,'#7d838d');c.rect(6,2,6,20,'#5a5f6b');c.rect(0,18,7,19,'#9aa3ad');c.rect(0,13,3,14,'#9aa3ad')
    c.ell(10,20,2,2,K);c.ell(18,20,2,2,K);c.px(10,20,'#7d838d');c.px(18,20,'#7d838d')
    c.ell(13,12,1,1,W);c.ell(17,12,1,1,W);c.px(13,13,'#3b6fd1');c.px(17,13,'#3b6fd1');c.px(12,14,'#9fd3ff');c.px(18,14,'#9fd3ff')
    c.px(5,6,R);c.px(4,5,R);c.px(6,5,R);c.rect(20,10,21,11,'#e08a2a')
    c.outline();return c
def hermit():
    # an old refrigerated container with a beard of frost, one door open, someone living inside with a candle
    c=C(24,24);b='#3b6fd1';c.rect(1,5,22,20,b)
    for x in range(2,22,2):c.line(x,6,x,19,dark(b,.82))
    c.line(1,5,22,5,light(b,.3));c.rect(14,6,21,19,'#1b1f27');c.rect(15,12,16,14,Y);c.px(15,11,'#f08a4b')
    c.rect(19,7,20,18,'#2b2f35')
    c.rect(3,7,8,10,'#d7ded9');c.line(4,8,7,8,'#5a6478')
    c.px(5,14,W);c.px(9,14,W);c.line(5,13,6,13,K);c.line(8,13,9,13,K)
    for x in range(2,13):c.px(x,20+(x%3==0),'#e6f3ff');c.px(x,21+(x%2),'#cfe6f7')
    c.px(12,22,'#e6f3ff');c.px(3,22,'#e6f3ff')
    c.outline();return c
M5={'parcel':parcel(),'palletmimic':palletmimic(),'forklift':forklift(),'hermit':hermit()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M5.items()],scale=8,cols=4,path='/tmp/mons4.png')
