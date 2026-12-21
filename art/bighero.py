"""Pinboard rollout part 2 (19.12.2026): the big 64x96 hero with gear and class accents.
Same idea as hero.py/looks.py, one size up: a base figure in slot colours (B top, L trousers, F shoes, C headgear, W main hand,
O off hand, Q neck, P/X class colours); every worn item recolours its slot and draws its own overlay. Slot colours keep five tones
(base, light, three shades) under their own characters so the game can recolour them; everything else gets a fixed colour.
Run: python3 art/bighero.py  -> writes ST_HERO into src/game/03a-style-test.ts, preview /tmp/bighero.png"""
import json,re,os
from px import C,K,dark,light,hx,render,snap_pal
from chunky import shade3,eyes,nose,head,hand,SK,EYE,WH

T='#d7ded9';Lc='#4a5a7a';F='#3a3f47';H='#3b6fd1';M='#8c5a34';O='#7d858f';Q='#e0c030';PA='#ff00a0';XA='#a000ff'
SLOTS={'B':T,'L':Lc,'F':F,'C':H,'W':M,'O':O,'Q':Q,'P':PA,'X':XA}
MT='#c9ced6';MD='#6d737d';RD='#c8323b';YL='#f2c14e';SIL='#eef2f4';BOARD='#24302a';HA='#7a4526';GR='#5aa845'
def tones(c):return [c,light(c,.28),dark(c,.84),dark(c,.7),dark(c,.62)]
TONE_CH={L:[chr(0x100+i*5+t) for t in range(5)] for i,L in enumerate(SLOTS)}

def base(c):
    """free-handed hero: tee, trousers, shoes, messy hair"""
    c.rect(21,64,30,86,Lc);c.rect(34,64,43,86,Lc);c.rect(21,64,43,70,Lc)
    c.rect(18,86,31,92,F);c.rect(33,86,46,92,F)
    c.rect(19,42,45,66,T);c.rect(13,43,19,51,T);c.rect(45,43,51,51,T)
    c.rect(14,51,18,62,SK);hand(c,16,64);c.rect(46,51,50,62,SK);hand(c,48,64)
    c.rect(29,38,35,42,SK);head(c)
def hair(c):
    c.ell(32,15,16,8,HA);c.rect(16,14,20,26,HA);c.rect(44,14,48,24,HA)
    for x,y in((18,9),(24,6),(31,5),(38,6),(45,10),(21,7),(42,8)):c.ell(x,y,3,3,HA)
    c.poly([(20,18),(34,16),(28,24)],HA);c.poly([(34,16),(46,17),(42,22)],HA)
def face(c):
    eyes(c,y=27,x1=24,x2=37);nose(c)
    c.rect(29,35,35,35,K);c.px(28,34,K);c.px(36,34,K)
    c.rect(22,25,25,25,dark(HA,.7));c.rect(37,25,40,25,dark(HA,.7))
    c.px(21,32,'#f29a8c');c.px(43,32,'#f29a8c')
def stick(c,x,y0,y1,col,w=3):c.rect(x,y0,x+w-1,y1,col)
def cord(c,col=MD):c.line(24,42,32,52,col);c.line(40,42,32,52,col);c.line(25,42,32,51,col);c.line(39,42,32,51,col)
def hood(c,col):c.ell(32,42,15,4,col);c.rect(17,40,21,46,col);c.rect(43,40,47,46,col)
def zip_(c,col=MT):c.rect(31,44,32,65,col)

