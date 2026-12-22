/* ---------- W1 (18.12.2026): small lodgers. Every finished map frees one flat: after Big Red (the block), Saint Pidge (the market square),
   Chair Eileen (the street) and, since 21.12.2026, the end boss of your district (Hafenost, Stadtalt, Hofamstadt, Berggalgen, Weinburging; either side's boss counts). LODGE_DRAW of the six lodgers of that map apply, you pick one, the others move away.
   e = bonus while you fight on that map's areas (zone), g = bonus that holds everywhere (morna: cheaper at Morna, fxp: fishing XP).
   The pick lives in st.lodg.pick[zone] and is meant to survive the prestige "new journey" (V5) ---------- */
const LODGE_DRAW=3;
const LODGE_MAP:{z:string,boss:string[],n:string,flat:string}[]=[
 {z:'block',boss:['bunker'],n:'The block',flat:'The flat next to the bins on the ground floor is free again. Mrs Birzer has put a card in the window: “Room to let. Quiet tenants only. No questions.”'},
 {z:'square',boss:['toilet'],n:'Market square',flat:'The flat above the kebab shop on the square stands empty. Mrs Birzer bought it last week “as an investment” and wants it let by Friday.'},
 {z:'street',boss:['roof'],n:'The street',flat:'A bedsit on the street opposite Sunny Days is free. Mrs Birzer calls it a “compact city apartment”. It has a window, mostly.'},
 {z:'hafenost',boss:REGIONS.hafenost.boss||[],n:'Hafenost',flat:'The harbour master’s old hut at the end of the pier is empty now. Mrs Birzer had a bed put in and calls it a “waterside loft”. The foghorn is included in the rent.'},
 {z:'stadtalt',boss:REGIONS.stadtalt.boss||[],n:'Stadtalt',flat:'An attic room behind the cathedral is free, for the first time without a key box on the door. Mrs Birzer calls it “medieval charm”. She means the heating.'},
 {z:'hofamstadt',boss:REGIONS.hofamstadt.boss||[],n:'Hofamstadt',flat:'The bridge keeper’s hut by the old bridge is free and almost dry. Mrs Birzer calls it a “riverside apartment”. Twice a year the river calls it that too.'},
 {z:'berggalgen',boss:REGIONS.berggalgen.boss||[],n:'Berggalgen',flat:'A room in the student dorms is free: twelve square metres, one window, one hook. Mrs Birzer calls it a “micro-apartment” and counts the hook as storage. Four hundred students are on the waiting list. She prefers somebody with an income.'},
 {z:'weinburging',boss:REGIONS.weinburging.boss||[],n:'Weinburging',flat:'Show home number one is no longer a show home. Mrs Birzer lets it “fully furnished”: the fruit is plastic, the books are painted on, and the family in the window comes down for a small fee. The water is connected now. On weekdays.'}];
