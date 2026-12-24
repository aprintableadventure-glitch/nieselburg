/* ---------- tenants: three empty shops on the block's ground floor. Mrs Birzer lets you pick who moves in; the choice is final for this journey.
   Unit 1 opens when the Bus Shelter is cleared, unit 2 after Big Gaz, unit 3 once you ride the bus into a district (V3).
   Applicants with city:1 come from the city and only take unit 3. Every tenant has 10 levels: a level-up needs a job done
   for them (q), materials handed over (m) and coins (TEN_COST). Higher levels unlock better goods (rec) and better quality ---------- */
const TEN_SLOT=[{open:()=>done('busstop'),need:'Clear the Bus Shelter'},{open:()=>!!st.flags.boss_busstop,need:'Defeat Big Gaz at the Bus Shelter'},{open:()=>!!regionOf(),need:'Ride the bus into a district (after Big Gaz)'}]; /* N8 part 4: unit 3 opens with the district you pick */
const TEN_MAX=10,TEN_COST=[0,0,250,600,1200,2500,4500,7500,12000,18000,26000]; /* coins to move up to level i */
/* items made by tenants (cr = crafted or won; they do not count as finds in the logbook) */
Object.assign(ITEMS,{
 ztee:{n:'Fast-Fashion Tee',sl:'body',st:{hp:35,eva:9},t:'#e05a9a',cr:1},zjeans:{n:'Skinny Jeans',sl:'legs',st:{eva:11,hp:18},t:'#3b5a8a',cr:1},
 zsnap:{n:'Logo Snapback',sl:'head',st:{acc:11,eva:7},t:'#2b2f38',cr:1},zchunky:{n:'Chunky Trainers',sl:'feet',st:{eva:14,dmg:4},t:'#f4efe6',cr:1},
 zhoodie:{n:'Oversized Hoodie',sl:'body',st:{hp:60,def:7,eva:11,hpP:.03},t:'#8a8f9c',cr:1},zcargo:{n:'Cargo Joggers',sl:'legs',st:{eva:18,hp:35,def:4,evaP:.03},t:'#5a6b3a',cr:1},
 zgilet:{n:'Puffer Gilet',sl:'body',st:{hp:80,eva:18,def:6,hpP:.04},t:'#2b2f38',cr:1},zdrop:{n:'Limited Drop Sneakers',sl:'feet',st:{eva:22,acc:11,dodgeheal:1,evaP:.05},t:'#f2c14e',cr:1},
 zbeanie:{n:'Designer Beanie',sl:'head',st:{eva:22,acc:18,crit:.04,evaP:.05},t:'#c58cf2',cr:1},zcollab:{n:'The Zomaco Collab Jacket',sl:'body',st:{hp:110,eva:28,def:11,dodgeheal:1,evaP:.08,hpP:.06},t:'#e05a9a',cr:1},
 pprot:{n:'Screen Protector Charm',sl:'trinket',st:{acc:7,eva:6},t:'#9fd3ff',cr:1},pbuds:{n:'Tangled Earbuds',sl:'neck',st:{dmg:5,acc:7},t:'#f4efe6',cr:1},
 pbank:{n:'Power Bank',sl:'trinket',st:{hp:35,regenP:.002},t:'#3a3f47',cr:1},ptrack:{n:'Fitness Tracker',sl:'trinket',st:{eva:12,hp:18,regenP:.002},t:'#5aa845',cr:1},
 phead:{n:'Noise-Cancelling Headphones',sl:'head',st:{def:7,acc:14,hp:28,accP:.03},t:'#3a3f47',cr:1},pwatch:{n:'Refurbished Smartwatch',sl:'trinket',st:{acc:14,crit:.04,regenP:.003,accP:.04},t:'#c9ced6',cr:1},
 plany:{n:'Phone on a Lanyard',sl:'neck',st:{dmg:14,acc:14,crit:.03,dmgP:.04},t:'#3b6fd1',cr:1},ptab:{n:'Cracked Tablet',sl:'off',st:{def:20,acc:14,blk:.06,defP:.04},t:'#1b1f27',cr:1},
 ppad:{n:'Wireless Charging Pad',sl:'trinket',st:{regenP:.006,hp:45,def:4,hpP:.04},t:'#9fd3ff',cr:1},pproto:{n:'Mo’s Prototype Phone',sl:'neck',st:{dmg:22,acc:22,crit:.05,critdmg:7,dmgP:.06,accP:.06},t:'#f08a4b',cr:1},
 bclub:{n:'Pallet Club',sl:'main',st:{dmg:22,acc:7},t:'#b08a5a',cr:1},bshield:{n:'Pallet Shield',sl:'off',st:{def:11,hp:28},t:'#b08a5a',cr:1},
 bbat:{n:'Cricket Bat Nobody Asked For',sl:'main',st:{apen:.06,dmg:32,acc:11},t:'#d9b27a',cr:1},bdoor:{n:'Cabinet Door',sl:'off',st:{def:16,eva:7,blk:.05},t:'#8c5a34',cr:1},
 bcudgel:{n:'Chair-Leg Cudgel',sl:'main',st:{dmg:43,acc:14,stun:.05},t:'#8c5a34',cr:1},bblock:{n:'Butcher’s Block',sl:'off',st:{def:22,hp:45,defP:.03},t:'#c9a06a',cr:1},
 bpost:{n:'Fence Post',sl:'main',st:{apen:.1,dmg:54,acc:18,dmgP:.03},t:'#7a5a3a',cr:1},btable:{n:'Oak Table Top',sl:'off',st:{def:27,hp:54,blk:.07,defP:.04},t:'#a0703a',cr:1},
 bmallet:{n:'The Mallet of Measure Twice',sl:'main',st:{apen:.12,dmg:68,acc:25,crit:.04,dmgP:.06},t:'#8c5a34',cr:1},bbench:{n:'Batrick’s Workbench Lid',sl:'off',st:{def:36,hp:72,eva:11,blk:.09,defP:.06,hpP:.04},t:'#6b4a2a',cr:1},
 vcapsule:{n:'Capsule Toy',sl:'trinket',st:{acc:5,eva:5},t:'#f08a4b',cr:1},vplush:{n:'Claw-Machine Plushie',sl:'trinket',st:{hp:50,eva:10},t:'#c58cf2',cr:1},
 vkey:{n:'Gold-Plated Keyring',sl:'neck',st:{dmg:10,acc:10,coin:1},t:'#f2c14e',cr:1},vcard:{n:'Fortune Teller’s Card',sl:'trinket',st:{crit:.04,acc:14,accP:.03},t:'#3b6fd1',cr:1},
 vcoin:{n:'Uncle Ray’s Lucky Coin',sl:'trinket',st:{coin:4,loot:.15,crit:.04},t:'#f2c14e',cr:1},
 /* N8 part 2 (20.12.2026): Spoke & Sons, heavy armour from bike parts (Armour, Max HP, thorns) and two tools to hit things with */
 skhelm:{n:'Child-Seat Helmet',sl:'head',st:{def:8,hp:22},t:'#e07a2e',cr:1},skguard:{n:'Mudguard Greaves',sl:'legs',st:{def:9,hp:20,thorns:2},t:'#3a3f47',cr:1},
 skpump:{n:'Frame Pump',sl:'main',st:{dmg:24,acc:12},t:'#c9ced6',cr:1},skcleat:{n:'Clip-In Cleats',sl:'feet',st:{def:10,eva:6,thorns:3},t:'#2b3a55',cr:1},
 skmail:{n:'Chain-Link Vest',sl:'body',st:{def:20,hp:50,thorns:5,defP:.03},t:'#7d838d',cr:1},skrim:{n:'Wheel-Rim Buckler',sl:'off',st:{def:24,hp:30,blk:.06,thorns:6},t:'#c9ced6',cr:1},
 skvisor:{n:'Reflector Visor',sl:'head',st:{def:20,hp:45,acc:12,defP:.04},t:'#f2c14e',cr:1},sklock:{n:'Hardened D-Lock',sl:'main',st:{apen:.08,dmg:56,acc:18,stun:.06,dmgP:.03},t:'#e07a2e',cr:1},
 skpanni:{n:'Pannier-Plate Legs',sl:'legs',st:{def:32,hp:70,thorns:10,defP:.05,hpP:.03},t:'#2b6a8a',cr:1},sktandem:{n:'The Tandem Cuirass',sl:'body',st:{def:42,hp:110,thorns:15,blk:.04,defP:.08,hpP:.05},t:'#e07a2e',cr:1},
 /* N8 part 3 (20.12.2026): Display Doctor, refurbished gadgets for the off hand. Each has a small stat line and one active effect (ga, see
    14m-display.ts) that fires on its own every cd seconds in a fight: zap (damage through Armour), stun (holds the foe's next attack back),
    heal (share of Max HP) or drone (one free extra attack) */
 dpbank:{n:'Cracked Power Bank',sl:'off',st:{hp:20,eva:4},ga:{k:'heal',cd:12,v:.03},t:'#3a3f47',cr:1},dtaser:{n:'Key-Fob Taser',sl:'off',st:{acc:8,eva:4},ga:{k:'zap',cd:12,v:1},t:'#f2c14e',cr:1},
 dpuck:{n:'Vibrating Alarm Puck',sl:'off',st:{eva:9,hp:10},ga:{k:'stun',cd:12,v:1},t:'#c8323b',cr:1},ddrone:{n:'Toy Drone Remote',sl:'off',st:{acc:12,eva:6},ga:{k:'drone',cd:10},t:'#9fd3ff',cr:1},
 dbrick:{n:'Fast-Charge Brick',sl:'off',st:{hp:45,eva:8},ga:{k:'heal',cd:10,v:.05},t:'#f4efe6',cr:1},dbaton:{n:'Pocket Stun Baton',sl:'off',st:{acc:14,eva:10},ga:{k:'stun',cd:10,v:1.5},t:'#2b2f35',cr:1},
 dspeak:{n:'Bass-Boost Speaker',sl:'off',st:{acc:16,eva:12,evaP:.03},ga:{k:'zap',cd:9,v:1.6},t:'#7a2a9a',cr:1},ddrone2:{n:'Delivery Drone Remote',sl:'off',st:{acc:20,eva:14,accP:.04},ga:{k:'drone',cd:7},t:'#5fb86c',cr:1},
 dsolar:{n:'Solar Charging Case',sl:'off',st:{hp:90,eva:18,evaP:.04},ga:{k:'heal',cd:8,v:.07},t:'#f08a4b',cr:1},ddoc:{n:'The Doctor’s Diagnostic Rig',sl:'off',st:{acc:28,eva:22,accP:.05,evaP:.05},ga:{k:'drone',cd:5},t:'#e6f3ff',cr:1}});
