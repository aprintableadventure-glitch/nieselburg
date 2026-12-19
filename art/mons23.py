"""Trade grounds (step 7, stage 3 part 1): The Tip: The Summit, the top of the landfill (400-460), on the far grounds map.
A bin bag that rolls uphill, a bubble of landfill gas, the compactor that ate a car, and the small end boss: Admiral Squawk, the gull who owns the tip."""
from px import *
W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';Y='#f2c14e';OR='#e08a2a';R='#c8323b';GRN='#3d8a3a';BAG='#2a2d33';BAG2='#454a54';GAS='#b6d36a';GAS2='#e2f0a8';STEEL='#7d838d';NAVY='#26346a'
def binbag():
    # a black bin bag that rolls uphill: a lumpy round sack tied at the top in two ears, a split showing rubbish,
    # two yellow eyes in the folds, little dust puffs behind it on the slope
    c=C(24,24)
    c.ell(12,14,8,7,BAG);c.ell(9,12,4,4,BAG2);c.shade(cols={BAG,BAG2})
    c.line(10,6,12,8,BAG);c.line(14,6,12,8,BAG);c.px(10,5,BAG2);c.px(14,5,BAG2)
    c.px(9,12,Y);c.px(14,12,Y);c.px(9,11,K);c.px(14,11,K)
    c.line(13,17,17,15,'#1a1a22');c.px(15,16,OR);c.px(16,15,'#9fd3ff');c.px(14,17,'#e8eef0')
    for (x,y) in((2,19),(1,17),(3,21)):c.px(x,y,'#b8ac90')
    c.line(0,23,23,20,'#6b685f')
    c.outline();return c
def gasbubble():
    # a bubble of landfill gas that got out: a wobbly green-yellow blob with a shine, a lit match stuck in its top like a candle,
    # a smug face, small bubbles rising round it from a crack in the ground
    c=C(24,24)
    c.ell(12,13,8,7,GAS);c.shade(cols={GAS})
    c.ell(9,10,2,2,GAS2);c.px(8,9,W)
    c.line(13,3,13,6,'#c9a86a');c.px(13,2,OR);c.px(13,1,Y)
    c.px(9,13,K);c.px(15,13,K);c.line(10,16,14,16,'#5a6a2a');c.px(15,15,'#5a6a2a')
    for (x,y) in((3,8),(20,6),(21,10),(4,4)):c.ell(x,y,1,1,GAS2)
    c.line(6,22,18,22,'#4a4438');c.line(10,21,13,21,'#2a2620')
    c.outline();return c
def compactor():
    # the compactor that ate a car: a yellow landfill compactor with spiked steel drums for wheels, a cab with two lights for eyes,
    # half a red car sticking out of its front blade like a tongue
    c=C(24,24)
    c.rect(6,6,18,14,'#e0b030');c.shade(cols={'#e0b030'})
    c.rect(9,2,16,7,DG);c.rect(10,3,15,6,'#9fd3ff');c.px(11,4,W)
    c.px(7,9,'#ffe08a');c.px(17,9,'#ffe08a')
    c.ell(7,18,4,4,STEEL);c.ell(17,18,4,4,STEEL)
    for (x,y) in((3,18),(7,14),(11,18),(13,18),(17,14),(21,18),(7,22),(17,22)):c.px(x,y,G)
    c.ell(7,18,1,1,DG);c.ell(17,18,1,1,DG)
    c.rect(0,10,5,15,R);c.rect(1,11,3,12,'#9fd3ff');c.ell(2,15,1,1,K)
    c.line(5,9,5,16,STEEL)
    c.line(0,23,23,23,'#6b685f')
    c.outline();return c
def squawk():
    # Admiral Squawk, the gull who owns the tip: a huge herring gull in a navy admiral's bicorne with gold trim and a medal,
    # a chip in its yellow beak with the red spot, one foot on a crushed paint tin like a throne, wings half spread
    c=C(24,24)
    c.ell(12,14,7,6,W);c.shade(cols={W})
    c.poly([(4,11),(0,16),(6,17)],G);c.poly([(20,11),(23,16),(18,17)],G)
    c.ell(13,7,4,4,W)
    c.rect(8,1,18,3,NAVY);c.rect(10,0,16,1,NAVY);c.line(8,3,18,3,Y);c.px(13,1,Y)
    c.px(14,6,K);c.px(15,6,'#f2e6a0')
    c.rect(17,7,21,8,Y);c.px(20,8,R);c.line(21,6,23,5,'#f2d88a')
    c.px(11,13,Y);c.px(11,14,R)
    c.line(10,19,10,21,OR);c.line(14,19,14,21,OR)
    c.rect(8,21,16,23,'#7a8aa8');c.line(8,21,16,21,'#9aa8c0');c.px(12,22,'#c8323b')
    c.outline();return c
M24={'binbag':binbag(),'gasbubble':gasbubble(),'compactor':compactor(),'squawk':squawk()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M24.items()],scale=8,cols=4,path='/tmp/mons23.png')
