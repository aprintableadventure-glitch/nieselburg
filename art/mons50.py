"""V3 Hofamstadt (R3 part 10, 22.12.2026): the end bosses of Hofamstadt, ~440 (24x24, Classic look).
The High-Water Mark (Pump House, Pub Regulars ground) and The Show Home of the Future (Penthouse, Riverside Lofts ground)."""
from px import *
Y='#f2c14e';YD='#c49a22';R='#c8323b';W='#f4efe6';SEA='#4a7ea6';DSEA='#2f5a7a';FOAM='#bdf2e6';TEAL='#2db3a6';LT='#c9ced6';BD='#474d58';WOOD='#8a6142';IC='#a8d6ff'
def highwater():
    # a wall of river standing up in the room, foam curling over on the left, the old flood lines across its belly, a lost wellie and a gauge rod in it
    c=C(24,24);c.poly([(5,22),(4,12),(6,5),(12,2),(18,4),(21,10),(21,22)],SEA);c.ell(7,5,5,3,SEA);c.ell(3,8,1,2,SEA);c.rect(1,19,22,22,SEA);c.shade()
    c.line(3,4,8,2,FOAM);c.line(8,2,15,1,FOAM);c.line(2,5,2,8,FOAM);c.px(4,9,FOAM);c.px(17,2,FOAM);c.px(20,6,FOAM)
    c.rect(8,7,11,10,W);c.rect(14,7,17,10,W);c.rect(10,9,11,10,K);c.rect(14,9,15,10,K);c.line(7,5,11,7,K);c.line(18,5,14,7,K);c.line(10,13,16,13,K);c.px(9,14,K);c.px(17,14,K)
    c.line(5,16,20,16,YD);c.line(5,18,14,18,DSEA);c.line(12,20,20,20,DSEA)
    c.rect(21,3,22,18,W)
    for y in(4,7,10,13):c.px(22,y,R);c.px(21,y,R)
    c.rect(6,19,7,21,R);c.rect(8,21,9,21,R);c.line(0,23,23,23,FOAM);c.outline();return c
def showhome():
    # a white glass flat on two steps: two lit windows for eyes, curtains drawn down like brows, a front door that smiles, a doormat for a tongue
    c=C(24,24);c.rect(2,4,21,20,LT);c.rect(0,2,23,4,BD);c.rect(4,21,19,22,'#a99b8b');c.shade()
    c.rect(4,7,10,12,Y);c.rect(13,7,19,12,Y);c.rect(7,9,8,11,K);c.rect(15,9,16,11,K)
    c.line(4,7,10,8,TEAL);c.line(4,6,10,6,TEAL);c.line(19,7,13,8,TEAL);c.line(13,6,19,6,TEAL)
    c.rect(7,15,16,20,K);c.rect(8,15,15,16,W);c.px(11,16,K);c.rect(9,19,14,23,R);c.line(10,21,13,21,W)
    c.rect(17,0,20,1,WOOD);c.px(18,0,'#52a84a');c.px(20,0,'#52a84a');c.rect(4,0,5,1,BD);c.px(4,0,R)
    c.rect(0,12,1,15,BD);c.rect(22,12,23,15,BD);c.outline();return c
M51={'highwater':highwater(),'showhome':showhome()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M51.items()],scale=8,cols=2,path='/tmp/mons50.png')
