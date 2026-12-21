"""V3 Hofamstadt (R3 part 7, 22.12.2026): the second minibosses of Hofamstadt, ~360 (24x24, Classic look).
The Last-Orders Bell (Old Brewery, Pub Regulars ground) and the Noise Complaint (Quiet Lounge, Riverside Lofts ground)."""
from px import *
Y='#f2c14e';YD='#c49a22';R='#c8323b';W='#f4efe6';WOOD='#8a6142';ROPE='#e8c088';BD='#474d58';TEAL='#2db3a6'
def lastbell():
    # a fat brass bell on a thick rope, a cross face, the clapper hanging out like a tongue, a full glass in one fist
    c=C(24,24);c.poly([(6,8),(9,4),(15,4),(18,8),(19,16),(5,16)],Y);c.rect(3,16,21,18,Y);c.rect(5,8,18,16,Y);c.shade()
    c.line(12,0,12,3,ROPE);c.line(11,0,11,3,'#cc9450');c.line(6,14,18,14,YD)
    c.rect(7,8,9,10,W);c.rect(14,8,16,10,W);c.px(8,10,K);c.px(14,10,K);c.line(6,7,9,8,K);c.line(17,7,14,8,K);c.line(9,12,14,12,K)
    c.rect(11,19,12,20,BD);c.ell(12,21,1,1,R)
    c.line(4,13,2,11,YD);c.rect(0,5,3,10,Y);c.rect(0,4,3,5,W);c.line(20,13,22,10,YD);c.ell(22,8,1,1,YD)
    c.outline();return c
def noiseletter():
    # a formal letter on two thin legs: a teal letterhead, a stern face, three signatures, a red seal and a loudhailer
    c=C(24,24);c.rect(5,1,18,19,W);c.shade();c.rect(5,1,18,3,TEAL)
    c.rect(7,6,9,8,K);c.rect(14,6,16,8,K);c.px(7,6,'#fbf7ee');c.px(14,6,'#fbf7ee');c.line(6,4,9,5,K);c.line(17,4,14,5,K);c.line(10,10,13,10,K)
    c.line(7,12,16,12,'#a99b8b');c.line(7,14,14,14,'#a99b8b')
    for x in(7,11):c.line(x,17,x+2,16,'#2c4ba6')
    c.ell(16,17,1,1,R);c.line(8,20,8,23,BD);c.line(15,20,15,23,BD)
    c.poly([(0,6),(4,9),(4,12),(0,15)],R);c.rect(4,9,5,12,BD);c.line(19,11,22,8,BD);c.px(22,7,BD)
    c.outline();return c
M48={'lastbell':lastbell(),'noiseletter':noiseletter()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M48.items()],scale=8,cols=2,path='/tmp/mons47.png')
