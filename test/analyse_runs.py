import json,sys,statistics as S
f=sys.argv[1];R=[json.loads(l) for l in open(f)]
N={'0':'Slugger','1':'Sharpshooter','2':'Runner','3':'Scavenger','4':'Doorman','5':'Survivor','0-1':'Big Hitter','0-2':'Brawler','0-3':'Scrapper','0-4':'Bulldozer','0-5':'Prizefighter','1-2':'Skirmisher','1-3':'Bounty Hunter','1-4':'Sentry','1-5':'Watchman','2-3':'Hustler','2-4':'Bodyguard','2-5':'Courier','3-4':'Squatter','3-5':'Forager','4-5':'Juggernaut'}
med=lambda a:(S.median(a) if a else None)
def lvat(r,h):
  for x in r['hours']:
    if x['h']>=h-0.01:return x['l']
  return r['lvl']
def hat(r,L):
  for x in r['snaps']:
    if x['l']>=L:return x['h']
  return None
print(f"{'class':13} n  BigRed      Pidge       Eileen      Gaz           L@50 L@100 L@200 L@300  h@L215  KO")
allL200=[];allh215=[]
for c in N:
  rs=[r for r in R if r['cls']==c]
  if not rs:continue
  def b(n):
    w=[r['first'][n] for r in rs if n in r.get('first',{})]
    if not w:return f"{'-':11}"
    return f"{med([x['lvl'] for x in w]):>4.0f}/{med([x['h'] for x in w]):>5.0f}h({len(w)})"[:11].ljust(11)
  L=lambda h:med([lvat(r,h) for r in rs]);h215=[hat(r,215) for r in rs];h215=[x for x in h215 if x]
  allL200+= [lvat(r,200) for r in rs];allh215+=h215
  print(f"{N[c]:13} {len(rs)}  {b('Big Red')} {b('Saint Pidge')} {b('Chair Eileen')} {b('Big Gaz')}  {L(50):>4.0f} {L(100):>5.0f} {L(200):>5.0f} {L(300):>5.0f}  {(med(h215) or 0):>6.0f} {med([r['ko'] for r in rs]):>4.0f}")
print('all: median L@200h',med(allL200),' median h to L215',med(allh215),' runs',len(R))
g=[r['first']['Big Gaz'] for r in R if 'Big Gaz' in r.get('first',{})];print('Gaz won',len(g),'median lvl',med([x['lvl'] for x in g]),'median h',med([x['h'] for x in g]))
# hero stats at levels
for L0 in (50,100,150,200,300):
  xs=[next((x for x in r['snaps'] if x['l']>=L0),None) for r in R];xs=[x for x in xs if x]
  if xs:print(f"L{L0}: hp {med([x['hp'] for x in xs]):.0f} dmax {med([x['dmax'] for x in xs]):.0f} acc {med([x['acc'] for x in xs]):.0f} eva {med([x['eva'] for x in xs]):.0f} def {med([x['def'] for x in xs]):.0f} int {med([x['int'] for x in xs])}")
