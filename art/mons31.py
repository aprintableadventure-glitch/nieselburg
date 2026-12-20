"""N8 part 4 (20.12.2026): Norbert of CopyFix, the copy shop in the block's third unit (24x24, like the other tenants in mons2.py).
Pale blue short-sleeved shirt with a red tie, a thin comb-over, thick glasses and a stack of paper under the arm."""
from px import *
from mons2 import person
SHIRT='#9fc3e6';NAVY='#3a3f47';TIE='#c8323b';HAIR='#8a7a6a';PAPER='#f4efe6'
def norbert():return person(SHIRT,NAVY,'#2b2f35',hair=HAIR,extra=[lambda c:(c.rect(9,2,15,2,HAIR),c.rect(11,12,12,17,TIE))],
    post=[lambda c:(c.rect(12,6,14,6,K),c.rect(15,6,17,6,K),c.rect(16,13,19,17,PAPER),c.line(16,15,19,15,'#c9ced6'))])
M32={'norbert':norbert()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M32.items()],scale=8,cols=4,path='/tmp/mons31.png')