Object.assign(ICON_OF,{srcap:'hardhat',srdrill:'wrench',srvest:'hivis',timedial:'pendant',srbar:'token',srlever:'crowbar',srcoat:'jacket',pithat:'strawhat',pitfork:'rake',pitsmock:'smock',marrowrosette:'rosette',pitmedal:'medal',pitspade:'oar',pitcoat:'jacket',bktoque:'beanie',bkknife:'knife',bkwhites:'smock',doughlid:'pendant',bkbell:'bell',bkpin:'tableleg',bkjacket:'jacket',hbhelm:'buckethat',hbgaff:'pipe',hbcoat:'anorak',ironjawhooks:'lanyard',hbbuoy:'card',hbanchor:'crowbar',hbsuit:'jacket',gullhelm:'peakedcap',tipprod:'pipe',methanecoat:'anorak',admiralhat:'peakedcap',summitflag:'card',compactorhook:'crowbar',gullcoat:'jacket',tellerglasses:'peakedcap',stampknuckle:'pipe',ropebelt:'cargo',tellerbell:'card',headcashier:'crowbar',vaultcoat:'jacket',minerlamp:'peakedcap',dibber:'pipe',tunnelbib:'cargo',plot7deed:'card',annenspade:'rake',molecoat:'jacket',freezerhat:'buckethat',icescoop:'spoon',hotelpan:'boxlid',uselabel:'card',meathook:'crowbar',freezersuit:'anorak',divehood:'buckethat',windlass:'wrench',lockfender:'pad',lockkey:'key',keeperhook:'pipe',waxjacket:'jacket',eardefend:'headphones',balerhook:'pipe',sortgloves:'gloves',middlec:'key',magnetarm:'crowbar',balercoat:'anorak',guardcap:'peakedcap',torchbaton:'torch',nightshoes:'shoes',dupkey:'bigkey',mgrtorch:'torch',citvest:'hivis',sunhat:'strawhat',gfork:'rake',kneelers:'cargo',rosette98:'rosette',firstspade:'shears',heapwarmer:'waistcoat',kpwhites:'smock',cleaver:'knife',kclogs:'shoes',lastorder:'card',firstladle:'spoon',ovenapron:'apron',wellhelm:'buckethat',gaffhook:'pipe',dwaders:'waders',wishpenny:'token',winchhandle:'wrench',catoilskin:'anorak',tipcoat:'overalls',grabber:'picker',tipwellies:'wellies',tippermit:'card',scrapmagnet:'crowbar',sofathrow:'cloak',crowbar2h:'crowbar',soupaddle:'paddle',flipchart:'easel',sweepoar:'oar',wrappole:'wrappole',bumperrail:'rail',serverrail:'rail',dockhat:'hardhat',twistkey:'wrench',containerdoor:'door',dockjacket:'hivis',docktrousers:'cargo',quayboots:'boots',portpass:'lanyard',shacklepin:'keyring',placardpole:'lollysign',strikecap:'peakedcap',laserpointer:'torch',statuslight:'battery',strikejacket:'jacket',meetinggavel:'mallet',bandshoes:'shoes',pickersuit:'overalls',pickpole:'picker',terminal2:'tablet',foundphoto:'card',trombone:'pipe',stewardblazer:'jacket',nomonth:'medal',overridekey:'bigkey',nvhivis:'reflective',clubcardigan:'fleece',skittleclub:'bat',bowlshoes:'shoes',dcfleece:'fleece',patchwhip:'cable',serverblade:'tablet',raffleticket:'card',poolcue:'cue',bannercape:'flag',uptime:'medal',sysdriver:'wrench',roothoodie:'hoodie',ribjumper:'fleece',mooringline:'twine',deckboots:'boots',raincape:'cloak',trolleyhandle:'crowbar',telematics:'powerbank',barometer:'watch',marlinspike:'poker',galleyapron:'apron',fivestar:'rosette',torquewrench:'wrench',zerohivis:'hivis',quayparka:'anorak',boathook:'picker',quaywellies:'wellies',sorttabard:'hivis',tapegunw:'tape',ringscanner:'watch',berthbell:'bell',gantryhook:'chain',oilskin:'jacket',sla:'clipboard',boxcutter:'knife',improvegilet:'waistcoat',strikebeanie:'beanie',picketpole:'lollysign',unionworkwear:'trousers',brandedgilet:'waistcoat',handterminal:'phone',premiumlanyard:'lanyard',strikefund:'cashtin',brazierpoker:'poker',donkeyjacket:'jacket',okr:'chalkboard',shredder:'opener',leadergilet:'waistcoat',unionfleece:'fleece',lockerkey:'key',canteentray:'boxlid',callheadset:'earpiece',laserptr:'torch',loafers:'shoes',unionbadge:'medal',urntap:'pipe',nightapron:'apron',kpi:'tablet',stapler:'opener',blazer:'jacket',hivis:'hivis',scangun:'torch',steelcaps:'boots',palletboard:'board',reeferhat:'beanie',trackno:'card',goldjack:'wrench',reefercoat:'anorak',skiprope:'cable',u14belt:'medal',coachwhistle:'whistle',lastbus:'newspaper',gazring:'ring',benchthrone:'plank',scootwheels:'trainers',bankkey:'bigkey',pufferlegend:'windbreaker',goldtoken:'token',ticketbook:'clipboard',trolleyking:'crowbar',lucky20p:'ring',capcrown:'crown',goldplunger:'broom',ovengloves:'gloves',goldtray:'boxlid',secretsauce:'card',visitorbadge:'lanyard',willcopy:'newspaper',heirwatch:'watch',puddingbowl:'lid',dinnerspoon:'spoon',goldhairnet:'beanie',rota:'clipboard',matrontorch:'torch',hourscrubs:'tee',birdseed:'bag',sparegavel:'mallet',pigeoncloak:'cloak',wraps:'gloves',rope:'cable',bshorts:'shorts',headguard:'bikehelmet',ztee:'tee',zjeans:'trousers',zsnap:'cap',zchunky:'trainers',zhoodie:'hoodie',zcargo:'cargo',zgilet:'waistcoat',zdrop:'shoes',zbeanie:'beanie',zcollab:'jacket',
 pprot:'phone',pbuds:'earbuds',pbank:'powerbank',ptrack:'watch',phead:'headphones',pwatch:'watch',plany:'lanyard',ptab:'tablet',ppad:'powerbank',pproto:'phone',
 bclub:'plank',bshield:'boxlid',bbat:'bat',bdoor:'door',bcudgel:'tableleg',bblock:'pad',bpost:'plank',btable:'door',bmallet:'mallet',bbench:'boxlid',
 vcapsule:'capsule',vplush:'plushie',vkey:'keyring',vcard:'card',vcoin:'token',
 skhelm:'bikehelmet',skguard:'kneepads',skpump:'pipe',skcleat:'shoes',skmail:'waistcoat',skrim:'wheel',skvisor:'visor',sklock:'bikelock',skpanni:'cargo',sktandem:'reflective',
 dpbank:'powerbank',dtaser:'torch',dpuck:'phone',ddrone:'tablet',dbrick:'battery',dbaton:'torch',dspeak:'headphones',ddrone2:'tablet',dsolar:'powerbank',ddoc:'earpiece'});
/* q: the job for each level-up (index 0 = moving up to level 2); k = what counts: area (foes in an area), kill, elite, fish (casts), cook (portions),
   boss (boss fights won), shift (foes on that shift or harder), craft (things made here), mast (mastery level in an area, absolute) */
