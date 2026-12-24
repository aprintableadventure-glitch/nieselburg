/* ---------- items: absolute values only ---------- */
/* sl = item type; trinkets fit either trinket slot. Every item drops in one area only (see the d lists in MON and the sets' areas) */
const ITEMS={stick:{n:'Broom Handle',sl:'main',st:{dmg:1},t:'#8c5a34'},knife:{n:'Butter Knife',sl:'main',st:{dmg:2,acc:1},t:'#c9ced6'},fork:{n:'Garden Rake',sl:'main',st:{dmg:3,acc:2},t:'#9aa3ad'},
hatchet:{n:'Fireplace Poker',sl:'main',st:{apen:0.05,dmg:5,acc:2},t:'#9aa3ad'},blade:{n:'Hockey Stick',sl:'main',st:{apen:0.05,dmg:7,acc:4},t:'#6f9a4a'},
lid:{n:'Bin Lid',sl:'off',st:{def:2},t:'#7d858f'},torch:{n:'Torch',sl:'off',st:{acc:3},t:'#f2c14e'},
cap:{n:'Baseball Cap',sl:'head',st:{acc:2},t:'#3b6fd1'},helmet:{n:'Bike Helmet',sl:'head',st:{def:2,hp:5},t:'#c8323b'},
shirt:{n:'Hoodie',sl:'body',st:{def:1},t:'#b8a27a'},vest:{n:'Padded Jacket',sl:'body',st:{def:2,hp:5},t:'#8c5a34'},hide:{n:'Hi-Vis Vest',sl:'body',st:{def:4,hp:10},t:'#e8d23a'},
track:{n:'Tracksuit Top',sl:'body',st:{eva:4},t:'#5aa845'},windb:{n:'Windbreaker',sl:'body',st:{eva:7,hp:5},t:'#6fb7ff'},
joggers:{n:'Jogging Bottoms',sl:'legs',st:{eva:3},t:'#8a8f9c'},cargo:{n:'Cargo Trousers',sl:'legs',st:{def:1,hp:5},t:'#6b5434'},
trainers:{n:'Old Trainers',sl:'feet',st:{eva:2},t:'#e9e3c8'},boots:{n:'Steel-Toe Boots',sl:'feet',st:{def:2,dmg:1},t:'#5b3d22'},
pebble:{n:'Lucky Bottle Cap',sl:'trinket',st:{acc:2},t:'#9aa3ad'},foot:{n:"Rabbit’s Foot",sl:'trinket',st:{eva:3},t:'#e9e3c8'},tooth:{n:'Marten-Tooth Necklace',sl:'neck',st:{dmg:2,eva:2},t:'#e9e3c8'},
wraps:{n:'Hand Wraps',sl:'main',st:{dmg:4,acc:3},t:'#e9e3c8'},rope:{n:'Skipping Rope',sl:'off',st:{eva:3,acc:2},t:'#c8323b'},bshorts:{n:'Boxing Shorts',sl:'legs',st:{eva:3,hp:5},t:'#c8323b'},headguard:{n:'Head Guard',sl:'head',st:{def:2,eva:1},t:'#3b6fd1'}};
const SLOTS=[['head','Head','cap'],['main','Main hand','sword'],['off','Off hand','shield'],['body','Body','armour'],['legs','Legs','pants'],['feet','Boots','boot'],['neck','Neck','amulet'],['trinket1','Trinket','ring'],['trinket2','Trinket','ring']];
/* item sets: one per talent direction and one per pair of neighbouring directions. A set is a tag on a dropped item: any item can drop
   with any set (SET_TAG_CH, more from rare and elite foes). Wearing 2, 4, 6 and 8 items with the same set adds up its bonuses.
   Each set also has eight themed items (items below); they carry their own set more often (SET_HOME) and drop as extra loot
   in the set's area (SET_CH per kill). New themed items get their stats from the set's profile */
const SET_SLOTS=['head','main','off','body','legs','feet','neck','trinket'];
const SLOT_BUDGET={main:6,body:6,head:4,legs:4,off:4,feet:3,neck:3,trinket:3},STAT_PER_PT={dmg:1,acc:1.5,eva:1.5,def:.7,hp:5,coin:.5};
/* N2 (19.12.2026): gear drops ~40% rarer so the shops matter more; applies to foe gear lists, set pieces and legends.
   Materials, gems, food and trade stuff are not touched. Pickpocketing (a talent) is not a drop and keeps its chance */
const ITEM_DROP=.6;
const SET_CH=.02,SET_RARE=5,SET_TAG_CH=.3,SET_TAG_BOOST=1.6,SET_HOME=.5,SET_AREA_SCALE={hall:.6,garden:.8,yard:.9,cellar:1,bunker:1.25,fountain:2.2,night:1}; /* later areas drop stronger new pieces */
const SETS=[
 {id:'bouncer',n:'Bouncer',dir:'Muscle',c:'#f08a4b',area:'yard',prof:{dmg:.8,hp:.2},b:{2:{dmg:3,dmgP:.04},4:{pierce:2,apen:.05,dmgP:.04},6:{dmg:4,dmgP:.06,critdmg:4},8:{twice:.15,dmg:5,dmgP:.1}},
  items:['Bouncer’s Beanie','Velvet Rope Post','Guest-List Clipboard','vest','Black Suit Trousers','Doc Boots','Gold-Look Chain','Earpiece']},
 {id:'darts',n:'Darts Night',dir:'Aim',c:'#f2c14e',area:'bunker',prof:{acc:1},b:{2:{acc:4,accP:.06},4:{crit:.04,accP:.05},6:{acc:5,accP:.08,critdmg:5},8:{open:10,crit:.06,accP:.1}},
  items:['Darts Visor','Tungsten Darts','Chalk Scoreboard','Team Darts Shirt','Lucky Slacks','Oche Shoes','Pub League Medal','Spare Flights']},
 {id:'sunday',n:'Sunday League',dir:'Hustle',c:'#5fb86c',area:'garden',prof:{eva:1},b:{2:{eva:4,evaP:.06},4:{spd:.08,evaP:.06},6:{eva:5,evaP:.08,dodgeheal:2},8:{rip:.5,twice:.12,evaP:.1}},
  items:['Team Bobble Hat','Corner Flag','Water Bottle','track','joggers','Moulded Studs','Whistle on a String','foot']},
 {id:'carboot',n:'Car Boot Sale',dir:'Scrounging',c:'#c58cf2',area:'hall',prof:{coin:.6,eva:.4},b:{2:{coin:1,xp:.04},4:{loot:.15,gearx:.04},6:{coin:2,meatC:.3,gearx:.06},8:{loot:.25,rare:.5,gearx:.1}},
  items:['Bucket Hat','Folding Table Leg','Cash Tin','Fleece With Pockets','Zip-Off Trousers','Market Boots','Coin Pouch on a Cord','pebble']},
 {id:'night',n:'Night Shift',dir:'Thick Skin',c:'#e8d23a',area:'cellar',prof:{def:.7,hp:.3},b:{2:{def:2,defP:.06},4:{hp:20,hpP:.04,defP:.04},6:{blk:.08,def:3,defP:.06},8:{thornsArm:.35,blk:.08,defP:.1}},
  items:['helmet','Monkey Wrench','torch','hide','Reflective Overtrousers','boots','Keycard Lanyard','Thermos Flask']},
 {id:'allot',n:'Allotment',dir:'Stamina',c:'#d9a24b',area:'garden',prof:{hp:.8,def:.2},b:{2:{hp:15,hpP:.04},4:{regenP:.003,hpP:.04,ls:.02},6:{hp:25,hpP:.06,killheal:3},8:{ls:.04,regenP:.005,hpP:.1}},
  items:['Straw Hat','fork','lid','Gardening Smock','Muddy Corduroys','Wellies','Twine Necklace','Lucky Carrot']},
 {id:'snooker',n:'Snooker Hall',dir:'Muscle and Aim',c:'#3b9a5a',area:'cellar',prof:{dmg:.5,acc:.5},b:{2:{dmg:1,acc:3,dmgP:.03,accP:.03},4:{crit:.04,accP:.04},6:{pierce:2,critdmg:4,dmgP:.05},8:{fin:.3,crit:.05,dmgP:.05,accP:.05}},
  items:['Green Eyeshade','Snooker Cue','Cube of Chalk','Waistcoat','Pressed Trousers','Polished Brogues','Bow Tie','The Black Ball']},
 {id:'paper',n:'Paper Round',dir:'Aim and Hustle',c:'#6fb7ff',area:'hall',prof:{acc:.5,eva:.5},b:{2:{acc:3,eva:3,accP:.03,evaP:.03},4:{spd:.08,evaP:.04},6:{counter:.1,accP:.05},8:{twice:.12,open:6,accP:.05,evaP:.05}},
  items:['cap','Rolled-Up Newspaper','Bike Bell','Anorak','Cycling Shorts','trainers','Door Key on a String','Rubber-Band Ball']},
 {id:'rider',n:'Delivery Rider',dir:'Hustle and Scrounging',c:'#2fb8a8',area:'bunker',prof:{eva:.6,coin:.4},b:{2:{eva:3,coin:1,evaP:.04},4:{resp:.2,xp:.05},6:{loot:.15,eva:4,evaP:.06},8:{xp:.15,spd:.08,evaP:.08}},
  items:['Rider Helmet','Bike Lock','Thermal Box Lid','Rider Jacket','Rain Trousers','Pedal Shoes','Phone Lanyard','Tip Token']},
 {id:'skip',n:'Skip Diver',dir:'Scrounging and Thick Skin',c:'#8a7a5a',area:'cellar',prof:{coin:.4,def:.6},b:{2:{def:2,coin:1,defP:.04},4:{thornsArm:.25,defP:.04},6:{meatC:.5,def:3,gearx:.05},8:{loot:.2,blk:.08,defP:.06,gearx:.06}},
  items:['Dented Hard Hat','Litter Picker','Skip Lid','Rubber Apron','Waders','Rigger Boots','Bottle-Opener Chain','Found Wedding Ring']},
 {id:'lollipop',n:'Lollipop Lady',dir:'Thick Skin and Stamina',c:'#f4efe6',area:'garden',prof:{def:.5,hp:.5},b:{2:{def:2,hp:15,hpP:.03},4:{regenP:.003,defP:.04},6:{shield:10,hpP:.06},8:{blk:.1,hp:30,hpP:.06,defP:.06}},
  items:['Peaked Cap','Lollipop Sign','Umbrella','Long White Coat','Thermal Tights','Sensible Shoes','Woolly Scarf','Boiled Sweet']},
 {id:'removal',n:'Removal Crew',dir:'Stamina and Muscle',c:'#8c5a34',area:'bunker',prof:{hp:.5,dmg:.5},b:{2:{hp:15,dmg:2,hpP:.03},4:{killheal:4,dmgP:.04,ls:.02},6:{adr:1,dmgP:.05,hpP:.04},8:{ls:.04,dmg:5,dmgP:.06,hpP:.06}},
  items:['Sweatband','Crowbar','Furniture Pad','Work Overalls','Knee-Pad Trousers','Safety Trainers','Tape Measure on a Cord','Sandwich Bag']},
 /* 0.117 (Ari): a Tetanus set and a poison set */
 {id:'rusty',n:'Rusty Nails',dir:'Muscle and Stamina',c:'#b5653a',area:'yard',prof:{dmg:.5,hp:.5},b:{2:{bleedC:.05,bleedP:.1},4:{bleedP:.15,hpP:.04},6:{bleedC:.1,bleedSpd:.15,dmgP:.04},8:{bleedP:.3,bleedHp:.003,bleedC:.1}},
  items:['Rusty Hard Hat','Rusty Garden Shears','Corrugated Iron Sheet','Torn Boiler Suit','Patched Jeans','Steel-Cap Wellies','Chain of Rusty Keys','Tetanus Jab Card']},
 {id:'pest',n:'Pest Control',dir:'Aim and Hustle',c:'#8fbf3a',area:'cellar',prof:{acc:.5,eva:.5},b:{2:{psn:.05,psnP:.1},4:{psnP:.15,accP:.04},6:{psn:.1,psnSpd:.15,evaP:.04},8:{psnP:.3,psnMax:2,psn:.1}},
  items:['Pest Control Cap','Spray Lance','Bait Box','Hazmat Overall','Coated Trousers','Rubber Boots','Respirator on a Strap','Rat Trap Keyring']},
 /* Fisher: only from the fountain (catch k:'gear'), never on other drops; its bonuses work on fishing (f-keys) */
 {id:'fisher',n:'Fountain Regular',dir:'Fishing',fishing:1,c:'#3aa8c8',area:'fountain',prof:{hp:.4,eva:.3,acc:.3},b:{2:{fcast:.06,fxp:.15,hp:15},4:{frare:.2,fslow:.1,eva:4},6:{ffloat:.04,fbait:.15,fdbl:.08,hpP:.04},8:{frare:.3,ffish:1,fcoin:.5,fline:.2,evaP:.06}},
  items:['Bucket Hat With Hooks','Telescopic Rod','Tackle Box','Fishing Vest','Rubber Waders','Lucky Wellies','Float on a String','Lucky Lure']},
 /* I4 (V3 Hafenost): the first region set. Neutral between the two factions (everybody on the docks wears hi-vis).
    reg: its tag rolls only on drops inside that region (SET_REG_TAG of random tags there), its themed pieces drop in every area
    of the region (zone), and the pieces are hand-made region gear, so the profile below is unused */
 {id:'dock',n:'Dock Crew',dir:'Hafenost',reg:'hafenost',zone:'hafenost',c:'#ff9a1f',area:'h_gate',prof:{hp:.5,def:.25,eva:.25},b:{2:{resA:.06,hpP:.04},4:{dmgP:.06,defP:.05,evaP:.05},6:{eslow:.06,resA:.06},8:{dmgP:.1,aspd:.06,hpP:.06}},
  items:['dockhat','twistkey','containerdoor','dockjacket','docktrousers','quayboots','portpass','shacklepin']},
 /* R2 Stadtalt: the second district set, neutral between Heritage Society and Holiday Let Syndicate (both live off the tour groups).
    Same build as Dock Crew (district gear between the faction items), but the bonuses lean on Aim and Hustle instead of Thick Skin */
 {id:'guided',n:'Guided Tour',dir:'Stadtalt',reg:'stadtalt',zone:'stadtalt',c:'#2f9e8f',area:'s_dom',prof:{acc:.4,eva:.4,hp:.2},b:{2:{resA:.06,evaP:.04},4:{dmgP:.06,accP:.05,evaP:.05},6:{crit:.03,resA:.06},8:{dmgP:.1,aspd:.06,evaP:.06}},
  items:['tourcap','tourpennant','tourclip','touranorak','zipoffs','cobbleshoes','groupwhistle','fridgemagnet']},
 /* R3 Hofamstadt: the third district set, neutral between Pub Regulars and Riverside Lofts (the river visits both cellars).
    Same build as Dock Crew, but the bonuses lean on Muscle and Stamina: regeneration and lifesteal */
 {id:'flood',n:'Flood Committee',dir:'Hofamstadt',reg:'hofamstadt',zone:'hofamstadt',c:'#3b8fd1',area:'o_swan',prof:{hp:.6,dmg:.4},b:{2:{resA:.06,regenI:.1},4:{dmgP:.06,hpP:.05,accP:.05},6:{ls:.02,resA:.06},8:{dmgP:.1,aspd:.06,hpP:.06}},
  items:['floodhat','flooddredge','floodhatch','floodmac','floodtrousers','floodgumboots','floodbell','floodteddy']},
 /* R4 Berggalgen: the fourth district set, neutral between Student Collective and Lab Administration (when the alarm goes, both stand on the car park).
    Same build as Dock Crew, but the bonuses lean on Scrounging: item drops and XP, with a few crits */
 {id:'drill',n:'Fire Drill',dir:'Berggalgen',reg:'berggalgen',zone:'berggalgen',c:'#e5484d',area:'b_campus',prof:{dmg:.4,acc:.3,hp:.3},b:{2:{resA:.06,loot:.06},4:{dmgP:.06,accP:.05,xp:.05},6:{crit:.03,resA:.06},8:{dmgP:.1,aspd:.06,loot:.1}},
  items:['drillhelmet','drillhammer','drillsign','drillblanket','drillpyjamas','drillslippers','drillalarm','drilltoast']},
 /* R5 Weinburging: the fifth district set, neutral between Residents' Association and Show Home Developers (one afternoon a year both stand at the same table).
    Same build as Dock Crew, but the bonuses lean on Thick Skin and the buffet: block and healing from food, with a few crits */
 {id:'street',n:'Street Party',dir:'Weinburging',reg:'weinburging',zone:'weinburging',c:'#e86fa8',area:'w_turf',prof:{hp:.5,def:.3,dmg:.2},b:{2:{resA:.06,feed:.08},4:{dmgP:.06,accP:.05,blk:.04},6:{crit:.03,resA:.06},8:{dmgP:.1,aspd:.06,blk:.06}},
  items:['streethat','streetladle','streetlid','streetapron','streetshorts','streetsandals','streetbadge','streetsalad']},
 /* N6 (0.132): night sets drop only on the night shift and harder (double and graveyard share them for now). night: their themed pieces drop
    in every area on a harder shift (NSET_CH per non-boss kill) and NSET_TAG of random set tags there become a night set. Pieces are made with
    the profile at cellar strength (area 'night', scale 1) and grow with the area's own gear (nsetPow) and the shift's item level when they drop */
 {id:'owl',n:'Night Owl',dir:'Aim and Hustle',night:1,c:'#9b7cf0',area:'night',prof:{acc:.5,eva:.5},b:{2:{accP:.06,evaP:.06},4:{crit:.04,spd:.06},6:{critdmg:6,accP:.06,evaP:.06},8:{twice:.12,crit:.04,accP:.08,evaP:.08}},
  items:['Night-Vision Visor','Laser Pen','Phone on Night Mode','Black Puffer Gilet','Dark Joggers','Silent Sneakers','Glow-Stick Necklace','Energy Drink Can']},
 {id:'kebab',n:'Kebab Queue',dir:'Muscle and Stamina',night:1,c:'#d9503f',area:'night',prof:{dmg:.5,hp:.5},b:{2:{dmgP:.05,hpP:.05},4:{ls:.02,dmgP:.04},6:{regenP:.003,hpP:.06},8:{dmgP:.1,hpP:.08,ls:.03}},
  items:['Paper Takeaway Hat','Kebab Skewer','Polystyrene Box Lid','Grease-Stained Bomber','Saucy Tracksuit Bottoms','Takeaway Flip-Flops','Garlic-Sauce Tub on a Cord','Loyalty Stamp Card']},
 {id:'nightbus',n:'Night Bus',dir:'Scrounging and Thick Skin',night:1,c:'#4a7ee8',area:'night',prof:{def:.6,coin:.4},b:{2:{defP:.06,loot:.08},4:{resA:.06,gearx:.05},6:{defP:.06,rare:.3},8:{loot:.2,blk:.06,defP:.08,gearx:.08}},
  items:['Sleepy Hood','Folded Umbrella','Seat-Back Tray','Charity-Shop Overcoat','Ticket-Stub Corduroys','Wet Shoes','Night Ticket Lanyard','Lost Earbud']},
 /* rare: only RARE_SET_CH of set-tagged items, no themed drops; made for idling and long offline stretches */
 {id:'watch',n:'Night Watch',dir:'Scrounging',rare:1,c:'#7a8ad9',area:'bunker',prof:{hp:.4,eva:.3,coin:.3},b:{2:{offh:1,xp:.03},4:{offh:1,coin:2,loot:.05},6:{offh:2,xp:.05},8:{offh:3,loot:.1,xp:.08}},
  items:['Security Guard Cap','Long Torch','Clipboard of Rounds','Night Watch Parka','Thermal Trousers','Quiet Shoes','Whistle Lanyard','Flask of Tea']}];
const RARE_SET_CH=.01;
/* turn new piece names into items */
/* district sets (reg) list hand-made item ids that are only added further down (Dock Crew, Guided Tour), so keep their ids as they are;
   before 0.132 this loop turned them into generated pieces named after the id with 1 point of a stat */
for(const X of SETS)X.items=X.items.map((p,i)=>{if(ITEMS[p]||X.reg)return p;const sl=SET_SLOTS[i],id=X.id+'_'+sl,st={},bud=SLOT_BUDGET[sl]*SET_AREA_SCALE[X.area];
 for(const[k,w]of Object.entries(X.prof)){const v=Math.round(bud*w*STAT_PER_PT[k]);if(v>0)st[k]=v}
 if(!Object.keys(st).length){const k=Object.keys(X.prof)[0];st[k]=1}
 ITEMS[id]={n:p,sl,st,t:X.c,setgen:1};return id});
