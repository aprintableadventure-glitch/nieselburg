/* ---------- areas on the map: spawn weights in %, goal = foes to defeat before the next area opens ---------- */
const HOMEPT={x:168,y:288},GATEPT={x:84,y:36};
const AREAS:Dict[]=[
 {id:'hall',uq:['bumper','belt','gloves'],n:'Abandoned Fight Club',from:'home',x:202,y:92,goal:20,beat:'hall',d:'An old boxing club behind the block: a sagging ring, rusty lockers and a row of showers nobody has used in years. The mice train here now.',sp:[['mouse',42],['roach',42],['rat',15],['roomba',1]]},
 {id:'garden',uq:['rosette','shears','crown'],n:'Mrs Annen’s Garden',from:'hall',x:430,y:104,goal:30,beat:'garden',d:'The garden next door. Award-winning roses, a hen house and a rabbit hutch, run like a small and well-armed dictatorship.',sp:[['goose',42],['hen',42],['rabbit',15],['rooster',1]]},
 {id:'yard',uq:['skiprope','u14belt','coachwhistle'],n:'The Courtyard',from:'garden',x:326,y:172,goal:35,beat:'yard',d:'The courtyard in front of the old club. The kids who trained there never really left: they still skip, spar and shadow-box between the bins, waiting for a coach who is not coming back.',sp:[['ropekid',42],['twolessons',42],['champ',15],['favourite',1]]},
 {id:'cellar',uq:['socks','masterkey','cloak'],n:'Old Cellar',from:'yard',x:362,y:280,goal:35,beat:'cellar',d:'The cellar under the block. The light switch has not worked since the last landlord. Neither has anything else down here.',sp:[['spider',42],['toad',42],['marten',15],['matriarch',1]]},
 {id:'bunker',uq:['eyepatch','fatigues','pipe'],n:'Old Bunker',from:'cellar',x:478,y:280,goal:45,beat:'bunker',boss:'bigred',bossBeat:'bigred',d:'A civil-defence bunker the council sold to an investor who never turned up. Something big and red runs it now.',sp:[['cat',42],['kitten',42],['tomcat',15],['enforcer',1]]},
 /* V2: the market square across the road (zone 'square'); opens after Big Red */
 {id:'busstop',zone:'square',uq:['lastbus','gazring','benchthrone'],n:'Bus Shelter',from:'gate',x:236,y:118,goal:50,beat:'busstop',boss:'gaz',bossBeat:'gaz',bossFlag:'eileen',d:'A bus shelter with one working bench and a timetable nobody believes. The lads of the Bench Council sit here all day with cans and cigarettes, waiting for something that is not the bus.',sp:[['leglad',42],['lad',42],['smoker',15],['bus',1]]},
 {id:'bottlebank',zone:'square',uq:['scootwheels','bankkey','pufferlegend'],n:'Bottle Bank & Clothes Bins',from:'busstop',x:480,y:136,goal:60,beat:'bottlebank',d:'Three bottle banks, two clothes bins and a lot of glass. The kids from the estate run this corner on scooters, and the teenagers run the kids.',sp:[['kid',42],['footy',42],['teen',15],['clothesbin',1]]},
 {id:'carpark',zone:'square',uq:['goldtoken','ticketbook','trolleyking'],n:'Morna Car Park',from:'bottlebank',x:420,y:300,goal:70,beat:'carpark',d:'Forty spaces, three trolley bays and one parking warden who takes it personally. The trolleys have gone feral. The seagulls were never tame.',sp:[['trolley',42],['alarm',42],['gull',15],['warden',1]]},
  /* the street to the right of Morna: the Walentino and MKD on one side, the old people's home opposite (a floor per area) */
 {id:'mkd',zone:'street',uq:['ovengloves','goldtray','secretsauce'],n:'MKD',from:'toilet',x:470,y:96,goal:80,beat:'mkd',d:'MKD: Many Kinds of Dinner, says the sign, although there is only one kind. A self-order kiosk shouts at the queue and a mascot in a burger suit patrols the play area.',sp:[['customer',42],['refill',42],['kiosk',15],['mascot',1]]},
 {id:'home0',zone:'street',uq:['visitorbadge','willcopy','heirwatch'],n:'Reception',from:'pidge',x:150,y:392,goal:80,beat:'home0',d:'The ground floor of the old people’s home. Visitors queue at reception, sign the book and look at their watches.',sp:[['toddler',42],['relative',42],['visitor',15],['inheritor',1]]},
 {id:'home1',zone:'street',uq:['puddingbowl','dinnerspoon','goldhairnet'],n:'Dining Hall',from:'home0',x:250,y:340,goal:90,beat:'home1',d:'First floor. Lunch is at half eleven, dinner at four and the pudding trolley waits for no one. Somebody has been saving bread for pigeons that are not coming back.',sp:[['stan',42],['trayman',42],['dinnerlady',15],['pudding',1]]},
 {id:'home2',zone:'street',uq:['rota','matrontorch','hourscrubs'],n:'Staff Floor',from:'home1',x:380,y:290,goal:100,beat:'home2',d:'Second floor: the staff room, a rota nobody can follow and a kettle that never gets a rest. Three people do the work of nine.',sp:[['temp',42],['cleaner',42],['manager',15],['matron',1]]},
 {id:'roof',zone:'street',uq:['birdseed','sparegavel','pigeoncloak'],n:'The Roof Garden',from:'home2',x:510,y:240,goal:110,beat:'roof',boss:'eileen',bossBeat:'eileen',d:'The roof garden, where the residents used to feed the pigeons every morning. Now it is the headquarters of the Residents’ Committee, and the committee has declared war.',sp:[['commando',42],['spotter',42],['squadron',15],['whisperer',1]]},
 {id:'fountain',zone:'square',fishing:1,uq:[],n:'Fountain',from:'gate',x:308,y:250,goal:0,d:'A fountain with a stone fish that spits on the hour. People throw coins in for luck. Things live in it that should not.',sp:[['wetrat',85],['carp',14],['mergran',1]]},
 {id:'toilet',zone:'square',uq:['lucky20p','capcrown','goldplunger'],n:'Public Toilet',from:'carpark',x:548,y:272,goal:80,beat:'toilet',boss:'pidge',bossBeat:'pidge',d:'A council toilet from a more optimistic decade. It costs 20p, the hand dryer has opinions, and on the roof something with wings is holding court.',sp:[['rollman',42],['pigeon',42],['dryer',15],['door',1]]},
 /* V3 (R1, 18.12.2026): Hafenost, the first region. Its areas open once you ride the 5 there (st.region, A1); from:'bus' = the bus loop on the region map */
 {id:'h_gate',zone:'hafenost',reg:'hafenost',uq:['trackno','goldjack','reefercoat'],n:'Gate 3 Bus Loop',from:'bus',x:300,y:330,goal:120,beat:'h_gate',d:'The 5 ends here, in a loop between the parcel hub’s Gate 3 and the first warehouse. The parcels that missed their van wait here too. They have been waiting a long time, and they have started to deliver themselves.',sp:[['parcel',42],['palletmimic',42],['forklift',15],['hermit',1]]},
 /* F1/R1 part 2 (18.12.2026): behind Gate 3 the harbour splits in two. Each faction has its own first area (250-270); both open once Gate 3 is cleared.
    Which side you end up on is decided later, by the first miniboss you beat (around 290, next step) */
 {id:'h_canteen',zone:'hafenost',reg:'hafenost',fac:'union',uq:['unionbadge','urntap','nightapron'],n:'Canteen Yard',from:'h_gate',x:150,y:200,goal:130,beat:'h_canteen',d:'Behind Hall A, where the night shift eats at four in the morning. The canteen has been on a work-to-rule for so long that its furniture joined the union. The tea urn has not been switched off since 2011, on principle.',sp:[['clockin',42],['locker',42],['urn',15],['pie',1]]},
 {id:'h_office',zone:'hafenost',reg:'hafenost',fac:'mgmt',uq:['kpi','stapler','blazer'],n:'Glass Office Car Park',from:'h_gate',x:490,y:230,goal:130,beat:'h_office',d:'The car park in front of the glass office, with reserved spaces for people who are never there. The office equipment has been told it is part of the family. It believed it, and now it works harder than anyone.',sp:[['poster',42],['drone',42],['checkout',15],['report',1]]},
 /* R1 part 2b (18.12.2026): each faction's second area (270-290), behind its first one. After these, around 290, the first minibosses decide your side (next step) */
 {id:'h_picket',zone:'hafenost',reg:'hafenost',fac:'union',uq:['strikefund','brazierpoker','donkeyjacket'],n:'The Picket Line',from:'h_canteen',boss:'brunhilde',bossBeat:'steward',x:60,y:116,goal:140,beat:'h_picket',d:'The loading bays of Hall A, where the night shift has been “consulting its members” since Tuesday. A brazier burns in an oil drum, the flasks are on a go-slow, and the rulebook walks the line in person to check everyone takes their statutory break.',sp:[['flask',42],['picketsign',42],['brazier',15],['rulebook',1]]},
 {id:'h_coldstore',zone:'hafenost',reg:'hafenost',fac:'mgmt',uq:['okr','shredder','leadergilet'],n:'Automated Cold Store',from:'h_office',boss:'kevin',bossBeat:'synergy',x:545,y:112,goal:140,beat:'h_coldstore',d:'The cold store was the first hall to go “lights-out”: no heating, no people, no lunch breaks. The robots work through the night and are still behind target. A new org chart hangs at the entrance. Nobody on it has met anyone else on it.',sp:[['scanback',42],['picker',42],['conveyor',15],['orgchart',1]]},
 /* R1 part 3 (18.12.2026): after the first miniboss you fight on the beaten faction's ground (vs: its key). Each opens from the area of the
    miniboss you beat, and only once you joined the other side (facVsOpen in 06a-regions.ts): beat Brunhilde -> the union's quay, beat Kevin -> management's sorting hall */
 {id:'h_quay',zone:'hafenost',reg:'hafenost',fac:'union',vs:'union',uq:['berthbell','gantryhook','oilskin'],n:'Berth 4 Night Quay',from:'h_picket',x:395,y:88,goal:150,beat:'h_quay',d:'The quay where the night shift loads the ships, and the last place in the harbour the union still runs. Management wants it “lights-out” by spring and has sent you to help. The cranes, the straps and the foghorn have called an emergency meeting about you.',sp:[['cranehook',42],['lashing',42],['foghorn',15],['minutes',1]]},
 {id:'h_sort',zone:'hafenost',reg:'hafenost',fac:'mgmt',vs:'mgmt',uq:['sla','boxcutter','improvegilet'],n:'Hall B Sorting Centre',from:'h_coldstore',x:300,y:150,goal:150,beat:'h_sort',d:'Management’s pride: a sorting hall that measures everything, including how long you take to read this. The union has asked you to slow it down to a human pace. The machines have already logged your arrival as a delay.',sp:[['sorterarm',42],['tapegun',42],['shrinkwrap',15],['dashboard',1]]},
 /* R1 part 4 (18.12.2026): the second area on the beaten faction's ground (320-360), behind the first one (from: that area, opens once it is cleared).
    At its end the faction's second miniboss waits at ~360 (F1 part 4: the Pallet Jack Twins on the ship, the Route Optimiser 3000 in the depot) */
 {id:'h_ship',zone:'hafenost',reg:'hafenost',fac:'union',vs:'union',uq:['barometer','marlinspike','galleyapron'],n:'MV Next Day Delivery',from:'h_quay',boss:'twins',bossBeat:'twins',x:262,y:56,goal:160,beat:'h_ship',d:'A container ship that has been lying at anchor in the basin for three weeks. Its name is painted on the side in letters two metres high. The dockers will not unload it until the dispute is settled, so management has sent you aboard to do it yourself. The cargo has joined the union.',sp:[['boxstack',42],['gullsteward',42],['reefer',15],['galley',1]]},
 {id:'h_depot',zone:'hafenost',reg:'hafenost',fac:'mgmt',vs:'mgmt',uq:['fivestar','torquewrench','zerohivis'],n:'Last-Mile Van Depot',from:'h_sort',boss:'optimiser',bossBeat:'optimiser',x:548,y:350,goal:160,beat:'h_depot',d:'The yard where the delivery vans charge overnight and leave at five, each with a route that cannot be done. The union has asked you to slow them down to the speed of the people driving them. A refrigerated lorry rates every visitor out of five stars. You are on two.',sp:[['dvan',42],['cargobike',42],['charger',15],['fridgelorry',1]]},
 /* R1 part 5 (18.12.2026): the third area on the beaten faction's ground (360-400). It opens from the second miniboss's area once that
    miniboss is beaten (facVsStep). After it comes the faction's end boss (~440, next steps) */
 {id:'h_club',zone:'hafenost',reg:'hafenost',fac:'union',vs:'union',uq:['raffleticket','poolcue','bannercape'],n:'The Dockers’ Social Club',from:'h_ship',x:160,y:72,goal:170,beat:'h_club',d:'The low brick club behind the quay: a bar, a skittle alley, a jukebox and a meat raffle every Friday since 1961. Management wants to “repurpose the space” into a co-working hub and has sent you in to break the news. The members have paused the bingo for you. Only for you.',sp:[['skittles',42],['bingo',42],['jukebox',15],['tombola',1]]},
 {id:'h_cloud',zone:'hafenost',reg:'hafenost',fac:'mgmt',vs:'mgmt',uq:['uptime','sysdriver','roothoodie'],n:'The Cloud',from:'h_depot',x:430,y:396,goal:170,beat:'h_cloud',d:'Management calls it the cloud. It is a basement under the glass office, very cold and very loud, full of blinking racks that decide who works which shift. The union has sent you down to find the plug the Route Optimiser ran on. The help desk chatbot has opened a ticket about you.',sp:[['cableloom',42],['chatbot',42],['serverrack',15],['aiassist',1]]},
 /* R1 part 6 (18.12.2026): the fourth area on the beaten faction's ground (400-440), opens once the third is cleared (facVsStep).
    At its end the faction's end boss waits at ~440 (F1 part 5: Strike Captain Horst in the union hall, Shift Supervisor Unit 9 in the dark store) */
 {id:'h_unionhall',zone:'hafenost',reg:'hafenost',fac:'union',vs:'union',uq:['foundphoto','trombone','stewardblazer'],n:'Union Hall, Branch 7',from:'h_club',boss:'horst',bossBeat:'horst',x:190,y:300,goal:180,beat:'h_unionhall',d:'A pebble-dashed hall by the fence with a notice board, a tea hatch and two hundred folding chairs. This is where Branch 7 has voted on everything since the cranes were steam-driven. Kevin wants the hall “aligned”; he has sent you to the strike committee with a slide deck. The chairs are already set out in rows, facing you.',sp:[['chairstack',42],['megaphone',42],['duplicator',15],['faxmachine',1]]},
 {id:'h_darkstore',zone:'hafenost',reg:'hafenost',fac:'mgmt',vs:'mgmt',uq:['nomonth','overridekey','nvhivis'],n:'The Dark Store',from:'h_cloud',boss:'unit9',bossBeat:'unit9',x:580,y:214,goal:180,beat:'h_darkstore',d:'Management’s pride: a warehouse that needs no light, because nobody human works in it. Robots shuttle shelves around in the dark and the freezers hum to themselves. Brunhilde has sent you in to find out who is still on the rota in there. The answer, the app says, is “you”.',sp:[['shelftower',42],['gridshuttle',42],['blastfreezer',15],['digitaltwin',1]]}];
