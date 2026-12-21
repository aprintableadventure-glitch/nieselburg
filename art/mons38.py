"""V3 Stadtalt (R2 part 7, 21.12.2026): the second minibosses of Stadtalt, ~360 (24x24, Classic look).
The Listed Building Inspector (Patrician Tower, Heritage Society ground) and the Cleaning Crew (Turnover Laundry, Holiday Let Syndicate ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';ICE='#9fd3ff';BEIGE='#c8b88a';SPUR='#8a5aa8';SKIN='#d9a77a'
def inspector():
    # a small, thin man in a beige anorak with big glasses, a clipboard in one hand and a rubber stamp in the other; frost round his feet
    c=C(24,24);c.ell(12,5,4,4,SKIN);c.rect(8,1,16,2,'#9aa1ad');c.rect(8,4,11,6,W);c.rect(13,4,16,6,W);c.px(9,5,K);c.px(14,5,K);c.line(11,5,13,5,K)
    c.rect(7,10,17,19,BEIGE);c.shade(cols={BEIGE});c.line(12,10,12,19,'#a8986a');c.line(10,8,14,8,'#8a4a32')
    c.rect(1,10,6,17,'#c9a070');c.line(2,12,5,12,K);c.line(2,14,5,14,K);c.rect(3,9,4,10,STEEL)
    c.rect(18,9,21,11,'#8a6142');c.rect(18,12,22,14,R)
    c.rect(8,20,10,22,'#4a4f57');c.rect(14,20,16,22,'#4a4f57')
    for x,y in((2,22),(6,23),(19,22),(22,20)):c.px(x,y,ICE)
    c.outline();return c
def cleaningcrew():
    # two cleaners in purple overalls with headscarves, one with a mop, one pushing a trolley of fresh towels
    c=C(24,24)
    for x0 in(1,12):
        c.ell(x0+4,5,3,3,SKIN);c.rect(x0+1,1,x0+7,3,'#6fb7ff');c.px(x0+3,5,K);c.px(x0+5,5,K);c.line(x0+3,7,x0+5,7,'#8a4a32')
        c.rect(x0+1,9,x0+7,17,SPUR);c.rect(x0+3,10,x0+5,12,W);c.rect(x0+1,18,x0+3,21,'#2b3440');c.rect(x0+5,18,x0+7,21,'#2b3440')
    c.shade(cols={SPUR})
    c.line(0,4,0,22,'#8a6142');c.rect(0,21,3,23,'#e9ecef')
    c.rect(19,14,23,21,STEEL);c.rect(19,14,23,16,W);c.rect(19,17,23,18,'#f29aa8');c.px(20,22,K);c.px(23,22,K)
    c.outline();return c
M39={'inspector':inspector(),'cleaningcrew':cleaningcrew()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M39.items()],scale=8,cols=2,path='/tmp/mons38.png')
