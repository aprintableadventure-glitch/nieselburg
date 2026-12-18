/* ---------- W2 (18.12.2026): visible change and the local paper. After every boss and every decision (lodger, region, side) the map
   changes where you can see it, and the next morning Gazette runs an article about it, so cleaning up feels like it really happens.
   CLEANUP: drawn on the V1/V2 maps (640×440 map units). at = condition (paperAt), pre:1 = drawn only BEFORE it is true (the mess),
   otherwise only after (paint, flowers, lights, the new lodger at the window). Shapes: tag (graffiti), bag (rubbish bag), paint (fresh
   paint patch), sign (small board with text), tub (flower tub), drop (pigeon droppings), win (the zone's lodger at a lit window), box (window box).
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
 {z:'street',at:'lodge:street',d:[['win',14,22]]}];
/* people who turn up once a place is cleaned up (sprite, x, y, size, animation class), and the Bench Council, which leaves the shelter after Big Gaz */
const FOLK:{z:string,at:string,f:(string|number)[]}[]=[
 {z:'block',at:'boss:bunker',f:['cat',312,180,24,'sway']},
 {z:'square',at:'boss:toilet',f:['toddler',226,276,24,'hop']},
 {z:'square',at:'boss:busstop',f:['customer',200,82,28,'']},
 {z:'street',at:'boss:roof',f:['visitor',360,392,26,'sway']}];
const FOLK_GONE:Dict<string>={lad:'boss:busstop',smoker:'boss:busstop'};
/* is a step done? boss:<area> = its boss beaten, lodge:<zone> = a lodger moved in, region = you rode a line, fac:<side> = you joined that side */
function paperAt(k:string){const [t,v]=k.split(':');
 if(t==='boss')return !!st.flags['boss_'+v];if(t==='lodge')return !!(lodgSt().pick||{})[v];if(t==='region')return !!regionOf();if(t==='fac')return facOf()===v;return false}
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
  case'win':{const P=lodgerIn(z);if(!P)return '';const nm=P.n.split(' ')[0]==='Mrs'||P.n.split(' ')[0]==='Aunt'||P.n.split(' ')[0]==='Sister'||P.n.split(' ')[0]==='Haggling'?P.n.split(' ').slice(0,2).join(' '):P.n.split(' ')[0];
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
  t:()=>'Since the shop steward lost her fight, the caretaker has a visitor badge for the glass office. Synergy Coach Kevin calls him “a high-potential resource”. Mrs Birzer has no view on the dispute, only on the quay.'}];
const paperSt=()=>st.paper||(st.paper={done:[]});
const paperDue=()=>PAPER.filter(P=>paperAt(P.at)&&!paperSt().done.includes(P.id));
/* the next article: printed (and marked) when the morning Gazette shows; null when nothing new happened */
function paperNext(){const P=paperDue()[0];if(!P)return null;paperSt().done.push(P.id);return {head:P.head(),sub:P.sub(),t:P.t()}}
/* the last cuttings Sharon stuck on the fridge (Home tab), newest first */
const paperCuts=(n=3)=>paperSt().done.slice(-n).reverse().map(id=>PAPER.find(P=>P.id===id)).filter(P=>P&&paperAt(P.at));
