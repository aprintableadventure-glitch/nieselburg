/* ---------- W2 (18.12.2026): visible change and the local paper. After every boss and every decision (lodger, region, side) the map
   changes where you can see it, and the next morning Gazette runs an article about it, so cleaning up feels like it really happens.
   CLEANUP: drawn on the V1/V2 maps (640×440 map units). at = condition (paperAt), pre:1 = drawn only BEFORE it is true (the mess),
   otherwise only after (paint, flowers, lights, the new lodger at the window). Shapes: tag (graffiti), bag (rubbish bag), paint (fresh
   paint patch), sign (small board with text), tub (flower tub), drop (pigeon droppings), win (the zone's lodger at a lit window), hut (a hut on a post: the harbour master's on the pier, the bridge keeper's by the old bridge), box (window box), flag (faction flag with a word on it), lights (red crane light).
   FOLK: extra people on the map layer (mapLife), same at/pre rule; FOLK_GONE: people who leave once at is true.
   PAPER: one article per step. The next morning Gazette prints the first one that is due and not printed yet as its headline (st.paper.done);
   saves from before W2 count everything that already happened as printed, so they do not get a pile of old news ---------- */
type CleanShape=(string|number)[];
const CLEANUP:{z:string,at:string,pre?:number,d:CleanShape[]}[]=[
 /* the block: Big Red's gang tags the club wall and leaves rubbish by the bins; after the bunker the wall is painted over, with her name on it */
 {z:'block',at:'boss:bunker',pre:1,d:[['tag',150,52,'RED GANG','#d0473f',-6],['bag',214,206],['bag',204,216],['bag',224,218]]},
 {z:'block',at:'boss:bunker',d:[['paint',102,26,100,24],['sign',104,30,96,14,'B. BIRZER PROPERTIES','#f2c14e','#1f3a7a'],['tub',214,212]]},
 {z:'block',at:'lodge:block',d:[['win',272,236]]},
 /* the market square: Saint Pidge's flock covers it; after the toilet: clean paving and flower tubs the council paid for */
 {z:'square',at:'boss:toilet',pre:1,d:[['drop',170,170],['drop',196,214],['drop',158,262],['drop',214,320],['drop',382,176],['drop',440,214],['drop',452,300],['drop',360,330],['drop',204,70],['drop',262,72],['drop',250,166],['drop',400,262]]},
 {z:'square',at:'boss:toilet',d:[['tub',160,168],['tub',160,322],['sign',114,344,96,12,'DONATED BY B. BIRZER','#f2c14e','#1f3a7a']]},
 /* after Big Gaz the bus shelter gets an advert before it gets a timetable */
 {z:'square',at:'boss:busstop',d:[['sign',190,46,64,14,'LUXURY LIVING','#f2c14e','#c8323b']]},
 {z:'square',at:'lodge:square',d:[['win',426,396]]},
 /* the street: the residents' committee locks Sunny Days; after Chair Eileen the door is open and the windows get flower boxes */
 {z:'street',at:'boss:roof',pre:1,d:[['sign',300,392,64,12,'NO VISITORS','#f4efe6','#c8323b'],['tag',536,372,'KEEP OUT','#c8323b',-4]]},
 {z:'street',at:'boss:roof',d:[['box',100,270],['box',260,270],['box',420,270],['box',180,350],['box',500,350],['sign',290,392,84,12,'VISITORS WELCOME','#5fb86c','#0b110e']]},
 {z:'street',at:'lodge:street',d:[['win',14,22]]},
 /* W2 part 2, Hafenost: the dispute is sprayed on the containers until the region is cleaned up; your side's flags go up on its buildings
    once you join; after the end boss the cranes get their lights back and Mrs Birzer's harbour sign goes up on the quay wall */
 {z:'hafenost',at:'clear',pre:1,d:[['tag',250,226,'NO 12-HOUR SHIFTS','#f4efe6',-3]]},
 {z:'hafenost',at:'fac:union',d:[['flag',226,140,'#c8323b','#f4efe6','UNION'],['flag',96,42,'#c8323b','#f4efe6','UNION']]},
 {z:'hafenost',at:'fac:mgmt',d:[['flag',600,70,'#3b6fd1','#9fd3ff','SYNERGY'],['flag',548,42,'#3b6fd1','#9fd3ff','SYNERGY']]},
 {z:'stadtalt',at:'fac:heritage',d:[['flag',150,112,'#2e7a3e','#f4efe6','LISTED'],['flag',362,36,'#2e7a3e','#f4efe6','LISTED']]}, /* R2 part 4 */
 {z:'stadtalt',at:'fac:syndicate',d:[['flag',562,276,'#8a5aa8','#f4efe6','5 STARS'],['flag',588,166,'#8a5aa8','#f4efe6','5 STARS']]},
 {z:'hofamstadt',at:'fac:regulars',d:[['flag',102,96,'#c49a22','#1b1b22','CHEERS'],['flag',332,58,'#c49a22','#1b1b22','CHEERS']]}, /* R3 part 4 */
 {z:'hofamstadt',at:'fac:lofts',d:[['flag',572,204,'#2db3a6','#1b1b22','QUIET'],['flag',588,54,'#2db3a6','#1b1b22','QUIET']]},
 {z:'berggalgen',at:'fac:collective',d:[['flag',128,100,'#cc6526','#1b1b22','OCCUPIED'],['flag',304,62,'#cc6526','#1b1b22','OCCUPIED']]}, /* R4 part 4 */
 {z:'berggalgen',at:'fac:labadmin',d:[['flag',552,114,'#6fa0f0','#1b1b22','FUNDED'],['flag',602,206,'#6fa0f0','#1b1b22','FUNDED']]},
 {z:'weinburging',at:'fac:residents',d:[['flag',58,84,'#94d26a','#1b1b22','TIDY'],['flag',344,336,'#94d26a','#1b1b22','TIDY']]}, /* R5 part 4 */
 {z:'weinburging',at:'fac:developers',d:[['flag',408,46,'#f2c14e','#1b1b22','PHASE 3'],['flag',601,132,'#f2c14e','#1b1b22','PHASE 3']]},
 {z:'hafenost',at:'clear',d:[['lights',56,36],['lights',146,36],['lights',510,36],['lights',596,36],['sign',404,6,142,14,'B. BIRZER HARBOUR HOLDINGS','#f2c14e','#1f3a7a']]},
 {z:'hafenost',at:'lodge:hafenost',d:[['hut',317,24],['win',324,28]]},
 {z:'stadtalt',at:'clear',d:[['sign',250,6,142,14,'B. BIRZER HISTORIC HOMES','#f2c14e','#1f3a7a']]},
 {z:'stadtalt',at:'lodge:stadtalt',d:[['win',444,242]]},
 {z:'hofamstadt',at:'clear',d:[['sign',226,6,142,14,'B. BIRZER RIVERSIDE LIVING','#f2c14e','#1f3a7a']]}, /* R3 part 13 */
 {z:'hofamstadt',at:'lodge:hofamstadt',d:[['hut',192,342],['win',199,346]]},
 {z:'berggalgen',at:'clear',d:[['sign',226,4,142,14,'B. BIRZER ACADEMIC LIVING','#f2c14e','#1f3a7a']]}, /* R4 part 13 */
 {z:'berggalgen',at:'lodge:berggalgen',d:[['win',122,202]]},
 {z:'weinburging',at:'clear',d:[['sign',226,4,142,14,'B. BIRZER GARDEN LIVING','#f2c14e','#1f3a7a']]}, /* R5 part 13 */
 {z:'weinburging',at:'lodge:weinburging',d:[['win',452,52]]}];
