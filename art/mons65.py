"""V3 Weinburging (R5 part 7, 22.12.2026): the second minibosses of Weinburging, ~360 (24x24, Classic look).
The Extraordinary General Meeting (Community Room, Residents' Association ground) and The Thirty-Five-Year Repayment Plan (Signing Room, Show Home Developers ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';B='#3b6fd1';WD='#8a6142';WD2='#b58a62';SKN='#e8b48c';RF='#cc6526'
def generalmeeting():
    # a lectern with a temper: voting cards held up behind it, a microphone in front, folding chairs for feet
    c=C(24,24)
    for x,col in((4,B),(10,'#673c92'),(17,G)):c.rect(x,4,x+2,8,col)
    c.poly([(3,8),(21,8),(22,11),(2,11)],WD2);c.rect(4,11,20,20,WD);c.shade(cols={WD,WD2,B,'#673c92',G})
    for x,col in((3,R),(9,G2),(16,R)):c.rect(x,0,x+4,3,col)
    c.rect(2,21,7,21,ST);c.rect(16,21,21,21,ST);c.line(3,22,2,23,ST);c.line(6,22,7,23,ST);c.line(17,22,16,23,ST);c.line(20,22,21,23,ST);c.outline()
    c.rect(6,12,8,14,WH);c.rect(14,12,16,14,WH);c.px(6,13,K);c.px(14,13,K);c.line(5,11,9,12,K);c.line(13,12,17,11,K)
    c.rect(7,16,15,17,K);c.rect(9,17,13,21,WH);c.line(10,18,12,18,R);c.line(10,20,12,20,ST)
    c.line(1,9,1,14,INK);c.line(1,14,3,16,INK);c.rect(3,15,5,17,LT);c.px(4,16,IR)
    for x in(4,10,17):c.line(x,1,x+2,1,WH)
    return c
def repaymentplan():
    # endless paper rearing up out of a small printer, a house on a chain at its foot
    c=C(24,24);c.poly([(3,2),(14,1),(17,5),(16,11),(12,14),(13,18),(6,18),(6,12),(9,9),(4,9)],WH);c.shade(cols={WH})
    c.rect(4,17,16,22,IR);c.shade(cols={IR});c.rect(18,18,23,22,LT);c.poly([(17,18),(20,14),(23,14),(23,18)],RF);c.outline()
    c.rect(4,4,6,6,W);c.rect(10,3,12,5,W);c.px(4,5,R);c.px(5,5,R);c.px(10,4,R);c.px(11,4,R);c.line(3,3,7,4,K);c.line(10,2,13,2,K)
    c.line(4,8,8,8,K);c.px(5,9,WH);c.px(7,9,WH)
    for y,a,b in((7,11,14),(9,11,14),(11,9,13),(13,8,10),(15,8,11)):c.line(a,y,b,y,ST)
    c.line(9,11,10,11,R);c.rect(5,17,15,17,K);c.px(6,20,G2);c.px(8,20,R);c.rect(11,20,14,20,INK)
    c.rect(19,19,20,20,Y);c.rect(22,19,22,22,WD);c.px(17,22,LT);c.px(16,23,LT);c.px(18,23,LT)
    return c
M66={'generalmeeting':generalmeeting(),'repaymentplan':repaymentplan()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M66.items()],scale=8,cols=2,path='/tmp/mons65.png')