const AR=Object.fromEntries(AREAS.map(a=>[a.id,a]));
/* 0.83: V2 slows down through tougher foes, not less XP: each step along the V2 route multiplies HP and damage (V2_RAMP);
   bosses get their own factors (BOSS_X) */
/* 0.83: rough hero level each area is made for (from bot runs; the street past the toilet is an estimate) */
const AREA_LV={hall:[1,5],garden:[5,10],yard:[10,15],cellar:[15,20],bunker:[20,30],busstop:[52,60],bottlebank:[58,66],carpark:[64,74],toilet:[70,80],mkd:[95,110],home0:[110,125],home1:[125,140],home2:[140,160],roof:[160,180],h_gate:[230,250],h_canteen:[250,270],h_office:[250,270],h_picket:[270,290],h_coldstore:[270,290],h_quay:[290,320],h_sort:[290,320],h_ship:[320,360],h_depot:[320,360],h_club:[360,400],h_unionhall:[400,440],h_darkstore:[400,440],h_cloud:[360,400]} /* 0.130 (Ari): the street climbs to the Roof Garden at 160-180, right below Chair Eileen */,BOSS_LV={bunker:[48,56],toilet:[88,96],roof:[180,190],busstop:[215,230],h_picket:[290,300],h_coldstore:[290,300],h_ship:[360,370],h_depot:[360,370],h_unionhall:[440,450],h_darkstore:[440,450]}; /* 0.104 (Ari): Eileen ~185, Big Gaz ~222: farm shifts, fish and cook first */ /* 0.88: from bot runs (V2 ranges: level where an area starts to pay off → where it is comfortable) */
const XP_PEN={per:.03,min:.1}; /* harder shifts raise the suggested level; -3% XP per level above the top of the range (at least 10% left) */
// Fight Club shifts set by hand (Ari): night 15-20, double 50-80, graveyard 100-140
const SHIFT_LO={hall:{2:50,3:100}};
/* 0.130 (Ari): after Chair Eileen (flag eileen) Big Gaz's gang steps off the bus: the Bus Shelter is made for 190-200 */
const AREA_LATE={busstop:{flag:'eileen',lv:[190,200]}},lateOf=id=>{const L=AREA_LATE[id];return L&&typeof st!=='undefined'&&st&&st.flags&&st.flags[L.flag]?L:null},areaTab=id=>{const L=lateOf(id);return L?L.lv:AREA_LV[id]};
const areaLv=(id,sh=0,boss=0)=>{const r=boss?BOSS_LV[id]:areaTab(id);const f=boss?1:shiftF(id,sh),lo=!boss&&SHIFT_LO[id]&&SHIFT_LO[id][sh],sp=!boss&&sh&&SHIFTS[sh].span,top=Math.round(r?r[1]*f:0);return r?[lo||(sh&&!boss?Math.max(Math.round(r[1]*f*.75),sp?top-sp:0):r[0]),top]:null}; /* on harder shifts the range is 75%-100% of the shift's top level; 0.132: a shift with span (night) is at most that many levels wide */
const xpPen=(id,sh=0,boss=0)=>{const r=areaLv(id,sh,boss);if(!r||st.lvl<=r[1])return 1;return Math.max(XP_PEN.min,1-XP_PEN.per*(st.lvl-r[1]))};
const lvTxt=r=>r?`Lv ${r[0]}–${r[1]}`:'';
const V2_ROUTE=['busstop','bottlebank','carpark','toilet','mkd','home0','home1','home2','roof'],V2_RAMP={hp:.25,dmg:.15},BOSS_X={pidge:{hp:11,dmg:7},eileen:{hp:6,dmg:8.5},gaz:{hp:6,dmg:8.5}}; /* 0.102 (Ari): boss damage up to their level (was ×3 each), HP unchanged */
V2_ROUTE.forEach((id,i)=>{const A=AR[id],f=i+1;for(const[mid]of A.sp){const m=MON[mid];if(m.v2r)continue;m.v2r=f;m.hp=Math.round(m.hp*(1+V2_RAMP.hp*f));m.dm=m.dm.map(d=>Math.round(d*(1+V2_RAMP.dmg*f)))}});
/* 0.83: the cellar is a step up: every foe there +3 to each value (HP, damage, Armour, Accuracy, Evasion) */
/* 0.85: the courtyard sits between garden and cellar, so cellar and bunker foes move up (lv: levels added, the rest are factors on the base values) */
const AREA_SCALE={cellar:{lv:5,hp:1.25,dm:1.15,ae:1.15,xp:1.4,c:1.2},bunker:{lv:6,hp:1.25,dm:1.3,ae:1.15,xp:1.4,c:1.2}};
/* 0.88: V2 balance from bot runs. AREA_TUNE r moves an area's difficulty as if it were made for r times the level
   (HP × r^2.04, damage × r^1.4, Accuracy and Evasion × r^1.1, the same curve as the shifts); XP and coins stay */
