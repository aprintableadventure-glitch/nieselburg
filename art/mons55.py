"""V3 Berggalgen (R4 part 6, 22.12.2026): the second grounds against the beaten faction (24x24, Classic look).
The University Canteen (Student Collective ground): everybody cooks and nobody washes up. The Excellence Pit (Lab Administration ground): a building site waiting for its funding."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';STEEL='#9aa3ad';ST2='#c9ced6';IRON='#474d58';WOOD='#8a6142';OR='#f09440';T='#2db3a6';GLASS='#a8d6ff'
def face(c,x1,x2,y,col=WH):
    # two angry eyes, brows leaning in
    for x in(x1,x2):c.rect(x,y,x+2,y+2,col);c.px(x+1,y+1,K);c.px(x+1,y+2,K)
    c.line(x1-1,y-2,x1+2,y-1,K);c.line(x2,y-1,x2+3,y-2,K)
def traytower():
    # a leaning pile of dirty trays with a plate and a glass on top
    c=C(24,24)
    for i,(x,q) in enumerate(((3,'#cc6526'),(1,STEEL),(3,T),(2,'#cc9450'))):c.rect(x,19-i*4,x+18,22-i*4,q)
    c.shade(cols={'#cc6526',STEEL,T,'#cc9450'})
    for i,x in enumerate((3,1,3,2)):c.line(x,22-i*4,x+18,22-i*4,K)
    c.ell(9,5,6,1,WH);c.rect(6,3,11,4,R);c.rect(17,2,19,6,GLASS);c.rect(17,4,19,6,OR);face(c,6,13,12);c.line(8,17,14,17,K);c.outline();return c
def borrowspoon():
    # a teaspoon on the run, the hostel's label still on its handle
    c=C(24,24);c.ell(8,8,6,6,ST2);c.line(12,12,20,20,ST2);c.line(13,12,21,20,ST2);c.line(12,13,20,21,ST2);c.shade(cols={ST2});c.ell(8,8,4,4,STEEL)
    face(c,4,9,7);c.line(6,12,10,12,K);c.poly([(16,11),(21,9),(22,13),(17,15)],Y);c.line(18,12,20,11,WOOD)
    for y,x in((17,6),(20,9)):c.line(1,y,x,y,ST2)
    c.outline();return c
def forkwave():
    # a microwave with a fork in it, sparking
    c=C(24,24);c.rect(1,6,22,20,'#d8ccbf');c.shade(cols={'#d8ccbf'});c.rect(3,8,15,18,'#191c20');c.rect(4,9,14,17,'#5c1a24');c.rect(17,8,21,10,'#0e4650');c.px(18,9,'#94d26a');c.px(20,9,'#94d26a')
    for y in(12,14):
        for x in(17,19,21):c.px(x,y,'#7d7267')
    c.rect(17,17,21,18,R);face(c,5,11,11,Y);c.line(6,16,12,16,ST2);c.rect(12,15,13,17,ST2);c.px(14,14,'#faea9c');c.px(15,13,Y)
    for x in(3,18):c.line(x+1,0,x,2,Y);c.line(x,2,x+2,2,Y);c.line(x+2,2,x+1,4,Y)
    c.rect(3,21,5,22,K);c.rect(18,21,20,22,K);c.outline();return c
def saladbar():
    # the salad bar: a glass guard, four bowls and a scale that bills by the leaf
    c=C(24,24);c.rect(0,13,23,20,WOOD);c.poly([(3,2),(20,2),(23,9),(0,9)],GLASS);c.rect(1,10,22,12,ST2);c.shade(cols={WOOD,GLASS,ST2});c.line(5,7,8,3,WH);c.line(16,7,19,3,WH)
    for x,q in((2,'#52a84a'),(7,R),(13,Y),(18,'#9a6dcf')):c.rect(x,9,x+3,11,q);c.px(x+1,8,q)
    face(c,6,13,15);c.rect(18,14,22,18,IRON);c.rect(19,15,21,16,'#e8636d');c.rect(2,21,4,22,K);c.rect(19,21,21,22,K);c.outline();return c
def barriertape():
    # a roll of red and white tape that got loose
    c=C(24,24);c.ell(9,10,8,8,WH);c.shade(cols={WH})
    for x0,y0,x1,y1 in((2,4,4,6),(8,1,10,3),(14,4,16,6),(1,10,2,12),(3,15,5,17),(15,11,17,13)):c.rect(x0,y0,x1,y1,R)
    for x in range(8,24):c.rect(x,17+(x//3)%2,x,20+(x//3)%2,R if (x//3)%2 else WH)
    c.ell(9,10,5,5,'#e8c088');face(c,5,10,9);c.line(7,14,11,14,K);c.line(19,4,23,4,ST2);c.line(20,8,23,8,ST2);c.outline();return c
def cementmixer():
    # an orange mixer drum on a stand, still turning
    c=C(24,24);c.poly([(5,3),(11,1),(20,6),(21,12),(14,17),(7,14),(3,8)],OR);c.shade(cols={OR});c.ell(3,8,2,4,'#34373c');c.rect(2,11,3,14,STEEL);c.px(2,16,STEEL)
    c.line(13,2,14,16,'#8a3d16');c.line(12,17,5,21,IRON);c.line(13,17,19,21,IRON);c.rect(16,14,21,18,'#3b6fd1');c.px(18,16,R);face(c,6,13,7);c.line(8,12,13,12,K);c.ell(5,21,1,1,K);c.ell(19,21,1,1,K);c.outline();return c
def sitegen():
    # a yellow generator running hot, flames where the grille should be
    c=C(24,24);c.rect(1,7,22,19,Y);c.shade(cols={Y});c.rect(16,2,17,6,STEEL);c.rect(17,1,19,2,STEEL);c.px(21,1,'#6c7380');c.rect(3,9,13,15,'#34373c');face(c,4,10,11,OR)
    for y in(9,11,13):c.line(16,y,20,y,'#806418')
    c.poly([(15,19),(17,14),(19,16),(20,13),(22,19)],OR);c.px(18,18,'#faea9c');c.px(19,17,'#faea9c');c.rect(3,17,4,18,R);c.rect(6,17,7,18,'#2e7a3e');c.ell(5,21,2,1,K);c.ell(18,21,2,1,K);c.outline();return c
def goldspade():
    # the ceremonial spade: gold blade, red bow, frozen soil
    c=C(24,24);c.rect(10,2,13,10,WOOD);c.rect(7,0,16,2,WOOD);c.poly([(5,10),(18,10),(18,17),(15,21),(12,22),(8,21),(5,17)],Y);c.shade(cols={Y,WOOD});c.line(6,11,6,16,'#faea9c')
    face(c,7,13,14);c.line(9,19,14,19,K);c.poly([(11,7),(6,4),(6,9)],R);c.poly([(12,7),(17,4),(17,9)],R);c.rect(11,6,12,8,'#e8636d')
    for x,y in((2,6),(21,5),(2,16),(21,15)):c.px(x,y,WH);c.px(x-1,y,GLASS);c.px(x+1,y,GLASS);c.px(x,y-1,GLASS);c.px(x,y+1,GLASS)
    c.rect(1,21,5,22,GLASS);c.rect(18,21,22,22,GLASS);c.outline();return c
M56={'traytower':traytower(),'borrowspoon':borrowspoon(),'forkwave':forkwave(),'saladbar':saladbar(),'barriertape':barriertape(),'cementmixer':cementmixer(),'sitegen':sitegen(),'goldspade':goldspade()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M56.items()],scale=8,cols=4,path='/tmp/mons55.png')