const TEN:Dict<Dict>={
 zomaco:{pid:'tiffani',n:'Zomaco',full:'Zomaco',who:'Tiffani',spr:'tiffani',c:'#e05a9a',ic:'tee',kind:'Clothes shop',does:'Clothes as armour: tops, trousers, shoes and hats.',
  pitch:'Tiffani, area manager of Zomaco: “fashion for the moment, gone by the next one”. She wants a shop window on the busy side of the block and promises to “elevate the street”. Mrs Birzer loves the word elevate.',
  d:'Racks of clothes that smell of the factory, a mirror that makes everyone look taller and music you can feel in your teeth. Tiffani buys old clothes by the bag and sells them back as “vintage”.',
  q:[{k:'area',a:'bottlebank',n:150,m:{rags:15},t:'The clothes bins are our supply chain. Clear them out and bring me what’s inside.'},
   {k:'area',a:'busstop',n:200,m:{rags:25,stuffing:10},t:'The lads at the shelter keep sitting on our window display. Move them along, babe.'},
   {k:'craft',n:3,m:{rags:30,stuffing:15,wellie:5},t:'Make something. Influencers can smell a shop that has never sold anything.'},
   {k:'area',a:'toilet',n:300,m:{feather:25,rags:40},t:'Pigeon feathers are in this season. Don’t ask me why, ask the algorithm.'},
   {k:'elite',n:25,m:{silk:20,stuffing:30,rags:50},t:'We need a hero piece. Cobweb silk. Yes, from the cellar. It’s artisanal.'},
   {k:'area',a:'home1',n:400,m:{yarn:25,feather:40,rags:60},t:'Grandma-core is trending. The dining hall has yarn. You know what to do.'},
   {k:'shift',s:1,n:300,m:{silk:40,stuffing:60,yarn:40},t:'Night-shift capsule collection. Everything black, everything expensive.'},
   {k:'mast',a:'roof',n:5,m:{feather:60,yarn:60,rags:80,wellie:20},t:'Head office wants a flagship store. Head office is me with a laptop.'},
   {k:'shift',s:1,n:1500,m:{silk:60,stuffing:80,rags:100,feather:80},t:'The Zomaco Collab. It needs your name on it. And everyone’s money.'}],
  top:'Tiffani has been promoted to regional manager. The region is this shop.',
  rec:[['ztee',1,{rags:4},40],['zjeans',2,{rags:6,wellie:1},80],['zsnap',3,{rags:6,stuffing:3},150],['zchunky',4,{rags:8,wellie:3,stuffing:4},250],['zhoodie',5,{rags:12,stuffing:8,feather:4},400],
   ['zcargo',6,{rags:14,silk:6,stuffing:8},650],['zgilet',7,{stuffing:20,yarn:8,silk:6},1000],['zdrop',8,{rags:20,wellie:6,feather:12},1500],['zbeanie',9,{yarn:20,silk:12,feather:12},2200],['zcollab',10,{silk:25,stuffing:30,yarn:25,feather:20},3500]]},
 phone:{pid:'mo',n:'Phone Damage',full:'Phone Damage',who:'Mo',spr:'mo',c:'#3b6fd1',ic:'phone',kind:'Phone repair',does:'Gadgets for your neck and trinket slots, and a few odd ones.',
  pitch:'Mo repairs phones, tablets and, he says, “anything with a battery and a dream”. The shop was meant to be called Phone Damage Repair, but the sign maker charged per letter.',
  d:'A counter, a soldering iron and a wall of phones in plastic bags with names on. Mo fixes them in the order he finds interesting. The sign in the window says NO WATER DAMAGE. Underneath, smaller: probably.',
  q:[{k:'fish',n:60,m:{phone:8,cable:10},t:'Half the phones in that fountain still work. Well. They turn on. Fish me some.'},
   {k:'area',a:'mkd',n:200,m:{cable:25,board:5},t:'The kiosk at MKD is full of good parts. It also bites. Good luck.'},
   {k:'craft',n:3,m:{battery:15,cable:30},t:'A repair shop that never repairs anything gets bad reviews. Let’s build something.'},
   {k:'area',a:'carpark',n:400,m:{board:15,battery:25,phone:15},t:'The warden’s ticket machine has a better chip than my phone. Liberate it.'},
   {k:'elite',n:30,m:{phone:30,board:25,cable:50},t:'Every phone has a story. Mostly it’s “dropped it in the toilet”.'},
   {k:'area',a:'home0',n:400,m:{phone:40,battery:40},t:'Visitors leave their old phones with Gran. Gran throws them in the fountain. Clear the visitors out, then go fishing.'},
   {k:'shift',s:1,n:400,m:{board:50,cable:70,spoon:20},t:'Night shift. That’s when the good stuff breaks.'},
   {k:'mast',a:'mkd',n:5,m:{battery:70,phone:60,board:60},t:'I’m opening a second counter. It’s the same counter, turned round.'},
   {k:'shift',s:1,n:1500,m:{board:90,cable:100,battery:80,phone:80},t:'My prototype. Nobody has ever seen one. Mainly because it keeps catching fire.'}],
  top:'Mo has framed the first phone he ever fixed. It still does not work.',
  rec:[['pprot',1,{phone:2,cable:2},40],['pbuds',2,{cable:6,phone:2},80],['pbank',3,{battery:4,cable:4},150],['ptrack',4,{battery:5,board:2,cable:5},250],['phead',5,{cable:10,battery:6,board:3},400],
   ['pwatch',6,{board:8,battery:8,phone:6},650],['plany',7,{phone:12,cable:14,bikechain:6},1000],['ptab',8,{board:14,phone:12,battery:10},1500],['ppad',9,{battery:20,board:16,cable:20},2200],['pproto',10,{board:25,battery:25,phone:20,cable:30},3500]]},
 laser:{pid:'jess',n:'Kerfuffle',full:'Kerfuffle Laserworks',who:'Jess',spr:'jess',c:'#5aa845',ic:'plank',kind:'Online shop with a laser',does:'Engraves your gear: a bonus on any item, later even its set.',
  pitch:'Jess runs an online shop from her spare room: laser-cut wooden signs, chopping boards and keyrings with your name on. The spare room is full and so is her flat. She needs a unit, a bigger laser and a lot of wood.',
  d:'Shelves of parcels, a laser cutter that hums like a fridge and smells like a campfire, and a ring light for the product photos. Jess engraves anything you hand her and asks for a five-star review.',
  q:[{k:'area',a:'busstop',n:200,m:{plank:15},t:'The bench at the shelter is genuine pallet wood. Rustic. Sellable. Go and get me some.'},
   {k:'kill',n:600,m:{plank:25,chairleg:5},t:'My shop has 4.9 stars. I need 5.0. Bring me wood and good vibes.'},
   {k:'craft',n:3,m:{plank:30,chairleg:15,can:10},t:'Let me engrave a few things for you. It’s not personal until somebody spells your name wrong.'},
   {k:'area',a:'home1',n:400,m:{chairleg:30,plank:40},t:'The chairs in the dining hall are beech. Beech! Do you know what beech goes for online?'},
   {k:'boss',n:3,m:{plank:50,chairleg:40,board:10},t:'I need a bigger laser. And a stronger fan. And a fire blanket, apparently.'},
   {k:'elite',n:40,m:{chairleg:60,plank:60,yarn:15},t:'Wedding season. Everyone wants their names on a chopping board.'},
   {k:'shift',s:1,n:400,m:{plank:80,chairleg:70},t:'A hen party ordered forty signs that say LIVE LAUGH LOVE. Pray for me.'},
   {k:'mast',a:'home2',n:5,m:{plank:100,chairleg:90,board:30},t:'I am going international. Well. I shipped one thing to Belgium.'},
   {k:'shift',s:1,n:1500,m:{plank:120,chairleg:120,silk:40,board:40},t:'Masterpiece mode. One more upgrade and the laser can engrave anything. Even feelings.'}],
  top:'Jess has 5.0 stars. She has stopped sleeping to keep them.'},
 batrick:{pid:'batrick',n:'Batrick',full:'Batrick’s Joinery',who:'Batrick',spr:'batrick',c:'#c8323b',ic:'mallet',kind:'Carpenter',does:'Weapons and shields from wood and scrap.',
  pitch:'Batrick is a carpenter. Not Patrick: Batrick. His mum spelled it wrong on the form and he has been correcting people for fifty-one years. He makes furniture, fixes doors and, if you ask nicely, things to hit people with.',
  d:'Sawdust on every surface, a radio tuned to a station that only plays the shipping forecast, and a sign: MEASURE TWICE, CUT ONCE, COMPLAIN NEVER. Batrick taps the sign whenever you speak.',
  q:[{k:'area',a:'busstop',n:200,m:{plank:15,can:10},t:'Measure twice, cut once. You, go and measure that bench at the shelter.'},
   {k:'area',a:'carpark',n:250,m:{wheel:10,plank:25},t:'Trolley wheels. The fountain is full of them. Don’t ask what for. It’s a jig.'},
   {k:'craft',n:3,m:{plank:35,bikechain:10},t:'Three pieces, start to finish. Then we talk about proper timber.'},
   {k:'area',a:'home1',n:400,m:{chairleg:30,spoon:15,plank:40},t:'Those dining chairs are older than me and built better. Bring me the legs.'},
   {k:'elite',n:30,m:{chairleg:40,wheel:20,bikechain:20},t:'Anyone can hit things with wood. It takes a craftsman to hit things with the right wood.'},
   {k:'boss',n:4,m:{plank:70,can:40,spoon:25},t:'I’ve got an order for a coffin. Very small. For a pigeon. Don’t ask.'},
   {k:'shift',s:1,n:400,m:{chairleg:70,plank:80,wheel:30},t:'Night work. The good glue only sets in the cold.'},
   {k:'mast',a:'busstop',n:6,m:{plank:100,chairleg:80,bikechain:40},t:'I’m restoring the bench at the shelter. Big Gaz asked. You don’t say no to Big Gaz.'},
   {k:'shift',s:1,n:1500,m:{plank:130,chairleg:110,wheel:50,spoon:50},t:'My workbench lid. Forty years of oak. You’ll carry it into a fight and you’ll be grateful.'}],
  top:'Batrick says he has nothing left to teach you. He says it every week, then teaches you something.',
  rec:[['bclub',1,{plank:5},40],['bshield',2,{plank:6,can:3},80],['bbat',3,{plank:8,chairleg:2},150],['bdoor',4,{plank:10,chairleg:3,bikechain:3},250],['bcudgel',5,{chairleg:8,spoon:4,plank:6},400],
   ['bblock',6,{plank:16,chairleg:8,wheel:4},650],['bpost',7,{plank:20,bikechain:8,can:10},1000],['btable',8,{plank:24,chairleg:14,wheel:6},1500],['bmallet',9,{chairleg:20,plank:20,spoon:10,bikechain:10},2200],['bbench',10,{plank:35,chairleg:25,wheel:12,spoon:12},3500]]},
 vend:{pid:'ray',n:'Vend & Pray',full:'Vend & Pray',who:'Uncle Ray',spr:'vend',c:'#f2c14e',ic:'capsule',kind:'Vending machines',does:'Machines full of random stuff, fed with coins and cans. And a machine that swaps your spare materials.',
  pitch:'Nobody has met the owner of Vend & Pray. The application came in an envelope with a key taped inside. The machines would arrive on a lorry at night, and someone called Uncle Ray would restock them at three in the morning.',
  d:'A narrow room with humming machines along both walls and a strip light that flickers in time with them. No staff. A handwritten sign: NO REFUNDS, NO SHAKING, NO QUESTIONS. Somebody has added: NO RAY.',
  q:[{k:'area',a:'bottlebank',n:200,m:{bottle:15,can:15},t:'The machines take cans. And bottles. And the odd coin, if they’re in the mood.'},
   {k:'kill',n:800,m:{can:30,bottle:20},t:'Somebody keeps shaking the snack machine. Find them. Or be them.'},
   {k:'craft',n:5,m:{can:40,bottle:30,wheel:5},t:'Use the machines. Nobody trusts a vending shop with full machines.'},
   {k:'fish',n:150,m:{bottle:40,battery:10,board:5},t:'The fountain is basically a vending machine that nobody owns. Respect.'},
   {k:'elite',n:30,m:{can:60,bottle:50,cable:20},t:'The gold capsule machine arrives on Tuesday. It needs feeding. With cans.'},
   {k:'area',a:'mkd',n:500,m:{can:70,board:20,battery:20},t:'The MKD crowd love a claw machine. Hangry people have no impulse control.'},
   {k:'shift',s:1,n:400,m:{bottle:80,can:80,phone:15},t:'Night shift is when the serious gamblers come out. Customers. I mean customers.'},
   {k:'mast',a:'carpark',n:6,m:{can:100,bottle:100,board:40},t:'I am installing the machine that shouldn’t exist. Don’t look directly at it.'},
   {k:'shift',s:1,n:1500,m:{can:130,bottle:120,battery:50,board:50},t:'Last machine. After that I go back to restocking at three in the morning, where I belong.'}],
  top:'A note on the door, in pencil: “Nice one. – R.” Nobody saw him write it.'},
 /* N8 part 1 (20.12.2026): the first of the five new shops. Takes old gear apart for price tags and works on affixes with them (14l-secondhand.ts) */
 second:{pid:'hedda',n:'Second Chance',full:'Second Chance',who:'Hedda',spr:'hedda',c:'#c87a8a',ic:'rags',kind:'Second-hand shop',does:'Takes old gear apart for price tags, then mends, patches and alters affixes with them.',
  pitch:'Hedda ran the alterations corner in a department store for thirty-eight years, until the store became flats. Now she wants a shop where nothing is thrown away: old gear comes in, gets unpicked, and the good bits go back out on something else.',
  d:'Rails of clothes sorted by colour, a sewing machine older than the block and a bowl of price tags on the counter. Hedda can tell what anything is worth by holding it for two seconds. She is rarely wrong and never polite about it.',
  q:[{k:'craft',n:5,m:{rags:15},t:'Bring me five things you were going to throw away. Then take them apart here. Nothing leaves this shop in one piece except the customers.'},
   {k:'area',a:'bottlebank',n:200,m:{rags:25,yarn:5},t:'The clothes bins. Tiffani’s people empty them every Tuesday. You go on Monday.'},
   {k:'elite',n:20,m:{rags:30,stuffing:15,spoon:10},t:'The big ones always wear something decent. Ask them nicely. Then not nicely.'},
   {k:'area',a:'toilet',n:300,m:{feather:20,yarn:20},t:'Feathers for the hat rail. I do not want to know how, and I do not want them to have been on a pigeon this morning.'},
   {k:'craft',n:15,m:{yarn:30,rags:40,silk:10},t:'Mend things. Patch things. A shop like this lives on repeat customers, and you are the only one.'},
   {k:'area',a:'home1',n:400,m:{yarn:40,spoon:25,rags:50},t:'When someone at Sunny Days moves on, their cardigans come to me. It is the circle of life. Go and keep the circle moving.'},
   {k:'shift',s:1,n:300,m:{silk:40,stuffing:50,wellie:20},t:'Night-shift clothes are better made. People who work nights cannot afford to buy twice.'},
   {k:'mast',a:'home2',n:5,m:{rags:80,yarn:60,feather:50},t:'I am putting in a changing room. It is a curtain. It is a very good curtain.'},
   {k:'shift',s:1,n:1500,m:{silk:60,yarn:80,rags:100,stuffing:80},t:'One last thing: my good scissors. They are in a drawer at the old store, behind three floors of flats. You know the way in. You always know the way in.'}],
  top:'Hedda has put a price tag on you. It says “not for sale”. She says it is the highest price in the shop.'},
 /* N8 part 2 (20.12.2026): the second of the five new shops. Heavy armour from bike parts: Armour, Max HP and thorns, where Zomaco's clothes
    give Evasion and Batrick's wood gives weapons and shields. Two of its ten pieces are tools for the main hand (pump, D-lock) */
 spoke:{pid:'volker',n:'Spoke & Sons',full:'Spoke & Sons',who:'Volker',spr:'volker',c:'#e07a2e',ic:'chain',kind:'Bike workshop',does:'Heavy armour from bike parts (Armour, Max HP, thorns), and a pump and a D-lock to hit things with.',
  pitch:'Volker has fixed bikes in a garage behind the market for thirty years. The garage is becoming a car wash. He wants a unit with a proper door, a stand for the bikes and a sign with his sons on it. His sons are on a cycling tour. They have been on it since 2009.',
  d:'Bikes hang from the ceiling like bats. Inner tubes soak in a bucket, everything smells of chain oil and the radio plays the cycling from somewhere very far away. A sign on the wall: SPOKE & SONS. The “& Sons” is newer than the rest.',
  q:[{k:'fish',n:60,m:{bikechain:10,wheel:5},t:'Half the bikes in this city end up in that fountain. Fish me some chains. Don’t bend them. Well. Don’t bend them more.'},
   {k:'area',a:'carpark',n:250,m:{wheel:15,bikechain:15},t:'The car park warden clamps bikes now. Bikes! Go and have a word with his machines.'},
   {k:'craft',n:3,m:{bikechain:25,wellie:10},t:'Make something. A workshop that never sends anything out the door is just a shed with ideas.'},
   {k:'area',a:'busstop',n:300,m:{can:30,spoon:15,wheel:20},t:'The lads at the shelter nick saddles. I don’t want the saddles back. I want them to stop.'},
   {k:'elite',n:30,m:{bikechain:40,wellie:20,cable:15},t:'Brake cables, inner tubes, chains: the big ones carry the lot and never ride anything. Relieve them of it.'},
   {k:'area',a:'home1',n:400,m:{wheel:40,spoon:25,bikechain:40},t:'Sunny Days has a shed full of tricycles nobody rides any more. I have spoken to the manager. Then I have spoken to the shed.'},
   {k:'shift',s:1,n:400,m:{bikechain:60,wheel:40,battery:20},t:'Night riders need lights. I need batteries. You need a reason to be out at night. Everybody wins.'},
   {k:'mast',a:'mkd',n:5,m:{bikechain:80,wheel:60,wellie:40},t:'I am building a tandem. For me and my sons. When they come back. They will come back.'},
   {k:'shift',s:1,n:1500,m:{bikechain:110,wheel:80,spoon:50,wellie:60},t:'The last job: a cuirass from the tandem frame. They are not coming back, are they. Wear it well.'}],
  top:'Volker has painted over “& Sons”. Now it says “& Son”, and there is a small arrow pointing at you.',
  rec:[['skhelm',1,{wheel:2,rags:2},40],['skguard',2,{wheel:3,can:3},80],['skpump',3,{bikechain:4,can:4},150],['skcleat',4,{wellie:4,bikechain:3,spoon:2},250],['skmail',5,{bikechain:14,spoon:4},400],
   ['skrim',6,{wheel:12,bikechain:6,cable:4},650],['skvisor',7,{wheel:10,battery:6,can:10},1000],['sklock',8,{bikechain:18,spoon:10,wheel:6},1500],['skpanni',9,{wheel:16,wellie:10,bikechain:14},2200],['sktandem',10,{bikechain:30,wheel:20,spoon:12,wellie:12},3500]]},
 /* N8 part 3 (20.12.2026): the third of the five new shops. Mo at Phone Damage makes passive gadgets for the neck and trinket slots; Selin makes
    off-hand gadgets with one active effect each (14m-display.ts). A gadget takes the place of a shield, so it is a choice, not a free extra */
 display:{pid:'selin',n:'Display Doctor',full:'Display Doctor',who:'Selin',spr:'selin',c:'#2fa3a3',ic:'powerbank',kind:'Screen repair',does:'Refurbished gadgets for the off hand that do something on their own in a fight: zap, stun, heal or send a drone.',
  pitch:'Selin fixes screens at a folding table in the underpass, under a sign that says DISPLAY DOCTOR and, in smaller letters, NOT A REAL DOCTOR. The council wants the underpass back. She wants a counter, a lamp and a door that locks.',
  d:'A white counter, a magnifying lamp and a tray of tiny screws sorted by a system only Selin understands. She wears a lab coat with “Dr.” written on the pocket in marker. Every gadget on the shelf has been opened, improved and closed again, mostly in that order.',
  q:[{k:'fish',n:60,m:{phone:10,battery:6},t:'People drop their phones in the fountain when they argue on the phone. Which is always. Fish me some.'},
   {k:'area',a:'carpark',n:250,m:{battery:15,cable:12},t:'The ticket machines in the car park run on the same batteries as half my stock. They will not miss them. Ask them politely.'},
   {k:'craft',n:3,m:{board:10,phone:10},t:'Make three things. The first one is always the worst. The second one too. The third one, we sell.'},
   {k:'area',a:'busstop',n:300,m:{phone:25,cable:20,battery:15},t:'The lads at the shelter sell “refurbished” phones. Refurbished means they took the case off. Have a word.'},
   {k:'elite',n:30,m:{board:30,battery:30,cable:30},t:'The big ones always have the newest phones. They never update them. Bring me the parts, I will give them a better life.'},
   {k:'area',a:'home1',n:400,m:{phone:40,battery:30,board:20},t:'Sunny Days hands out tablets for video calls. Nobody calls. Free the tablets.'},
   {k:'shift',s:1,n:400,m:{battery:50,board:40,cable:40},t:'At night the shops shut and the phones die. That is when people pay double. Bring me batteries, lots.'},
   {k:'mast',a:'mkd',n:5,m:{phone:60,board:50,battery:60},t:'I want a second lamp. A brighter one. I can almost see the screws now.'},
   {k:'shift',s:1,n:1500,m:{board:90,battery:80,phone:70,cable:80},t:'My masterpiece: a rig that diagnoses anything. It diagnosed me. I need a holiday.'}],
  top:'Selin has written “Dr.” on your jacket too. She says you have earned it, and it is just as legal as hers.',
  rec:[['dpbank',1,{battery:3,cable:2},40],['dtaser',2,{battery:4,phone:2},80],['dpuck',3,{phone:4,battery:3},150],['ddrone',4,{board:3,battery:4,cable:4},250],['dbrick',5,{battery:10,cable:6},400],
   ['dbaton',6,{battery:10,cable:8,board:4},650],['dspeak',7,{board:8,phone:10,cable:8},1000],['ddrone2',8,{board:14,battery:12,cable:10},1500],['dsolar',9,{battery:20,board:14,phone:10},2200],['ddoc',10,{board:25,battery:25,phone:20,cable:25},3500]]},
 /* N8 part 4 (20.12.2026): the fourth of the five new shops, one of two from the city (city:1: unit 3 only, which opens with your district).
    Norbert prints paperwork (14n-copyshop.ts): stacks of throwaway sheets, one handed to each foe at the start of a fight, that weaken it.
    Morna's gadgets block one ability of one boss; Norbert's paper works on any foe, but only a little, and is used up fight by fight */
 copy:{pid:'norbert',n:'CopyFix',full:'CopyFix',who:'Norbert',spr:'norbert',c:'#3b6fd1',ic:'newspaper',kind:'Copy shop',city:1,does:'Prints paperwork: flyers, parking tickets, complaints and notices. One sheet goes to each foe at the start of a fight and weakens it.',
  pitch:'Norbert ran the copy shop in the harbour office for twenty-two years, until the office went “paperless”. He took the big printer home on a sack truck. He has opinions about fonts and a form for everything, including complaints about his forms.',
  d:'A huge grey printer that sighs like an old dog, a guillotine, a laminator and a wall of paper in every colour. A sign says SELF-SERVICE IS NOT A SERVICE. Norbert stands behind the counter in a short-sleeved shirt and a tie, stapling something that does not need staples.',
  q:[{k:'kill',n:300,m:{plank:10,rags:6},t:'Paper is wood. Wood is pallets. You see where this is going. Bring me pallets, and clear some space while you are out there.'},
   {k:'craft',n:3,m:{battery:10,cable:8},t:'Print three batches. Watch the margins. Everybody forgets the margins.'},
   {k:'elite',n:25,m:{board:10,plank:20},t:'The big ones never read the small print. That is what the small print is for. Bring me parts for a second tray.'},
   {k:'kill',n:800,m:{rags:25,battery:20,cable:15},t:'The toner runs on batteries now. Do not ask me how. Do not ask the printer either, it gets defensive.'},
   {k:'boss',n:3,m:{board:25,plank:40,battery:25},t:'A boss is just a person who has never been sent a proper letter. Beat a few. I will draft the letters.'},
   {k:'shift',s:1,n:400,m:{rags:40,cable:30,board:20},t:'Night shifts print best. Fewer people asking if I do passport photos. I do not do passport photos.'},
   {k:'craft',n:20,m:{plank:60,battery:40},t:'Twenty batches. The printer wants to be useful. So do I, apparently.'},
   {k:'elite',n:120,m:{board:50,cable:50,rags:40},t:'A laminator for the good stuff. Laminated paperwork cannot be ignored. It cannot even be folded.'},
   {k:'shift',s:1,n:1500,m:{plank:100,board:80,battery:80,cable:60},t:'The last order: a stamp. A real one, with a handle. DENIED. APPROVED. FINAL. I have waited my whole life for this.'}],
  top:'Norbert has had your name printed on a little brass sign for the counter: “Head of Paperwork”. He has filed a copy of the sign.'},
 /* N8 part 5 (20.12.2026): the last of the five new shops, the second from the city (city:1: unit 3 only).
    Uwe grills boxed meals from fish, prawns, mystery meat and garden herbs (14o-grill.ts): several small bonuses for a number of fights.
    Walentino teaches you to cook (pocket meals, the plate); Uwe cooks for you, in batches, and his boxes keep */
 grill:{pid:'uwe',n:'Glück’s Grill',full:'Glück’s Grill',who:'Uwe Glück',spr:'uwe',c:'#e0782a',ic:'poker',kind:'Grill house',city:1,does:'Grills boxed meals from fish, prawns and garden herbs. One box is open at a time and gives several small bonuses for 40 fights.',
  pitch:'Uwe Glück ran a grill stand at the harbour market for nineteen years, until the market became a “food hall” with a waiting list and a mission statement. Glück means luck. Uwe says he has used all of his up on the grill, which has never once let him down.',
  d:'A charcoal grill the length of a sofa, a fridge humming the same note since 1996 and a menu board with prices crossed out and written higher, three times. Uwe stands in the smoke in a vest and an apron that says KISS THE COOK, which nobody has.',
  q:[{k:'kill',n:300,m:{plank:12,rags:6},t:'A grill needs wood, and wood is pallets. Bring me some, and work up an appetite while you are out there.'},
   {k:'craft',n:3,m:{can:10,bottle:8},t:'Grill three batches. The first one is for the smoke alarm. It has to learn who is boss.'},
   {k:'elite',n:25,m:{plank:25,wheel:4},t:'The big ones come for the smell. Beat them, and bring me wheels for a proper grill trolley.'},
   {k:'kill',n:800,m:{can:30,rags:20,plank:30},t:'Foil trays. Hundreds of them. You would not believe how many foil trays a grill eats.'},
   {k:'boss',n:3,m:{plank:50,bottle:30,battery:15},t:'A boss is just a customer who has not eaten yet. Beat a few. I will have a box ready.'},
   {k:'shift',s:1,n:400,m:{rags:40,can:40,plank:40},t:'The night crowd is the best crowd. They tip in coins and compliments, mostly compliments.'},
   {k:'craft',n:20,m:{plank:80,bottle:40},t:'Twenty batches. A grill that stands still goes cold. A cold grill is just a table.'},
   {k:'elite',n:120,m:{board:30,can:60,plank:60},t:'A second grill, for the fish only. The meat grill gets jealous, but the fish deserve better.'},
   {k:'shift',s:1,n:1500,m:{plank:120,battery:60,board:50,can:80},t:'The last order: a neon sign. GLÜCK’S GRILL, with the umlaut lit up. The umlaut is the most important part. It always flickers first.'}],
  top:'Uwe has named a box after you: “The Caretaker”, a bit of everything, extra chilli. He says it is the first thing on his menu that has ever sold out.'}};
