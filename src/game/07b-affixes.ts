/* ---------- E1 (18.12.2026): random affixes with tiers, PoE-style (own names) ----------
   Every dropped or crafted item (not the one-of-a-kind legends) rolls random affixes on top of its base values:
   - up to AF_MAX prefixes (damage, life and defence) and AF_MAX suffixes (accuracy, crits, speed, resistances, chances on hit, utility), each affix at most once;
   - the condition (RAR[].af) sets how many affixes an item gets; better conditions still raise the base values a little (RAR_GROW);
   - each item has a base type (AF_BT, from its slot and base values); every affix has a weight per base type (w), 0 or missing = never on that base;
   - the item level (it.il) is the level of the area the item dropped in (shifts raise it by their level factor). It decides which tiers
     an affix can roll: tier t needs item level AF_IL[t]. An affix rolls one of the AF_TOP best tiers its item level allows;
   - a tier's values run from val(AF_IL[t]) to val(AF_IL[t+1]), with val(il) = a + b × il (rounded by the key's kind).
   Base type tokens: weapon (main hand), shield (off hand with Armour), gadget (other off hands), arm / eva / mix (head, body, legs, boots
   with Armour and Max HP, with Evasion, or both), neck, trinket. Affix values add to the item's base values (it.st); it.af keeps the list
   [affix id, tier, value] for the tooltip and later rerolls (E3). Items without it.af (older saves) keep their values. */
const AF_MAX=3,AF_TOP=3,AF_IL=[1,10,25,45,70,100,140,190,250,320,400,500];
type Affix={n:string,p:1|0,k:string,a:number,b:number,w:Dict<number>,il?:number};
/* Sides follow PoE (Lutz, 22.12.2026; names stay our own): prefixes = damage, life, armour, evasion, shield, thorns, lifesteal; suffixes = accuracy, attack speed,
   crits, resistances, regeneration, heal per kill, block, stun, double hits, Tetanus, poison, armour penetration. Values PoE does not have (Opening shot, Momentum, XP ...)
   keep their side. Items roll by the side in this table; an item from before the move may hold more than AF_MAX on one side and keeps them all. */