Object.assign(ICON_OF,{masoncap:'cap',boltcutter:'shears',tweedtrousers:'trousers',bridgetoll:'token',masonmallet:'mallet',restorerloden:'cloak',artisanapron:'apron',cardreader:'tablet',keyfob:'keyring',occupancy:'card',cheesewire:'twine',terracepuffer:'anorak'}); /* R2 Stadtalt part 3: the two faction second areas */
Object.assign(ICON_OF,{saltrake:'rake',docentjacket:'jacket',feltslippers:'socks',saltshovel2h:'paddle',firstgrain:'gemround',bargepole:'oar',saltcoat:'cloak',keypadpanel:'tablet',proseccosaber:'knife',hentee:'tee',blowuphammer2h:'mallet',nrdeposit:'token',corkscrew:'opener',stagonesie:'hoodie'}); /* R2 Stadtalt part 5: the grounds against the beaten faction */
Object.assign(ICON_OF,{lodgeapron:'apron',chisel:'knife',scaffboots:'boots',scaffpole2h:'wrappole',masonmark:'token',mastersquare:'tableleg',rosecope:'cloak',cohostfleece:'fleece',keyreel:'lanyard',kioskscreen:'tablet',bagtrolley2h:'rail',instantbook:'medal',surgelever:'crowbar',hostblazer:'jacket'}); /* R2 Stadtalt part 8: the third grounds against the beaten faction */
Object.assign(ICON_OF,{vergercassock:'cloak',vergerstaff:'poker',cryptslippers:'socks',cryptbar2h:'crowbar',founderseal:'token',stonesword:'knife',marblemantle:'cloak',growthhoodie:'hoodie',deskcrank:'wrench',monitorarm:'tablet',whiteboard2h:'chalkboard',fivestarpin:'medal',rootpassword:'card',foundervest:'waistcoat'}); /* R2 Stadtalt part 9: the fourth grounds against the beaten faction */
Object.assign(ICON_OF,{foundersceptre:'poker',foundercrown:'crown',pricingstylus:'wrappole',greenlight:'battery',wardencloak:'fleece',towerkeys:'keyring',stairsocks:'socks',towerbell:'bell',pikestaff:'poker',patriciangown:'cloak',laundrytabard:'apron',pushbar:'rail',lintfilter:'pad',superhostbadge:'medal',steamwand:'pipe',hotelrobe:'labcoat'}); /* R2 Stadtalt part 6: the second grounds against the beaten faction */
Object.assign(ICON_OF,{attendcardi:'fleece',heritagebrooch:'pendant',donttouch:'chalkboard',halberd2h:'poker',cityreplica:'bigkey',founderstick:'broom',twinset:'fleece',superhostcap:'cap',keybunch:'key',hotelslip:'socks',suitcase2h:'bag',mastercode:'card',feemop:'broom',passivegilet:'waistcoat'}); /* R2 Stadtalt part 2: the two faction areas */
Object.assign(ICON_OF,{souvtee:'tee',guidebrolly:'umbrella',walksandal:'shoes',citymap:'newspaper',tourhat:'buckethat',flagpole2h:'flag',pilgrimbadge:'medal',goldbrolly:'umbrella',stonecardi:'fleece'}); /* R2 Stadtalt: arrival area gear */
Object.assign(ICON_OF,{regwaistcoat:'waistcoat',bottleopener:'opener',beertray:'lid',parasol2h:'umbrella',reservedsign:'chalkboard',foundermug:'thermos',fishwaders:'waders',sitehelmet:'hardhat',copperpipe:'pipe',whitetrainers:'trainers',floorlamp2h:'torch',penthousekey:'key',ribbonscissors:'shears',linenblazer:'jacket'}); /* R3 Hofamstadt part 2: the two faction areas */
Object.assign(ICON_OF,{felthat:'buckethat',shutterpole:'wrappole',bakertrousers:'trousers',luckygum:'sweet',bakerpeel:'paddle',lastcoat:'cloak',rowingtop:'tracktop',grilltongs:'picker',doorchip:'keyring',doorbelleye:'phone',parcelknife:'knife',cashhoodie:'hoodie'}); /* R3 Hofamstadt part 3: the two faction second areas */
Object.assign(ICON_OF,{anglervest:'waistcoat',rowlock:'chain',decklineshoes:'shoes',iceauger2h:'wrappole',goldlicence:'card',regattaoar:'oar',smokecoat:'cloak',monorobe:'labcoat',skimmerpole:'rake',cocktailtray:'lid',lanerope2h:'ropepost',allfloors:'watch',icepick:'knife',poolkimono:'smock'}); /* R3 Hofamstadt part 5: the grounds against the beaten faction */
Object.assign(ICON_OF,{brewapron:'apron',bungmallet:'mallet',cellarclogs:'shoes',goldcap:'bottlecap',mashpaddle:'paddle',feastcoat:'cloak',loungecardi:'fleece',yogamat:'wrappole',quietsign:'chalkboard',goldearplugs:'earbuds',corksabre:'knife',silencerobe:'smock'}); /* R3 Hofamstadt part 6: the second grounds against the beaten faction */
Object.assign(ICON_OF,{plotvest:'waistcoat',ironrake:'rake',plotwellies:'wellies',drawhoe2h:'wrappole',tapkey:'bigkey',showshears:'shears',sundaycoat:'cloak',rollneck:'fleece',canapetongs:'picker',pricelist:'clipboard',picturerail2h:'rail',dotroll:'tape',criticpen:'poker',unwashed:'overalls'}); /* R3 Hofamstadt part 8: the third grounds against the beaten faction */
Object.assign(ICON_OF,{brassline:'rail',floodwaders:'waders',masterswitch:'powerbank',sparekey:'bigkey',wardenoil:'windbreaker',pikepole:'poker',overshoes:'wellies',sluicecrank2h:'crowbar',floodplaque:'medal',gaugerod:'rail',rivercoat:'cloak',smartjumper:'fleece',towelrail:'rail',wallpanel:'tablet',curtainpole2h:'wrappole',goldremote:'phone',laserpen:'torch',dinnersuit:'jacket'}); /* R3 Hofamstadt part 9: the fourth grounds against the beaten faction */
Object.assign(ICON_OF,{floodtee:'tee',mooringpin:'poker',floodboots:'wellies',floodboard:'board',lostbikehelmet:'bikehelmet',puntpole2h:'oar',swantruce:'feather',goldscoop:'spoon',hydrajersey:'sportshirt'}); /* R3 Hofamstadt: arrival area gear */
Object.assign(ICON_OF,{threejumpers:'fleece',fridgepadlock:'bikelock',potlid:'lid',sharedmop2h:'broom',lastfork:'spoon',foundingpan:'paddle',councilgown:'cloak',labgoggles:'visor',litrepipette:'poker',labclogs:'shoes',stirrod2h:'wrappole',unreadpatent:'clipboard',goldscalpel:'knife',cleancoat:'labcoat'}); /* R4 Berggalgen part 2: the two faction areas */
Object.assign(ICON_OF,{plenarybeanie:'beanie',bannerpole:'wrappole',sleeptrousers:'trousers',onlyhandout:'newspaper',chairspoon:'spoon',firsthoodie:'hoodie',waxedapron:'apron',longpruners:'shears',latinlabel:'lanyard',bannedseed:'capsule',goldsecateurs:'shears',orchidcoat:'cloak'}); /* R4 Berggalgen part 3: the two faction second areas */
Object.assign(ICON_OF,{hammockponcho:'smock',tentpeg:'poker',barefootshoes:'socks',gazebopole2h:'wrappole',hillpermit:'clipboard',finalfrisbee:'lid',wardenblanket:'cloak',cleansuit:'overalls',longpipette:'pipe',wafertray:'lid',gasbottle2h:'thermos',foreverkeycard:'card',diamondscriber:'knife',unwashedcoat:'labcoat'}); /* R4 Berggalgen part 5: the grounds against the beaten faction */
Object.assign(ICON_OF,{lateapron:'apron',bigwhisk:'spoon',dishboots:'boots',mealcard:'card',strikemasher:'mallet',sundaywhites:'smock',sitevest:'reflective',rangepole:'wrappole',siteplan:'easel',budgetclip:'key',cornertrowel:'knife',deancoat:'cloak'}); /* R4 Berggalgen part 6: the second grounds against the beaten faction */
Object.assign(ICON_OF,{partyponcho:'anorak',glowbaton:'torch',stickyslippers:'shoes',micstand2h:'ropepost',guestlist:'clipboard',lastrecord:'lid',hostgown:'cloak',readtweed:'waistcoat',paperknife:'knife',hardback:'pad',shelfladder2h:'rail',foreverlibcard:'card',datestamp:'mallet',silentgown:'smock'}); /* R4 Berggalgen part 8: the third grounds against the beaten faction */
Object.assign(ICON_OF,{padlockchain:'chain',skitrousers:'trousers',carriagelever:'crowbar',approvalstamp:'mallet',tentparka:'anorak',votecard:'flag',plenaryboots:'wellies',tentpole2h:'ropepost',castingvote:'card',plenarygavel:'mallet',minutescoat:'cloak',grantcardi:'fleece',longstapler:'poker',intray:'lid',tubepipe2h:'rail',blankapproval:'clipboard',signingpen:'knife',fundersuit:'jacket'}); /* R4 Berggalgen part 9: the fourth grounds against the beaten faction */
Object.assign(ICON_OF,{freshertee:'tee',pointerstick:'cue',examsandals:'shoes',semesterbinder:'clipboard',lecturebobble:'bobble',tsquare2h:'rail',luckypen:'chalk',goldpointer:'cue',owlgown:'cloak'}); /* R4 Berggalgen: arrival area gear */
Object.assign(ICON_OF,{movingtee:'tee',edgingiron:'poker',turfclogs:'shoes',patiolid:'lid',solarcap:'cap',fencepost2h:'plank',rowkey:'bigkey',hedgeruler:'cue',gnomecoat:'cloak'}); /* R5 Weinburging: arrival area gear */
Object.assign(ICON_OF,{softshell:'jacket',parkpermit:'lanyard',housenumber:'board',longtrimmer2h:'shears',streetminutes:'clipboard',firstshears:'shears',inspectcoat:'cloak',ratevisor:'visor',floorplan:'wrappole',viewingcovers:'shoes',salesign2h:'lollysign',lastballoon:'ball',goldentrowel:'poker',salessuit:'jacket'}); /* R5 Weinburging part 2: the two faction areas */
Object.assign(ICON_OF,{binlidhat:'hardhat',binhook:'poker',bindaytrousers:'overalls',shedkey:'bigkey',settlerake:'rake',rotacloak:'cloak',visitorvest:'waistcoat',laserlevel:'rail',onefloorpass:'lanyard',signedbrick:'token',plumbline:'cue',foremancoat:'jacket'}); /* R5 Weinburging part 3: the two faction second areas */
Object.assign(ICON_OF,{netponcho:'smock',swingchain:'chain',sandshoes:'trainers',seesawbeam2h:'plank',playgatekey:'bigkey',lastswing:'board',dragonhide:'cloak',surveyanorak:'anorak',boundarypeg:'poker',soldshield:'board',rangingrod2h:'wrappole',deed56:'clipboard',firstpeg:'poker',buyercoat:'cloak'}); /* R5 Weinburging part 5: the grounds against the beaten faction */
Object.assign(ICON_OF,{tablecape:'cloak',cakeslice:'knife',feltovers:'socks',attendlist:'clipboard',rotabroom:'broom',abstaincoat:'jacket',tagblazer:'waistcoat',lettopener:'poker',annexseven:'board',framedrate:'card',redclause:'chalk',bankcoat:'cloak'}); /* R5 Weinburging part 6: the second grounds against the beaten faction */
Object.assign(ICON_OF,{watchparka:'anorak',nosytorch:'torch',patrolslippers:'shoes',spotscope2h:'ropepost',arrivallog:'clipboard',rolledcomplaint:'newspaper',firstcardigan:'fleece',guildwaistcoat:'waistcoat',lastnail:'mallet',wishtile:'board',wreathpole2h:'wrappole',unbrokenglass:'gemround',goldnail:'poker',mastercord:'jacket'}); /* R5 Weinburging part 8: the third grounds against the beaten faction */
Object.assign(ICON_OF,{foldingrule:'rail',creasetrousers:'trousers',cranehooklast:'poker',counterweight:'boxlid',greenjacket:'windbreaker',edgeshears:'shears',detourshoes:'shoes',signpost2h:'ropepost',measuredblade:'boxlid',nostamp:'mallet',chairrobe:'cloak',brandvest:'fleece',slaghammer:'poker',balconydoor:'door',boomarm2h:'rail',onemorebutton:'token',gatecrowbar:'crowbar',cranejacket:'jacket'}); /* R5 Weinburging part 9: the fourth grounds against the beaten faction */
Object.assign(ICON_OF,{tourcap:'peakedcap',tourpennant:'flag',tourclip:'clipboard',touranorak:'anorak',zipoffs:'cargo',cobbleshoes:'boots',groupwhistle:'whistle',fridgemagnet:'token'}); /* R2 Stadtalt: Guided Tour set */
Object.assign(ICON_OF,{floodhat:'buckethat',flooddredge:'oar',floodhatch:'door',floodmac:'windbreaker',floodtrousers:'overalls',floodgumboots:'wellies',floodbell:'bell',floodteddy:'plushie'}); /* R3 Hofamstadt: Flood Committee set */
Object.assign(ICON_OF,{drillhelmet:'hardhat',drillhammer:'mallet',drillsign:'board',drillblanket:'cloak',drillpyjamas:'joggers',drillslippers:'socks',drillalarm:'pendant',drilltoast:'biscuit'}); /* R4 Berggalgen: Fire Drill set */
Object.assign(ICON_OF,{streethat:'crown',streetladle:'spoon',streetlid:'boxlid',streetapron:'apron',streetshorts:'shorts',streetsandals:'socks',streetbadge:'lanyard',streetsalad:'can'}); /* R5 Weinburging: Street Party set */
Object.assign(ICON_OF,{owl_head:'visor',owl_main:'torch',owl_off:'phone',owl_body:'waistcoat',owl_legs:'joggers',owl_feet:'trainers',owl_neck:'cable',owl_trinket:'can',kebab_head:'cap',kebab_main:'poker',kebab_off:'boxlid',kebab_body:'jacket',kebab_legs:'trousers',kebab_feet:'shoes',kebab_neck:'pouch',kebab_trinket:'card',nightbus_head:'beanie',nightbus_main:'umbrella',nightbus_off:'board',nightbus_body:'anorak',nightbus_legs:'cargo',nightbus_feet:'wellies',nightbus_neck:'lanyard',nightbus_trinket:'earbuds'}); /* N6: night set pieces reuse icon shapes in their own colours */
const SET_OF=Object.fromEntries(SETS.flatMap(S=>S.items.map(i=>[i,S])));
const setPieces=aid=>SETS.filter(X=>(X.zone?AR[aid]&&AR[aid].zone===X.zone:X.area===aid)&&!X.rare&&!X.fishing&&!X.night).flatMap(X=>X.items); /* I4: a region set drops in every area of its zone */
const setWorn=S=>Object.values(st.eq).filter(i=>i&&i.set===S.id).length;
const SET_BY=Object.fromEntries(SETS.map(X=>[X.id,X]));
/* roll the set tag of a new item: none, its own themed set, or any set */
const SETS_COMMON=SETS.filter(X=>!X.rare&&!X.fishing&&!X.reg&&!X.night),SETS_RARE=SETS.filter(X=>X.rare),SET_REG_TAG=.3; /* I4: share of random set tags that become the region's set while you fight in that region */
/* N6: night sets. NSET_CH: chance per non-boss kill on a harder shift for a themed night piece; NSET_TAG: share of random set tags on harder-shift drops that become a night set;
   NSET_X: night pieces have this share of the area's mean gear strength (bot run 1 at 1.0: they filled 6 of 9 slots and pushed area gear out) */
const SETS_NIGHT=SETS.filter(X=>X.night),NSET_CH=.02,NSET_TAG=.3,NSET_X=.8,NSET_PIECES=SETS_NIGHT.flatMap(X=>X.items);
/* gear strength of an area: mean of its foes' gear (stat points per slot budget, see STAT_PER_PT), so a night piece fits the area it drops in;
   areas without a gear list fall back to their level (about level/18). Worked out on first use, since region gear is added later */
const NSET_POW:Dict<number>={};
/* stat points of an item's base values per point of its slot budget */
const gearPow=(id:string)=>{const B=ITEMS[id];let q=0;for(const[k,v]of Object.entries(B.st as Dict<number>))if(STAT_PER_PT[k])q+=v/STAT_PER_PT[k];return q/(SLOT_BUDGET[B.sl]||4)};
/* normal gear on the drop lists of an area's foes */
const areaGear=(aid:string)=>{const A=AR[aid],ids=new Set<string>();for(const[f]of(A&&A.sp)||[])for(const[d]of(MON[f]&&MON[f].d)||[])if(ITEMS[d]&&!ITEMS[d].uq)ids.add(d);return[...ids]};
const nsetPow=(aid:string)=>{if(NSET_POW[aid]!=null)return NSET_POW[aid];const ids=areaGear(aid);let p=0;for(const d of ids)p+=gearPow(d);
 const r=areaTab(aid);return NSET_POW[aid]=NSET_X*(ids.length?p/ids.length:r?Math.max(.4,(r[0]+r[1])/2/18):1)};
/* step 4 part 7: a district set's own pieces grow with the area they drop in, on every shift. Factor on their flat values: how much stronger the area's
   own gear is than the set's piece for the same slot, mean over that gear (two-handers left out, they carry two slots), times DSET_X, never below the
   values in the table. All eight pieces share the factor. Items that dropped before keep their values */
const DSET_X=1,DSET_POW:Dict<number>={};
const dsetPow=(aid:string,id:string)=>{const X=SET_OF[id];if(!X||!X.reg)return 1;const K=aid+':'+X.id;if(DSET_POW[K]!=null)return DSET_POW[K];
 const q=areaGear(aid).filter(d=>!ITEMS[d].th).map(d=>{const i=X.items.find(i=>ITEMS[i].sl===ITEMS[d].sl);return i?gearPow(d)/gearPow(i):0}).filter(v=>v>0);
 return DSET_POW[K]=q.length?Math.max(1,DSET_X*q.reduce((a,v)=>a+v,0)/q.length):1};