/* P7b part 1 (docs/berufe-entwurf.md, step 4): from level 6 on, a shop's orders also need trade materials that only a trade gives (no substitute).
   Here the three bin-only materials from scavenging; fishing and gardening materials follow. TEN_TRADE[shop][material] = amounts for the
   orders that move the shop up to level 6, 7, 8, 9 and 10 (q[4]..q[8]). Added to the order tables at load, so balancing stays in this one table */
const TEN_TRADE_FROM=6;
const TEN_TRADE:Dict<Dict<number[]>>={
 zomaco:{fibre:[8,12,20,30,40]},
 phone:{wire:[10,15,25,35,50],fishoil:[4,6,10,15,20]},
 laser:{seashell:[8,12,20,30,40],beeswax:[4,6,10,15,25]},
 batrick:{screws:[8,12,20,30,40],driftwood:[5,8,12,20,30]},
 vend:{glass:[6,10,15,25,35],snacks:[5,8,12,20,30]},
 second:{fibre:[6,10,15,25,35],seashell:[5,8,12,20,30]}, /* N8: thread from the garden, shell buttons from the fountain */
 spoke:{fishoil:[6,10,15,25,35],wire:[5,8,12,20,30]}, /* N8 part 2: fish oil for the chains, copper wire from the bins for cables */
 display:{glass:[6,10,15,25,35],screws:[5,8,12,20,30]}, /* N8 part 3: screen glass and tiny screws from the bins */
 copy:{fibre:[6,10,15,25,35],beeswax:[5,8,12,20,30]}, /* N8 part 4: plant fibre for good paper, beeswax for the seals */
 grill:{driftwood:[6,10,15,25,35],fishoil:[5,8,12,20,30]}, /* N8 part 5: driftwood for the charcoal, fish oil for the grill plates */
 jeweller:{glass:[10,15,25,35,50]}}; /* P7b part 2 added fibre, fish oil, seashell, beeswax and driftwood; Krystal's pearls come with fishing above 50;
    part 3 added the kitchen's vending snacks */