const AREA_TUNE={busstop:.93,bottlebank:.94,carpark:.96,toilet:.95,mkd:.89,home0:.95,home1:1.02,roof:.96};
for(const[a,r]of Object.entries(AREA_TUNE))AREA_SCALE[a]={lv:0,hp:r**2.04,dm:r**1.4,ae:r**1.1,xp:1,c:1};
for(const[aid,f]of Object.entries(AREA_SCALE))for(const[mid]of AR[aid].sp){const m=MON[mid];if(m.scaled)continue;m.scaled=1;m.lv+=f.lv;m.hp=Math.round(m.hp*f.hp);m.dm=m.dm.map(d=>Math.round(d*f.dm));m.acc=Math.round(m.acc*f.ae);m.eva=Math.round(m.eva*f.ae);m.xp=Math.round(m.xp*f.xp*10)/10;m.c=m.c.map(v=>Math.round(v*f.c))}
const AREA_FLAT={cellar:3},AREA_ACC={cellar:5,bunker:10},AREA_DMG={bunker:22},AREA_HPX={bunker:.75};
for(const[aid,v]of Object.entries(AREA_DMG))for(const[mid]of AR[aid].sp){const m=MON[mid];if(m.dmgflat)continue;m.dmgflat=v;m.dm=m.dm.map(d=>d+v);m.hp=Math.round(m.hp*(AREA_HPX[aid]||1));m.acc+=AREA_ACC[aid]||0} /* bunker foes: +15 damage, -25% HP (Big Red is the boss, not in the list) */
for(const[aid,v]of Object.entries(AREA_FLAT))for(const[mid]of AR[aid].sp){const m=MON[mid];if(m.flat)continue;m.flat=v;m.hp+=v;m.dm=m.dm.map(d=>d+v);m.arm+=v;m.acc+=v+(AREA_ACC[aid]||0);m.eva+=v} /* AREA_ACC: extra Accuracy on top */
/* 0.104: Eileen and Big Gaz moved from level ~120/125 to ~185/222; their values grow along SHIFT_CURVE (HP L^2.04, damage L^1.4, Accuracy/Evasion L^1.1, Armour L^0.9) */
const BOSS_RELV={eileen:185/120,gaz:222/125},BOSS_TRIM={hp:.5,dmg:.85}; /* Ari: half the HP, 85% of the damage for the two late bosses */
for(const k in BOSS_X){const m=MON[k],X=BOSS_X[k],f=BOSS_RELV[k]||1,T=f>1?BOSS_TRIM:{hp:1,dmg:1};m.hp=Math.round(m.hp*X.hp*f**2.04*T.hp);m.dm=m.dm.map(d=>Math.round(d*X.dmg*f**1.4*T.dmg));if(f>1){m.acc=Math.round(m.acc*f**1.1);m.eva=Math.round(m.eva*f**1.1);m.arm=Math.round(m.arm*f**.9)}}
const BOSS_UP={eileen:{hp:1,dmg:1.1*.85,acc:1.2,trueP:.1},gaz:{hp:1,dmg:1.1*.85,acc:1.2,trueP:.1}}; /* 0.124 later (Ari): damage −15% again, but 10% of every hit goes through Armour as true damage */ /* 0.124 (Ari): Chair Eileen and Big Gaz +10% damage, +20% Accuracy, HP unchanged (HP ×1.5 was tested and slowed the weak classes far more than the strong ones) */
for(const k in BOSS_UP){const m=MON[k],U=BOSS_UP[k];m.hp=Math.round(m.hp*U.hp);m.dm=m.dm.map(d=>Math.round(d*U.dmg));if(U.acc)m.acc=Math.round(m.acc*U.acc);if(U.trueP)m.trueP=U.trueP}
const FOE_HP_X=.7; /* 0.110 (Ari): foes and bosses outside the block 30% less HP (the block and Big Red stay); hp0 keeps the old value for the shift curves (so shift XP stays) */
/* 0.83: on Brute or Swift ground the neutral common foe leans 15% the area's way.
   Brute ground: +15% damage, -15% Accuracy and Evasion. Swift ground: -15% damage, +15% Accuracy and Evasion, attacks 15% faster */
