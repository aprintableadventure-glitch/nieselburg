"""Trade grounds (step 7 part 2): The Depths, the old well, the fishing ground (220-260).
An eel that swallowed the wishing coins, a crab that moved into a paint bucket, and the catfish at the bottom that keeps the wishes."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';ICE='#9fd3ff';GR='#5fb86c';TE='#2f7a7a'
def wisheel():
    # an eel full of wishing coins: a long green-grey eel in an S curve, coins glinting through its belly, a fin along its back, a sly eye
    c=C(24,24);col='#4f7a5a'
    for i,(x,y) in enumerate(((3,19),(5,20),(7,20),(9,19),(11,17),(12,15),(12,13),(11,11),(10,9),(10,7),(11,5),(13,4),(15,4),(17,5))):
        c.ell(x,y,2,2,col)
    c.shade(cols={col})
    for (x,y) in((7,20),(11,16),(11,12),(10,8)):c.px(x,y,Y);c.px(x+1,y,'#c99a2e')
    for (x,y) in((9,17),(13,14),(13,10),(12,6)):c.px(x,y,'#7fa88a')
    c.rect(17,4,20,6,col);c.px(18,4,W);c.px(19,4,K);c.line(19,6,21,6,K);c.px(21,5,R)
    for (x,y) in((1,18),(0,17),(2,21)):c.px(x,y,'#3a5a44')
    for (x,y) in((20,10),(22,12),(21,15),(4,10),(3,13)):c.px(x,y,ICE)
    c.outline();return c
def bucketcrab():
    # a crab living in a paint bucket: a dented white bucket with a dried paint drip and a handle, red claws and stalk eyes poking out of the top
    c=C(24,24);col='#d7ded9'
    c.rect(6,11,17,21,col);c.shade(cols={col});c.line(6,11,17,11,'#b8c2c8')
    c.rect(6,13,17,14,'#3b6fd1');c.px(9,15,'#3b6fd1');c.px(9,16,'#3b6fd1');c.px(14,15,'#3b6fd1')
    c.line(5,10,5,7,G);c.line(18,10,18,7,G);c.line(5,6,18,6,G)
    c.line(9,10,9,7,R);c.line(14,10,14,7,R);c.ell(9,6,1,1,W);c.ell(14,6,1,1,W);c.px(9,6,K);c.px(14,6,K)
    c.rect(1,12,5,15,R);c.px(1,11,R);c.px(4,11,R);c.px(2,12,'#90242a')
    c.rect(18,12,22,15,R);c.px(19,11,R);c.px(22,11,R);c.px(21,12,'#90242a')
    c.line(7,22,9,23,R);c.line(16,22,14,23,R)
    for (x,y) in((3,4),(20,3),(12,2)):c.px(x,y,ICE)
    c.outline();return c
def wellkeeper():
    # the catfish that keeps the wishes: a huge dark catfish, long whiskers, a crown of bent coins, a bucket chain round its neck
    c=C(24,24);col='#4a5a6a'
    c.ell(11,14,9,7,col);c.rect(19,11,23,17,col);c.px(23,10,col);c.px(23,18,col);c.shade(cols={col})
    c.ell(10,17,6,3,'#8a9aa8')
    c.px(6,12,W);c.px(6,11,W);c.px(7,12,K)
    c.line(3,15,7,15,K)
    c.line(3,14,0,10,'#c9ced6');c.line(3,16,0,20,'#c9ced6');c.line(4,16,1,22,'#9aa3ad')
    for x in(7,9,11,13):c.px(x,6,Y);c.px(x,5,Y)
    c.line(7,7,13,7,Y);c.px(8,4,'#c99a2e');c.px(12,4,'#c99a2e')
    for x in range(14,19):c.px(x,9+(x%2),G)
    c.px(15,4,ICE);c.px(19,6,ICE);c.px(21,3,ICE)
    c.outline();return c
M15={'wisheel':wisheel(),'bucketcrab':bucketcrab(),'wellkeeper':wellkeeper()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M15.items()],scale=8,cols=3,path='/tmp/mons14.png')