const LODGERS:Dict<{z:string,n:string,d:string,e?:Dict,g?:Dict}>={
 guenther:{z:'block',n:'Günther Untermiete',d:'Has lived in the storage room “temporarily” since 1987. Knows which tenants still owe Mrs Birzer.',e:{mc:.1}},
 waltraud:{z:'block',n:'Sister Waltraud',d:'A night nurse who never sleeps and hears everything. Leaves plasters on your doormat.',e:{regenI:.15}},
 kevin:{z:'block',n:'Kevin Krawallski',d:'A drummer who practises at midnight. The whole block is tired, the vermin most of all.',e:{eslow:.05}},
 brigitte:{z:'block',n:'Brigitte Besenstiel',d:'A retired caretaker who knows every corner of the block, and what is hidden in it.',e:{matx:.15}},
 uwe:{z:'block',n:'Uwe Umzugskarton',d:'Has been unpacking for three years. Things keep falling out of his boxes, some of them useful.',e:{loot:.08}},
 poelzl:{z:'block',n:'Mrs Pölzl-Ruhe',d:'Pins notes about the house rules in the stairwell. Even the rats wipe their feet now.',e:{defP:.05}},
 lars:{z:'square',n:'Lars Latte',d:'A barista with a start-up idea. Pays his rent in flat whites, which is fine by you.',e:{aspd:.08}},
 fredi:{z:'square',n:'Haggling Fredi',d:'Used to sell used cars. Now he sells nothing, but he still gets a discount everywhere.',g:{morna:.08}},
 hildegard:{z:'square',n:'Aunt Hildegard Hörensagen',d:'Always hears everything first. Tells you where the rare ones hang out.',e:{rare:.25}},
 bodo:{z:'square',n:'Bodo Bizeps',d:'A fitness influencer with 41 followers. Spots you on every swing.',e:{dmgP:.06}},
 renate:{z:'square',n:'Renate Rabattmarke',d:'Collects loyalty points for everything, including your coins.',e:{mc:.1}},
 juergen:{z:'square',n:'Jürgen Wurmdose',d:'A hobby angler who swears the fountain is full of carp. Shares his worms.',g:{fxp:.1}},
 jasmin:{z:'street',n:'Jasmin Frühsport',d:'Goes jogging every morning at five and takes you along whether you like it or not.',e:{evaP:.08}},
 detlef:{z:'street',n:'Detlef Dashcam',d:'Films everything, including the weather. Points out every weak spot on replay.',e:{crit:.05}},
 marianne:{z:'street',n:'Marianne Vorratsdose',d:'Cooks for the whole street and freezes the rest. Your lunch bag is never empty.',e:{feed:.15}},
 klausdieter:{z:'street',n:'Klaus-Dieter Kleingarten',d:'Chairman of the allotment club, trims hedges with a ruler. Teaches you discipline.',e:{xp:.1}},
 gisela:{z:'street',n:'Gisela Gardine',d:'Sees everything from behind her net curtain, including where things get dropped.',e:{loot:.1}},
 gernot:{z:'street',n:'Gernot Gartenzwerg',d:'Collects garden gnomes and aims his slingshot at pigeons. Gives you tips on aiming.',e:{accP:.08}},
 /* Hafenost and Stadtalt (21.12.2026): the flat of a finished district, same size of bonus as on the first three maps */
 ruediger:{z:'hafenost',n:'Rüdiger Rampe',d:'Reverses forklifts for a living and for fun. Shows you how to put some weight behind it.',e:{dmgP:.06}},
 hinnerk:{z:'hafenost',n:'Captain Hinnerk Ebbe',d:'Forty years at sea, he says. The barge never left the river. Has a tonic for everything.',e:{regenI:.15}},
 petra:{z:'hafenost',n:'Petra Palette',d:'Builds all her furniture out of pallets, and since last week your chest plate too.',e:{defP:.05}},
 nico:{z:'hafenost',n:'Nico Nachtzuschlag',d:'Has never worked a day in his life, only nights. Knows every bonus on the payslip.',e:{mc:.1}},
 baerbel:{z:'hafenost',n:'Bärbel Frachtbrief',d:'Knows every delivery note by heart, including the ones for parcels that “never arrived”.',e:{loot:.1}},
 mareike:{z:'hafenost',n:'Mareike Möwenschreck',d:'Defends her lunch against the gulls with a rubber band. She has not missed since spring.',e:{accP:.08}},
 gerlinde:{z:'stadtalt',n:'Gerlinde Gruppenrabatt',d:'Leads guided tours walking backwards and has never bumped into anything. Teaches you how.',e:{evaP:.08}},
 rosi:{z:'stadtalt',n:'Rosi Rollkoffer',d:'Came for a weekend in 2009. Crosses the cobblestones with two suitcases faster than the bus.',e:{aspd:.08}},
 traugott:{z:'stadtalt',n:'Dr Traugott Fußnote',d:'Is writing the complete history of the old town. After nine volumes he has reached 1150.',e:{xp:.1}},
 mechthild:{z:'stadtalt',n:'Mechthild Mittagsruhe',d:'Insists on quiet from noon to three. Even the foes have started to lower their voices.',e:{eslow:.05}},
 valentin:{z:'stadtalt',n:'Valentin Vorkaufsrecht',d:'Buys things shortly before others want them. Lets you have the coins, he only likes the paperwork.',e:{mc:.1}},
 ottilie:{z:'stadtalt',n:'Ottilie Orgelpfeife',d:'Practises the cathedral organ at full volume. Everyone flinches on the same beat, which helps.',e:{crit:.05}},
 /* Hofamstadt (R3 part 13, 22.12.2026) */
 kunibert:{z:'hofamstadt',n:'Kunibert Kahn',d:'Has pushed a flat boat up the river with a pole all his life. Shows you where to push.',e:{dmgP:.06}},
 walburga:{z:'hofamstadt',n:'Walburga Wechselbad',d:'Swims in the river every morning, ice or no ice. Says a cold shock closes any wound.',e:{regenI:.15}},
 otto:{z:'hofamstadt',n:'Otto Obergärig',d:'Brews in the bathtub and cooks with what is left over. Your lunch has never been so filling.',e:{feed:.15}},
 schorsch:{z:'hofamstadt',n:'Schorsch Schleuse',d:'A lock keeper. Nothing gets past him quickly, and he sees no reason to make an exception for foes.',e:{eslow:.05}},
 traudl:{z:'hofamstadt',n:'Traudl Treibgut',d:'Pulls everything out of the river, dries it on the line and asks whether it is yours.',e:{loot:.1}},
 wiebke:{z:'hofamstadt',n:'Wiebke Wasserstand',d:'Reads the river gauge at six every morning and writes down every odd thing that drifts past.',e:{rare:.25}},
 /* Berggalgen (R4 part 13, 22.12.2026) */
 ludger:{z:'berggalgen',n:'Ludger Langzeitstudium',d:'Is in his 43rd term and has taken every course on the hill at least once. Passes on the useful bits.',e:{xp:.1}},
 klara:{z:'berggalgen',n:'Klara Klausurenphase',d:'Has three exams on Monday and a kettle full of coffee. Whatever she does, she does it at double speed.',e:{aspd:.08}},
 pia:{z:'berggalgen',n:'Pia Pipette',d:'Can put one drop on a pinhead from across the room. Says hitting a foe is the same, only louder.',e:{accP:.08}},
 bruno:{z:'berggalgen',n:'Bruno Bafög',d:'Fills in forms for student money, his own and everybody else’s. Finds a box you forgot to tick.',e:{mc:.1}},
 hartmut:{z:'berggalgen',n:'Hartmut Helmpflicht',d:'Cycles down the hill every morning without brakes, but never without padding. Lends you some.',e:{defP:.05}},
 sabine:{z:'berggalgen',n:'Sabine Sperrmüll',d:'Furnishes whole flats with what students leave on the kerb in July. Has an eye for things that fall off.',e:{loot:.1}},
 /* Weinburging (R5 part 13, 22.12.2026) */
 carsten:{z:'weinburging',n:'Carsten Carport',d:'Owns every power tool there is and uses all of them on Saturday at eight. Shows you how to hit a nail once.',e:{dmgP:.06}},
 lena:{z:'weinburging',n:'Lena Lastenrad',d:'Gets three children, two crates of water and a dog between the bollards without braking. Teaches you to find the gap.',e:{evaP:.08}},
 gudrun:{z:'weinburging',n:'Gudrun Grillzange',d:'Barbecues from March to November, in any weather, always for twelve. She lives alone. You eat for eleven.',e:{feed:.15}},
 sieglinde:{z:'weinburging',n:'Sieglinde Sichtschutz',d:'Has put up privacy screens for the whole estate, and knows the one gap in each of them. Foes have a gap too.',e:{crit:.05}},
 rainer:{z:'weinburging',n:'Rainer Rasenkante',d:'Trims the edge of the lawn with nail scissors. From down there he sees everything that does not belong.',e:{rare:.25}},
 werner:{z:'weinburging',n:'Werner Wertstoffhof',d:'Drives to the recycling yard with a full trailer every Friday and comes back with a fuller one.',e:{matx:.15}}};
