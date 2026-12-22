"""V3 Berggalgen (R4 part 8, 22.12.2026): the third grounds against the beaten faction, 360-400 (24x24, Classic look).
The Floor Party (Student Collective ground): a bean bag that swallows guests, a beer-pong cup on the run, a disco ball hung from the smoke alarm and the flaming punch.
The Library (Lab Administration ground): a rolling shelf, an overdue book, a photocopier with a jam and the card catalogue."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';LS='#c9ced6';WOOD='#a0703a';BD='#474d58';OR='#f09440';GR='#52a84a';BL='#3b6fd1';PU='#673c92'
def beanbag():
    # a purple bean bag with a mouth for a seat; two trainers stick out of it
    c=C(24,24);c.ell(11,15,10,7,PU);c.ell(9,8,6,5,PU);c.shade();c.line(9,3,7,1,'#38215a');c.px(8,2,'#9a6dcf')
    c.rect(5,8,7,10,W);c.rect(12,8,14,10,W);c.px(7,10,K);c.px(12,10,K);c.line(4,6,8,8,K);c.line(15,6,11,8,K)
    c.ell(11,15,6,2,K);c.px(7,14,W);c.px(10,13,W);c.px(13,13,W);c.px(15,14,W)
    for x,col in((14,R),(18,BL)):c.line(x,15,x+1,10,'#2c4ba6');c.rect(x,8,x+4,10,col);c.line(x,11,x+4,11,W)
    for x,y in((1,22),(4,23),(20,22),(22,20)):c.px(x,y,W)
    c.outline();return c
def cuprun():
    # a red party cup on thin legs, half full, a ping-pong ball bouncing off its rim
    c=C(24,24);c.poly([(6,6),(17,6),(15,18),(8,18)],R);c.shade();c.rect(5,4,18,6,W);c.rect(7,5,16,5,Y)
    c.line(7,14,16,14,'#97242c');c.rect(8,8,10,11,W);c.rect(13,8,15,11,W);c.px(10,10,K);c.px(15,10,K);c.line(7,7,10,8,K);c.line(16,7,13,8,K);c.line(10,16,13,15,K)
    c.line(9,19,6,22,BD);c.line(14,19,18,20,BD);c.rect(3,22,6,23,W);c.rect(18,19,20,21,W)
    c.ell(19,2,1,1,W);c.px(21,4,LS);c.px(22,6,LS);c.px(3,2,Y);c.px(5,1,Y)
    for y in(10,13,16):c.line(0,y,3,y,LS)
    c.outline();return c
def discoball():
    # a mirror ball swinging from a cracked smoke alarm, throwing light at everybody
    c=C(24,24);c.rect(8,0,15,2,W);c.px(14,1,R);c.line(12,3,12,5,BD);c.ell(12,13,8,8,STEEL);c.shade()
    for y in range(7,21,3):
        for x in range(5,20,3):
            if ((x-12)/7.5)**2+((y-13)/7.5)**2<=1:c.px(x,y,['#a8d6ff','#ee7ab4',W,'#70dcc9'][(x+y)//3%4]);c.px(x+1,y,W)
    c.rect(7,11,10,13,W);c.rect(14,11,17,13,W);c.px(10,13,K);c.px(14,13,K);c.line(6,9,10,11,K);c.line(18,9,14,11,K);c.line(9,17,15,17,K)
    for x0,y0,x1,y1,col in((1,5,3,7,Y),(22,5,20,7,'#ee7ab4'),(0,13,2,13,'#70dcc9'),(23,14,22,14,Y),(2,21,4,19,'#ee7ab4'),(21,21,19,19,'#70dcc9')):c.line(x0,y0,x1,y1,col)
    c.outline();return c
def punchbowl():
    # a glass bowl of something orange, on fire, with a ladle and a price list
    c=C(24,24);c.ell(11,15,9,6,'#7fb0d0');c.rect(2,9,20,13,'#7fb0d0');c.ell(11,12,8,2,OR);c.rect(7,21,15,23,'#a8d6ff');c.shade();c.rect(3,11,19,12,OR)
    for x,h in((4,3),(7,6),(11,8),(15,6),(18,4)):c.poly([(x-2,10),(x,10-h),(x+2,10)],OR);c.line(x,10,x,11-h//2,Y)
    c.rect(6,14,8,16,W);c.rect(13,14,15,16,W);c.px(8,16,K);c.px(13,16,K);c.line(5,13,8,14,K);c.line(16,13,13,14,K);c.line(8,19,13,19,K)
    c.line(19,12,22,4,STEEL);c.rect(21,3,23,4,STEEL);c.rect(16,16,22,22,W);c.line(17,18,21,18,R);c.line(17,20,20,20,BD);c.outline();return c
def rollshelf():
    # a rolling archive shelf on a rail with a big wheel on its side, books for teeth
    c=C(24,24);c.rect(3,1,17,20,'#2e7a3e');c.rect(1,21,21,22,BD);c.shade();c.rect(5,3,15,6,K);c.rect(5,13,15,18,K)
    for i,x in enumerate(range(5,16)):c.line(x,4+(i%3==1),x,6,[R,Y,BL,W,OR][i%5]);c.line(x,14+(i%4==1),x,18,[W,BL,R,Y][i%4])
    c.rect(5,8,8,11,W);c.rect(12,8,15,11,W);c.px(8,10,K);c.px(12,10,K);c.line(4,7,8,8,K);c.line(16,7,12,8,K)
    c.ell(20,11,3,4,STEEL);c.ell(20,11,1,2,'#2e7a3e');c.line(20,7,20,15,STEEL);c.px(4,22,STEEL);c.px(17,22,STEEL)
    for y in(5,10,15):c.px(0,y,LS);c.px(1,y,LS)
    c.outline();return c
def overdue():
    # a fat red book flapping along with its covers open, a due slip for a tongue
    c=C(24,24);c.poly([(1,4),(11,7),(11,19),(1,16)],R);c.poly([(22,4),(12,7),(12,19),(22,16)],R);c.shade();c.poly([(3,3),(11,6),(11,16),(3,13)],W);c.poly([(20,3),(12,6),(12,16),(20,13)],W)
    c.line(11,6,11,18,'#97242c');c.line(12,6,12,18,'#97242c');c.rect(6,7,8,9,LS);c.rect(15,7,17,9,LS);c.px(8,9,K);c.px(15,9,K);c.line(5,5,9,7,K);c.line(18,5,14,7,K)
    c.line(6,12,17,12,K);c.rect(10,13,14,21,'#faea9c');
    for y in(15,17,19):c.line(11,y,13,y,R)
    for x,y in((0,1),(23,1),(1,20),(22,20),(5,22),(18,22)):c.px(x,y,Y)
    c.outline();return c
def copier():
    # an office copier with a burning jam in its mouth and one very bright light under the lid
    c=C(24,24);c.rect(3,8,19,21,LS);c.rect(2,4,20,6,BD);c.rect(3,22,6,23,K);c.rect(16,22,19,23,K);c.shade();c.rect(3,7,19,7,'#faea9c')
    c.rect(6,9,8,11,W);c.rect(13,9,15,11,W);c.px(8,11,K);c.px(13,11,K);c.line(5,8,8,9,K);c.line(16,8,13,9,K);c.rect(4,14,18,17,K)
    for x,h in((6,3),(10,5),(14,4),(17,2)):c.poly([(x-1,17),(x,17-h),(x+1,17)],OR);c.px(x,17,Y)
    c.rect(18,15,23,16,W);c.px(23,17,W);c.rect(0,18,5,19,W);c.px(17,10,R);c.px(17,12,GR);c.line(6,20,16,20,STEEL)
    for x,y in((5,2),(7,0),(16,2),(18,1)):c.px(x,y,STEEL)
    c.outline();return c
def cardcat():
    # an old oak card catalogue, one drawer out like a tongue, cards flying, frost on the brass
    c=C(24,24);c.rect(3,2,20,20,WOOD);c.rect(2,1,21,2,'#6e4a24');c.rect(4,21,6,23,'#6e4a24');c.rect(17,21,19,23,'#6e4a24');c.shade()
    for y in(4,14):
        for x in(4,10,16):c.rect(x,y,x+3,y+3,'#cc9450');c.px(x+1,y+2,Y);c.px(x+2,y+2,Y)
    c.rect(6,8,8,10,W);c.rect(14,8,16,10,W);c.px(8,10,K);c.px(14,10,K);c.line(5,7,8,8,K);c.line(17,7,14,8,K)
    c.rect(8,13,15,19,'#6e4a24');c.rect(9,12,14,14,W);c.rect(9,16,14,19,'#cc9450');c.rect(11,17,12,18,Y)
    for x,y in((0,5),(21,7),(1,13),(20,0)):c.rect(x,y,x+2,y+1,W)
    for x,y in((4,19),(19,19),(7,3),(18,11)):c.px(x,y,'#a8d6ff')
    c.outline();return c
M58={'beanbag':beanbag(),'cuprun':cuprun(),'discoball':discoball(),'punchbowl':punchbowl(),'rollshelf':rollshelf(),'overdue':overdue(),'copier':copier(),'cardcat':cardcat()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M58.items()],scale=8,cols=4,path='/tmp/mons57.png')
