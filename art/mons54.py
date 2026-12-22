"""V3 Berggalgen (R4 part 5, 22.12.2026): the grounds against the beaten faction (24x24, Classic look).
Gallows Hill (Student Collective ground): a protest camp that has turned into a summer. The Clean Room (Lab Administration ground): containers full of machines that find you dirty."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';STEEL='#9aa3ad';ST2='#c9ced6';IRON='#474d58';WOOD='#8a6142';OR='#f09440';T='#2db3a6';GLASS='#a8d6ff'
def hammock():
    # a hammock between two posts, sagging into a grin, one sock hanging out
    c=C(24,24);c.poly([(3,7),(20,7),(18,15),(12,18),(5,15)],R);c.poly([(3,7),(20,7),(17,9),(6,9)],Y);c.shade(cols={R,Y})
    c.rect(0,2,2,22,WOOD);c.rect(21,2,23,22,WOOD);c.line(2,5,4,7,W);c.line(21,5,19,7,W)
    c.rect(7,10,9,12,WH);c.rect(14,10,16,12,WH);c.px(8,12,K);c.px(15,12,K);c.line(6,9,9,10,K);c.line(14,10,17,9,K);c.line(9,15,14,15,K)
    c.line(18,14,18,18,WH);c.line(18,18,20,18,WH);c.outline();return c
def frisbee():
    # a frisbee at full tilt with a chewed edge, speed lines behind it
    c=C(24,24);c.ell(14,11,9,6,T);c.shade(cols={T});c.ell(14,10,6,3,'#70dcc9')
    c.rect(9,8,11,10,WH);c.rect(15,8,17,10,WH);c.px(9,9,K);c.px(9,10,K);c.px(15,9,K);c.px(15,10,K);c.line(8,6,11,7,K);c.line(15,7,18,6,K);c.line(10,13,15,13,K)
    for x,y in((22,14),(20,16),(17,17)):c.px(x,y,None)
    for y,x in((7,3),(11,2),(15,4)):c.line(0,y,x,y,ST2)
    c.outline();return c
def boombox():
    # a round wireless speaker with one tune and no volume knob
    c=C(24,24);c.rect(3,7,20,20,IRON);c.rect(1,10,22,17,IRON);c.shade(cols={IRON});c.ell(12,14,6,5,'#2b2f36');c.ell(12,14,3,3,STEEL);c.ell(12,14,1,1,K)
    c.rect(4,9,6,11,Y);c.rect(17,9,19,11,Y);c.px(5,10,K);c.px(18,10,K);c.line(4,8,7,9,K);c.line(16,9,19,8,K)
    c.line(6,7,6,4,ST2);c.line(6,4,17,4,ST2);c.line(17,4,17,7,ST2);c.px(20,19,R)
    for x,y in((1,2),(20,1)):c.rect(x,y,x+2,y,Y);c.line(x+2,y,x+2,y+3,Y);c.px(x+1,y+4,Y)
    c.outline();return c
def hillfire():
    # a campfire in a ring of stones, wearing the safety officer's sash
    c=C(24,24);c.poly([(3,18),(5,8),(8,11),(11,1),(15,8),(18,5),(20,18)],OR);c.shade(cols={OR});c.poly([(7,18),(9,11),(12,6),(15,11),(17,18)],Y)
    c.line(3,18,20,21,WOOD);c.line(3,21,20,18,WOOD)
    for x in(2,7,12,17,21):c.ell(x,21,2,1,STEEL)
    c.rect(8,11,9,13,K);c.rect(14,11,15,13,K);c.line(6,9,10,10,K);c.line(13,10,17,9,K);c.line(10,16,14,16,K)
    c.rect(17,10,22,15,WH);c.line(18,12,21,12,R);c.line(18,14,20,14,STEEL);c.outline();return c
def bunnysuit():
    # a clean-room overall standing up by itself, hood on, visor empty
    c=C(24,24);c.ell(12,6,6,6,WH);c.rect(6,11,17,18,WH);c.rect(3,11,5,17,WH);c.rect(18,11,20,17,WH);c.rect(7,18,10,22,WH);c.rect(13,18,16,22,WH);c.shade(cols={WH})
    c.rect(8,4,15,8,'#1b2550');c.rect(9,5,10,6,GLASS);c.rect(13,5,14,6,GLASS);c.line(12,10,12,18,GLASS);c.rect(3,17,5,18,'#6fa0f0');c.rect(18,17,20,18,'#6fa0f0');c.rect(14,13,16,14,R);c.rect(6,22,10,22,'#6fa0f0');c.rect(13,22,17,22,'#6fa0f0');c.outline();return c
def pipettebot():
    # a small robot arm with a pipette for a nose, a drop on its way
    c=C(24,24);c.rect(5,1,18,9,W);c.shade(cols={W});c.rect(7,3,9,6,'#1b2550');c.rect(14,3,16,6,'#1b2550');c.px(8,4,T);c.px(15,4,T)
    c.rect(1,3,4,5,STEEL);c.rect(1,5,2,20,STEEL);c.rect(0,20,23,22,IRON)
    for x in(8,12,16):c.rect(x-1,10,x,13,ST2);c.line(x,14,x,16,GLASS)
    for x in(7,11,15,19):c.rect(x,18,x+1,19,[T,R,Y,'#9a6dcf'][x//4-1])
    c.px(12,17,T);c.outline();return c
def cutlaser():
    # a laser cutter with the lid open, the beam looking for something to do
    c=C(24,24);c.rect(1,11,22,20,IRON);c.rect(2,1,21,8,STEEL);c.shade(cols={IRON,STEEL});c.rect(4,3,19,6,'#5c1a24');c.rect(3,11,20,14,K)
    c.rect(6,3,8,5,R);c.rect(15,3,17,5,R);c.px(7,4,Y);c.px(16,4,Y);c.rect(10,8,13,10,ST2);c.line(11,11,11,15,R);c.line(12,11,12,15,'#f6a5a8')
    for x,y in((8,13),(15,12),(6,11),(17,14)):c.px(x,y,Y)
    c.poly([(3,20),(6,15),(9,20)],Y);c.px(6,17,K);c.px(6,19,K);c.rect(17,17,20,18,R);c.rect(3,21,5,22,K);c.rect(18,21,20,22,K);c.outline();return c
def emicroscope():
    # the electron microscope: a white column, one enormous eye, a screen with your worst pore on it
    c=C(24,24);c.rect(4,3,11,17,W);c.rect(6,0,9,3,STEEL);c.rect(1,17,22,21,ST2);c.shade(cols={W,ST2});c.ell(8,9,4,4,GLASS);c.ell(8,9,2,2,'#1b2550');c.px(7,8,WH);c.line(4,4,11,5,K)
    c.rect(14,5,22,13,IRON);c.rect(15,6,21,12,'#0e4650');c.ell(18,9,2,2,'#94d26a');c.px(18,9,K);c.rect(17,13,19,16,IRON);c.rect(4,19,8,19,R);c.rect(11,19,19,19,IRON)
    c.line(1,4,1,8,Y);c.line(0,8,2,8,Y);c.px(13,1,Y);c.px(14,2,Y);c.outline();return c
M55={'hammock':hammock(),'frisbee':frisbee(),'boombox':boombox(),'hillfire':hillfire(),'bunnysuit':bunnysuit(),'pipettebot':pipettebot(),'cutlaser':cutlaser(),'emicroscope':emicroscope()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M55.items()],scale=8,cols=4,path='/tmp/mons54.png')
