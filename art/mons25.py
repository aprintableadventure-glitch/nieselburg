"""Trade grounds (step 7, stage 3 part 3): Back of House: The Big Kitchen, the kitchen itself behind the loading bay (400-460), on the far grounds map.
A dishwasher on its final cycle, a flambé that got away, the deep fryer that has been on since 1989, and the small end boss:
Mother Dough, the sourdough starter that runs the kitchen."""
from px import *
W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';Y='#f2c14e';OR='#e08a2a';R='#c8323b';STEEL='#b7bec6';STEEL2='#7d838d';STEAM='#e6ecf0'
OIL='#d9a24b';OIL2='#f2c14e';FL='#ff8a3a';FL2='#ffe08a';DOUGH='#ecd9a8';DOUGH2='#d9c08a';JAR='#a9d3e0';WOOD='#b07a3a'
def dishwasher():
    # an industrial dishwasher on its final cycle: a steel box with the door dropped open like a jaw, the rack of plates for teeth,
    # two cycle lights for eyes (one green, one angry red), steam pouring out of the top
    c=C(24,24)
    c.rect(4,5,19,15,STEEL);c.shade(cols={STEEL})
    c.rect(6,7,17,9,DG);c.px(8,8,'#5fb86c');c.px(15,8,R)
    c.rect(6,11,17,14,'#3a3f47')
    for x in range(7,17,2):c.line(x,11,x,13,W)
    c.poly([(3,16),(20,16),(22,21),(1,21)],STEEL2)
    for x in range(4,20,3):c.line(x,17,x+1,20,G)
    c.line(5,4,18,4,STEEL2)
    for (x,y) in((6,2),(9,1),(12,2),(15,1),(18,2),(8,0),(14,0)):c.px(x,y,STEAM)
    c.rect(5,22,7,23,DG);c.rect(16,22,18,23,DG)
    c.outline();return c
def flambe():
    # a flambé that got away: a copper pan with a column of blue and orange flame standing up out of it like a body,
    # two hot white eyes and a grin in the fire, the pan handle sticking out like a tail
    c=C(24,24)
    c.poly([(7,17),(9,6),(11,10),(12,2),(14,9),(16,5),(17,17)],FL);c.shade(cols={FL})
    c.poly([(9,17),(11,9),(12,13),(14,8),(15,17)],FL2)
    c.px(10,11,W);c.px(14,11,W);c.px(10,12,K);c.px(14,12,K)
    c.line(10,14,14,14,R)
    c.line(8,16,16,16,'#3b6fd1')
    c.ell(12,19,7,2,'#b8673a');c.line(5,19,19,19,'#d9884a')
    c.line(19,19,23,17,DG);c.px(23,17,K)
    c.outline();return c
def deepfryer():
    # the deep fryer that has been on since 1989: a squat steel fryer full of golden bubbling oil, two baskets on long handles
    # raised like arms, a brown crust over everything, a dial stuck on max, a little cloud of grease smoke
    c=C(24,24)
    c.rect(4,10,19,21,STEEL);c.shade(cols={STEEL})
    c.rect(5,8,18,10,OIL)
    for x in range(6,18,3):c.px(x,8,OIL2);c.px(x+1,9,'#a87a2a')
    c.rect(1,3,5,7,G);c.line(2,4,4,6,DG);c.line(5,7,7,9,DG)
    c.rect(18,3,22,7,G);c.line(19,4,21,6,DG);c.line(18,7,16,9,DG)
    c.ell(9,15,2,2,'#2b2f35');c.px(9,14,R);c.px(9,15,W)
    c.rect(13,13,17,17,'#3a3f47');c.px(14,15,'#ffe08a');c.px(16,15,'#ffe08a')
    for (x,y) in((5,19),(8,20),(12,19),(17,20),(18,12)):c.px(x,y,'#7a4a2a')
    for (x,y) in((10,1),(12,0),(13,2),(11,3)):c.px(x,y,'#cfd4da')
    c.rect(5,22,7,23,DG);c.rect(16,22,18,23,DG)
    c.outline();return c
def motherdough():
    # Mother Dough, the sourdough starter that runs the kitchen: a big glass jar on the pass with the dough risen far out of it,
    # bubbly and pale, a sleepy face in the dough, a wooden spoon stuck in it like a sceptre, a paper label "1979" on the jar
    c=C(24,24)
    c.ell(12,8,10,7,DOUGH);c.shade(cols={DOUGH})
    for (x,y) in((5,6),(9,3),(15,4),(18,8),(7,10),(13,7),(17,11)):c.px(x,y,DOUGH2)
    c.line(8,8,10,8,K);c.line(14,8,16,8,K);c.line(10,11,14,11,'#7a4a2a')
    c.rect(5,13,18,22,JAR);c.rect(6,14,17,21,DOUGH2);c.line(5,13,18,13,'#d7ecf2')
    for (x,y) in((8,16),(11,18),(14,15),(15,19),(9,20)):c.px(x,y,DOUGH)
    c.rect(8,17,14,19,W);c.line(9,18,13,18,DG)
    c.line(19,1,17,10,WOOD);c.ell(19,1,1,1,WOOD)
    c.rect(4,22,19,23,STEEL2)
    c.outline();return c
M26={'dishwasher':dishwasher(),'flambe':flambe(),'deepfryer':deepfryer(),'motherdough':motherdough()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M26.items()],scale=8,cols=4,path='/tmp/art/mons25.png')