for(const[id,M]of Object.entries(TEN_TRADE)){const D:Dict=id==='jeweller'?JEWEL:TEN[id];if(!D)continue;for(const[k,a]of Object.entries(M))a.forEach((n,i)=>{const Q=D.q[TEN_TRADE_FROM-2+i];if(Q&&n>0)Q.m[k]=(Q.m[k]||0)+n})}
/* where a trade-only material comes from, for order lists and the materials page ('' for ordinary junk) */
const matSrc=(k:string)=>{let s=matSrc0(k);const gr=matGrounds(k);if(s&&gr.length)s=s.replace(' only','')+', or '+gr.join(', ');return s&&NIGHT_MATS.includes(k)?s.replace(' only','')+', or night shifts':s},
 /* step 7: trade grounds whose foes drop a trade material (e.g. fibre at The Compost Heap) */
 matGrounds=(k:string)=>AREAS.filter(A=>(A.zone==='trades'||A.zone==='tfar')&&A.sp.some(([m])=>(MON[m].mt||[]).some(([id])=>id===k))).map(A=>A.n.split(':')[0]).filter((n,i,L)=>L.indexOf(n)===i) /* stage 1 and 2 of a ground share its name */,matSrc0=(k:string)=>{const M=MATS[k];if(!M)return '';if(M.fish)return M.fl?`fountain only from Fishing ${M.fl}`:'fountain only';if(M.scav)return `bins only from Scavenging ${scavFrom(k)}`;if(M.gard)return `garden only from Gardening ${M.gl}`;if(M.cook)return `kitchen only from Cooking ${M.cl}`;return ''};
