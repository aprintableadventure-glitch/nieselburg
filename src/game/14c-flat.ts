/* ---------- H1 (18.12.2026): the Pruitt flat. Four spots open with the first four bosses; seven builds to choose from, each spot
   takes exactly one, five steps each. Tearing a build out loses it with all its steps (coins gone), so you pick four of seven per journey.
   Effects per step (e): offh = offline hours, tcut = shop orders cheaper, fxp/frare = fishing, gxp = gardening XP, gplot = extra beds
   (steps listed in plots), cxp = cooking XP, feed = food healing, hpP = Max HP, troph = Damage and Max HP per boss beaten.
   Lives in st.flat {slot:{k,lv}}; meant to be lost with the prestige "new journey" (V5, Lutz 16.12.2026) ---------- */
const FLAT_SLOTS:{k:string,n:string,d:string,boss:string,need:string}[]=[
 {k:'box',n:'The box room',d:'Your mattress, a mop bucket and the boiler that clanks at night.',boss:'bunker',need:'Defeat Big Red'},
 {k:'lounge',n:'Living-room corner',d:'Behind Dale’s sofa, between the radiator and a pile of property magazines.',boss:'toilet',need:'Defeat Saint Pidge'},
 {k:'cellar',n:'Cellar compartment 3B',d:'A wire cage in the basement with a padlock that is yours now. Smells of potatoes.',boss:'roof',need:'Defeat Chair Eileen'},
 {k:'balcony',n:'The balcony',d:'Two square metres between five satellite dishes and Sharon’s ashtray.',boss:'busstop',need:'Defeat Big Gaz'}];
/* coins for step 1..5; steep, so it stays a coin sink (B7) */
const FLAT_COST=[400,1500,5000,20000,80000],FLAT_MAX=FLAT_COST.length;
const FLAT:Dict<{n:string,ic:string,d:string,e:Dict,plots?:number[],r:string[]}>={
 room:{n:'A Room of Your Own',ic:'ic:key',d:'A door that shuts, a bed with legs, a hook for your lanyard. You sleep longer and better.',e:{offh:.6},
  r:['Dale helps carry the bed in, by pointing at it. “That’s my old bed,” he says. “You’re welcome.” It was on the pavement last week.',
   'Sharon puts a lock on your door. On the outside. “For insurance,” she says.',
   'Sharon posts a photo of your room online: “Our foster child’s little kingdom. We give everything.” Forty-two likes.',
   'Dale moves his old recliner into your room “for when he needs quiet”. He needs quiet every evening from six.',
   'Sharon raises your board by ten percent. “It’s a proper room now. Proper rooms cost proper money.”']},
 bench:{n:'Cellar Workbench',ic:'ic:wrench',d:'A vice, a pegboard and Dale’s tools that he never uses. Helping the shop owners costs fewer coins.',e:{tcut:.05},
  r:['Dale lends you his toolbox. He sends you an invoice for the loan the same evening.',
   'You fix the cellar light. Mrs Birzer puts it on the service charge for all tenants.',
   'Dale tells the neighbours he built the bench himself “back when his back still worked”.',
   'The shop owners start dropping off broken things. Sharon starts charging them a “handling fee”.',
   'Dale asks if you could fix the remote. He has not got up to look for it since 2019.']},
 tank:{n:'The Aquarium',ic:'rod',d:'A big tank with a filter that hums like a fridge. Fishing goes faster and rare fish bite more often.',e:{fxp:.1,frare:.06},
  r:['Sharon names the first fish after a lottery winner. It dies on the Tuesday. She buys a scratchcard in its memory.',
   'Dale watches the tank instead of the telly for almost four minutes. Then the adverts end.',
   'Sharon posts a video of the tank: “Our little ocean. So relaxing for the whole family.” She has never fed them.',
   'The tank gets a light that changes colour. Dale calls it “the disco” and complains about the electricity.',
   'A pensioner from Sunny Days comes up to watch the fish. Sharon charges her for coffee.']},
 boxes:{n:'Balcony Boxes',ic:'ic:carrot',d:'Window boxes full of soil from the allotment. One more bed for your seeds, and gardening goes faster.',e:{gxp:.08},plots:[1,3,5],
  r:['Sharon makes you move her ashtray to the other end of the balcony. It stays full.',
   'The first tomatoes. Dale eats them straight off the plant and says they need salt.',
   'Sharon posts the boxes online: “Grown with love by our whole family.” The photo shows her hand.',
   'The neighbour below complains about the water. Sharon blames the pigeons. The pigeons are offended.',
   'Mrs Birzer notices the green balcony from the street and puts the flat in her brochure as “garden apartment”.']},
 kitchen:{n:'Kitchenette',ic:'ic:spoon',d:'Two hotplates and a fridge that is only for you. Cooking goes faster and food heals more.',e:{cxp:.1,feed:.05},
  r:['Sharon says your hotplates use “her” electricity. She means the electricity Mrs Birzer pays for.',
   'Dale stands behind you while you cook and tells you what he would do differently. He has never cooked.',
   'Your fridge gets a lock. The lock disappears. So does your cheese.',
   'Sharon tells her friends she taught you to cook. You learnt from a recipe on a crisp packet.',
   'Dale asks for “the usual” every evening now. You do not know what the usual is. He seems happy anyway.']},
 trophy:{n:'Trophy Cabinet',ic:'ic:medal',d:'A glass cabinet for the souvenirs of every boss you beat. Every trophy makes you a little stronger.',e:{troph:.0025},
  r:['Sharon dusts the cabinet for the first time ever, then lets her friends think the trophies are Dale’s.',
   'Dale shows Big Red’s bandana to the man from the meter reading and claims he won it in the war.',
   'Sharon photographs the cabinet for her profile: “Our family is very sporty.”',
   'Dale puts his own trophy in: third place, pub darts, 1994. He moves it to the middle.',
   'A reporter from the local paper asks about the trophies. Sharon gives an interview. You are not mentioned.']},
 gym:{n:'Fitness Corner',ic:'ic:sweatband',d:'A pull-up bar in the door frame and two paint tins as weights. More Max HP.',e:{hpP:.03},
  r:['Dale hangs his jacket on the pull-up bar. That is where it lives now.',
   'Sharon takes a selfie at your bar for her new fitness page. She is holding a doughnut.',
   'Dale tries one press-up “to show you how it’s done”. You help him up afterwards.',
   'Sharon sells a “Pruitt home workout plan” online. It is your plan. It has typos now.',
   'Dale announces he will start training on Monday. He has said this every Monday you have lived here.']}};
