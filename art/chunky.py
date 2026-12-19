"""Style test (19.12.2026): big chunky figures, 64x96, for the hero, Dale, Sharon and Mrs Birzer.
Big heads, clear dark outlines, cel shading with a light from the top left and darker lines between colour areas.
Own figures after the existing portraits (portraits.py): Dale grey vest and comb-over, Sharon pink top and big hair,
Mrs Birzer platinum bob, plum blazer, pearls. Run: python3 art/chunky.py  -> /tmp/chunky.png and /tmp/chunky.json"""
import json,re
from px import C,K,dark,light,hx,hs,sheet
W,H=64,96
SK='#f0bf93';SK2='#c98d62';EYE='#1b1b22';WH='#fbf7ee';R='#d8343f';Y='#f4c430'

def shade3(c,lit=True):
    """cel shading: 2 px shadow on the right/bottom of every colour area, 1 px light on its top/left,
    a darker line where two colour areas meet, then the black outline around the figure"""
    g=c.g;out=[r[:] for r in g]
    def same(x,y,col):return 0<=x<c.w and 0<=y<c.h and g[y][x]==col
    for y in range(c.h):
        for x in range(c.w):
            col=g[y][x]
            if col is None or col in(K,EYE,WH) or col in c.noshade:continue
            if not same(x+1,y,col) or not same(x,y+1,col):
                nb=[g[y+dy][x+dx] for dx,dy in((1,0),(0,1)) if 0<=x+dx<c.w and 0<=y+dy<c.h]
                # line between two areas: darken the lighter one
                out[y][x]=dark(col,.62) if any(n is None for n in nb) else dark(col,.7)
            elif not same(x+2,y,col) or not same(x,y+2,col):out[y][x]=dark(col,.84)
            elif lit and (not same(x-1,y,col) or not same(x,y-1,col)):out[y][x]=light(col,.28)
    c.g=out
    c.outline(K)

def eyes(c,y=27,x1=25,x2=37,look=0,lash=False,glasses=False):
    for x in(x1,x2):
        c.rect(x+look,y,x+2+look,y+4,EYE);c.px(x+look,y,WH);c.px(x+1+look,y,WH)
        if lash:c.px(x-1+look,y,EYE);c.px(x+3+look,y-1,EYE)
    if glasses:
        for x in(x1,x2):
            c.rect(x-2,y-2,x+4,y-2,K);c.rect(x-2,y+6,x+4,y+6,K);c.rect(x-2,y-2,x-2,y+6,K);c.rect(x+4,y-2,x+4,y+6,K)
        c.rect(x1+5,y,x2-3,y,K)

def head(c,skin=SK,cx=32,cy=25,rx=15,ry=15):
    c.ell(cx,cy,rx,ry,skin)
    c.ell(cx-rx,cy+3,2,3,skin);c.ell(cx+rx,cy+3,2,3,skin)  # ears
def nose(c,x=31,y=33,skin=SK):c.rect(x,y,x+2,y,dark(skin,.8));c.noshade.add(dark(skin,.8))
def hand(c,x,y,skin=SK):c.ell(x,y,3,3,skin)

# ---------------- the hero: janitor overalls over a white tee, messy brown hair, plunger ----------------
def hero():
    c=C(W,H);HA='#7a4526';TEE='#eef0ea';OV='#3e6fc4';SH='#e2533f';SO='#f1efe6';WOOD='#c08a4e';CUP='#c83a3a'
    # legs and shoes
    c.rect(21,64,30,86,OV);c.rect(34,64,43,86,OV);c.rect(21,64,43,70,OV)
    c.rect(18,86,31,92,SH);c.rect(33,86,46,92,SH);c.rect(18,91,31,92,SO);c.rect(33,91,46,92,SO)
    c.rect(20,85,30,86,dark(OV,.8))
    c.rect(34,85,43,86,dark(OV,.8))
    # body: tee, bib of the overalls, straps
    c.rect(19,42,45,66,TEE);c.rect(23,48,41,66,OV);c.rect(23,42,26,48,OV);c.rect(38,42,41,48,OV)
    c.rect(28,52,36,57,dark(OV,.85));c.px(24,48,Y);c.px(40,48,Y)
    # arms (short sleeves) and hands; the right hand holds a plunger
    c.rect(13,43,19,51,TEE);c.rect(14,51,18,62,SK);hand(c,16,64)
    c.rect(45,43,51,51,TEE);c.rect(46,51,50,60,SK);hand(c,49,62)
    c.rect(53,30,55,70,WOOD);c.ell(54,74,6,4,CUP);c.rect(48,74,60,78,CUP);c.rect(51,60,56,64,SK)
    # head and hair
    c.rect(29,38,35,42,SK);head(c)
    c.ell(32,15,16,8,HA);c.rect(16,14,20,26,HA);c.rect(44,14,48,24,HA)
    for x,y in((18,9),(24,6),(31,5),(38,6),(45,10),(21,7),(42,8)):c.ell(x,y,3,3,HA)
    c.poly([(20,18),(34,16),(28,24)],HA);c.poly([(34,16),(46,17),(42,22)],HA)
    shade3(c)
    eyes(c,y=27,x1=24,x2=37);nose(c)
    c.rect(29,35,35,35,K);c.px(28,34,K);c.px(36,34,K)                       # a small grin
    c.rect(22,25,25,25,dark(HA,.7));c.rect(37,25,40,25,dark(HA,.7))         # brows
    c.px(21,32,'#f29a8c');c.px(43,32,'#f29a8c')
    return c

