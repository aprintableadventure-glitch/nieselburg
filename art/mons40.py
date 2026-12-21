"""V3 Stadtalt (R2 part 9, 21.12.2026): the fourth grounds against the beaten faction (400-440), 24x24, Classic look.
The Founder's Crypt under the cathedral (Heritage Society ground) and Listing HQ in a merchant's attic (Holiday Let Syndicate ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';STONE='#a89c8a';WOOD='#8a6142';ICE='#9fd3ff';SPUR='#8a5aa8';BLUE='#3b6fd1'
def tomblid():
    # a heavy stone tomb lid, slid half open, a carved knight's face on top that frowns at you
    c=C(24,24);c.rect(2,9,21,21,STONE);c.shade(cols={STONE});c.rect(1,5,20,10,'#c8bca8');c.line(1,10,20,10,'#7d7267')
    c.rect(6,6,9,9,'#7d7267');c.px(7,7,K);c.px(8,7,K)
    c.px(9,13,K);c.px(14,13,K);c.line(8,11,10,12,K);c.line(15,11,13,12,K);c.line(10,17,13,17,K)
    for x in(4,19):c.line(x,21,x,23,'#7d7267')
    c.outline();return c
def cryptbat():
    # a small crypt bat with a laminated season ticket on a lanyard, wings spread wide
    c=C(24,24);c.poly([(1,7),(8,9),(10,14),(6,13),(3,15)],'#474d58');c.poly([(22,7),(15,9),(13,14),(17,13),(20,15)],'#474d58')
    c.ell(11,11,3,4,'#2b2f35');c.px(9,6,'#2b2f35');c.px(14,6,'#2b2f35')
    c.px(10,10,Y);c.px(13,10,Y);c.px(11,12,W)
    c.line(10,14,11,17,R);c.line(13,14,12,17,R);c.rect(9,17,14,21,W);c.line(10,19,13,19,BLUE)
    c.outline();return c
def candlerack():
    # an iron rack of votive candles, every flame leaning towards you, wax dripping over the edge
    c=C(24,24);c.rect(2,14,21,16,'#474d58');c.rect(4,17,5,23,'#474d58');c.rect(18,17,19,23,'#474d58')
    for x in(3,7,11,15,19):c.rect(x,9,x+2,13,W);c.px(x+1,7,'#f09440');c.px(x+1,6,Y);c.px(x,8,'#f09440')
    c.line(3,16,3,19,W);c.line(20,16,20,18,W)
    c.px(8,11,K);c.px(15,11,K);c.line(10,12,13,12,K)
    c.outline();return c
def reliquary():
    # a small golden shrine with a glass window and a little red cloth, a fine notice pinned to its door
    c=C(24,24);c.poly([(4,8),(12,2),(20,8)],'#c49a22');c.rect(4,8,19,21,'#c49a22');c.shade(cols={'#c49a22'})
    c.rect(7,10,16,18,ICE);c.rect(9,15,14,18,R);c.px(9,12,K);c.px(14,12,K);c.line(10,14,13,14,K)
    c.rect(15,17,21,21,W);c.line(16,18,20,18,K);c.line(16,20,19,20,K)
    c.rect(3,21,20,23,'#7d7267');c.px(12,1,Y)
    c.outline();return c
def standdesk():
    # a standing desk on long legs, a laptop on top, refusing to come down to sitting height
    c=C(24,24);c.rect(2,8,21,10,WOOD);c.shade(cols={WOOD});c.rect(5,11,6,23,STEEL);c.rect(17,11,18,23,STEEL)
    c.rect(3,22,8,23,'#474d58');c.rect(15,22,20,23,'#474d58');c.rect(10,13,13,15,'#474d58')
    c.rect(7,2,16,7,'#2b2f35');c.rect(8,3,15,6,'#6fb7ff');c.px(9,4,K);c.px(14,4,K);c.line(10,6,13,5,K)
    c.outline();return c
def smartspeaker():
    # a cylinder smart speaker with a glowing ring on top, listening hard, little sound waves around it
    c=C(24,24);c.rect(7,6,16,21,'#2b2f35');c.shade(cols={'#2b2f35'});c.ell(11,5,5,2,'#6fb7ff');c.ell(11,5,3,1,'#2b2f35')
    c.px(9,11,'#6fb7ff');c.px(14,11,'#6fb7ff');c.line(10,15,13,15,'#6fb7ff')
    for y in(9,14):c.px(3,y,W);c.px(2,y+1,W);c.px(20,y,W);c.px(21,y+1,W)
    c.rect(6,21,17,22,'#474d58')
    c.outline();return c
def serverfan():
    # a big square case fan with blue blades, frost on its grille, blowing as hard as it can
    c=C(24,24);c.rect(2,2,21,21,'#474d58');c.shade(cols={'#474d58'});c.ell(11,11,8,8,'#2b2f35')
    c.poly([(11,11),(7,4),(12,5)],BLUE);c.poly([(11,11),(18,7),(17,12)],BLUE);c.poly([(11,11),(15,18),(10,17)],BLUE);c.poly([(11,11),(4,15),(5,10)],BLUE)
    c.ell(11,11,2,2,STEEL);c.px(10,10,K);c.px(13,10,K)
    for x,y in((3,3),(20,3),(3,20),(20,20)):c.px(x,y,ICE)
    c.outline();return c
def ratingengine():
    # a glowing tablet on a stand showing five stars, the fifth one flickering, a smug face in the middle
    c=C(24,24);c.rect(3,3,20,17,'#2b2f35');c.rect(4,4,19,16,'#1b1b22')
    for x in(5,8,11,14,17):c.px(x,6,Y);c.px(x-1,7,Y);c.px(x,7,Y);c.px(x+1,7,Y)
    c.px(17,6,'#faea9c')
    c.px(8,11,'#6fb7ff');c.px(15,11,'#6fb7ff');c.line(9,14,14,13,'#6fb7ff')
    c.rect(10,18,13,21,STEEL);c.rect(6,21,17,23,STEEL)
    for x,y in((1,2),(22,5),(1,16),(22,14)):c.px(x,y,Y)
    c.outline();return c
M41={'tomblid':tomblid(),'cryptbat':cryptbat(),'candlerack':candlerack(),'reliquary':reliquary(),
     'standdesk':standdesk(),'smartspeaker':smartspeaker(),'serverfan':serverfan(),'ratingengine':ratingengine()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M41.items()],scale=8,cols=4,path='/tmp/mons40.png')