const flatSt=():Dict=>st.flat||(st.flat={});
const flatOpen=(s:string)=>{const S=FLAT_SLOTS.find(x=>x.k===s);return!!S&&!!st.flags['boss_'+S.boss]};
const flatIn=(k:string)=>Object.values(flatSt()).find((x:any)=>x&&x.k===k) as any;
const flatLv=(k:string)=>{const x=flatIn(k);return x?x.lv:0};
const flatTroph=()=>Object.values(AR).filter((A:any)=>A.boss&&st.flags['boss_'+A.id]).length;
/* the effect of one build at a step, as stat keys (troph is spread over Damage and Max HP) */
function flatEff(k:string,lv:number):Dict{const F=FLAT[k],o:Dict={};if(!F||!lv)return o;for(const[x,v]of Object.entries(F.e)){if(x==='troph'){const t=v*lv*flatTroph();o.dmgP=(o.dmgP||0)+t;o.hpP=(o.hpP||0)+t}else o[x]=(o[x]||0)+v*lv}
 if(F.plots){const n=F.plots.filter(l=>lv>=l).length;if(n)o.gplot=n}return o}
const flatV=(x:string)=>{let s=0;for(const v of Object.values(flatSt()))if(v&&FLAT[(v as any).k])s+=flatEff((v as any).k,(v as any).lv)[x]||0;return s};
/* combat part, added in stats() */
function flatE():Dict|null{const o:Dict={};let any=false;for(const x of ['offh','feed','hpP','dmgP']){const v=flatV(x);if(v){o[x]=v;any=true}}return any?o:null}
const flatFx=(k:string,lv:number)=>{const e=flatEff(k,lv),L:string[]=[];
 if(e.offh)L.push(`+${+e.offh.toFixed(1)} h offline time`);if(e.tcut)L.push(`shop orders ${pct(e.tcut)} cheaper`);if(e.fxp)L.push(EFF.fxp(e.fxp));if(e.frare)L.push(`${pct(e.frare)} more rare fish`);
 if(e.gplot)L.push(`+${e.gplot} garden bed${e.gplot>1?'s':''}`);if(e.gxp)L.push(`+${pct(e.gxp)} gardening XP`);if(e.cxp)L.push(`+${pct(e.cxp)} cooking XP`);if(e.feed)L.push(incT(e.feed,'food healing'));
 if(FLAT[k].e.troph)L.push(`+${+(FLAT[k].e.troph*lv*100).toFixed(2)}% Damage and Max HP per boss beaten (${flatTroph()} trophies: +${pct(e.dmgP||0)} each)`);else if(e.hpP)L.push(incT(e.hpP,'Max HP'));return L};