const rollSet=(id,ch,sh=0)=>{if(R()>=ch)return null;if(SETS_RARE.length&&R()<RARE_SET_CH)return SETS_RARE[fl(R()*SETS_RARE.length)].id;const ban=(typeof st!=='undefined'&&st&&st.lf&&st.lf.ban)||{},NB=sh?SETS_NIGHT.filter(X=>!ban[X.id]):[];if(NB.length&&SET_OF[id]&&SET_OF[id].night&&!ban[SET_OF[id].id]&&R()<SET_HOME)return SET_OF[id].id;if(NB.length&&R()<NSET_TAG)return NB[fl(R()*NB.length)].id;const RG=typeof st!=='undefined'&&st&&AR[st.area]&&AR[st.area].reg&&SETS.find(X=>X.reg===AR[st.area].reg);if(RG&&!ban[RG.id]&&SET_OF[id]!==RG&&R()<SET_REG_TAG)return RG.id;const pool=SETS_COMMON.filter(X=>!ban[X.id]),P=pool.length?pool:SETS_COMMON,H=SET_OF[id];return(H&&!H.rare&&!ban[H.id]&&R()<SET_HOME?H:P[fl(R()*P.length)]).id}; /* 0.117: sets banned in the loot filter never roll */
/* one-of-a-kind items (uq = rank): fixed stats, never in other conditions */
Object.assign(ITEMS,{
 bumper:{n:'Roomba Bumper',sl:'off',uq:'mythic',st:{def:4,hp:15,blk:.08},t:'#5a5f6b'},
 belt:{n:'Champion’s Belt',sl:'trinket',uq:'legendary',st:{dmg:4,hp:20,critdmg:4},t:'#f2c14e'},
 gloves:{n:'The Golden Gloves',sl:'main',uq:'divine',st:{dmg:20,acc:10,twice:.1,crit:.05},t:'#f2c14e'},
 rosette:{n:'Prize Rosette',sl:'trinket',uq:'mythic',st:{acc:6,eva:6,coin:2},t:'#3b6fd1'},
 shears:{n:'Mrs Annen’s Pruning Shears',sl:'main',uq:'legendary',st:{apen:0.1,dmg:16,acc:8,bleedC:.3,bleedP:.1},t:'#9aa3ad'},
 crown:{n:'Crown of the Rooster',sl:'head',uq:'divine',st:{hp:30,def:5,counter:.1,thornsArm:.15},t:'#f2c14e'},
 socks:{n:'Spider-Silk Socks',sl:'feet',uq:'mythic',st:{eva:8,dodgeheal:1},t:'#f4efe6'},
 masterkey:{n:'Caretaker’s Master Key',sl:'trinket',uq:'legendary',st:{loot:.25,apen:.08,dmg:3},t:'#d9a24b'},
 cloak:{n:'Matriarch’s Web Cloak',sl:'body',uq:'divine',st:{eva:12,hp:25,stun:.1,rip:.3},t:'#d7ded9'},
 eyepatch:{n:'Enforcer’s Eyepatch',sl:'head',uq:'mythic',st:{acc:10,crit:.06,critdmg:4},t:'#1b1b22'},
 fatigues:{n:'Bunker Fatigues',sl:'legs',uq:'legendary',st:{def:5,hp:25,regenP:.004},t:'#5a6b3a'},
 /* V2 loot from the market square */
 crate:{n:'Beer Crate',sl:'off',st:{def:5,hp:10},t:'#c8323b'},benchjacket:{n:'Bench Warmer Jacket',sl:'body',st:{def:4,hp:20},t:'#4a5563'},busstop:{n:'Bent Bus Stop Pole',sl:'main',st:{apen:0.05,dmg:10,acc:5},t:'#9aa3ad'},
 scooter:{n:'Kick Scooter Deck',sl:'main',st:{dmg:12,acc:6},t:'#3b6fd1'},bblid:{n:'Bottle Bank Lid',sl:'off',st:{def:6,eva:3},t:'#2f6b4a'},puffer:{n:'Puffer Jacket',sl:'body',st:{eva:12,hp:15},t:'#2b2f38'},
 handle:{n:'Trolley Handle',sl:'main',st:{apen:0.08,dmg:15,acc:6},t:'#c8323b'},wcap:{n:'Warden’s Cap',sl:'head',st:{acc:8,def:3},t:'#2b3550'},hubcap:{n:'Hubcap',sl:'off',st:{def:8,eva:3},t:'#c9ced6'},
 plunger:{n:'Plunger',sl:'main',st:{apen:0.1,dmg:18,acc:8},t:'#8a2a2a'},loo:{n:'Loo Roll Bandolier',sl:'body',st:{hp:30,def:4},t:'#f4efe6'},seat:{n:'Toilet Seat',sl:'off',st:{def:10,hp:10},t:'#e9e3c8'},feather:{n:'Pigeon Feather Hat',sl:'head',st:{eva:10,acc:5},t:'#7d8aa0'},
 tray:{n:'MKD Plastic Tray',sl:'off',st:{def:12,eva:4,resL:.1},t:'#c8323b'},mascothead:{n:'Mascot Head',sl:'head',st:{hp:30,def:5,resF:.12},t:'#d9a24b'},
 briefcase:{n:'Inheritance Briefcase',sl:'off',st:{def:10,hp:15,resC:.1},t:'#5b3d22'},carnations:{n:'Wilting Carnations',sl:'trinket',st:{hp:15,eva:4},t:'#c8323b'},
 ladle:{n:'Soup Ladle',sl:'main',st:{apen:0.08,dmg:24,acc:10},t:'#c9ced6'},hairnet:{n:'Hairnet',sl:'head',st:{eva:12,acc:6,resF:.1},t:'#d7ded9'},
 scrubs:{n:'Night-Shift Scrubs',sl:'body',st:{hp:40,eva:8,resL:.12},t:'#6fb7ff'},stafflanyard:{n:'Staff Lanyard',sl:'neck',st:{dmg:6,acc:6,resA:.04},t:'#3b6fd1'},
 cane:{n:'Walking Stick of Command',sl:'main',st:{apen:0.12,dmg:28,acc:12},t:'#5b3d22'},cardigan:{n:'Chairwoman’s Cardigan',sl:'body',st:{hp:50,def:8,resC:.15},t:'#c58cf2'},
 /* I4: the Dock Crew set (themed drops in all Hafenost areas, between the faction gear in strength) */
 dockhat:{n:'Dock Crew Hard Hat',sl:'head',st:{hp:50,def:8,eva:8},t:'#ff9a1f'},twistkey:{n:'Twist-Lock Key',sl:'main',st:{apen:0.12,dmg:50,acc:20},t:'#9aa3ad'},
 containerdoor:{n:'Container Door Panel',sl:'off',st:{def:16,hp:34,acc:8},t:'#c8323b'},dockjacket:{n:'Dock Crew Hi-Vis Jacket',sl:'body',st:{hp:80,def:12,eva:12},t:'#ff9a1f'},
 docktrousers:{n:'Cargo Work Trousers',sl:'legs',st:{hp:55,def:10,eva:8},t:'#2b3440'},quayboots:{n:'Quay Safety Boots',sl:'feet',st:{hp:40,eva:10,def:8},t:'#5a5f6b'},
 portpass:{n:'Port Pass on a Lanyard',sl:'neck',st:{dmg:10,acc:10,resA:.04},t:'#ff9a1f'},shacklepin:{n:'Lucky Shackle Pin',sl:'trinket',st:{dmg:8,acc:8,eva:6},t:'#d9b45a'},
 /* R2 Stadtalt: the Guided Tour set (themed drops in all Stadtalt areas, same strength as Dock Crew) */
 tourcap:{n:'Tour Guide’s Peaked Cap',sl:'head',st:{hp:46,eva:10,acc:8},t:'#2f9e8f'},tourpennant:{n:'Tour Group Pennant on a Pole',sl:'main',st:{apen:0.12,dmg:48,acc:22},t:'#2f9e8f'},
 tourclip:{n:'Clipboard of Who Is Missing',sl:'off',st:{def:14,hp:32,acc:10},t:'#8a6142'},touranorak:{n:'Rain-Proof Guide Anorak',sl:'body',st:{hp:76,def:10,eva:16},t:'#2f9e8f'},
 zipoffs:{n:'Zip-Off Hiking Trousers',sl:'legs',st:{hp:52,def:8,eva:12},t:'#8f8a6a'},cobbleshoes:{n:'Cobblestone-Proof Shoes',sl:'feet',st:{hp:38,eva:12,def:8},t:'#5b3d22'},
 groupwhistle:{n:'Head-Count Whistle',sl:'neck',st:{dmg:10,acc:10,resA:.04},t:'#c9ced6'},fridgemagnet:{n:'Cathedral Fridge Magnet',sl:'trinket',st:{dmg:8,acc:10,eva:6},t:'#f2c14e'},
 /* R3 Hofamstadt: the Flood Committee set (themed drops in all Hofamstadt areas, same strength as Dock Crew) */
 floodhat:{n:'Flood Committee Rain Hat',sl:'head',st:{hp:60,def:8,acc:6},t:'#f2c14e'},flooddredge:{n:'Oar From Somebody’s Living Room',sl:'main',st:{apen:0.12,dmg:54,acc:16},t:'#8a6142'},
 floodhatch:{n:'Cellar Door That Floated Off',sl:'off',st:{def:14,hp:44,acc:8},t:'#5b3d22'},floodmac:{n:'Committee Raincoat, Shared Between Nine',sl:'body',st:{hp:100,def:12,eva:8},t:'#3b8fd1'},
 floodtrousers:{n:'Rubber Dungarees With a Tide Line',sl:'legs',st:{hp:65,def:9,eva:7},t:'#2f6b4a'},floodgumboots:{n:'Two Left Wellies',sl:'feet',st:{hp:50,def:9,eva:7},t:'#3b8fd1'},
 floodbell:{n:'Handbell for Waking the Street',sl:'neck',st:{dmg:12,acc:8,resA:.04},t:'#d9b45a'},floodteddy:{n:'Soggy Teddy, Honorary Member',sl:'trinket',st:{dmg:10,hp:30,acc:6},t:'#b08a5a'},
 /* R4 Berggalgen: the Fire Drill set (themed drops in all Berggalgen areas, same strength as Dock Crew) */
 drillhelmet:{n:'Fire Warden Helmet, Second Floor Only',sl:'head',st:{hp:45,def:9,acc:8},t:'#e5484d'},drillhammer:{n:'Emergency Hammer From Behind the Glass',sl:'main',st:{apen:0.12,dmg:52,acc:18},t:'#e5484d'},
 drillsign:{n:'Exit Sign Pointing Both Ways',sl:'off',st:{def:15,hp:35,acc:9},t:'#3b9a5a'},drillblanket:{n:'Foil Blanket Worn as a Coat',sl:'body',st:{hp:90,def:10,eva:12},t:'#d9b45a'},
 drillpyjamas:{n:'Pyjama Bottoms for the Assembly Point',sl:'legs',st:{hp:60,def:8,eva:9},t:'#6f8fd1'},drillslippers:{n:'One Slipper, One Lab Clog',sl:'feet',st:{hp:42,eva:10,def:8},t:'#b08a5a'},
 drillalarm:{n:'Smoke Alarm Without a Battery, on a String',sl:'neck',st:{dmg:11,acc:9,resA:.04},t:'#f4efe6'},drilltoast:{n:'The Crumpet That Started It',sl:'trinket',st:{dmg:9,acc:7,eva:6},t:'#8a5a34'},
 /* R5 Weinburging: the Street Party set (themed drops in all Weinburging areas, same strength as Dock Crew) */
 streethat:{n:'Party Hat, One Size Fits Nobody',sl:'head',st:{hp:50,def:10,acc:6},t:'#e86fa8'},streetladle:{n:'Ladle From the Communal Punch',sl:'main',st:{apen:0.12,dmg:52,acc:18},t:'#c9ced6'},
 streetlid:{n:'Lid of the Good Cool Box',sl:'off',st:{def:16,hp:40,acc:7},t:'#3b8fd1'},streetapron:{n:'Apron With a Joke on the Front',sl:'body',st:{hp:100,def:13,eva:7},t:'#f4efe6'},
 streetshorts:{n:'Shorts, Regardless of the Weather',sl:'legs',st:{hp:65,def:10,eva:6},t:'#c8a86a'},streetsandals:{n:'Sandals, and the Socks',sl:'feet',st:{hp:48,def:10,eva:7},t:'#8a6142'},
 streetbadge:{n:'Name Badge With Only a House Number',sl:'neck',st:{dmg:11,acc:9,resA:.04},t:'#94d26a'},streetsalad:{n:'Potato Salad Number Nine',sl:'trinket',st:{dmg:9,hp:35,acc:6},t:'#f2c14e'},
 /* V3 Hafenost (R1): loot from Gate 3 (items after Big Gaz get sockets with E6) */
 hivis:{n:'Hi-Vis Vest',sl:'body',st:{hp:70,eva:12,resL:.12},t:'#e08a2a'},scangun:{n:'Barcode Scanner Gun',sl:'main',st:{apen:0.12,dmg:38,acc:16},t:'#2b2f35'},
 steelcaps:{n:'Steel-Toe Boots',sl:'feet',st:{def:10,hp:30,eva:6},t:'#5a5f6b'},palletboard:{n:'Pallet Board',sl:'off',st:{def:16,hp:30},t:'#b08a5a'},
 souvtee:{n:'I Love Stadtalt T-Shirt',sl:'body',st:{hp:70,eva:12,resF:.12},t:'#c8323b'},guidebrolly:{n:'Tour Guide’s Umbrella',sl:'main',st:{apen:0.12,dmg:38,acc:16},t:'#3b6fd1'},
 walksandal:{n:'Sensible Walking Sandals',sl:'feet',st:{def:10,hp:30,eva:6},t:'#8a6142'},citymap:{n:'Laminated City Map',sl:'off',st:{def:16,hp:30},t:'#f4efe6'},
 tourhat:{n:'Tour Group Sun Hat',sl:'head',st:{hp:40,eva:14,resL:.15},t:'#f2c14e'},
 /* V3 Hofamstadt (R3 part 1): loot from the Swan Meadow Stop, as strong as Gate 3's */
 floodtee:{n:'I Survived the Flood T-Shirt',sl:'body',st:{hp:70,eva:12,resC:.12},t:'#3b6fd1'},mooringpin:{n:'Bent Mooring Spike',sl:'main',st:{apen:0.12,dmg:38,acc:16},t:'#9aa3ad'},
 floodboots:{n:'Wellies From the Last Flood',sl:'feet',st:{def:10,hp:30,eva:6},t:'#2f8a4a'},floodboard:{n:'One Plank of Flood Barrier',sl:'off',st:{def:16,hp:30},t:'#c9ced6'},
 lostbikehelmet:{n:'Bicycle Helmet Somebody Will Miss',sl:'head',st:{hp:40,eva:14,resL:.15},t:'#2db3a6'},
 /* V3 Berggalgen (R4 part 1): loot from the Campus Hill Stop, as strong as Gate 3's */
 freshertee:{n:'Freshers’ Week T-Shirt, 2009',sl:'body',st:{hp:70,eva:12,resF:.12},t:'#2e7a3e'},pointerstick:{n:'Telescopic Lecture Pointer',sl:'main',st:{apen:0.12,dmg:38,acc:16},t:'#9aa3ad'},
 examsandals:{n:'Sandals for Every Weather and Every Exam',sl:'feet',st:{def:10,hp:30,eva:6},t:'#8a6142'},semesterbinder:{n:'Ring Binder, Still Shrink-Wrapped',sl:'off',st:{def:16,hp:30},t:'#3b6fd1'},
 lecturebobble:{n:'Bobble Hat Left in Lecture Hall 3',sl:'head',st:{hp:40,eva:14,resL:.15},t:'#f2c14e'},
 /* V3 Weinburging (R5 part 1): loot from the Fresh Turf Stop, as strong as Gate 3's */
 movingtee:{n:'Moving-In Day T-Shirt, One Size for Everybody Who Helped',sl:'body',st:{hp:70,eva:12,resF:.12},t:'#9a6dcf'},edgingiron:{n:'Edging Iron for a Lawn With Corners',sl:'main',st:{apen:0.12,dmg:38,acc:16},t:'#9aa3ad'},
 turfclogs:{n:'Garden Clogs That Have Never Met Soil',sl:'feet',st:{def:10,hp:30,eva:6},t:'#2db3a6'},patiolid:{n:'Glass Top of the Patio Table',sl:'off',st:{def:16,hp:30},t:'#a8d6ff'},
 solarcap:{n:'Sun Cap With a Solar Fan',sl:'head',st:{hp:40,eva:14,resL:.15},t:'#f2c14e'},
 reeferhat:{n:'Reefer Beanie',sl:'head',st:{hp:40,eva:14,resC:.15},t:'#3b6fd1'},
 /* F1/R1 part 2: loot from the two faction areas (Canteen Yard: Night Shift Union, Glass Office Car Park: Logistics Management) */
 unionfleece:{n:'Union Fleece',sl:'body',st:{hp:80,def:12,resF:.12},t:'#c8323b'},lockerkey:{n:'Locker Key on a Lanyard',sl:'neck',st:{dmg:10,acc:10,resA:.05},t:'#c8323b'},
 canteentray:{n:'Canteen Tray',sl:'off',st:{def:18,hp:36},t:'#9aa3ad'},
 callheadset:{n:'Call-Centre Headset',sl:'head',st:{eva:16,acc:10,resL:.12},t:'#2b2f35'},laserptr:{n:'Laser Pointer',sl:'main',st:{apen:0.12,dmg:42,acc:18},t:'#c8323b'},
 loafers:{n:'Leather Loafers',sl:'feet',st:{eva:12,hp:30,acc:6},t:'#5b3d22'},
 /* R5 part 2: loot from the two Weinburging faction areas (Hedge Close: Residents' Association, Show Home Park: Show Home Developers) */
 softshell:{n:'Softshell Jacket for Talking Over the Fence',sl:'body',st:{hp:80,def:12,resF:.12},t:'#5a8a44'},parkpermit:{n:'Visitor Parking Permit, Expired at Noon',sl:'neck',st:{dmg:10,acc:10,resA:.05},t:'#f2c14e'},
 housenumber:{n:'House Number 14b in Brushed Steel',sl:'off',st:{def:18,hp:36},t:'#9aa3ad'},
 ratevisor:{n:'Sun Visor With a Monthly Rate',sl:'head',st:{eva:16,acc:10,resL:.12},t:'#9a6dcf'},floorplan:{n:'Rolled-Up Floor Plan, Hard as a Bat',sl:'main',st:{apen:0.12,dmg:42,acc:18},t:'#a8d6ff'},
 viewingcovers:{n:'Blue Shoe Covers for the Viewing',sl:'feet',st:{eva:12,hp:30,acc:6},t:'#3b6fd1'},
 /* R4 part 2: loot from the two Berggalgen faction areas (The Shared Kitchen: Student Collective, Practical Lab 0.12: Lab Administration) */
 threejumpers:{n:'Three Jumpers Worn as One',sl:'body',st:{hp:80,def:12,resF:.12},t:'#2e7a3e'},fridgepadlock:{n:'Padlock From Fridge Shelf Four',sl:'neck',st:{dmg:10,acc:10,resA:.05},t:'#c49a22'},
 potlid:{n:'Pot Lid Without a Pot',sl:'off',st:{def:18,hp:36},t:'#9aa3ad'},
 labgoggles:{n:'Safety Goggles, Pre-Scratched',sl:'head',st:{eva:16,acc:10,resL:.12},t:'#a8d6ff'},litrepipette:{n:'One-Litre Pipette',sl:'main',st:{apen:0.12,dmg:42,acc:18},t:'#2db3a6'},
 labclogs:{n:'Non-Slip Lab Clogs',sl:'feet',st:{eva:12,hp:30,acc:6},t:'#fbf7ee'},
 /* R3 part 2: loot from the two Hofamstadt faction areas (The Beer Garden: Pub Regulars, The Show Flat: Riverside Lofts) */
 regwaistcoat:{n:'Regular’s Waistcoat With Every Badge',sl:'body',st:{hp:80,def:12,resF:.12},t:'#6c7380'},bottleopener:{n:'Bottle Opener on a String',sl:'neck',st:{dmg:10,acc:10,resA:.05},t:'#c49a22'},
 beertray:{n:'Beer Tray for Twelve',sl:'off',st:{def:18,hp:36},t:'#9aa3ad'},
 sitehelmet:{n:'Spotless White Site Helmet',sl:'head',st:{eva:16,acc:10,resL:.12},t:'#fbf7ee'},copperpipe:{n:'Exposed Copper Pipe (Designer)',sl:'main',st:{apen:0.12,dmg:42,acc:18},t:'#cc6526'},
 whitetrainers:{n:'White Trainers, Indoor Use Only',sl:'feet',st:{eva:12,hp:30,acc:6},t:'#fbf7ee'},
 /* R3 part 3: loot from the two Hofamstadt faction second areas (The Old High Street: Pub Regulars, Phase One Lofts: Riverside Lofts) */
 felthat:{n:'Felt Hat From the Closed Outfitter',sl:'head',st:{hp:50,eva:14,resC:.12},t:'#2e7a3e'},shutterpole:{n:'Shop Shutter Pole',sl:'main',st:{apen:0.12,dmg:46,acc:18},t:'#9aa3ad'},
 bakertrousers:{n:'Baker’s Checked Trousers',sl:'legs',st:{hp:60,def:12,resF:.1},t:'#6fa0f0'},
 rowingtop:{n:'Rowing Club Top, Never Rowed In',sl:'body',st:{hp:70,eva:18,resC:.12},t:'#2db3a6'},grilltongs:{n:'Designer Grill Tongs',sl:'main',st:{apen:0.12,dmg:44,acc:22},t:'#c9ced6'},
 doorchip:{n:'Residents-Only Door Chip',sl:'neck',st:{dmg:12,acc:12,resA:.05},t:'#2db3a6'},
 /* R3 part 5: loot from the grounds against the beaten faction (The Boathouse: Pub Regulars ground, The Infinity Pool: Riverside Lofts ground), as strong as Stadtalt's */
 anglervest:{n:'Angling Vest With Nineteen Pockets',sl:'body',st:{hp:80,def:14,resC:.12},t:'#5a8a44'},rowlock:{n:'Rowlock on a Long Chain',sl:'main',st:{apen:0.12,dmg:50,acc:18},t:'#9aa3ad'},
 decklineshoes:{n:'Deck Shoes With a Flood Line',sl:'feet',st:{hp:40,eva:10,def:8,resL:.1},t:'#a0703a'},
 monorobe:{n:'Bathrobe With Someone Else’s Initials',sl:'body',st:{hp:75,eva:20,resF:.12},t:'#f4efe6'},skimmerpole:{n:'Telescopic Pool Skimmer',sl:'main',st:{apen:0.12,dmg:48,acc:24},t:'#a8d6ff'},
 cocktailtray:{n:'Rooftop Cocktail Tray',sl:'off',st:{def:16,hp:30,acc:12},t:'#c9ced6'},
 /* R2 part 2: loot from the two Stadtalt faction areas (Old Town Museum Courtyard: Heritage Society, Key Box Alley: Holiday Let Syndicate) */
 attendcardi:{n:'Museum Attendant’s Cardigan',sl:'body',st:{hp:80,def:12,resF:.12},t:'#2e7a3e'},heritagebrooch:{n:'Heritage Society Brooch',sl:'neck',st:{dmg:10,acc:10,resA:.05},t:'#c49a22'},
 donttouch:{n:'Please Do Not Touch Sign',sl:'off',st:{def:18,hp:36},t:'#f4efe6'},
 superhostcap:{n:'Superhost Baseball Cap',sl:'head',st:{eva:16,acc:10,resL:.12},t:'#8a5aa8'},keybunch:{n:'Bunch of Spare Keys',sl:'main',st:{apen:0.12,dmg:42,acc:18},t:'#c9ced6'},
 hotelslip:{n:'Complimentary Slippers',sl:'feet',st:{eva:12,hp:30,acc:6},t:'#fbf7ee'},
 /* R2 part 3: loot from the two Stadtalt faction second areas (The Stone Bridge: Heritage Society, The Old Market Hall: Holiday Let Syndicate) */
 masoncap:{n:'Stonemason’s Flat Cap',sl:'head',st:{hp:50,eva:14,resC:.12},t:'#8a8070'},boltcutter:{n:'Bolt Cutters for Love Locks',sl:'main',st:{apen:0.12,dmg:46,acc:18},t:'#c8323b'},
 tweedtrousers:{n:'Sensible Tweed Trousers',sl:'legs',st:{hp:60,def:12,resF:.1},t:'#7a6a4a'},
 artisanapron:{n:'Artisan Leather Apron',sl:'body',st:{hp:70,eva:18,resC:.12},t:'#8a6142'},cardreader:{n:'Contactless Card Reader',sl:'main',st:{apen:0.12,dmg:44,acc:22},t:'#2b2f35'},
 keyfob:{n:'Smart Lock Key Fob',sl:'neck',st:{dmg:12,acc:12,resA:.05},t:'#8a5aa8'},
 /* R2 part 5: loot from the grounds against the beaten faction (The Old Salt Store: Heritage Society ground, Stag Party Lane: Syndicate ground) */
 docentjacket:{n:'Museum Docent’s Blazer',sl:'body',st:{hp:80,def:14,resC:.12},t:'#2e7a3e'},saltrake:{n:'Salt Merchant’s Rake',sl:'main',st:{apen:0.12,dmg:50,acc:18},t:'#8a6142'},
 feltslippers:{n:'Museum Felt Overshoes',sl:'feet',st:{hp:40,eva:10,def:8,resL:.1},t:'#7a6a4a'},
 hentee:{n:'Matching Hen Party T-Shirt',sl:'body',st:{hp:75,eva:20,resF:.12},t:'#f29aa8'},proseccosaber:{n:'Prosecco Saber',sl:'main',st:{apen:0.12,dmg:48,acc:24},t:'#c9ced6'},
 keypadpanel:{n:'Keypad Door Panel',sl:'off',st:{def:16,hp:30,acc:12},t:'#2b2f35'},
 /* R2 part 9: loot from the fourth grounds against the beaten faction (The Founder's Crypt: Heritage Society ground, Listing HQ: Syndicate ground), as strong as Union Hall's and the Dark Store's */
 vergercassock:{n:'Verger’s Black Cassock',sl:'body',st:{hp:108,def:20,resL:.12},t:'#2b2f35'},vergerstaff:{n:'Verger’s Brass-Topped Staff',sl:'main',st:{apen:0.12,dmg:68,acc:24},t:'#c49a22'},
 cryptslippers:{n:'Soft-Soled Crypt Slippers',sl:'feet',st:{hp:55,eva:13,def:11,resF:.1},t:'#7d7267'},
 growthhoodie:{n:'Growth Team Hoodie',sl:'body',st:{hp:101,eva:26,resC:.12},t:'#8a5aa8'},deskcrank:{n:'Standing Desk Crank Handle',sl:'main',st:{apen:0.12,dmg:66,acc:30},t:'#9aa3ad'},
 monitorarm:{n:'Second Monitor on a Swivel Arm',sl:'off',st:{def:22,hp:42,acc:18},t:'#2b2f35'},
 /* R2 part 8: loot from the third grounds against the beaten faction (The Masons' Lodge: Heritage Society ground, The Booking Office: Syndicate ground) */
 lodgeapron:{n:'Mason’s Leather Apron',sl:'body',st:{hp:98,def:18,resL:.12},t:'#8a6142'},chisel:{n:'Banker Mason’s Chisel',sl:'main',st:{apen:0.12,dmg:62,acc:22},t:'#9aa3ad'},
 scaffboots:{n:'Scaffolder’s Steel Toecaps',sl:'feet',st:{hp:50,eva:12,def:10,resC:.1},t:'#2e7a3e'},
 cohostfleece:{n:'Co-Host Fleece',sl:'body',st:{hp:92,eva:24,resF:.12},t:'#8a5aa8'},keyreel:{n:'Master Key Card on a Reel',sl:'main',st:{apen:0.12,dmg:60,acc:28},t:'#c49a22'},
 kioskscreen:{n:'Self Check-In Kiosk Screen',sl:'off',st:{def:20,hp:38,acc:16},t:'#2b2f35'},
 /* R2 part 6: loot from the second grounds against the beaten faction (The Patrician Tower: Heritage Society ground, The Turnover Laundry: Syndicate ground) */
 wardencloak:{n:'Tower Warden’s Wool Cape',sl:'body',st:{hp:90,def:16,resC:.12},t:'#2e7a3e'},towerkeys:{n:'Tower Warden’s Ring of Keys',sl:'main',st:{apen:0.12,dmg:56,acc:20},t:'#c49a22'},
 stairsocks:{n:'Grippy Stair Socks',sl:'feet',st:{hp:45,eva:11,def:9,resF:.1},t:'#7a6a4a'},
 laundrytabard:{n:'Turnover Crew Tabard',sl:'body',st:{hp:84,eva:22,resL:.12},t:'#8a5aa8'},pushbar:{n:'Linen Trolley Push Bar',sl:'main',st:{apen:0.12,dmg:54,acc:26},t:'#c9ced6'},
 lintfilter:{n:'Tumble Dryer Lint Filter',sl:'off',st:{def:18,hp:34,acc:14},t:'#9aa3ad'},
 /* R1 part 2b: loot from the two faction second areas (The Picket Line at Hall A: Union, Automated Cold Store: Management) */
 strikebeanie:{n:'Picket Line Beanie',sl:'head',st:{hp:50,eva:14,resC:.12},t:'#c8323b'},picketpole:{n:'Picket Sign Pole',sl:'main',st:{apen:0.12,dmg:46,acc:18},t:'#b07a3a'},
 unionworkwear:{n:'Union Work Trousers',sl:'legs',st:{hp:60,def:12,resF:.1},t:'#2b3440'},
 brandedgilet:{n:'Branded Body Warmer',sl:'body',st:{hp:70,eva:18,resC:.12},t:'#3b6fd1'},handterminal:{n:'Handheld Terminal',sl:'main',st:{apen:0.12,dmg:44,acc:22},t:'#2b2f35'},
 premiumlanyard:{n:'Premium Visitor Lanyard',sl:'neck',st:{dmg:12,acc:12,resA:.05},t:'#3b6fd1'},
 /* R1 part 3: loot from the beaten faction's ground (Berth 4 Night Quay: union, Hall B Sorting Centre: management) */
 quayparka:{n:'Quay Night Parka',sl:'body',st:{hp:80,def:14,resC:.12},t:'#2b3440'},boathook:{n:'Boat Hook',sl:'main',st:{apen:0.12,dmg:50,acc:18},t:'#b07a3a'},
 quaywellies:{n:'Quayside Wellies',sl:'feet',st:{hp:40,eva:10,def:8,resL:.1},t:'#2f8a4a'},
 sorttabard:{n:'Sorting Hall Tabard',sl:'body',st:{hp:75,eva:20,resF:.12},t:'#f2c14e'},tapegunw:{n:'Tape Gun',sl:'main',st:{apen:0.12,dmg:48,acc:24},t:'#c8323b'},
 ringscanner:{n:'Ring Scanner',sl:'off',st:{def:16,hp:30,acc:12},t:'#2b2f35'},
 /* R1 part 4: loot from the second areas on the beaten faction's ground (MV Next Day Delivery: union, Last-Mile Van Depot: management) */
 ribjumper:{n:'Docker’s Rib Jumper',sl:'body',st:{hp:90,def:16,resC:.12},t:'#2b3440'},mooringline:{n:'Coiled Mooring Line',sl:'main',st:{apen:0.12,dmg:56,acc:20},t:'#d9b45a'},
 deckboots:{n:'Non-Slip Deck Boots',sl:'feet',st:{hp:45,eva:11,def:9,resF:.1},t:'#5a5f6b'},
 raincape:{n:'Courier’s Rain Cape',sl:'body',st:{hp:84,eva:22,resL:.12},t:'#3b6fd1'},trolleyhandle:{n:'Parcel Trolley Handle',sl:'main',st:{apen:0.12,dmg:54,acc:26},t:'#c8323b'},
 telematics:{n:'Telematics Box',sl:'off',st:{def:18,hp:34,acc:14},t:'#2b2f35'},
 /* R1 part 5: loot from the third areas on the beaten faction's ground (The Dockers' Social Club: union, The Cloud: management) */
 clubcardigan:{n:'Club Steward’s Cardigan',sl:'body',st:{hp:98,def:18,resL:.12},t:'#7a2a2a'},skittleclub:{n:'Skittle-Pin Club',sl:'main',st:{apen:0.12,dmg:62,acc:22},t:'#f4efe6'},
 bowlshoes:{n:'Two-Tone Bowling Shoes',sl:'feet',st:{hp:50,eva:12,def:10,resC:.1},t:'#c8323b'},
 dcfleece:{n:'Data Centre Fleece',sl:'body',st:{hp:92,eva:24,resF:.12},t:'#2b3440'},patchwhip:{n:'Patch-Cable Whip',sl:'main',st:{apen:0.12,dmg:60,acc:28},t:'#3b6fd1'},
 serverblade:{n:'Retired Server Blade',sl:'off',st:{def:20,hp:38,acc:16},t:'#9aa3ad'},
 /* F1 part 5: the end bosses' loot (Strike Captain Horst, Shift Supervisor Unit 9) */
 placardpole:{n:'Strike Captain’s Placard Pole',sl:'main',st:{apen:0.12,dmg:74,acc:26},t:'#c8323b'},strikecap:{n:'Strike Captain’s Peaked Cap',sl:'head',st:{hp:70,def:14,resF:.14},t:'#2b3440'},
 laserpointer:{n:'Supervisor’s Laser Pointer',sl:'main',st:{apen:0.12,dmg:72,acc:34},t:'#c8323b'},statuslight:{n:'Unit 9’s Spare Status Light',sl:'off',st:{def:24,hp:48,acc:20},t:'#e08a2a'},
 /* R2 Stadtalt part 10: the end bosses' loot (the Town Founder's Statue, The Algorithm) */
 /* R3 Hofamstadt part 10: the end bosses' loot (the High-Water Mark, the Show Home of the Future) */
 brassline:{n:'The Brass Line From the Wall',sl:'main',st:{apen:0.12,dmg:74,acc:26},t:'#c49a22'},floodwaders:{n:'Waders of the Last Man Out',sl:'legs',st:{hp:70,def:14,resC:.14},t:'#2e7a3e'},
 masterswitch:{n:'The Flat’s Master Switch',sl:'main',st:{apen:0.12,dmg:72,acc:34},t:'#2db3a6'},sparekey:{n:'The Flat’s Own Spare Key',sl:'off',st:{def:24,hp:48,acc:20},t:'#c9ced6'},
 foundersceptre:{n:'The Founder’s Plinth Sceptre',sl:'main',st:{apen:0.12,dmg:74,acc:26},t:'#a89c8a'},foundercrown:{n:'The Founder’s Mossy Crown',sl:'head',st:{hp:70,def:14,resC:.14},t:'#c49a22'},
 pricingstylus:{n:'Surge Pricing Stylus',sl:'main',st:{apen:0.12,dmg:72,acc:34},t:'#3b6fd1'},greenlight:{n:'The Algorithm’s Green Light',sl:'off',st:{def:24,hp:48,acc:20},t:'#5fb86c'},
 /* R1 part 6: loot from the fourth areas on the beaten faction's ground (Union Hall, Branch 7: union, The Dark Store: management) */
 strikejacket:{n:'Strike Committee Donkey Jacket',sl:'body',st:{hp:108,def:20,resL:.12},t:'#2b2f35'},meetinggavel:{n:'Gavel of the Branch Meeting',sl:'main',st:{apen:0.12,dmg:68,acc:24},t:'#8a5a34'},
 bandshoes:{n:'Brass Band Marching Shoes',sl:'feet',st:{hp:55,eva:13,def:11,resF:.1},t:'#1b1b22'},
 pickersuit:{n:'Thermal Picker Suit',sl:'body',st:{hp:101,eva:26,resC:.12},t:'#3b6fd1'},pickpole:{n:'Telescopic Picking Pole',sl:'main',st:{apen:0.12,dmg:66,acc:30},t:'#e08a2a'},
 terminal2:{n:'Handheld Terminal Mk II',sl:'off',st:{def:22,hp:42,acc:18},t:'#2b2f35'},
 /* E7 (V3): real two-handed weapons (th:1). They take the main hand AND the off hand (equipping one moves the off-hand item to the bag),
    so their base values are higher than a one-hander's from the same area (about ×1.75 damage, ×1.5 accuracy, more armour pen.).
    Only areas after Big Gaz drop them (with E6 they get 2 sockets). Union ground: more damage; management ground: more accuracy */
 longtrimmer2h:{n:'Long-Reach Hedge Trimmer, Neighbour’s Side Included',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:26},t:'#c8323b'},
 salesign2h:{n:'FOR SALE Sign, Post Included',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:30},t:'#f2c14e'},
 /* R5 part 3: loot from the two Weinburging faction second areas (The Bin Shed: Residents' Association, Phase Two: Show Home Developers) */
 binlidhat:{n:'Bin Lid With a Chin Strap',sl:'head',st:{hp:50,eva:14,resC:.12},t:'#52a84a'},binhook:{n:'Hook for the Bin at the Very Back',sl:'main',st:{apen:0.12,dmg:46,acc:18},t:'#9aa3ad'},
 bindaytrousers:{n:'Bin Day Trousers, Hosed Down Twice',sl:'legs',st:{hp:60,def:12,resF:.1},t:'#3d6b34'},
 visitorvest:{n:'Site Vest Marked VISITOR',sl:'body',st:{hp:70,eva:18,resC:.12},t:'#f09440'},laserlevel:{n:'Two-Metre Level That Disagrees With the House',sl:'main',st:{apen:0.12,dmg:44,acc:22},t:'#f2c14e'},
 onefloorpass:{n:'Site Pass, Valid for One Floor',sl:'neck',st:{dmg:12,acc:12,resA:.05},t:'#a8d6ff'},
 sharedmop2h:{n:'The Shared Mop, Never Used',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:26},t:'#f09440'},
 stirrod2h:{n:'Two-Metre Glass Stirring Rod',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:30},t:'#a8d6ff'},
 gazebopole2h:{n:'Party Tent Pole, Slightly Bent',sl:'main',th:1,st:{apen:0.16,dmg:88,acc:30},t:'#c9ced6'},
 gasbottle2h:{n:'Nitrogen Bottle With a Carrying Handle',sl:'main',th:1,st:{apen:0.16,dmg:84,acc:38},t:'#177d7d'},
 seesawbeam2h:{n:'One Half of a Seesaw',sl:'main',th:1,st:{apen:0.16,dmg:88,acc:30},t:'#52a84a'},
 rangingrod2h:{n:'Ranging Rod, Red, White and Bent',sl:'main',th:1,st:{apen:0.16,dmg:84,acc:38},t:'#c8323b'},
 /* R4 part 3: loot from the two Berggalgen faction second areas (Occupied Lecture Hall 3: Student Collective, The Glasshouse: Lab Administration) */
 plenarybeanie:{n:'Beanie Knitted During One Plenary',sl:'head',st:{hp:50,eva:14,resC:.12},t:'#cc6526'},bannerpole:{n:'Banner Pole, Wording Still Under Discussion',sl:'main',st:{apen:0.12,dmg:46,acc:18},t:'#b58a62'},
 sleeptrousers:{n:'Sleeping Bag Worn as Trousers',sl:'legs',st:{hp:60,def:12,resF:.1},t:'#3b6fd1'},
 waxedapron:{n:'Head Gardener’s Waxed Apron',sl:'body',st:{hp:70,eva:18,resC:.12},t:'#2e7a3e'},longpruners:{n:'Telescopic Pruning Shears',sl:'main',st:{apen:0.12,dmg:44,acc:22},t:'#c9ced6'},
 latinlabel:{n:'Plant Label With Your Name in Latin',sl:'neck',st:{dmg:12,acc:12,resA:.05},t:'#94d26a'},
 /* R4 part 5: loot from the grounds against the beaten faction (Gallows Hill: Student Collective ground, The Clean Room: Lab Administration ground), as strong as Hofamstadt's */
 hammockponcho:{n:'Poncho That Used to Be a Hammock',sl:'body',st:{hp:80,def:14,resC:.12},t:'#c8323b'},tentpeg:{n:'Tent Peg on a Guy Rope',sl:'main',st:{apen:0.12,dmg:50,acc:18},t:'#9aa3ad'},
 barefootshoes:{n:'Barefoot Shoes, Mostly Foot',sl:'feet',st:{hp:40,eva:10,def:8,resL:.1},t:'#5a8a44'},
 cleansuit:{n:'Clean-Room Overall, Worn Once',sl:'body',st:{hp:75,eva:20,resF:.12},t:'#fbf7ee'},longpipette:{n:'Twelve-Channel Pipette',sl:'main',st:{apen:0.12,dmg:48,acc:24},t:'#6fa0f0'},
 wafertray:{n:'Tray of Silicon Wafers, One Missing',sl:'off',st:{def:16,hp:30,acc:12},t:'#9a6dcf'},
 /* R5 part 5: loot from the grounds against the beaten faction (The Quiet Playground: Residents' Association ground, Plots 41 to 96: Show Home Developers ground), as strong as Berggalgen's */
 netponcho:{n:'Trampoline Safety Net Worn as a Poncho',sl:'body',st:{hp:80,def:14,resC:.12},t:'#3b6fd1'},swingchain:{n:'Swing Chain With One Loose Link',sl:'main',st:{apen:0.12,dmg:50,acc:18},t:'#9aa3ad'},
 sandshoes:{n:'Trainers Full of Sandpit',sl:'feet',st:{hp:40,eva:10,def:8,resL:.1},t:'#e8c088'},
 surveyanorak:{n:'Surveyor’s Anorak With Forty Pockets',sl:'body',st:{hp:75,eva:20,resF:.12},t:'#f2c14e'},boundarypeg:{n:'Boundary Peg With a Red Ribbon',sl:'main',st:{apen:0.12,dmg:48,acc:24},t:'#b58a62'},
 soldshield:{n:'SOLD Sign Held Like a Shield',sl:'off',st:{def:16,hp:30,acc:12},t:'#c8323b'},
 /* R5 part 6: loot from the second grounds against the beaten faction (The Community Room: Residents' Association ground, The Signing Room: Show Home Developers ground), as strong as Berggalgen's */
 tablecape:{n:'Paper Tablecloth Worn as a Cape',sl:'body',st:{hp:90,def:16,resC:.12},t:'#f4efe6'},cakeslice:{n:'Cake Slice for Ninety-Four Portions',sl:'main',st:{apen:0.12,dmg:56,acc:20},t:'#c9ced6'},
 feltovers:{n:'Felt Overshoes, Compulsory on the Parquet',sl:'feet',st:{hp:45,eva:11,def:9,resL:.1},t:'#9aa3ad'},
 tagblazer:{n:'Adviser’s Blazer With the Price Tag On',sl:'body',st:{hp:84,eva:22,resF:.12},t:'#2c4ba6'},lettopener:{n:'Letter Opener for Final Reminders',sl:'main',st:{apen:0.12,dmg:54,acc:26},t:'#c9ced6'},
 annexseven:{n:'Annex Seven, Bound in Board',sl:'off',st:{def:18,hp:34,acc:14},t:'#3b6fd1'},
 parasol2h:{n:'Beer Garden Parasol, Folded',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:26},t:'#c8323b'},
 floorlamp2h:{n:'Designer Floor Lamp',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:30},t:'#2db3a6'},
 iceauger2h:{n:'Ice-Fishing Auger',sl:'main',th:1,st:{apen:0.16,dmg:88,acc:30},t:'#c8323b'},
 lanerope2h:{n:'Swimming Lane Rope, Rolled Up',sl:'main',th:1,st:{apen:0.16,dmg:84,acc:38},t:'#3b6fd1'},
 /* R3 part 6: loot from the second grounds against the beaten faction (The Old Brewery: Pub Regulars ground, The Quiet Lounge: Riverside Lofts ground), as strong as the Patrician Tower's and the Turnover Laundry's */
 brewapron:{n:'Brewer’s Leather Apron',sl:'body',st:{hp:90,def:16,resC:.12},t:'#8a6142'},bungmallet:{n:'Cooper’s Bung Mallet',sl:'main',st:{apen:0.12,dmg:56,acc:20},t:'#b58a62'},
 cellarclogs:{n:'Non-Slip Cellar Clogs',sl:'feet',st:{hp:45,eva:11,def:9,resF:.1},t:'#3d6b34'},
 loungecardi:{n:'Cashmere Lounge Cardigan',sl:'body',st:{hp:84,eva:22,resL:.12},t:'#d8ccbf'},yogamat:{n:'Yoga Mat, Rolled Very Tight',sl:'main',st:{apen:0.12,dmg:54,acc:26},t:'#9a6dcf'},
 quietsign:{n:'“Quiet, Please” Sign',sl:'off',st:{def:18,hp:34,acc:14},t:'#2db3a6'},
 /* R3 part 8: loot from the third grounds against the beaten faction (The Allotments: Pub Regulars ground, The Gallery: Riverside Lofts ground), as strong as the Masons' Lodge's and the Booking Office's */
 plotvest:{n:'Allotment Holder’s Quilted Vest',sl:'body',st:{hp:98,def:18,resL:.12},t:'#3d6b34'},ironrake:{n:'Cast-Iron Garden Rake',sl:'main',st:{apen:0.12,dmg:62,acc:22},t:'#6c7380'},
 plotwellies:{n:'Wellies With Last Year’s Mud',sl:'feet',st:{hp:50,eva:12,def:10,resC:.1},t:'#8a6142'},
 rollneck:{n:'Black Roll-Neck of Opinions',sl:'body',st:{hp:92,eva:24,resF:.12},t:'#474d58'},canapetongs:{n:'Silver Canapé Tongs',sl:'main',st:{apen:0.12,dmg:60,acc:28},t:'#c9ced6'},
 pricelist:{n:'Price List (On Request)',sl:'off',st:{def:20,hp:38,acc:16},t:'#2db3a6'},
 drawhoe2h:{n:'Two-Metre Draw Hoe',sl:'main',th:1,st:{apen:0.16,dmg:108,acc:36},t:'#a0703a'},
 picturerail2h:{n:'Brass Picture Rail, Torn Off',sl:'main',th:1,st:{apen:0.16,dmg:104,acc:44},t:'#c49a22'},
 /* R3 part 9: loot from the fourth grounds against the beaten faction (The Pump House: Pub Regulars ground, The Penthouse: Riverside Lofts ground), as strong as the Founder's Crypt's and Listing HQ's */
 wardenoil:{n:'Flood Warden’s Yellow Oilskin',sl:'body',st:{hp:108,def:20,resC:.12},t:'#f2c14e'},pikepole:{n:'Flood Warden’s Pike Pole',sl:'main',st:{apen:0.12,dmg:68,acc:24},t:'#8a6142'},
 overshoes:{n:'Rubber Overshoes, One Size',sl:'feet',st:{hp:55,eva:13,def:11,resL:.1},t:'#2b2f36'},
 smartjumper:{n:'Self-Heating Smart Jumper',sl:'body',st:{hp:101,eva:26,resC:.12},t:'#2db3a6'},towelrail:{n:'Heated Towel Rail',sl:'main',st:{apen:0.12,dmg:66,acc:30},t:'#c9ced6'},
 wallpanel:{n:'Wall Panel With Forty Switches',sl:'off',st:{def:22,hp:42,acc:18},t:'#474d58'},
 sluicecrank2h:{n:'Sluice Gate Crank',sl:'main',th:1,st:{apen:0.16,dmg:118,acc:40},t:'#97242c'},
 curtainpole2h:{n:'Motorised Curtain Pole',sl:'main',th:1,st:{apen:0.16,dmg:114,acc:48},t:'#d8ccbf'},
 halberd2h:{n:'Museum Halberd (Do Not Remove)',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:26},t:'#9aa3ad'},
 suitcase2h:{n:'Overpacked Suitcase on a Handle',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:30},t:'#8a5aa8'},
 flagpole2h:{n:'Tour Guide’s Flag Pole',sl:'main',th:1,st:{apen:0.16,dmg:66,acc:24},t:'#c8323b'},
 puntpole2h:{n:'Five-Metre Punt Pole',sl:'main',th:1,st:{apen:0.16,dmg:66,acc:24},t:'#b58a62'},
 tsquare2h:{n:'Two-Metre T-Square From the Architects',sl:'main',th:1,st:{apen:0.16,dmg:66,acc:24},t:'#cc9450'},
 fencepost2h:{n:'Fence Post, Concrete Still On',sl:'main',th:1,st:{apen:0.16,dmg:66,acc:24},t:'#a99b8b'},
 crowbar2h:{n:'Two-Metre Crowbar',sl:'main',th:1,st:{apen:0.16,dmg:66,acc:24},t:'#c8323b'},
 soupaddle:{n:'Industrial Soup Paddle',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:26},t:'#9aa3ad'},
 flipchart:{n:'Flip-Chart Easel',sl:'main',th:1,st:{apen:0.16,dmg:72,acc:30},t:'#8a5a34'},
 sweepoar:{n:'Lifeboat Sweep Oar',sl:'main',th:1,st:{apen:0.16,dmg:88,acc:30},t:'#e08a2a'},
 wrappole:{n:'Stretch-Wrap Pole',sl:'main',th:1,st:{apen:0.16,dmg:84,acc:38},t:'#3b6fd1'},
 saltshovel2h:{n:'Salt Barge Shovel',sl:'main',th:1,st:{apen:0.16,dmg:88,acc:30},t:'#8a6142'},
 blowuphammer2h:{n:'Giant Inflatable Hammer',sl:'main',th:1,st:{apen:0.16,dmg:84,acc:38},t:'#f29aa8'},
 scaffpole2h:{n:'Scaffold Pole With Clamps',sl:'main',th:1,st:{apen:0.16,dmg:108,acc:36},t:'#9aa3ad'},
 bagtrolley2h:{n:'Hotel Luggage Trolley Pole',sl:'main',th:1,st:{apen:0.16,dmg:104,acc:44},t:'#c49a22'},
 cryptbar2h:{n:'Crypt Gate Bar',sl:'main',th:1,st:{apen:0.16,dmg:118,acc:40},t:'#474d58'},
 whiteboard2h:{n:'Whiteboard on Wheels',sl:'main',th:1,st:{apen:0.16,dmg:114,acc:48},t:'#f4efe6'},
 bumperrail:{n:'Bowling Alley Bumper Rail',sl:'main',th:1,st:{apen:0.16,dmg:108,acc:36},t:'#d9b45a'},
 serverrail:{n:'Rack-Mount Server Rail',sl:'main',th:1,st:{apen:0.16,dmg:104,acc:44},t:'#9aa3ad'},
 /* trade grounds step 7 part 1: loot from The Tip, Bulky Waste (scavenging ground, 220-260) */
 tipcoat:{n:'Skip Hire Overalls',sl:'body',st:{hp:74,def:12,resF:.12},t:'#e08a2a'},grabber:{n:'Litter Picker Deluxe',sl:'main',st:{apen:0.12,dmg:40,acc:18},t:'#5fb86c'},
 tipwellies:{n:'Tip Wellies',sl:'feet',st:{def:10,hp:32,eva:6,resC:.06},t:'#2f8a4a'},
 /* step 7 part 2: loot from The Depths, the old well (fishing ground, 220-260) */
 wellhelm:{n:'Well Bucket Helmet',sl:'head',st:{hp:40,def:9,acc:8,resC:.08},t:'#9aa3ad'},gaffhook:{n:'Rusty Gaff Hook',sl:'main',st:{apen:0.12,dmg:42,acc:16,bleedC:.04},t:'#8c5a34'},
 dwaders:{n:'Chest Waders',sl:'legs',st:{hp:56,def:11,eva:4,resC:.12},t:'#2f6b4a'},
