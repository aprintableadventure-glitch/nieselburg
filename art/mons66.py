"""V3 Weinburging (R5 part 8, 22.12.2026): the third grounds against the beaten faction (24x24, Classic look).
The Neighbourhood Watch (Residents' Association ground): everything that looks over a hedge at night. The Topping-Out (Show Home Developers ground): what turns up when a roof goes on."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';OR='#f09440';B='#3b6fd1';B2='#2c4ba6';GL='#a8d6ff';WD='#8a6142';TN='#e8c088';CH='#5e3f28';TC='#cc6526'
def watchshed():
    # a garden shed with two lit windows for eyes, a camera on the ridge, the door a little open
    c=C(24,24);c.rect(3,9,20,21,WD);c.poly([(11,1),(13,1),(23,9),(1,9)],G);c.shade(cols={WD,G});c.outline()
    for x in(6,10,14,18):c.line(x,10,x,21,CH)
    c.rect(4,11,8,14,Y);c.rect(15,11,19,14,Y);c.px(7,12,K);c.px(7,13,K);c.px(16,12,K);c.px(16,13,K);c.line(4,10,9,11,K);c.line(14,11,19,10,K)
    c.rect(10,15,13,21,K);c.px(11,17,GL);c.px(12,17,GL)
    c.rect(10,0,15,2,LT);c.rect(16,0,17,2,K);c.px(11,1,R);c.line(5,18,8,18,K);c.line(15,18,18,18,K);return c
def netcurtain():
    # a net curtain on its rail, two eyes in the gap, a hand already on the hem
    c=C(24,24);c.poly([(3,3),(20,3),(21,21),(2,21)],WH);c.shade(cols={WH});c.outline()
    c.rect(0,1,23,2,WD);c.px(0,0,Y);c.px(23,0,Y)
    for x in(5,8,15,18):c.line(x,4,x,18,LT)
    c.poly([(11,3),(13,3),(15,16),(9,16)],K);c.rect(6,8,9,11,Y);c.rect(14,8,17,11,Y);c.px(8,9,K);c.px(8,10,K);c.px(15,9,K);c.px(15,10,K);c.line(5,7,9,8,K);c.line(14,8,18,7,K)
    for x in range(3,21,3):c.px(x,21,None);c.px(x+1,19,LT);c.px(x,18,LT)
    c.rect(17,14,21,16,'#e8b48c');c.px(17,17,'#e8b48c');c.px(19,17,'#e8b48c');return c
def groupchat():
    # a phone that will not stop, a red badge, bubbles going off on both sides
    c=C(24,24);c.rect(7,3,17,21,INK);c.shade(cols={INK});c.outline()
    c.rect(8,5,16,18,B2);c.rect(9,6,11,9,WH);c.rect(13,6,15,9,WH);c.px(11,7,K);c.px(13,7,K);c.line(8,5,11,6,K);c.line(13,6,16,5,K)
    c.rect(9,12,15,14,K);c.px(10,12,WH);c.px(12,12,WH);c.px(14,12,WH);c.rect(9,16,13,17,G2)
    c.ell(18,3,3,3,R);c.line(18,1,18,4,WH);c.px(18,5,R);c.px(18,5,WH)
    c.rect(0,8,5,12,WH);c.px(5,13,WH);c.line(1,10,4,10,ST);c.rect(19,11,23,15,G2);c.px(19,16,G2);c.line(20,13,22,13,WH);c.rect(1,16,4,19,WH);c.px(2,17,ST);c.px(3,18,ST)
    for a,b in(((4,1),(2,3)),((2,3),(5,4)),((5,4),(3,6)),((21,18),(19,20)),((19,20),(22,21))):c.line(*a,*b,Y)
    return c
def chiminea():
    # a pot-bellied clay garden stove, fire for a mouth, four complaints stuck to it
    c=C(24,24);c.rect(9,1,14,8,TC);c.ell(11,13,8,6,TC);c.rect(8,0,15,1,'#f09440');c.shade(cols={TC});c.line(5,18,3,22,IR);c.line(17,18,20,22,IR);c.line(11,19,11,22,IR);c.outline()
    c.ell(11,15,4,3,K);c.poly([(8,17),(9,12),(11,14),(13,11),(15,17)],OR);c.rect(10,15,12,17,Y)
    c.rect(6,9,8,10,Y);c.rect(14,9,16,10,Y);c.px(8,10,K);c.px(14,10,K);c.line(5,7,9,9,K);c.line(13,9,17,7,K)
    for x,y in((2,11),(18,12),(5,16)):c.rect(x,y,x+3,y+3,WH);c.line(x+1,y+1,x+2,y+1,R)
    for x,y in((12,0),(17,2),(19,0),(21,3)):c.px(x,y,LT);c.px(x+1,y,ST)
    return c
def rooftruss():
    # a roof truss standing on two legs, metal plates at the joints
    c=C(24,24);T='#cc9450'
    for d in range(3):
        c.line(1,18+d,11,1+d,T);c.line(12,1+d,22,18+d,T)
        c.rect(1,18,22,20,T)
    c.line(6,18,11,8,T);c.line(7,18,12,8,T);c.line(16,18,12,8,T);c.line(17,18,13,8,T)
    c.rect(4,21,6,23,CH);c.rect(17,21,19,23,CH);c.shade(cols={T});c.outline()
    for x,y in((11,4),(3,18),(19,18),(11,18)):c.rect(x,y,x+2,y+1,LT);c.px(x,y,IR)
    c.rect(7,11,9,13,WH);c.rect(14,11,16,13,WH);c.px(9,12,K);c.px(14,12,K);c.line(6,9,10,11,K);c.line(13,11,17,9,K);c.line(9,16,14,16,K);return c
def swaphat():
    # a site helmet running on two boots, three names on tape, two crossed out
    c=C(24,24);c.ell(11,9,9,7,Y);c.rect(0,10,23,16,None);c.rect(1,10,21,12,Y);c.rect(18,11,23,12,Y);c.shade(cols={Y});c.outline()
    c.line(11,2,11,9,'#faea9c');c.line(7,3,6,9,'#c49a22');c.line(15,3,16,9,'#c49a22')
    c.rect(8,6,15,8,WH);c.line(9,7,14,7,R);c.rect(4,13,18,17,K);c.rect(6,14,8,16,WH);c.rect(13,14,15,16,WH);c.px(8,15,B);c.px(15,15,B)
    c.line(6,18,4,21,CH);c.line(15,18,18,20,CH);c.rect(1,21,5,23,WD);c.rect(17,20,21,22,WD)
    c.line(0,14,2,14,LT);c.line(0,17,1,17,LT);return c
def anglegrinder():
    # an angle grinder reared up on its cable, disc spinning, sparks
    c=C(24,24);c.poly([(10,8),(15,6),(20,18),(15,20)],B2);c.shade(cols={B2});c.ell(7,8,6,6,ST);c.outline()
    c.ell(7,8,4,4,LT);c.ell(7,8,1,1,IR);c.line(3,5,5,6,IR);c.line(9,11,11,12,IR);c.rect(11,2,13,7,INK)
    c.rect(12,9,14,11,WH);c.rect(16,8,18,10,WH);c.px(13,10,K);c.px(17,9,K);c.line(11,8,14,8,K);c.line(16,7,19,6,K);c.line(14,14,18,12,K);c.rect(16,15,17,16,R)
    c.line(18,20,21,22,K);c.line(21,22,12,23,K)
    for x,y,k in((1,14,Y),(3,16,OR),(0,17,OR),(5,17,Y),(2,19,Y),(4,21,OR),(7,19,OR),(0,21,Y),(8,16,Y)):c.px(x,y,k);c.px(x+1,y,WH if k==Y else k)
    return c
def icebucket():
    # a silver bucket of ice on a stand, a bottle in it, a card that says for whom
    c=C(24,24);c.poly([(3,9),(20,9),(17,20),(6,20)],LT);c.shade(cols={LT});c.rect(5,21,18,22,IR);c.outline()
    c.poly([(12,0),(15,1),(15,5),(18,8),(16,10),(10,10),(11,5)],G);c.rect(12,0,14,3,Y)
    for x in(4,8,17):c.rect(x,6+(x//8),x+3,9,GL);c.px(x+1,7+(x//8),WH)
    c.rect(2,9,21,10,WH);c.rect(6,12,9,14,B);c.rect(14,12,17,14,B);c.px(9,13,K);c.px(14,13,K);c.line(5,10,9,12,K);c.line(14,12,18,10,K)
    c.line(9,17,14,17,K);c.px(1,12,Y);c.px(1,13,Y);c.px(22,12,Y);c.px(22,13,Y)
    c.rect(0,16,5,20,WH);c.line(1,17,4,17,R);c.line(1,19,3,19,ST)
    for x,y in((3,2),(21,4),(22,17),(1,5)):c.px(x,y,GL);c.px(x+1,y,WH)
    return c
M67={f.__name__:f() for f in(watchshed,netcurtain,groupchat,chiminea,rooftruss,swaphat,anglegrinder,icebucket)}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M67.items()],scale=8,cols=4,path='/tmp/mons66.png')
