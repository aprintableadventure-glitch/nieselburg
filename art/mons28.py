"""N8 part 1 (20.12.2026): Hedda of Second Chance, the second-hand shop on the block's ground floor (24x24, like the other tenants in mons2.py).
Grey bun, dusty-rose cardigan, a yellow tape measure round her neck and reading glasses on a chain."""
from px import *
from mons2 import person
ROSE='#c87a8a';PLUM='#5a4c6b';GREY='#c9ced6';Y='#f2c14e';W='#f4efe6'
def hedda():return person(ROSE,PLUM,'#3a3f47',hair=GREY,extra=[lambda c:(c.ell(12,1,3,2,GREY),c.rect(8,12,8,17,Y),c.rect(15,12,15,17,Y))],
    post=[lambda c:(c.px(11,14,W),c.px(11,16,W))])
M29={'hedda':hedda()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M29.items()],scale=8,cols=4,path='/tmp/mons28.png')