/* step 7 part 3: loot from Back of House, the stockroom (cooking ground, 220-260) */
 kpwhites:{n:'Kitchen Porter Whites',sl:'body',st:{hp:72,def:12,resF:.12},t:'#f4efe6'},cleaver:{n:'Butcher’s Cleaver',sl:'main',st:{apen:0.12,dmg:42,acc:16,bleedC:.04},t:'#9aa3ad'},
 kclogs:{n:'Non-Slip Kitchen Clogs',sl:'feet',st:{def:10,hp:32,eva:6,resF:.06},t:'#3b6fd1'},
/* step 7 part 4: loot from The Compost Heap (gardening ground, 220-260) */
 sunhat:{n:'Allotment Sun Hat',sl:'head',st:{hp:40,def:9,acc:8,resF:.08},t:'#d9b45a'},gfork:{n:'Garden Fork',sl:'main',st:{apen:0.12,dmg:42,acc:16,bleedC:.04},t:'#8c5a34'},
 kneelers:{n:'Gardener’s Kneepad Trousers',sl:'legs',st:{hp:56,def:11,eva:4,resC:.12},t:'#5a7a3a'},
/* step 7 part 5: loot from The Vault (jewelcraft ground, 220-260) */
 guardcap:{n:'Night Guard’s Peaked Cap',sl:'head',st:{hp:40,def:9,acc:8,resL:.08},t:'#2a3a5e'},torchbaton:{n:'Rubber Torch Truncheon',sl:'main',st:{apen:0.12,dmg:42,acc:16,stun:.04},t:'#3a3f47'},
 nightshoes:{n:'Soft-Soled Patrol Shoes',sl:'feet',st:{def:10,hp:32,eva:6,resL:.06},t:'#1a1a22'},
/* step 7 stage 2 part 1: loot from The Tip: The Sorting Line (scavenging ground, 300-360) */
 eardefend:{n:'Sorting-Line Ear Defenders',sl:'head',st:{hp:52,def:11,acc:10,resL:.1},t:'#e0b030'},balerhook:{n:'Baler-Wire Hook',sl:'main',st:{apen:0.12,dmg:56,acc:22},t:'#9aa3ad'},
 sortgloves:{n:'Cut-Proof Sorting Gauntlet',sl:'off',st:{def:12,hp:45,blk:.05,resC:.08},t:'#3b6fd1'},
