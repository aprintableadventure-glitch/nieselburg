"""N8 part 3 (20.12.2026): Selin of Display Doctor, the screen repair shop on the block's ground floor (24x24, like the other tenants in mons2.py).
White lab coat with a teal collar, dark hair with a magnifier band on the forehead, a screwdriver in the coat pocket."""
from px import *
from mons2 import person
COAT='#f4efe6';TEAL='#2fa3a3';HAIR='#2a1f2a';NAVY='#2b3a55';MT='#c9ced6'
def selin():return person(COAT,NAVY,'#3a3f47',hair=HAIR,extra=[lambda c:(c.rect(8,3,16,3,TEAL),c.rect(11,2,13,3,'#9fd3ff'),c.rect(11,12,14,12,TEAL))],
    post=[lambda c:(c.rect(14,14,14,17,MT),c.px(14,13,'#c8323b'))])
M31={'selin':selin()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M31.items()],scale=8,cols=4,path='/tmp/mons30.png')
