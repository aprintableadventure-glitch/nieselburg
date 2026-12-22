"""V3 Berggalgen (R4 part 7, 22.12.2026): the second minibosses of Berggalgen, ~360 (24x24, Classic look).
The Washing-Up Rota (University Canteen, Student Collective ground) and Reviewer Number Two (Excellence Pit, Lab Administration ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';OR='#cc6526';CORK='#cc9450';WOOD='#8a6142';LN='#a99b8b';GLASS='#a8d6ff';COAT='#474d58';BAR='#1b1b22'
def dishrota():
    # a sheet of names pinned to a cork board, an empty column, yellow rubber gloves for hands and suds round its feet
    c=C(24,24);c.rect(3,1,20,18,CORK);c.rect(5,2,18,17,W);c.shade(cols={CORK,W});c.rect(5,2,18,3,OR);c.px(11,1,R);c.px(12,1,R)
    c.rect(6,6,8,8,WH);c.rect(14,6,16,8,WH);c.px(7,7,K);c.px(7,8,K);c.px(15,7,K);c.px(15,8,K);c.line(5,4,8,5,K);c.line(17,4,14,5,K);c.line(9,10,14,10,K)
    for y in(12,14,16):c.line(6,y,12,y,LN)
    c.line(14,12,14,17,LN);c.rect(0,9,2,13,Y);c.rect(0,7,0,9,Y);c.px(2,8,Y);c.rect(21,6,23,10,Y);c.px(21,5,Y);c.rect(23,4,23,6,Y)
    c.rect(6,19,8,20,WOOD);c.rect(15,19,17,20,WOOD)
    for x,y in((4,21),(8,22),(12,21),(16,22),(20,21)):c.ell(x,y,1,1,GLASS);c.px(x,y,WH)
    c.outline();return c
def reviewer2():
    # nobody knows who it is: a grey coat, a black bar where the face should be, a badge with a 2 and a red pen as long as a lance
    c=C(24,24);c.poly([(8,10),(17,10),(20,21),(5,21)],COAT);c.rect(8,2,16,10,'#e8b48c');c.rect(8,1,16,2,'#9aa3ad');c.shade(cols={COAT,'#e8b48c','#9aa3ad'})
    c.rect(7,5,17,6,BAR);c.line(10,9,14,9,K);c.rect(11,11,13,15,W);c.px(12,13,R);c.px(12,12,R)
    c.rect(15,13,18,16,WH);c.px(16,14,R);c.px(17,14,R);c.px(17,15,R);c.px(16,16,R)
    c.line(1,3,4,21,R);c.line(2,3,5,21,R);c.px(1,1,K);c.px(1,2,W);c.px(2,2,W);c.rect(4,14,6,16,'#e8b48c')
    c.rect(18,17,22,20,W);c.line(19,18,21,18,LN);c.line(19,19,21,19,R);c.rect(8,22,10,23,K);c.rect(14,22,16,23,K)
    c.outline();return c
M57={'dishrota':dishrota(),'reviewer2':reviewer2()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M57.items()],scale=8,cols=2,path='/tmp/mons56.png')