/* step 7 stage 2 part 2: loot from The Depths: The Canal (fishing ground, 300-360) */
 divehood:{n:'Culvert Diver’s Hood',sl:'head',st:{hp:54,def:10,acc:10,resC:.1},t:'#2a3a3e'},windlass:{n:'Lock Windlass',sl:'main',st:{apen:0.12,dmg:56,acc:22},t:'#7d838d'},
 lockfender:{n:'Rope Fender off a Lock Gate',sl:'off',st:{def:12,hp:48,blk:.05,resC:.08},t:'#b08a5a'},
/* step 7 stage 2 part 3: loot from Back of House: The Cold Store (cooking ground, 300-360) */
 freezerhat:{n:'Cold-Store Trapper Hat',sl:'head',st:{hp:56,def:10,acc:8,resC:.12},t:'#3b6fd1'},icescoop:{n:'Steel Ice-Cream Scoop',sl:'main',st:{apen:0.12,dmg:56,acc:22},t:'#c9ced6'},
 hotelpan:{n:'Stainless Hotel Pan',sl:'off',st:{def:13,hp:46,blk:.05,resC:.08},t:'#9aa3ad'},
/* step 7 stage 2 part 4: loot from The Compost Heap: The Worm Tunnels (gardening ground, 300-360) */
 minerlamp:{n:'Hard Hat With a Head Torch',sl:'head',st:{hp:56,def:11,acc:10,resF:.1},t:'#e0b030'},dibber:{n:'Brass Dibber',sl:'main',st:{apen:0.12,dmg:56,acc:22,bleedC:.04},t:'#c9a24a'},
 tunnelbib:{n:'Muddy Bib-and-Brace Overalls',sl:'legs',st:{hp:66,def:13,eva:5,resC:.12},t:'#4a5a7a'},
/* step 7 stage 2 part 5: loot from The Vault: The Lobby (jewelcraft ground, 300-360) */
 tellerglasses:{n:'Cashier’s Half-Moon Glasses',sl:'head',st:{hp:54,def:10,acc:12,resL:.1},t:'#c9a24a'},stampknuckle:{n:'Brass Date-Stamp Knuckles',sl:'main',st:{apen:0.12,dmg:56,acc:24,crit:.03},t:'#c9a24a'},
 ropebelt:{n:'Queue-Rope Trousers With Brass Buttons',sl:'legs',st:{hp:60,def:12,eva:6,resL:.12},t:'#8a1e2a'},
