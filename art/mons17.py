"""Trade grounds (step 7 part 5): The Vault, the back yard of a bank that closed in a hurry, the jewelcraft ground (220-260).
A night guard nobody told the bank had closed, a cash-counting machine that counts anything, and the laser grid that still guards the empty vault."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';NAVY='#2a3a5e';LZ='#ff4a5a';STEEL='#7d838d'
def nguard():
    # a night guard who was never told the bank closed: a tired man in a navy uniform and peaked cap, a torch beam in one hand, a flask clipped to his belt
    c=C(24,24);col=NAVY
    c.ell(12,15,6,7,col);c.shade(cols={col})
    c.ell(12,7,4,4,'#e8b98f')
    c.rect(7,2,17,4,col);c.rect(6,4,18,5,'#1a2440');c.rect(11,2,13,3,Y)
    c.px(10,7,K);c.px(14,7,K);c.line(10,6,11,6,DG);c.line(13,6,14,6,DG);c.line(11,10,13,10,'#a86a5a')
    c.px(10,14,Y);c.px(14,14,Y);c.rect(7,18,17,18,'#1a1a22');c.rect(15,17,16,20,G)
    c.rect(18,13,20,15,DG);c.px(21,14,Y);c.line(22,13,23,11,'#fff3a8');c.line(22,15,23,17,'#fff3a8');c.px(23,14,'#fff3a8')
    c.rect(8,21,10,22,'#1a1a22');c.rect(14,21,16,22,'#1a1a22')
    c.rect(0,23,23,23,'#4a4f58')
    c.outline();return c
def cashcounter():
    # a cash-counting machine that counts anything: a grey box on little legs, a slot full of fanned paper (and a stolen sandwich), a red digit display, two hungry rollers for eyes
    c=C(24,24);col=STEEL
    c.rect(4,8,19,19,col);c.shade(cols={col})
    c.rect(6,10,17,13,'#1a1a22');c.rect(7,11,9,12,LZ);c.rect(11,11,13,12,LZ);c.rect(15,11,16,12,LZ)
    c.rect(6,4,17,7,'#5fb86c');c.line(7,4,8,2,'#7fc06a');c.line(11,4,12,1,'#7fc06a');c.line(15,4,16,2,'#7fc06a')
    c.rect(13,3,17,5,'#e9dcc0');c.line(13,4,17,4,'#3d8a3a')
    c.ell(8,16,2,2,DG);c.ell(15,16,2,2,DG);c.px(8,16,W);c.px(15,16,W)
    c.line(6,20,5,22,DG);c.line(17,20,18,22,DG);c.line(11,20,11,22,DG)
    c.rect(0,23,23,23,'#4a4f58')
    c.outline();return c
def lasergrid():
    # the laser grid that guards the empty vault: two steel posts with blinking emitters, red beams criss-crossing between them, the round vault door ajar behind
    c=C(24,24)
    c.ell(12,11,9,9,'#5a5f6b');c.ell(12,11,7,7,STEEL);c.shade(cols={STEEL})
    c.ell(12,11,2,2,G)
    for (x,y) in((12,5),(12,17),(6,11),(18,11)):c.px(x,y,DG)
    c.rect(2,6,4,22,DG);c.rect(19,6,21,22,DG);c.px(3,7,LZ);c.px(20,7,LZ);c.px(3,14,LZ);c.px(20,14,LZ)
    for (x0,y0,x1,y1) in((4,8,19,20),(4,20,19,8),(4,14,19,14),(4,11,19,17),(4,17,19,11)):c.line(x0,y0,x1,y1,LZ)
    c.px(11,10,K);c.px(13,10,K);c.px(11,9,'#ffd0d4');c.px(13,9,'#ffd0d4')
    c.rect(0,23,23,23,'#4a4f58')
    c.outline();return c
M18={'nguard':nguard(),'cashcounter':cashcounter(),'lasergrid':lasergrid()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M18.items()],scale=8,cols=3,path='/tmp/mons17.png')