LO={
# head (hair line y~14-20, top of hair y~2)
'cap':lambda c:(c.ell(32,12,16,9,H),c.rect(16,13,48,17,H),c.rect(40,16,58,19,H)),
'bikehelmet':lambda c:(c.ell(32,12,18,11,H),c.rect(14,15,50,19,H),c.rect(24,3,26,10,WH),c.rect(31,2,33,10,WH),c.rect(38,3,40,10,WH),c.line(18,22,22,38,K),c.line(46,22,42,38,K)),
'crown':lambda c:(c.rect(19,6,45,14,H),c.poly([(19,6),(22,-1),(26,6)],H),c.poly([(29,6),(32,-2),(35,6)],H),c.poly([(38,6),(42,-1),(45,6)],H),c.ell(32,10,2,2,RD),c.ell(24,10,1,1,GR),c.ell(40,10,1,1,GR)),
'eyepatch':None,
'beanie':lambda c:(c.ell(32,11,17,10,H),c.rect(15,14,49,20,H)),
'visor':lambda c:(c.rect(16,14,48,18,H),c.poly([(36,17),(58,17),(54,22),(36,21)],H)),
'bobble':lambda c:(c.ell(32,11,17,10,H),c.rect(15,14,49,20,H),c.ell(32,1,4,4,WH)),
'buckethat':lambda c:(c.ell(32,9,14,8,H),c.rect(18,9,46,16,H),c.poly([(12,20),(18,14),(46,14),(52,20)],H)),
'strawhat':lambda c:(c.rect(19,4,45,13,H),c.ell(32,15,27,4,H),c.rect(19,10,45,13,RD)),
'hardhat':lambda c:(c.ell(32,12,17,11,H),c.rect(10,15,54,18,H),c.rect(31,1,33,13,MT)),
'peakedcap':lambda c:(c.rect(17,5,47,13,H),c.rect(17,14,47,17,K),c.poly([(32,17),(54,17),(50,22),(32,21)],K),c.ell(32,9,2,2,YL)),
'sweatband':lambda c:c.rect(16,15,48,19,H),
# main hand: right hand at (48,64)
'broom':lambda c:(stick(c,47,14,94,M),c.rect(43,88,53,95,YL)),
'knife':lambda c:(c.rect(47,50,49,61,MT),c.rect(47,62,49,68,M)),
'rake':lambda c:(stick(c,47,12,94,M),c.rect(40,8,56,11,MD),[c.rect(x,4,x,8,MD) for x in(41,45,49,53,56)]),
'poker':lambda c:(stick(c,47,14,90,M),c.rect(50,16,52,18,M),c.rect(52,12,54,16,M)),
'hockey':lambda c:(stick(c,47,10,86,M),c.rect(47,86,58,91,M)),
'gloves':lambda c:(c.ell(48,64,5,5,M),c.ell(16,64,5,5,M)),
'shears':lambda c:(c.poly([(46,34),(49,34),(49,58),(46,58)],MT),c.poly([(50,34),(53,34),(52,58),(50,58)],MT),c.rect(45,59,54,70,M)),
'pipe':lambda c:(c.rect(46,16,51,90,M),c.rect(45,16,52,19,MD)),
'ropepost':lambda c:(stick(c,47,22,88,M),c.ell(48,20,4,4,M),c.rect(43,88,53,91,M),c.line(51,26,60,36,RD),c.line(51,27,60,37,RD)),
'darts':lambda c:(c.line(46,64,58,50,MT),c.line(47,64,59,50,MT),c.rect(58,46,61,49,M)),
'flag':lambda c:(stick(c,47,6,92,MD,2),c.rect(49,6,62,18,M),c.rect(49,10,62,12,WH)),
'tableleg':lambda c:(c.rect(46,20,50,88,M),c.rect(44,14,52,19,MD)),
'wrench':lambda c:(stick(c,47,30,80,M),c.rect(43,22,53,29,MD),c.rect(46,22,49,25,None) if False else None),
'cue':lambda c:(stick(c,47,0,94,M,2),c.rect(47,0,48,2,WH)),
'newspaper':lambda c:(c.rect(44,44,56,68,WH),c.rect(46,47,54,48,MD),c.rect(46,52,54,52,MD),c.rect(46,56,52,56,MD),c.rect(46,60,54,60,MD)),
'bikelock':lambda c:(c.rect(43,40,45,54,MT),c.rect(53,40,55,54,MT),c.rect(43,38,55,40,MT),c.rect(42,54,56,66,M)),
'picker':lambda c:(stick(c,47,10,90,MD,2),c.rect(44,6,51,10,M),c.rect(45,90,46,94,M),c.rect(49,90,50,94,M)),
'lollysign':lambda c:(stick(c,47,30,92,WH),c.ell(48,20,11,11,RD),c.ell(48,20,8,8,M)),
'crowbar':lambda c:(stick(c,47,16,86,M),c.rect(50,12,53,15,M),c.rect(52,15,55,18,M),c.rect(44,86,47,89,M)),
'bat':lambda c:(stick(c,47,58,86,M),c.poly([(44,14),(52,14),(51,58),(45,58)],M)),
'mallet':lambda c:(stick(c,47,22,88,M),c.rect(38,10,58,21,M)),
'plank':lambda c:(c.rect(45,14,52,88,M),c.px(47,24,MT),c.px(50,44,MT),c.px(47,70,MT)),
# off hand: left hand at (16,64)
'lid':lambda c:(c.ell(10,62,9,12,O),c.ell(10,62,2,2,MD)),
'bumper':lambda c:(c.rect(3,46,14,80,O),c.rect(3,60,14,64,K)),
'torch':lambda c:(c.rect(13,56,18,76,O),c.rect(11,50,20,56,O),c.rect(12,48,19,49,WH)),
'clipboard':lambda c:(c.rect(2,48,15,74,O),c.rect(4,51,13,72,WH),c.rect(7,46,10,49,MD),[c.rect(5,y,12,y,MD) for y in(56,60,64,68)]),
'chalkboard':lambda c:(c.rect(0,44,15,72,O),c.rect(2,46,13,70,BOARD),c.rect(4,50,9,50,WH),c.rect(4,56,11,56,WH),c.rect(4,62,8,62,WH)),
'bottle':lambda c:(c.rect(9,56,17,78,O),c.rect(11,48,15,56,O),c.rect(11,46,15,47,WH)),
'cashtin':lambda c:(c.rect(3,58,17,74,O),c.rect(6,63,14,64,K)),
'boxlid':lambda c:(c.rect(0,46,15,80,O),c.rect(5,58,10,62,WH)),
'umbrella':lambda c:(c.poly([(10,24),(15,50),(5,50)],O),stick(c,9,50,80,MD,2),c.rect(9,80,14,82,MD)),
'pad':lambda c:(c.rect(0,46,15,80,O),[c.rect(x,y,x+2,y+2,MD) for x,y in((3,52),(9,52),(3,62),(9,62),(3,72),(9,72))]),
'bell':lambda c:(c.poly([(12,58),(20,58),(23,70),(9,70)],O),c.ell(16,72,2,2,MD),c.rect(15,54,17,57,MD)),
'chalk':lambda c:c.rect(16,66,19,72,O),
'tablet':lambda c:(c.rect(0,46,16,74,K),c.rect(2,48,14,72,O),c.rect(4,51,7,53,WH)),
'door':lambda c:(c.rect(0,36,15,88,O),c.rect(3,40,12,58,O),c.rect(3,64,12,84,O),c.rect(12,60,14,62,YL)),
# body
'hoodie':lambda c:(hood(c,T),c.line(29,44,29,56,WH),c.line(35,44,35,56,WH),c.rect(24,58,40,64,T),c.rect(24,58,40,58,K)),
'jacket':lambda c:(zip_(c),c.rect(22,56,28,58,K),c.rect(36,56,42,58,K),c.poly([(25,42),(31,50),(29,42)],SIL),c.poly([(39,42),(33,50),(35,42)],SIL)),
'hivis':lambda c:(c.rect(19,52,45,54,SIL),c.rect(19,58,45,60,SIL),c.rect(13,47,19,48,SIL),c.rect(45,47,51,48,SIL),c.rect(25,42,27,66,SIL),c.rect(37,42,39,66,SIL)),
'tracktop':lambda c:(c.rect(13,43,14,51,WH),c.rect(50,43,51,51,WH),c.rect(19,43,20,66,WH),c.rect(44,43,45,66,WH),zip_(c,WH)),
'windbreaker':lambda c:(zip_(c,K),c.rect(19,52,45,53,K),c.px(28,44,WH),c.px(36,44,WH)),
'cloak':lambda c:(c.poly([(13,42),(19,42),(19,80),(9,82)],T),c.poly([(45,42),(51,42),(55,82),(45,80)],T),hood(c,T)),
'sportshirt':lambda c:(c.poly([(27,42),(32,48),(37,42)],WH),c.rect(19,52,45,55,WH),c.rect(13,49,19,51,WH),c.rect(45,49,51,51,WH)),
'fleece':lambda c:(zip_(c,K),c.rect(22,58,28,59,K),c.rect(36,58,42,59,K),c.rect(26,40,38,43,T)),
'smock':lambda c:(c.rect(17,42,47,74,T),c.rect(24,58,40,66,T),c.rect(24,58,40,58,K)),
'waistcoat':lambda c:(c.rect(13,43,19,51,WH),c.rect(45,43,51,51,WH),c.poly([(27,42),(32,58),(37,42)],WH),[c.ell(32,y,1,1,K) for y in(54,59,64)]),
'anorak':lambda c:(hood(c,T),c.rect(17,42,47,74,T),c.rect(13,43,19,60,T),c.rect(45,43,51,60,T),[c.ell(32,y,1,1,WH) for y in(50,58,66)]),
'apron':lambda c:(c.rect(23,46,41,78,T),c.line(24,46,28,40,K),c.line(40,46,36,40,K),c.rect(27,62,37,68,T),c.rect(27,62,37,62,K)),
'labcoat':lambda c:(c.rect(17,42,47,82,T),c.rect(13,43,19,62,T),c.rect(45,43,51,62,T),c.line(27,42,32,54,K),c.line(37,42,32,54,K),c.rect(36,50,41,54,T),c.rect(37,48,38,51,RD)),
'overalls':lambda c:(c.rect(23,48,41,66,T),c.rect(23,42,26,48,T),c.rect(38,42,41,48,T),c.rect(28,52,36,57,T),c.rect(28,52,36,52,K),c.px(24,48,YL),c.px(40,48,YL),c.rect(21,64,43,86,T),c.rect(31,72,33,86,None) if False else None),
# legs
'joggers':lambda c:(c.rect(21,66,22,86,WH),c.rect(42,66,43,86,WH),c.rect(21,82,30,86,Lc),c.rect(34,82,43,86,Lc),c.rect(21,82,30,82,K),c.rect(34,82,43,82,K)),
'cargo':lambda c:(c.rect(21,72,26,78,Lc),c.rect(38,72,43,78,Lc),c.rect(21,72,26,72,K),c.rect(38,72,43,72,K)),
'shorts':lambda c:(c.rect(22,77,29,86,SK),c.rect(35,77,42,86,SK)),
'waders':lambda c:(c.rect(21,50,43,70,Lc),c.rect(23,42,26,50,Lc),c.rect(38,42,41,50,Lc)),
'tights':lambda c:None,
'kneepads':lambda c:(c.rect(20,73,31,79,MD),c.rect(33,73,44,79,MD)),
'reflective':lambda c:(c.rect(21,78,30,80,SIL),c.rect(34,78,43,80,SIL)),
# feet
'trainers':lambda c:(c.rect(18,90,31,92,WH),c.rect(33,90,46,92,WH),c.rect(24,87,27,88,WH),c.rect(38,87,41,88,WH)),
'boots':lambda c:(c.rect(20,80,31,92,F),c.rect(33,80,44,92,F),c.rect(18,91,31,92,K),c.rect(33,91,46,92,K),c.px(29,84,MD),c.px(42,84,MD)),
'socks':lambda c:(c.rect(22,80,29,88,F),c.rect(35,80,42,88,F),c.rect(18,89,31,92,WH),c.rect(33,89,46,92,WH)),
'shoes':lambda c:(c.rect(27,87,29,88,WH),c.rect(41,87,43,88,WH)),
'wellies':lambda c:(c.rect(20,76,31,92,F),c.rect(33,76,44,92,F)),
'studs':lambda c:[c.rect(x,93,x+1,94,K) for x in(19,23,28,34,39,44)],
# neck
'pendant':lambda c:(cord(c),c.ell(32,54,2,3,Q)),
'chain':lambda c:cord(c,Q),
'medal':lambda c:(cord(c,RD),c.ell(32,55,4,4,Q)),
'whistle':lambda c:(cord(c),c.rect(30,52,37,55,Q)),
'pouch':lambda c:(cord(c),c.rect(28,51,36,58,Q)),
'lanyard':lambda c:(c.line(25,42,29,58,Q),c.line(39,42,35,58,Q),c.rect(27,58,37,64,WH)),
'bowtie':lambda c:(c.poly([(25,40),(32,43),(25,46)],Q),c.poly([(39,40),(32,43),(39,46)],Q)),
'key':lambda c:(cord(c),c.ell(32,53,2,2,Q),c.rect(31,55,33,61,Q),c.rect(33,59,35,60,Q)),
'opener':lambda c:(cord(c),c.rect(30,52,35,57,Q)),
'scarf':lambda c:(c.rect(23,38,41,44,Q),c.rect(34,44,39,58,Q)),
'tape':lambda c:(cord(c),c.ell(32,55,4,4,Q),c.ell(32,55,1,1,K)),
'twine':lambda c:cord(c,Q),
'headphones':lambda c:(c.line(16,22,18,6,H),c.line(48,22,46,6,H),c.rect(18,3,46,6,H),c.rect(13,22,19,34,H),c.rect(45,22,51,34,H)),
'belt':lambda c:(c.rect(19,63,45,66,YL),c.rect(30,63,34,66,WH)),
}
POST={'eyepatch':lambda c:(c.line(18,22,46,30,K),c.rect(36,25,42,32,K))}
# class accents (P first direction, X second), one per direction like CLS_ACC
def acc(d,col):
    return {0:lambda c:(c.rect(16,18,48,21,col),c.poly([(14,20),(8,28),(12,30),(17,22)],col),c.rect(14,56,18,59,col),c.rect(46,56,50,59,col)),
            1:lambda c:(c.rect(19,25,45,32,col),c.rect(23,26,28,31,MT),c.rect(36,26,41,31,MT)),
            2:lambda c:(c.rect(22,38,42,44,col),c.poly([(24,44),(30,44),(22,58),(17,56)],col)),
            3:lambda c:(c.rect(4,44,12,70,col),c.rect(12,44,13,52,K),c.rect(52,44,53,52,K)),
            4:lambda c:(c.rect(11,40,21,47,col),c.rect(43,40,53,47,col)),
            5:lambda c:(c.ell(27,49,2,2,col),c.ell(31,49,2,2,col),c.poly([(25,50),(33,50),(29,55)],col))}[d]