/* step 7 stage 3 part 1: loot from The Tip: The Summit (scavenging ground, 400-460) and its end boss, Admiral Squawk */
 gullhelm:{n:'Gull-Proof Hard Hat',sl:'head',st:{hp:72,def:14,acc:14,resF:.12},t:'#e0b030'},tipprod:{n:'Landfill Compactor Spike',sl:'main',st:{apen:0.14,dmg:74,acc:28},t:'#7d838d'},
 methanecoat:{n:'Gas-Monitor Coat',sl:'body',st:{hp:96,def:16,resF:.14},t:'#b6d36a'},admiralhat:{n:'Admiral Squawk’s Bicorne',sl:'head',st:{hp:84,def:16,acc:18,eva:10},t:'#26346a'},
 /* step 7 stage 3 part 2: loot from The Depths: The Harbour Basin (fishing ground, 400-460) and its end boss, Old Ironjaw */
 hbhelm:{n:'Harbour Diver’s Brass Helmet',sl:'head',st:{hp:72,def:14,acc:12,resC:.12},t:'#c9a24a'},hbgaff:{n:'Harbour Crane Gaff',sl:'main',st:{apen:0.14,dmg:74,acc:28},t:'#7d838d'},
 hbcoat:{n:'Quay-Wall Oilskin Coat',sl:'body',st:{hp:96,def:16,resC:.14},t:'#e0b030'},ironjawhooks:{n:'Old Ironjaw’s String of Lost Hooks',sl:'neck',st:{dmg:18,acc:18,crit:.03,resC:.08},t:'#9aa3ad'},
 /* step 7 stage 3 part 3: loot from Back of House: The Big Kitchen (cooking ground, 400-460) and its end boss, Mother Dough */
 bktoque:{n:'Head Chef’s Tall Toque',sl:'head',st:{hp:72,def:14,acc:12,resF:.12},t:'#f4efe6'},bkknife:{n:'Carving Knife off the Pass',sl:'main',st:{apen:0.14,dmg:74,acc:28},t:'#c9ced6'},
 bkwhites:{n:'Double-Breasted Kitchen Whites',sl:'body',st:{hp:96,def:16,resF:.14},t:'#e6ecf0'},doughlid:{n:'Mother Dough’s Jar Lid on a Chain',sl:'neck',st:{dmg:18,acc:18,crit:.03,resF:.08},t:'#ecd9a8'},
 /* step 7 stage 3 part 4: loot from The Compost Heap: The Rotting Pit (gardening ground, 400-460) and its end boss, the champion marrow */
 pithat:{n:'Fly-Net Beekeeper’s Hat',sl:'head',st:{hp:72,def:14,acc:12,resL:.12},t:'#e6e0c8'},pitfork:{n:'Muck Fork With a Bent Prong',sl:'main',st:{apen:0.14,dmg:74,acc:28},t:'#7d838d'},
 pitsmock:{n:'Rubberised Muck-Spreader’s Smock',sl:'body',st:{hp:96,def:16,resL:.14},t:'#5a7a3a'},marrowrosette:{n:'The Champion Marrow’s Faded Rosettes',sl:'neck',st:{dmg:18,acc:18,crit:.03,resL:.08},t:'#c8323b'},
 /* step 7 stage 3 part 5: loot from The Vault: The Strongroom (jewelcraft ground, 400-460) and its end boss, the time lock */
 srcap:{n:'Vault Engineer’s Headlamp Cap',sl:'head',st:{hp:72,def:14,acc:12,resL:.12},t:'#3b4a6b'},srdrill:{n:'Safecracker’s Hand Drill',sl:'main',st:{apen:0.14,dmg:74,acc:28},t:'#9aa3ad'},
 srvest:{n:'Armoured Courier’s Vest',sl:'body',st:{hp:96,def:16,resL:.14},t:'#4a5a3a'},timedial:{n:'The Time Lock’s Brass Dial',sl:'neck',st:{dmg:18,acc:18,crit:.03,resL:.08},t:'#c9a53a'},
 needles:{n:'Mer-Gran’s Knitting Needles',sl:'main',st:{apen:0.1,dmg:22,acc:14},t:'#c58cf2'},
 /* 0.85: legends for every area (the rare foe drops them on harder shifts) */
 skiprope:{n:'The Endless Skipping Rope',sl:'off',uq:'mythic',st:{eva:8,acc:4,rip:.15},t:'#c8323b'},
 u14belt:{n:'Under-14s Title Belt',sl:'neck',uq:'legendary',st:{dmg:5,hp:20,critdmg:4},t:'#f2c14e'},
 coachwhistle:{n:'Coach Dennis’s Whistle',sl:'trinket',uq:'divine',st:{dmg:6,acc:6,stun:.1,twice:.06},t:'#c9ced6'},
 lastbus:{n:'Last Bus Timetable',sl:'trinket',uq:'mythic',st:{acc:12,eva:12,coin:3},t:'#f4efe6'},
 gazring:{n:'Big Gaz’s Sovereign Ring',sl:'trinket',uq:'legendary',st:{dmg:14,critdmg:8,crit:.04},t:'#f2c14e'},
 benchthrone:{n:'Throne of the Bench',sl:'off',uq:'divine',st:{def:16,hp:80,blk:.12,thornsArm:.25},t:'#8a5a34'},
 scootwheels:{n:'Light-Up Scooter Wheels',sl:'feet',uq:'mythic',st:{eva:16,spd:.06},t:'#3b6fd1'},
 bankkey:{n:'Bottle Bank Master Key',sl:'trinket',uq:'legendary',st:{loot:.25,apen:.12,dmg:8},t:'#5aa845'},
 pufferlegend:{n:'The Puffer Jacket of Legend',sl:'body',uq:'divine',st:{eva:24,hp:70,dodgeheal:1,rip:.3},t:'#2b2f38'},
 goldtoken:{n:'Golden Trolley Token',sl:'trinket',uq:'mythic',st:{coin:5,loot:.15,acc:10},t:'#f2c14e'},
 ticketbook:{n:'The Warden’s Ticket Book',sl:'off',uq:'legendary',st:{acc:16,def:10,stun:.1},t:'#2b3550'},
 trolleyking:{n:'Handle of the Trolley King',sl:'main',uq:'divine',st:{apen:.15,dmg:48,acc:18,twice:.1},t:'#c8323b'},
 lucky20p:{n:'The Lucky 20p',sl:'trinket',uq:'mythic',st:{crit:.05,coin:4,acc:10},t:'#c9ced6'},
 capcrown:{n:'Halo of Bottle Caps',sl:'head',uq:'legendary',st:{eva:18,acc:12,ls:.03},t:'#c9ced6'},
 goldplunger:{n:'The Golden Plunger',sl:'main',uq:'divine',st:{apen:.2,dmg:58,acc:20,psn:.12},t:'#f2c14e'},
 ovengloves:{n:'Patty’s Oven Gloves',sl:'off',uq:'mythic',st:{def:8,hp:40,thornsArm:.2,resF:.25},t:'#d9a24b'},
 goldtray:{n:'Golden Employee Tray',sl:'off',uq:'legendary',st:{def:22,eva:8,blk:.1},t:'#f2c14e'},
 secretsauce:{n:'The Secret Sauce Recipe',sl:'neck',uq:'divine',st:{dmg:14,dmgP:.08,accP:.06,ls:.04},t:'#c8323b'},
 visitorbadge:{n:'Visitor Badge, Never Returned',sl:'neck',uq:'mythic',st:{eva:14,acc:14,coin:3,resA:.08},t:'#3b6fd1'},
 willcopy:{n:'Copy of the Will',sl:'trinket',uq:'legendary',st:{crit:.06,critdmg:10,loot:.15},t:'#f4efe6'},
 heirwatch:{n:'The Heirloom Pocket Watch',sl:'trinket',uq:'divine',st:{dmg:16,acc:16,spd:.08,twice:.08},t:'#f2c14e'},
 puddingbowl:{n:'Bottomless Pudding Bowl',sl:'off',uq:'mythic',st:{hp:80,def:12,killhealP:.02},t:'#c9ced6'},
 dinnerspoon:{n:'Head Dinner Lady’s Spoon',sl:'main',uq:'legendary',st:{apen:.15,dmg:62,acc:22,stun:.1},t:'#c9ced6'},
 goldhairnet:{n:'The Golden Hairnet',sl:'head',uq:'divine',st:{eva:28,acc:20,rip:.4,dodgeheal:1,resF:.15},t:'#f2c14e'},
 rota:{n:'The Rota Nobody Can Read',sl:'trinket',uq:'mythic',st:{eva:18,acc:18,xp:.08},t:'#f4efe6'},
 matrontorch:{n:'The Night Matron’s Torch',sl:'off',uq:'legendary',st:{acc:26,def:14,psn:.1},t:'#f2c14e'},
 hourscrubs:{n:'Scrubs of the Fourteenth Hour',sl:'body',uq:'divine',st:{hp:140,eva:20,regenP:.006,ls:.05,resL:.2},t:'#6fb7ff'},
 pilgrimbadge:{n:'The Badge From Every Pilgrimage',sl:'trinket',uq:'mythic',st:{eva:24,acc:22,coin:5,rare:.3},t:'#f4efe6'},
 goldbrolly:{n:'The Golden Tour Umbrella',sl:'main',uq:'legendary',st:{apen:.2,dmg:90,acc:34,twice:.08},t:'#f2c14e'},
 swantruce:{n:'The Swans’ Feather of Truce',sl:'trinket',uq:'mythic',st:{eva:25,acc:21,coin:5,rare:.3},t:'#f4efe6'},
 goldscoop:{n:'The Golden Ice Cream Scoop',sl:'main',uq:'legendary',st:{apen:.2,dmg:91,acc:33,twice:.08},t:'#f2c14e'},
 luckypen:{n:'The Pen That Has Passed Every Exam',sl:'trinket',uq:'mythic',st:{eva:23,acc:23,coin:5,rare:.3},t:'#3b6fd1'},
 goldpointer:{n:'The Dean’s Golden Pointer',sl:'main',uq:'legendary',st:{apen:.2,dmg:89,acc:35,twice:.08},t:'#f2c14e'},
 rowkey:{n:'The Key That Fits Every House in the Row',sl:'trinket',uq:'mythic',st:{eva:23,acc:23,coin:5,rare:.3},t:'#c9ced6'},
 hedgeruler:{n:'The Golden Hedge Ruler',sl:'main',uq:'legendary',st:{apen:.2,dmg:89,acc:35,twice:.08},t:'#f2c14e'},
 trackno:{n:'Tracking Number That Updates Itself',sl:'trinket',uq:'mythic',st:{eva:26,acc:20,coin:5,rare:.3},t:'#f4efe6'},
 goldjack:{n:'The Golden Pallet Jack Handle',sl:'main',uq:'legendary',st:{apen:.2,dmg:92,acc:32,twice:.08},t:'#f2c14e'},
 streetminutes:{n:'The Minutes of Every Meeting Since the Foundation Stone',sl:'trinket',uq:'mythic',st:{hp:80,def:16,coin:5},t:'#94d26a'},
 firstshears:{n:'The Shears That Cut the First Hedge',sl:'main',uq:'legendary',st:{apen:.2,dmg:98,acc:32,stun:.1},t:'#f2c14e'},
 inspectcoat:{n:'Roswitha’s Coat for Inspections in Any Weather',sl:'body',uq:'divine',st:{hp:170,def:16,regenP:.006,resF:.25,resA:.05},t:'#3d6b34'},
 lastballoon:{n:'The Balloon That Never Goes Down',sl:'trinket',uq:'mythic',st:{acc:26,eva:20,crit:.04,rare:.3},t:'#9a6dcf'},
 goldentrowel:{n:'The Golden Trowel of the Foundation Stone',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:36,twice:.08},t:'#f2c14e'},
 salessuit:{n:'Torsten’s Suit, Price on Request',sl:'body',uq:'divine',st:{hp:150,eva:30,def:10,resL:.25,ls:.04},t:'#3b6fd1'},
 shedkey:{n:'The Only Key to the Bin Shed',sl:'trinket',uq:'mythic',st:{hp:90,def:18,coin:5},t:'#f2c14e'},
 settlerake:{n:'The Rake That Settled the Matter',sl:'main',uq:'legendary',st:{apen:.2,dmg:104,acc:34,crit:.04},t:'#c8323b'},
 rotacloak:{n:'The Cloak of Whoever Is on Bin Duty',sl:'body',uq:'divine',st:{hp:180,def:18,regenP:.006,resC:.25,resA:.05},t:'#2e7a3e'},
 signedbrick:{n:'The First Brick, Signed by Everybody Important',sl:'trinket',uq:'mythic',st:{acc:28,eva:22,aspd:.06,rare:.3},t:'#c8323b'},
 plumbline:{n:'The Plumb Line That Refuses to Lie',sl:'main',uq:'legendary',st:{apen:.2,dmg:100,acc:38,bleedC:.08},t:'#f2c14e'},
 foremancoat:{n:'The Foreman’s Jacket, Eleven Pockets, One Pencil',sl:'body',uq:'divine',st:{hp:160,eva:32,def:10,resC:.25,aspd:.04},t:'#3b6fd1'},
 lastfork:{n:'The Last Clean Fork in the House',sl:'trinket',uq:'mythic',st:{hp:80,def:16,coin:5},t:'#c9ced6'},
 foundingpan:{n:'The Founding Flatmate’s Frying Pan',sl:'main',uq:'legendary',st:{apen:.2,dmg:98,acc:32,stun:.1},t:'#f2c14e'},
 councilgown:{n:'Malte’s Dressing Gown of Office',sl:'body',uq:'divine',st:{hp:170,def:16,regenP:.006,resF:.25,resA:.05},t:'#97242c'},
 unreadpatent:{n:'The Patent Nobody Has Read',sl:'trinket',uq:'mythic',st:{acc:26,eva:20,crit:.04,rare:.3},t:'#2db3a6'},
 goldscalpel:{n:'The Golden Scalpel of Cost Cutting',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:36,twice:.08},t:'#f2c14e'},
 cleancoat:{n:'The Lab Coat That Has Never Seen a Lab',sl:'body',uq:'divine',st:{hp:150,eva:30,def:10,resL:.25,ls:.04},t:'#fbf7ee'},
 onlyhandout:{n:'The Only Handout With the Answers',sl:'trinket',uq:'mythic',st:{hp:90,def:18,coin:5},t:'#faea9c'},
 chairspoon:{n:'The Wooden Spoon That Closes the Speakers’ List',sl:'main',uq:'legendary',st:{apen:.2,dmg:104,acc:34,crit:.04},t:'#cc9450'},
 firsthoodie:{n:'The Hoodie From the First Occupation',sl:'body',uq:'divine',st:{hp:180,def:18,regenP:.006,resC:.25,resA:.05},t:'#97242c'},
 bannedseed:{n:'The Seed Nobody Is Allowed to Plant',sl:'trinket',uq:'mythic',st:{acc:28,eva:22,aspd:.06,rare:.3},t:'#94d26a'},
 goldsecateurs:{n:'The Golden Secateurs of the Opening Ceremony',sl:'main',uq:'legendary',st:{apen:.2,dmg:100,acc:38,bleedC:.08},t:'#f2c14e'},
 orchidcoat:{n:'The Silk Coat of the Orchid Endowment',sl:'body',uq:'divine',st:{hp:160,eva:32,def:10,resC:.25,aspd:.04},t:'#ee7ab4'},
 hillpermit:{n:'The Permit to Sit Here, Signed by Everyone',sl:'trinket',uq:'mythic',st:{hp:100,def:20,resL:.1},t:'#f2c14e'},
 finalfrisbee:{n:'The Frisbee From the 1987 Final',sl:'main',uq:'legendary',st:{apen:.2,dmg:112,acc:36,stun:.1},t:'#2db3a6'},
 wardenblanket:{n:'The Safety Officer’s Fire Blanket',sl:'body',uq:'divine',st:{hp:190,def:20,regenP:.006,resF:.25,resA:.05},t:'#cc6526'},
 foreverkeycard:{n:'The Key Card Nobody Dares to Cancel',sl:'trinket',uq:'mythic',st:{acc:30,eva:24,aspd:.06,rare:.3},t:'#6fa0f0'},
 diamondscriber:{n:'The Diamond Scriber',sl:'main',uq:'legendary',st:{apen:.2,dmg:108,acc:40,bleedC:.08},t:'#a8d6ff'},
 unwashedcoat:{n:'The White Coat From Before the Clean Room',sl:'body',uq:'divine',st:{hp:170,eva:34,def:10,resF:.25,aspd:.04},t:'#d8ccbf'},
 playgatekey:{n:'The Only Key to the Playground Gate',sl:'trinket',uq:'mythic',st:{hp:100,def:20,resL:.1},t:'#94d26a'},
 lastswing:{n:'The Swing Seat Nobody Else Was Allowed On',sl:'main',uq:'legendary',st:{apen:.2,dmg:112,acc:36,stun:.1},t:'#c8323b'},
 dragonhide:{n:'The Coat of Old Dragon Paint',sl:'body',uq:'divine',st:{hp:190,def:20,regenP:.006,resF:.25,resA:.05},t:'#2e7a3e'},
 deed56:{n:'The Deed to Plot 56, Sold Three Times',sl:'trinket',uq:'mythic',st:{acc:30,eva:24,aspd:.06,rare:.3},t:'#f4efe6'},
 firstpeg:{n:'The First Peg, From Before the String',sl:'main',uq:'legendary',st:{apen:.2,dmg:108,acc:40,bleedC:.08},t:'#f2c14e'},
 buyercoat:{n:'The Camel Coat of the Very First Buyer',sl:'body',uq:'divine',st:{hp:170,eva:34,def:10,resF:.25,aspd:.04},t:'#cc9450'},
 attendlist:{n:'The Attendance List With Only Your Name on It',sl:'trinket',uq:'mythic',st:{hp:110,def:22,resC:.1},t:'#94d26a'},
 rotabroom:{n:'The Stairwell Broom Everybody Has Signed For',sl:'main',uq:'legendary',st:{apen:.2,dmg:124,acc:40,stun:.1},t:'#cc9450'},
 abstaincoat:{n:'The Loden Coat of the Only Abstention',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resL:.25,resA:.05},t:'#3d6b34'},
 framedrate:{n:'The Interest Rate of 2019, Framed',sl:'trinket',uq:'mythic',st:{acc:33,eva:26,aspd:.06,rare:.3},t:'#f2c14e'},
 redclause:{n:'The Red Pencil That Strikes Out Clauses',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,bleedC:.08},t:'#c8323b'},
 bankcoat:{n:'The Overcoat of the Man From the Bank',sl:'body',uq:'divine',st:{hp:190,eva:36,def:11,resC:.25,aspd:.04},t:'#474d58'},
 /* R5 part 8: loot from the third grounds against the beaten faction (The Neighbourhood Watch: Residents' Association ground, The Topping-Out: Show Home Developers ground), as strong as the Floor Party's and the Library's */
 watchparka:{n:'Parka for the Second Shift',sl:'body',st:{hp:98,def:18,resL:.12},t:'#2e4a2b'},nosytorch:{n:'Torch for Other People’s Gardens',sl:'main',st:{apen:0.12,dmg:62,acc:22},t:'#f2c14e'},
 patrolslippers:{n:'Slippers for a Quick Round of the Block',sl:'feet',st:{hp:50,eva:12,def:10,resF:.1},t:'#9a6dcf'},
 guildwaistcoat:{n:'Carpenter’s Waistcoat With Eight Buttons',sl:'body',st:{hp:92,eva:24,resF:.12},t:'#474d58'},lastnail:{n:'Hammer for the Last Nail',sl:'main',st:{apen:0.12,dmg:60,acc:28},t:'#c9ced6'},
 wishtile:{n:'Roof Tile With Good Wishes on the Back',sl:'off',st:{def:20,hp:38,acc:16},t:'#97242c'},
 spotscope2h:{n:'Spotting Scope on a Tripod, for the Birds',sl:'main',th:1,st:{apen:0.16,dmg:108,acc:36},t:'#474d58'},
 wreathpole2h:{n:'Pole for Hoisting the Wreath',sl:'main',th:1,st:{apen:0.16,dmg:104,acc:44},t:'#52a84a'},
 arrivallog:{n:'The Logbook of When You Came Home',sl:'trinket',uq:'mythic',st:{hp:120,def:24,resF:.1},t:'#2c4ba6'},
 rolledcomplaint:{n:'The Complaint, Volume Nine, Rolled Up',sl:'main',uq:'legendary',st:{apen:.2,dmg:136,acc:44,stun:.1},t:'#f4efe6'},
 firstcardigan:{n:'The Cardigan of the First Complaint',sl:'body',uq:'divine',st:{hp:230,def:24,regenP:.006,resF:.25,resA:.05},t:'#94d26a'},
 unbrokenglass:{n:'The Glass That Did Not Break',sl:'trinket',uq:'mythic',st:{acc:36,eva:28,aspd:.06,rare:.3},t:'#a8d6ff'},
 goldnail:{n:'The Golden Nail, With the Investor’s Name On',sl:'main',uq:'legendary',st:{apen:.2,dmg:132,acc:48,bleedC:.08},t:'#f2c14e'},
 mastercord:{n:'The Black Corduroy of the Master Carpenter',sl:'body',uq:'divine',st:{hp:210,eva:38,def:12,resC:.25,aspd:.04},t:'#474d58'},
 /* R5 Weinburging part 10: the end bosses' loot (the House Rules, the Crane That Wants One More Floor), as strong as the Shared Fridge's and the Grant's */
 foldingrule:{n:'Folding Rule, One Metre Twenty Exactly',sl:'main',st:{apen:0.12,dmg:74,acc:26},t:'#f2c14e'},creasetrousers:{n:'Trousers With the Prescribed Crease',sl:'legs',st:{hp:70,def:14,resF:.14},t:'#2e7a3e'},
 cranehooklast:{n:'The Hook That Always Went Up Again',sl:'main',st:{apen:0.12,dmg:72,acc:34},t:'#c8323b'},counterweight:{n:'A Handy Piece of the Counterweight',sl:'off',st:{def:24,hp:48,acc:20},t:'#a99b8b'},
 /* R5 part 9: loot from the fourth grounds against the beaten faction (Keep-Off Green: Residents' Association ground, The Last Field: Show Home Developers ground), as strong as the Endless Plenary's and the Grants Office's */
 greenjacket:{n:'Green Keeper’s Jacket, Whistle in Every Pocket',sl:'body',st:{hp:108,def:20,resC:.12},t:'#2e7a3e'},edgeshears:{n:'Long-Handled Lawn Edge Shears',sl:'main',st:{apen:0.12,dmg:68,acc:24},t:'#c9ced6'},
 detourshoes:{n:'Shoes for Walking Around the Lawn',sl:'feet',st:{hp:55,eva:13,def:11,resL:.1},t:'#8a6142'},
 brandvest:{n:'Fleece Vest in the Brand Colour',sl:'body',st:{hp:101,eva:26,resL:.12},t:'#f2c14e'},slaghammer:{n:'Welder’s Hammer for the Finishing Touch',sl:'main',st:{apen:0.12,dmg:66,acc:30},t:'#cc6526'},
 balconydoor:{n:'Balcony Door Without a Balcony',sl:'off',st:{def:22,hp:42,acc:18},t:'#a8d6ff'},
 signpost2h:{n:'Signpost With Eleven Signs on It',sl:'main',th:1,st:{apen:0.16,dmg:118,acc:40},t:'#c8323b'},
 boomarm2h:{n:'Two Metres of Crane Arm',sl:'main',th:1,st:{apen:0.16,dmg:114,acc:48},t:'#f2c14e'},
 measuredblade:{n:'The Blade of Grass They Measure the Others By',sl:'trinket',uq:'mythic',st:{hp:132,def:26,resL:.1},t:'#52a84a'},
 nostamp:{n:'The Rubber Stamp That Says No',sl:'main',uq:'legendary',st:{apen:.2,dmg:150,acc:46,stun:.1},t:'#97242c'},
 chairrobe:{n:'The Dressing Gown of the First Chairman',sl:'body',uq:'divine',st:{hp:250,def:26,regenP:.006,resC:.25,resA:.05},t:'#673c92'},
 onemorebutton:{n:'The Button for One More Floor',sl:'trinket',uq:'mythic',st:{acc:40,eva:30,aspd:.06,rare:.3},t:'#f2c14e'},
 gatecrowbar:{n:'The Crowbar That Opened the Farm Gate',sl:'main',uq:'legendary',st:{apen:.2,dmg:146,acc:52,bleedC:.08},t:'#c8323b'},
 cranejacket:{n:'The Crane Driver’s Jacket, Still on Its Hook',sl:'body',uq:'divine',st:{hp:230,eva:40,def:13,resL:.25,aspd:.04},t:'#f09440'},
 /* R4 part 6: loot from the second grounds against the beaten faction (The University Canteen: Student Collective ground, The Excellence Pit: Lab Administration ground), as strong as the Old Brewery's and the Quiet Lounge's */
 lateapron:{n:'Dish-Room Apron, Still Wet',sl:'body',st:{hp:90,def:16,resF:.12},t:'#6fa0f0'},bigwhisk:{n:'Catering Whisk for Eighty Litres',sl:'main',st:{apen:0.12,dmg:56,acc:20},t:'#c9ced6'},
 dishboots:{n:'Rubber Boots From the Dish Room',sl:'feet',st:{hp:45,eva:11,def:9,resL:.1},t:'#f4efe6'},
 sitevest:{n:'Visitor’s Vest, Never Returned',sl:'body',st:{hp:84,eva:22,resC:.12},t:'#f09440'},rangepole:{n:'Red-and-White Ranging Pole',sl:'main',st:{apen:0.12,dmg:54,acc:26},t:'#c8323b'},
 siteplan:{n:'Site Plan, Revision K',sl:'off',st:{def:18,hp:34,acc:14},t:'#a8d6ff'},
 /* R4 part 8: loot from the third grounds against the beaten faction (The Floor Party: Student Collective ground, The Library: Lab Administration ground), as strong as the Allotments' and the Gallery's */
 partyponcho:{n:'Rain Poncho, Worn Indoors for a Reason',sl:'body',st:{hp:98,def:18,resL:.12},t:'#2db3a6'},glowbaton:{n:'Glow Stick, Still Going',sl:'main',st:{apen:0.12,dmg:62,acc:22},t:'#94d26a'},
 stickyslippers:{n:'Slippers That Stick to the Floor',sl:'feet',st:{hp:50,eva:12,def:10,resF:.1},t:'#ee7ab4'},
 readtweed:{n:'Reading-Room Tweed Waistcoat',sl:'body',st:{hp:92,eva:24,resF:.12},t:'#8a6142'},paperknife:{n:'Paperknife for Uncut Pages',sl:'main',st:{apen:0.12,dmg:60,acc:28},t:'#c9ced6'},
 hardback:{n:'Hardback Nobody Has Finished',sl:'off',st:{def:20,hp:38,acc:16},t:'#97242c'},
 micstand2h:{n:'Karaoke Microphone Stand',sl:'main',th:1,st:{apen:0.16,dmg:108,acc:36},t:'#474d58'},
 shelfladder2h:{n:'Rolling Library Ladder, Taken Off Its Rail',sl:'main',th:1,st:{apen:0.16,dmg:104,acc:44},t:'#a0703a'},
 /* R4 Berggalgen part 10: the end bosses' loot (the Shared Fridge, the Grant That Applied for Itself), as strong as the High-Water Mark's and the Show Home's */
 padlockchain:{n:'Chain of Eleven Open Padlocks',sl:'main',st:{apen:0.12,dmg:74,acc:26},t:'#c49a22'},skitrousers:{n:'Ski Trousers From the Bottom Drawer',sl:'legs',st:{hp:70,def:14,resC:.14},t:'#6fa0f0'},
 carriagelever:{n:'The Typewriter’s Carriage Lever',sl:'main',st:{apen:0.12,dmg:72,acc:34},t:'#9aa3ad'},approvalstamp:{n:'The Stamp That Says Yes',sl:'off',st:{def:24,hp:48,acc:20},t:'#c8323b'},
 /* R4 part 9: loot from the fourth grounds against the beaten faction (The Endless Plenary: Student Collective ground, Grants Office: Lab Administration ground), as strong as the Pump House's and the Penthouse's */
 tentparka:{n:'Parka for Very Long Meetings',sl:'body',st:{hp:108,def:20,resC:.12},t:'#2e7a3e'},votecard:{n:'Voting Card on a Broomstick',sl:'main',st:{apen:0.12,dmg:68,acc:24},t:'#cc6526'},
 plenaryboots:{n:'Wellies for Open-Air Democracy',sl:'feet',st:{hp:55,eva:13,def:11,resL:.1},t:'#f2c14e'},
 grantcardi:{n:'Office Cardigan, Buttoned Up Wrong',sl:'body',st:{hp:101,eva:26,resL:.12},t:'#6fa0f0'},longstapler:{n:'Long-Reach Stapler',sl:'main',st:{apen:0.12,dmg:66,acc:30},t:'#c8323b'},
 intray:{n:'In-Tray, Full Since March',sl:'off',st:{def:22,hp:42,acc:18},t:'#8a6142'},
 tentpole2h:{n:'Centre Pole of the Marquee',sl:'main',th:1,st:{apen:0.16,dmg:118,acc:40},t:'#d8ccbf'},
 tubepipe2h:{n:'Two Metres of Pneumatic Tube',sl:'main',th:1,st:{apen:0.16,dmg:114,acc:48},t:'#a8d6ff'},
 mealcard:{n:'The Meal Card With Four Cents Left',sl:'trinket',uq:'mythic',st:{hp:110,def:22,resC:.1},t:'#2db3a6'},
 strikemasher:{n:'The Potato Masher of the First Strike',sl:'main',uq:'legendary',st:{apen:.2,dmg:124,acc:40,stun:.1},t:'#9aa3ad'},
 sundaywhites:{n:'The Head Cook’s Sunday Whites',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resL:.25,resA:.05},t:'#fbf7ee'},
 budgetclip:{n:'The Paperclip That Holds the Budget Together',sl:'trinket',uq:'mythic',st:{acc:33,eva:26,aspd:.06,rare:.3},t:'#c9ced6'},
 cornertrowel:{n:'The Trowel of the Foundation Stone',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,bleedC:.08},t:'#f2c14e'},
 deancoat:{n:'The Dean’s Coat for Muddy Occasions',sl:'body',uq:'divine',st:{hp:190,eva:36,def:11,resC:.25,aspd:.04},t:'#5a8a44'},
 guestlist:{n:'The Guest List With Everybody Crossed Out but You',sl:'trinket',uq:'mythic',st:{hp:120,def:24,resF:.1},t:'#ee7ab4'},
 lastrecord:{n:'The Last Song, on Vinyl, Sharpened',sl:'main',uq:'legendary',st:{apen:.2,dmg:136,acc:44,stun:.1},t:'#474d58'},
 hostgown:{n:'The Dressing Gown of the Host',sl:'body',uq:'divine',st:{hp:230,def:24,regenP:.006,resF:.25,resA:.05},t:'#9a6dcf'},
 foreverlibcard:{n:'The Library Card Without an Expiry Date',sl:'trinket',uq:'mythic',st:{acc:36,eva:28,aspd:.06,rare:.3},t:'#6fa0f0'},
 datestamp:{n:'The Head Librarian’s Date Stamp',sl:'main',uq:'legendary',st:{apen:.2,dmg:132,acc:48,bleedC:.08},t:'#c8323b'},
 silentgown:{n:'The Gown of the Silent Reading Room',sl:'body',uq:'divine',st:{hp:210,eva:38,def:12,resC:.25,aspd:.04},t:'#2e7a3e'},
 castingvote:{n:'The Casting Vote',sl:'trinket',uq:'mythic',st:{hp:132,def:26,resL:.1},t:'#cc6526'},
 plenarygavel:{n:'The Gavel That Closed a Plenary',sl:'main',uq:'legendary',st:{apen:.2,dmg:150,acc:46,stun:.1},t:'#a0703a'},
 minutescoat:{n:'The Greatcoat Lined With Minutes',sl:'body',uq:'divine',st:{hp:250,def:26,regenP:.006,resC:.25,resA:.05},t:'#4f463e'},
 blankapproval:{n:'The Letter of Approval With No Name on It',sl:'trinket',uq:'mythic',st:{acc:40,eva:30,aspd:.06,rare:.3},t:'#f4efe6'},
 signingpen:{n:'The Pen That Signs by Itself',sl:'main',uq:'legendary',st:{apen:.2,dmg:146,acc:52,bleedC:.08},t:'#2c4ba6'},
 fundersuit:{n:'The Suit of the Third-Party Funder',sl:'body',uq:'divine',st:{hp:230,eva:40,def:13,resL:.25,aspd:.04},t:'#474d58'},
 reservedsign:{n:'The “Reserved Since 1974” Sign',sl:'trinket',uq:'mythic',st:{hp:80,def:16,coin:5},t:'#8a6142'},
 foundermug:{n:'The Founding Member’s One-Litre Mug',sl:'main',uq:'legendary',st:{apen:.2,dmg:98,acc:32,stun:.1},t:'#f2c14e'},
 fishwaders:{n:'Xaver’s Lucky Fishing Waders',sl:'body',uq:'divine',st:{hp:170,def:16,regenP:.006,resC:.25,resA:.05},t:'#2e7a3e'},
 penthousekey:{n:'The Key to the Penthouse Nobody Built',sl:'trinket',uq:'mythic',st:{acc:26,eva:20,crit:.04,rare:.3},t:'#2db3a6'},
 ribbonscissors:{n:'The Golden Ribbon-Cutting Scissors',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:36,twice:.08},t:'#f2c14e'},
 linenblazer:{n:'The Linen Blazer of Natural Light',sl:'body',uq:'divine',st:{hp:150,eva:30,def:10,resL:.25,ls:.04},t:'#fbf7ee'},
 luckygum:{n:'The Golden Gumball Nobody Ever Got',sl:'trinket',uq:'mythic',st:{hp:90,def:18,coin:5},t:'#f2c14e'},
 bakerpeel:{n:'The Master Baker’s Long Bread Shovel',sl:'main',uq:'legendary',st:{apen:.2,dmg:104,acc:34,crit:.04},t:'#b58a62'},
 lastcoat:{n:'The Outfitter’s Last Good Coat',sl:'body',uq:'divine',st:{hp:180,def:18,regenP:.006,resC:.25,resA:.05},t:'#5e3f28'},
 doorbelleye:{n:'The Doorbell Footage of Everyone',sl:'trinket',uq:'mythic',st:{acc:28,eva:22,aspd:.06,rare:.3},t:'#2db3a6'},
 parcelknife:{n:'The Concierge’s Golden Parcel Knife',sl:'main',uq:'legendary',st:{apen:.2,dmg:100,acc:38,bleedC:.08},t:'#f2c14e'},
 cashhoodie:{n:'The Cashmere Hoodie of the Third Investor',sl:'body',uq:'divine',st:{hp:160,eva:32,def:10,resC:.25,aspd:.04},t:'#d8ccbf'},
 goldlicence:{n:'The Fishing Licence for Life',sl:'trinket',uq:'mythic',st:{hp:100,def:20,resL:.1},t:'#f2c14e'},
 regattaoar:{n:'The Oar From the 1954 Regatta',sl:'main',uq:'legendary',st:{apen:.2,dmg:112,acc:36,stun:.1},t:'#b58a62'},
 smokecoat:{n:'The Smokehouse Keeper’s Leather Coat',sl:'body',uq:'divine',st:{hp:190,def:20,regenP:.006,resF:.25,resA:.05},t:'#5e3f28'},
 allfloors:{n:'The Wristband for All Floors',sl:'trinket',uq:'mythic',st:{acc:30,eva:24,aspd:.06,rare:.3},t:'#2db3a6'},
 icepick:{n:'The Mixologist’s Ice Pick',sl:'main',uq:'legendary',st:{apen:.2,dmg:108,acc:40,bleedC:.08},t:'#c9ced6'},
 poolkimono:{n:'The Penthouse Pool Kimono',sl:'body',uq:'divine',st:{hp:170,eva:34,def:10,resF:.25,aspd:.04},t:'#ee7ab4'},
 goldcap:{n:'The Golden Bottle Cap of 1962',sl:'trinket',uq:'mythic',st:{hp:110,def:22,resF:.1},t:'#f2c14e'},
 mashpaddle:{n:'The Master Brewer’s Mash Paddle',sl:'main',uq:'legendary',st:{apen:.2,dmg:124,acc:40,stun:.1},t:'#a0703a'},
 feastcoat:{n:'The Brewmaster’s Feast-Day Coat',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resC:.25,resA:.05},t:'#97242c'},
 goldearplugs:{n:'The Golden Earplugs',sl:'trinket',uq:'mythic',st:{acc:33,eva:26,aspd:.06,rare:.3},t:'#f2c14e'},
 corksabre:{n:'The Sommelier’s Champagne Sabre',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,bleedC:.08},t:'#c9ced6'},
 silencerobe:{n:'The Silk Robe of Total Silence',sl:'body',uq:'divine',st:{hp:190,eva:36,def:11,resL:.25,aspd:.04},t:'#2db3a6'},
 tapkey:{n:'The Only Key to the Water Tap',sl:'trinket',uq:'mythic',st:{hp:120,def:24,resC:.1},t:'#c49a22'},
 showshears:{n:'The Show Champion’s Hedge Shears',sl:'main',uq:'legendary',st:{apen:.2,dmg:136,acc:44,stun:.1},t:'#9aa3ad'},
 sundaycoat:{n:'The Scarecrow’s Sunday Coat',sl:'body',uq:'divine',st:{hp:230,def:24,regenP:.006,resL:.25,resA:.05},t:'#2c4ba6'},
 dotroll:{n:'The Last Roll of Red Dots',sl:'trinket',uq:'mythic',st:{acc:36,eva:28,aspd:.06,rare:.3},t:'#c8323b'},
 criticpen:{n:'The Critic’s Poison Fountain Pen',sl:'main',uq:'legendary',st:{apen:.2,dmg:132,acc:48,bleedC:.08},t:'#2b2f36'},
 unwashed:{n:'The Artist’s Overalls, Never Washed',sl:'body',uq:'divine',st:{hp:210,eva:38,def:12,resF:.25,aspd:.04},t:'#ee7ab4'},
 floodplaque:{n:'The Brass Plaque of the Worst Flood',sl:'trinket',uq:'mythic',st:{hp:132,def:26,resC:.1},t:'#c49a22'},
 gaugerod:{n:'The River Master’s Gauge Rod',sl:'main',uq:'legendary',st:{apen:.2,dmg:150,acc:46,stun:.1},t:'#3b6fd1'},
 rivercoat:{n:'The River Master’s Long Coat',sl:'body',uq:'divine',st:{hp:250,def:26,regenP:.006,resC:.25,resA:.05},t:'#1b2550'},
 goldremote:{n:'The Remote Control for Everything',sl:'trinket',uq:'mythic',st:{acc:40,eva:30,aspd:.06,rare:.3},t:'#f2c14e'},
 laserpen:{n:'The Architect’s Laser Pointer',sl:'main',uq:'legendary',st:{apen:.2,dmg:146,acc:52,bleedC:.08},t:'#c8323b'},
 dinnersuit:{n:'The Housewarming Suit Nobody Wore',sl:'body',uq:'divine',st:{hp:230,eva:40,def:13,resF:.25,aspd:.04},t:'#2b2f36'},
 cityreplica:{n:'The Key to the City (Replica)',sl:'trinket',uq:'mythic',st:{hp:80,def:16,coin:5},t:'#c49a22'},
 founderstick:{n:'The Founder’s Walking Stick',sl:'main',uq:'legendary',st:{apen:.2,dmg:98,acc:32,stun:.1},t:'#8a6142'},
 twinset:{n:'The Chairwoman’s Twinset',sl:'body',uq:'divine',st:{hp:170,def:16,regenP:.006,resF:.25,resA:.05},t:'#2e7a3e'},
 mastercode:{n:'The Master Code for Every Key Box',sl:'trinket',uq:'mythic',st:{acc:26,eva:20,crit:.04,rare:.3},t:'#6fb7ff'},
 feemop:{n:'The Cleaning-Fee Mop',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:36,twice:.08},t:'#8a5aa8'},
 passivegilet:{n:'The Quilted Gilet of Passive Income',sl:'body',uq:'divine',st:{hp:150,eva:30,def:10,resL:.25,ls:.04},t:'#2b3440'},
 bridgetoll:{n:'The Medieval Bridge Toll Coin',sl:'trinket',uq:'mythic',st:{hp:90,def:18,coin:5},t:'#c49a22'},
 masonmallet:{n:'The Master Mason’s Mallet',sl:'main',uq:'legendary',st:{apen:.2,dmg:104,acc:34,crit:.04},t:'#8a6142'},
 restorerloden:{n:'The Restorer’s Loden Coat',sl:'body',uq:'divine',st:{hp:180,def:18,regenP:.006,resC:.25,resA:.05},t:'#2e7a3e'},
 occupancy:{n:'The Hundred Percent Occupancy Rate',sl:'trinket',uq:'mythic',st:{acc:28,eva:22,aspd:.06,rare:.3},t:'#6fb7ff'},
 cheesewire:{n:'The Artisan Cheese Wire',sl:'main',uq:'legendary',st:{apen:.2,dmg:100,acc:38,bleedC:.08},t:'#c9ced6'},
 terracepuffer:{n:'The Rooftop Terrace Puffer',sl:'body',uq:'divine',st:{hp:160,eva:32,def:10,resC:.25,aspd:.04},t:'#8a5aa8'},
 firstgrain:{n:'The First Grain of Salt',sl:'trinket',uq:'mythic',st:{hp:100,def:20,resL:.1},t:'#f4efe6'},
 bargepole:{n:'The Salt Barge Pole',sl:'main',uq:'legendary',st:{apen:.2,dmg:112,acc:36,stun:.1},t:'#8a6142'},
 saltcoat:{n:'The Salt Merchant’s Fur-Trimmed Coat',sl:'body',uq:'divine',st:{hp:190,def:20,regenP:.006,resF:.25,resA:.05},t:'#2e7a3e'},
 nrdeposit:{n:'The Non-Refundable Deposit',sl:'trinket',uq:'mythic',st:{acc:30,eva:24,aspd:.06,rare:.3},t:'#c49a22'},
 corkscrew:{n:'The Sommelier’s Corkscrew',sl:'main',uq:'legendary',st:{apen:.2,dmg:108,acc:40,bleedC:.08},t:'#c9ced6'},
 stagonesie:{n:'The Stag Do Onesie',sl:'body',uq:'divine',st:{hp:170,eva:34,def:10,resF:.25,aspd:.04},t:'#8a5aa8'},
 founderseal:{n:'The Founder’s Seal of 1142',sl:'trinket',uq:'mythic',st:{hp:132,def:26,resF:.1},t:'#c49a22'},
 stonesword:{n:'The Founder’s Stone Sword',sl:'main',uq:'legendary',st:{apen:.2,dmg:150,acc:46,stun:.1},t:'#a89c8a'},
 marblemantle:{n:'The Founder’s Marble Mantle',sl:'body',uq:'divine',st:{hp:250,def:26,regenP:.006,resL:.25,resA:.05},t:'#e9e3c8'},
 fivestarpin:{n:'The Five-Star Pin',sl:'trinket',uq:'mythic',st:{acc:40,eva:30,aspd:.06,rare:.3},t:'#f2c14e'},
 rootpassword:{n:'The Root Password on a Sticky Note',sl:'main',uq:'legendary',st:{apen:.2,dmg:146,acc:52,bleedC:.08},t:'#faea9c'},
 foundervest:{n:'The Founder’s Fleece Vest',sl:'body',uq:'divine',st:{hp:230,eva:40,def:13,resC:.25,aspd:.04},t:'#8a5aa8'},
 masonmark:{n:'The Mason’s Mark of 1280',sl:'trinket',uq:'mythic',st:{hp:120,def:24,resL:.1},t:'#c49a22'},
 mastersquare:{n:'The Master Mason’s Iron Square',sl:'main',uq:'legendary',st:{apen:.2,dmg:136,acc:44,stun:.1},t:'#9aa3ad'},
 rosecope:{n:'The Rose Window Cope',sl:'body',uq:'divine',st:{hp:230,def:24,regenP:.006,resL:.25,resA:.05},t:'#2e7a3e'},
 instantbook:{n:'The Instant Book Badge',sl:'trinket',uq:'mythic',st:{acc:36,eva:28,aspd:.06,rare:.3},t:'#c49a22'},
 surgelever:{n:'The Surge Pricing Lever',sl:'main',uq:'legendary',st:{apen:.2,dmg:132,acc:48,bleedC:.08},t:'#c8323b'},
 hostblazer:{n:'The Platinum Host Blazer',sl:'body',uq:'divine',st:{hp:210,eva:38,def:12,resF:.25,aspd:.04},t:'#8a5aa8'},
 towerbell:{n:'The Tower’s Cracked Bell',sl:'trinket',uq:'mythic',st:{hp:110,def:22,resC:.1},t:'#c49a22'},
 pikestaff:{n:'The Night Watchman’s Pike',sl:'main',uq:'legendary',st:{apen:.2,dmg:124,acc:40,stun:.1},t:'#9aa3ad'},
 patriciangown:{n:'The Patrician’s Velvet Gown',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resF:.25,resA:.05},t:'#2e7a3e'},
 superhostbadge:{n:'The Superhost Badge',sl:'trinket',uq:'mythic',st:{acc:33,eva:26,aspd:.06,rare:.3},t:'#c49a22'},
 steamwand:{n:'The Steam Wand of Quick Turnovers',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,bleedC:.08},t:'#c9ced6'},
 hotelrobe:{n:'The Fluffy Robe of Five Stars',sl:'body',uq:'divine',st:{hp:190,eva:36,def:11,resC:.25,aspd:.04},t:'#8a5aa8'},
 unionbadge:{n:'Fifty-Year Union Badge',sl:'trinket',uq:'mythic',st:{hp:80,def:16,coin:5},t:'#f2c14e'},
 urntap:{n:'The Urn Tap That Never Closes',sl:'main',uq:'legendary',st:{apen:.2,dmg:98,acc:32,psn:.08},t:'#c9ced6'},
 nightapron:{n:'The Night Canteen Apron',sl:'body',uq:'divine',st:{hp:170,def:16,regenP:.006,resF:.25,resA:.05},t:'#c8323b'},
 kpi:{n:'The KPI That Always Goes Up',sl:'trinket',uq:'mythic',st:{acc:26,eva:20,crit:.04,rare:.3},t:'#6fb7ff'},
 stapler:{n:'The Executive Stapler',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:36,stun:.1},t:'#2b2f35'},
 blazer:{n:'The Blazer With Shoulder Pads',sl:'body',uq:'divine',st:{hp:150,eva:30,def:10,resL:.25,ls:.04},t:'#2b3440'},
 strikefund:{n:'The Strike Fund Tin',sl:'trinket',uq:'mythic',st:{hp:90,def:18,coin:5},t:'#f2c14e'},
 brazierpoker:{n:'The Brazier Poker',sl:'main',uq:'legendary',st:{apen:.2,dmg:104,acc:34,crit:.04},t:'#e8643a'},
 donkeyjacket:{n:'The Picket Captain’s Donkey Jacket',sl:'body',uq:'divine',st:{hp:180,def:18,regenP:.006,resC:.25,resA:.05},t:'#2b3440'},
 okr:{n:'The Objectives and Key Results',sl:'trinket',uq:'mythic',st:{acc:28,eva:22,aspd:.06,rare:.3},t:'#6fb7ff'},
 shredder:{n:'The Executive Shredder',sl:'main',uq:'legendary',st:{apen:.2,dmg:100,acc:38,bleedC:.08},t:'#5a5f6b'},
 leadergilet:{n:'The Body Warmer of Thought Leadership',sl:'body',uq:'divine',st:{hp:160,eva:32,def:10,resC:.25,aspd:.04},t:'#3b6fd1'},
 berthbell:{n:'The Berth 4 Ship’s Bell',sl:'trinket',uq:'mythic',st:{hp:100,def:20,resL:.1},t:'#f2c14e'},
 gantryhook:{n:'The Gantry Crane Hook',sl:'main',uq:'legendary',st:{apen:.2,dmg:112,acc:36,stun:.1},t:'#f2c14e'},
 oilskin:{n:'The Dock Steward’s Oilskin',sl:'body',uq:'divine',st:{hp:190,def:20,regenP:.006,resF:.25,resA:.05},t:'#e0b030'},
 sla:{n:'The Service Level Agreement',sl:'trinket',uq:'mythic',st:{acc:30,eva:24,aspd:.06,rare:.3},t:'#6fb7ff'},
 boxcutter:{n:'The Last-Mile Box Cutter',sl:'main',uq:'legendary',st:{apen:.2,dmg:108,acc:40,bleedC:.08},t:'#f2c14e'},
 improvegilet:{n:'The Gilet of Continuous Improvement',sl:'body',uq:'divine',st:{hp:170,eva:34,def:10,resF:.25,aspd:.04},t:'#3b6fd1'},
 barometer:{n:'The Ship’s Barometer',sl:'trinket',uq:'mythic',st:{hp:110,def:22,resC:.1},t:'#b07a3a'},
 marlinspike:{n:'The Bosun’s Marlinspike',sl:'main',uq:'legendary',st:{apen:.2,dmg:124,acc:40,stun:.1},t:'#c9ced6'},
 galleyapron:{n:'The Galley Cook’s Oilcloth Apron',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resF:.25,resA:.05},t:'#e0b030'},
 fivestar:{n:'The Five-Star Rating',sl:'trinket',uq:'mythic',st:{acc:33,eva:26,aspd:.06,rare:.3},t:'#f2c14e'},
 torquewrench:{n:'The Fleet Manager’s Torque Wrench',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,bleedC:.08},t:'#5a5f6b'},
 zerohivis:{n:'The Hi-Vis of Zero Accidents',sl:'body',uq:'divine',st:{hp:190,eva:36,def:11,resC:.25,aspd:.04},t:'#f2c14e'},
 raffleticket:{n:'The Raffle Ticket That Always Wins',sl:'trinket',uq:'mythic',st:{hp:120,def:24,resC:.1},t:'#f2c14e'},
 poolcue:{n:'The Club Champion’s Pool Cue',sl:'main',uq:'legendary',st:{apen:.2,dmg:136,acc:44,stun:.1},t:'#b07a3a'},
 bannercape:{n:'The Lodge Banner of 1961',sl:'body',uq:'divine',st:{hp:230,def:24,regenP:.006,resC:.25,resA:.05},t:'#c8323b'},
 uptime:{n:'The 99.9% Uptime Certificate',sl:'trinket',uq:'mythic',st:{acc:36,eva:28,aspd:.06,rare:.3},t:'#5fb86c'},
 sysdriver:{n:'The Sysadmin’s Screwdriver',sl:'main',uq:'legendary',st:{apen:.2,dmg:132,acc:48,bleedC:.08},t:'#c8323b'},
 roothoodie:{n:'The Hoodie of Root Access',sl:'body',uq:'divine',st:{hp:210,eva:38,def:12,resL:.25,aspd:.04},t:'#2b2f35'},
 foundphoto:{n:'The Founding Members’ Photograph',sl:'trinket',uq:'mythic',st:{hp:132,def:26,resF:.1},t:'#d9c9a0'},
 trombone:{n:'The Brass Band’s Trombone Slide',sl:'main',uq:'legendary',st:{apen:.2,dmg:150,acc:46,stun:.1},t:'#f2c14e'},
 stewardblazer:{n:'The Shop Steward’s Blazer',sl:'body',uq:'divine',st:{hp:250,def:26,regenP:.006,resL:.25,resA:.05},t:'#c8323b'},
 nomonth:{n:'The Employee of No Month Badge',sl:'trinket',uq:'mythic',st:{acc:40,eva:30,aspd:.06,rare:.3},t:'#5fb86c'},
 overridekey:{n:'The Lights-Out Override Key',sl:'main',uq:'legendary',st:{apen:.2,dmg:146,acc:52,bleedC:.08},t:'#c9ced6'},
 nvhivis:{n:'The Night-Vision Hi-Vis',sl:'body',uq:'divine',st:{hp:230,eva:40,def:13,resC:.25,aspd:.04},t:'#5fb86c'},
 tippermit:{n:'The Residents-Only Tip Permit',sl:'trinket',uq:'mythic',st:{eva:22,acc:20,matx:.15,rare:.3},t:'#f2c14e'},
 scrapmagnet:{n:'The Scrap Magnet on a Broom Handle',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:30,loot:.1},t:'#c8323b'},
 wishpenny:{n:'The First Wish Ever Thrown In',sl:'trinket',uq:'mythic',st:{eva:20,acc:22,coin:4,rare:.3},t:'#f2c14e'},
 winchhandle:{n:'The Winch Handle of the Old Well',sl:'main',uq:'legendary',st:{apen:.2,dmg:96,acc:32,stun:.08},t:'#5a5f6b'},
 catoilskin:{n:'The Catfish-Skin Oilskin',sl:'body',uq:'divine',st:{hp:180,def:13,regenP:.006,resC:.28,resL:.08},t:'#4a5a6a'},
 lastorder:{n:'The Last Order on the Spike',sl:'trinket',uq:'mythic',st:{eva:20,acc:20,feed:.1,rare:.3},t:'#f2c14e'},
 firstladle:{n:'The Ladle of the First Head Chef',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:30,crit:.05},t:'#c9ced6'},
 rosette98:{n:'The Best in Show Rosette, 1998',sl:'trinket',uq:'mythic',st:{eva:20,acc:20,regenP:.004,rare:.3},t:'#c8323b'},
 firstspade:{n:'The Spade of the First Allotment Holder',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:30,stun:.08},t:'#9aa3ad'},
 heapwarmer:{n:'The Compost-Warm Bodywarmer',sl:'body',uq:'divine',st:{hp:180,def:13,regenP:.006,resC:.28,resF:.08},t:'#5a7a3a'},
 dupkey:{n:'The Key Nobody Was Allowed to Copy',sl:'trinket',uq:'mythic',st:{eva:20,acc:20,crit:.04,rare:.3},t:'#f2c14e'},
 mgrtorch:{n:'The Night Manager’s Torch',sl:'main',uq:'legendary',st:{apen:.2,dmg:94,acc:30,accP:.05},t:'#c9ced6'},
 citvest:{n:'The Cash-in-Transit Vest',sl:'body',uq:'divine',st:{hp:180,def:13,regenP:.006,resL:.28,resF:.08},t:'#2a3a5e'},
 middlec:{n:'The Middle C of the Piano Nobody Could Lift',sl:'trinket',uq:'mythic',st:{eva:24,acc:24,matx:.2,rare:.3},t:'#f4efe6'},
 magnetarm:{n:'The Overhead Magnet’s Spare Arm',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,accP:.05},t:'#c9ced6'},
 balercoat:{n:'The Baler Operator’s Storm Coat',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resC:.25,resL:.08},t:'#e08a2a'},
 lockkey:{n:'The Last Key to the Bricked-Up Lock',sl:'trinket',uq:'mythic',st:{eva:24,acc:24,matx:.2,rare:.3},t:'#c9a24a'},
 keeperhook:{n:'The Lock Keeper’s Boathook',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,accP:.05},t:'#8a6a44'},
 waxjacket:{n:'The Narrowboat Owner’s Wax Jacket',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resC:.25,resL:.08},t:'#3a5247'},
 uselabel:{n:'The Label With No Use-By Date',sl:'trinket',uq:'mythic',st:{eva:24,acc:24,matx:.2,rare:.3},t:'#f4efe6'},
 meathook:{n:'The Cold Store’s Meat Hook',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,accP:.05},t:'#9aa3ad'},
 freezersuit:{n:'The Head Porter’s Freezer Suit',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resC:.28,resF:.08},t:'#2b4a7a'},
 plot7deed:{n:'The Lease to Plot 7, Signed by Nobody',sl:'trinket',uq:'mythic',st:{eva:24,acc:24,regenP:.004,rare:.3},t:'#f4efe6'},
 annenspade:{n:'Mrs Annen’s Grandmother’s Spade',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,stun:.08},t:'#8c5a34'},
 molecoat:{n:'The Moleskin Coat of the Tunnel Foreman',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resC:.28,resF:.1},t:'#3a3440'},
 tellerbell:{n:'The Counter Bell Nobody Answered',sl:'trinket',uq:'mythic',st:{eva:24,acc:24,crit:.04,rare:.3},t:'#f2c14e'},
 headcashier:{n:'The Head Cashier’s Letter Opener',sl:'main',uq:'legendary',st:{apen:.2,dmg:120,acc:44,critdmg:12},t:'#c9ced6'},
 vaultcoat:{n:'The Bank Manager’s Pinstripe Overcoat',sl:'body',uq:'divine',st:{hp:210,def:22,regenP:.006,resL:.28,resC:.1},t:'#2a2a3a'},
 summitflag:{n:'The Flag on Top of the Tip',sl:'trinket',uq:'mythic',st:{eva:28,acc:28,matx:.25,rare:.3},t:'#c8323b'},
 compactorhook:{n:'The Compactor’s Bent Tooth',sl:'main',uq:'legendary',st:{apen:.22,dmg:150,acc:52,stun:.08},t:'#e0b030'},
 gullcoat:{n:'The Landfill Warden’s Gull-Spattered Parka',sl:'body',uq:'divine',st:{hp:260,def:27,regenP:.007,resF:.3,resL:.1},t:'#3a5a3a'},
 hbbuoy:{n:'The Bell Buoy That Rings for Nobody',sl:'trinket',uq:'mythic',st:{eva:28,acc:28,matx:.25,rare:.3},t:'#c8323b'},
 hbanchor:{n:'The Anchor off the Last Ferry',sl:'main',uq:'legendary',st:{apen:.22,dmg:150,acc:52,accP:.06},t:'#5a5f6b'},
 hbsuit:{n:'The Harbour Diver’s Canvas Suit',sl:'body',uq:'divine',st:{hp:260,def:27,regenP:.007,resC:.3,resL:.1},t:'#8a7a5a'},
 bkbell:{n:'The Bell on the Pass Nobody Answers',sl:'trinket',uq:'mythic',st:{eva:28,acc:28,feed:.15,rare:.3},t:'#f2c14e'},
 bkpin:{n:'The Night Baker’s Rolling Pin',sl:'main',uq:'legendary',st:{apen:.22,dmg:150,acc:52,crit:.05},t:'#b07a3a'},
 bkjacket:{n:'The Executive Chef’s Starched Jacket',sl:'body',uq:'divine',st:{hp:260,def:27,regenP:.007,resF:.3,resC:.1},t:'#f4efe6'},
 pitmedal:{n:'The Allotment Show Medal Nobody Claimed',sl:'trinket',uq:'mythic',st:{eva:28,acc:28,hpP:.06,rare:.3},t:'#f2c14e'},
 pitspade:{n:'The Gravedigger’s Spade off the Pit Fence',sl:'main',uq:'legendary',st:{apen:.22,dmg:150,acc:52,accP:.06},t:'#5a5f6b'},
 pitcoat:{n:'The Muck-Spreader’s Waxed Long Coat',sl:'body',uq:'divine',st:{hp:260,def:27,regenP:.007,resL:.3,resF:.1},t:'#3e5a2a'},
 srbar:{n:'The Gold Bar With the Wrong Serial Number',sl:'trinket',uq:'mythic',st:{eva:28,acc:28,crit:.04,rare:.3},t:'#f2c14e'},
 srlever:{n:'The Strongroom’s Spare Door Lever',sl:'main',uq:'legendary',st:{apen:.22,dmg:150,acc:52,stun:.1},t:'#9aa3ad'},
 srcoat:{n:'The Bank Manager’s Pinstripe Overcoat',sl:'body',uq:'divine',st:{hp:260,def:27,regenP:.007,resL:.3,resC:.1},t:'#2b3040'},
 ovenapron:{n:'The Oven-Glove Apron',sl:'body',uq:'divine',st:{hp:180,def:13,regenP:.006,resF:.28,resC:.08},t:'#c8323b'},
 sofathrow:{n:'The Throw off the Sofa Nobody Wanted',sl:'body',uq:'divine',st:{hp:170,def:14,regenP:.006,resF:.25,resC:.1},t:'#8a5aa8'},
 stonecardi:{n:'The Gargoyle’s Stone Cardigan',sl:'body',uq:'divine',st:{hp:160,def:14,regenP:.006,resL:.25,resF:.1},t:'#9aa3ad'},
 hydrajersey:{n:'The Three-Headed Cycling Jersey',sl:'body',uq:'divine',st:{hp:160,def:14,regenP:.006,resL:.25,resC:.1},t:'#2db3a6'},
 owlgown:{n:'The Owl’s Professorial Gown',sl:'body',uq:'divine',st:{hp:160,def:14,regenP:.006,resL:.25,resF:.1},t:'#177d7d'},
 gnomecoat:{n:'The Gnome’s All-Weather Coat',sl:'body',uq:'divine',st:{hp:160,def:14,regenP:.006,resL:.25,resF:.1},t:'#3b6fd1'},
 reefercoat:{n:'The Hermit’s Reefer Coat',sl:'body',uq:'divine',st:{hp:160,def:14,regenP:.006,resC:.25,resL:.1},t:'#3b6fd1'},
 birdseed:{n:'Bag of Birdseed',sl:'trinket',uq:'mythic',st:{eva:20,coin:5,rare:.3},t:'#d9a24b'},
 sparegavel:{n:'Chair Eileen’s Spare Gavel',sl:'main',uq:'legendary',st:{apen:.18,dmg:72,acc:26,stun:.12},t:'#5b3d22'},
 pigeoncloak:{n:'Cloak of a Thousand Pigeons',sl:'body',uq:'divine',st:{eva:36,hp:120,rip:.5,twice:.1,psn:.1,resC:.2},t:'#7d8aa0'},
 pipe:{n:'The Lead Pipe of Office',sl:'main',uq:'divine',st:{apen:0.2,dmg:24,stun:.08,ls:.04},t:'#7d858f'}});