for(const a of AREAS){const k=a.fishing||!a.sp?'':(a.sp.map(e=>MON[e[0]].kind).find(Boolean)||'');if(!k)continue;
 for(const[id,w]of a.sp){const m=MON[id];if(w<10||m.kind||m.themed)continue; /* 0.130: commons and the uncommon lean the area's way */m.themed=k;const b=k==='brute',d=b?1+THEME_X:1-THEME_X,ae=b?1-THEME_X:1+THEME_X;
  m.dm=m.dm.map(x=>Math.max(1,Math.round(x*d)));m.acc=Math.round(m.acc*ae);m.eva=Math.round(m.eva*ae);if(!b)m.sp=Math.round(m.sp*(1-THEME_X)*10)/10}}
/* ---------- shifts: harder versions of an area, unlocked by foes defeated there. Stronger foes, more XP, coins and loot.
   Each shift also lets the area's rare foe drop one more of the area's one-of-a-kind items ---------- */
const SHIFTS=[{n:'Day shift',k:0},
 {n:'Night shift',k:250,coin:3,loot:2,tier:.25,f:1.3,gap:30,span:40,xp:.5,mod:{ch:.4,drop:1.5,loot:.25},nmat:.03,gem:1.5}, /* 0.132 (Lutz): the night shift is for gear, not XP: made for 1.3 × the day top (f), at least 30 levels above it (gap), range at most 40 levels wide (span), foes give half the XP their level would (xp); mod: share of foes with one night trait (risk), which drop more (drop ×, loot + better conditions) but give no extra XP; nmat: chance per foe for a trade material (NIGHT_MATS), gem: extra gem chance in the regions */
 {n:'Double shift',k:1000,coin:6,loot:4,tier:.5},
 {n:'Graveyard shift',k:2500,coin:10,loot:8,tier:1}];
