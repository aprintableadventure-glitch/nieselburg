/* ---------- fishing in the fountain: a rod and bait from Morna, every cast takes castT() seconds and one bait.
   Most casts bring up junk (materials for the tenants' shops, later), coins or fish; sometimes a foe bites and you fight it on the spot ---------- */
const FISH_T=8,MATS={bikechain:{n:'Bike Chain',ic:'chain',c:'#7d838d',fish:1},wheel:{n:'Trolley Wheel',ic:'wheel',c:'#c8323b',fish:1},phone:{n:'Old Phone',ic:'phone',c:'#3a3f47',fish:1},wellie:{n:'Single Wellie',ic:'wellies',c:'#2f6b4a',fish:1},spoon:{n:'Bent Spoon',ic:'spoon',c:'#c9ced6',fish:1},
 can:{n:'Crushed Can',ic:'can',c:'#c8323b'},bottle:{n:'Deposit Bottle',ic:'bottle',c:'#2f8a4a'},cable:{n:'Tangled Cable',ic:'cable',c:'#3a3f47'},battery:{n:'Swollen Battery',ic:'battery',c:'#5aa845'},board:{n:'Circuit Board',ic:'board',c:'#2f8a4a'},
 rags:{n:'Old Clothes',ic:'rags',c:'#8a6ab8'},stuffing:{n:'Puffer Stuffing',ic:'stuffing',c:'#e9ecef'},silk:{n:'Cobweb Silk',ic:'silk',c:'#d7ded9'},feather:{n:'Pigeon Feathers',ic:'feather',c:'#7d8aa0'},yarn:{n:'Knitting Yarn',ic:'yarn',c:'#c58cf2'},
 plank:{n:'Pallet Plank',ic:'plank',c:'#b08a5a'},chairleg:{n:'Chair Leg',ic:'chairleg',c:'#8c5a34'},
 /* P1: only from the bins (scavenging level 10/20/30); never from foes, the fountain, the Scrap Swap or shop gifts */
 wire:{n:'Copper Wire',ic:'cable',c:'#c87533',scav:1},screws:{n:'Screws & Hinges',ic:'bottlecap',c:'#9aa3ad',scav:1},glass:{n:'Glass Shards',ic:'gemround',c:'#9fd8e8',scav:1},
 /* P7b part 2: trade materials. fish = only from the fountain (from fishing level fl), gard = only from the garden (from gardening level gl) */
 seashell:{n:'Seashell',ic:'token',c:'#f0d9c0',fish:1,fl:20},driftwood:{n:'Driftwood',ic:'plank',c:'#9c8f7a',fish:1,fl:30},fishoil:{n:'Fish Oil',ic:'bottle',c:'#d9a24b',fish:1,fl:40},
 fibre:{n:'Plant Fibre',ic:'twine',c:'#8fae5a',gard:1,gl:20},beeswax:{n:'Beeswax',ic:'sweet',c:'#f2c14e',gard:1,gl:30},
 /* P7b part 3: cook = only from the Walentino kitchen (a recipe from cooking level cl, DISH with mat) */
 snacks:{n:'Vending Snacks',ic:'biscuit',c:'#c98a4b',cook:1,cl:30}};
/* materials that only a trade gives: never from the Scrap Swap or as a shop gift */
const matTrade=(k:string)=>{const M=MATS[k];return !!(M&&(M.fish||M.scav||M.gard||M.cook))};
const CATCH=[{k:'mat',id:'bikechain',w:20},{k:'mat',id:'wheel',w:15},{k:'mat',id:'wellie',w:15},{k:'mat',id:'spoon',w:15},{k:'mat',id:'phone',w:10,lv:3,r:1},
 {k:'coins',w:10},{k:'ing',id:'fish',w:10,lv:2},{k:'foe',id:'wetrat',w:8},{k:'foe',id:'carp',w:4,lv:5,r:1},{k:'foe',id:'mergran',w:.6,lv:10,r:1},{k:'gear',w:1.5,lv:4,r:1},
 {k:'mat',id:'seashell',w:8,lv:20},{k:'mat',id:'driftwood',w:6,lv:30},{k:'mat',id:'fishoil',w:4,lv:40}]; /* P7b part 2: lv = fishing level (MATS fl) */ /* gear: a Fisher set piece, only from the fountain */
