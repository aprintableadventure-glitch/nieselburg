"""N8 part 5 (20.12.2026): Uwe Glück of Glück's Grill, the grill house in the block's third unit (24x24, like the other tenants in mons2.py).
White vest under an orange apron, a bald head with a grey fringe, a big moustache and grill tongs in one hand."""
from px import *
from mons2 import person
APRON='#e0782a';TROU='#3a3f47';FRINGE='#9aa3ad';MT='#c9ced6'
def uwe():return person('#f4efe6',TROU,'#2b2f35',hair=FRINGE,bald=True,extra=[lambda c:(c.rect(6,5,7,7,FRINGE),c.rect(16,5,17,7,FRINGE),c.rect(9,12,14,19,APRON),c.rect(8,11,9,12,APRON),c.rect(14,11,15,12,APRON))],
    post=[lambda c:(c.rect(11,8,15,8,'#5a4a3a'),c.line(17,13,21,9,MT),c.line(18,14,22,10,MT))])
M33={'uwe':uwe()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M33.items()],scale=8,cols=4,path='/tmp/mons32.png')
