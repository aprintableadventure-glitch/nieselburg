"""Trade grounds (step 7, stage 3 part 4): The Compost Heap: The Rotting Pit, the pit behind the allotments (400-460), on the far grounds map.
A pumpkin left out since Halloween, a cloud of fruit flies with a plan, the slurry tank that burst in 2003, and the small end boss:
the champion marrow that won every allotment show from 1987 on and never stopped growing."""
from px import *
OR='#e08a2a';OR2='#b8602a';RT='#6b5a2e';GR='#5a7a3a';LG='#8cc26a';SL='#7a6a3a';SL2='#a0904a';W='#f4efe6';Y='#f2c14e'
MAR='#5aa845';MAR2='#3e7a32';STR='#c9e08a';STEEL='#9aa3ad';DG='#5a5f6b';R='#c8323b';BR='#7a4a2a';FLY='#2b2f35'
def rotpumpkin():
    # a pumpkin left out since Halloween: sagging orange body gone brown and mushy at the bottom, the carved face slumped into a frown,
    # a mouldy green patch on top, a candle stub still glowing inside, a fly circling
    c=C(24,24)
    c.ell(12,15,10,7,OR);c.shade(cols={OR})
    for x in(6,10,14,18):c.line(x,9,x,21,OR2)
    c.ell(12,21,9,2,RT)
    c.poly([(7,12),(10,12),(9,14)],K);c.poly([(14,12),(17,12),(15,14)],K)
    c.line(8,18,16,18,K);c.px(9,17,K);c.px(15,17,K);c.px(12,19,K)
    c.px(8,13,Y);c.px(15,13,Y)
    c.ell(12,8,4,2,GR);c.px(10,7,LG);c.px(14,8,LG)
    c.line(12,6,13,3,BR);c.px(14,3,BR)
    c.px(20,4,FLY);c.px(19,3,'#cfd4da');c.px(21,3,'#cfd4da')
    c.outline();return c
def fruitflies():
    # a cloud of fruit flies with a plan: a swirl of dark dots in the shape of a pointing hand and a face,
    # red eyes, a half-eaten banana held in the middle of the swarm like a banner
    c=C(24,24)
    for (x,y) in((5,6),(7,4),(9,3),(12,2),(15,3),(17,5),(19,7),(4,9),(20,10),(4,12),(20,13),(5,15),(19,16),(7,18),(17,18),(10,20),(13,20),
                 (8,8),(16,8),(11,6),(14,6),(6,11),(18,11),(9,14),(15,14),(12,17),(3,17),(21,19),(2,5),(22,4)):c.px(x,y,FLY)
    c.px(9,9,R);c.px(15,9,R)
    c.line(9,12,15,12,FLY)
    c.poly([(8,15),(16,13),(17,15),(9,17)],Y);c.line(9,16,16,14,'#d9a24b');c.px(16,13,BR);c.px(8,16,BR)
    for (x,y) in((20,9),(22,9),(21,8)):c.px(x,y,'#cfd4da')
    c.outline();return c
def slurrytank():
    # the slurry tank that burst in 2003: a squat green farm tank split down one side, brown slurry pouring out like a tongue,
    # two rusty valves for eyes, a hazard sticker, tyres for feet, a cloud of flies over the top
    c=C(24,24)
    c.rect(3,6,20,19,GR);c.shade(cols={GR})
    c.ell(11,6,8,2,MAR2)
    c.line(13,7,15,13,K);c.line(15,13,13,18,K)
    c.poly([(13,12),(17,12),(21,22),(9,22)],SL);c.line(14,14,17,21,SL2);c.px(12,20,SL2)
    c.ell(7,10,2,2,STEEL);c.px(7,10,R);c.ell(17,9,2,2,STEEL);c.px(17,9,R)
    c.poly([(5,14),(8,14),(6.5,12)],Y);c.px(6,13,K)
    c.ell(5,21,2,2,DG);c.ell(18,21,2,2,DG)
    for (x,y) in((8,2),(11,1),(14,2),(10,3),(16,1)):c.px(x,y,FLY)
    c.outline();return c
def champmarrow():
    # the champion marrow that never stopped growing: an enormous striped green marrow lying on a judging table, with faded rosettes
    # pinned all along it (1987, 1988, ...), a smug face, a split near the end oozing, a curl of withered vine on top like a moustache
    c=C(24,24)
    c.ell(12,13,11,7,MAR);c.shade(cols={MAR})
    for x in(4,8,12,16,20):c.line(x,8,x-1,19,STR)
    c.px(8,11,K);c.px(15,11,K);c.line(9,15,14,15,K);c.px(15,14,K)
    c.line(9,9,10,8,BR);c.line(14,8,15,9,BR)
    c.ell(5,8,2,2,R);c.px(5,8,Y);c.ell(19,9,2,2,'#3b6fd1');c.px(19,9,Y);c.ell(12,6,2,2,R);c.px(12,6,Y)
    c.line(5,10,4,12,R);c.line(19,11,20,13,'#3b6fd1')
    c.line(21,15,22,17,SL);c.px(22,18,SL2)
    c.line(9,4,12,5,LG);c.line(12,5,15,4,LG);c.px(8,3,LG);c.px(16,3,LG)
    c.rect(1,20,22,21,BR);c.line(3,22,3,23,BR);c.line(20,22,20,23,BR)
    c.outline();return c
M27={'rotpumpkin':rotpumpkin(),'fruitflies':fruitflies(),'slurrytank':slurrytank(),'champmarrow':champmarrow()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M27.items()],scale=8,cols=4,path='/tmp/art/mons26.png')
