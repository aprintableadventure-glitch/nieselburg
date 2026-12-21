"""V3 Stadtalt (R2 part 2, 21.12.2026): the two faction areas and their leaders (24x24, Classic look).
Old Town Museum Courtyard (Heritage Society): exhibits that left their cases. Key Box Alley (Holiday Let Syndicate): holiday-let things
that check themselves in. Leaders: Chairwoman Adelheid and Superhost Jonas."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';GOLD='#c49a22';GRN='#2e7a3e';PUR='#8a5aa8'
def audioguide():
    # a museum audio guide handset with a lanyard, a big number pad and a speaker grille that never stops talking
    c=C(24,24);col='#474d58';c.rect(7,3,16,21,col);c.shade(cols={col})
    c.rect(9,5,14,9,'#9fd3ff');c.px(10,6,K);c.px(13,6,K);c.line(10,8,13,8,K)
    for y in(11,14,17):
        for x in(9,11,13):c.px(x,y,W)
    c.line(16,4,21,1,GRN);c.line(7,4,3,1,GRN)
    for x,y in((19,8),(21,10),(20,13)):c.px(x,y,Y)  # sound waves
    c.outline();return c
def loanarmour():
    # an empty suit of armour with a museum loan label on its foot and a halberd it is not allowed to use
    c=C(24,24);c.ell(11,5,4,4,STEEL);c.rect(8,4,14,5,dark(STEEL,.6));c.px(10,5,Y);c.px(13,5,Y)
    c.rect(6,10,16,17,STEEL);c.rect(4,10,5,16,STEEL);c.rect(17,10,18,15,STEEL);c.shade(cols={STEEL})
    c.line(11,10,11,17,dark(STEEL,.7));c.rect(7,18,10,22,STEEL);c.rect(12,18,15,22,STEEL)
    c.line(20,2,20,22,'#8a6142');c.poly([(18,3),(22,1),(22,6)],'#c9ced6');c.rect(12,21,15,22,W)
    c.outline();return c
def gaslamp():
    # an old gas street lamp on an iron post, the flame inside burning far too hot, a blue preservation plaque on the post
    c=C(24,24);c.rect(11,10,12,22,'#34373c');c.rect(8,21,15,22,'#34373c')
    c.poly([(7,3),(16,3),(14,10),(9,10)],'#34373c');c.rect(9,4,14,9,'#faea9c');c.ell(11,7,1,2,'#f09440')
    c.px(10,6,K);c.px(13,6,K);c.line(10,8,13,8,R)
    c.rect(10,0,13,2,'#34373c');c.rect(12,13,15,16,'#3b6fd1');c.px(13,14,W)
    for x,y in((5,2),(18,2),(6,6),(17,7)):c.px(x,y,'#f09440')
    c.outline();return c
def charter():
    # the town charter of 1245: a long parchment scroll with a heavy red wax seal, unrolled like a tongue, cold to the touch
    c=C(24,24);P='#e8d4a0';c.rect(5,4,18,19,P);c.rect(4,2,19,4,'#b58a62');c.rect(4,19,19,21,'#b58a62');c.shade(cols={P})
    for y in(7,9,11):c.line(7,y,16,y,'#8a6142')
    c.px(9,13,K);c.px(14,13,K);c.line(9,15,14,15,K)
    c.ell(11,19,3,3,R);c.px(11,19,dark(R,.7));c.line(11,22,10,23,R);c.line(12,22,13,23,R)
    c.px(2,8,'#9fd3ff');c.px(21,10,'#9fd3ff');c.px(1,12,'#bdf2e6')
    c.outline();return c
def keybox():
    # a grey key box with a number dial that blinks green when it likes you and red when it does not, a key dangling like a tongue
    c=C(24,24);col='#6c7380';c.rect(5,4,18,19,col);c.shade(cols={col})
    c.rect(7,6,16,9,'#1b1b22');c.px(9,7,'#52a84a');c.px(14,7,R)
    for y in(11,13,15):
        for x in(8,11,14):c.px(x,y,W)
    c.rect(10,17,13,18,'#2b2f36');c.line(11,19,11,22,Y);c.rect(10,22,13,23,Y)
    c.outline();return c
def wheelcase():
    # a hard-shell wheelie case racing over the cobbles, handle up, airline stickers, two small furious eyes
    c=C(24,24);col='#2c4ba6';c.rect(5,8,18,20,col);c.shade(cols={col})
    for x in(8,12,16):c.line(x,9,x,19,dark(col,.75))
    c.rect(10,2,13,3,'#34373c');c.line(10,3,10,8,'#34373c');c.line(13,3,13,8,'#34373c')
    c.rect(6,10,9,12,Y);c.rect(14,15,17,17,R);c.rect(9,13,11,14,W);c.px(10,14,K);c.rect(13,12,15,13,W);c.px(14,13,K);c.line(9,12,11,13,K)
    c.ell(7,21,1,1,K);c.ell(16,21,1,1,K);c.px(2,21,'#a99b8b');c.px(3,19,'#a99b8b')
    c.outline();return c
def checkintab():
    # a self check-in tablet on a little stand, a smiley on the screen that is not smiling, a fingerprint pad
    c=C(24,24);c.rect(3,3,20,16,'#2b2f36');c.rect(5,5,18,14,'#a8d6ff');c.px(9,8,K);c.px(14,8,K);c.line(9,12,14,11,K)
    c.rect(10,16,13,20,'#9aa3ad');c.rect(6,20,17,22,'#9aa3ad');c.ell(19,19,2,2,'#52a84a')
    for x,y in((1,2),(22,4),(0,9)):c.px(x,y,Y)
    c.outline();return c
def fakereview():
    # a five-star review card floating on its own: five gold stars, a speech bubble tail and a glassy, cold smile
    c=C(24,24);c.rect(3,5,20,17,W);c.poly([(6,17),(9,17),(5,21)],W);c.shade(cols={W})
    for x in(5,8,11,14,17):c.px(x,7,Y);c.px(x+1,7,Y);c.px(x,8,Y)
    c.px(8,11,'#3b6fd1');c.px(15,11,'#3b6fd1');c.line(9,14,14,14,K);c.px(8,13,K);c.px(15,13,K)
    c.px(1,3,'#9fd3ff');c.px(22,2,'#9fd3ff');c.px(21,20,'#bdf2e6')
    c.outline();return c
def adelheid():
    # Chairwoman Adelheid: small old lady, white perm, green twinset with pearls, a clipboard and a measuring tape for windows
    c=C(24,24);skin='#e8c4a0';c.ell(12,6,3,3,skin);c.ell(12,3,4,2,'#f4efe6');c.px(11,6,K);c.px(13,6,K);c.px(12,8,R)
    c.rect(7,10,16,19,GRN);c.line(9,10,14,10,W);c.shade(cols={GRN})
    c.rect(5,11,6,17,GRN);c.rect(17,11,18,14,GRN);c.rect(17,12,21,17,'#c9a070');c.line(18,13,20,13,K);c.line(18,15,20,15,K)
    c.rect(8,20,11,22,'#5e3f28');c.rect(13,20,16,22,'#5e3f28');c.line(4,17,4,22,Y)
    c.outline();return c
def jonas():
    # Superhost Jonas: young man in a quilted purple gilet over a white tee, sunglasses in his hair, a phone held up and a bag of key boxes
    c=C(24,24);skin='#e8c4a0';c.ell(12,6,3,3,skin);c.rect(9,2,15,3,'#6e4a24');c.rect(10,3,14,3,'#1b1b22');c.px(11,6,K);c.px(13,6,K);c.line(11,8,13,8,W)
    c.rect(7,10,16,19,W);c.rect(7,10,10,19,PUR);c.rect(13,10,16,19,PUR);c.shade(cols={PUR},lit=False)
    c.rect(5,11,6,16,W);c.rect(17,8,18,13,W);c.rect(17,4,21,9,'#2b2f35');c.rect(18,5,20,8,'#6fb7ff')
    c.rect(3,16,6,20,'#6c7380');c.px(4,17,'#52a84a')
    c.rect(8,20,11,22,'#3b6fd1');c.rect(13,20,16,22,'#3b6fd1')
    c.outline();return c
M35={'audioguide':audioguide(),'loanarmour':loanarmour(),'gaslamp':gaslamp(),'charter':charter(),'keybox':keybox(),'wheelcase':wheelcase(),
     'checkintab':checkintab(),'fakereview':fakereview(),'adelheid':adelheid(),'jonas':jonas()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M35.items()],scale=8,cols=5,path='/tmp/mons34.png')
