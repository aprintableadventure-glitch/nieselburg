"""V3 Hafenost (F1 part 4): the second minibosses (~360).
The Pallet Jack Twins guard the union's ship; the Route Optimiser 3000 runs management's van depot."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';ICE='#9fd3ff'
def twins():
    # two identical dockers in red boiler suits and woolly hats, back to back, one hand each on the long handle of a pallet jack
    c=C(24,24);skin='#d9a77a';suit=R
    for x0,f in((2,1),(13,-1)):
        c.ell(x0+4,5,3,3,skin);c.rect(x0+1,1,x0+7,3,'#2b3440');c.px(x0+4+f,5,K);c.line(x0+3,7,x0+5,7,'#8a4a32')
        c.rect(x0+1,9,x0+7,17,suit);c.rect(x0+3,9,x0+5,11,Y);c.rect(x0+1,18,x0+3,21,'#2b3440');c.rect(x0+5,18,x0+7,21,'#2b3440')
    c.shade(cols={suit})
    c.line(11,6,11,19,STEEL);c.line(10,6,12,6,DG);c.rect(6,20,17,22,OR);c.px(7,23,K);c.px(16,23,K)
    c.outline();return c
def optimiser():
    # the Route Optimiser 3000: a server cabinet on wheels with a big screen showing a tangled route, a blinking antenna and a satnav arm
    c=C(24,24);col='#2b2f35';c.rect(4,4,19,21,col);c.shade(cols={col},lit=False)
    c.rect(6,6,17,13,'#11161f');c.line(7,12,9,8,ICE);c.line(9,8,12,11,ICE);c.line(12,11,14,7,ICE);c.line(14,7,16,12,ICE);c.px(16,12,R);c.px(7,12,Y)
    for y in(15,17,19):c.line(6,y,13,y,DG)
    c.px(16,16,'#5fb86c');c.px(16,18,OR);c.px(16,20,R)
    c.line(12,1,12,3,STEEL);c.px(12,0,R);c.line(19,9,22,6,STEEL);c.rect(21,4,23,6,BL)
    c.rect(5,22,7,23,DG);c.rect(16,22,18,23,DG)
    c.outline();return c
M10={'twins':twins(),'optimiser':optimiser()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M10.items()],scale=8,cols=2,path='/tmp/mons9.png')
