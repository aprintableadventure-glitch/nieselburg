"""V3 Stadtalt (R2 part 10, 21.12.2026): the end bosses of Stadtalt, ~440 (24x24, Classic look).
The Town Founder's Statue (Founder's Crypt, Heritage Society ground) and The Algorithm (Listing HQ, Holiday Let Syndicate ground)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STONE='#a89c8a';LSTONE='#c8bca8';DSTONE='#7d7267';MOSS='#5aa845';GR='#5fb86c';RACK='#2b2f35'
def founder():
    # the town founder in stone, off his plinth: a crown with moss in it, a long beard, a stone sword held point down, cracks in his robe
    c=C(24,24)
    c.rect(8,0,15,2,'#c49a22');c.px(8,0,MOSS);c.px(15,1,MOSS);c.px(11,0,Y)
    c.ell(11,5,4,3,LSTONE);c.rect(8,7,15,11,LSTONE);c.px(9,4,K);c.px(13,4,K);c.line(9,3,10,3,DSTONE);c.line(12,3,13,3,DSTONE)
    c.rect(5,11,18,21,STONE);c.shade(cols={STONE});c.line(11,12,11,21,DSTONE);c.line(7,15,9,18,DSTONE);c.line(15,13,16,16,DSTONE)
    c.line(20,4,20,19,'#9aa3ad');c.rect(18,9,22,10,'#c49a22');c.rect(19,11,21,12,STONE)
    c.rect(3,21,20,23,DSTONE);c.px(4,22,MOSS);c.px(17,22,MOSS)
    c.outline();return c
def algorithm():
    # a server rack with a calm face on its screen, cables like arms, one green light blinking faster, a rising price arrow above it
    c=C(24,24)
    c.rect(6,4,17,22,RACK);c.shade(cols={RACK})
    c.rect(8,6,15,11,'#6fb7ff');c.px(10,8,K);c.px(13,8,K);c.line(10,10,13,10,K)
    for y in(13,16,19):c.line(8,y,15,y,'#474d58');c.px(16,y,GR)
    c.px(16,13,Y);c.line(1,12,5,14,'#3b6fd1');c.line(22,12,18,14,'#3b6fd1')
    c.line(2,4,6,0,R);c.px(5,0,R);c.px(6,1,R);c.line(18,2,21,0,GR)
    c.rect(5,22,18,23,'#474d58')
    c.outline();return c
M42={'founder':founder(),'algorithm':algorithm()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M42.items()],scale=8,cols=2,path='/tmp/mons41.png')