const lodgSt=()=>st.lodg||(st.lodg={pick:{},offer:{}});
const lodgeOpen=M=>M.boss.some(b=>st.flags['boss_'+b]);
/* a boss win that frees a flat nobody has moved into yet (the note after the fight) */
const lodgeFreedBy=(aid:string)=>LODGE_MAP.some(M=>M.boss.includes(aid)&&!(lodgSt().pick||{})[M.z]);
/* the offer is drawn once, the first time it is needed, and then kept, so reloading does not redraw it */
function lodgeOffer(z){const L=lodgSt();L.offer=L.offer||{};if(!L.offer[z]){const pool=Object.keys(LODGERS).filter(id=>LODGERS[id].z===z),o=[];while(o.length<LODGE_DRAW&&pool.length)o.push(pool.splice(fl(R()*pool.length),1)[0]);L.offer[z]=o}return L.offer[z]}
const lodgePending=()=>LODGE_MAP.filter(M=>lodgeOpen(M)&&!(lodgSt().pick||{})[M.z]);
const lodgers=()=>Object.values(lodgSt().pick||{}).filter(id=>LODGERS[id as string]) as string[];
/* combat bonus of the lodger whose map you are fighting on (stats() adds it; SC resets when a fight starts) */
function lodgeE(){const z=zoneOf(st.area);for(const id of lodgers())if(LODGERS[id].z===z&&LODGERS[id].e)return LODGERS[id].e;return null}
const lodgeG=k=>lodgers().reduce((s,id)=>s+((LODGERS[id].g||{})[k]||0),0);
const lodgeFx=id=>{const P=LODGERS[id],M=LODGE_MAP.find(m=>m.z===P.z),L=P.e?effL(P.e).map(s=>`${s} in ${M?M.n.replace(/^The /,'the ').replace(/^Market/,'the market'):''}`):[];
 if(P.g&&P.g.morna)L.push(`Everything at Morna ${pct(P.g.morna)} cheaper`);if(P.g&&P.g.fxp)L.push(EFF.fxp(P.g.fxp));return L};
function lodgePick(z,id){const L=lodgSt();if(!LODGE_MAP.some(M=>M.z===z&&lodgeOpen(M))||(L.pick=L.pick||{})[z]||!lodgeOffer(z).includes(id))return false;L.pick[z]=id;SC=null;dirty=true;
 note(`${LODGERS[id].n} moves in. The others take their boxes somewhere else.`,'good');return true}
