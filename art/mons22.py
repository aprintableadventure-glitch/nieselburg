"""Trade grounds (step 7, stage 2 part 5): The Vault, The Banking Hall, the deeper jewelcraft ground (300-360).
A revolving door that never stops, a queue-ticket machine stuck on the same number, and the night safe that still takes deposits."""
from px import *
Y='#f2c14e';Y2='#ffe08a';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';BR='#a8743a';BR2='#d9a55a';GL='#9fd3ff';GL2='#d8f0ff';STEEL='#7d838d';GRN='#3d8a3a'
def revdoor():
    # a brass revolving door that never stops: a round glass drum with brass frame, three wing panels caught mid-turn,
    # motion streaks, two angry rivet eyes on the top rail, a doormat tongue sticking out at the bottom
    c=C(24,24)
    c.ell(12,13,9,9,GL);c.shade(cols={GL})
    c.rect(3,3,21,5,BR);c.rect(3,20,21,21,BR);c.line(3,5,3,20,BR);c.line(21,5,21,20,BR)
    c.line(12,6,12,19,BR2);c.line(6,9,18,17,BR2);c.line(6,17,18,9,BR2)
    for (x,y) in((8,8),(16,15),(9,16)):c.px(x,y,GL2)
    c.px(9,4,K);c.px(15,4,K);c.px(9,3,R);c.px(15,3,R)
    c.rect(9,21,15,22,R);c.line(10,22,14,22,'#8a2028')
    for (x0,y0,x1,y1) in((0,9,2,9),(0,13,1,13),(22,11,23,11),(22,16,23,16)):c.line(x0,y0,x1,y1,W)
    c.line(0,23,23,23,'#4a4f58')
    c.outline();return c
def qticket():
    # a red take-a-number machine on a pole: a round head with a digit display stuck on 999, a long paper ticket
    # curling out of its mouth like a tongue, little arms of paper, it hops on its base
    c=C(24,24)
    c.rect(11,14,13,20,DG);c.ell(12,21,5,2,STEEL)
    c.ell(12,8,7,6,R);c.shade(cols={R})
    c.rect(7,5,17,8,'#1a1a22');
    for x in(8,11,14):c.rect(x,6,x+1,7,Y)
    c.px(9,10,K);c.px(15,10,K);c.px(9,9,W);c.px(15,9,W)
    c.rect(10,12,14,13,'#1a1a22');c.line(12,13,12,16,W);c.line(13,16,15,18,W);c.line(15,18,17,17,W);c.px(13,15,'#c9ced6')
    c.line(5,9,2,7,W);c.line(19,9,22,7,W);c.px(2,6,W);c.px(22,6,W)
    c.line(0,23,23,23,'#4a4f58')
    c.outline();return c
def nightsafe():
    # the night safe that still takes deposits: a heavy steel wall safe with a brass deposit flap like a mouth,
    # a dial for a nose, a keypad, two small green indicator eyes, coin bags and banknotes spilling round its feet
    c=C(24,24)
    c.rect(3,3,20,19,STEEL);c.shade(cols={STEEL})
    c.rect(4,4,19,18,'#6a7079');c.rect(5,5,18,17,STEEL)
    c.ell(8,9,1,1,GRN);c.ell(15,9,1,1,GRN);c.px(8,9,'#7fe08a');c.px(15,9,'#7fe08a')
    c.ell(12,12,2,2,G);c.px(12,10,K);c.px(12,12,DG)
    c.rect(7,14,16,16,BR);c.line(8,15,15,15,'#1a1a22');c.px(7,14,BR2);c.px(16,14,BR2)
    for (x,y) in((18,6),(18,8),(18,10)):c.px(x,y,Y)
    c.ell(5,21,2,2,BR2);c.px(5,19,BR);c.ell(18,21,2,2,BR2);c.px(18,19,BR)
    c.rect(9,20,14,21,'#7fc06a');c.line(9,20,14,20,GRN);c.px(11,21,Y)
    c.line(0,23,23,23,'#4a4f58')
    c.outline();return c
M23={'revdoor':revdoor(),'qticket':qticket(),'nightsafe':nightsafe()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M23.items()],scale=8,cols=3,path='/tmp/mons22.png')
