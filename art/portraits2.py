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
CH2={'krystal':krystal}
P2={}
for n,f in CH2.items():
    for m,c in f().items():P2[f'p_{n}_{m}']=c
if __name__=='__main__':
    sheet([(n,c.export()) for n,c in P2.items()],scale=6,cols=4,path='/tmp/portraits2.png')