/* materials (junk for the tenants' shops) live in their own store: MAT_CAP of each kind, more with Morna's storage */
const MAT_CAP=30,matCap=()=>MAT_CAP+mornaUp('mat');
function addMat(id,n){const c=matCap(),h=st.mats[id]||0,add=Math.max(0,Math.min(n,c-h));st.mats[id]=h+add;st.matSeen[id]=1;if(!st.flags.mat1){st.flags.mat1=1;hint('materials')}if(add<n)note(`Your ${MATS[id].n.toLowerCase()} store is full (${c}). Morna sells more storage.`,'bad');return add}
/* 0.83: the angler's notebook, a small skill tree for fishing. One point per fishing level after the first; each note needs the one before it,
   the capstone needs the second note of every branch. Respec is free. */
const FTREE=[
 {b:'Patience',c:'#6fb7ff',n:[{k:'p1',n:'Steady Wrist',d:'Casts 6% faster',e:{fcast:.06}},{k:'p2',n:'Quiet Bench',d:'Casts 6% faster',e:{fcast:.06}},{k:'p3',n:'Second Rod',d:'Idle casts: 12% chance to catch twice',e:{fdbl:.12}},{k:'p4',n:'Regular Spot',d:'Casts 10% faster',e:{fcast:.1}},{k:'p5',n:'Third Rod',d:'Idle casts: another 12% chance to catch twice',e:{fdbl:.12}}]},
 {b:'Know-how',c:'#c58cf2',n:[{k:'k1',n:'Read the Water',d:'Rare bites 25% more often',e:{frare:.25}},{k:'k2',n:'Old Coin Trick',d:'Wishing coins ×1.5',e:{fcoin:.5}},{k:'k3',n:'Fountain Lore',d:'Fountain-only junk: 30% chance of one extra',e:{fmat:.3}},{k:'k4',n:'Mer-Gran’s Gossip',d:'The Mer-Gran bites twice as often',e:{fmer:1}},{k:'k5',n:'Deep Water',d:'Rare bites another 25% more often',e:{frare:.25}}]},
 {b:'Haul',c:'#5fb86c',n:[{k:'h1',n:'Bait Saver',d:'20% chance a cast keeps its bait',e:{fbait:.2}},{k:'h2',n:'Fish Story',d:'+30% fishing XP',e:{fxp:.3}},{k:'h3',n:'Lucky Bait',d:'Fisher set pieces bite twice as often',e:{fgear:1}},{k:'h4',n:'Cool Box',d:'Fish caught ×2',e:{ffish:1}},{k:'h5',n:'Bulk Bait',d:'Another 15% chance a cast keeps its bait',e:{fbait:.15}}]},
 {b:'Hands',c:'#f08a4b',n:[{k:'f1',n:'Calm Hands',d:'By hand: bites move 15% slower',e:{fslow:.15}},{k:'f2',n:'Wide Float',d:'By hand: bigger float',e:{ffloat:.05}},{k:'f3',n:'Strong Line',d:'By hand: the catch bar fills 25% faster and drains slower',e:{fline:.25}},{k:'f4',n:'Patient Hook',d:'By hand: bites move another 15% slower',e:{fslow:.15}},{k:'f5',n:'Landing Net',d:'By hand: 50% chance to get a second go when a catch slips',e:{fnet:.5}}]}];
