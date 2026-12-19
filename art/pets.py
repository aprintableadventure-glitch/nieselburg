"""Pets, 24x24, facing right (they walk beside the hero). The three cats are placeholders until we know how the real ones look."""
from px import *
W='#f4efe6';R='#c8323b';Y='#f2c14e';PK='#e8a0a8'
def cat(body,belly=None,stripe=None,eye='#f2c14e',big=False):
    c=C(24,24);b=body
    c.ell(10,16,7 if big else 6,4,b);c.ell(17,11,4,4,b);c.poly([(14,8),(15,4),(17,8)],b);c.poly([(18,8),(20,4),(21,9)],b)
    for x in(6,9,13,15):c.rect(x,18,x+1,21,b)
    c.line(4,15,2,9,b);c.line(3,15,1,9,b)
    if belly:c.ell(11,18,4,1,belly);c.ell(18,13,2,1,belly)
    if stripe:[c.line(x,13,x+1,16,stripe) for x in(7,10,13)];c.line(16,8,17,10,stripe)
    c.shade(cols={b},lit=True);c.px(16,10,eye);c.px(19,10,eye);c.px(16,10,eye);c.px(18,12,PK);c.px(15,7,PK);c.px(20,7,PK);c.outline();return c
def bunny():
    c=C(24,24);b='#a8aeb6';sp='#6b7280';c.ell(10,16,6,5,b);c.ell(16,12,4,4,b);c.rect(14,2,15,9,b);c.rect(17,3,18,9,b);c.px(14,4,PK);c.px(17,5,PK);c.ell(4,14,2,2,'#e9ecef')
    c.rect(8,20,10,21,b);c.rect(14,19,16,21,b);c.shade(cols={b},lit=True)
    for x,y in((7,14),(8,15),(11,13),(12,14),(6,18),(10,18),(11,19),(16,10),(15,11),(14,4),(17,6)):c.px(x,y,sp)
    c.ell(9,16,1,1,sp);c.outline();c.rect(17,10,18,11,K);c.px(17,10,W);c.px(20,13,PK);return c
def chris():
    c=C(24,24);b='#23262d';c.ell(11,14,6,5,b);c.ell(16,9,3,3,b);c.rect(15,4,17,6,R);c.px(14,5,R);c.rect(19,9,20,10,Y);c.rect(17,12,18,13,R)
    c.poly([(5,10),(3,6),(7,9)],'#1e4a3a');c.px(4,7,'#2f6b4a');c.ell(9,14,3,2,'#2f3640');c.line(10,19,10,22,Y);c.line(13,19,13,22,Y);c.line(9,22,11,22,Y);c.line(12,22,14,22,Y)
    c.shade(cols={b},lit=True);c.px(17,8,Y);c.outline();return c
def vilma():
    c=C(24,24);b='#c8955a';tan='#e6c79a';c.ell(10,15,8,3,b);c.ell(19,11,3,3,b);c.rect(21,11,23,13,tan);c.px(23,12,K);c.poly([(16,9),(15,15),(18,12)],'#8a5a32')
    for x in(4,6,14,16):c.rect(x,17,x+1,20,b);c.rect(x,19,x+1,20,tan)
    c.line(2,13,0,10,b);c.rect(7,12,12,13,R);c.px(10,14,Y);c.ell(12,17,3,1,tan)
    c.shade(cols={b},lit=True);c.px(19,10,'#e9e3c8');c.px(19,9,tan);c.px(20,9,tan);c.outline();return c
def phrodo():
    c=C(24,24);g='#2f9a4a';c.ell(12,11,4,6,g);c.ell(14,6,3,3,g);c.poly([(16,5),(19,7),(16,9)],'#e9e3c8');c.px(18,8,K)
    c.poly([(9,16),(6,23),(11,17)],R);c.poly([(11,17),(10,23),(13,17)],'#3b6fd1');c.ell(10,11,2,4,'#f2c14e');c.line(11,17,11,19,'#7d838d');c.line(13,17,13,19,'#7d838d')
    c.shade(cols={g},lit=True);c.px(14,5,W);c.px(15,5,K);c.outline();return c
def kipper():
    """Admiral Kipper, grey heron (fishing): long legs, S-neck, dagger beak"""
    c=C(24,24);g='#9aa3ad';dg='#5a5f6b';w='#e9ecef'
    c.ell(9,11,5,3,g);c.poly([(4,10),(0,13),(5,13)],dg);c.ell(8,10,3,1,dg)
    c.line(13,10,15,7,w);c.line(14,10,16,7,w);c.line(15,7,14,4,w);c.line(16,7,15,4,w);c.ell(15,3,2,2,w)
    c.line(17,3,22,4,Y);c.line(17,4,21,4,'#c99a2e');c.line(14,2,11,1,K)
    c.line(8,14,8,22,'#c99a2e');c.line(11,14,11,22,'#c99a2e');c.line(6,22,9,22,'#c99a2e');c.line(10,22,13,22,'#c99a2e')
    c.shade(cols={g},lit=True);c.px(15,3,K);c.outline();return c
