"""V3 Hofamstadt (R3 part 8, 22.12.2026): the third grounds against the beaten faction, 360-400 (24x24, Classic look).
The Allotments (Pub Regulars ground): a rain barrel, a scarecrow in a good jacket, an electric fence with one lettuce and the standpipe that is off until April.
The Gallery (Riverside Lofts ground): a kinetic sculpture, a tray of canapes, a neon sign and the red dot."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';LS='#c9ced6';WOOD='#a0703a';BD='#474d58';OR='#f09440';GR='#52a84a';DG='#2e7a3e';BL='#3b6fd1'
def raintub():
    # a green rain barrel with a lid, a downpipe running into it, a tap for a nose and water over the rim
    c=C(24,24);c.rect(4,7,18,21,DG);c.rect(3,10,19,18,DG);c.shade();c.rect(3,5,19,7,'#1d4a30')
    for y in(12,19):c.line(4,y,18,y,'#1d4a30')
    c.rect(20,0,22,5,STEEL);c.rect(16,3,21,5,STEEL);c.rect(6,10,8,12,W);c.rect(13,10,15,12,W);c.px(7,12,K);c.px(13,12,K);c.line(5,9,8,10,K);c.line(16,9,13,10,K)
    c.rect(10,14,12,15,Y);c.px(11,13,R);c.px(11,17,BL);c.px(11,20,BL);c.line(7,17,9,17,K);c.line(13,17,15,17,K)
    for x,y in((1,9),(1,13),(21,9),(22,14)):c.px(x,y,'#6fa0f0');c.px(x,y+1,BL)
    c.outline();return c
def jacketcrow():
    # a scarecrow with a sack for a head, a straw hat and a dinner jacket that is much too good for it, one glove in your pocket
    c=C(24,24);c.rect(11,15,12,23,'#6e4a24');c.rect(1,10,22,12,'#8a6142');c.rect(6,9,17,18,'#2c4ba6');c.rect(2,9,6,12,'#2c4ba6');c.rect(17,9,21,12,'#2c4ba6');c.ell(12,5,4,4,'#e8c088');c.shade()
    c.rect(5,2,18,3,Y);c.rect(8,0,15,2,Y);c.line(8,2,15,2,R);c.rect(9,5,10,6,K);c.rect(13,5,14,6,K);c.line(9,8,14,8,K);c.px(10,7,K);c.px(12,9,K);c.px(13,7,K)
    c.poly([(9,9),(14,9),(12,13)],W);c.px(11,10,R);c.px(12,10,R);c.px(8,14,Y);c.px(15,12,R)
    for x,y in((0,10),(0,12),(23,10),(23,12),(7,19),(10,19),(13,19),(16,19),(8,20),(15,20)):c.px(x,y,Y)
    c.outline();return c
def lettucefence():
    # two posts, two live wires and in the middle, behind them, a single furious lettuce
    c=C(24,24);c.ell(12,15,7,6,GR);c.ell(12,14,5,4,'#94d26a');c.shade();c.line(12,9,12,12,'#d2efa6');c.line(7,13,9,15,'#d2efa6');c.line(17,13,15,15,'#d2efa6')
    c.rect(8,14,10,16,W);c.rect(14,14,16,16,W);c.px(9,16,K);c.px(14,16,K);c.line(7,13,10,14,K);c.line(17,13,14,14,K);c.line(10,19,14,19,K)
    for x in(1,21):c.rect(x,5,x+1,22,'#8a6142');c.rect(x,4,x+1,4,'#e8c088');c.px(x,8,W);c.px(x,20,W)
    for x in range(3,21):c.px(x,8+(x%4==1),STEEL);c.px(x,20+(x%4==3),STEEL)
    for x0,y0,x1,y1 in((6,7,8,3),(8,3,9,6),(9,6,11,1),(15,7,17,4),(17,4,18,6)):c.line(x0,y0,x1,y1,'#faea9c')
    c.outline();return c
def standpipe():
    # an old iron standpipe wrapped in rags, a padlock on the tap, icicles and a sign that says when you may ask again
    c=C(24,24);c.rect(8,4,13,21,BD);c.rect(6,2,15,6,BD);c.rect(14,8,20,10,BD);c.rect(18,10,20,12,BD);c.rect(5,21,17,23,'#7d7267');c.shade()
    c.rect(8,12,13,15,'#b58a62');c.line(8,13,13,14,'#8a6142');c.rect(7,7,9,9,W);c.rect(12,7,14,9,W);c.px(9,9,K);c.px(12,9,K);c.line(6,6,9,7,K);c.line(15,6,12,7,K);c.line(9,11,12,11,K)
    c.rect(9,0,12,1,R);c.rect(17,14,21,17,Y);c.line(18,13,20,13,STEEL);c.px(19,15,K)
    for x,y in((18,18),(20,18),(6,8),(15,11)):c.px(x,y,'#bdf2e6');c.px(x,y+1,'#a8d6ff')
    c.rect(0,12,6,17,W);c.line(1,14,5,14,R);c.line(1,16,4,16,STEEL);c.rect(3,18,3,22,'#8a6142');c.outline();return c
def kinetic():
    # a mobile of steel arms and coloured discs, spinning rather too fast on its plinth
    c=C(24,24);c.rect(7,18,16,23,W);c.shade();c.rect(11,5,12,18,BD);c.line(2,7,21,3,STEEL);c.line(4,13,20,15,STEEL);c.ell(12,10,4,4,R)
    c.rect(9,9,10,11,W);c.rect(14,9,15,11,W);c.px(10,11,K);c.px(14,11,K);c.line(8,8,10,9,K);c.line(16,8,14,9,K);c.line(10,13,14,13,K)
    c.ell(2,9,1,2,BL);c.ell(21,6,2,2,Y);c.ell(4,16,2,2,'#2db3a6');c.ell(20,17,2,1,OR);c.rect(11,1,12,3,BD);c.line(9,20,14,20,STEEL)
    for x,y in((6,1),(7,1),(17,0),(18,0),(0,3),(23,11)):c.px(x,y,LS)
    c.outline();return c
def canapes():
    # a silver tray on two waiter's legs, five tiny things on sticks and a napkin over the arm
    c=C(24,24);c.ell(12,11,10,4,LS);c.rect(7,16,9,21,'#2b2f36');c.rect(14,16,16,21,'#2b2f36');c.rect(5,21,9,22,K);c.rect(14,21,18,22,K);c.shade()
    for x,y,col in((5,6,R),(9,4,OR),(13,4,GR),(17,6,'#e8636d'),(11,6,Y)):c.rect(x,y,x+2,y+1,col);c.rect(x,y+2,x+2,y+2,'#e8c088');c.line(x+1,y-3,x+1,y-1,WOOD)
    c.rect(7,10,9,12,W);c.rect(14,10,16,12,W);c.px(8,12,K);c.px(14,12,K);c.line(6,9,9,10,K);c.line(17,9,14,10,K);c.line(10,14,13,14,K);c.rect(20,13,22,19,W);c.line(20,17,22,17,R);c.outline();return c
def neonword():
    # a pink neon word nobody can read, on a black board, two tubes for eyebrows, the transformer smoking
    c=C(24,24);c.rect(2,4,21,18,'#2b2f36');c.shade();P='#ee7ab4';L='#f9c2dc'
    for x0,y0,x1,y1 in((4,15,6,12),(6,12,8,15),(8,15,10,12),(10,12,12,15),(12,15,14,12),(14,12,16,15),(16,15,19,13)):c.line(x0,y0,x1,y1,P)
    c.rect(6,8,8,10,L);c.rect(14,8,16,10,L);c.px(7,10,K);c.px(15,10,K);c.line(5,6,8,7,OR);c.line(17,6,14,7,OR)
    c.line(6,0,6,3,STEEL);c.line(17,0,17,3,STEEL);c.rect(9,19,14,22,BD);c.px(10,20,R);c.px(12,20,Y)
    for x,y in((1,20),(3,22),(20,20),(22,22),(17,21)):c.px(x,y,OR);c.px(x,y-1,Y)
    c.outline();return c
def reddot():
    # an empty gilt frame with a price tag, and stuck to it a very large, very pleased red dot
    c=C(24,24);c.rect(1,1,20,21,'#c49a22');c.shade();c.rect(4,4,17,18,W);c.line(5,16,16,16,LS);c.line(6,6,15,6,LS)
    c.ell(12,12,6,6,R);c.ell(9,9,1,1,'#e8636d');c.rect(9,10,10,12,W);c.rect(14,10,15,12,W);c.px(10,12,K);c.px(15,12,K);c.line(8,9,11,9,K);c.line(13,9,16,8,K);c.line(9,15,14,15,K);c.px(15,14,K)
    c.rect(17,18,23,22,W);c.line(18,20,22,20,K);c.px(18,19,R)
    for x0,y0,x1,y1 in((22,2,21,5),(21,5,23,6),(23,6,22,9)):c.line(x0,y0,x1,y1,'#faea9c')
    c.outline();return c
M49={'raintub':raintub(),'jacketcrow':jacketcrow(),'lettucefence':lettucefence(),'standpipe':standpipe(),'kinetic':kinetic(),'canapes':canapes(),'neonword':neonword(),'reddot':reddot()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M49.items()],scale=8,cols=4,path='/tmp/mons48.png')
