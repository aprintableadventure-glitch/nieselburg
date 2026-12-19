"""Trade grounds (step 7 part 3): Back of House, the stockroom behind the big kitchens, the cooking ground (220-260).
A delivery crate that walked off on its own, a sourdough starter that got out of its jar, and the stockpot nobody has emptied since the kitchen opened."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';ICE='#9fd3ff';GR='#5fb86c';OR='#e08a2a'
def runcrate():
    # a delivery crate that walked off: a slatted wooden crate on two thin legs, leeks and a baguette sticking out, a torn delivery label, mid-stride
    c=C(24,24);col='#b08a5a'
    c.rect(4,8,19,17,col);c.shade(cols={col})
    for y in(10,13,16):c.line(4,y,19,y,'#8c6a40')
    c.line(4,8,19,8,'#c9a070')
    c.rect(13,11,17,13,W);c.line(14,12,16,12,DG);c.px(17,11,R)
    c.line(6,7,6,2,GR);c.line(7,7,8,2,GR);c.px(6,1,'#3d8a3a');c.px(8,1,'#3d8a3a');c.rect(5,6,8,7,W)
    c.line(10,7,14,1,'#d9a24b');c.line(11,7,15,1,'#d9a24b');c.px(12,4,'#a1631e')
    c.line(7,18,5,22,DG);c.line(16,18,19,21,DG);c.rect(3,22,6,22,K);c.rect(18,21,21,21,K)
    c.px(8,12,K);c.px(10,12,K)
    for (x,y) in((1,10),(0,12),(22,9)):c.px(x,y,'#d7ded9')
    c.outline();return c
def starter():
    # a sourdough starter that got out: a pale bubbling blob spilling over the rim of a cracked kilner jar, two bubble eyes, flour dust around it
    c=C(24,24);col='#e9dcc0'
    c.rect(7,13,16,21,'#bcd6dc');c.line(7,13,16,13,'#d7ebef');c.line(12,15,11,19,'#8fb0b8')
    c.ell(11,11,7,5,col);c.ell(5,15,3,3,col);c.ell(18,16,3,4,col);c.ell(11,7,4,3,col);c.shade(cols={col})
    for (x,y) in((8,9),(14,12),(12,6),(5,16),(18,17),(10,13)):c.px(x,y,'#fff7e0')
    c.px(9,10,K);c.px(13,10,K);c.px(9,9,W);c.px(13,9,W);c.line(10,12,12,12,'#a1805a')
    c.rect(6,12,17,12,'#c9a070');c.px(6,11,'#c9a070')
    c.rect(7,22,16,22,'#8fb0b8')
    for (x,y) in((2,21),(4,22),(20,22),(22,20),(1,19)):c.px(x,y,W)
    c.outline();return c
def stockpot():
    # the stockpot nobody has emptied: a huge dented steel pot, a lid riding up on the steam, a bone and a ladle sticking out, two eyes glowing in the broth
    c=C(24,24);col='#9aa3ad'
    c.rect(3,10,20,21,col);c.shade(cols={col});c.line(3,10,20,10,'#c9ced6')
    c.rect(0,12,2,14,DG);c.rect(21,12,23,14,DG)
    c.rect(4,11,19,12,'#8a5a2a');c.px(9,11,OR);c.px(14,11,OR);c.px(9,12,Y);c.px(14,12,Y)
    c.line(5,8,18,6,DG);c.line(5,9,18,7,'#7d838d');c.px(11,5,DG);c.px(12,5,DG)
    c.line(16,9,21,2,'#c9ced6');c.ell(21,2,1,1,'#c9ced6')
    c.line(4,9,1,5,W);c.ell(1,4,1,1,W)
    for x in(6,10,15):c.line(x,19,x,20,'#7d838d')
    c.line(6,16,8,17,'#7d838d')
    for (x,y) in((8,2),(10,0),(13,1),(6,4)):c.px(x,y,'#d7ded9')
    c.rect(4,22,19,22,'#e8643a');c.px(6,23,Y);c.px(12,23,Y);c.px(17,23,Y)
    c.outline();return c
M16={'runcrate':runcrate(),'starter':starter(),'stockpot':stockpot()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M16.items()],scale=8,cols=3,path='/tmp/mons15.png')