def meatball():
    """Meatball, pug (cooking): round fawn body, black mask, curly tail"""
    c=C(24,24);b='#e0b878';m='#2b2420'
    c.ell(10,15,7,4,b);c.ell(18,12,4,4,b);c.ell(20,13,2,2,m);c.px(22,13,K)
    c.poly([(15,8),(14,11),(17,10)],m);c.poly([(19,8),(21,11),(22,9)],m)
    for x in(5,8,13,15):c.rect(x,18,x+1,21,b)
    c.ell(4,11,2,2,b);c.px(4,11,dark(b))
    c.rect(9,11,14,12,R);c.px(12,13,Y)
    c.shade(cols={b},lit=True);c.px(17,11,'#f4efe6');c.px(18,11,K);c.outline();return c
def slugsworth():
    """Sir Slugsworth, garden snail (gardening): spiral shell, long body, eye stalks"""
    c=C(24,24);sh='#b0703a';sp='#7a4422';bd='#b8c48a'
    c.ell(3+9,20,10,2,bd);c.rect(2,19,22,21,bd)
    c.ell(10,13,6,6,sh)
    c.ell(10,13,4,4,sp);c.ell(10,13,3,3,sh);c.ell(11,13,1,1,sp)
    c.line(19,18,20,12,bd);c.line(21,18,23,13,bd);c.px(20,11,K);c.px(23,12,K)
    c.rect(7,7,13,7,'#2b2420');c.rect(8,3,12,6,'#2b2420');c.rect(8,6,12,6,R)
    c.shade(cols={sh,bd},lit=True);c.outline();return c
def barry():
    """Binbag Barry, urban fox (scavenging): orange coat, white chest, bushy tail, a crisp packet"""
    c=C(24,24);o='#d9732e';w='#f4efe6'
    c.ell(10,15,7,4,o);c.ell(18,11,3,3,o);c.poly([(19,12),(23,13),(19,14)],o);c.px(23,13,K)
    c.poly([(16,9),(16,5),(18,8)],o);c.poly([(19,8),(21,5),(21,9)],o);c.px(17,7,K);c.px(20,7,K)
    c.ell(18,13,2,1,w);c.ell(12,18,4,1,w)
    for x in(5,8,13,16):c.rect(x,18,x+1,21,o);c.rect(x,21,x+1,21,K)
    c.ell(3,12,3,4,o);c.ell(2,9,2,2,w)
    c.rect(20,15,22,18,'#3b6fd1');c.px(21,16,Y)
    c.shade(cols={o},lit=True);c.px(19,10,K);c.outline();return c
def glint():
    """Glint, magpie (jewelcraft): black and white with a blue-green sheen, long tail, a ring in the beak"""
    c=C(24,24);bk='#23262d';w='#f4efe6';bl='#2a6f8f'
    c.ell(12,12,5,4,bk);c.ell(17,8,3,3,bk);c.poly([(19,8),(23,9),(19,10)],'#41454d')
    c.ell(12,13,3,2,w);c.ell(10,11,3,2,bl);c.poly([(7,12),(0,17),(1,19),(8,14)],bl);c.line(1,18,7,13,bk)
    c.line(11,16,11,20,'#7d838d');c.line(14,16,14,20,'#7d838d');c.line(10,20,12,20,'#7d838d');c.line(13,20,15,20,'#7d838d')
    c.ell(22,11,1,1,Y);c.px(22,11,None) if False else None
    c.shade(cols={bk,bl},lit=True);c.px(17,7,w);c.px(18,7,K);c.outline();c.px(22,11,'#9fe870');return c
P={'pet_bunny':bunny(),'pet_chris':chris(),'pet_shinken':cat('#7d838d','#c9ced6'),'pet_luminol':cat('#9aa3ad','#d7ded9','#7d838d',eye='#9fe870'),'pet_purli':cat('#6b5a48','#8a7a66','#2b2420',big=True),'pet_vilma':vilma(),'pet_phrodo':phrodo(),'pet_kipper':kipper(),'pet_meatball':meatball(),'pet_slugsworth':slugsworth(),'pet_barry':barry(),'pet_glint':glint()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in P.items()],scale=6,cols=6,path='/tmp/pets.png')
