"""V3 Hofamstadt (R3 part 9, 22.12.2026): the fourth grounds against the beaten faction, 400-440 (24x24, Classic look).
The Pump House (Pub Regulars ground): a sandbag still on duty, an eel in a ferryman's cap, a cellar pump and the flood siren.
The Penthouse (Riverside Lofts ground): a front door with two bolts, a robot butler on trial, an induction hob and the thermostat."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';LS='#c9ced6';WOOD='#8a6142';BD='#474d58';OR='#f09440';GR='#2e7a3e';BL='#3b6fd1';IC='#a8d6ff'
def floodsack():
    # a tied sandbag with two smaller colleagues, a red cord and a label with the date it was posted here
    c=C(24,24);c.ell(4,20,4,2,WOOD);c.ell(19,20,4,2,WOOD);c.ell(12,15,8,6,'#cc9450');c.poly([(8,9),(16,9),(18,3),(14,5),(12,2),(10,5),(6,3)],'#cc9450');c.shade()
    c.rect(7,8,17,9,R);c.px(17,10,R);c.px(17,11,R);c.rect(8,12,10,14,W);c.rect(14,12,16,14,W);c.px(9,14,K);c.px(14,14,K);c.line(7,11,10,12,K);c.line(17,11,14,12,K);c.line(10,17,14,17,K)
    c.rect(10,19,14,21,W);c.line(11,20,13,20,K);c.px(6,15,WOOD);c.px(18,16,WOOD);c.outline();return c
def oldeel():
    # a thick green eel in an S, spotted, with a ferryman's cap it never gave back
    c=C(24,24);pts=[(6,8),(12,7),(17,10),(16,14),(9,16),(7,19),(13,21),(20,19),(22,15)]
    for a,b in zip(pts,pts[1:]):
        for i in range(12):t=i/11;c.ell(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,2,2,GR)
    c.ell(5,8,4,3,GR);c.shade();c.line(12,4,18,7,'#1d4a30')
    for x,y in((11,8),(16,11),(12,15),(8,18),(15,21)):c.px(x,y,'#d2efa6');c.px(x+1,y,'#d2efa6')
    c.rect(3,6,4,8,W);c.rect(7,6,8,8,W);c.px(4,8,K);c.px(7,8,K);c.line(2,10,7,10,K);c.rect(1,4,10,4,'#2c4ba6');c.rect(3,2,8,3,'#2c4ba6');c.px(5,3,Y);c.px(6,3,Y);c.outline();return c
def cellarpump():
    # a round blue pump, the intake on the left, the outlet spraying up on the right, a red valve on top
    c=C(24,24);c.rect(5,9,17,19,BL);c.ell(11,9,6,3,BL);c.rect(3,20,19,22,BD);c.rect(18,12,22,14,STEEL);c.rect(20,6,22,14,STEEL);c.rect(1,14,4,16,STEEL);c.rect(10,3,12,6,STEEL);c.shade();c.rect(8,2,14,3,R)
    c.rect(7,10,9,12,W);c.rect(13,10,15,12,W);c.px(8,12,K);c.px(13,12,K);c.line(6,8,9,9,K);c.line(16,8,13,9,K);c.rect(9,15,13,17,K);c.px(10,15,W);c.px(12,15,W);c.px(11,17,W)
    for x,y in((20,4),(22,2),(21,0),(18,3),(23,4),(1,19),(0,21)):c.px(x,y,IC);c.px(x,y+1,'#6fa0f0')
    c.outline();return c
def floodsiren():
    # a grey siren with a red horn on either side, an orange lamp on top and a fine on a string
    c=C(24,24);c.rect(10,15,13,23,BD);c.poly([(8,5),(8,15),(0,18),(0,2)],R);c.poly([(15,5),(15,15),(23,18),(23,2)],R);c.ell(12,10,5,5,STEEL);c.shade()
    c.line(0,3,0,17,'#5c1a24');c.line(23,3,23,17,'#5c1a24');c.rect(10,2,13,4,OR);c.rect(11,1,12,1,Y);c.rect(8,8,10,10,W);c.rect(13,8,15,10,W);c.px(9,10,K);c.px(13,10,K);c.line(7,6,10,7,K);c.line(16,6,13,7,K);c.rect(10,12,13,13,K)
    c.rect(15,18,21,23,W);c.line(15,18,21,18,R);c.line(16,20,20,20,K);c.line(16,22,19,22,STEEL)
    for x0,y0,x1,y1 in((4,18,2,20),(2,20,5,21),(5,21,3,23)):c.line(x0,y0,x1,y1,'#faea9c')
    c.outline();return c
def politedoor():
    # a teal front door in a steel frame with both bolts already out and a letter slot for a mouth
    c=C(24,24);c.rect(3,0,20,22,BD);c.rect(5,2,18,22,'#2db3a6');c.rect(1,22,22,23,'#7d7267');c.shade();c.rect(6,3,17,10,'#bdf2e6')
    c.rect(7,5,9,8,W);c.rect(14,5,16,8,W);c.rect(8,7,9,8,K);c.rect(14,7,15,8,K);c.line(6,4,10,5,K);c.line(17,4,13,5,K);c.rect(8,13,15,15,K);c.rect(9,14,14,14,LS)
    c.rect(16,11,17,12,K);c.px(16,11,R);c.rect(7,18,16,20,WOOD);c.line(8,19,15,19,'#e8c088');c.rect(0,8,3,10,LS);c.rect(20,8,23,10,LS);c.outline();return c
def trialbutler():
    # a screen in a dinner jacket, a tray with your own watch on it, and the terms of the free trial
    c=C(24,24);c.rect(7,12,16,19,'#2b2f36');c.rect(7,1,16,10,LS);c.rect(3,12,7,13,'#2b2f36');c.rect(16,12,20,13,'#2b2f36');c.ell(12,21,5,1,BD);c.shade();c.rect(8,2,15,8,'#1b2550')
    c.rect(9,4,10,5,'#70dcc9');c.rect(13,4,14,5,'#70dcc9');c.line(10,7,13,7,'#70dcc9');c.poly([(10,12),(14,12),(12,17)],W);c.px(11,13,R);c.px(13,13,R);c.px(12,0,R)
    c.rect(0,11,7,11,STEEL);c.rect(1,8,3,10,Y);c.rect(5,8,6,10,WOOD);c.rect(18,14,23,20,W);c.line(18,14,23,14,R);c.line(19,16,22,16,K);c.line(19,18,21,18,R);c.outline();return c
def smarthob():
    # a black glass hob with four red rings, flames it should not have, and a padlock
    c=C(24,24);c.rect(2,12,21,21,'#d8ccbf');c.poly([(4,8),(20,8),(23,12),(0,12)],'#2b2f36');c.rect(3,22,5,23,K);c.rect(18,22,20,23,K);c.shade()
    c.rect(4,14,19,20,'#2b2f36');c.line(3,10,8,10,R);c.line(15,10,20,10,R);c.rect(6,15,8,17,W);c.rect(15,15,17,17,W);c.px(8,17,K);c.px(15,17,K);c.line(5,14,9,15,OR);c.line(18,14,14,15,OR);c.line(9,19,14,19,OR)
    c.rect(10,11,13,13,Y);c.px(10,10,'#c49a22');c.px(13,10,'#c49a22');c.line(10,9,13,9,'#c49a22')
    for x,h in((5,6),(18,7),(12,5)):c.poly([(x-2,8),(x,8-h),(x+2,8)],OR);c.px(x,7,Y);c.px(x,6,Y)
    c.outline();return c
def thermostat():
    # a round dial with a dark face, a smug look, icicles underneath and a bill
    c=C(24,24);c.ell(12,10,10,9,LS);c.shade();c.ell(12,10,7,7,'#1b2550')
    for x,y,col in((4,14,BL),(3,10,BL),(4,6,IC),(8,3,IC),(12,2,W),(16,3,Y),(20,6,OR),(21,10,R),(20,14,R)):c.px(x,y,col);c.px(x,y+1,col)
    c.rect(7,8,9,10,IC);c.rect(14,8,16,10,IC);c.px(8,10,K);c.px(15,10,K);c.line(6,6,10,7,W);c.line(17,5,14,7,W);c.line(9,13,14,13,IC);c.px(15,12,IC)
    for x in(7,10,13,16):c.px(x,20,IC);c.px(x,21,IC);c.px(x,19,'#6fa0f0')
    c.px(10,22,IC);c.rect(18,16,23,22,W);c.line(18,16,23,16,'#2db3a6');c.line(19,18,22,18,K);c.line(19,20,21,20,R);c.outline();return c
M50={'floodsack':floodsack(),'oldeel':oldeel(),'cellarpump':cellarpump(),'floodsiren':floodsiren(),'politedoor':politedoor(),'trialbutler':trialbutler(),'smarthob':smarthob(),'thermostat':thermostat()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M50.items()],scale=8,cols=4,path='/tmp/mons49.png')
