"""Style test (19.12.2026): pixel pieces for the "Pinboard" UI skin, drawn here and written into src/style-test.css
as data URLs between the ASSETS markers. Wood frames with metal corner brackets, torn paper, tape, small pixel icons.
Everything is drawn at 1 art pixel and saved at 2x, so the browser never has to scale it.
Run: python3 art/uiskin.py"""
import base64,io,random,re,os
from PIL import Image
from px import hx,hs,dark,light,snap
K='#1b1b22'
def img(w,h):return [[None]*w for _ in range(h)]
def put(g,x,y,c):
    if 0<=y<len(g) and 0<=x<len(g[0]):g[y][x]=c
def rect(g,x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):put(g,x,y,c)
def png(g,scale=2):
    h,w=len(g),len(g[0]);im=Image.new('RGBA',(w*scale,h*scale),(0,0,0,0))
    for y in range(h):
        for x in range(w):
            c=g[y][x]
            if c is None:continue
            # G0: every piece snaps to the fixed palette (alpha of see-through pixels is kept)
            if isinstance(c,tuple):rgba=tuple(hx(snap(hs(c[:3]))))+tuple(c[3:4] or (255,))
            else:rgba=tuple(hx(snap(c)))+(255,)
            for i in range(scale):
                for j in range(scale):im.putpixel((x*scale+i,y*scale+j),rgba)
    b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()

WOOD='#7a5234';WOOD_D='#4f3420';PLANK='#5a3c26';MET='#68707c';MET_L='#a9b0ba';MET_D='#3c424b'
def wood_fill(g,x0,y0,x1,y1,base,rows=8,seed=1):
    """planks running left to right, a dark seam between them, a few grain streaks and knots"""
    R=random.Random(seed)
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):put(g,x,y,base)
    for py in range(y0,y1+1,rows):
        for x in range(x0,x1+1):put(g,x,py,dark(base,.62))
        for x in range(x0,x1+1):put(g,x,py+1,light(base,.12))
        for _ in range(3):
            gx=R.randint(x0,x1-6);gy=R.randint(py+2,min(y1,py+rows-2));L=R.randint(3,8)
            for i in range(L):put(g,gx+i,gy,dark(base,.82))
def bracket(g,x,y,fx,fy,n=7):
    """an L-shaped metal corner with two bolts; fx/fy = 1 or -1 for the corner it sits on"""
    pts=[(i,j) for i in range(n) for j in range(n) if i<3 or j<3]
    for i,j in pts:put(g,x+i*fx,y+j*fy,MET)
    for i,j in pts:
        if (i+1,j) not in pts or (i,j+1) not in pts:put(g,x+i*fx,y+j*fy,MET_D)
    for i in range(n):put(g,x+i*fx,y,MET_L);put(g,x,y+i*fy,MET_L)
    for bx,by in((1,n-2),(n-2,1)):put(g,x+bx*fx,y+by*fy,K);put(g,x+bx*fx,y+(by-1)*fy if by>1 else y+by*fy,MET_L)

def frame():
    """32x32: 8 px wooden frame (planks across the top/bottom, upright at the sides), metal brackets, wooden panel inside"""
    S=32;g=img(S,S)
    wood_fill(g,0,0,S-1,S-1,PLANK,rows=8,seed=3)
    rect(g,0,0,S-1,7,WOOD);rect(g,0,S-8,S-1,S-1,WOOD);rect(g,0,0,7,S-1,WOOD);rect(g,S-8,0,S-1,S-1,WOOD)
    for x in range(S):put(g,x,1,light(WOOD,.25));put(g,x,6,WOOD_D);put(g,x,S-7,light(WOOD,.15));put(g,x,S-2,WOOD_D)
    for y in range(S):put(g,1,y,light(WOOD,.25));put(g,6,y,WOOD_D);put(g,S-7,y,light(WOOD,.15));put(g,S-2,y,WOOD_D)
    for x in(4,11,20,27):put(g,x,3,dark(WOOD,.8));put(g,x+1,3,dark(WOOD,.8));put(g,x,S-4,dark(WOOD,.8))
    # inner shadow line on the panel (the frame sits on top)
    for x in range(7,S-7):put(g,x,8,dark(PLANK,.6))
    for y in range(7,S-7):put(g,8,y,dark(PLANK,.6))
    rect(g,0,0,S-1,0,K);rect(g,0,S-1,S-1,S-1,K);rect(g,0,0,0,S-1,K);rect(g,S-1,0,S-1,S-1,K)
    rect(g,7,7,S-8,7,K);rect(g,7,S-8,S-8,S-8,K);rect(g,7,7,7,S-8,K);rect(g,S-8,7,S-8,S-8,K)
    bracket(g,1,1,1,1);bracket(g,S-2,1,-1,1);bracket(g,1,S-2,1,-1);bracket(g,S-2,S-2,-1,-1)
    return g

