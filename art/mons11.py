"""V3 Hafenost (R1 part 6): the fourth areas against the beaten faction (400-440), where the end bosses wait.
Union Hall, Branch 7: the union's meeting hall, for heroes who work for management now.
The Dark Store: management's fully automated warehouse with the lights off, for heroes who stand with the union."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';ICE='#9fd3ff';GR='#5fb86c'
def chairstack():
    # a stack of folding chairs marching as one: four grey chairs nested together, little legs, two eyes in the top backrest
    c=C(24,24)
    for i in range(4):
        y=3+i*4;c.rect(5,y,17,y+2,G);c.line(5,y+3,5,y+4,DG);c.line(17,y+3,17,y+4,DG)
    c.shade(cols={G})
    c.rect(7,4,15,5,'#7d838d');c.px(9,4,K);c.px(13,4,K)
    c.line(5,19,3,23,DG);c.line(17,19,19,23,DG);c.line(8,19,7,23,DG);c.line(14,19,15,23,DG)
    c.outline();return c
def megaphone():
    # a megaphone with a mandate: a red loudhailer on two short legs, angry little eyes on the handle, sound waves
    c=C(24,24);c.poly([(4,8),(14,4),(14,16),(4,12)],R);c.ell(15,10,2,6,'#f4efe6');c.shade(cols={R})
    c.rect(1,8,4,12,DG);c.rect(7,12,9,16,'#2b2f35');c.px(7,9,K);c.px(10,8,K)
    for (x,y) in((18,6),(19,8),(19,12),(18,14)):c.px(x,y,Y)
    c.line(21,5,21,15,Y)
    c.line(6,17,5,22,DG);c.line(11,15,12,22,DG);c.rect(4,22,6,23,DG);c.rect(11,22,13,23,DG)
    c.outline();return c
def duplicator():
    # a spirit duplicator printing leaflets: a squat drum machine with a crank, purple leaflets flying, glowing hot underneath
    c=C(24,24);c.rect(3,10,19,20,'#5a5f6b');c.shade(cols={'#5a5f6b'});c.ell(11,10,7,3,'#7d838d')
    c.line(19,12,22,9,DG);c.ell(22,8,1,1,R)
    for (x,y) in((4,2),(10,0),(15,3)):c.rect(x,y,x+3,y+3,W);c.line(x+1,y+1,x+2,y+1,'#7a2a8a');c.line(x+1,y+2,x+2,y+2,'#7a2a8a')
    c.rect(5,20,17,22,'#e8643a');c.line(6,21,16,21,Y)
    c.px(7,14,K);c.px(15,14,K);c.line(9,17,13,17,K)
    c.outline();return c
def faxmachine():
    # the branch secretary's fax machine: a beige box with a handset, a long curling fax pouring out, sparks crackling
    c=C(24,24);c.rect(3,10,19,19,'#d9c9a0');c.shade(cols={'#d9c9a0'});c.rect(4,7,12,9,'#2b2f35');c.ell(4,8,1,2,'#2b2f35');c.ell(12,8,1,2,'#2b2f35')
    c.rect(14,12,18,14,'#2f8a4a')
    for x in range(5,12,2):c.px(x,13,DG);c.px(x,15,DG)
    c.line(9,19,9,22,W);c.line(10,19,12,23,W);c.line(11,22,16,23,W)
    for (x,y) in((1,3),(3,1),(19,4),(21,6),(22,2),(17,1)):c.px(x,y,ICE)
    c.px(15,17,K);c.px(18,17,K)
    c.outline();return c
def gridshuttle():
    # a grid shuttle on a bonus scheme: a flat low robot with a crate on its back, wheels, one red sensor eye, speed lines
    c=C(24,24);c.rect(5,13,20,19,'#e08a2a');c.shade(cols={'#e08a2a'});c.rect(8,6,17,12,'#b07a3a');c.line(8,9,17,9,'#8a5a34')
    c.ell(7,20,2,2,'#2b2f35');c.ell(18,20,2,2,'#2b2f35');c.px(7,20,G);c.px(18,20,G)
    c.rect(17,14,19,15,'#2b2f35');c.px(18,14,R)
    for y in(10,14,17):c.line(0,y,3,y,'#d7ded9')
    c.outline();return c
def shelftower():
    # a shelf tower that walks itself: a tall blue rack full of boxes, stomping on four little robot feet
    c=C(24,24);c.rect(5,1,18,19,BL);c.shade(cols={BL})
    for y in(5,10,15):c.line(5,y,18,y,'#2b3440')
    for (x,y,col) in((7,2,'#b07a3a'),(12,2,'#d9c9a0'),(7,7,'#d9c9a0'),(13,7,'#b07a3a'),(8,12,'#b07a3a'),(13,12,'#b07a3a'),(7,16,'#d9c9a0')):c.rect(x,y,x+3,y+2,col)
    c.px(10,3,K);c.px(14,3,K)
    for x in(6,10,13,17):c.rect(x-1,20,x,23,'#2b2f35')
    c.outline();return c
def blastfreezer():
    # a blast freezer left open: a white chest freezer, lid gaping like a mouth, icy breath pouring out, frost on the sides
    c=C(24,24);c.rect(3,12,20,21,'#e8eef0');c.shade(cols={'#e8eef0'});c.poly([(3,11),(20,11),(18,4),(5,4)],'#d7ded9')
    c.rect(5,10,18,12,'#2b3440')
    for x in range(6,18,3):c.px(x,10,W)
    c.px(8,7,K);c.px(15,7,K)
    for (x,y) in((1,9),(2,6),(21,8),(22,5),(0,3),(23,2),(4,15),(19,17)):c.px(x,y,ICE)
    c.rect(4,21,6,23,DG);c.rect(17,21,19,23,DG)
    c.outline();return c
def digitaltwin():
    # the digital twin of you: a wireframe copy of a worker in glowing blue, a lightning crackle, a tiny rating above the head
    c=C(24,24);col='#6fb7ff'
    c.ell(11,5,3,3,None);c.ell(11,5,3,3,col)
    c.rect(7,9,15,17,col);c.rect(5,10,6,15,col);c.rect(16,10,17,15,col);c.rect(8,18,10,23,col);c.rect(12,18,14,23,col)
    for y in range(10,17,2):c.line(8,y,14,y,'#3b6fd1')
    c.px(10,5,W);c.px(12,5,W)
    for x in(9,11,13):c.px(x,0,Y)
    for (x,y) in((2,3),(3,1),(20,4),(21,2),(19,19),(3,20)):c.px(x,y,ICE)
    c.outline();return c
M12={'chairstack':chairstack(),'megaphone':megaphone(),'duplicator':duplicator(),'faxmachine':faxmachine(),'gridshuttle':gridshuttle(),'shelftower':shelftower(),'blastfreezer':blastfreezer(),'digitaltwin':digitaltwin()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M12.items()],scale=8,cols=4,path='/tmp/mons11.png')