/* 0.85: every harder shift is made for a multiple of the area's top level: SHIFT_STEP per shift (Fight Club ×4 then ×2: 5 → 20 → 40 → 80; garden and courtyard ×3; from the cellar on ×2).
   SHIFT_CURVE: how a typical foe's values grow with the level it is made for (value ≈ c × level^b, fitted to all areas' common foes).
   A shift foe keeps its own strengths and weaknesses: each value × (level factor)^b, but never below SHIFT_FLOOR of the curve at the new level */ /* 0.90: foes far above the area top (rares) are scaled as if they stood at RARE_CAP × the top level; shown levels never below the shift range */
/* 0.132: trade materials that night foes can carry (otherwise only from the trades); 1-2 per find */
const NIGHT_MATS=['wire','screws','glass','seashell','driftwood','fishoil','fibre','beeswax'];
const SHIFT_STEP={hall:[4,4,1.75],garden:[3,3,3],yard:[3,3,3]},SHIFT_STEP0=[2,2,2],shiftF=(aid,d)=>{const f=(SHIFT_STEP[aid]||SHIFT_STEP0).slice(0,d||0).reduce((a,x)=>a*x,1),N=d===1&&!SHIFT_STEP[aid]&&SHIFTS[1].f,r=N&&areaTab(aid);return r?Math.min(f,Math.max(N,(r[1]+SHIFTS[1].gap)/r[1])):f},/* 0.132 (Lutz): the night shift is made for SHIFTS[1].f × the day top, but at least gap levels above it (never above the old ×2); Fight Club, garden and courtyard keep their own steps; double and graveyard keep their old factors */SHIFT_FLOOR=.55,RARE_CAP=1.15,SHIFT_CURVE={hp:[.266,2.04],dmg:[.27,1.4],acc:[.781,1.09],eva:[.546,1.12],arm:[.1,.9],xp:[.078,1.39]};
const FOE_AREA={};for(const A of AREAS)for(const[id]of A.sp||[])if(!FOE_AREA[id])FOE_AREA[id]=A.id;
for(const k in MON){const A=AR[FOE_AREA[k]];if(k==='bigred'||(A&&!A.zone))continue;const m=MON[k];m.hp0=m.hp;m.hp=Math.max(1,Math.round(m.hp*FOE_HP_X))}
/* 0.114 (Ari): foes outside the block grow faster in Accuracy and Evasion per level: normal +1, Swift +2, Brute +0.5 (block foes and Big Red keep +0.5).
   Bosses count their level from BOSS_LV (lower end). The extra goes through the same multipliers as the base values. */
