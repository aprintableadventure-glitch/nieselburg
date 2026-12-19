"""Trade grounds (step 7, stage 3 part 5): The Vault: The Strongroom, behind the vault door of the old savings bank (400-460), on the far grounds map.
A safe-deposit box that bites, a coin sorter that sorts anything, a gold-bar trolley nobody signed out, and the small end boss:
the time lock on the strongroom door, still counting down to a Friday in 2009."""
from px import *
STEEL='#9aa3ad';ST2='#6b737d';DG='#4a4f59';BRS='#c9a53a';BRS2='#8a6a2a';Y='#f2c14e';GOLD='#e8c040';W='#f4efe6';R='#c8323b'
GRN='#5aa845';CU='#b87333';BL='#3b6fd1';PAPER='#e6dcc0'
def depositbox():
    # a safe-deposit box that bites: a long steel drawer standing on end, its lid hinged open like a jaw full of keys for teeth,
    # a brass number plate (0412) for a forehead, two keyholes for eyes, a pearl necklace hanging out like a tongue
    c=C(24,24)
    c.rect(5,9,18,22,STEEL);c.shade(cols={STEEL})
    c.poly([(5,9),(18,9),(20,3),(7,3)],ST2)
    for x in(8,11,14,17):c.line(x,8,x,6,W)
    for x in(7,10,13,16):c.line(x,10,x,12,W)
    c.rect(8,14,15,16,BRS);c.px(9,15,BRS2);c.px(11,15,BRS2);c.px(13,15,BRS2)
    c.px(8,19,K);c.px(8,20,K);c.px(15,19,K);c.px(15,20,K)
    for (x,y) in((10,11),(11,12),(12,13),(13,12),(14,13)):c.px(x,y,W)
    c.rect(4,21,19,22,DG)
    c.outline();return c
def coinsorter():
    # a coin sorter that sorts anything: a squat beige counting machine with a funnel on top spitting coins, buttons and teeth,
    # a green display reading 9999 for a face, coin tubes for legs, one arm made of a paper coin roll
    c=C(24,24)
    c.poly([(7,2),(17,2),(14,6),(10,6)],ST2)
    c.rect(5,6,18,17,PAPER);c.shade(cols={PAPER})
    c.rect(7,8,16,11,'#1d3a24');c.px(8,9,GRN);c.px(10,9,GRN);c.px(12,9,GRN);c.px(14,9,GRN);c.px(9,10,GRN);c.px(13,10,GRN)
    c.rect(7,13,8,14,R);c.rect(10,13,11,14,Y);c.rect(13,13,14,14,BL)
    for x in(6,10,14,18):c.rect(x-1,18,x,22,CU);c.px(x-1,18,GOLD)
    c.rect(19,9,21,15,PAPER);c.line(19,9,21,9,BRS)
    for (x,y) in((9,0),(12,1),(15,0),(4,3),(20,2)):c.px(x,y,GOLD)
    c.px(11,0,W);c.px(18,1,'#c58cf2')
    c.outline();return c
def goldtrolley():
    # the gold-bar trolley nobody signed out: a low steel cart piled with gold bars in a pyramid, a clipboard with an empty signature line
    # taped to the front, rattling castors, two bars on top arranged like grumpy eyebrows over rivet eyes
    c=C(24,24)
    c.rect(2,15,21,18,STEEL);c.shade(cols={STEEL})
    c.line(21,15,23,8,ST2);c.line(23,8,23,10,ST2)
    for (x0,y0,x1) in((3,12,9),(9,12,15),(15,12,20),(6,9,12),(12,9,18),(9,6,15)):c.rect(x0,y0,x1-1,y0+2,GOLD);c.line(x0,y0,x1-1,y0,Y)
    c.px(10,7,K);c.px(13,7,K);c.line(9,5,11,6,BRS2);c.line(13,6,15,5,BRS2)
    c.rect(8,16,13,18,PAPER);c.line(9,17,12,17,K)
    for x in(4,10,16,20):c.ell(x,20,1,1,DG)
    c.outline();return c
def timelock():
    # the time lock on the strongroom door: a round brass-and-steel door dial with three clock faces in a row for eyes and a mouth,
    # the hands stuck at five to five, big spoked handle on top like a crown, bolts round the rim, a date card reading FRI tucked in
    c=C(24,24)
    c.ell(12,13,10,10,STEEL);c.shade(cols={STEEL})
    c.ell(12,13,8,8,ST2)
    for (x,y) in((12,3),(12,23),(2,13),(22,13),(5,6),(19,6),(5,20),(19,20)):c.px(x,y,BRS)
    for cx in(8,16):c.ell(cx,11,2,2,W);c.line(cx,11,cx,9,K);c.line(cx,11,cx-1,12,K)
    c.ell(12,17,3,2,W);c.line(12,17,12,15,K);c.line(12,17,14,17,K)
    c.line(12,2,12,0,BRS2);c.line(8,1,16,1,BRS);c.px(7,1,BRS2);c.px(17,1,BRS2)
    c.rect(17,19,21,22,PAPER);c.px(18,20,R);c.px(19,20,R);c.px(20,20,R)
    c.outline();return c
M28={'depositbox':depositbox(),'coinsorter':coinsorter(),'goldtrolley':goldtrolley(),'timelock':timelock()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M28.items()],scale=8,cols=4,path='/tmp/art/mons27.png')
