"""V3 Hafenost (F1 part 5): the end bosses (~440).
Strike Captain Horst holds the union hall; Shift Supervisor Unit 9 runs management's dark store."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';GR='#5fb86c'
def horst():
    # a broad, moustached docker in a donkey jacket with a red strike armband, sun hat still on from his holiday, a placard on a pole
    c=C(24,24);skin='#d9a77a';coat='#2b2f35'
    c.ell(10,6,4,4,skin);c.rect(5,1,15,2,'#e9d8a6');c.rect(7,0,13,1,'#e9d8a6');c.line(5,3,15,3,R)
    c.px(8,6,K);c.px(12,6,K);c.line(8,8,12,8,'#6b4a2e');c.line(7,9,13,9,'#6b4a2e')
    c.rect(3,11,17,20,coat);c.rect(3,11,17,12,'#4a4f58');c.rect(3,14,5,16,R);c.px(4,15,W)
    c.shade(cols={coat})
    c.rect(5,21,8,23,'#1b1b22');c.rect(12,21,15,23,'#1b1b22')
    c.line(20,4,20,22,'#8a5a34');c.rect(17,1,23,7,W);c.line(18,3,22,3,R);c.line(18,5,21,5,R);c.rect(17,13,19,15,skin)
    c.outline();return c
def unit9():
    # Shift Supervisor Unit 9: a tall grey robot on a wheeled base, one big green eye, a clipboard arm, a hi-vis sash, a rota on its chest screen
    c=C(24,24);col='#7d838d'
    c.rect(7,1,16,7,col);c.ell(11,4,2,2,GR);c.px(11,4,W);c.line(9,0,9,1,STEEL);c.px(9,0,R)
    c.rect(6,8,17,18,col);c.shade(cols={col})
    c.rect(8,10,15,14,'#11161f');c.line(9,11,13,11,GR);c.line(9,13,12,13,GR)
    c.line(6,8,17,18,OR);c.line(7,8,17,17,Y)
    c.rect(1,9,5,10,STEEL);c.rect(0,11,4,16,'#c9a46a');c.line(1,12,3,12,K);c.line(1,14,3,14,K)
    c.rect(18,9,20,15,STEEL);c.px(19,16,R)
    c.rect(5,19,18,21,DG);c.ell(7,22,1,1,K);c.ell(16,22,1,1,K)
    c.outline();return c
M13={'horst':horst(),'unit9':unit9()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M13.items()],scale=8,cols=2,path='/tmp/mons12.png')