const TEN_TASK={area:T=>`Defeat ${T.n} foes in ${AR[T.a].n}`,kill:T=>`Defeat ${T.n} foes anywhere`,elite:T=>`Defeat ${T.n} elite foes, anywhere`,fish:T=>`Cast ${T.n} times at the fountain`,cook:T=>`Cook ${T.n} portions at the Walentino`,
 boss:T=>`Win ${T.n} boss fights`,shift:T=>`Defeat ${T.n} foes on the ${SHIFTS[T.s].n} or harder`,mast:T=>`Reach mastery ${T.n} in ${AR[T.a].n}`,craft:(T,id)=>id==='second'?`Take apart or work on ${T.n} things here`:id==='vend'?`Use the machines ${T.n} times`:id==='laser'?`Have ${T.n} things engraved`:id==='jeweller'?`Do ${T.n} jobs at the gem bench (crack, cut or upgrade)`:`Make ${T.n} things here`,
 gem:T=>`Find ${T.n} gems in the city`};
/* 23.12.2026: the last order of these eight shops was 500 foes on the double shift; that shift now waits for the first prestige, so it is 1,500 on the night shift (like CopyFix and Glück’s Grill) */
const TEN_WAS_DOUBLE=['zomaco','phone','laser','batrick','vend','second','spoke','display'];
const tenCnt=(T,id)=>T.k==='area'?st.ak[T.a]||0:T.k==='mast'?mast(T.a).lvl:T.k==='craft'?st.cnt.craft[id]||0:T.k==='shift'?st.cnt['s'+T.s]||0:st.cnt[T.k]||0;
/* J1 part 2: the Jeweller runs on the same job code (st.ten.t.jeweller), with her own orders and prices in JEWEL */
const tenDef=(id:string):Dict=>id==='jeweller'?JEWEL:TEN[id],tenCost=(id:string,lv:number)=>{const c=(tenDef(id).cost||TEN_COST)[lv];return c==null?c:Math.round(c*(1-flatV('tcut')))}; /* H1: the cellar workbench */
const tenQ=id=>{const t=st.ten.t[id];return t&&t.lv<TEN_MAX?tenDef(id).q[t.lv-1]:null};
const tenProg=id=>{const Q=tenQ(id),t=st.ten.t[id];if(!Q)return 0;return Math.min(Q.n,Q.k==='mast'?tenCnt(Q,id):tenCnt(Q,id)-(t.q0||0))};
function tenStart(id){const t=st.ten.t[id],Q=tenQ(id);t.dl={};t.q0=Q?tenCnt(Q,id):0}
const tenReady=id=>{const Q=tenQ(id),t=st.ten.t[id];return!!Q&&tenProg(id)>=Q.n&&Object.entries(Q.m).every(([k,n])=>(t.dl[k]||0)>=n)&&st.coins>=tenCost(id,t.lv+1)};
/* quality of crafted things grows with the tenant's level, never above Mint Condition (tiers 6-8 only come from the harder shifts) */
const tenTier=lv=>Math.max(lv>=8?3:lv>=5?2:1,rollTier({loot:1+.2*lv,tier:.1*lv,maxT:MAX_TIER}));
const tenFloor=lv=>RAR[lv>=8?3:lv>=5?2:1].n;
/* 0.83: crafting rolls a random condition (never Junk); the shop level sets the ceiling: Limited Edition up to level 7, Collector's Item from 8,
   Urban Legend from 9, and level 10 gives a flat 3% Urban Legend chance. Higher levels also roll better (more loot weight). Every crafted item carries a set */
const craftMax=lv=>lv>=10?7:lv>=7?6:5,CRAFT_UL10=.03; /* shop level 10: a flat 3% chance of Urban Legend, so a full Urban Legend set is reachable */
const craftMin=lv=>lv>=7?4:lv>=6?3:lv>=5?2:1; /* worst condition: Used until 4, Decent from 5, Refurbished from 6, Mint from 7 */
const CRAFT_TOP={lim:.06,col:.01},CRAFT_TOP10={lim:.13,col:.07}; /* shop level 7-9: 93% Mint, 6% Limited, 1% Collector's; level 10: 3% Urban Legend, 7% Collector's, 13% Limited, rest Mint */
const craftTier=lv=>{if(lv>=10&&R()<CRAFT_UL10)return 7;if(lv>=7){const T=lv>=10?{lim:CRAFT_TOP10.lim/(1-CRAFT_UL10),col:CRAFT_TOP10.col/(1-CRAFT_UL10)}:CRAFT_TOP,x=R();return x<T.col?6:x<T.col+T.lim?5:4}return Math.max(craftMin(lv),rollTier({loot:1+.2*lv,tier:.1*lv,maxT:craftMax(lv)}))};
/* 0.93 (Ari): when the bag is full and a Limited Edition or better (or a legend) drops, the worst item in the bag is sold to make room.
   Worst = lowest condition, then lowest value; legends are never sold, and only items worse than the new one count */
const KEEP_RARE_AT=5;function makeRoom(it){if(st.bag.length<bagCap()||!(it.u||it.r>=KEEP_RARE_AT))return null;let w=-1;st.bag.forEach((x,i)=>{if(x.u||x.lock||hasGems(x)||x.r>=it.r&&!it.u)return;if(w<0||x.r<st.bag[w].r||x.r===st.bag[w].r&&x.val<st.bag[w].val)w=i});if(w<0)return null;const x=st.bag.splice(w,1)[0];coin(x.val,'sell');const t=`made room: sold ${RAR[x.r].n} ${x.n} for ${money(x.val)}`;note(`Bag full, ${t}.`,'',true);return t}
function giveItem(it,how){st.found[it.id+':'+it.r]=1;SC=null;makeRoom(it);if(st.bag.length>=bagCap()){coin(it.val,'sell');note(`${how}: ${RAR[it.r].n} ${it.n}, but your bag is full. Sold for ${money(it.val)}.`,'bad',true);return}st.bag.push(it);note(`${how}: ${RAR[it.r].n} ${it.n}${it.set&&SET_BY[it.set]?` (${SET_BY[it.set].n} set)`:''}`,'good',true)}
const payMats=m=>{for(const[k,n]of Object.entries(m))st.mats[k]-=n},hasMats=m=>Object.entries(m).every(([k,n])=>(st.mats[k]||0)>=n);
const matCost=m=>Object.entries(m).map(([k,n])=>`<span class="${(st.mats[k]||0)>=n?'':'down'}">${n}× ${esc(MATS[k].n)} (${st.mats[k]||0})</span>`).join(' + ');
/* Kerfuffle: one engraving per item, re-engraving replaces it. Values grow 15% per level; the set emblem changes an item's set */
const ENG=[{k:'init',lv:1,n:'Your Initials',b:{hp:15},m:{plank:3},c:30},{k:'lucky',lv:2,n:'Lucky Number',b:{dmg:4},m:{plank:4,can:2},c:60},{k:'steady',lv:3,n:'A Steady Line',b:{acc:6},m:{plank:5,chairleg:2},c:100},
 {k:'quick',lv:4,n:'Speed Stripes',b:{eva:6},m:{plank:6,chairleg:3},c:150},{k:'tough',lv:5,n:'Reinforced Edge',b:{def:3},m:{chairleg:6,plank:6},c:220},{k:'emblem',lv:6,n:'Set Emblem',set:1,m:{chairleg:10,plank:10,silk:4},c:400},
 {k:'crest',lv:7,n:'Family Crest',b:{coin:2,xp:.02},m:{plank:12,chairleg:8,board:2},c:500},{k:'bold',lv:8,n:'Bold Lettering',b:{crit:.03},m:{plank:14,chairleg:10,yarn:4},c:700},
 {k:'grain',lv:9,n:'Against the Grain',b:{apen:.04},m:{chairleg:16,plank:16,board:4},c:1000},{k:'master',lv:10,n:'Masterpiece',b:{dmg:4,acc:4,eva:4,hp:20,def:2,dmgP:.02},m:{plank:25,chairleg:25,silk:8,board:6},c:1800}];
