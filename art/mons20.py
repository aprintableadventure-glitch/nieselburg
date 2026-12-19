"""Trade grounds (step 7, stage 2 part 3): Back of House, The Cold Store, the deeper cooking ground (300-360).
A bag of frozen peas that remembers everything, a tub of ice cream labelled DO NOT EAT, and the walk-in freezer that locks from the inside."""
from px import *
PEA='#5f9a4a';PE2='#8cc26a';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';ICE='#9fd3ff';R='#c8323b';Y='#e0b030';ST='#c9ced6'
def icebag():
    # a plump bag of frozen peas: a green bag with a white label, frost on its corners, two small staring eyes on the label,
    # a frown, loose peas rolling at its feet, a clip on top
    c=C(24,24)
    c.rect(5,5,18,20,PEA);c.ell(12,20,7,2,PEA);c.shade(cols={PEA})
    c.rect(7,2,16,4,G);c.line(7,3,16,3,DG)
    c.rect(7,8,16,14,W);c.px(9,10,K);c.px(14,10,K);c.line(10,13,13,13,K);c.px(9,14,K);c.px(14,14,K)
    for (x,y) in((6,17),(9,18),(12,17),(15,18),(17,16)):c.px(x,y,PE2)
    for (x,y) in((5,5),(6,5),(18,5),(17,5),(5,6),(18,6)):c.px(x,y,ICE)
    for x in(4,8,15,19):c.px(x,22,PE2)
    c.line(3,23,20,23,'#1e3a4a')
    c.outline();return c
def rogueice():
    # a tub of ice cream on the run: a white tub with a pink scoop of ice cream piled on top, a red DO NOT EAT label,
    # a spoon stuck in like an antenna, angry eyes, two little legs, frosty breath
    c=C(24,24)
    c.poly([(5,10),(18,10),(17,19),(6,19)],W);c.shade(cols={W})
    c.ell(11,8,7,3,'#f2a0b8');c.px(8,6,'#ffd0dc');c.px(13,6,'#ffd0dc')
    c.rect(14,1,15,7,ST);c.ell(14,1,1,1,ST)
    c.rect(6,14,17,16,R);c.line(7,15,16,15,W)
    c.line(8,11,10,12,K);c.line(15,11,13,12,K);c.px(9,12,K);c.px(14,12,K)
    c.rect(8,20,9,22,DG);c.rect(14,20,15,22,DG);c.rect(7,22,9,22,K);c.rect(14,22,16,22,K)
    for (x,y) in((20,9),(21,7),(22,10),(2,12),(1,15)):c.px(x,y,ICE)
    c.outline();return c
def freezerdoor():
    # the walk-in freezer that locks from the inside: a big steel door with a porthole window as one glowing eye,
    # a long lever handle like a grin, rivets, a red NO ENTRY strip, frost creeping round the edges, icicles hanging off the top
    c=C(24,24)
    c.rect(2,2,21,21,ST);c.shade(cols={ST})
    c.rect(2,2,21,3,G);c.ell(12,8,3,3,'#1e3a4a');c.ell(12,8,2,2,ICE);c.px(12,8,W)
    c.rect(6,14,18,15,DG);c.rect(17,13,19,16,K);c.line(6,16,8,15,K)
    for (x,y) in((4,5),(19,5),(4,19),(19,19),(4,12),(19,12)):c.px(x,y,DG)
    c.rect(3,18,20,18,R)
    for x in(3,6,10,14,17,20):c.line(x,4,x,5+(x%3),ICE)
    for (x,y) in((2,10),(21,8),(2,15),(21,17)):c.px(x,y,W)
    c.line(0,23,23,23,'#1e3a4a')
    c.outline();return c
M21={'icebag':icebag(),'rogueice':rogueice(),'freezerdoor':freezerdoor()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M21.items()],scale=8,cols=3,path='/tmp/mons20.png')
