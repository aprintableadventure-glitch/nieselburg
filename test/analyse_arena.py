import json,sys,statistics as S
R=json.load(open(sys.argv[1]))
N={'0':'Slugger','1':'Sharpshooter','2':'Runner','3':'Scavenger','4':'Doorman','5':'Survivor','0-1':'Big Hitter','0-2':'Brawler','0-3':'Scrapper','0-4':'Bulldozer','0-5':'Prizefighter','1-2':'Skirmisher','1-3':'Bounty Hunter','1-4':'Sentry','1-5':'Watchman','2-3':'Hustler','2-4':'Bodyguard','2-5':'Courier','3-4':'Squatter','3-5':'Forager','4-5':'Juggernaut'}
AR=['hall','garden','yard','cellar','bunker','busstop','bottlebank','carpark','toilet','mkd','home0','home1','home2','roof','busstop*']
TH={'garden':'B','busstop':'B','toilet':'B','home1':'B','busstop*':'B','cellar':'S','carpark':'S','home0':'S','roof':'S'}
med=lambda a:S.median(a) if a else 0
def cell(c,a,k):return med([r[k] for r in R if r['cls']==c and r['area']==a])
print('Kills pro Stunde (Median), K.O. in Klammern')
print(f"{'':13}"+''.join(f"{a[:7]+('/'+TH[a] if a in TH else ''):>11}" for a in AR))
for c,n in N.items():print(f"{n:13}"+''.join(f"{cell(c,a,'kills'):>6.0f}({cell(c,a,'ko'):>2.0f})" for a in AR))
print('\nBosse: Siege von 25 (5 Seeds x 5), Median Rest-HP')
for c,n in N.items():
  out=[]
  for b in ['Big Red','Saint Pidge','Chair Eileen','Big Gaz']:
    rs=[r for r in R if r['cls']==c and r['area']=='BOSS '+b];out.append(f"{sum(r['wins'] for r in rs):>2}/{len(rs)*5} {med([r['bossLeft'] for r in rs])*100:>3.0f}%")
  print(f"{n:13} "+'   '.join(out))
