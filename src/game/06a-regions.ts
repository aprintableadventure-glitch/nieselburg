/* ---------- A1 (18.12.2026): the city map and the bus network (V3). After Big Gaz the bus at the Bus Shelter runs into the city.
   You pick ONE line: Mrs Birzer pays for one monthly ticket, so the other lines stop for you until your region is cleaned up
   (its end boss beaten); then they run again, to Mrs Birzer's rivals (V3, later). The pick lives in st.region and is final for this journey;
   the prestige "new journey" (V5) picks again. Only regions with areas can be picked (built:1); the rest show "Bus not running yet".
   x/y: the stop on the city map (640×440), path: the bus line's way from Kumpfmühl, line: the bus number, c: the line's colour,
   lv: the levels the region is made for, boss: the area whose end boss clears the region (comes with R1/F1) ---------- */
const CITY_HOME={x:120,y:332}; /* Kumpfmühl: the Bus Shelter on the market square */
const REGIONS:Dict<{n:string,line:number,c:string,x:number,y:number,path:number[][],lv:number[],built:number,boss?:string,d:string,plan:string,bye:string}>={
 hafenost:{n:'Hafenost',line:5,c:'#e08a2a',x:540,y:196,path:[[280,312],[440,248]],lv:[230,450],built:1,
  d:'The harbour in the east: warehouses, cranes, parcel robots and a night shift that never ends. Parcels that never arrive, scanners that never stop beeping and a management that keeps saying “we are a family”.',
  plan:'A logistics park “with waterside living”. The waterside is the loading dock.',
  bye:'The 5 leaves without you, full of people in hi-vis vests asleep against the windows.'},
 stadtalt:{n:'Stadtalt',line:1,c:'#c8323b',x:300,y:204,path:[[200,280]],lv:[230,450],built:0,
  d:'The old town around the cathedral and the stone bridge: tour groups with little flags, buskers, guides and cobblestones under heritage protection, one by one.',
  plan:'A holiday flat in every second house, with a key box at every door.',
  bye:'The 1 leaves without you. A tour group waves from the back window, all with the same umbrella.'},
 hofamstadt:{n:'Hofamstadt',line:12,c:'#3b6fd1',x:262,y:64,path:[[200,280],[280,176]],lv:[230,450],built:0,
  d:'Across the bridge, on the islands and the north bank: beer gardens, regulars’ tables, students, swans that claim the riverbank and stories about the last flood.',
  plan:'Luxury lofts with a river view, and complaints about the noise from the beer garden.',
  bye:'The 12 leaves without you. Somebody on board is already telling the story of the big flood.'},
 berggalgen:{n:'Berggalgen',line:6,c:'#2f8a4a',x:488,y:322,path:[[280,312],[420,328]],lv:[230,450],built:0,
  d:'The university on the hill: flat-share castings, queues at the canteen, labs, funding applications, exam panic and a fridge nobody cleans.',
  plan:'Micro-apartments at macro prices. Twelve square metres, “fully furnished” (one hook).',
  bye:'The 6 leaves without you, packed with students who are all late for the same exam.'},
 weinburging:{n:'Weinburging',line:11,c:'#b06ad1',x:584,y:398,path:[[280,312],[420,340],[540,388]],lv:[230,450],built:0,
  d:'The new estates in the south: show homes, front-garden contests, convoys of cargo bikes and owners’ meetings about the bin shed.',
  plan:'More new builds. Then more after that.',
  bye:'The 11 leaves without you. Three cargo bikes are strapped to the front and nobody is happy about it.'}};
const cityOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&st.flags&&st.flags.boss_busstop);
const regionOf=()=>REGIONS[st.region]?st.region as string:'';
/* the chosen region is cleaned up once its end boss is beaten; until then the other lines stop for you */
const regionCleared=()=>{const r=REGIONS[regionOf()];return !!(r&&r.boss&&st.flags['boss_'+r.boss])};
const lineRuns=id=>{const r=REGIONS[id];if(!r||!r.built)return false;const mine=regionOf();return !mine||mine===id||regionCleared()};
function regionPick(id){const r=REGIONS[id];if(!cityOpen()||!r||!r.built||regionOf())return false;st.region=id;dirty=true;
 note(`You get on the ${r.line} to ${r.n}. Mrs Birzer pays the monthly ticket, for this line only.`,'good',true);
 for(const k in REGIONS)if(k!==id)note(REGIONS[k].bye,'',false);return true}

/* R1: a region's own map opens once you ride its line (or everything in the DEV_OPEN build) and it has areas */
const regionZoneOpen=(z:string)=>!!(REGIONS[z]&&cityOpen()&&(DEV_OPEN||regionOf()===z)&&AREAS.some(A=>A.zone===z));
/* where the bus stops on each region map (the loop you start from) and the signs painted over the map (x, y, text, colour, size) */
const REGION_BUS:Dict<{x:number,y:number}>={hafenost:{x:88,y:376}};
const REGION_SIGNS:Dict<any[]>={hafenost:[[284,258,'GATE 3','#f4efe6',11],[110,104,'HALL A','#d7ded9',10],[290,112,'HALL B','#d7ded9',10],[572,96,'COLD STORE','#d7ded9',10],[440,40,'BASIN 2','#9fd3ff',10]]};
