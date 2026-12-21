"""V3 Stadtalt (R2 part 3, 21.12.2026): the two factions' second areas (24x24, Classic look).
The Stone Bridge (Heritage Society): love locks, a busker, a floodlight and the little stone man at the top.
The Old Market Hall (Holiday Let Syndicate): pop-up stalls, an oat milk robot, a ring light and the dynamic pricing board."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';GOLD='#c49a22';GRN='#2e7a3e';PUR='#8a5aa8';STONE='#8a8070'
def lovelock():
    # a heavy padlock with a heart engraved on it and two initials, its shackle locked round a bit of railing
    c=C(24,24);col='#c49a22';c.rect(4,10,19,21,col);c.shade(cols={col})
    c.rect(7,3,8,10,STEEL);c.rect(15,3,16,10,STEEL);c.rect(7,2,16,3,STEEL)
    c.line(1,5,22,5,'#34373c');c.px(10,15,R);c.px(13,15,R);c.rect(10,16,13,17,R);c.px(11,18,R);c.px(12,18,R)
    c.px(8,13,K);c.px(15,13,K);c.rect(11,20,12,21,K)
    c.outline();return c
def busker():
    # a busker in a woolly hat with an accordion squeezed open, an open case at his feet with three coins in it
    c=C(24,24);skin='#e8c4a0';c.ell(12,5,3,3,skin);c.rect(8,1,15,3,'#c8323b');c.px(11,5,K);c.px(13,5,K);c.line(11,7,13,7,K)
    c.rect(8,9,15,18,'#5e544c');c.rect(4,10,19,15,'#a8323b');c.shade(cols={'#a8323b'})
    for x in range(6,18,3):c.line(x,10,x,15,W)
    c.rect(9,19,11,21,'#34373c');c.rect(12,19,14,21,'#34373c');c.rect(2,21,9,23,'#3e2a1f');c.px(4,22,Y);c.px(6,22,Y)
    c.outline();return c
def floodlight():
    # a square floodlight on a short pole, aimed far too hard, a glaring white face and orange heat around it
    c=C(24,24);c.rect(4,3,19,14,'#34373c');c.rect(6,5,17,12,'#fbf7ee');c.ell(11,8,3,2,'#faea9c')
    c.px(9,7,K);c.px(14,7,K);c.line(9,10,14,10,R)
    c.rect(11,14,12,21,'#34373c');c.rect(7,21,16,22,'#34373c')
    for x,y in((1,2),(22,3),(1,10),(22,12),(3,16),(20,17)):c.px(x,y,'#f09440')
    c.outline();return c
def stoneman():
    # a little stone man sitting on a stone block, one hand shading his eyes, looking up at something only he can see
    c=C(24,24);c.rect(4,15,19,22,STONE);c.shade(cols={STONE})
    c.ell(12,5,3,3,'#a09888');c.rect(9,9,15,15,'#a09888');c.rect(15,4,19,5,'#a09888');c.rect(17,5,18,9,'#a09888')
    c.px(11,5,K);c.px(13,5,K);c.line(11,7,13,7,K);c.rect(8,13,10,17,'#a09888');c.rect(14,13,16,17,'#a09888')
    for y in(18,20):c.line(5,y,18,y,dark(STONE,.8))
    c.px(2,4,'#9fd3ff');c.px(21,2,'#9fd3ff');c.px(1,12,'#bdf2e6')
    c.outline();return c
def popup():
    # a folding market stall with a striped awning, springing up out of the floor on a spring, a chalkboard price on it
    c=C(24,24);c.rect(3,4,20,8,R);
    for x in range(3,21,4):c.rect(x,4,x+1,8,W)
    c.rect(4,9,5,17,'#8a6142');c.rect(18,9,19,17,'#8a6142');c.rect(3,14,20,17,'#b58a62');c.shade(cols={'#b58a62'})
    c.rect(8,10,15,13,'#2b2f35');c.line(9,11,14,11,W);c.px(9,15,K);c.px(14,15,K)
    for y in(18,20,22):c.line(9,y,14,y-1,STEEL)
    c.outline();return c
def baristabot():
    # a white robot arm on a counter holding a milk jug, a little screen face with a smug smile, a pot of oat milk
    c=C(24,24);c.rect(2,18,21,22,'#8a6142');c.rect(4,12,10,18,W);c.shade(cols={W})
    c.rect(5,13,9,16,'#6fb7ff');c.px(6,14,K);c.px(8,14,K);c.line(6,15,8,15,K)
    c.line(9,11,15,5,STEEL);c.line(10,11,16,5,STEEL);c.rect(15,4,20,10,'#c9ced6');c.px(20,5,'#c9ced6');c.px(21,4,'#c9ced6')
    c.rect(13,14,17,18,'#e9e3c8');c.rect(13,13,17,13,'#52a84a')
    c.outline();return c
def ringlight():
    # a round ring light on a thin tripod, a phone clamped in the middle, glaring with a cold white light
    c=C(24,24);c.ell(11,8,7,7,'#fbf7ee');c.ell(11,8,4,4,'#2b2f36');c.rect(9,5,13,11,'#2b2f35');c.rect(10,6,12,10,'#6fb7ff')
    c.px(10,7,K);c.px(12,7,K)
    c.line(11,15,11,19,'#34373c');c.line(11,19,6,23,'#34373c');c.line(11,19,16,23,'#34373c');c.line(11,19,11,23,'#34373c')
    for x,y in((1,2),(21,3),(0,10),(22,11)):c.px(x,y,Y)
    c.outline();return c
def pricingboard():
    # a big black departure-style price board, flap numbers turning, an arrow going up and a cold, pleased grin
    c=C(24,24);c.rect(2,3,21,17,'#1b1b22');c.rect(3,4,20,16,'#2b2f36')
    for y in(5,8):
        for x in(4,8,12,16):c.rect(x,y,x+2,y+1,Y)
    c.line(4,14,9,11,'#52a84a');c.line(9,11,12,12,'#52a84a');c.line(12,12,18,10,'#52a84a');c.px(18,9,'#52a84a')
    c.px(7,12,W);c.px(15,12,W);c.line(8,15,15,15,W)
    c.rect(6,17,7,22,STEEL);c.rect(16,17,17,22,STEEL)
    c.px(0,1,'#9fd3ff');c.px(23,2,'#9fd3ff');c.px(22,20,'#bdf2e6')
    c.outline();return c
M36={'lovelock':lovelock(),'busker':busker(),'floodlight':floodlight(),'stoneman':stoneman(),
     'popup':popup(),'baristabot':baristabot(),'ringlight':ringlight(),'pricingboard':pricingboard()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M36.items()],scale=8,cols=4,path='/tmp/mons35.png')
