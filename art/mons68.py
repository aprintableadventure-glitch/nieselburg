"""V3 Weinburging (R5 part 10, 22.12.2026): the end bosses of Weinburging, ~440 (24x24, Classic look).
The House Rules, Fourteenth Edition (Keep-Off Green, Residents' Association ground) and The Crane That Wants One More Floor (The Last Field, Show Home Developers ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';GO='#c49a22';OR='#f09440';GL='#a8d6ff';CC='#a99b8b'
def houserules():
    # a very thick book standing on the lawn: gold corners, a paragraph sign on the forehead, page edges for teeth, paper tabs down the side
    c=C(24,24);c.rect(3,2,16,21,G);c.rect(17,3,20,21,W);c.shade(cols={G,W})
    for y,k in((4,R),(8,Y),(12,'#6fa0f0'),(16,OR)):c.rect(20,y,22,y+1,k)
    c.outline()
    for x,y in((3,2),(15,2),(3,20),(15,20)):c.rect(x,y,x+1,y+1,Y)
    c.line(18,4,18,20,CC)
    c.rect(9,3,10,3,Y);c.px(8,4,Y);c.rect(9,5,10,5,Y);c.px(11,6,Y);c.rect(9,7,10,7,Y)
    c.rect(5,8,8,11,WH);c.rect(11,8,14,11,WH);c.px(7,10,K);c.px(7,9,K);c.px(12,10,K);c.px(12,9,K);c.line(4,7,8,9,K);c.line(15,7,11,9,K)
    c.rect(5,13,14,18,K)
    for x in(5,8,11):c.rect(x,13,x+1,14,WH);c.rect(x+1,17,x+2,18,WH)
    c.rect(9,16,10,21,R)
    for x in(0,2,5,12,18,22):c.px(x,22,G2);c.px(x,23,G2);c.px(x+1,23,G2)
    return c
def onemorefloor():
    # a tower crane with a bad idea: the cabin is its head, the arm carries the next storey
    c=C(24,24);c.rect(9,12,13,22,Y);c.rect(0,2,23,4,Y);c.rect(7,5,16,12,Y);c.rect(18,5,22,8,CC);c.shade();c.rect(5,22,17,23,IR);c.outline()
    for x in range(1,23,3):c.px(x,3,K);c.px(x+1,3,GO)
    for y in(14,17,20):c.line(10,y,12,y+1,K);c.px(10,y+1,GO)
    c.rect(8,6,10,8,GL);c.rect(13,6,15,8,GL);c.px(10,7,R);c.px(10,8,R);c.px(13,7,R);c.px(13,8,R);c.line(7,5,10,6,K);c.line(16,5,13,6,K)
    c.rect(8,10,15,11,K);c.px(9,10,WH);c.px(11,10,WH);c.px(13,10,WH);c.px(15,10,WH)
    c.line(3,5,3,11,ST);c.px(3,12,K);c.rect(0,13,6,18,K);c.rect(0,13,6,14,CC);c.rect(1,15,5,17,W);c.rect(2,16,3,17,GL);c.rect(5,16,5,17,R)
    c.px(11,1,R);c.px(12,1,R);c.px(0,1,R);return c
M69={'houserules':houserules(),'onemorefloor':onemorefloor()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M69.items()],scale=8,cols=2,path='/tmp/mons68.png')
