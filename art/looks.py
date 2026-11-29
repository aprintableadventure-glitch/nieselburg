from hero import *
SIL='#e9ecef';BOARD='#24302a'
FIX.update({'x':SIL,'z':BOARD,'k':K})
T,Lc,F,H,M,O,Q=TOP,TROU,SHOE,HEAD,MAIN,OFF,NECK
def cord(c,col=MD):c.line(10,11,12,13,col);c.line(14,11,12,13,col)
LO={
# head
'cap':lambda c:(c.ell(11,3,5,2,H),c.rect(7,4,16,4,H),c.rect(15,5,19,5,dark(H))),
'bikehelmet':lambda c:(c.ell(12,3,6,3,H),c.rect(9,1,9,2,WH),c.rect(13,1,13,2,WH),c.line(8,7,10,10,K)),
'crown':lambda c:(c.rect(8,1,16,2,H),c.px(8,0,H),c.px(12,0,H),c.px(16,0,H),c.px(12,2,RD)),
'eyepatch':None,
'beanie':lambda c:(c.ell(12,3,5,3,H),c.rect(7,4,17,5,dark(H))),
'visor':lambda c:(c.rect(7,4,16,4,H),c.rect(14,5,19,5,H)),
'bobble':lambda c:(c.ell(12,3,5,3,H),c.rect(7,4,17,5,dark(H)),c.ell(12,0,1,1,WH)),
'buckethat':lambda c:(c.ell(12,2,4,2,H),c.rect(6,4,18,5,H)),
'strawhat':lambda c:(c.rect(8,1,16,3,H),c.rect(3,4,21,4,H),c.rect(8,3,16,3,RD)),
'hardhat':lambda c:(c.ell(12,3,6,3,H),c.rect(5,4,19,4,H),c.line(12,0,12,2,dark(H))),
'peakedcap':lambda c:(c.rect(7,1,16,3,H),c.rect(7,4,16,4,K),c.rect(14,5,18,5,K),c.px(12,2,YL)),
'sweatband':lambda c:c.rect(7,4,17,4,H),
# main hand
'broom':lambda c:c.line(18,4,18,21,M),
'knife':lambda c:(c.rect(18,11,18,15,MT),c.rect(18,16,18,17,M)),
'rake':lambda c:(c.line(18,4,18,21,M),c.rect(16,3,20,3,MD),c.px(16,2,MD),c.px(18,2,MD),c.px(20,2,MD)),
'poker':lambda c:(c.line(18,5,18,20,M),c.px(19,6,M),c.px(20,5,M)),
'hockey':lambda c:(c.line(18,3,18,19,M),c.rect(18,20,21,21,M)),
'gloves':lambda c:(c.ell(18,15,2,2,M),c.ell(6,15,2,2,M)),
'shears':lambda c:(c.line(18,8,18,15,MT),c.line(19,8,19,15,MT),c.rect(18,16,19,17,M)),
'pipe':lambda c:c.rect(18,5,19,20,M),
'ropepost':lambda c:(c.rect(18,7,18,20,M),c.ell(18,6,1,1,M),c.rect(17,21,19,21,M),c.line(19,8,22,11,RD)),
'darts':lambda c:(c.line(17,15,21,11,MT),c.px(21,10,M),c.px(22,11,M),c.px(22,10,M)),
'flag':lambda c:(c.line(18,3,18,21,MD),c.rect(19,3,22,6,M)),
'tableleg':lambda c:(c.rect(18,6,18,20,M),c.rect(17,4,19,5,MD)),
'wrench':lambda c:(c.line(18,8,18,19,M),c.rect(17,5,20,7,MD),c.px(18,5,None) if False else None),
'cue':lambda c:(c.line(18,1,18,21,M),c.px(18,0,WH)),
'newspaper':lambda c:(c.rect(18,8,19,17,WH),c.px(18,10,MD),c.px(19,12,MD),c.px(18,14,MD)),
'bikelock':lambda c:(c.rect(17,8,17,12,MT),c.rect(20,8,20,12,MT),c.rect(17,7,20,7,MT),c.rect(17,13,20,14,M)),
'picker':lambda c:(c.line(18,4,18,20,MD),c.rect(17,2,19,3,M),c.px(17,21,M),c.px(19,21,M)),
'lollysign':lambda c:(c.line(18,8,18,21,WH),c.ell(18,4,3,3,RD),c.ell(18,4,2,2,M)),
'crowbar':lambda c:(c.line(18,4,18,20,M),c.px(19,3,M),c.px(20,4,M),c.px(17,20,M)),
# off hand
'lid':lambda c:(c.ell(4,15,3,4,O),c.px(4,15,MD)),
'bumper':lambda c:(c.rect(2,11,5,19,O),c.rect(2,14,5,15,K)),
'torch':lambda c:(c.rect(4,14,5,18,O),c.rect(3,12,6,13,O),c.rect(4,11,5,11,WH)),
'clipboard':lambda c:(c.rect(1,11,5,18,O),c.rect(2,12,4,17,WH),c.px(3,10,MD),c.px(2,14,MD),c.px(3,15,MD)),
'chalkboard':lambda c:(c.rect(0,10,5,17,O),c.rect(1,11,4,16,BOARD),c.px(2,12,WH),c.px(3,14,WH)),
'bottle':lambda c:(c.rect(3,13,5,19,O),c.rect(4,11,4,12,O),c.px(4,10,WH)),
'cashtin':lambda c:(c.rect(1,14,5,18,O),c.line(2,15,4,15,K)),
'boxlid':lambda c:(c.rect(0,11,5,19,O),c.rect(2,14,3,15,WH)),
'umbrella':lambda c:(c.ell(4,10,1,5,O),c.line(4,15,4,19,MD),c.px(5,20,MD)),
'pad':lambda c:(c.rect(0,11,5,19,O),c.px(1,13,dark(O)),c.px(3,13,dark(O)),c.px(2,16,dark(O)),c.px(4,16,dark(O))),
'bell':lambda c:(c.ell(5,15,2,2,O),c.px(5,13,MD)),
'chalk':lambda c:c.rect(5,16,6,17,O),
# body
'hoodie':lambda c:(c.rect(7,9,9,11,T),c.px(12,12,WH),c.px(13,12,WH),c.rect(10,15,13,15,dark(T))),
'jacket':lambda c:(c.rect(8,13,15,13,dark(T)),c.rect(8,15,15,15,dark(T)),c.line(12,11,12,16,MT)),
'hivis':lambda c:(c.rect(8,13,15,13,SIL),c.rect(8,15,15,15,SIL),c.rect(6,14,7,14,SIL),c.rect(16,14,17,14,SIL)),
'tracktop':lambda c:(c.rect(6,12,6,15,WH),c.rect(17,12,17,15,WH),c.line(12,11,12,16,WH)),
'windbreaker':lambda c:(c.rect(8,11,15,12,light(T,.3)) if False else c.line(12,11,12,16,dark(T)),c.px(11,11,WH),c.px(13,11,WH)),
'cloak':lambda c:(c.rect(4,11,7,20,T),c.px(8,11,T)),
'sportshirt':lambda c:(c.px(11,11,WH),c.px(13,11,WH),c.rect(8,13,15,13,WH)),
'fleece':lambda c:(c.line(12,11,12,16,dark(T)),c.rect(9,15,10,15,dark(T)),c.rect(14,15,15,15,dark(T))),
'smock':lambda c:(c.rect(8,11,15,18,T),c.rect(10,15,13,16,dark(T))),
'waistcoat':lambda c:(c.rect(11,11,12,16,WH),c.rect(6,12,7,15,WH),c.rect(16,12,17,15,WH),c.px(12,13,K),c.px(12,15,K)),
'anorak':lambda c:(c.rect(7,9,9,11,T),c.rect(8,11,15,18,T),c.px(12,13,WH),c.px(12,15,WH)),
'apron':lambda c:(c.rect(9,11,14,18,T),c.px(9,10,K),c.px(14,10,K)),
'labcoat':lambda c:(c.rect(8,11,15,19,T),c.line(11,11,12,14,dark(T)),c.line(13,11,12,14,dark(T))),
'overalls':lambda c:(c.rect(9,13,14,17,T),c.line(9,11,9,13,T),c.line(14,11,14,13,T),c.px(10,13,YL),c.px(13,13,YL)),
# legs
'joggers':lambda c:(c.rect(9,18,9,20,WH),c.rect(15,18,15,20,WH)),
'cargo':lambda c:(c.rect(9,19,10,19,dark(Lc)),c.rect(14,19,15,19,dark(Lc))),
'shorts':lambda c:(c.rect(9,20,11,20,SKIN),c.rect(13,20,15,20,SKIN)),
'waders':lambda c:(c.rect(9,14,15,17,Lc),c.line(9,11,9,13,Lc),c.line(14,11,14,13,Lc)),
'tights':lambda c:None,
'kneepads':lambda c:(c.rect(9,19,11,19,MD),c.rect(13,19,15,19,MD)),
'reflective':lambda c:(c.rect(9,20,11,20,SIL),c.rect(13,20,15,20,SIL)),
# feet
'trainers':lambda c:(c.rect(8,22,11,22,WH),c.rect(13,22,16,22,WH)),
'boots':lambda c:(c.rect(9,20,11,20,F),c.rect(13,20,15,20,F),c.px(11,21,MD),c.px(16,21,MD)),
'socks':lambda c:(c.rect(9,21,11,21,F),c.rect(13,21,15,21,F),c.rect(8,22,11,22,WH),c.rect(13,22,16,22,WH)),
'shoes':lambda c:(c.px(10,21,WH),c.px(15,21,WH)),
'wellies':lambda c:(c.rect(9,19,11,20,F),c.rect(13,19,15,20,F)),
'studs':lambda c:(c.px(9,23,K),c.px(11,23,K),c.px(14,23,K),c.px(16,23,K)),
# neck
'pendant':lambda c:(cord(c),c.rect(12,13,12,14,Q)),
'chain':lambda c:cord(c,Q),
'medal':lambda c:(cord(c,RD),c.ell(12,14,1,1,Q)),
'whistle':lambda c:(cord(c),c.rect(12,13,13,13,Q)),
'pouch':lambda c:(cord(c),c.rect(11,13,13,15,Q)),
'lanyard':lambda c:(c.line(10,11,11,15,Q),c.line(14,11,13,15,Q),c.rect(11,15,13,16,WH)),
'bowtie':lambda c:(c.rect(10,11,11,12,Q),c.rect(13,11,14,12,Q),c.px(12,11,dark(Q))),
'key':lambda c:(cord(c),c.rect(12,13,12,15,Q),c.px(13,15,Q)),
'opener':lambda c:(cord(c),c.rect(12,13,13,14,Q)),
'scarf':lambda c:(c.rect(9,10,15,11,Q),c.rect(13,12,14,15,Q)),
'tape':lambda c:(cord(c),c.ell(12,14,1,1,Q)),
'twine':lambda c:cord(c,Q),
'headphones':lambda c:(c.line(7,2,7,0,H),c.rect(8,0,16,0,H),c.line(17,0,17,2,H),c.rect(6,3,7,6,H),c.rect(17,3,18,6,H)),
'tablet':lambda c:(c.rect(0,11,5,18,K),c.rect(1,12,4,17,O),c.px(2,13,WH)),
'door':lambda c:(c.rect(0,9,5,19,O),c.rect(1,10,4,13,dark(O)),c.rect(1,15,4,18,dark(O)),c.px(4,14,YL)),
'bat':lambda c:(c.line(18,14,18,20,M),c.rect(17,4,19,13,M)),
'mallet':lambda c:(c.line(18,6,18,20,M),c.rect(16,2,21,5,M)),
'plank':lambda c:(c.rect(18,4,19,20,M),c.px(18,7,MT),c.px(19,12,MT)),
'belt':lambda c:(c.rect(9,17,15,17,YL),c.px(12,17,WH)),
}
POST={'eyepatch':lambda c:(c.line(8,4,16,6,K),c.rect(15,6,16,7,K))}
BASE=hero()
def diff(name):
    f=LO.get(name);p=POST.get(name)
    c=hero(*( [f] if f else []),post=[p] if p else [])
    rb,_=BASE.export(FIX);ro,P=c.export(FIX)
    extra=[k for k in P if k not in FIX];assert not extra,(name,extra,[P[k] for k in extra])
    out=[]
    for y,(a,b) in enumerate(zip(rb,ro)):
        x=0
        while x<24:
            if a[x]!=b[x]:
                s=x;t=''
                while x<24 and a[x]!=b[x]:t+=b[x];x+=1
                out.append([y,s,t])
            else:x+=1
    return out
if __name__=='__main__':
    names=list(LO)+['eyepatch']
    items=[('base',BASE.export(FIX))]
    for n in names:
        f=LO.get(n);p=POST.get(n);items.append((n,hero(*([f] if f else []),post=[p] if p else []).export(FIX)))
    sheet(items,scale=4,cols=12,path='/tmp/looks.png')
