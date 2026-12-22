"""V3 Berggalgen (R4 part 10, 22.12.2026): the end bosses of Berggalgen, ~440 (24x24, Classic look).
The Shared Fridge (Endless Plenary, Student Collective ground) and The Grant That Applied for Itself (Grants Office, Lab Administration ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';LS='#c9ced6';STEEL='#9aa3ad';BD='#474d58';IC='#a8d6ff';CREAM='#d8ccbf';GO='#c49a22';BL='#2c4ba6';GR='#52a84a'
def sharedfridge():
    # an old fridge with two doors: eyes on the freezer door, the big door open for a mouth, cold light and leftovers inside, open padlocks down the side
    c=C(24,24);c.rect(4,1,18,21,CREAM);c.rect(5,22,7,23,K);c.rect(15,22,17,23,K);c.shade();c.line(4,9,18,9,BD)
    c.rect(6,4,8,7,W);c.rect(13,4,15,7,W);c.px(8,7,K);c.px(13,7,K);c.line(5,3,8,4,K);c.line(16,3,13,4,K)
    c.rect(6,11,17,19,K);c.rect(7,12,16,18,IC);c.line(7,15,16,15,W);c.rect(8,13,9,14,R);c.rect(12,13,14,14,Y);c.rect(8,17,10,18,GR);c.rect(13,16,14,18,W)
    c.poly([(6,11),(2,13),(2,21),(6,19)],W);c.rect(9,19,13,22,'#e8636d')
    for y in(2,6,11,15,19):c.rect(20,y+1,22,y+2,GO);c.px(20,y,LS);c.px(21,y-1,LS)
    c.rect(10,1,12,2,Y);c.outline();return c
def selfgrant():
    # a typewriter that has written itself an application: the form stands up out of it with two ticked boxes for eyes, stamp in one hand, pen in the other
    c=C(24,24);c.rect(5,1,18,14,W);c.poly([(3,15),(20,15),(22,22),(1,22)],BD);c.rect(2,13,21,15,'#2b2f36');c.shade()
    c.rect(5,1,18,2,'#6fa0f0');c.rect(7,5,9,7,BD);c.rect(14,5,16,7,BD);c.px(8,6,Y);c.px(15,6,Y);c.line(6,3,10,5,K);c.line(17,3,13,5,K)
    c.line(8,10,15,10,K);c.px(7,9,K);c.px(16,9,K);c.line(8,12,15,12,BL)
    for y in(17,19):
        for x in range(4,20,2):c.px(x+(y==19),y,W)
    c.line(6,21,17,21,LS)
    c.line(4,9,1,6,BL);c.line(0,2,1,6,GO);c.rect(20,6,23,8,'#8a6142');c.rect(20,9,23,10,R);c.line(19,11,20,10,BD)
    c.outline();return c
M60={'sharedfridge':sharedfridge(),'selfgrant':selfgrant()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M60.items()],scale=8,cols=2,path='/tmp/mons59.png')