def make(*ov,post=(),accs=()):
    c=C(64,96)
    for f in accs:
        if f.__name__=='<lambda>' and getattr(f,'back',False):f(c)
    base(c)
    for f in ov:
        if f:f(c)
    hair_needed=not any(f in HATS for f in ov)
    if hair_needed:hair(c)
    else:
        # hats sit on the hair: draw hair first, then the hat again on top
        hair(c);[f(c) for f in ov if f in HATS]
    for f in accs:f(c)
    for f in ov:
        if f in HELD:f(c)
        if f in STICKS:hand(c,48,64)
    shade3(c);face(c)
    for p in post:p(c)
    return c
STICKS={LO[k] for k in ('broom','rake','poker','hockey','pipe','ropepost','flag','tableleg','wrench','cue','picker','lollysign','crowbar','bat','mallet','plank','knife')}
HATS={LO[k] for k in ('cap','bikehelmet','crown','beanie','visor','bobble','buckethat','strawhat','hardhat','peakedcap','sweatband','headphones')}
HELD={LO[k] for k in LO if LO[k] and k in('broom','knife','rake','poker','hockey','gloves','shears','pipe','ropepost','darts','flag','tableleg','wrench','cue','newspaper','bikelock','picker','lollysign','crowbar','bat','mallet','plank','lid','bumper','torch','clipboard','chalkboard','bottle','cashtin','boxlid','umbrella','pad','bell','chalk','tablet','door')}