/* E2 (18.12.2026): unique effects. Some one-of-a-kind items carry a rule that changes a build, not just bigger numbers:
   either a keystone from the talent web (with its drawback, so a build can take it without walking there) or a rule only that item has (u_* keys, values in UQ_K).
   The effect is read from this table by item id, so legends found before E2 get it too. fl = flavour text under the name. */
const UQ_FX:Dict<{e:Dict,fl:string}>={
 /* mythic: the rare foe may carry them from the night shift on */
 bumper:{e:{u_bump:1},fl:'It hits a wall, turns around and tries again. Forever.'},
 socks:{e:{u_eva2def:1},fl:'Nothing sticks to you. Well, almost nothing.'},
 eyepatch:{e:{u_oneeye:1},fl:'Depth perception is for people who miss.'},
 puddingbowl:{e:{blood:1},fl:'Seconds? There are always seconds. Somebody else’s.'},
 rota:{e:{u_rota:1},fl:'Is that your shift or your lunch break? Nobody knows. Nobody will ever know.'},
 /* legendary: from the double shift on */
 gazring:{e:{hs:1},fl:'Sovereign of the bench, the cans and everything within spitting distance.'},
 willcopy:{e:{hoard:1},fl:'“And to my grandchild, everything. Provided it is never spent.”'},
 goldtray:{e:{brick:1},fl:'Employee of the Month, every month, since nobody else stayed long enough.'},
 /* divine: on the graveyard shift */
 gloves:{e:{haymaker:1},fl:'They have won every fight in this club. They have also lost every tooth in it.'},
 pipe:{e:{steady:1},fl:'Issued by a council that no longer exists, to settle matters that no longer need discussing.'},
 cloak:{e:{ghost:1},fl:'Spun over forty years in a cellar nobody visits. You are wearing someone’s life’s work.'},
 heirwatch:{e:{called:1},fl:'It ticks in fours. Grandad always said the fourth one counts.'},
 pigeoncloak:{e:{feint:1},fl:'Every feather a grudge. Every grudge pecks back.'}};
/* values of the unique-only rules */
const UQ_K={eva2def:.3,oneeye:{crit:2,acc:.75},bump:{blk:2,spd:1.15}};
/* 0.83: V2 gear (dropped on the square and the street) gets stronger base values: whole-number stats ×V2_ITEM_X */
const V2_ITEM_X=1.4;{const v2=new Set<string>();for(const A of AREAS)if(A.zone){for(const[id]of A.sp||[])for(const[d]of MON[id].d||[])v2.add(d);if(A.boss)for(const[d]of MON[A.boss].d||[])v2.add(d)}
 for(const id of v2){const I=ITEMS[id];if(!I||I.uq||I.cr)continue;for(const k in I.st)if(Number.isInteger(I.st[k]))I.st[k]=Math.round(I.st[k]*V2_ITEM_X)}}
const SLOT_ICON={neck:'amulet',main:'sword',off:'shield',head:'cap',body:'armour',legs:'pants',feet:'boot',trinket:'ring'};
const slotsFor=(sl,id?)=>sl==='trinket'?['trinket1','trinket2']:id&&ITEMS[id]&&ITEMS[id].th?['main']:sl==='main'&&dualOn()?['main','off']:[sl]; /* E7: a two-hander only ever goes in the main hand */
/* E7: real two-handed weapon (item or item id); thMain() = one is worn in the main hand, so the off hand is blocked */
const isTh=x=>{const I=ITEMS[typeof x==='string'?x:x&&x.id];return!!(I&&I.th)},thMain=(eq?)=>isTh((eq||st.eq).main);
const dualOn=()=>{const e=classEffects();return!!(e&&e.k_dual)}; /* class keystone Dual Wield: a weapon may go in the off hand */
/* item tiers (conditions): w = drop weight in %, af = [fewest, most] random affixes (E1, 07b-affixes.ts; up to 3 prefixes and 3 suffixes).
   Every tier also raises the item's base values by RAR_GROW. f = flat bonus per stat, only for the one-of-a-kind legends (dropU).
   Before E1 the tiers gave flat bonuses (f), extra random stats (x) and one special (sp) instead of affixes; old items keep those values.
   V1 only drops up to MAX_TIER (Mint Condition); higher tiers come with V2. */
const RAR=[
 {n:'Junk',c:'#7d858f',w:35,af:[0,0]},
 {n:'Used',c:'#d7ded9',w:30,af:[1,1]},
 {n:'Decent',c:'#5fb86c',w:20,f:1,af:[1,2]},
 {n:'Refurbished',c:'#6fb7ff',w:10,f:2,af:[2,2]},
 {n:'Mint Condition',c:'#b07cff',w:4,f:3,af:[2,3]},
 {n:'Limited Edition',c:'#f08a4b',w:.8,f:4,af:[3,4]},
 {n:"Collector’s Item",c:'#e5484d',w:.19,f:5,af:[4,5]},
 {n:'Urban Legend',c:'#f2c14e',w:.01,f:6,af:[5,6]}];
