/* ---------- P8: specialise in one trade (docs/berufe-entwurf.md, step 1).
   One trade goes up to PROF_MAX, every other one stops at PROF_HALF. The choice comes once the first trade reaches PROF_HALF
   and holds for the journey (new with prestige, V5). Until then a trade at the cap keeps up to one level of XP, so nothing is lost.
   Each trade keeps its own XP curve up to PROF_HALF (pace unchanged); above it every level costs PROF_STEEP times more than the one before. ---------- */
const PROF_HALF=50,PROF_MAX=100,PROF_STEEP=1.06;
const PROF:Dict<any>={
 fish:{n:'Fishing',ic:'rod',who:'Gran at the fountain',s:()=>st.fish,need:L=>fishNeed(L),tab:'fountain',
  main:'Only a specialist angler goes past level 50: the rarest bites, shells and pearls for the jeweller, and later the deep water under the town.'},
 cook:{n:'Cooking',ic:'plate',who:'Pülent at the Walentino',s:()=>st.cook,need:L=>cookNeed(L),tab:'walentino',
  main:'Only a specialist cook goes past level 50: the strongest dishes, meals that last a whole boss fight, and later a second plate before the fight.'},
 gard:{n:'Gardening',ic:'crop_tomato',who:'Mrs Annen in the garden',s:()=>st.gard,need:L=>gNeed(L),tab:'garden',
  main:'Only a specialist gardener goes past level 50: herbs and spices nobody else grows, potions, and later plants that fight with you.'}};
/* trades from the design that are not built yet; they join PROF when they are (P1 scavenging, jewelcraft level; both built, so it is empty now) */
const PROF_SOON=['Scavenging','Jewelcraft'];
const profSt=():{main:string|null;told?:number}=>st.prof||(st.prof={main:null});
const profMain=()=>profSt().main&&PROF[profSt().main]?profSt().main:null;
const profCap=(k:string)=>profMain()===k?PROF_MAX:PROF_HALF;
function profNeed(k:string,L:number){const b=PROF[k].need(L);return L<PROF_HALF?b:Math.round(b*PROF_STEEP**(L-PROF_HALF+1))}
const profAtCap=(k:string)=>PROF[k].s().lv>=profCap(k);
/* the choice is open while no trade is chosen and at least one has reached the half */
const profAsk=()=>!profMain()&&Object.keys(PROF).some(k=>PROF[k].s().lv>=PROF_HALF);
/* add trade XP; up(L) is called for each new level. At the cap the XP stops at one full level (overflow). */
function profXp(k:string,x:number,up:(L:number)=>void){const S=PROF[k].s();x=Math.round(x*toolXpMul(k)); /* step 6: worn trade tool */S.xp+=x;const cap=profCap(k);
 while(S.lv<cap&&S.xp>=profNeed(k,S.lv)){S.xp-=profNeed(k,S.lv);S.lv++;if(st.tool&&st.tool.on===k)SC=null;up(S.lv)}
 if(S.lv>=TPET_LV)tpetCheck(); /* step 6 part 2: trade pets */
 if(S.lv>=cap){const m=profNeed(k,S.lv);if(S.xp>m)S.xp=m}
 if(S.lv>=PROF_HALF&&!profMain()&&!profSt().told){profSt().told=1;note(`${PROF[k].n} level ${PROF_HALF}: choose the trade you want to master (Home tab).`,'story',true);hint('prof')}}
/* choose the main trade; final for this journey. Stored overflow turns into levels at once. */
function profPick(k:string){if(profMain()||!PROF[k]||!profAsk())return false;profSt().main=k;ui.pconf=null;
 profXp(k,0,L=>note(`${PROF[k].n} level ${L}!`,'good',true));SC=null;dirty=true;
 note(`You will master ${PROF[k].n}. The other trades stay at level ${PROF_HALF} for this journey.`,'good',true);return true}