const engVal=(E,lv)=>Object.fromEntries(Object.entries(E.b).map(([k,v])=>{const x=v*(1+.15*(lv-1));return[k,v<1?Math.round(x*1000)/1000:k==='def'?Math.round(x*10)/10:Math.round(x)]}));
function engrave(it,E,lv,set){if(E.set){it.set=set;it.emb=1}else{if(it.eng)for(const[k,v]of Object.entries(it.eng.b)){it.st[k]=Math.round(((it.st[k]||0)-v)*1000)/1000;if(!it.st[k])delete it.st[k]}
 const b=engVal(E,lv);for(const[k,v]of Object.entries(b))it.st[k]=Math.round(((it.st[k]||0)+v)*1000)/1000;it.eng={k:E.k,n:E.n,b}}SC=null}
/* Vend & Pray: every level adds a machine. A pull costs coins and materials; p = [weight, prize, ...]: food id, mat (amount), item (lowest tier, set chance), vitem (machine-only item), coins [min,max] */
const VEND:Dict[]=[{lv:1,n:'Snack Machine',c:5,m:{can:1},p:[[45,'food','chips'],[25,'food','energy'],[15,'mat',2],[10,'food','kebab'],[5,'coins',[10,30]]]},
 {lv:2,n:'Capsule Toys',c:10,m:{can:2},p:[[50,'mat',3],[30,'vitem','vcapsule'],[15,'food','mealdeal'],[5,'coins',[20,60]]]},
 {lv:3,n:'Scrap Swap',swap:1},
 {lv:4,n:'Mystery Box',c:40,m:{can:3,bottle:2},p:[[60,'item',1],[25,'mat',4],[15,'vitem','vplush']]},
 {lv:5,n:'Claw Machine',c:80,m:{can:4,bottle:3},p:[[40,'vitem','vplush'],[30,'mat',5],[25,'item',2],[5,'coins',[100,300]]]},
 {lv:6,n:'Lucky Dip',c:150,m:{can:6,bottle:4},p:[[60,'item',2,.6],[25,'mat',6],[15,'vitem','vkey']]},
 {lv:7,n:'Fortune Teller',c:250,m:{can:8,bottle:6},p:[[45,'vitem','vcard'],[35,'item',3],[20,'mat',8]]},
 {lv:8,n:'Gold Capsule Machine',c:400,m:{can:10,bottle:8,battery:2},p:[[50,'item',3,.5],[30,'vitem','vkey'],[20,'coins',[400,1200]]]},
 {lv:9,n:'Rare Drop Machine',c:650,m:{can:14,bottle:10,board:2},p:[[70,'item',4,.4],[30,'mat',12]]},
 {lv:10,n:'The Machine That Shouldn’t Exist',c:1000,m:{can:20,bottle:15,board:4},p:[[50,'item',4,.8],[20,'vitem','vcoin'],[30,'mat',15]]}];
const SWAP_IN=6,swapOut=lv=>3+fl(lv/3);
const vendPool=()=>[...new Set(AREAS.filter(A=>isOpen(A.id)&&A.zone&&!A.fishing).flatMap(A=>A.sp.flatMap(([id])=>MON[id].d.map(([i])=>i))))].filter(i=>!ITEMS[i].uq);
function vendPull(V,lv){const [,k,a,b]=pick(V.p.map(p=>[p,p[0]]))[0];
 if(k==='food'){putStock(a,1);note(`${V.n}: a ${FOOD[a].n}. It waits at home.`,'good',true)}
 else if(k==='mat'){const ks=Object.keys(MATS).filter(x=>!matTrade(x)),id=ks[fl(R()*ks.length)],n=addMat(id,a);note(`${V.n}: ${MATS[id].n} ×${a}${n<a?` (only ${n} fit)`:''}.`,'good',true)}
 else if(k==='coins'){const c=r2(a[0]+R()*(a[1]-a[0]));coin(c,'vend');note(`${V.n}: a pile of coins, ${money(c)}!`,'good',true)}
 else{const id=k==='vitem'?a:(P=>P[fl(R()*P.length)])(vendPool()),r=k==='item'?Math.max(a,tenTier(lv)):tenTier(lv),it=mkItem(id,{r});it.set=rollSet(id,k==='item'&&b!=null?b:SET_TAG_CH);giveItem(it,V.n)}}
/* the card with a shop's next level-up job (tenants and the Jeweller) */
function tenJob(id){const T=tenDef(id),t=st.ten.t[id],Q=tenQ(id),lv=t.lv;
 let quest='';if(Q){const p=tenProg(id),cost=tenCost(id,lv+1),matsOk=Object.entries(Q.m).every(([k,n])=>(t.dl[k]||0)>=n),canGive=Object.entries(Q.m).some(([k,n])=>(t.dl[k]||0)<n&&(st.mats[k]||0)>0);
  quest=`<div class="card stackv"><h3>Level ${lv+1}: what ${esc(T.who)} needs</h3><div class="say">${portrait(T.pid+(tenReady(id)?':h':''),32)}<div class="quote">${esc(Q.t)}</div></div>
  <div><div class="row"><span style="flex:1">${p>=Q.n?'✓ ':''}${esc(TEN_TASK[Q.k](Q,id))}</span><span class="nums">${p} / ${Q.n}</span></div><div class="bar sw thin"><i style="width:${p/Q.n*100}%"></i></div></div>
  <div class="grid">${Object.entries(Q.m).map(([k,n])=>{const g=t.dl[k]||0;return `<div class="stat"><span>${matIc(k,20)} ${esc(MATS[k].n)} <span class="mute small">(you have ${st.mats[k]||0}${matSrc(k)?', '+matSrc(k):''})</span></span><b class="${g>=n?'':'mute'}">${g>=n?'✓ ':''}${g} / ${n}</b></div>`}).join('')}</div>
  <div class="row"><button data-a="tgive" data-v="${id}" ${canGive?'':'disabled'}>Hand over materials</button><button class="go" data-a="tlvl" data-v="${id}" ${tenReady(id)?'':'disabled'}>Move up to level ${lv+1} · <span class="cost ${st.coins>=cost?'':'no'}">${money(cost)} c</span></button></div>
  <p class="mute small">You can hand over materials bit by bit. ${matsOk?'All materials are in.':''}</p></div>`}
 else quest=`<div class="card"><p class="quote">${esc(T.top)}</p></div>`;
 return quest}