const FCAP={k:'cap',n:'Local Legend',d:'Idle fishing gets the rare bites of hand fishing',e:{flegend:1},need:['p2','k2','h2','f2']};
const FNODES=Object.fromEntries([...FTREE.flatMap(B=>B.n.map((x,i)=>[x.k,{...x,prev:i?B.n[i-1].k:null,c:B.c}])),[FCAP.k,{...FCAP,c:'#f2c14e'}]]);
const ftOwn=()=>st.fish.tree||(st.fish.tree={});
const ftPts=()=>Math.max(0,st.fish.lv-1)-Object.keys(ftOwn()).filter(k=>ftOwn()[k]&&FNODES[k]).length;
const ftCan=k=>{const N=FNODES[k],T=ftOwn();if(!N||T[k]||ftPts()<1)return false;if(N.need)return N.need.every(x=>T[x]);return !N.prev||T[N.prev]};
/* fishing bonuses: the notebook plus the Fisher set (FT keys start with f) */
const FT=():Dict=>{const o={},add=e=>{for(const[k,v]of Object.entries(e))if(k[0]==='f'&&k!=='fin')o[k]=(o[k]||0)+v};for(const k in ftOwn())if(ftOwn()[k]&&FNODES[k])add(FNODES[k].e);const X=SET_BY.fisher;if(X){const n=setWorn(X);for(const[k,e]of Object.entries(X.b))if(n>=+k)add(e)}{const x=lodgeG('fxp');if(x)o['fxp']=(o['fxp']||0)+x} /* W1: Jürgen's worms */for(const k of ['fxp','frare']){const x=flatV(k);if(x)o[k]=(o[k]||0)+x} /* H1: the aquarium */{const id=st.pets&&st.pets.act;if(id&&PETS[id]&&PETS[id].tr==='fish'&&st.pets.own[id])add(petE(id,st.pets.own[id].lv))} /* Admiral Kipper */return o};
/* P7 finding (19.12.2026): XP per catch grows with the fishing level, so the curve 8*L^1.6 no longer takes ~90 h of pure fishing to 50.
   Base catch XP = 1 + FISH_XP_LV*(level-1): about 8 h to level 30 and 17 h to 50 without bonuses. */
