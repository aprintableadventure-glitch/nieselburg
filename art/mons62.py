"""V3 Weinburging (R5 part 3, 22.12.2026): the factions' second areas (24x24, Classic look).
The Bin Shed (Residents' Association): what gets thrown away, and the calendar that says when. Phase Two, Shell Only (Show Home Developers): a building site nobody has switched off."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';OR='#f09440';B='#3b6fd1';GL='#a8d6ff';CB='#cc9450';CB2='#a0703a'
def numberedbin():
    # a wheelie bin with a house number, a padlock and its lid half open like a mouth
    c=C(24,24)
    c.poly([(4,9),(20,9),(18,22),(6,22)],G);c.poly([(2,6),(18,2),(21,5),(4,9)],G2);c.shade(cols={G,G2});c.rect(20,6,22,8,IR);c.outline()
    c.rect(5,9,19,10,K)
    for x in(6,9,12,15):c.px(x,9,WH)
    c.rect(6,12,8,14,WH);c.rect(14,12,16,14,WH);c.px(6,13,K);c.px(14,13,K);c.line(5,11,9,12,K);c.line(14,12,17,11,K)
    c.rect(9,16,14,20,WH);c.line(10,17,10,19,K);c.line(12,17,13,17,K);c.px(13,18,K);c.line(12,19,13,19,K)
    c.ell(17,21,2,2,INK);c.px(17,21,LT);c.rect(3,11,4,14,Y);c.px(3,12,K);return c
def cardstack():
    # delivery boxes stacked inside each other, not one of them flattened; tape for eyebrows
    c=C(24,24)
    c.rect(2,14,21,22,CB);c.rect(4,7,18,13,CB2);c.rect(7,2,15,6,CB);c.shade(cols={CB,CB2});c.poly([(18,7),(22,4),(22,8),(19,10)],CB);c.poly([(2,14),(0,11),(5,13)],CB);c.outline()
    c.rect(11,14,12,22,'#e8c088');c.rect(10,2,11,6,'#e8c088')
    c.rect(6,8,8,10,WH);c.rect(13,8,15,10,WH);c.px(6,9,K);c.px(13,9,K);c.line(5,7,9,8,K);c.line(13,8,16,7,K);c.rect(7,12,14,12,K)
    c.rect(15,16,19,19,WH);c.line(16,17,18,17,INK);c.line(16,18,17,18,R);c.px(5,17,K);c.px(4,18,K);c.px(6,18,K);c.line(5,17,5,20,K);return c
def ebikebattery():
    # an e-bike battery in the paper bin: swollen, smoking, proud of its range
    c=C(24,24)
    c.poly([(3,14),(20,14),(18,22),(5,22)],B);c.shade(cols={B});c.rect(6,4,17,15,INK);c.rect(8,2,15,4,IR);c.outline()
    for x,y in((2,12),(20,11),(4,7),(19,5)):c.poly([(x,y+3),(x+1,y-3),(x+3,y+3)],OR);c.px(x+1,y+1,Y);c.px(x+1,y+2,Y)
    c.rect(7,6,9,8,Y);c.rect(13,6,15,8,Y);c.px(8,7,K);c.px(14,7,K);c.line(6,4,9,6,OR);c.line(13,6,16,4,OR);c.line(9,10,14,10,OR)
    for i,x in enumerate((8,10,12,14)):c.px(x,12,R if i<1 else IR)
    for x in(4,8,13):c.rect(x,14,x+3,15,WH)
    c.rect(9,17,14,20,WH);c.line(10,18,13,18,ST);c.line(10,19,12,19,ST);return c
def bincalendar():
    # the collection calendar on its nail, still on January, icicles on the edge, four coloured bins and none of them yours
    c=C(24,24)
    c.rect(3,3,20,21,WH);c.rect(3,3,20,7,B);c.shade(cols={WH,B});c.outline();c.rect(11,0,12,2,ST)
    c.line(6,5,8,5,WH);c.line(10,5,12,5,WH);c.line(14,5,17,5,WH)
    c.rect(6,9,8,11,K);c.rect(14,9,16,11,K);c.px(6,9,GL);c.px(14,9,GL);c.line(5,8,8,9,K);c.line(14,9,17,8,K);c.line(9,13,13,13,K)
    for i,(x,y) in enumerate(((5,15),(9,15),(13,15),(17,15),(5,18),(9,18),(13,18),(17,18))):c.rect(x,y,x+1,y+1,[G2,ST,Y,B,ST,R,ST,G2][i])
    c.line(12,17,16,20,R);c.line(16,17,12,20,R)
    for x,l in((3,2),(7,1),(11,2),(16,1),(20,2)):c.line(x,21,x,21+l,GL)
    for x,y in((1,4),(22,10),(1,16)):c.px(x,y,GL)
    return c
def wheelbarrow():
    # a wheelbarrow at a run: nobody at the handles, one brick for a tooth
    c=C(24,24)
    c.poly([(2,7),(19,7),(15,15),(6,15)],G2);c.shade(cols={G2});c.line(14,14,22,9,CB2);c.line(14,15,22,10,CB2);c.line(14,16,17,21,ST);c.line(5,15,6,19,ST);c.ell(5,19,3,3,INK);c.outline();c.ell(5,19,1,1,Y)
    for x,y in((5,4),(10,3),(14,4)):c.rect(x,y,x+3,y+2,R);c.line(x,y+2,x+3,y+2,'#97242c')
    c.rect(6,8,8,10,WH);c.rect(12,8,14,10,WH);c.px(6,9,K);c.px(12,9,K);c.line(5,7,9,8,K);c.line(12,8,15,7,K);c.line(7,12,13,12,K);c.px(9,13,WH);c.px(8,13,WH)
    c.line(19,18,22,18,LT);c.line(18,21,21,21,LT);c.rect(21,8,23,9,INK);return c
def sitemixer():
    # a small site mixer on legs, drum open to the left, mortar for spit
    c=C(24,24)
    c.poly([(2,6),(8,3),(17,5),(19,12),(15,17),(6,15)],OR);c.shade(cols={OR});c.line(13,16,10,22,IR);c.line(15,16,19,22,IR);c.line(9,22,20,22,IR);c.rect(18,9,21,14,IR);c.ell(20,20,2,2,INK);c.outline()
    c.poly([(1,6),(5,5),(8,15),(4,15)],INK);c.rect(3,11,5,14,ST);c.line(2,15,1,19,ST);c.px(1,21,ST);c.px(3,18,ST)
    c.rect(9,7,11,9,WH);c.rect(14,8,16,10,WH);c.px(9,8,K);c.px(14,9,K);c.line(8,5,12,7,K);c.line(14,7,17,6,K);c.line(8,12,16,13,'#cc6526');c.px(19,11,R);c.px(19,13,'#94d26a');return c
def cabledrum():
    # a wooden cable drum, still live: the free end stands up like a snake and spits
    c=C(24,24)
    c.ell(13,13,9,9,CB);c.shade(cols={CB});c.outline();c.ell(13,13,6,6,INK);c.ell(13,13,4,4,CB2)
    for a,b in(((13,5),(13,8)),((13,18),(13,21)),((5,13),(8,13)),((18,13),(21,13))):c.line(*a,*b,'#6e4a24')
    c.rect(10,11,12,13,WH);c.rect(15,11,17,13,WH);c.px(10,12,K);c.px(15,12,K);c.line(9,9,12,10,K);c.line(15,10,18,9,K);c.line(11,16,15,16,K)
    c.line(7,18,2,17,INK);c.line(7,19,2,18,INK);c.line(2,17,2,8,INK);c.line(1,17,1,8,INK);c.rect(0,5,3,8,OR);c.px(0,4,LT);c.px(3,4,LT)
    c.line(0,2,2,1,Y);c.line(4,2,6,0,Y);c.line(5,5,7,4,Y);c.px(3,2,WH);return c
def damppatch():
    # a piece of new wall with the damp patch that was there first: it has a face, a cold draught and somebody's wallpaper
    c=C(24,24);D='#4a7ea6';D2='#7fb0d0'
    c.rect(1,3,22,20,W);c.shade(cols={W});c.rect(1,20,22,22,ST);c.outline()
    for x,y in((2,5),(17,4),(19,17),(3,18)):c.line(x,y,x+3,y,'#d8ccbf')
    c.ell(11,11,8,7,D2);c.ell(12,11,6,6,D);c.ell(18,7,2,2,D2);c.ell(4,16,2,2,D2);c.ell(19,14,1,2,D2)
    c.rect(8,8,10,11,WH);c.rect(14,8,16,11,WH);c.rect(8,9,9,11,K);c.rect(14,9,15,11,K);c.line(7,6,11,7,'#1f3a52');c.line(14,7,17,6,'#1f3a52');c.line(9,14,15,14,'#1f3a52');c.px(8,13,'#1f3a52');c.px(16,13,'#1f3a52')
    for x,l in((7,3),(12,4),(16,2)):c.line(x,17,x,17+l,D);c.px(x,17+l,'#bdf2e6')
    for x,y in((0,9),(23,6),(23,13)):c.px(x,y,GL)
    return c
M63={'numberedbin':numberedbin(),'cardstack':cardstack(),'ebikebattery':ebikebattery(),'bincalendar':bincalendar(),'wheelbarrow':wheelbarrow(),'sitemixer':sitemixer(),'cabledrum':cabledrum(),'damppatch':damppatch()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M63.items()],scale=8,cols=4,path='/tmp/mons62.png')