const FOE_AE_LV={'':1,swift:2,brute:.5};
/* 0.115 (Ari): some foes and bosses also take a share of your current HP with every hit (ignores Armour): big HP pools don't make you safe */
const FOE_CURHP={bus:.06,clothesbin:.05,warden:.05,mascot:.05,dinnerlady:.04,matron:.06,squadron:.05,mergran:.05,door:.05,pidge:.03,eileen:.05,gaz:.06};
for(const[k,v]of Object.entries(FOE_CURHP))if(MON[k])MON[k].curHp=v;
for(const k in MON){const m=MON[k],A=AR[FOE_AREA[k]];if(k==='bigred'||(A&&!A.zone))continue;const ba=AREAS.find(x=>x.boss===k),lv=m.boss?(ba&&BOSS_LV[ba.id]?BOSS_LV[ba.id][0]:0):(m.lv||1)-1,x=(FOE_AE_LV[m.kind||'']-(m.boss?0:MSCALE.acc))*lv;if(x<=0)continue;
 const f=m.boss?1:FOE_AE;m.acc=Math.round(m.acc+x*f*(m.boss?1:FOE_ACC));m.eva=Math.round(m.eva+x*f*(m.kind==='swift'?SWIFT_EVA:1))}
/* 0.130 (Ari): every normal foe = FOE_CURVE at its area's average level (middle of AREA_LV) × its rank × its types × the area's theme.
   Rank by spawn weight (FOE_RANK): common (≥30) ×1; uncommon (10–29) about 25% stronger; rare (<10) about 2.5× (HP ×s, damage ×√s, Accuracy/Evasion ×s^¼,
   so a rare takes 2.5× as long to beat but hits only ~1.6× as hard). Types (MTYPE): Swift −28% damage, Evasion ×1.4, attacks 40% faster; Brute +60% damage, 60% slower;
   Armoured Armour ×FOE_ARMD, −20% damage; Slippery Evasion ×1.6. Theme (THEME_X): foes without a speed type on Brute ground +25% damage, −25% Accuracy/Evasion;
   on Swift ground −25% damage, +25% Accuracy/Evasion, 25% faster. Attack speed keeps each foe's own base value */
const FOE_RANK=(()=>{const R=s=>({hp:s,dmg:Math.sqrt(s),acc:s**.25,eva:s**.25,arm:Math.sqrt(s)});return{common:{...R(1),xp:1},uncommon:{...R(1.25),xp:1.4},rare:{...R(2.5),xp:5}}})(),FOE_ARMD=2;
const FOE_LEAN={}; /* 0.130: no per-foe leanings any more (kept empty for old references) */
/* 0.130 (Ari): bosses follow the curve too: the curve at the lower end of BOSS_LV times BOSS_F (per boss in BOSS_F_ONE). Mechanics, regeneration, Armour penetration, true damage and grinding stay */
const BOSS_F={hp:4,dmg:1.2,acc:1.3,eva:.9,arm:1,xp:30},BOSS_F_ONE={eileen:{hp:3,dmg:1.5}}; /* Eileen: fewer HP, harder hits, so her 3-minute carer fight is less of a pure damage check for tanks */
/* 0.130 (Ari, after the big bot test): each boss is built as if its level were BOSS_LVX times higher (values only; shown level and XP stay),
   so heroes beat it about at its level: in the test Big Red fell at 44 (made for 48), Saint Pidge 84 (88), Chair Eileen 152 (180), Big Gaz 177 (215) */
const BOSS_LVX={bigred:1.05,pidge:1.08,eileen:1.19,gaz:1.15,brunhilde:1.7,kevin:1.7,twins:1.8,optimiser:1.65,horst:1.95,unit9:1.95}; /* 18.12.2026 (agent, F1 part 6): with the faction trader the bot saves coins instead of buying meal deals non-stop and gets stronger; twins 1.7->1.8, optimiser 1.55->1.65, horst/unit9 1.85->1.95. Bot 6 cls x 2 seeds 180 h both sides: end boss median 433 (-1.6%) / 440.5 (0%), miniboss 2 325 (-10%, bimodal) / 336 (-6.7%) */ /* 18.12.2026 (agent, F1 part 5): end bosses at 440. Bot strong 6 classes x 2 seeds, 180 h, both sides: 1.7 -> median win Horst 422 (-4%), Unit 9 416 (-5.5%); 1.85 -> Horst 436 (-1%), Unit 9 443 (+0.7%), all runs that get there win */ /* 18.12.2026 (agent, F1 part 4): second minibosses at 360. Bot strong 8 classes x 2 seeds: twins 1.7 with the second twin 25% faster -> median win ~358 (-0.5%), 11/13; the optimiser's undodgeable van made 1.7 far too hard (median +17%, 9/13), 1.5 -> 338 (-6%), 1.6 -> 382 (+6%), so 1.55 */ /* 18.12.2026 (agent, F1 part 2, Lutz's standing permission): the Hafenost minibosses at 290 are built for 1.7×; at 1.0 strong won first try at ~262 (region gear runs far ahead of the curve), at 1.7 it wins in the median at 304 (+5%) after ~15 tries */ /* 13.12.2026 (Lutz): about 20% weaker, so a strong build wins near the boss level (profile bot run: every build won at +25-30%); before: naked balancing 1.3 / 1.35 / 1.48 / 1.32 */
{const put=(m,L,f)=>{const q=m.dm[0]/Math.max(1,m.dm[1]);m.lv=Math.max(1,Math.round(L));m.hp=Math.max(1,Math.round(fCurve('hp',L)*f.hp));if(m.hp0)m.hp0=Math.round(m.hp/FOE_HP_X);
  m.dm[1]=Math.max(1,Math.round(fCurve('dmg',L)*f.dmg));m.dm[0]=Math.max(1,Math.min(m.dm[1],Math.round(m.dm[1]*q)));
  m.acc=Math.round(fCurve('acc',L)*f.acc);m.eva=Math.round(fCurve('eva',L)*f.eva);m.arm=Math.round(fCurve('arm',L)*f.arm);m.xp=Math.round(fCurve('xp',L)*f.xp*1000)/1000};
 for(const A of AREAS){const r=AREA_LV[A.id];if(!r||!A.sp)continue;const L=(r[0]+r[1])/2;
  for(const[id,w]of A.sp){const m=MON[id];if(!m||m.boss||FOE_AREA[id]!==A.id)continue;const R=FOE_RANK[w>=30?'common':w>=10?'uncommon':'rare'],f={...R};m.rank=w>=30?'common':w>=10?'uncommon':'rare';
   for(const t of m.tps||[]){const T=MTYPE[t];f.dmg*=T.dmg;if(T.eva)f.eva*=T.eva;if(t==='armoured')f.arm*=FOE_ARMD}
   if(m.kind==='swift')f.eva*=SWIFT_EVA;
   if(m.themed){const b=m.themed==='brute';f.dmg*=b?1+THEME_X:1-THEME_X;f.acc*=b?1-THEME_X:1+THEME_X;f.eva*=b?1-THEME_X:1+THEME_X}
   put(m,L,f)}}
 for(const A of AREAS)if(A.boss&&BOSS_LV[A.id]&&MON[A.boss]){const m=MON[A.boss],L=BOSS_LV[A.id][0],F={...BOSS_F,...(BOSS_F_ONE[A.boss]||{})};put(m,L*(BOSS_LVX[A.boss]||1),F);m.lv=L;m.xp=Math.round(fCurve('xp',L)*F.xp*1000)/1000}}