# ---------------- Dale Pruitt: big belly in a grey vest, comb-over, stubble, slippers, TV remote and a can ----------------
def dale():
    c=C(W,H);HA='#6b5a48';VE='#a9b1ba';TR='#5c4f3d';SL='#8e6c4a';CAN='#d9473a'
    c.rect(19,70,30,86,TR);c.rect(34,70,45,86,TR)
    c.rect(15,86,31,92,SL);c.rect(33,86,49,92,SL);c.rect(15,86,31,87,light(SL,.3));c.rect(33,86,49,87,light(SL,.3))
    # belly
    c.ell(32,58,20,16,VE);c.rect(16,44,48,56,VE);c.ell(32,44,6,3,SK);c.rect(20,70,44,72,'#3b3b3b')
    c.rect(31,66,33,66,dark(VE,.75));c.noshade.add(dark(VE,.75))                  # belly button through the vest
    c.ell(25,52,3,2,'#c9b36a');c.noshade.add('#c9b36a')                         # a crisp stain
    # arms (bare) and hands: remote left, can right
    c.rect(8,45,15,62,SK);hand(c,11,65);c.rect(49,45,56,60,SK);hand(c,53,63)
    c.rect(6,60,10,72,'#2b2f36');c.px(8,63,R);c.px(8,66,'#6fb7ff')
    c.rect(53,55,59,64,CAN);c.rect(53,55,59,56,'#c9ced6')
    # head: low and wide, bald top with three hairs combed over, side hair
    c.rect(27,38,37,44,SK);head(c,cy=26,rx=16,ry=14)
    c.rect(17,19,20,28,HA);c.rect(44,19,47,28,HA)
    for i,y in enumerate((13,15,17)):c.line(19+i,y+3,44-i*2,y,HA)
    shade3(c)
    eyes(c,y=28,x1=24,x2=37)
    c.rect(22,26,27,27,dark(HA,.75));c.rect(36,26,41,27,dark(HA,.75))     # heavy brows, half-lidded eyes
    c.rect(24,28,26,28,SK2);c.rect(37,28,39,28,SK2)
    nose(c,30,33);c.rect(28,36,36,36,K)
    for x,y in((23,35),(26,37),(30,38),(34,38),(38,37),(41,35),(25,33),(39,33),(28,39),(36,39)):c.px(x,y,'#8b6e58')  # stubble
    return c