const FISH_XP_LV=.15,fishXpBase=(L=st.fish.lv)=>1+FISH_XP_LV*(L-1);
const fishNeed=L=>Math.round(8*L**1.6),castT=()=>FISH_T*Math.max(.5,1-.02*(st.fish.lv-1))*(1-.1*mornaUp('float'))*(1-(FT().fcast||0));
function fishRoll(boost=1){const L=st.fish.lv,F=FT(),B=(1+.25*mornaUp('float'))*boost*(1+(F.frare||0)),pool=CATCH.filter(x=>!x.lv||L>=x.lv),W=x=>x.w*(x.r?B:1)*(x.id==='mergran'?1+(F.fmer||0):1)*(x.k==='gear'?1+(F.fgear||0):1);let t=0;for(const x of pool)t+=W(x);let r=R()*t;for(const x of pool){r-=W(x);if(r<0)return x}return pool[0]}
/* ---------- materials from foes (MAT_DROP: [material, chance per kill, amount]); elites and harder shifts bring more ---------- */
const MAT_DROP={leglad:[['can',.3],['plank',.08]],footy:[['bottle',.12],['rags',.08]],alarm:[['cable',.12],['battery',.08]],rollman:[['rags',.12]],refill:[['bottle',.1],['can',.06]],toddler:[['stuffing',.08]],stan:[['chairleg',.08],['yarn',.04]],cleaner:[['cable',.1],['rags',.08]],spotter:[['yarn',.1],['feather',.06]],roomba:[['cable',.4],['board',.2],['battery',.2]],spider:[['silk',.06]],matriarch:[['silk',1,3]],bigred:[['silk',1,3]],
 lad:[['can',.3],['bottle',.15],['plank',.05]],smoker:[['can',.2],['plank',.1]],bus:[['plank',.6,3],['battery',.5,2],['can',1,3],['board',.2]],
 kid:[['bottle',.15],['battery',.08]],teen:[['rags',.2],['stuffing',.12],['bottle',.08]],clothesbin:[['rags',1,4],['stuffing',.6,2]],
 trolley:[['can',.1],['cable',.05]],gull:[['feather',.1]],warden:[['board',.4,2],['battery',.2]],
 pigeon:[['feather',.2]],dryer:[['cable',.2],['board',.05]],door:[['board',.5,2],['cable',.5,2]],
 wetrat:[['bottle',.1]],carp:[['bottle',.15]],mergran:[['yarn',1,4]],
 customer:[['bottle',.06]],kiosk:[['cable',.25],['board',.1]],mascot:[['stuffing',.6,3],['rags',.5,2]],
 relative:[['rags',.06]],visitor:[['rags',.08]],inheritor:[['board',.5,2],['battery',.3]],
 trayman:[['chairleg',.06],['yarn',.04]],dinnerlady:[['chairleg',.1]],pudding:[['chairleg',.6,3]],
 temp:[['battery',.06]],manager:[['plank',.08],['board',.05]],matron:[['yarn',.4,2],['cable',.3]],
 commando:[['chairleg',.1],['yarn',.08]],squadron:[['battery',.25]],whisperer:[['feather',.5,2],['yarn',.3]],
 selfiestick:[['cable',.08],['battery',.06]],cobble:[['plank',.06],['rags',.06]],sausagestand:[['battery',.1],['rags',.1]],gargoyle:[['board',.5,2],['cable',.5,2]],
 grudgeswan:[['feather',.08],['rags',.06]],floodgolem:[['plank',.08],['board',.05]],icequeue:[['can',.2],['battery',.1]],bikehydra:[['cable',.5,2],['battery',.5,2]],
 cargobikes:[['cable',.05],['rags',.08]],perfecthedge:[['plank',.12],['yarn',.06]],weedburner:[['can',.25],['bottle',.1]],solargnome:[['battery',.5,2],['cable',.5,2]],
 ridemower:[['cable',.06],['yarn',.06]],adletterbox:[['rags',.08],['can',.06]],gasbarbecue:[['can',.2],['plank',.1]],waterfeature:[['bottle',.5,2],['can',.5,2]],
 cutoutfamily:[['board',.12]],balloonarch:[['yarn',.08],['rags',.06]],wallbox:[['battery',.2],['cable',.1]],heatpump:[['battery',.5,2],['cable',.5,2]],
 numberedbin:[['can',.08],['bottle',.06]],cardstack:[['board',.12]],ebikebattery:[['battery',.2],['cable',.1]],bincalendar:[['board',.5,2],['can',.5,2]],
 wheelbarrow:[['plank',.08],['can',.06]],sitemixer:[['can',.14]],cabledrum:[['cable',.2],['battery',.1]],damppatch:[['plank',.5,2],['rags',.5,2]],
 trampoline:[['rags',.08],['yarn',.06]],springhorse:[['plank',.12]],staticslide:[['battery',.2],['cable',.1]],climbdragon:[['plank',.5,2],['can',.5,2]],
 boundstone:[['plank',.08],['yarn',.06]],soldsign:[['board',.12]],tarboiler:[['can',.2],['plank',.1]],theodolite:[['battery',.5,2],['cable',.5,2]],
 marblecake:[['rags',.08],['can',.06]],lostumbrella:[['rags',.12]],extlead:[['cable',.2],['battery',.1]],coldradiator:[['can',.5,2],['plank',.5,2]],
 smallprint:[['board',.08],['yarn',.06]],ringbinder:[['board',.12]],hotlaminator:[['cable',.2],['battery',.1]],fountainpen:[['board',.5,2],['cable',.5,2]],
 watchshed:[['plank',.08],['board',.06]],netcurtain:[['yarn',.12]],groupchat:[['battery',.2],['cable',.1]],chiminea:[['can',.5,2],['plank',.5,2]],
 rooftruss:[['plank',.08],['can',.06]],swaphat:[['rags',.12]],anglegrinder:[['cable',.2],['battery',.1]],icebucket:[['bottle',.5,2],['can',.5,2]],
 nogames:[['plank',.08],['can',.06]],warnedball:[['rags',.12]],sensorlamp:[['battery',.2],['cable',.1]],nightsprinkler:[['can',.5,2],['bottle',.5,2]],
 haylounge:[['yarn',.08],['plank',.06]],viewkite:[['yarn',.12]],leftoverrockets:[['board',.2],['cable',.1]],uplift:[['cable',.5,2],['battery',.5,2]],
 exampapers:[['rags',.08],['yarn',.04]],oldbackpack:[['bottle',.12],['rags',.06]],goulash:[['can',.25],['bottle',.1]],facultyowl:[['feather',.5,2],['battery',.5,2]],
 yoghurt:[['can',.08],['rags',.06]],lasagne:[['board',.08],['can',.06]],oldkebab:[['can',.2],['rags',.1]],flatcheese:[['rags',.5,2],['can',.5,2]],
 petridish:[['bottle',.12]],labrat:[['cable',.08],['yarn',.06]],centrifuge:[['battery',.2],['cable',.1]],minuseighty:[['battery',.5,2],['bottle',.5,2]],
 foldseat:[['plank',.08],['cable',.06]],sleepbag:[['rags',.12]],powerstrip:[['cable',.2],['battery',.1]],agenda:[['board',.5,2],['rags',.5,2]],
 flytrap:[['can',.08],['yarn',.06]],cactus:[['plank',.14]],growlamp:[['battery',.2],['cable',.1]],orchid:[['bottle',.5,2],['yarn',.5,2]],
 hammock:[['rags',.08],['yarn',.06]],frisbee:[['bottle',.12]],boombox:[['battery',.2],['cable',.1]],hillfire:[['plank',.5,2],['can',.5,2]],
 bunnysuit:[['rags',.08],['yarn',.06]],pipettebot:[['bottle',.12]],cutlaser:[['cable',.2],['battery',.1]],emicroscope:[['cable',.5,2],['battery',.5,2]],
 traytower:[['plank',.08],['can',.06]],borrowspoon:[['can',.12]],forkwave:[['battery',.2],['cable',.1]],saladbar:[['plank',.5,2],['can',.5,2]],
 barriertape:[['rags',.08],['yarn',.06]],cementmixer:[['can',.12]],sitegen:[['battery',.2],['cable',.1]],goldspade:[['plank',.5,2],['cable',.5,2]],
 beanbag:[['stuffing',.12]],cuprun:[['can',.08],['bottle',.06]],discoball:[['battery',.2],['cable',.1]],punchbowl:[['bottle',.5,2],['can',.5,2]],
 rollshelf:[['plank',.08],['board',.06]],overdue:[['board',.12]],copier:[['cable',.2],['battery',.1]],cardcat:[['plank',.5,2],['board',.5,2]],
 ballotbox:[['plank',.08],['can',.06]],motionplane:[['rags',.12]],feedback:[['battery',.2],['cable',.1]],speakerslist:[['rags',.5,2],['plank',.5,2]],
 formcabinet:[['can',.08],['board',.06]],tubemail:[['bottle',.12]],paperjaws:[['cable',.2],['battery',.1]],overheads:[['board',.5,2],['battery',.5,2]],
 beermat:[['rags',.08],['can',.06]],beerbench:[['plank',.12]],stickfish:[['can',.2],['rags',.1]],floodstory:[['plank',.5,2],['can',.5,2]],
 paintchart:[['board',.08],['rags',.06]],lawnbot:[['battery',.14]],moodshower:[['battery',.2],['cable',.1]],archmodel:[['board',.5,2],['cable',.5,2]],
 gummachine:[['can',.08],['cable',.06]],shopdummy:[['rags',.12]],breadoven:[['plank',.2],['can',.1]],closingsale:[['plank',.5,2],['rags',.5,2]],
 videobell:[['cable',.08],['battery',.06]],rowerg:[['cable',.14]],outdoorkitchen:[['battery',.2],['cable',.1]],concierge:[['board',.5,2],['battery',.5,2]],
 outboard:[['can',.08],['cable',.06]],landnet:[['rags',.12]],fishfinder:[['battery',.2],['cable',.1]],clubsmoker:[['plank',.5,2],['can',.5,2]],
 lounger:[['plank',.08],['rags',.06]],flamingo:[['rags',.12]],patioheater:[['can',.2],['cable',.1]],smartmirror:[['battery',.5,2],['cable',.5,2]],
 beerbarrel:[['plank',.08],['can',.06]],depositcrate:[['can',.12]],iceblock:[['can',.2],['rags',.1]],brewkettle:[['can',.5,2],['cable',.5,2]],
 whitenoise:[['battery',.08],['board',.06]],massagechair:[['rags',.12]],decibelmeter:[['battery',.2],['cable',.1]],winefridge:[['board',.5,2],['cable',.5,2]],
 raintub:[['plank',.08],['can',.06]],jacketcrow:[['rags',.12]],lettucefence:[['battery',.2],['cable',.1]],standpipe:[['can',.5,2],['board',.5,2]],
 kinetic:[['can',.08],['cable',.06]],canapes:[['can',.12]],neonword:[['cable',.2],['battery',.1]],reddot:[['board',.5,2],['rags',.5,2]],
 floodsack:[['rags',.12]],oldeel:[['rags',.08],['bottle',.06]],cellarpump:[['can',.2],['cable',.1]],floodsiren:[['battery',.5,2],['cable',.5,2]],
 politedoor:[['plank',.08],['board',.06]],trialbutler:[['battery',.08],['cable',.06]],smarthob:[['cable',.2],['board',.1]],thermostat:[['board',.5,2],['battery',.5,2]],
 audioguide:[['battery',.08],['cable',.06]],loanarmour:[['plank',.06],['board',.06]],gaslamp:[['can',.2],['cable',.1]],charter:[['rags',.5,2],['plank',.5,2]],
 keybox:[['battery',.08],['board',.06]],wheelcase:[['rags',.08],['plank',.06]],checkintab:[['battery',.2],['cable',.1]],fakereview:[['board',.5,2],['battery',.5,2]],
 lovelock:[['cable',.08],['can',.06]],busker:[['plank',.12]],floodlight:[['battery',.2],['plank',.1]],stoneman:[['plank',.5,2],['rags',.5,2]],
 popup:[['rags',.08],['plank',.06]],baristabot:[['battery',.14]],ringlight:[['cable',.2],['battery',.1]],pricingboard:[['board',.5,2],['cable',.5,2]],
 saltsack:[['rags',.08],['plank',.06]],vcturnstile:[['cable',.12]],slideprojector:[['battery',.2],['cable',.1]],objection:[['board',.5,2],['rags',.5,2]],
 smartlock:[['battery',.08],['cable',.06]],linencart:[['rags',.12]],hottub:[['plank',.2],['battery',.1]],guestbook:[['board',.5,2],['rags',.5,2]],
 spiralstair:[['plank',.08],['cable',.06]],towerjackdaw:[['rags',.12]],arrowslit:[['cable',.2],['battery',.1]],listedhearth:[['can',.5,2],['plank',.5,2]],
 scaffold:[['plank',.08],['bottle',.06]],donationbox:[['can',.12]],stainedglass:[['cable',.2],['battery',.1]],restoplan:[['board',.5,2],['rags',.5,2]],
 calendarsync:[['cable',.12]],autoreply:[['battery',.08],['board',.06]],saunapod:[['plank',.2],['battery',.1]],feecalc:[['board',.5,2],['battery',.5,2]],
 tomblid:[['plank',.08],['rags',.06]],cryptbat:[['rags',.12]],candlerack:[['can',.2],['board',.1]],reliquary:[['board',.5,2],['cable',.5,2]],
 standdesk:[['plank',.12]],smartspeaker:[['battery',.08],['board',.06]],serverfan:[['can',.2],['cable',.1]],ratingengine:[['board',.5,2],['battery',.5,2]],
 robovac:[['battery',.08],['board',.06]],tumbledryer:[['plank',.12]],mangle:[['battery',.2],['cable',.1]],minibar:[['board',.5,2],['cable',.5,2]],
 parcel:[['rags',.08],['plank',.06]],palletmimic:[['plank',.14]],forklift:[['battery',.2],['cable',.1]],hermit:[['board',.5,2],['cable',.5,2]],
 clockin:[['battery',.08],['cable',.06]],locker:[['plank',.06],['board',.06]],urn:[['can',.2],['cable',.1]],pie:[['rags',.5,2],['can',.5,2]],
 poster:[['rags',.08],['board',.06]],drone:[['battery',.14]],checkout:[['battery',.2],['cable',.1]],report:[['board',.5,2],['battery',.5,2]],
 flask:[['can',.08],['rags',.06]],picketsign:[['plank',.12]],brazier:[['can',.2],['plank',.1]],rulebook:[['board',.5,2],['rags',.5,2]],
 scanback:[['board',.08],['battery',.06]],picker:[['battery',.14]],conveyor:[['cable',.2],['battery',.1]],orgchart:[['board',.5,2],['cable',.5,2]],
 cranehook:[['cable',.08],['plank',.06]],lashing:[['rags',.12]],foghorn:[['battery',.2],['cable',.1]],minutes:[['board',.5,2],['rags',.5,2]],
 sorterarm:[['battery',.08],['cable',.06]],tapegun:[['board',.12]],shrinkwrap:[['can',.2],['battery',.1]],dashboard:[['board',.5,2],['battery',.5,2]],
 boxstack:[['plank',.08],['cable',.06]],gullsteward:[['rags',.12]],reefer:[['cable',.2],['battery',.1]],galley:[['can',.5,2],['plank',.5,2]],
 dvan:[['battery',.08],['board',.06]],cargobike:[['plank',.12]],charger:[['battery',.2],['cable',.1]],fridgelorry:[['board',.5,2],['cable',.5,2]],
 skittles:[['plank',.08],['bottle',.06]],bingo:[['board',.12]],jukebox:[['cable',.2],['battery',.1]],tombola:[['can',.5,2],['rags',.5,2]],
 chairstack:[['plank',.08],['rags',.06]],megaphone:[['battery',.12]],duplicator:[['can',.2],['board',.1]],faxmachine:[['board',.5,2],['cable',.5,2]],
 gridshuttle:[['battery',.08],['board',.06]],shelftower:[['plank',.12]],blastfreezer:[['can',.2],['cable',.1]],digitaltwin:[['board',.5,2],['battery',.5,2]],
 fridgemimic:[['cable',.1],['glass',.06]],sortbot:[['wire',.1],['screws',.06]],bulkysofa:[['stuffing',.5,3],['screws',.5,2]],
 bucketcrab:[['seashell',.1],['driftwood',.06]],wisheel:[['fishoil',.08],['bikechain',.06]],wellkeeper:[['seashell',.5,3],['fishoil',.5,2]],
 runcrate:[['plank',.1],['rags',.06]],starter:[['bottle',.08],['can',.06]],stockpot:[['can',.5,3],['plank',.5,2]],
 wormball:[['fibre',.1],['beeswax',.04]],heaprat:[['fibre',.08],['rags',.06]],badger:[['fibre',.5,3],['beeswax',.5,2]],
 depositbox:[['glass',.1],['board',.06],['cable',.04]],coinsorter:[['battery',.08],['cable',.06],['glass',.04]],goldtrolley:[['board',.5,4],['battery',.5,3]],
 rotpumpkin:[['fibre',.1],['beeswax',.06],['rags',.04]],fruitflies:[['fibre',.08],['beeswax',.06],['plank',.04]],slurrytank:[['fibre',.5,4],['beeswax',.5,3]],
 dishwasher:[['can',.1],['plank',.06],['bottle',.04]],flambe:[['bottle',.08],['rags',.06],['can',.04]],deepfryer:[['can',.5,4],['plank',.5,3]],
 swimtrolley:[['bikechain',.1],['driftwood',.06],['wheel',.04]],keyshoal:[['fishoil',.08],['seashell',.06],['phone',.04]],sunkferry:[['driftwood',.5,4],['fishoil',.5,3]],
 binbag:[['wire',.1],['screws',.06],['stuffing',.04]],gasbubble:[['glass',.08],['battery',.06],['cable',.04]],compactor:[['screws',.5,4],['wire',.5,3]],
 revdoor:[['glass',.1],['board',.06],['cable',.04]],qticket:[['battery',.08],['cable',.06],['board',.04]],nightsafe:[['board',.5,4],['battery',.5,3]],
 tunnelworm:[['fibre',.1],['beeswax',.06],['rags',.04]],helmetmole:[['fibre',.08],['rags',.06],['plank',.04]],rootball:[['fibre',.5,4],['beeswax',.5,3]],
 icebag:[['can',.1],['bottle',.06],['plank',.04]],rogueice:[['bottle',.08],['rags',.06],['can',.04]],freezerdoor:[['can',.5,4],['plank',.5,3]],
 canalmud:[['driftwood',.1],['wellie',.06],['seashell',.04]],lockpike:[['fishoil',.08],['bikechain',.06],['phone',.04]],narrowboat:[['driftwood',.5,4],['fishoil',.5,3]],
 tipmagnet:[['screws',.1],['wire',.06],['battery',.04]],baler:[['stuffing',.08],['glass',.06],['board',.04]],tippiano:[['wire',.5,4],['glass',.5,3]],
 nguard:[['glass',.1],['battery',.04]],cashcounter:[['board',.08],['cable',.06]],lasergrid:[['board',.5,3],['battery',.5,2]],
 cableloom:[['cable',.12]],chatbot:[['battery',.08],['board',.06]],serverrack:[['battery',.2],['cable',.1]],aiassist:[['board',.5,2],['battery',.5,2]],
 pidge:[['feather',1,6]],eileen:[['yarn',1,6],['chairleg',1,4]],gaz:[['can',1,6],['plank',1,4]]};
for(const k in MAT_DROP)MON[k].mt=MAT_DROP[k];
const matIc=(id,px=24)=>{const M=MATS[id];return spr('ic:'+M.ic,px,{a:M.c,b:dk(M.c),c:lt(M.c)})};