/* p:1 = prefix, p:0 = suffix. il = lowest item level the affix can appear at (specials start later) */
const AFFIXES:Dict<Affix>={
 /* prefixes: damage, life and defence */
 beefy:{n:'Beefy',p:1,k:'dmg',a:4,b:.05,w:{weapon:100,gadget:20,neck:40,trinket:30,mix:10}},
 knuckle:{n:'Knuckle-Dusted',p:1,k:'dmgP',a:.03,b:.0004,w:{weapon:60,neck:30,trinket:20,gadget:10}},
 padded:{n:'Well-Padded',p:1,k:'hp',a:20,b:.25,w:{arm:100,mix:80,eva:40,shield:60,neck:30,trinket:30,weapon:10,gadget:20}},
 hearty:{n:'Hearty',p:1,k:'hpP',a:.03,b:.0002,w:{arm:40,mix:30,eva:15,shield:30,neck:20,trinket:20}},
 reinforced:{n:'Reinforced',p:1,k:'def',a:2.5,b:.035,w:{arm:100,shield:100,mix:60,eva:10}},
 bubble:{n:'Bubble-Wrapped',p:1,k:'defP',a:.04,b:.0005,w:{arm:50,shield:50,mix:30}},
 slippery:{n:'Slippery',p:1,k:'eva',a:6,b:.075,w:{eva:100,mix:60,gadget:80,arm:10,neck:30,trinket:30}},
 greased:{n:'Greased',p:1,k:'evaP',a:.04,b:.0005,w:{eva:50,mix:30,gadget:40}},
 clingfilm:{n:'Cling-Filmed',p:1,k:'shield',a:8,b:.2,w:{shield:20,arm:10,mix:5},il:10},
 showy:{n:'Showy',p:1,k:'open',a:4,b:.08,w:{weapon:15,gadget:10},il:10},
 spiky:{n:'Spiky',p:1,k:'thornsArm',a:.04,b:.0003,w:{shield:15,arm:10},il:30},
 leechy:{n:'Leechy',p:1,k:'ls',a:.008,b:.00005,w:{weapon:6,neck:6,trinket:4},il:40},
 momentous:{n:'Unstoppable',p:1,k:'mom',a:.04,b:.0002,w:{weapon:6},il:60},
 /* suffixes: accuracy, crits, speed, resistances, chances on hit and utility */
 steady:{n:'of the Steady Hand',p:0,k:'acc',a:6,b:.075,w:{weapon:80,gadget:80,eva:30,mix:30,neck:40,trinket:50}},
 optician:{n:'of the Optician',p:0,k:'accP',a:.04,b:.0005,w:{weapon:40,gadget:40,neck:20,trinket:20}},
 nightbus:{n:'of the Night Bus',p:0,k:'aspd',a:.02,b:.0002,w:{weapon:40,gadget:20,neck:15,trinket:15},il:10},
 luck:{n:'of Lucky Breaks',p:0,k:'crit',a:.01,b:.0001,w:{weapon:40,trinket:30,neck:30,gadget:20},il:10},
 punchline:{n:'of the Punchline',p:0,k:'critdmg',a:3,b:.05,w:{weapon:30,neck:20,trinket:20}},
 fireproof:{n:'of Fireproofing',p:0,k:'resF',a:.04,b:.0006,w:{arm:30,eva:30,mix:30,shield:30,neck:20,trinket:20},il:60},
 freezer:{n:'of the Walk-In Freezer',p:0,k:'resC',a:.04,b:.0006,w:{arm:30,eva:30,mix:30,shield:30,neck:20,trinket:20},il:60},
 earthed:{n:'of the Earthed Plug',p:0,k:'resL',a:.04,b:.0006,w:{arm:30,eva:30,mix:30,shield:30,neck:20,trinket:20},il:60},
 weather:{n:'of Weatherproofing',p:0,k:'resA',a:.02,b:.0003,w:{neck:20,trinket:20,shield:10},il:60},
 plasters:{n:'of Plasters',p:0,k:'regen',a:.4,b:.02,w:{arm:30,mix:30,eva:15,neck:20,trinket:20}},
 seconds:{n:'of Seconds',p:0,k:'killheal',a:3,b:.06,w:{arm:10,mix:10,neck:10,trinket:10,weapon:5}},
 skipdive:{n:'of the Skip Dive',p:0,k:'loot',a:.03,b:.0003,w:{trinket:20,neck:15}},
 nightschool:{n:'of Night School',p:0,k:'xp',a:.02,b:.0002,w:{trinket:15,neck:15}},
 doorstep:{n:'of the Doorstep',p:0,k:'blk',a:.02,b:.0001,w:{shield:20},il:30},
 comeback:{n:'of Comebacks',p:0,k:'counter',a:.03,b:.0002,w:{shield:10,gadget:10,eva:10},il:30},
 retort:{n:'of the Witty Retort',p:0,k:'rip',a:.04,b:.0003,w:{eva:10,gadget:10},il:40},
 doubletake:{n:'of the Double Take',p:0,k:'twice',a:.02,b:.0001,w:{weapon:10,trinket:5},il:50},
 dazed:{n:'of the Dazed Look',p:0,k:'stun',a:.02,b:.0002,w:{weapon:8},il:40},
 sharpened:{n:'of the Tin Opener',p:0,k:'apen',a:.02,b:.0002,w:{weapon:20},il:20},
 rusty:{n:'of the Overdue Booster',p:0,k:'bleedC',a:.03,b:.0002,w:{weapon:8,shield:4},il:20},
 toxic:{n:'of the Best-Before Date',p:0,k:'psn',a:.03,b:.0002,w:{weapon:8,gadget:5},il:20},
 scratchcard:{n:'of the Scratch Card',p:0,k:'scratch',a:.03,b:.0002,w:{eva:8,gadget:5},il:30}};
/* item base type from slot and base values; an item may set bt itself */
function afBase(id:string):string{const B=ITEMS[id];if(B.bt)return B.bt;const s=B.st||{},sl=B.sl;
 if(sl==='main')return 'weapon';if(sl==='neck'||sl==='trinket')return sl;
 const d=(s.def||0)/.7+(s.hp||0)/5,e=((s.eva||0)+(s.acc||0))/1.5;
 if(sl==='off')return d>=e?'shield':'gadget';
 return d>1.5*e?'arm':e>1.5*d?'eva':'mix'}