/* people who turn up once a place is cleaned up (sprite, x, y, size, animation class), and the Bench Council, which leaves the shelter after Big Gaz */
const FOLK:{z:string,at:string,f:(string|number)[]}[]=[
 {z:'block',at:'boss:bunker',f:['cat',312,180,24,'sway']},
 {z:'square',at:'boss:toilet',f:['toddler',226,276,24,'hop']},
 {z:'square',at:'boss:busstop',f:['customer',200,82,28,'']},
 {z:'street',at:'boss:roof',f:['visitor',360,392,26,'sway']}];
const FOLK_GONE:Dict<string>={lad:'boss:busstop',smoker:'boss:busstop'};
/* is a step done? boss:<area> = its boss beaten, lodge:<zone> = a lodger moved in, region = you rode a line, fac:<side> = you joined that side, clear = your region's end boss is beaten */
function paperAt(k:string){const [t,v]=k.split(':');
 if(t==='boss')return !!st.flags['boss_'+v];if(t==='lodge')return !!(lodgSt().pick||{})[v];if(t==='region')return !!regionOf();if(t==='fac')return facOf()===v;if(t==='clear')return regionCleared();return false}
const cleanOn=(c:{at:string,pre?:number})=>c.pre?!paperAt(c.at):paperAt(c.at);
/* the lodger of a zone, for the window and the articles */
const lodgerIn=z=>{const id=(lodgSt().pick||{})[z];return id&&LODGERS[id]?LODGERS[id]:null};
function cleanShape(z:string,s:CleanShape){const [k,x,y]=s as [string,number,number];
 switch(k){
  case'tag':return `<text x="${x}" y="${y}" text-anchor="middle" fill="${s[4]}" font-size="13" font-family="Rubik,sans-serif" font-weight="700" font-style="italic" opacity=".85" transform="rotate(${s[5]||0} ${x} ${y})">${esc(s[3] as string)}</text>`;
  case'bag':return `<rect x="${x-6}" y="${y-6}" width="12" height="10" fill="#1b1f24" stroke="#0b110e" stroke-width="1"/><rect x="${x-2}" y="${y-9}" width="4" height="3" fill="#2a3038"/><rect x="${x-4}" y="${y-4}" width="3" height="2" fill="#3a434d"/>`;
  case'paint':return `<rect x="${x}" y="${y}" width="${s[3]}" height="${s[4]}" fill="#6f7d8c" opacity=".55"/>`;
  case'sign':{const w=s[3] as number,h=s[4] as number;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${s[6]}" stroke="#0b110e" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2+3}" text-anchor="middle" fill="${s[7]}" font-size="${h<=12?7:8}" font-family="Rubik,sans-serif" font-weight="700">${esc(s[5] as string)}</text>`}
  case'tub':return `<rect x="${x-8}" y="${y}" width="16" height="7" fill="#7a5230" stroke="#0b110e" stroke-width="1"/><rect x="${x-7}" y="${y-5}" width="14" height="5" fill="#3f7d3a"/><rect x="${x-5}" y="${y-7}" width="3" height="3" fill="#e5484d"/><rect x="${x+1}" y="${y-8}" width="3" height="3" fill="#f2c14e"/><rect x="${x+4}" y="${y-5}" width="2" height="2" fill="#e9e3f8"/>`;
  case'drop':return `<rect x="${x}" y="${y}" width="3" height="3" fill="#e9ecef" opacity=".8"/><rect x="${x+6}" y="${y+4}" width="2" height="2" fill="#e9ecef" opacity=".7"/><rect x="${x-5}" y="${y+6}" width="2" height="2" fill="#e9ecef" opacity=".6"/>`;
  case'box':return `<rect x="${x}" y="${y}" width="16" height="4" fill="#7a5230"/><rect x="${x+1}" y="${y-3}" width="14" height="3" fill="#3f7d3a"/><rect x="${x+3}" y="${y-5}" width="2" height="2" fill="#e5484d"/><rect x="${x+10}" y="${y-5}" width="2" height="2" fill="#f2c14e"/>`;
  case'flag':return `<rect x="${x}" y="${y}" width="2" height="34" fill="#9aa3ad" stroke="#0b110e" stroke-width=".5"/><rect x="${x+2}" y="${y}" width="34" height="14" fill="${s[3]}" stroke="#0b110e" stroke-width="1.5"/><text x="${x+19}" y="${y+10}" text-anchor="middle" fill="${s[4]}" font-size="${(s[5] as string).length>5?6:8}" font-family="Rubik,sans-serif" font-weight="700">${esc(s[5] as string)}</text>`;
  case'lights':return `<rect class="clight" x="${x-3}" y="${y-3}" width="6" height="6" fill="#e5484d" stroke="#0b110e" stroke-width="1"/><circle cx="${x}" cy="${y}" r="7" fill="#e5484d" opacity=".25"/>`;
  case'hut':return `<rect x="${x+10}" y="${y+28}" width="10" height="28" fill="#8a6142" stroke="#0b110e" stroke-width="1"/><rect x="${x}" y="${y}" width="30" height="28" fill="#d7ded9" stroke="#0b110e" stroke-width="2"/><rect x="${x-3}" y="${y-4}" width="36" height="6" fill="#c8323b" stroke="#0b110e" stroke-width="1"/>`;
  case'win':{const P=lodgerIn(z);if(!P)return '';const nm=P.n.split(' ').slice(0,/^(Mrs|Aunt|Sister|Haggling|Captain|Dr) /.test(P.n)?2:1).join(' ');
   return `<rect x="${x}" y="${y}" width="16" height="20" fill="#f2c14e" stroke="#0b110e" stroke-width="2"/><rect x="${x+5}" y="${y+6}" width="6" height="5" fill="#3a2a1a"/><rect x="${x+4}" y="${y+11}" width="8" height="9" fill="#3a2a1a"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#fff1b0"/><text x="${x+8}" y="${y+31}" text-anchor="middle" fill="#f2c14e" font-size="9" font-family="Rubik,sans-serif" font-weight="600" stroke="#0b110e" stroke-width="3" paint-order="stroke">${esc(nm)}</text>`}}
 return ''}
/* Mrs Birzer buys what you clean up: a small SOLD board next to every boss you have beaten, on every map */
function soldBoards(Z){return AREAS.filter(A=>A.boss&&zoneOf(A.id)===Z&&st.flags['boss_'+A.id]&&A.x!=null).map(A=>{const x=Math.min(608,A.x+30),y=Math.max(4,A.y-20);
 return `<g class="sold"><rect x="${x+13}" y="${y+12}" width="2" height="10" fill="#5b3d22"/><rect x="${x}" y="${y}" width="28" height="13" fill="#f4efe6" stroke="#c8323b" stroke-width="2"/><text x="${x+14}" y="${y+10}" text-anchor="middle" fill="#c8323b" font-size="8" font-family="Rubik,sans-serif" font-weight="700">SOLD</text></g>`}).join('')}
function cleanDecor(Z){return CLEANUP.filter(c=>c.z===Z&&cleanOn(c)).map(c=>c.d.map(s=>cleanShape(Z,s)).join('')).join('')+soldBoards(Z)}
const cleanFolk=(Z,fig)=>FOLK.filter(c=>c.z===Z&&paperAt(c.at)).map(c=>fig(...c.f)).join('');
const folkHere=k=>!FOLK_GONE[k]||!paperAt(FOLK_GONE[k]);
/* the morning paper: head, sub-line and a short article (t). Functions get the lodger, line or side of that step */
const PAPER:{id:string,at:string,head:()=>string,sub:()=>string,t:()=>string}[]=[
 {id:'bunker',at:'boss:bunker',head:()=>'Cat gang leaves Kumpfmühler Base. Landlady: “Property values purr”',sub:()=>'Club wall painted over the same afternoon, with a plaque',
  t:()=>'The gang that ran the cellar for years is gone, and the courtyard has a cat in it that just sits there. Mrs Birzer had the club wall painted the same day and her company name put up where the graffiti was. Asked who did the work, she said: “Staff.”'},
 {id:'lodge_block',at:'lodge:block',head:()=>`New tenant on the ground floor: ${lodgerIn('block')?.n||'a stranger'}`,sub:()=>'Mrs Birzer: “Quiet, solvent, no questions. Two out of three.”',
  t:()=>`The flat by the bins has a light on again. ${lodgerIn('block')?.d||''} The landlady describes the rent as “fair, for the location”. The location is next to the bins.`},
 {id:'toilet',at:'boss:toilet',head:()=>'Market square pigeon-free for the first time since records began',sub:()=>'Flower tubs appear overnight. The council gets the invoice',
  t:()=>'Saint Pidge has left the public toilet and the paving is grey again instead of white. Two flower tubs went up the next morning with a sign naming Mrs Birzer as the donor. The council says it is “looking into who ordered them”.'},
 {id:'lodge_square',at:'lodge:square',head:()=>`${lodgerIn('square')?.n||'Somebody'} moves in above the kebab shop`,sub:()=>'Rent “competitive”, says Mrs Birzer, who set it',
  t:()=>`A light in the window over the square, and a new name on the bell. ${lodgerIn('square')?.d||''} Mrs Birzer bought the flat last week “as an investment” and is pleased it paid off by Friday.`},
 {id:'roof',at:'boss:roof',head:()=>'Sunny Days Home opens its doors again',sub:()=>'Residents wave from the balconies. Mrs Birzer waves back and measures the windows',
  t:()=>'The “No visitors” sign is gone and there are flower boxes on the balconies. Chair Eileen is said to be “resting”. Mrs Birzer was seen in the car park with a tape measure and a man from the bank.'},
 {id:'lodge_street',at:'lodge:street',head:()=>`Bedsit on the street let to ${lodgerIn('street')?.n||'a new tenant'}`,sub:()=>'“Compact city apartment” has a window, our reporter confirms',
  t:()=>`${lodgerIn('street')?.d||''} Mrs Birzer calls the bedsit a “compact city apartment”. Our reporter measured it with his arms out.`},
 {id:'busstop',at:'boss:busstop',head:()=>'New bus shelter on the square. The advert went up before the timetable',sub:()=>'The Bench Council moves its meetings to the bench outside Morna',
  t:()=>'Big Gaz is gone and the shelter is just a shelter again. The first thing glued to the new glass was a poster: LUXURY LIVING, B. BIRZER PROPERTIES. The bus still comes when it likes.'},
 {id:'region',at:'region',head:()=>{const r=REGIONS[regionOf()];return r?`Local caretaker seen boarding the ${r.line} to ${r.n}`:'Local caretaker takes the bus'},sub:()=>{const r=REGIONS[regionOf()];return r?`Mrs Birzer “exploring opportunities” in ${r.n}`:'Mrs Birzer “exploring opportunities”'},
  t:()=>{const r=REGIONS[regionOf()];return r?`${r.plan} The monthly ticket is in her name, and so, our reporter suspects, will be a lot of ${r.n} soon.`:''}},
 {id:'fac_union',at:'fac:union',head:()=>'Kumpfmühl caretaker sides with the night shift in harbour dispute',sub:()=>'Management issues a statement in four colours',
  t:()=>'Since the synergy coach lost his fight, the caretaker drinks the union’s tea. Shop Steward Brunhilde calls him “a lad who turns up”. Mrs Birzer has no view on the dispute, only on the quay.'},
 {id:'fac_mgmt',at:'fac:mgmt',head:()=>'Kumpfmühl caretaker joins management in harbour dispute',sub:()=>'Union calls it “a lanyard with legs”',
  t:()=>'Since the shop steward lost her fight, the caretaker has a visitor badge for the glass office. Synergy Coach Kevin calls him “a high-potential resource”. Mrs Birzer has no view on the dispute, only on the quay.'},
 /* R2 Stadtalt part 4: whose side the caretaker took in the old town */
 {id:'fac_heritage',at:'fac:heritage',head:()=>'Kumpfmühl caretaker joins Heritage Society in old town row',sub:()=>'Holiday Let Syndicate gives him “one star, would not host again”',
  t:()=>'Since the superhost lost his fight, the caretaker has a laminated membership card and a seat at the Tuesday meeting. Chairwoman Adelheid calls him “not entirely hopeless”. Mrs Birzer has no view on the row, only on the market hall.'},
 {id:'fac_syndicate',at:'fac:syndicate',head:()=>'Kumpfmühl caretaker co-hosts for Holiday Let Syndicate',sub:()=>'Heritage Society: “We have written to the council”',
  t:()=>'Since the chairwoman lost her fight, the caretaker has a key-box code for half the old town. Superhost Jonas calls him “a total asset, bro”. Mrs Birzer has no view on the row, only on the bridge tower.'},
 /* R3 Hofamstadt part 4: whose side the caretaker took on the riverbank */
 {id:'fac_regulars',at:'fac:regulars',head:()=>'Kumpfmühl caretaker gets a chair at the end table',sub:()=>'First new regular since 1974. Riverside Lofts “saddened by the volume”',
  t:()=>'Since the loft curator lost her fight, the caretaker drinks with the Pub Regulars. Head Regular Xaver calls him “a good listener, so far”. Mrs Birzer has no view on the noise, only on the balconies.'},
 {id:'fac_lofts',at:'fac:lofts',head:()=>'Kumpfmühl caretaker joins Riverside Lofts in noise dispute',sub:()=>'Pub Regulars reply with a song. It has eleven verses',
  t:()=>'Since the head regular lost his fight, the caretaker has a chip for the front door of Phase One. Loft Curator Clarissa calls him “a very authentic addition”. Mrs Birzer has no view on the noise, only on the button shop.'},
 /* R4 Berggalgen part 4: whose side the caretaker took on the hill */
 {id:'fac_collective',at:'fac:collective',head:()=>'Kumpfmühl caretaker voted into Student Collective, two abstentions',sub:()=>'Meeting ends after three hours. Next item: when to meet',
  t:()=>'Since the professor lost her fight, the caretaker has half a shelf in the shared kitchen. Floor Speaker Malte calls him “a comrade, provisionally”. Mrs Birzer has no view on tuition, only on the number of hooks per room.'},
 {id:'fac_labadmin',at:'fac:labadmin',head:()=>'Kumpfmühl caretaker joins university laboratory as “Sample 1”',sub:()=>'Students call it a sell-out. The meeting to confirm this has been postponed',
  t:()=>'Since the floor speaker lost his fight, the caretaker wears a white coat on the campus hill. Professor Edeltraud calls him “statistically significant”. Mrs Birzer has no view on science, only on the bicycle cellar.'},
 /* R5 Weinburging part 4: whose side the caretaker took on the new estate */
 {id:'fac_residents',at:'fac:residents',head:()=>'Kumpfmühl caretaker admitted to Residents’ Association, eleven hedges to nil',sub:()=>'Newcomer owns no house, no hedge and no car. “Exemplary”, says the warden',
  t:()=>'Since the sales director lost his fight, the caretaker has a parking space in Hedge Close and a folding rule. Hedge Warden Roswitha calls him “the right height, on the whole”. Mrs Birzer has no view on hedges, only on what could be let behind them.'},
 {id:'fac_developers',at:'fac:developers',head:()=>'Kumpfmühl caretaker named site manager in Weinburging, site to follow',sub:()=>'Residents’ Association speaks of betrayal, between three and six',
  t:()=>'Since the hedge warden lost her fight, the caretaker wears a very clean helmet. Sales Director Torsten calls him “a premium feature at no extra cost, for now”. Mrs Birzer has no view on architecture, only on the playground.'},
 /* 21.12.2026: the flat of a finished district is let */
 {id:'lodge_hafenost',at:'lodge:hafenost',head:()=>`Harbour master’s hut let to ${lodgerIn('hafenost')?.n||'a new tenant'}`,sub:()=>'“Waterside loft”, says Mrs Birzer. “Foghorn”, says the tenancy agreement',
  t:()=>`There is a light on at the end of the pier again, and curtains where the tide tables used to hang. ${lodgerIn('hafenost')?.d||''} The foghorn sounds at five. Mrs Birzer lists it as an alarm clock.`},
 {id:'lodge_stadtalt',at:'lodge:stadtalt',head:()=>`Somebody lives in Stadtalt: ${lodgerIn('stadtalt')?.n||'a new tenant'} moves in for good`,sub:()=>'First tenant behind the cathedral in years to stay longer than two nights',
  t:()=>`Neighbours brought bread and salt and then asked for the wifi password, out of habit. ${lodgerIn('stadtalt')?.d||''} Mrs Birzer calls the attic “medieval charm”. The rent is from this century.`},
 {id:'lodge_hofamstadt',at:'lodge:hofamstadt',head:()=>`${lodgerIn('hofamstadt')?.n||'A new tenant'} moves in by the old bridge`,sub:()=>'“Riverside apartment”, says Mrs Birzer. The flood marks on the wall say more',
  t:()=>`The bridge keeper’s hut has a light on again. The boxes went on the top shelf first, on the neighbours’ advice. ${lodgerIn('hofamstadt')?.d||''} Mrs Birzer has put the floor in the contract as “occasionally waterfront”. The deposit includes a bucket.`},
 {id:'lodge_berggalgen',at:'lodge:berggalgen',head:()=>`${lodgerIn('berggalgen')?.n||'A new tenant'} gets the last room on the hill`,sub:()=>'“Micro-apartment”, says Mrs Birzer. The queue outside goes once round the canteen',
  t:()=>`Four hundred people came to the viewing, eleven at a time, because the twelfth has to stand in the corridor. ${lodgerIn('berggalgen')?.d||''} Mrs Birzer has kept the waiting list. She says it is the most valuable thing in the building.`},
 {id:'lodge_weinburging',at:'lodge:weinburging',head:()=>`First person ever to live in a show home: ${lodgerIn('weinburging')?.n||'a new tenant'}`,sub:()=>'“Fully furnished”, says Mrs Birzer. The fruit in the bowl is part of the deposit',
  t:()=>`Until last week the house was open from ten to six and nobody was allowed to sit down. ${lodgerIn('weinburging')?.d||''} Two couples have walked in since and asked what the tenant costs extra. Mrs Birzer has asked them to leave their number.`}];
const paperSt=()=>st.paper||(st.paper={done:[]});
const paperDue=()=>PAPER.filter(P=>paperAt(P.at)&&!paperSt().done.includes(P.id));
/* the next article: printed (and marked) when the morning Gazette shows; null when nothing new happened */
function paperNext(){const P=paperDue()[0];if(!P)return null;paperSt().done.push(P.id);return {head:P.head(),sub:P.sub(),t:P.t()}}
/* the last cuttings Sharon stuck on the fridge (Home tab), newest first */
const paperCuts=(n=3)=>paperSt().done.slice(-n).reverse().map(id=>PAPER.find(P=>P.id===id)).filter(P=>P&&paperAt(P.at));
/* ---------- W2 part 2 (18.12.2026): the fight stages change too, and Hafenost shows whose side you are on.
   STAGE_CLEAN: drawn over an area's stage background (200×72 pixels) by bgUrl, same at/pre rule as CLEANUP. a = area ids, or 'zone:<id>' for
   every area of a zone. Shapes in stage pixels: tag (spray scribble), bag (rubbish bag), plate (small board, two colours), tub (flower tub),
   drop (pigeon droppings), box (window box), poster (advert), flag (faction flag on a pole), bunting (a line of little flags), lamp (lit window) ---------- */
const BIRZER_C=['#f2c14e','#1f3a7a'],UNION_C=['#c8323b','#f4efe6'],MGMT_C=['#3b6fd1','#9fd3ff'];
const STAGE_CLEAN:{a:string[],at:string,pre?:number,d:(string|number)[][]}[]=[
 /* the block: Big Red's gang tags every wall and leaves bags lying about; after the bunker her company plate goes up and a flower tub appears */
 {a:['hall'],at:'boss:bunker',pre:1,d:[['tag',154,22,'#d0473f'],['bag',180,44],['bag',187,46]]},
 {a:['garden'],at:'boss:bunker',pre:1,d:[['tag',40,28,'#d0473f'],['bag',134,44]]},
 {a:['yard'],at:'boss:bunker',pre:1,d:[['tag',78,30,'#d0473f'],['tag',100,38,'#f2c14e'],['bag',158,46],['bag',152,48]]},
 {a:['cellar'],at:'boss:bunker',pre:1,d:[['tag',84,30,'#d0473f'],['bag',150,48],['bag',158,47]]},
 {a:['hall','yard','bunker'],at:'boss:bunker',d:[['plate',62,6,22,7,...BIRZER_C]]},
 {a:['cellar'],at:'boss:bunker',d:[['plate',78,6,22,7,...BIRZER_C]]},
 {a:['yard'],at:'boss:bunker',d:[['tub',112,44]]},
 {a:['garden'],at:'boss:bunker',d:[['tub',20,56],['tub',180,56]]},
 /* the market square: droppings everywhere until Saint Pidge is gone, then flower tubs; after Big Gaz the shelter gets its LUXURY LIVING advert */
 {a:['fountain','busstop','bottlebank','carpark','toilet'],at:'boss:toilet',pre:1,d:[['drop',30,54],['drop',70,62],['drop',122,52],['drop',168,60],['drop',96,66]]},
 {a:['fountain','busstop','bottlebank','carpark'],at:'boss:toilet',d:[['tub',12,44],['tub',188,44]]},
 {a:['busstop'],at:'boss:busstop',d:[['poster',52,16,16,12,'#f2c14e','#c8323b']]},
 /* the street: the home's residents' committee keeps visitors out; after Chair Eileen flower boxes on the windows and the door sign comes down */
 {a:['home0','home1','home2'],at:'boss:roof',pre:1,d:[['plate',58,3,26,7,'#f4efe6','#c8323b'],['tag',140,40,'#c8323b']]},
 {a:['home1'],at:'boss:roof',d:[['box',24,26],['box',94,26],['box',164,26]]},
 {a:['home0','home2'],at:'boss:roof',d:[['tub',186,44]]},
 {a:['roof'],at:'boss:roof',d:[['tub',30,40],['tub',170,40]]},
 /* Hafenost: your side's flag flies over the whole harbour once you have joined; after the region is cleaned up, bunting and her plate */
 {a:['zone:hafenost'],at:'fac:union',d:[['flag',4,2,...UNION_C]]},
 {a:['zone:hafenost'],at:'fac:mgmt',d:[['flag',4,2,...MGMT_C]]},
 {a:['zone:stadtalt'],at:'fac:heritage',d:[['flag',4,2,'#2e7a3e','#f4efe6']]},
 {a:['zone:stadtalt'],at:'fac:syndicate',d:[['flag',4,2,'#8a5aa8','#f4efe6']]},
 {a:['zone:hofamstadt'],at:'fac:regulars',d:[['flag',4,2,'#c49a22','#1b1b22']]},
 {a:['zone:hofamstadt'],at:'fac:lofts',d:[['flag',4,2,'#2db3a6','#1b1b22']]},
 {a:['zone:berggalgen'],at:'fac:collective',d:[['flag',4,2,'#cc6526','#1b1b22']]},
 {a:['zone:berggalgen'],at:'fac:labadmin',d:[['flag',4,2,'#6fa0f0','#1b1b22']]},
 {a:['zone:weinburging'],at:'fac:residents',d:[['flag',4,2,'#94d26a','#1b1b22']]},
 {a:['zone:weinburging'],at:'fac:developers',d:[['flag',4,2,'#f2c14e','#1b1b22']]},
 {a:['b_hill','b_canteen','b_party','b_plenary'],at:'fac:labadmin',d:[['lamp',150,10],['lamp',160,10]]}, /* R4 part 5: the Berggalgen rival grounds */
 {a:['b_clean','b_pit','b_library','b_grants'],at:'fac:collective',d:[['lamp',150,10],['lamp',160,10]]},
 {a:['w_play','w_room','w_watch','w_green'],at:'fac:developers',d:[['lamp',150,10],['lamp',160,10]]}, /* R5 part 5: the Weinburging rival grounds */
 {a:['w_plots','w_sign','w_roof','w_field'],at:'fac:residents',d:[['lamp',150,10],['lamp',160,10]]},
 {a:['zone:hafenost'],at:'clear',d:[['bunting',0,1,200],['plate',172,6,22,7,...BIRZER_C]]},
 /* the rival's ground: dark until you beat its boss, then the lights come back on (people are allowed in again) */
 {a:['h_coldstore','h_sort','h_depot','h_cloud','h_darkstore'],at:'fac:union',d:[['lamp',150,10],['lamp',160,10]]},
 {a:['h_picket','h_quay','h_ship','h_club','h_unionhall'],at:'fac:mgmt',d:[['lamp',150,10],['lamp',160,10]]},
 {a:['s_saltstore','s_tower','s_lodge','s_crypt'],at:'fac:syndicate',d:[['lamp',150,10],['lamp',160,10]]}, /* R2 part 5: the Stadtalt rival grounds */
 {a:['s_stag','s_laundry','s_backoffice','s_hq'],at:'fac:heritage',d:[['lamp',150,10],['lamp',160,10]]},
 {a:['o_boat','o_brew','o_plots','o_pump'],at:'fac:lofts',d:[['lamp',150,10],['lamp',160,10]]}, /* R3 part 5: the Hofamstadt rival grounds */
 {a:['o_pool','o_lounge','o_gallery','o_pent'],at:'fac:regulars',d:[['lamp',150,10],['lamp',160,10]]}];
const stageCleanFor=(aid:string)=>{const z='zone:'+zoneOf(aid);return STAGE_CLEAN.filter(c=>(c.a.includes(aid)||c.a.includes(z))&&cleanOn(c))};
/* key part for the stage cache: which of the area's entries are drawn now */
const stageCleanKey=(aid:string)=>STAGE_CLEAN.map((c,i)=>(c.a.includes(aid)||c.a.includes('zone:'+zoneOf(aid)))&&cleanOn(c)?i:'').filter(x=>x!=='').join('.');
function stageClean(aid:string,r:(x:number,y:number,w:number,h:number,c:string)=>void){
 for(const c of stageCleanFor(aid))for(const s of c.d){const [k,x,y]=s as [string,number,number];
  switch(k){
   case'tag':{const col=s[3] as string;for(let i=0;i<16;i++)r(x+i,y+Math.round(Math.sin(i*.9)*2),1,2,col);r(x+3,y-3,1,6,col);r(x+10,y-2,1,5,col);break}
   case'bag':r(x-3,y-3,7,5,'#1b1f24');r(x-1,y-5,3,2,'#2a3038');r(x-2,y-2,2,1,'#3a434d');break;
   case'plate':{const w=s[3] as number,h=s[4] as number;r(x-1,y-1,w+2,h+2,'#0b110e');r(x,y,w,h,s[5] as string);for(let i=2;i<w-2;i+=3)r(x+i,y+Math.floor(h/2)-1,2,2,s[6] as string);break}
   case'tub':r(x-4,y+3,9,4,'#7a5230');r(x-3,y,7,3,'#3f7d3a');r(x-2,y-1,1,1,'#e5484d');r(x+1,y-2,1,1,'#f2c14e');r(x+3,y-1,1,1,'#e9e3f8');break;
   case'drop':r(x,y,2,1,'#e9ecef');r(x+4,y+2,1,1,'#e9ecef');r(x-3,y+3,1,1,'#d7ded9');break;
   case'box':r(x,y,24,2,'#7a5230');r(x+1,y-2,22,2,'#3f7d3a');for(let i=3;i<22;i+=5)r(x+i,y-3,1,1,i%2?'#e5484d':'#f2c14e');break;
   case'poster':{const w=s[3] as number,h=s[4] as number;r(x,y,w,h,s[5] as string);r(x+1,y+2,w-2,2,s[6] as string);r(x+2,y+6,w-4,1,'#1f3a7a');r(x+2,y+8,w-6,1,'#1f3a7a');break}
   case'flag':r(x,y,1,22,'#9aa3ad');r(x+1,y,11,7,s[3] as string);r(x+4,y+2,5,3,s[4] as string);r(x+1,y+7,11,1,'#0b110e');break;
   case'bunting':{const w=s[3] as number,cs=['#c8323b','#f2c14e','#3b6fd1','#5fb86c'];r(x,y,w,1,'#d7ded9');for(let i=2;i<w;i+=6){r(x+i,y+1,3,2,cs[(i/6|0)%4]);r(x+i+1,y+3,1,1,cs[(i/6|0)%4])}break}
   case'lamp':r(x-1,y-1,8,8,'#0b110e');r(x,y,6,6,'#f2c14e');r(x+1,y+1,2,2,'#fff1b0');break}}}