PAPER='#e9d7ae';PAPER_D='#c9b083';PAPER_L='#f6e9c8'
def paper(w=24,h=16,seed=5):
    """torn paper: ragged edges, a darker rim, a few stains"""
    R=random.Random(seed);g=img(w,h)
    top=[R.choice((0,0,1)) for _ in range(w)];bot=[h-1-R.choice((0,0,1)) for _ in range(w)]
    for x in range(w):
        for y in range(top[x],bot[x]+1):put(g,x,y,PAPER)
        put(g,x,top[x],PAPER_L);put(g,x,bot[x],PAPER_D)
    for y in range(h):
        l=R.choice((0,0,1));r=w-1-R.choice((0,0,1))
        for x in range(0,l):put(g,x,y,None)
        for x in range(r+1,w):put(g,x,y,None)
        put(g,l,y,PAPER_D if g[y][l] else None);put(g,r,y,PAPER_D if g[y][r] else None)
    for _ in range(5):put(g,R.randint(3,w-4),R.randint(3,h-4),'#e0cc9e')
    return g
def tape():
    g=img(14,6);T=(236,230,205,215);TD=(205,196,165,225)
    for y in range(6):
        for x in range(14):
            if (x==0 and y%2) or (x==13 and not y%2):continue
            g[y][x]=TD if y in(0,5) else T
    return g
def slot():
    """16x16 recessed slot: dark well, light bottom-right lip, metal pins in the corners"""
    g=img(16,16);rect(g,0,0,15,15,K);rect(g,1,1,14,14,'#2e2018');rect(g,1,1,14,2,'#1f150f');rect(g,1,1,2,14,'#1f150f')
    rect(g,1,14,14,14,'#6d4b31');rect(g,14,1,14,14,'#6d4b31')
    return g
def icon(rows,pal):
    g=img(len(rows[0]),len(rows))
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.':g[y][x]=pal[ch]
    return g
HEART=["..kk...kk..",".krrk.kwrk.","krrrrkrwrrk","krrrrrrrrrk","krrrrrrrrdk",".krrrrrrdk.","..krrrrdk..","...krrdk...","....kdk....",".....k....."]
STAR=[".....k.....","....kyk....","....kyk....","kkkkkyykkkk","kyyyywyyyyk",".kyyyyyyyk.","..kyyyyydk.","..kyydyydk.",".kyydkdyydk",".kddk.kddk.","..kk...kk.."]
COIN=["..kkkkk..",".kyyyyyk.","kyywyyydk","kyyykyydk","kyyykyydk","kyyykyydk","kyyyyyydk",".kdddddk.","..kkkkk.."]
BOLT=["....kkkk","...kyyk.","..kyyk..",".kyykkkk","kyyyyyyk","kkkkyyk.","...kyk..","..kyk...","..kk...."]
GEM=["..kkkkk..",".kwbbbbk.","kwbbbbbdk","kbbbbbbdk",".kbbbbdk.","..kbbdk..","...kdk...","....k...."]
IP={'k':K,'r':'#e23b3b','d':'#8f1f2a','w':'#ffffff','y':'#ffd23f','b':'#4aa8ff'}
def icons():
    o={}
    o['heart']=icon(HEART,IP)
    o['star']=icon(STAR,{**IP,'d':'#d08a12'})
    o['coin']=icon(COIN,{**IP,'d':'#c07a10'})
    o['bolt']=icon(BOLT,IP)
    o['gem']=icon(GEM,{**IP,'d':'#1f5fb0'})
    return o
def wall():
    """16x16 background tile: dusty brown-grey wall with faint specks"""
    R=random.Random(9);g=img(16,16);B='#3d3533'
    rect(g,0,0,15,15,B)
    for _ in range(7):put(g,R.randint(0,15),R.randint(0,15),light(B,.06) if R.random()<.5 else dark(B,.88))
    return g

def build():
    A={'frame':png(frame()),'paper':png(paper()),'paper2':png(paper(32,32,seed=8)),'tape':png(tape()),'slot':png(slot()),'wall':png(wall()),'plank':None}
    p=img(32,16);wood_fill(p,0,0,31,15,WOOD,rows=8,seed=11);A['plank']=png(p)
    for n,g in icons().items():A['i_'+n]=png(g)
    css=':root{'+''.join(f'--st-{n}:url({u});' for n,u in A.items())+'}'
    path=os.path.join(os.path.dirname(__file__),'..','src','style-test.css');s=open(path).read()
    s=re.sub(r'/\*ASSETS\*/.*?/\*END ASSETS\*/','/*ASSETS*/'+css.replace('\\','\\\\')+'/*END ASSETS*/',s,flags=re.S)
    open(path,'w').write(s);print('assets',len(css)//1024,'KB')
if __name__=='__main__':build()