# ---- export with slot tones under their own characters ----
TONE_OF={}
for L,c in SLOTS.items():
    for t,col in enumerate(tones(c)):TONE_OF[col]=TONE_CH[L][t]
FIXED={}
def ch(col):
    if col is None:return '.'
    if col in TONE_OF:return TONE_OF[col]
    if col not in FIXED:FIXED[col]=chr(0x200+len(FIXED))
    return FIXED[col]
def rows(c):return [''.join(ch(x) for x in r) for r in c.g]
def diff(a,b):
    out=[]
    for y,(ra,rb) in enumerate(zip(a,b)):
        x=0
        while x<len(ra):
            if ra[x]!=rb[x]:
                s=x;t=''
                while x<len(ra) and ra[x]!=rb[x]:t+=rb[x];x+=1
                out.append([y,s,t])
            else:x+=1
    return out
def build():
    B=rows(make())
    looks={}
    for n,f in LO.items():
        p=POST.get(n)
        if f is None and not p:continue
        looks[n]=diff(B,rows(make(f,post=[p] if p else [])))
    accs={}
    for d in range(6):
        for slot,col in (('P',PA),('X',XA)):accs[f'{d}{slot}']=diff(B,rows(make(accs=[acc(d,col)])))
    out={'base':B,'looks':{k:v for k,v in looks.items() if v},'acc':accs,'tone':TONE_CH,'pal':(lambda m:{v:m[k.lower()] for k,v in FIXED.items()})(snap_pal(list(FIXED))),'slots':SLOTS}
    ts=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game','03a-style-test.ts');t=open(ts).read()
    js=json.dumps(out,separators=(',',':'),ensure_ascii=False)
    if '/*HERO*/' not in t:t=t.replace('const ST_ART=','const ST_HERO=/*HERO*/{}/*END HERO*/ as Dict;\nconst ST_ART=',1)
    t=re.sub(r'/\*HERO\*/.*?/\*END HERO\*/',lambda m:'/*HERO*/'+js+'/*END HERO*/',t,flags=re.S);open(ts,'w').write(t)
    print('hero data',len(js)//1024,'KB',len(out['looks']),'looks')
    # preview: base + every look, slot colours as drawn
    from PIL import Image
    names=['base']+list(LO)
    S=3;W,Hh=64*S+6,96*S+6;cols=12;im=Image.new('RGB',(W*cols,Hh*((len(names)+cols-1)//cols)),(40,44,52))
    for i,n in enumerate(names):
        f=None if n=='base' else LO[n];p=POST.get(n)
        c=make(f,post=[p] if p else []) if n!='base' else make()
        pal={}
        r=[];
        for row in c.g:
            s=''
            for col in row:
                if col is None:s+='.';continue
                k=pal.setdefault(col,chr(0x300+len(pal)));s+=k
            r.append(s)
        sub=render(r,{v:k for k,v in pal.items()},S)
        im.paste(sub,((i%cols)*W+3,(i//cols)*Hh+3))
    im.save('/tmp/bighero.png')
if __name__=='__main__':build()