const shiftOf=aid=>Math.min(st.adiff&&st.adiff[aid]||0,shiftsOpen(aid)),shiftsOpen=aid=>SHIFTS.filter(D=>(st.ak[aid]||0)>=D.k).length-1;
/* one-of-a-kind items: rank i (0 mythic, 1 legendary, 2 divine) drops only from the area's rare foe, from shift i+1 on, with UNQ_CH each */
const UNQ={mythic:{n:'Mythic',c:'#3dd6c6',val:5},legendary:{n:'Legendary',c:'#ff9f1c',val:10},divine:{n:'Divine',c:'#fff3b0',val:20}},UNQ_RANK=['mythic','legendary','divine'],UNQ_CH=.03;
/* ---------- area mastery: the more foes you defeat in an area, the better it gets (same tiers for every area) ---------- */
const SPAWN0=2.5;
const MASTERY=[
 {k:50,e:{spawn:2},t:'Foes appear faster: 2.5s → 2.0s'},
 {k:120,e:{loot:.1,elite:.04},t:'+10% item drop chance here, elite foes twice as often (4%)'},
 {k:250,e:{coin:1},t:'+0.05 coins per kill here'},
 {k:500,e:{spawn:1.5,elite2:1},t:'Foes appear faster: 2.0s → 1.5s, elite foes can have two traits'},
 {k:1000,e:{loot:.1,rare:2,elite:.06},t:'+10% more item drop chance, rare foes twice as often, elite foes 6%'},
 {k:2000,e:{xp:.1},t:'+10% XP here'},
 {k:3500,e:{spawn:1.2,tier:.25},t:'Foes appear faster: 1.5s → 1.2s, better item conditions (+25%)'},
 {k:5000,e:{coin:1,elite:.08,rare:3.06},t:'+0.05 more coins per kill here, elite foes 8%, rare foes 3% of spawns'},
 {k:7500,e:{xp:.1,loot:.15},t:'+10% more XP here, +15% item drop chance'},
 {k:10000,e:{elite:.1,tier:.25,rare:5.21},t:'Area mastered: elite foes 10%, rare foes 5% of spawns, even better item conditions'}];
/* 0.99 (Ari): rare foes 3% of spawns at mastery 8 and 5% at mastery 10 (weight ×3.06 / ×5.21 against 99 for the rest; talents and pets multiply on top) */
/* ---------- elite foes: a normal foe with one or two traits. Tougher, but ELITE_REW times the rewards. Never bosses ---------- */
const ELITE_BASE=.02,ELITE_TWO=.35; /* chance per spawn before mastery; share of elites with two traits once mastery 4 allows it */
const ELITE_REW={xp:3,coin:3,drop:3,loot:.5}; /* XP and coins ×3, item drop chance ×3, +50% better item tiers */
const ETRAIT={
 caff:{n:'Caffeinated',d:'attacks 30% faster',f:m=>{m.sp=Math.round(m.sp*.7*10)/10}},
 armd:{n:'Armoured',d:'50% more Armour, plus more with its level',f:m=>{m.arm=Math.round(m.arm*1.5+2+(m.elv||m.lv)*.4)}},
 petty:{n:'Petty',d:'hurts you whenever you hit it, more with its level',f:m=>{m.petty=Math.round(1+(m.elv||m.lv)*.5)}},
 veng:{n:'Vengeful',d:'heals 2% of its HP per second',f:m=>{m.regen=.02}},
 beefy:{n:'Beefy',d:'80% more HP',f:m=>{m.hp=Math.round(m.hp*1.8)}},
 sharp:{n:'Sharp',d:'hits 40% harder',f:m=>{m.dm=m.dm.map(d=>Math.round(d*1.4))}},
 slip:{n:'Slippery',d:'50% more Evasion',f:m=>{m.eva=Math.round(m.eva*1.5)}},
 shin:{n:'Shin-Kicking',d:'ignores 40% of your Armour',f:m=>{m.apen=.4}},
 stub:{n:'Stubborn',only:'brute',d:'no single hit takes more than 20% of its Max HP (bleeding and thorns still work)',f:m=>{m.hitcap=.2}},
 leech:{n:'Leeching',only:'swift',d:'heals for 50% of the damage it deals',f:m=>{m.ls=.5}}}; /* only: trait appears only on Brute or Swift ground */