/* old saves: a trade already above the half becomes the main trade (the highest one); others keep their level but stop */
function profLoad(o:any){st.prof=Object.assign({main:null},o&&o.prof);if(!PROF[st.prof.main])st.prof.main=null;
 if(!st.prof.main){const hi=Object.keys(PROF).filter(k=>PROF[k].s().lv>PROF_HALF).sort((a,b)=>PROF[b].s().lv-PROF[a].s().lv)[0];if(hi)st.prof.main=hi}}
const profLvTxt=(k:string)=>{const S=PROF[k].s(),c=profCap(k);return `${S.lv} / ${c}${profMain()===k?' ★':''}`};
/* the level line on each trade page: level, cap and XP (full at the cap) */
function profBar(k:string,cls='ex'){const S=PROF[k].s(),need=profNeed(k,S.lv),cap=profAtCap(k);
 return `<div><div class="row"><b style="flex:1">${PROF[k].n} level ${S.lv}<span class="mute small"> / ${profCap(k)}${profMain()===k?' · your trade ★':''}</span></b><span class="nums">${fx(S.xp)} / ${fx(need)} XP${cap?' · full':''}</span></div><div class="bar ${cls}"><i style="width:${Math.min(1,S.xp/need)*100}%"></i></div>
 ${cap&&!profMain()?`<p class="small" style="color:#f2c14e">Level ${PROF_HALF} is as far as an all-rounder gets. Choose the trade you want to master on the “Home” tab; until then up to one level of XP is kept.</p>`:cap&&profMain()!==k?`<p class="mute small">Level ${PROF_HALF}: you chose ${PROF[profMain()].n} as your trade for this journey.</p>`:''}</div>`}
/* Home tab: the choice card (once the first trade reaches the half), with a second click to confirm */
function profCard(){if(!profAsk())return '';
 return `<div class="card gold stackv"><h3>Master one trade</h3><p class="mute">Gran says you cannot be good at everything, and Sharon agrees, for once. One trade can go all the way to level ${PROF_MAX}. The others stop at ${PROF_HALF} for this journey.</p>
 ${Object.entries(PROF).map(([k,P])=>`<div class="slot" style="align-items:flex-start">${spr(P.ic,28)}<div style="flex:1"><b>${esc(P.n)}</b> <span class="mute small">level ${P.s().lv} · ${esc(P.who)}</span><p class="small">${esc(P.main)}</p>
  ${ui.pconf===k?`<div class="row" style="margin-top:6px"><span class="small">Final for this journey. Sure?</span><button class="go" data-a="prof" data-v="${k}">Yes</button><button data-a="pnope">No</button></div>`:''}</div>${ui.pconf===k?'':`<button class="go" data-a="psel" data-v="${k}" aria-label="Master ${esc(P.n)}">Choose</button>`}</div>`).join('')}
 <p class="mute small">No hurry: a trade at level ${PROF_HALF} keeps up to one level of XP until you decide.${PROF_SOON.length?` ${PROF_SOON.join(' and ')} ${PROF_SOON.length>1?'come':'comes'} later; choosing now means they stay at ${PROF_HALF} too.`:''}</p></div>`}
/* Home tab: the trades at a glance, once one of them has started */
function profList(){const L=Object.keys(PROF).filter(k=>PROF[k].s().lv>1||PROF[k].s().xp>0);if(!L.length)return '';
 return `<div class="card stackv"><h3>Trades</h3>${L.map(k=>`<div class="slot">${spr(PROF[k].ic,24)}<div style="flex:1"><b>${esc(PROF[k].n)}</b> <span class="nums">level ${profLvTxt(k)}</span></div></div>`).join('')}<p class="mute small">${profMain()?`Your trade: ${esc(PROF[profMain()].n)}, up to level ${PROF_MAX}. The others stop at ${PROF_HALF}.`:`Every trade goes up to level ${PROF_HALF}. At ${PROF_HALF} you choose one to master, up to ${PROF_MAX}.`}</p></div>`}
