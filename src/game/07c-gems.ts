/* ---------- E6 part 1 (18.12.2026): sockets and stat gems (own names) ----------
   Sockets: only gear from the areas after Big Gaz (the regions) has sockets: 1 per item, body armour and real two-handers 2 (GEM_SOCK_ITEM,
   built from the region areas' foe and boss drops, their legends and the region sets). Gear from the block, the square and the street has none,
   old finds in a save included. Region gear in older saves gets its sockets too, because the number comes from the item id (sockN).
   Gems: each gives one value from the shared stat list (E0) in five tiers (GEM_TX). They drop only in the regions (GEM_CH per kill, more from rare
   foes and bosses); the tier follows the item level of the drop (GEM_IL), so night shifts drop better gems. Gems wait in a pouch (st.gems,
   up to GEM_CAP; a full pouch sells the weakest). Socketed gems sit in it.gm (one entry per socket, null = empty) and count while the item is worn
   (not in a blocked off hand). Putting a gem in is free; taking one out of an item you keep costs coins (GEM_OUT, a money sink for B7).
   Selling an item gives its gems back to the pouch for free; the buttons that sell many items at once skip items with gems.
   Skill gems (an extra active skill) and crafting/upgrading at the jeweller come later (E6 part 2, J1). */
type GemDef={n:string,k:string,v:number,c:string,ic:string,d:string};
const GEMS:Dict<GemDef>={
 ringpull:{n:'Ring-Pull Ruby',k:'dmgP',v:.03,c:'#d2394a',ic:'gem',d:'A can ring-pull, polished until it believed it was precious.'},
 seaglass:{n:'Sea Glass Sapphire',k:'accP',v:.04,c:'#3f7fd8',ic:'gemround',d:'A bottle bottom the harbour spent thirty years rounding off.'},
 bubblepearl:{n:'Bubble-Wrap Pearl',k:'hpP',v:.03,c:'#e8e4da',ic:'gemround',d:'One unpopped bubble, kept for emergencies.'},
 catseye:{n:'Cat’s-Eye Reflector',k:'evaP',v:.04,c:'#f2b33d',ic:'gemround',d:'Prised out of the road. Still watching.'},
 gritbin:{n:'Grit-Bin Granite',k:'defP',v:.04,c:'#8f8a80',ic:'gem',d:'The council’s finest grit, fused into one stubborn lump.'},
 dashamber:{n:'Dashboard Amber',k:'aspd',v:.015,c:'#e0862f',ic:'gem',d:'A fly in a dashboard air freshener, forever on the go.'},
 scratchdia:{n:'Scratch-Card Diamond',k:'crit',v:.01,c:'#bfe6f2',ic:'gem',d:'The silver bit from a winning card. Nobody knows which one.'},
 kettlejade:{n:'Kettle-Scale Jade',k:'regenI',v:.06,c:'#5fae78',ic:'gemround',d:'Limescale from the canteen urn. It has healing properties, says Brunhilde.'},
 fridgegarnet:{n:'Fridge-Magnet Garnet',k:'resF',v:.04,c:'#b8323a',ic:'gemround',d:'A souvenir magnet that survived three house fires.'},
 icecube:{n:'Ice-Cube Quartz',k:'resC',v:.04,c:'#9fd6ef',ic:'gem',d:'An ice cube from the cold store that refuses to melt.'},
 fusetopaz:{n:'Fuse-Box Topaz',k:'resL',v:.04,c:'#e6cf3a',ic:'gem',d:'A ceramic fuse that blew so often it grew a thick skin.'},
 libcard:{n:'Library-Card Lapis',k:'xp',v:.02,c:'#2f4fa8',ic:'gemround',d:'An overdue library card. The fines are educational.'}};
const GEM_TX=[1,1.35,1.7,2.1,2.5],GEM_TN=['Chipped','Scuffed','Polished','Flawless','Show-Home'],GEM_IL=[0,290,360,440,560],GEM_TMAX=5;
const GEM_CH=1/400,GEM_RARE=20,GEM_BOSS=.25,GEM_CAP=30,GEM_OUT=[500,1000,2000,4000,8000],GEM_SELL=[50,100,200,400,800];
/* item ids that come with sockets: everything that drops in the regions */
const GEM_SOCK_ITEM:Dict<number>={};
for(const A of AREAS){if(!A.reg)continue;for(const[m]of A.sp||[])for(const[id]of(MON[m]&&MON[m].d)||[])GEM_SOCK_ITEM[id]=1;
 if(A.boss&&MON[A.boss])for(const[id]of MON[A.boss].d||[])GEM_SOCK_ITEM[id]=1;for(const id of A.uq||[])GEM_SOCK_ITEM[id]=1}