# ---------------- Sharon Pruitt: big permed hair, pink top, leggings, gold hoops, a scratch card ----------------
def sharon():
    c=C(W,H);HA='#c98a4a';TOP='#e8559c';LEG='#3b3550';BO='#f2f0e8';CARD='#e7e2cf'
    c.rect(24,64,30,87,LEG);c.rect(34,64,40,87,LEG)
    c.rect(22,87,31,92,BO);c.rect(33,87,42,92,BO)
    c.rect(22,42,42,64,TOP);c.rect(21,60,43,65,TOP);c.poly([(27,42),(32,48),(37,42)],SK)
    c.rect(16,43,22,54,TOP);c.rect(17,54,21,62,SK);hand(c,19,64)
    c.rect(42,43,48,52,TOP);c.rect(43,52,47,58,SK);hand(c,46,59)
    c.rect(44,52,52,62,CARD);c.rect(45,54,51,56,'#b9bfc8');c.rect(45,58,48,59,Y)
    c.rect(29,38,35,42,SK)
    # big hair behind the head, then the face
    c.ell(32,22,22,18,HA);c.rect(10,22,18,42,HA);c.rect(46,22,54,42,HA)
    for x,y in((12,42),(20,44),(44,44),(52,42),(10,30),(54,30),(16,8),(48,8),(32,4)):c.ell(x,y,4,4,HA)
    head(c,cy=26,rx=13,ry=14)
    c.ell(32,14,12,5,HA);c.poly([(20,14),(28,12),(22,22)],HA)
    shade3(c)
    eyes(c,y=27,x1=25,x2=36,lash=True)
    c.ell(18,33,2,2,Y);c.px(18,33,None);c.ell(46,33,2,2,Y);c.px(46,33,None)          # gold hoops
    c.px(18,33,SK);c.px(46,33,SK)
    nose(c,31,33);c.rect(29,36,35,36,R);c.rect(30,37,34,37,dark(R,.8))
    c.px(23,32,'#f07a9a');c.px(41,32,'#f07a9a')
    return c

# ---------------- Mrs Birzer: platinum bob, plum blazer over a white blouse, pearls, red lips, cash envelope ----------------
def birzer():
    c=C(W,H);HA='#e3dccb';BL='#6a3557';SKT='#4a2a3f';BLO='#f6f3ec';SHO='#2b2230';ENV='#e9d9a8';TI='#c9b9a6'
    c.rect(25,76,29,87,TI);c.rect(35,76,39,87,TI)
    c.rect(23,87,30,92,SHO);c.rect(34,87,41,92,SHO);c.rect(28,90,29,92,SHO)
    c.poly([(21,60),(43,60),(46,78),(18,78)],SKT)
    c.rect(20,42,44,64,BL);c.poly([(27,42),(32,54),(37,42)],BLO);c.rect(31,54,33,64,dark(BL,.8))
    for y in(56,60):c.px(29,y,Y)
    c.ell(39,48,1,1,Y);c.px(39,48,R)                                                 # brooch
    c.rect(14,43,20,62,BL);hand(c,17,65);c.rect(44,43,50,58,BL);hand(c,47,61)
    c.rect(44,60,55,67,ENV);c.line(44,60,49,64,dark(ENV,.75));c.line(55,60,49,64,dark(ENV,.75));c.rect(52,58,54,60,'#5aa845')
    c.rect(29,38,35,42,SK)
    for x in range(27,38,2):c.px(x,42,WH)                                              # pearls
    head(c,cy=26,rx=14,ry=14)
    # sharp bob: helmet of hair cut straight at the jaw, side parting
    c.ell(32,17,16,9,HA);c.rect(14,17,19,37,HA);c.rect(45,17,50,37,HA);c.poly([(18,15),(42,11),(24,22)],HA);c.poly([(42,11),(47,14),(46,20)],HA)
    shade3(c)
    eyes(c,y=28,x1=25,x2=36,lash=True,glasses=False)
    c.rect(23,25,28,25,'#8a7a5a');c.rect(35,25,40,25,'#8a7a5a')
    c.rect(24,27,27,27,SK2);c.rect(36,27,39,27,SK2)                                  # lids: she has seen it all
    c.ell(22,38,1,1,WH);c.ell(42,38,1,1,WH)                                          # pearl earrings
    nose(c,31,33);c.rect(29,36,35,36,R)
    return c

CH={'st_hero':hero,'st_dale':dale,'st_sharon':sharon,'st_birzer':birzer}
if __name__=='__main__':
    out={n:dict(zip(('rows','pal'),f().export())) for n,f in CH.items()}
    sheet([(n,(o['rows'],o['pal'])) for n,o in out.items()],scale=4,cols=4,path='/tmp/chunky.png')
    import os
    ts=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game','03a-style-test.ts');t=open(ts).read()
    t=re.sub(r'/\*ART\*/.*?/\*END ART\*/',lambda m:'/*ART*/'+json.dumps(out,separators=(',',':'))+'/*END ART*/',t,flags=re.S);open(ts,'w').write(t)
    print({n:len(o['pal']) for n,o in out.items()})