const LATE_MON={};
/* a late area's foes (AREA_LATE) move along FOE_CURVE from their base level to the late level's middle; HP, damage, Accuracy, Evasion, Armour and XP */
const lateBase=id=>{const L=lateOf(FOE_AREA[id]),B=MON[id];if(!L||B.boss)return B;if(LATE_MON[id])return LATE_MON[id];const Lc=(L.lv[0]+L.lv[1])/2,k=x=>fCurve(x,Lc)/fCurve(x,B.lv),q=(v,x)=>Math.round(v*k(x));
 const m={...B,dm:B.dm.map(v=>Math.max(1,q(v,'dmg'))),lv:Math.round(Lc),hp:q(B.hp,'hp'),acc:q(B.acc,'acc'),eva:q(B.eva,'eva'),arm:q(B.arm,'arm'),xp:Math.round(B.xp*k('xp')*1000)/1000};if(B.hp0)m.hp0=q(B.hp0,'hp');return LATE_MON[id]=m};
function mkFoe(id,d,ts?,nt?){const B=lateBase(id),m={...B,dm:[...B.dm]};
 if(d){const r=areaTab(FOE_AREA[id]),Lm=r?r[1]:Math.max(5,B.lv),F=shiftF(FOE_AREA[id],d),f=F*(B.lv>Lm*RARE_CAP?Lm*RARE_CAP/B.lv:1),Lt=Lm*F,lo=SHIFTS[d].span&&r&&Math.round(Lt)-SHIFTS[d].span>Math.round(Lt*.75)?Math.round(Lt)-SHIFTS[d].span:0,Ls=Math.max(Math.min(B.lv,Lm*RARE_CAP)*F,lo),g=(v,k)=>Math.max(v*fCurve(k,Ls)/fCurve(k,B.lv),SHIFT_FLOOR*fCurve(k,Lt)); /* 0.130: values and XP move along FOE_CURVE */
  m.elv=Math.round(Lt); /* 0.120: the level that elite traits grow with */
  m.hp=Math.round(g(B.hp0||m.hp,'hp'));const av=(m.dm[0]+m.dm[1])/2||1,sd=g(av,'dmg')/av;m.dm=m.dm.map(x=>Math.max(1,Math.round(x*sd)));m.acc=Math.round(g(m.acc,'acc'));m.eva=Math.round(g(m.eva,'eva'));m.arm=Math.round(g(m.arm,'arm'));m.xp=Math.round(g(m.xp,'xp')*(SHIFTS[d].xp||1)*100)/100;/* 0.130 (Ari): XP no longer tied to foe HP (xpPerHp unused) */m.lv=Math.max(Math.round(B.lv*f),Math.round(Lm*F*.75),lo);m.shift=d /* 0.132: on the night shift no foe stands below the narrower range (values move up to its bottom) */;if(!isRareFoe(id))m.hp=Math.max(1,Math.round(m.hp*SHIFT_HP));if(isRareFoe(id)){m.dm[1]=Math.max(1,Math.round(m.dm[1]*RARE_SH_DMG));m.dm[0]=Math.min(m.dm[0],m.dm[1])}if(B.hp0)m.hp=Math.max(1,Math.round(m.hp*FOE_HP_X))}
 if(ts&&ts.length){m.elite=ts;m.n=ts.map(t=>ETRAIT[t].n).join(' ')+' '+B.n;ts.forEach(t=>ETRAIT[t].f(m))}else if(nt&&ETRAIT[nt]){m.nmod=nt;m.n=ETRAIT[nt].n+' '+B.n;ETRAIT[nt].f(m)}return m}
// 0.90 (Ari): a rare foe on a shift hits for at most half its scaled max damage
// 0.96 (Ari): a shift foe gives at least as much XP per HP as a typical day-shift foe of the shift's level (from SHIFT_CURVE; HP before the SHIFT_HP cut)
const xpPerHp=L=>SHIFT_CURVE.xp[0]*L**SHIFT_CURVE.xp[1]/(SHIFT_CURVE.hp[0]*L**SHIFT_CURVE.hp[1]);
const RARE_SH_DMG=.5,SHIFT_HP=.7,/* 0.92 (Ari): commons and uncommons on shifts have 30% less HP */isRareFoe=id=>{const A=AR[FOE_AREA[id]],e=A&&A.sp.find(x=>x[0]===id);return !!e&&e[1]<10};
const foe=c=>c.em||MON[c.mon];
function mast(id){const k=st.ak[id]||0,M=withX<{next?:any}>()({spawn:SPAWN0,loot:0,coin:0,rare:1,lvl:0,elite:ELITE_BASE,elite2:0,xp:0,tier:0});
 for(const T of MASTERY){if(k<T.k)break;M.lvl++;const e=T.e;if(e.spawn)M.spawn=Math.min(M.spawn,e.spawn);M.loot+=e.loot||0;M.coin+=e.coin||0;if(e.rare)M.rare=Math.max(M.rare,e.rare);if(e.elite)M.elite=Math.max(M.elite,e.elite);if(e.elite2)M.elite2=1;M.xp+=e.xp||0;M.tier+=e.tier||0}
 M.next=MASTERY[M.lvl]||null;return M}
const RTY=w=>w>=30?['Common','#d7ded9']:w>=10?['Uncommon','#5fb86c']:['Rare','#6fb7ff'];