function flatBuild(s:string,k:string){const T=flatSt(),c=FLAT_COST[0];if(!flatOpen(s)||T[s]||!FLAT[k]||flatIn(k)||st.coins<c)return false;
 st.coins=r2(st.coins-c);T[s]={k,lv:1};SC=null;dirty=true;note(`${FLAT[k].n} built. ${FLAT[k].r[0]}`,'good',true);return true}
function flatUp(s:string){const x=flatSt()[s];if(!x||!FLAT[x.k]||x.lv>=FLAT_MAX)return false;const c=FLAT_COST[x.lv];if(st.coins<c)return false;
 st.coins=r2(st.coins-c);x.lv++;SC=null;dirty=true;note(`${FLAT[x.k].n} step ${x.lv}. ${FLAT[x.k].r[x.lv-1]}`,'good',true);return true}
function flatTear(s:string){const T=flatSt();if(!T[s])return false;const n=FLAT[T[s].k]?FLAT[T[s].k].n:'It';delete T[s];SC=null;dirty=true;
 note(`${n} is torn out. Dale puts the bits on the pavement with a sign: FREE, GOOD CONDITION.`,'',true);return true}
/* Home tab card */
function flatCard(){if(!FLAT_SLOTS.some(S=>flatOpen(S.k)))return `<div class="card stackv"><h3>Do up the flat</h3><p class="mute small">Once Big Red is gone, Mrs Birzer’s coins could make this flat a bit more yours. Four spots, seven ideas, and Dale and Sharon will take the credit for all of it.</p></div>`;
 const T=flatSt(),row=(S)=>{const x=T[S.k];if(!flatOpen(S.k))return `<div class="slot"><div style="flex:1"><b>${esc(S.n)}</b><div class="nums small">${esc(S.need)} first</div></div></div>`;
  if(x&&FLAT[x.k]){const F=FLAT[x.k],c=FLAT_COST[x.lv];return `<div class="slot" style="align-items:flex-start">${spr(F.ic,28)}<div style="flex:1"><b>${esc(F.n)}</b> <span class="mute small">in ${esc(S.n.charAt(0).toLowerCase()+S.n.slice(1))} · step ${x.lv} / ${FLAT_MAX}</span><div class="nums small">${flatFx(x.k,x.lv).join(', ')}</div>${c?`<div class="nums small mute">Next: ${flatFx(x.k,x.lv+1).join(', ')}</div>`:''}
   ${ui.ftear===S.k?`<div class="row" style="margin-top:6px"><span class="small">Tear it out? All ${x.lv} step${x.lv>1?'s':''} and the coins are lost.</span><button data-a="fltear" data-v="${S.k}">Tear out</button><button data-a="flno">Keep</button></div>`:''}</div>
   <div class="stackv" style="gap:4px">${c?`<button data-a="flup" data-v="${S.k}" ${st.coins>=c?'':'disabled'}><span class="cost ${st.coins>=c?'':'no'}">${money(c)} coins</span></button>`:'<span class="mute">Done</span>'}${ui.ftear===S.k?'':`<button class="small" data-a="flask" data-v="${S.k}">Rebuild</button>`}</div></div>`}
  const free=Object.keys(FLAT).filter(k=>!flatIn(k)),sel=ui.fsel&&ui.fsel.split(':')[0]===S.k?ui.fsel.split(':')[1]:null,c=FLAT_COST[0];
  return `<div class="slot" style="align-items:flex-start;flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>${esc(S.n)}</b> <span class="mute small">empty</span><p class="small mute">${esc(S.d)}</p>
   <div class="row" style="gap:4px;flex-wrap:wrap">${free.map(k=>`<button class="${sel===k?'on':''}" data-a="flsel" data-v="${S.k}:${k}">${spr(FLAT[k].ic,18)} ${esc(FLAT[k].n)}</button>`).join('')}</div>
   ${sel&&FLAT[sel]?`<p class="small" style="margin-top:6px">${esc(FLAT[sel].d)}</p><div class="nums small">Step 1: ${flatFx(sel,1).join(', ')} · step ${FLAT_MAX}: ${flatFx(sel,FLAT_MAX).join(', ')}</div><div class="row" style="margin-top:6px"><button class="go" data-a="flbuild" data-v="${S.k}:${sel}" ${st.coins>=c?'':'disabled'}>Build · <span class="cost ${st.coins>=c?'':'no'}">${money(c)} coins</span></button></div>`:''}</div></div>`};
 return `<div class="card stackv"><h3>Do up the flat</h3><p class="mute small">Four spots, seven ideas: each spot takes one build. Tearing one out to build another loses all its steps. Steps get expensive fast.</p>${FLAT_SLOTS.map(row).join('')}</div>`}