for(const X of SETS)if(X.reg)for(const id of X.items)GEM_SOCK_ITEM[id]=1;
const sockN=(it:Dict)=>it&&ITEMS[it.id]&&GEM_SOCK_ITEM[it.id]?(ITEMS[it.id].sl==='body'||isTh(it)?2:1):0;
const gemBag=():Dict[]=>st.gems||(st.gems=[]);
const gemVal=(g:Dict)=>{const G=GEMS[g.g];return G?Math.round(G.v*GEM_TX[Math.min(GEM_TMAX,g.t)-1]*1e4)/1e4:0};
const gemE=(g:Dict):Dict=>{const G=GEMS[g.g];return G?{[G.k]:gemVal(g)}:{}};
const gemName=(g:Dict)=>GEMS[g.g]?`${GEM_TN[g.t-1]} ${GEMS[g.g].n}`:'?';
const gemTier=(il:number)=>{let t=0;for(const x of GEM_IL)if(il>=x)t++;return Math.max(1,Math.min(GEM_TMAX,t))};
/* the sockets of an item as an array (null = empty); grows it.gm if needed */
function gemSocks(it:Dict):Dict[]{const n=sockN(it);if(!n)return[];const g=it.gm||[];while(g.length<n)g.push(null);if(g.length>n)g.length=n;it.gm=g;return g}
const hasGems=(it:Dict)=>!!(it&&it.gm&&it.gm.some(Boolean));
/* add a gem to the pouch; a full pouch sells the weakest gem (the new one included) */
function gemAdd(g:Dict):string{const P=gemBag();P.push(g);if(P.length<=GEM_CAP)return '';let w=0;P.forEach((x,i)=>{if(x.t<P[w].t)w=i});const x=P.splice(w,1)[0],c=GEM_SELL[x.t-1];st.coins=r2(st.coins+c);return ` (pouch full, sold ${gemName(x)} for ${fmt(c)} coins)`}
/* a gem drops: random kind, tier from the drop's item level */
function dropGem(il:number):string{const ks=Object.keys(GEMS),g={uid:st.nid++,g:ks[fl(R()*ks.length)],t:gemTier(il)};(st.gemSeen||(st.gemSeen={}))[g.g]=1;const x=gemAdd(g);hint('gems');return gemName(g)+x}
/* worn items with sockets, in slot order */
const gemWorn=()=>Object.entries(st.eq).filter(([sl,it])=>it&&sockN(it)&&!(sl==='off'&&thMain()));
/* put pouch gem uid into socket i of the worn item in slot sl (only into an empty socket) */
function gemPut(uid:number,sl:string,i:number):boolean{const it=st.eq[sl],P=gemBag(),j=P.findIndex(g=>g.uid===uid);if(!it||j<0)return false;const S=gemSocks(it);if(i<0||i>=S.length||S[i])return false;S[i]=P.splice(j,1)[0];SC=null;return true}
const gemOutCost=(g:Dict)=>GEM_OUT[Math.min(GEM_TMAX,g.t)-1];
/* take the gem out of socket i of the worn item in slot sl, for coins */
function gemTake(sl:string,i:number):boolean{const it=st.eq[sl];if(!it)return false;const S=gemSocks(it),g=S[i];if(!g)return false;const c=gemOutCost(g);if(st.coins<c||gemBag().length>=GEM_CAP)return false;
 st.coins=r2(st.coins-c);st.gemSpent=r2((st.gemSpent||0)+c);S[i]=null;gemBag().push(g);SC=null;return true}
/* an item leaves the inventory (sold): its gems go back to the pouch */
function gemsBack(it:Dict):number{if(!hasGems(it))return 0;let n=0;for(const g of it.gm)if(g){gemAdd(g);n++}it.gm=[];return n}
function gemSell(uid:number):boolean{const P=gemBag(),j=P.findIndex(g=>g.uid===uid);if(j<0)return false;const c=GEM_SELL[P[j].t-1];P.splice(j,1);st.coins=r2(st.coins+c);return true}
/* the values of all gems in worn items (used by stats()) */
function gemStats(it:Dict):Dict|null{if(!hasGems(it))return null;const t:Dict={};for(const g of it.gm)if(g)for(const[k,v]of Object.entries(gemE(g)))t[k]=(t[k]||0)+(v as number);return t}
/* J1 (18.12.2026): the Jeweller. The empty shop between the Walentino and MKD on the street map stays boarded up until Big Gaz is beaten;
   then Krystal moves in (scene 'jeweller', Gazette). Her shop is a pseudo-area like Morna ('jeweller'). Part 1: rerolling (E3) and taking gems
   out of sockets moved here from the bag and the Hero tab; putting gems in stays free under Equipment. Gem crafting and her 10 shop steps come in part 2. */
const JEWEL={n:'Krystal Clear Jewellers',who:'krystal',x:320,y:96,c:'#7ad1d9',
 d:'Gems cut, set and unset. Rerolls while you wait. Cash only, receipts on request, requests discouraged.',
 shut:'An empty shop with boarded-up windows and a blank sign. Mrs Birzer calls it “a creative retail opportunity”.'};
const jewelOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&st.flags&&st.flags.boss_busstop);
