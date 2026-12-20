"""J1 (18.12.2026): portrait of the Jeweller, Krystal, in the four moods of portraits.py (32x32)."""
from px import *
from portraits import bust,face,make,SK,W,Y
TEAL='#2f8a8a';HAIR='#3a2a3a';SILV='#c9ced6'
def krystal():
    def d():
        c=bust(TEAL);c.ell(16,10,9,7,HAIR);c.rect(7,10,9,20,HAIR);c.rect(23,10,25,20,HAIR);c.ell(16,14,7,7,SK)
        c.line(12,4,10,9,SILV);c.line(13,4,11,9,SILV)  # the silver streak
        c.rect(13,24,19,25,W);c.px(16,27,Y);c.px(15,26,Y);c.px(17,26,Y)  # collar and a brooch
        return c
    def p(c,m):
        face(c,m,brow=HAIR)
        c.ell(20,13,2,2,'#8a8f96');c.rect(19,12,21,14,'#9fd3ff');c.px(19,12,W);c.line(22,13,24,11,'#8a8f96')  # the loupe in her right eye
        c.px(8,16,Y);c.px(8,17,'#7ad1d9');c.px(24,16,Y);c.px(24,17,'#7ad1d9')  # earrings
    return make(d,{SK,HAIR,TEAL},p)
def hedda():
    # N8 part 1 (20.12.2026): Hedda of Second Chance. Grey bun, rose cardigan with buttons, tape measure, glasses on a chain
    ROSE='#c87a8a';GREY='#c9ced6';GL='#8a8f96'
    def d():
        c=bust(ROSE);c.ell(16,4,4,3,GREY);c.ell(16,10,8,5,GREY);c.rect(8,9,9,15,GREY);c.rect(23,9,24,15,GREY);c.ell(16,14,7,7,SK)
        c.line(10,22,8,31,Y);c.line(22,22,24,31,Y)  # the tape measure
        c.px(16,26,W);c.px(16,29,W)  # cardigan buttons
        return c
    def p(c,m):
        face(c,m,brow='#8a8f96')
        for x in(10,18):c.rect(x,12,x+4,12,GL);c.rect(x,15,x+4,15,GL);c.px(x,13,GL);c.px(x,14,GL);c.px(x+4,13,GL);c.px(x+4,14,GL)
        c.line(15,13,17,13,GL);c.line(22,15,25,23,GL)  # glasses and their chain
    return make(d,{SK,GREY,ROSE},p)
def volker():
    # N8 part 2 (20.12.2026): Volker of Spoke & Sons. Flat cycling cap, grey beard, orange overall with a spanner in the pocket, grease on the cheek
    ORG='#e07a2e';GREY='#9aa3ad';CAP='#2b6a8a'
    def d():
        c=bust(ORG);c.ell(16,14,7,7,SK);c.rect(9,4,23,7,CAP);c.rect(20,7,26,8,CAP)
        c.ell(16,20,6,3,GREY);c.rect(10,15,11,19,GREY);c.rect(21,15,22,19,GREY)
        c.rect(8,26,9,31,'#c9ced6');c.px(7,25,'#c9ced6');c.px(10,25,'#c9ced6')  # the spanner in his pocket
        return c
    def p(c,m):
        face(c,m,brow=GREY,mouth=False)
        c.rect(14,19,18,19,K if m!='s' else '#7a2a2a');c.px(22,15,'#3a3f47');c.px(23,16,'#3a3f47')  # mouth in the beard, a grease smudge
    return make(d,{SK,GREY,ORG},p)
def selin():
    # N8 part 3 (20.12.2026): Selin of Display Doctor. Dark hair in a ponytail, a magnifier band on the forehead, white lab coat with "Dr." on the pocket
    COAT='#f4efe6';HAIR='#2a1f2a';TEAL='#2fa3a3'
    def d():
        c=bust(COAT);c.ell(16,10,8,6,HAIR);c.rect(8,10,9,18,HAIR);c.rect(23,10,24,18,HAIR);c.ell(25,16,2,4,HAIR);c.ell(16,14,7,7,SK)
        c.rect(9,7,23,8,TEAL);c.rect(14,5,18,7,'#9fd3ff');c.px(14,5,W)  # magnifier band
        c.rect(13,24,19,25,TEAL);c.rect(20,27,23,28,'#3b6fd1')  # teal collar, "Dr." pocket
        return c
    def p(c,m):
        face(c,m,brow=HAIR)
    return make(d,{SK,HAIR,COAT},p)
def norbert():
    # N8 part 4 (20.12.2026): Norbert of CopyFix. Thin comb-over, thick square glasses, pale blue short-sleeved shirt with a red tie, a pen behind the ear
    SHIRT='#9fc3e6';HAIR='#8a7a6a';TIE='#c8323b';GL='#2b2f35'
    def d():
        c=bust(SHIRT);c.ell(16,14,7,7,SK);c.rect(10,7,22,7,HAIR);c.rect(9,8,10,13,HAIR);c.rect(22,8,23,13,HAIR)
        c.rect(15,23,17,31,TIE);c.rect(14,23,18,24,TIE)  # the tie
        c.line(24,9,26,13,'#3b6fd1')  # a pen behind the ear
        return c
    def p(c,m):
        face(c,m,brow=HAIR)
        for x in(10,18):c.rect(x,11,x+4,11,GL);c.rect(x,15,x+4,15,GL);c.rect(x,12,x,14,GL);c.rect(x+4,12,x+4,14,GL)
        c.line(15,13,17,13,GL)  # thick glasses
    return make(d,{SK,HAIR,SHIRT},p)
def uwe():
    # N8 part 5 (20.12.2026): Uwe Glück of Glück's Grill. Bald with a grey fringe, a big moustache, white vest under an orange apron, a sweat towel on the shoulder
    APRON='#e0782a';FR='#9aa3ad';VEST='#f4efe6'
    def d():
        c=bust(VEST);c.ell(16,14,7,8,SK);c.rect(8,10,10,15,FR);c.rect(22,10,24,15,FR)
        c.poly([(10,24),(22,24),(23,31),(9,31)],APRON);c.rect(12,22,13,24,APRON);c.rect(19,22,20,24,APRON)  # apron and its straps
        c.rect(23,22,27,25,'#c8323b')  # towel on the shoulder
        return c
    def p(c,m):
        face(c,m,brow=FR,mouth=m in 'as')
        c.rect(12,17,20,17,'#5a4a3a');c.px(11,18,'#5a4a3a');c.px(21,18,'#5a4a3a')  # the moustache
    return make(d,{SK,FR,VEST,APRON},p)
CH2={'krystal':krystal,'hedda':hedda,'volker':volker,'selin':selin,'norbert':norbert,'uwe':uwe}
P2={}
for n,f in CH2.items():
    for m,c in f().items():P2[f'p_{n}_{m}']=c
if __name__=='__main__':
    sheet([(n,c.export()) for n,c in P2.items()],scale=6,cols=4,path='/tmp/portraits2.png')
