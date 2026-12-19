/* ---------- Trade tools (docs/berufe-entwurf.md, step 6, part 1).
   A sixth gear slot, "Trade tool", opens once any trade reaches TOOL_LV. Every trade has one tool, made by hand from that trade's own
   materials plus coins (a coin sink, ROADMAP B7) as soon as the trade itself is at TOOL_LV. Only one tool is worn at a time.
   A worn tool gives small combat values (like a pet: they grow with the hero's level) and +TOOL_XP XP in its own trade.
   Its values grow by TOOL_GROW per trade level above TOOL_LV, so only the tool of the trade you master gets better (x2 at level 100).
   Tools are not bag items: they cannot drop, be sold, rerolled or socketed, and they stay when you switch loadouts.
   Tools that drop in the trade areas come with step 7. ---------- */
const TOOL_LV=50,TOOL_GROW=.02,TOOL_XP=.2;
const TOOLS:Dict<{n:string,b:Dict<number>,m:Dict<number>,c:number,grit?:number,d:string}>={
 fish:{n:'Lucky Hook Pendant',b:{acc:5,rare:.2},m:{seashell:20,driftwood:15,fishoil:10},c:15000,
  d:'A bent hook on a bootlace. Gran swears it has caught more fish than she has, and that it once bit a councillor.'},
 cook:{n:'Wooden Spoon Talisman',b:{hp:20,feed:.1},m:{snacks:25},c:15000,
  d:'Pülent’s oldest spoon, burnt black at one end. Worn round the neck, it makes every meal taste like someone cares.'},
 gard:{n:'Thorny Trowel',b:{def:3,regen:.3},m:{fibre:25,beeswax:15},c:15000,
  d:'A trowel with a bramble grown through the handle. Mrs Annen says it chose you, and that you should stop bleeding on her roses.'},
 scav:{n:'Litter Picker Charm',b:{loot:.06,matx:.1},m:{wire:25,screws:20,glass:15},c:15000,
  d:'The claw of a broken litter picker, bent into a charm. It still twitches when something good lies nearby.'},
 jewel:{n:'Cracked Loupe',b:{acc:3,crit:.02},m:{glass:20},grit:40,c:15000,
  d:'Krystal’s first loupe, cracked straight across. Through it, every gem looks flawed and every foe looks breakable.'}};
const toolSt=():{own:Dict<number>,on:string|null}=>st.tool||(st.tool={own:{},on:null});
const toolOpen=()=>Object.keys(PROF).some(k=>PROF[k].s().lv>=TOOL_LV);
const toolLv=(k:string)=>Math.max(TOOL_LV,PROF[k]?PROF[k].s().lv:TOOL_LV);
const toolMul=(k:string)=>(1+TOOL_GROW*(toolLv(k)-TOOL_LV))*(tradeGateHas(k)?TRADE_GATE_MUL:1); /* step 7 stage 3: the gate item of the trade (14j) */
/* the values of a tool at its trade's level (combat values grow with the hero's level like a pet's) */
function toolEff(k:string):Dict{const T=TOOLS[k],m=toolMul(k),b=Object.fromEntries(Object.entries(T.b).map(([s,v])=>[s,v<1?Math.round(v*m*1000)/1000:Math.round(v*m*10)/10]));return growE(b,st.lvl,m)}
function toolE():Dict|null{const k=toolSt().on;return k&&TOOLS[k]&&toolSt().own[k]?toolEff(k):null}
/* +TOOL_XP trade XP for the trade of the worn tool */
function toolXpMul(k:string){const S=st.tool;return S&&S.on===k&&S.own[k]?1+TOOL_XP:1}
const toolCanMake=(k:string)=>{const T=TOOLS[k];return !!T&&!!PROF[k]&&!toolSt().own[k]&&PROF[k].s().lv>=TOOL_LV&&st.coins>=T.c&&hasMats(T.m)&&(st.grit||0)>=(T.grit||0)};
function toolMake(k:string){if(!toolCanMake(k))return false;const T=TOOLS[k],S=toolSt();st.coins=r2(st.coins-T.c);payMats(T.m);if(T.grit)st.grit-=T.grit;S.own[k]=1;if(!S.on)S.on=k;SC=null;dirty=true;return true}
function toolWear(k:string|null){const S=toolSt();if(k&&!S.own[k])return false;S.on=k;SC=null;dirty=true;return true}
const toolLine=(k:string)=>[...effL(toolEff(k)),`+${pct(TOOL_XP)} ${PROF[k].n} XP`].join(', ');
/* the slot row under Equipment (Hero tab) */
function toolSlotRow(){const S=toolSt(),k=S.on&&S.own[S.on]?S.on:null;
 return `<div class="slot">${spr(k?PROF[k].ic:'ic:ring',32,k?undefined:{__all:'#2b3f36'})}<div style="flex:1"><div class="mute small">Trade tool</div>${k?`<b>${esc(TOOLS[k].n)}</b><div class="nums">${toolLine(k)}</div>`:`<span class="mute">${toolOpen()?'Empty: make one under “Trade tools” on the “Home” tab':`Opens when a trade reaches level ${TOOL_LV}`}</span>`}</div>${k?'<button data-a="toolwear" data-v="">Remove</button>':''}</div>`}
/* Home tab card, once the first trade reaches TOOL_LV */
function toolCard(){if(!toolOpen())return '';const S=toolSt();
 return `<div class="card stackv"><h3>Trade tools</h3><p class="mute small">One trade at level ${TOOL_LV} opens the trade tool slot (Hero tab, under Equipment). Each trade has its own tool; you make it from that trade’s materials once the trade is at level ${TOOL_LV}. You wear one at a time. It gives a little in fights and +${pct(TOOL_XP)} XP in its trade, and it gets ${pct(TOOL_GROW)} better with every level of its trade above ${TOOL_LV}, so the tool of the trade you master grows with you.</p>
 ${Object.keys(TOOLS).filter(k=>PROF[k]).map(k=>{const T=TOOLS[k],P=PROF[k],own=!!S.own[k],on=own&&S.on===k,lv=P.s().lv;
  return `<div class="slot" style="${on?'outline:2px solid var(--gold)':''}">${spr(P.ic,28)}<div style="flex:1;min-width:0"><b>${esc(T.n)}</b> <span class="mute small">${esc(P.n)} · level ${lv}</span><p class="small mute">${esc(T.d)}</p><div class="nums">${toolLine(k)}</div>${tradeGateHas(k)?`<div class="small">${esc(TRADE_GATE[k].n)}: values ×${TRADE_GATE_MUL}</div>`:''}
  ${own?'':lv<TOOL_LV?`<div class="small mute">Needs ${esc(P.n)} level ${TOOL_LV}</div>`:`<div class="nums small">${matCost(T.m)}${T.grit?` + <span class="${(st.grit||0)>=T.grit?'':'down'}">${T.grit} Glitter Grit (${st.grit||0})</span>`:''}</div>`}</div>
  ${on?'<span class="mute small">worn</span>':own?`<button data-a="toolwear" data-v="${k}">Wear</button>`:lv>=TOOL_LV?`<button class="go" data-a="toolmake" data-v="${k}" ${toolCanMake(k)?'':'disabled'}>Make · <span class="cost ${st.coins>=T.c?'':'no'}">${fmt(T.c)} c</span></button>`:''}</div>`}).join('')}</div>`}