const RAR_GROW=.1,LEG_RAR_GROW=.2,MAX_TIER=4; /* E1: base growth per tier .2 → .1, the affixes carry the rest; legends keep .2 */
/* 0.85: chance effects from items: poison (a share of the foe's Max HP per second) and a bleed for a share of your max damage per second; both ignore Armour */
const POISON={t:5,pct:.005,boss:.0025,max:5,bossFloor:.5,hit:.1} /* 0.100: stacks up to max, each stack has its own timer; a new stack at max refreshes the oldest */,TET_BASE=.15,TET_HIT=.35; /* 0.116 (Ari): every stack bleeds TET_HIT of the hit that caused it per second (crits count), poison stacks deal POISON.hit of their hit plus POISON.pct of the foe's Max HP per second; both before their % modifiers */ /* Tetanus: one effect. A chance per hit (bleedC, up to 100%) to make the foe bleed for BLEED_T s; the bleed deals TET_BASE of your max damage per second, plus flat (bleed) and percent (bleedP) bonuses */
/* 0.130 (Ari): a dodge can leave a scratch: 33% of your thorns + 10% of your Evasion as damage over 5 s, ignores Armour, up to 3 at once */
const SCRATCH={th:.33,ev:.1,t:5,max:3};
const RETAL_MAX=.6; /* 0.130 (Ari): chance to strike back right after a foe's hit lands (Payback) */
/* E0 part 2 (17.12.2026): texts follow the kind of value (STAT): "increased"/"reduced" add up, "more"/"less" multiply */
const incT=(v:number,n:string)=>`${pct(Math.abs(v))} ${v<0?'reduced':'increased'} ${n}`,moreT=(v:number,n:string)=>`${pct(Math.abs(v))} ${v<0?'less':'more'} ${n}`;
const EFF={aspd:v=>incT(v,'attack speed'),eslow:v=>`Foes attack ${pct(v)} slower`,regenI:v=>incT(v,'life regeneration'),resF:v=>`+${Math.round(v*100)}% fire resistance`,resC:v=>`+${Math.round(v*100)}% cold resistance`,resL:v=>`+${Math.round(v*100)}% lightning resistance`,resA:v=>`+${Math.round(v*100)}% to all elemental resistances`,scrP:v=>incT(v,'scratch damage'),scratch:v=>`${pct(v)} chance on a dodge to scratch the foe: 33% of your thorns + 10% of your Evasion as damage over 5 s (stacks 3×)`,retal:v=>`${pct(v)} chance to strike back after you are hit (Payback)`,lowf:v=>'Wild swings: your lowest hit chance is halved (30% → 15%)',psn:v=>`${pct(v)} chance that a hit poisons: each stack deals ${pct(POISON.hit)} of that hit plus ${pct(POISON.pct)} of the foe’s Max HP per second for ${POISON.t}s (bosses ${pct(POISON.boss)}, only down to ${pct(POISON.bossFloor)} of their HP); stacks ${POISON.max} times (ignores Armour)`,bleedC:v=>`Tetanus: ${pct(v)} chance that a hit makes the foe bleed ${pct(TET_HIT)} of that hit per second for ${BLEED_T}s (crits count; ignores Armour, stops its regeneration)`,steal:v=>`${pct(v)} chance that a hit steals an item from the foe`,gearx:v=>incT(v,'values from gear and set bonuses'),feed:v=>incT(v,'food healing'),matx:v=>incT(v,'materials from foes'),hp:v=>`+${fl(v)} Max HP`,dmg:v=>`+${fl(v)} Damage`,acc:v=>`+${fl(v)} Accuracy`,eva:v=>`+${fl(v)} Evasion`,def:v=>`+${+v.toFixed(2)} Armour`,spd:v=>`−${v.toFixed(2)}s attack time`,crit:v=>`+${Math.round(v*100)}% critical hit chance`,regen:v=>`+${v.toFixed(1)} HP per second`,regenP:v=>`Regenerate ${+(v*100).toFixed(2)}% of Max HP per second`,hpP:v=>incT(v,'Max HP'),dmgP:v=>incT(v,'Damage'),accP:v=>incT(v,'Accuracy'),evaP:v=>incT(v,'Evasion'),defP:v=>incT(v,'Armour'),coin:v=>`+${money(v*COIN_SCALE)} coins per kill`,loot:v=>incT(v,'item drop chance'),
pierce:v=>`Your hits ignore ${fl(v)} enemy Armour`,apen:v=>`Your hits ignore ${pct(v)} of enemy Armour (armour penetration)`,critdmg:v=>`Critical hits deal +${fl(v)} damage`,dodgeheal:v=>`Heal ${+(+v).toFixed(2)}% of your Max HP whenever you dodge`,fcast:v=>`Fishing: casts ${pct(v)} faster`,fxp:v=>`Fishing: ${incT(v,'XP')}`,frare:v=>`Fishing: rare bites ${pct(v)} more often`,fslow:v=>`Fishing by hand: bites move ${pct(v)} slower`,ffloat:v=>`Fishing by hand: bigger float`,fbait:v=>`Fishing: ${pct(v)} chance a cast keeps its bait`,fdbl:v=>`Fishing: ${pct(v)} chance to catch twice`,ffish:v=>`Fishing: ${moreT(v,'fish')}`,fcoin:v=>`Fishing: wishing coins +${pct(v)}`,fline:v=>`Fishing by hand: catch bar fills ${pct(v)} faster`,charge:v=>`Every dodge charges your next hit: ${moreT(v,'damage')}, stacks up to ${CHARGE_MAX} times`,armdmg:v=>`+1 Damage for every ${+(1/v).toFixed(1)} Armour`,thorns:v=>`Foes take ${fl(v)} damage when they hit you`,ls:v=>`Heal ${Math.round(v*100)}% of the damage you deal`,counter:v=>`${Math.round(v*100)}% chance to strike back when a foe attacks`,blk:v=>`${Math.round(v*100)}% chance to block a hit (blocked hits deal half damage)`,
thornsArm:v=>`Foes take ${Math.round(v*100)}% of your Armour as damage when they hit you`,killheal:v=>`Heal ${fl(v)} HP per kill`,killhealP:v=>`Heal ${pct(v)} of your Max HP per kill`,stk:v=>`+${+v.toFixed(1)} extra pocket space (burgers or drinks; whole spaces count)`,
hpL:v=>perL(v,'Max HP'),dmgL:v=>perL(v,'Damage'),accL:v=>perL(v,'Accuracy'),evaL:v=>perL(v,'Evasion'),defL:v=>perL(v,'Armour'),
brd:v=>`+${+v.toFixed(1)} meal pocket space (whole spaces count)`,
mom:v=>`Momentum: ${pct(v)} of overkill damage hits the next foe`,open:v=>`Opening shot: your first hit on each foe deals +${fl(v)} damage`,fin:v=>`Finisher: ${moreT(v,'damage')} against foes below ${pct(FIN_AT)} HP`,
adr:v=>`Adrenaline: +${fl(v)} Damage for every 10% HP you are missing`,adrP:v=>`Adrenaline: ${moreT(v,'damage')} for every 1% HP you are missing`,openP:v=>`Opening shot: your first hit on each foe deals ${moreT(v,'damage')}`,critX:v=>`Critical hits deal ${moreT(v,'damage')}`,combo:v=>`Combo: +${+v.toFixed(1)} Damage for every hit in a row (up to ${COMBO_MAX}, a miss resets it)`,stun:v=>`${pct(v)} chance that a hit stuns: the foe’s next attack comes ${pct(STUN_DELAY)} of its attack time later`,
bleedP:v=>incT(v,'Tetanus damage'),bleed:v=>`Tetanus bleeds an extra ${fl(v)} damage per second`,rip:v=>`Riposte: after a dodge, ${pct(v)} chance that your next hit is critical`,twice:v=>`Double tap: ${pct(v)} chance to strike twice`,
shield:v=>`Start every fight with a ${fl(v)} HP shield`,shieldP:v=>`Start every fight with a shield of ${pct(v)} of your Max HP`,xp:v=>incT(v,'XP'),offh:v=>`+${fl(v)} h offline time`,resp:v=>`Foes appear ${v.toFixed(1)}s faster`,rare:v=>incT(v,'rare foe chance'),
meatC:v=>incT(v,'mystery meat chance'),brgH:v=>`Burgers heal +${fl(v)} HP`,intr:v=>`Sock drawer: your coins earn ${pct(v)} interest per hour (max ${money(INT_CAP*COIN_SCALE*v/.01)} coins per hour)`,
wreck:()=>KD(`+${pct(KS.wreck.mul-1)} damage (adds up with other damage keystones)`,`Damage precision is capped at ${pct(KS.wreck.prec)}: your lowest hit is at most half your highest`),hs:()=>KD(`Critical hits deal ×${CB.critMul*KS.hs.mul} base damage instead of ×${CB.critMul}`,`Critical chance is halved`),
sugar:()=>KD(`Attacks ${pct(KS.sugar.spd-1)} faster`,`Every attack costs ${pct(KS.sugar.cost)} of your Max HP (it never knocks you out)`),wts:()=>KD(`Double coins from Mrs Birzer`,`Sharon takes ${pct(KS.wts.cut)} of the coins you earned on every rest “for the household”`),
razor:()=>`<span class="down">Drawback: ${pct(1-KS.razor.def)} less Armour</span>`,roach:()=>KD(`Once per trip, a knockout blow leaves you at 1 HP instead`,`Food heals only ${pct(KS.roach.food)}`),
haymaker:()=>KD(`+${pct(KS.haymaker.mul-1)} damage (adds up with other damage keystones)`,`Your lowest hit chance is halved (30% → 15%). Attacks take ${pct(KS.haymaker.spd-1)} longer`),steady:()=>KD('Your attacks always hit','You can no longer land critical hits'),
ghost:()=>KD(`Evasion ×${KS.ghost.eva}; after every dodge the next hit that lands deals ${pct(KS.ghost.cut)} less`,'Armour no longer counts'),hoard:()=>KD(`+${(KS.hoard.per*100).toFixed(2)}% damage for every coin you carry (up to +${pct(KS.hoard.max)}, reached at ${Math.round(KS.hoard.max/KS.hoard.per).toLocaleString("en-GB")} coins)`,`Knockouts cost ${pct(KS.hoard.loss)} of your coins instead of ${pct(DEATH_COIN_LOSS)}`),
brick:()=>KD(`Armour ×${KS.brick.def}`,`Attacks take ${pct(KS.brick.spd-1)} longer`),stomach:()=>KD(`Food heals ×${KS.stomach.food}`,'Your meal pocket holds half as much'),
called:()=>KD(`Every ${KS.called.every}th attack always hits and is critical`,`Your other attacks deal ${pct(1-KS.called.mul)} less damage`),feint:()=>KD('Every time you dodge, you strike back',`${pct(1-KS.feint.hp)} less Max HP`),
pick:()=>KD(`Your hits have a ${pct(KS.pick.ch)} chance to steal an item from the foe`,'Mrs Birzer pays you half as much per kill'),tincan:()=>KD(`+1 Armour for every ${KS.tincan.per} items in your bag (up to +${KS.tincan.max})`,`Attacks take ${pct(KS.tincan.spd-1)} longer`),
hpdmg:v=>`Your hits deal +${pct(v)} of your Max HP as extra damage`,heavy:()=>`<span class="down">Drawback: Evasion ×${KS.heavy.eva} and Max HP ×${KS.heavy.hp}, you are too big to dodge and too heavy to be fit</span>`,
glass:()=>KD(`+${pct(KS.glass.dmg-1)} damage (adds up with other damage keystones)`,`Max HP ×${KS.glass.hp}`),flow:()=>KD(`Attacks ${pct(1-KS.flow.spd)} faster`,`${pct(1-KS.flow.dmg)} less damage (adds up with other damage keystones)`),
fivef:()=>KD(`Coins ×${KS.fivef.coin} and +${pct(KS.fivef.loot)} item drop chance`,`Evasion ×${KS.fivef.eva}`),duct:()=>KD('Your worn gear gets 20% stronger','Set bonuses no longer count'),
fridge:()=>KD(`Max HP and Armour ×${KS.fridge.hp}`,`Attacks take ${pct(KS.fridge.spd-1)} longer`),last:()=>KD(`Below ${pct(KS.last.at)} HP your damage is ×${KS.last.mul}`,`Food heals ${pct(1-KS.last.food)} less`),
untouch:()=>KD(`Foes’ base hit chance against you drops by ${pct(1-KS.untouch.base)}`,`Hits that do land deal ${pct(KS.untouch.dmg-1)} more damage`),
unbreak:()=>KD(`Critical hits against you deal ${pct(KS.unbreak.crit)} less damage`,`Food heals ${pct(1-KS.unbreak.food)} less`),blood:()=>KD(`Every kill heals ${pct(KS.blood.heal)} of your Max HP`,'You no longer regenerate HP'),
u_bump:()=>KD(`Block chance ×${UQ_K.bump.blk} (up to ${pct(CAP.blk)})`,`Attacks take ${pct(UQ_K.bump.spd-1)} longer`),u_eva2def:()=>KD(`Adds ${pct(UQ_K.eva2def)} of your Evasion to your Armour`,'You can no longer block'),
u_oneeye:()=>KD(`Critical hit chance ×${UQ_K.oneeye.crit}`,`${pct(1-UQ_K.oneeye.acc)} less Accuracy`),u_rota:()=>`Your Accuracy and your Evasion swap places (after every other bonus)`};
/* keystones: a big upside with a real drawback; their keys are flags (value doesn't matter) */
const KS={wreck:{mul:1.35,prec:.5},hs:{mul:2,crit:.5},sugar:{spd:1.4,cost:.03},wts:{coin:2,cut:.25},razor:{def:.75},roach:{food:.5},
 haymaker:{spd:1.5,mul:1.65},steady:{},ghost:{eva:1.5,cut:.3} /* 0.130 (Ari): cut = less damage from the next landed hit after a dodge */,hoard:{per:.0001,max:.75,loss:.66},brick:{def:1.5,spd:1.25},stomach:{food:2},
 called:{every:4,mul:.8},glass:{dmg:1.4,hp:.7},flow:{spd:.8,dmg:.85},fivef:{coin:1.5,loot:.3,eva:.8},duct:{},fridge:{hp:1.25,def:1.25,spd:1.2},last:{at:.3,mul:1.25,food:.7},heavy:{eva:.5,hp:.85},feint:{hp:.8},untouch:{base:.7,dmg:1.25} /* 0.130 (Ari): floor −30% (was −50%) */,pick:{ch:.03,coin:.5},tincan:{per:4,max:5,spd:1.1},unbreak:{crit:.3,food:.85},blood:{heal:.1}};
/* hybrid keystones: one in the cross-over wheel between each direction and the next (Muscle+Aim, Aim+Hustle, ...) */
const HYK=[{n:'Called Shot',e:{dmg:2,acc:4,called:1}},{n:'Feint',e:{acc:3,eva:4,feint:1}},{n:'Pickpocket',e:{eva:3,loot:.2,pick:1}},
 {n:'Tin-Can Armour',e:{def:2,tincan:1}},{n:'Unbreakable',e:{def:2,hp:15,unbreak:1}},{n:'Bloodthirst',e:{hp:10,dmg:2,blood:1}}];
/* outer hybrid keystones and notables (the big wheel between each direction and the next, out on the rim) */
const HYK2=[{n:'Glass Cannon',e:{dmg:6,acc:6,glass:1}},{n:'Flow State',e:{acc:10,flow:1}},{n:'Five-Finger Discount',e:{eva:4,fivef:1}},
 {n:'Duct Tape Everything',e:{def:2,gearx:.2,duct:1}},{n:'Built Like a Fridge',e:{hp:20,fridge:1}},{n:'Last Stand',e:{hp:15,dmg:3,last:1}}];
const HYN2=[[{n:'Measured Swing',e:{dmg:4,acc:6}},{n:'Exploit',e:{critX:.15,apen:.04}}],[{n:'Quick Draw',e:{acc:5,spd:.05}},{n:'Read the Room',e:{eva:5,crit:.03}}],
 [{n:'Light Fingers',e:{eva:4,loot:.08}},{n:'Market Runner',e:{eva:4,coin:3}}],[{n:'Reinforced Pockets',e:{def:2,brd:1,coin:2}},{n:'Scrap Plating',e:{def:3,matx:.1}}],
 [{n:'Thick and Thin',e:{def:2,hp:20}},{n:'Bandaged Up',e:{regen:.4,blk:.04}}],[{n:'Big Breakfast',e:{hp:20,dmg:3}},{n:'Pain Is Fuel',e:{adrP:.0025,hp:10}}]];
const KD=(up,down)=>`${up}<br><span class="down">Drawback: ${down}</span>`;
const FIN_AT=.25,COMBO_MAX=10,STUN_DELAY=.5,BLEED_T=3,INT_CAP=20,CAP2={stun:.5,twice:.5,rip:1};
const perL=(v,n)=>`${v<0?'−':'+'}${+Math.abs(v).toFixed(3)} ${n} per level (${v<0?'−':'+'}${(Math.round(Math.abs(v)*st.lvl*10)/10)} now)`;
const effL=e=>Object.entries(e).map(([k,v])=>EFF[k](v));
/* effects in one line: phrases after the first start small (“+2 Damage, critical hits deal …”); stat names and named effects (“Double tap: …”) keep their capital */
const effJoin=(L:string[])=>L.map((t,i)=>i&&/^(Your|Foes|Heal|Critical hits|Regenerate|Start|Every|Burgers)\b(?![^,(]*:)/.test(t)?t[0].toLowerCase()+t.slice(1):t).join(', ');
/* 0.128 (Ari): on items the special effects show in a few words ("5% chance of Tetanus"); the full rule sits in a fold underneath */
const EFF_SHORT:Dict={bleedC:v=>`${pct(v)} chance of Tetanus`,scratch:v=>`${pct(v)} chance to scratch on a dodge`,scrP:v=>incT(v,'scratch damage'),psn:v=>`${pct(v)} chance of poison`,stun:v=>`${pct(v)} chance to stun`,thornBleed:v=>`${pct(v)} chance thorns cause Tetanus`,
 rip:v=>`${pct(v)} riposte`,steal:v=>`${pct(v)} chance to steal`,mom:v=>`${pct(v)} momentum`,fin:v=>`${pct(v)} more finisher damage`,open:v=>`+${fl(v)} opening shot`,openP:v=>`${pct(v)} more opening shot damage`,
 adr:v=>`+${fl(v)} adrenaline`,adrP:v=>`${pct(v)} more adrenaline damage`,combo:v=>`+${+v.toFixed(1)} combo`,charge:v=>`${pct(v)} more dodge charge`,apen:v=>`${pct(v)} armour penetration`,
 counter:v=>`${Math.round(v*100)}% counter`,blk:v=>`${Math.round(v*100)}% block`,thornsArm:v=>`${Math.round(v*100)}% of Armour as thorns`,dodgeheal:v=>`${+(+v).toFixed(2)}% heal on dodge`,
 shield:v=>`+${fl(v)} HP shield`,critdmg:v=>`+${fl(v)} critical damage`,ls:v=>`${+(v*100).toFixed(1)}% lifesteal`,killheal:v=>`+${fl(v)} HP per kill`,twice:v=>`${pct(v)} double tap`,
 shieldP:v=>`${pct(v)} shield`,hpdmg:v=>`+${pct(v)} of Max HP as damage`,trueP:v=>`${pct(v)} true damage`,intr:v=>`${pct(v)} interest`};
const effShort=(k,v)=>(EFF_SHORT[k]||EFF[k])(v);
/* Lutz 22.12.2026: an item card shows all bonuses in one line, then mid (sockets, comparison); prefixes and suffixes, the item level, the full rules and
   a legend's flavour text wait in the "Details" fold (itFold). Lutz 23.12.2026: no full rule for a value that already stands there as a prefix or suffix (its tooltip has it) */
function effI(e,key,it?:Dict,mid=''){return Object.entries(e).filter(([k])=>EFF[k]).map(([k,v])=>effShort(k,v)).join(' · ')+mid+itFold(it,key,e)}
function itFold(it:Dict|undefined,key:string,e:Dict={}){const afK=new Set(it&&!it.u?(it.af||[]).map(([k])=>AFFIXES[k]&&AFFIXES[k].k):[]),lg=Object.entries(e).filter(([k])=>EFF[k]&&EFF_SHORT[k]&&!afK.has(k)).map(([k,v])=>`<div>${EFF[k](v)}</div>`).join(''),fl=it&&it.u&&UQ_FX[it.id]?`<div class="uqfl">${esc(UQ_FX[it.id].fl)}</div>`:'',x=(it&&!it.u?afLine(it):'')+lg+fl;
 return x?`<details class="effx" data-k="${key}"${ui.effOpen&&ui.effOpen[key]?' open':''}><summary>Details</summary>${x}</details>`:''}
/* food (internal keys bread/steak/meat = toast/burger/mystery meat): Sharon packs toast after every rest; mystery meat drops from some foes (meat = chance per kill) and is fried at home */
const BAG=20,BREAD=10,STEAK_PCT=.3,COOK_TIME=3;
/* food: two pockets that grow separately (POCKET each to start; a little from Sharon and talents, mostly from Morna's bags in V2).
   Meal pocket (st.bread = how many, st.pkM = what): eaten when HP drop below the threshold.
   Extra pocket (st.steak, st.pkX): a burger is eaten when a big chunk of HP is missing; a drink is drunk whenever its effect wears off in a fight.
   Spare food waits at home: burgers in the freezer (st.pantry), everything else in st.stock */
const POCKET=3,TALENT_FOOD=.5;
const FOOD:Dict<Dict>={toast:{n:'Toast',p:'m',ic:'bread',d:'Sharon packs it for free whenever you rest.'},
 burger:{n:'Burger',p:'x',ic:'steak',d:'Eaten when a big chunk of HP is missing. Fried from mystery meat.'},
 chips:{n:'Chips',p:'m',ic:'chips',shop:'morna',heal:.25,d:'Heal 25% of your Max HP. Hot, salty and gone in seconds.'},
 kebab:{n:'Kebab',p:'m',ic:'kebab',shop:'morna',heal:.4,d:'Heals 40% of your Max HP. Structurally unsound.'},
 mealdeal:{n:'Meal Deal',p:'m',ic:'meal',shop:'morna',heal:.55,d:'Heals 55% of your Max HP. Sandwich, crisps and a drink, which is the whole point.'},
 biscuit:{n:'Committee Biscuits',p:'m',ic:'ic:biscuit',shop:'bingo',heal:.45,d:'Heals 45% of your Max HP. Won at bingo in Sunny Days and wrapped in a napkin by Chair Eileen. Not sold anywhere.'},
 energy:{n:'Energy Drink',p:'x',ic:'can',shop:'morna',buff:{spd:.25},dur:60,d:'−0.25s attack time for 60 seconds of fighting; you drink the next one when it wears off. Sold at Morna.'}};
/* food sold in a shop shows up once that shop is open (st.flags[shop]), or if you still have some */
const foodOpen=id=>{const F=FOOD[id];if(F.dish)return (st.stock[id]||0)>0||st.pkM===id||st.pkX===id||!!st.cook.d[id];return !F.shop||st.flags[F.shop]||st.pkM===id||st.pkX===id||(st.stock[id]||0)>0};