function tenInfo(i){const id=st.ten.slots[i],S=TEN_SLOT[i];
 if(!id){if(!S.open())return `<div class="card stackv"><h3>Empty shop · unit ${i+1}</h3><p class="mute">A shop on the ground floor of the block with a FOR RENT sign in the window. ${esc(S.need)} and Mrs Birzer will let you choose a tenant.</p></div>`;
  const taken=new Set(st.ten.slots.filter(Boolean));
  return `<div class="card gold stackv"><div class="row">${portrait('vance',48)}<div style="flex:1"><h3>Choose a tenant · unit ${i+1}</h3><p class="mute">Mrs Birzer fans out the applications like a winning hand. “You pick. You know the street now. Whoever it is, the rent goes up.” Once they sign, they stay for good.</p></div></div>
  ${Object.entries(TEN).filter(([k,T])=>!taken.has(k)&&(!T.city||i===2)).map(([k,T])=>`<div class="slot" style="border-left:4px solid ${T.c};align-items:flex-start">${spr(T.spr,48)}<div style="flex:1"><b style="color:${T.c}">${esc(T.full)}</b> <span class="mute small">${esc(T.kind)}</span><p class="small">${esc(T.pitch)}</p><div class="nums">${esc(T.does)}</div>
   ${ui.tconf===k?`<div class="row" style="margin-top:6px"><span class="small">Let unit ${i+1} to ${esc(T.n)} for good?</span><button class="go" data-a="tpick2" data-v="${i}:${k}">Yes, sign</button><button data-a="tnope">No</button></div>`:''}</div>${ui.tconf===k?'':`<button class="go" data-a="tpick" data-v="${k}">Choose</button>`}</div>`).join('')}
  <p class="mute small">Three shops, ${Object.keys(TEN).length} applicants: ${Object.keys(TEN).length-3} of them will not get a unit this time.${i===2?' The applicants from the city only want this unit.':' Two applicants from the city only come for unit 3, which opens with your district.'}</p></div>`}
 const T=TEN[id],t=st.ten.t[id],Q=tenQ(id),lv=t.lv;
 const quest=tenJob(id);
 const head=`<div class="card stackv"><div class="row">${portrait(T.pid+(lv>=TEN_MAX?':h':''),48)}<div style="flex:1"><h3 style="color:${T.c}">${esc(T.full)}</h3><span class="mute small">${esc(T.kind)} · ${esc(T.who)} · unit ${i+1}</span><p class="mute">${esc(T.d)}</p></div></div>
  <div class="row"><b style="flex:1 0 auto">Level ${lv} / ${TEN_MAX}</b><span class="nums">${esc(T.does)}</span></div><div class="bar ex"><i style="width:${lv/TEN_MAX*100}%"></i></div></div>`;
 let goods='';
 if(T.rec)goods=`<div class="card stackv"><h3>Made to order</h3><p class="mute small">Every piece comes out in a random condition from ${RAR[craftMin(lv)].n} up to <b style="color:${RAR[craftMax(lv)].c}">${RAR[craftMax(lv)].n}</b> (levels 7–9: 93% ${RAR[4].n}, 6% ${RAR[5].n}, 1% ${RAR[6].n}; level 10: 3% ${RAR[7].n}, 7% ${RAR[6].n}, 13% ${RAR[5].n}, the rest ${RAR[4].n}). Higher levels roll better. Every piece comes with a set.</p>
  ${T.rec.map(([iid,rl,m,c])=>{const I=ITEMS[iid],open=lv>=rl,can=open&&hasMats(m)&&st.coins>=c;
   return `<div class="slot">${itemIcon({id:iid},32)}<div style="flex:1"><b>${esc(I.n)}</b> <span class="mute small">${SLOTS.find(s=>s[0]===slotsFor(I.sl)[0])[1]}${open?'':` · from level ${rl}`}</span><div class="nums">${effJoin(effL(I.st))} (in ${RAR[0].n} condition)</div>${I.ga?gaLine({id:iid}):''}${open?`<div class="nums">${matCost(m)}</div>`:''}</div>
   ${open?`<button class="go" data-a="tcraft" data-v="${id}:${iid}" ${can?'':'disabled'}><span class="cost ${st.coins>=c?'':'no'}">${money(c)} c</span></button>`:''}</div>`}).join('')}</div>`;
 if(id==='laser'){const E=ENG.find(e=>e.k===ui.eng&&e.lv<=lv)||ENG[0],items=[...SLOTS.map(([k])=>st.eq[k]).filter(Boolean),...st.bag],can=hasMats(E.m)&&st.coins>=E.c&&(!E.set||ui.emb);
  goods=`<div class="card stackv"><h3>Engraving</h3><p class="mute small">One engraving per item: a new one replaces the old. Engravings get 15% stronger with every level of the shop (now ×${(1+.15*(lv-1)).toFixed(2)}).</p>
  <div class="row" style="flex-wrap:wrap;gap:6px">${ENG.map(e=>e.lv<=lv?`<button class="${e.k===E.k?'on':''}" data-a="teng" data-v="${e.k}">${esc(e.n)}</button>`:`<button disabled title="From level ${e.lv}">??? · level ${e.lv}</button>`).join('')}</div>
  <div class="slot"><div style="flex:1"><b>${esc(E.n)}</b><div class="nums">${E.set?'Changes the item’s set to the one you pick:':effJoin(effL(engVal(E,lv)))}</div><div class="nums">${matCost(E.m)} · ${money(E.c)} coins</div></div></div>
  ${E.set?`<div class="row" style="flex-wrap:wrap;gap:6px">${SETS.map(X=>`<button class="${ui.emb===X.id?'on':''}" style="border-color:${X.c};color:${X.c}" data-a="temb" data-v="${X.id}">${esc(X.n)}</button>`).join('')}</div>`:''}
  <div class="grid">${items.map(it=>`<div class="slot">${itemIcon(it)}<div style="flex:1">${iname(it)}${it.eng?`<span class="tag" style="color:${T.c}">engraved: ${esc(it.eng.n)}</span>`:''}<div class="nums">${effI(tenGrowE(it),'g'+it.uid,it)}</div></div><button class="go" data-a="tengit" data-v="${it.uid}" ${can&&!(E.set&&it.set===ui.emb)?'':'disabled'}>Engrave</button></div>`).join('')}</div></div>`}
 if(id==='vend'){const swap=lv>=3,mk=Object.keys(MATS).filter(k=>(st.mats[k]||0)>=SWAP_IN);
  goods=`<div class="card stackv"><h3>The machines</h3><p class="mute small">Every pull is random. Items come out ${tenFloor(lv)} or better at level ${lv}, and the later machines have better ones. Machine-only items: Capsule Toy, Claw-Machine Plushie, Gold-Plated Keyring, Fortune Teller’s Card and one more.</p>
  ${VEND.filter(V=>!V.swap).map((V,j)=>{const open=lv>=V.lv,can=open&&hasMats(V.m)&&st.coins>=V.c,tot=V.p.reduce((a,p)=>a+p[0],0);
   return `<div class="slot">${spr('vend',32,open?null:SIL)}<div style="flex:1"><b>${open?esc(V.n):'???'}</b> <span class="mute small">${open?'':'from level '+V.lv}</span>${open?`<div class="nums">${V.p.map(p=>`${Math.round(p[0]/tot*100)}% ${p[1]==='food'?FOOD[p[2]].n:p[1]==='mat'?`${p[2]} random materials`:p[1]==='coins'?'coins':p[1]==='vitem'?ITEMS[p[2]].n:`an item, ${RAR[Math.max(p[2],lv>=8?3:lv>=5?2:1)].n} or better${p[3]?`, ${pct(p[3])} with a set`:''}`}`).join(' · ')}</div><div class="nums">${matCost(V.m)}</div>`:''}</div>
   ${open?`<button class="go" data-a="tvend" data-v="${VEND.indexOf(V)}" ${can?'':'disabled'}><span class="cost ${st.coins>=V.c?'':'no'}">${money(V.c)} c</span></button>`:''}</div>`}).join('')}
  <h3>Scrap Swap</h3>${swap?`<p class="mute small">Feed it ${SWAP_IN} of one material, get ${swapOut(lv)} random other materials back (more at higher levels). Things from the fountain never come out of it.</p><div class="row" style="flex-wrap:wrap;gap:6px">${mk.length?mk.map(k=>`<button data-a="tswap" data-v="${k}">${matIc(k,18)} ${SWAP_IN} ${esc(MATS[k].n)}</button>`).join(''):'<span class="mute small">You need at least 6 of one kind.</span>'}</div>`:'<p class="mute small">Arrives at level 3.</p>'}</div>`}
 if(id==='second')goods=zcGoods(lv);
 if(id==='copy')goods=kfGoods(lv);
 if(id==='grill')goods=glGoods(lv);
 const cur=ui.ttab==='goods'?'goods':'job';
 return head+subTabs('ttab',[['job',Q?`Level ${lv+1}`:'Done'],['goods',id==='laser'?'Engraving':id==='vend'?'Machines':id==='second'?'Workbench':id==='copy'?'Print shop':id==='grill'?'The grill':'Made to order']],cur)+(cur==='job'?quest:goods)}

const fishLog=t=>{const L=st.fish.log||(st.fish.log=[]);L.push(t);if(L.length>12)L.shift()};
function fishGet(c,hand){const m=hand?2:1,F=FT();st.cnt.fish++;let xp=(hand?2:1)*fishXpBase();fishLog((hand?'By hand: ':'')+(c.k==='mat'?MATS[c.id].n+(m>1?' ×'+m:''):c.k==='coins'?'Wishing coins':c.k==='ing'?'Fish':c.k==='gear'?'A Fountain Regular piece!':MON[c.id].n+' on the line'));
 if(c.k==='mat'){const n=addMat(c.id,m+(MATS[c.id].fish&&R()<(F.fmat||0)?1:0));if(n)note(`You fish out: ${MATS[c.id].n}${n>1?` ×${n}`:''}.`)}
 else if(c.k==='coins'){const n=r2((.05+R()*.3)*m*(1+(F.fcoin||0)));coin(n,'fish');note(`Wishing coins: +${money(n)}. Somebody’s wish, your rent.`)}
 else if(c.k==='gear'){const X=SET_BY.fisher,id=X.items[fl(R()*X.items.length)],it=mkItem(id,{r:Math.min(MAX_TIER,rollTier({loot:1+.05*st.fish.lv,tier:.03*st.fish.lv,maxT:MAX_TIER}))});it.set='fisher';giveItem(it,'Out of the fountain')}
 else if(c.k==='ing'){const q=m*(1+(F.ffish||0));st.stock[c.id]=(st.stock[c.id]||0)+q;note(`You catch ${m>1?'two fish':'a fish'}. It looks surprised too.`)}
 else{xp*=3;note(`Something bites hard: ${MON[c.id].n}!`,'story',true);st.act={k:'fight',a:'fountain',one:c.id};st.c={};spawn()}
 profXp('fish',Math.round(xp*(1+(F.fxp||0))*10)/10,L=>{hint('notebook');note(`Fishing level ${L}!`,'good',true)}); /* P8: cap 50 unless it is your trade */dirty=true}
function fishCast(S){if(!(st.stock.bait>0)){st.act=null;note('Out of bait. Morna sells more.','bad',true);dirty=true;return}const F=FT();if(!(R()<(F.fbait||0)))st.stock.bait--;if(!st.flags.fish)story('fish');const c=fishRoll(F.flegend?2:1);fishGet(c,false);if(c.k!=='foe'&&R()<(F.fdbl||0)){const c2=fishRoll(F.flegend?2:1);if(c2.k!=='foe')fishGet(c2,false)}}
