"""G0 (Paket 5, 21.12.2026): move every stored sprite onto the fixed palette in px.py (RAMPS/PAL).
Rewrites the colours in src/game/03-art-data.ts (ART: foes, old hero, icons; SPAL overrides) and
src/game/03a-style-test.ts (ST_ART, ST_HERO fixed colours, ST_PORT, ST_FOES). Shapes stay as they are; each
sprite's colours are snapped together with px.snap_pal, so colours that were clearly different stay apart.
Runtime tints (item colours on icons and on the big hero) are not stored here and are left alone.
Idempotent: a second run changes nothing.
Run: python3 art/palettize.py [--sheet]  (--sheet writes /tmp/pal-before.png and /tmp/pal-after.png)"""
import json,os,re,sys
from px import snap,snap_pal,PAL,K,render
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game')
HEX=re.compile(r'#[0-9a-fA-F]{6}\b')
RLE=re.compile(r'(.)(?:\{(\d+)\})?')

def counts(rows,rle=False):
    n={}
    for r in rows:
        if rle:
            for ch,k in RLE.findall(r):n[ch]=n.get(ch,0)+(int(k) if k else 1)
        else:
            for ch in r:n[ch]=n.get(ch,0)+1
    return n
def remap(pal,n):
    """pal letter->hex, n letter->pixel count; returns the new pal"""
    use={}
    for k,v in pal.items():use[v.lower()]=use.get(v.lower(),0)+n.get(k,0)
    m=snap_pal(sorted(use,key=lambda c:-use[c]))
    return {k:m[v.lower()] for k,v in pal.items()}
def raw(s,start):
    o,e=json.JSONDecoder().raw_decode(s[start:]);return o,start+e
def dump(o,ascii=True):return json.dumps(o,separators=(',',':'),ensure_ascii=ascii)

STATS={'sprites':0,'before':set(),'after':set()}
def note(old,new):
    STATS['sprites']+=1;STATS['before'].update(v.lower() for v in old.values());STATS['after'].update(new.values())

def art_data(s):
    i=s.find('const ART=')+10;o,e=raw(s,i)
    for n,sp in o['mon'].items():
        new=remap(sp['pal'],counts(sp['rows']));note(sp['pal'],new);sp['pal']=new
    new=remap(o['heropal'],counts(o['hero']));note(o['heropal'],new);o['heropal']=new
    ic={}
    for r in o['icons'].values():
        for k,v in counts(r).items():ic[k]=ic.get(k,0)+v
    new=remap(o['iconpal'],ic);note(o['iconpal'],new);o['iconpal']=new
    s=s[:i]+dump(o,False)+s[e:]
    # SPAL overrides and other literal colours after the data (old Dale/Sharon tints)
    j=i+len(dump(o,False))
    s=s[:j]+HEX.sub(lambda m:snap(m.group(0)),s[j:])
    return s

def style(s):
    def block(name,fn,ascii=True):
        nonlocal s
        a=s.find('/*'+name+'*/')+len(name)+4;o,e=raw(s,a);fn(o);s=s[:a]+dump(o,ascii)+s[e:]
    def art(o):
        for sp in o.values():new=remap(sp['pal'],counts(sp['rows']));note(sp['pal'],new);sp['pal']=new
    def hero(o):
        n=counts(o['base'])
        for L in o['looks'].values():
            for _,_,t in L:
                for ch in t:n[ch]=n.get(ch,0)+1
        new=remap(o['pal'],n);note(o['pal'],new);o['pal']=new
    def port(o):
        for sp in o.values():
            n=counts(sp['n'],True)
            for P in sp['d'].values():
                for _,_,t in P:
                    for ch in t:n[ch]=n.get(ch,0)+1
            new=remap(sp['pal'],n);note(sp['pal'],new);sp['pal']=new
    def foes(o):
        for sp in o.values():new=remap(sp['pal'],counts(sp['r'],True));note(sp['pal'],new);sp['pal']=new
    block('ART',art);block('HERO',hero,False);block('PORT',port);block('FOES',foes)
    return s

def sheet(path,names=('rat','roach','dale','birzer')):
    """quick look: some big foes and portraits as stored now"""
    from PIL import Image
    s=open(os.path.join(ROOT,'03a-style-test.ts')).read()
    a=s.find('/*FOES*/')+8;F,_=raw(s,a);a=s.find('/*PORT*/')+8;P,_=raw(s,a)
    def unrle(rows):return [''.join(ch*(int(k) if k else 1) for ch,k in RLE.findall(r)) for r in rows]
    cells=[]
    for n in list(F)[::6][:18]:cells.append(render(unrle(F[n]['r']),F[n]['pal'],2))
    for n in list(P)[:8]:cells.append(render(unrle(P[n]['n']),P[n]['pal'],2))
    W=max(c.size[0] for c in cells)+4;H=max(c.size[1] for c in cells)+4;cols=9
    im=Image.new('RGBA',(W*cols,H*((len(cells)+cols-1)//cols)),(30,30,36,255))
    for i,c in enumerate(cells):im.paste(c,((i%cols)*W+2,(i//cols)*H+2))
    im.save(path)

if __name__=='__main__':
    if '--sheet' in sys.argv:sheet('/tmp/pal-before.png')
    f=os.path.join(ROOT,'03-art-data.ts');t=art_data(open(f).read());open(f,'w').write(t)
    f=os.path.join(ROOT,'03a-style-test.ts');t=style(open(f).read());open(f,'w').write(t)
    if '--sheet' in sys.argv:sheet('/tmp/pal-after.png')
    print(STATS['sprites'],'palettes;',len(STATS['before']),'colours ->',len(STATS['after']),'of',len(PAL))
