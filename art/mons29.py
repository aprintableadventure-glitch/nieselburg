"""N8 part 2 (20.12.2026): Volker of Spoke & Sons, the bike workshop on the block's ground floor (24x24, like the other tenants in mons2.py).
Orange work overall, a flat cycling cap with a short peak, a grey beard and a spanner in the chest pocket."""
from px import *
from mons2 import person
ORG='#e07a2e';NAVY='#2b3a55';GREY='#9aa3ad';CAP='#2b6a8a';MT='#c9ced6'
def volker():return person(ORG,NAVY,'#3a3f47',hair=GREY,extra=[lambda c:(c.rect(7,1,17,3,CAP),c.rect(15,3,19,4,CAP),c.rect(9,9,15,11,GREY))],
    post=[lambda c:(c.rect(9,14,9,17,MT),c.px(9,13,MT),c.px(10,13,MT))])
M30={'volker':volker()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M30.items()],scale=8,cols=4,path='/tmp/mons29.png')
