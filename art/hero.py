from px import *
SKIN='#e8b48c';HAIR='#6b3f22';TOP='#d7ded9';TROU='#4a5a7a';SHOE='#3a3f47';BELT='#5b3d22'
HEAD='#3b6fd1';MAIN='#8c5a34';OFF='#7d858f';NECK='#e0c030'
MT='#c9ced6';MD='#7d838d';WH='#f4efe6';RD='#c8323b';YL='#f2c14e';GR='#5aa845'
SLOTC={'B':TOP,'L':TROU,'F':SHOE,'C':HEAD,'W':MAIN,'O':OFF,'Q':NECK,'y':BELT}
DK={'B':'1','L':'2','F':'3','C':'4','W':'5','O':'6','Q':'7','y':'8'}
FIX={'s':SKIN,'S':dark(SKIN),'h':HAIR,'H':dark(HAIR),'j':light(HAIR,.22),'t':light(SKIN,.22),'m':MT,'n':MD,'w':WH,'r':RD,'Y':YL,'g':GR,'G':dark(GR),'u':dark(MT),'v':dark(MD)}
for L,c in SLOTC.items():FIX[L]=c;FIX[DK[L]]=dark(c)
def base(c,hair=True):
    c.rect(9,17,15,18,TROU);c.rect(9,18,11,21,TROU);c.rect(13,18,15,21,TROU)
    c.rect(8,21,11,22,SHOE);c.rect(13,21,16,22,SHOE)
    c.rect(8,11,15,16,TOP);c.rect(9,17,15,17,BELT)
    c.rect(6,12,7,15,TOP);c.rect(6,16,7,16,SKIN);c.rect(16,12,17,15,TOP);c.rect(16,16,17,16,SKIN)
    c.rect(11,10,13,10,SKIN);c.ell(12,6,5,4,SKIN)
    if hair:c.ell(11,3,5,2,HAIR);c.rect(7,4,9,7,HAIR);c.rect(10,4,15,4,HAIR);c.px(16,4,HAIR)
def face(c):
    c.rect(13,6,13,7,K);c.rect(16,6,16,7,K);c.px(15,9,dark(SKIN))
def finish(c,keep=()):
    c.shade(cols={SKIN,HAIR},lit=True)
    c.shade(cols=set(SLOTC.values())|{MT,MD,GR},lit=False)
    face(c);[f(c) for f in keep];c.outline()
def hero(*ov,hair=True,post=()):
    c=C(24,24);base(c,hair)
    for f in ov:f(c)
    finish(c,post);return c
if __name__=='__main__':
    sheet([('hero',hero().export(FIX))],scale=10,cols=1,path='/tmp/hero.png')