const AF_BT:Dict<string>={};for(const id in ITEMS)AF_BT[id]=afBase(id);
/* rounding by kind: whole numbers for flat values, 0.1 for regeneration, 0.1% for lifesteal, 1% for the rest */
const afRound=(k:string,v:number)=>k==='regen'?Math.round(v*10)/10:k==='ls'?Math.round(v*1000)/1000:['dmg','hp','def','eva','acc','open','critdmg','killheal','shield'].includes(k)?Math.max(1,Math.round(v)):Math.round(v*100)/100;
const afVal=(A:Affix,il:number)=>A.a+A.b*il;
/* highest tier an item level allows (0-based) */
const afTopTier=(il:number)=>{let t=0;while(t+1<AF_IL.length&&AF_IL[t+1]<=il)t++;return t};
function afRange(A:Affix,t:number):[number,number]{const hi=t+1<AF_IL.length?AF_IL[t+1]:AF_IL[t]*1.25;return[afRound(A.k,afVal(A,AF_IL[t])),afRound(A.k,afVal(A,hi))]}
/* roll n affixes for an item: weights of its base type, at most AF_MAX of each side, no affix twice;
   keep = affixes that stay on the item (locked in a reroll, E3): they count towards the sides and cannot roll again; only new ones are returned */
function rollAffixes(id:string,n:number,il:number,keep:[string,number,number][]=[]):[string,number,number][]{const bt=AF_BT[id]||afBase(id),out:[string,number,number][]=[],side=[0,0];
 for(const[k]of keep)if(AFFIXES[k])side[AFFIXES[k].p]++;
 for(let i=0;i<n;i++){const pool=Object.entries(AFFIXES).filter(([k,A])=>(A.w[bt]||0)>0&&il>=(A.il||1)&&side[A.p]<AF_MAX&&!out.some(o=>o[0]===k)&&!keep.some(o=>o[0]===k));if(!pool.length)break;
  let tw=0;for(const[,A]of pool)tw+=A.w[bt];let x=R()*tw,pick=pool[0];for(const P of pool){if((x-=P[1].w[bt])<0){pick=P;break}}
  const[k,A]=pick,top=afTopTier(il),lo=Math.max(afTopTier(A.il||1),top-AF_TOP+1),t=lo+fl(R()*(top-lo+1)),[v0,v1]=afRange(A,t);
  out.push([k,t,afRound(A.k,v0+R()*(v1-v0))]);side[A.p]++}
 return out}
/* the item level an item gets when it is made outside a fight (shops, fishing): the level of the area it drops in, else your level */
const ITEM_IL:Dict<number>={};{const lvOf=(aid:string)=>{const r=AREA_LV[aid]||BOSS_LV[aid];return r?Math.round((r[0]+r[1])/2):0},put=(id:string,l:number)=>{if(l&&(!ITEM_IL[id]||l<ITEM_IL[id]))ITEM_IL[id]=l};
 for(const A of AREAS){const l=lvOf(A.id);for(const[f]of A.sp||[])for(const[d]of MON[f].d||[])put(d,l);if(A.boss)for(const[d]of MON[A.boss].d||[])put(d,lvOf(A.id))}
 for(const X of SETS)for(const i of X.items)put(i,lvOf(X.area))}
/* item level of a drop: middle of the area's level range (the boss's range in a boss fight), times the shift's level factor */
const dropIl=(aid:string,boss:boolean,shift:number,home?:string)=>{const r=(boss&&BOSS_LV[aid])||areaTab(aid)||[1,1];return Math.max(1,Math.round((r[0]+r[1])/2*(shift&&!boss?shiftF(home||aid,shift):1)))};
/* E4: affix list in the item's "Details" fold: "iLvl 120", then the two columns. Each affix shows its own value, the value range
   of its tier and the best tier its item level allows when you hover or tap it
   (24.12.2026: phones have no hover, so a tap writes the same text under the columns; a second tap takes it away) */
function afTip(it:Dict,k:string,t:number,v:number):string{const A=AFFIXES[k];if(!A)return '';const[r0,r1]=afRange(A,t),top=afTopTier(it.il||1);
 return `${A.p?'Prefix':'Suffix'}, tier ${t+1}: ${effShort(A.k,v)} (this tier rolls ${effShort(A.k,r0)} to ${effShort(A.k,r1)}).${EFF_SHORT[A.k]?` ${EFF[A.k](v)}.`:''} Item level ${it.il||'?'} allows up to tier ${top+1}${t>=top?', so this is a top roll':''}.`}
/* how many affixes of an item rolled the best tier its item level allows */
const afTopN=(it:Dict)=>(it.af||[]).filter(([k,t])=>AFFIXES[k]&&t>=afTopTier(it.il||1)).length;
/* Lutz 22.12.2026: prefixes on the left, suffixes on the right, each under its own heading; an empty side shows a dash */
const afCols=(it:Dict,row:(a:[string,number,number])=>string,cls='')=>`<div class="afcols small ${cls}">${([[1,'Prefix'],[0,'Suffix']] as [number,string][]).map(([p,h])=>`<div><div class="afh">${h}</div>${it.af.filter(([k])=>AFFIXES[k]&&AFFIXES[k].p===p).map(row).join('')||'<div class="mute">–</div>'}</div>`).join('')}</div>`;
/* Lutz 22.12.2026: players see what an affix does ("+15% fire resistance"), not its name; AFFIXES[].n is only a label for us in the table */
const afText=(it:Dict,k:string,t:number,v:number)=>`${esc(effShort(AFFIXES[k].k,v))}&nbsp;<span class="afT${t>=afTopTier(it.il||1)?' top':''}">T${t+1}</span>`;
const AF_ILTIP='Item level: the level of the area it dropped in. It decides which affix tiers can roll (higher tier = bigger values).';
const afTap=(it:Dict,k:string)=>`data-aft="${it.uid}:${k}"`;
/* the tapped explanation stays open when the page is rebuilt (ui.aft) */
const afNote=(it:Dict)=>{const[u,k]=String(ui.aft||'').split(':'),a=u===String(it.uid)&&it.af.find((x:any)=>x[0]===k),t=u!==String(it.uid)?'':k==='il'?AF_ILTIP:a?afTip(it,a[0],a[1],a[2]):'';return `<div class="afnote"${t?'':' hidden'} role="status">${esc(t)}</div>`};
document.addEventListener('click',(e:any)=>{const r=e.target.closest&&e.target.closest('[data-aft]');if(!r)return;const n=r.closest('.effx').querySelector('.afnote'),off=ui.aft===r.dataset.aft;
 for(const o of document.querySelectorAll('.afnote') as any)o.hidden=true;ui.aft=off?'':r.dataset.aft;if(!off){n.textContent=r.title;n.hidden=false}});
const afLine=(it:Dict)=>it.af&&it.af.length?`<div class="afT" ${afTap(it,'il')} title="${AF_ILTIP}">iLvl ${it.il||'?'}</div>${afCols(it,([k,t,v])=>`<div ${afTap(it,k)} title="${esc(afTip(it,k,t,v))}">${afText(it,k,t,v)}</div>`)}${afNote(it)}`:'';

/* ---------- E3 (18.12.2026): rerolling affixes for coins (Lutz, 15./16.12.2026) ----------
   One reroll throws away every affix that is not locked and rolls the item again (count from the condition, base type, item level).
   Cost = REROLL_K × item level^REROLL_E × (1 + REROLL_R × condition) × REROLL_LOCK^(locked affixes): it grows with the item level and the
   condition, and every lock makes it much dearer, so coins keep a purpose late in the game (B7).
   Opens after Big Gaz with the Jeweller in the city regions (Paket 4). Until the regions exist it stays closed in the real game;
   the /dev/ test build sets REROLL_PREVIEW (tools/build.mjs) so it can be tried after Big Gaz from the bag. */
const REROLL_K=.1,REROLL_E=1.5,REROLL_R=.5,REROLL_LOCK=3,REROLL_PREVIEW=false;
const rerollOpen=()=>!!(typeof st!=='undefined'&&st&&st.flags&&st.flags.boss_busstop)&&(REROLL_PREVIEW||!!st.region);
/* only normal items with an affix list (found since E1) can be rerolled; legends and older finds cannot */
const rerollable=(it:Dict)=>!!(it&&!it.u&&it.af&&it.af.length&&ITEMS[it.id]);
const rerollCost=(it:Dict,locks?:number)=>{const n=locks??(it.af||[]).filter(a=>(it.afl||[]).includes(a[0])).length;
 return Math.round(REROLL_K*Math.max(1,it.il||1)**REROLL_E*(1+REROLL_R*(it.r||0))*REROLL_LOCK**n)};
