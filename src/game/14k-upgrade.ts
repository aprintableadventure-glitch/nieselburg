/* N7 (20.12.2026): upgrading gear +1 to +10 at the Jeweller (Lutz, 19.12.2026: "+5% on all values per step, from the base value, at most +10").
   Opens with Krystal's shop after Big Gaz. Every step makes all numeric values of the item 5% bigger, counted from its own values
   (affixes and engravings included, +10 = x1.5); gems in its sockets and unique effects stay as they are. The level is a field on the item
   (it.up, missing = 0), so older saves load unchanged. An upgrade never fails: it is a coin sink (B7) with a steep price instead of a gamble.
   Price per step n: coins = UPG.c x item level x n^2, circuit boards and cables x n, and from +6 on Glitter Grit from the gem bench.
   Each upgrade gives Jewelcraft XP (UPG.xp x n), so the bench has a steady way to train the trade (N4 finding). Sell value stays. */
const UPG={max:10,step:.05,c:8,m:{board:3,cable:3} as Dict<number>,grit:[0,0,0,0,0,5,10,20,35,50],xp:60};
const upLv=(it:Dict)=>Math.max(0,Math.min(UPG.max,(it&&it.up)||0));
const upX=(it:Dict)=>1+UPG.step*upLv(it);
const upIl=(it:Dict)=>Math.max(1,Math.round(it.il||ITEM_IL[it.id]||(typeof st!=='undefined'&&st?st.lvl:1)));
const upOpen=()=>jewelOpen();
/* the price of the next step (null at +10) */
function upCost(it:Dict):{c:number,m:Dict<number>,grit:number}|null{const n=upLv(it)+1;if(n>UPG.max)return null;
 return{c:Math.round(UPG.c*upIl(it)*n*n),m:Object.fromEntries(Object.entries(UPG.m).map(([k,v])=>[k,v*n])),grit:UPG.grit[n-1]||0}}
const upCan=(it:Dict)=>{if(!upOpen()||!it||!ITEMS[it.id])return false;const P=upCost(it);return !!P&&st.coins>=P.c&&hasMats(P.m)&&(st.grit||0)>=P.grit};
/* one step up; returns false if it is not possible */
function upItem(it:Dict):boolean{if(!upCan(it))return false;const P=upCost(it)!;coin(-(P.c),'upgrade');payMats(P.m);if(P.grit)st.grit-=P.grit;
 it.up=upLv(it)+1;st.upSpent=r2((st.upSpent||0)+P.c);jcXp(UPG.xp*it.up);jewelCnt();SC=null;return true}
/* the "+3" after an item's name */
const upTag=(it:Dict)=>upLv(it)?` <b class="upT" style="color:#ffd36b" title="Upgraded at the Jeweller: +${pct(UPG.step*upLv(it))} on all values">+${upLv(it)}</b>`:'';
/* the Jeweller's upgrade tab: worn gear first, then the bag */
function jewelUpgrade(){const L=[...Object.entries(st.eq).filter(([,it])=>it).map(([,it])=>[it,'worn']),...st.bag.map(it=>[it,'bag'])].filter(([it])=>ITEMS[(it as Dict).id]) as [Dict,string][];
 const row=(it:Dict,w:string)=>{const P=upCost(it),ok=upCan(it),open=ui.up===it.uid;
  const nx=P?Object.fromEntries(Object.entries(tenGrowE({...it,up:upLv(it)+1})).filter(([k,v])=>typeof v==='number'&&EFF[k]&&!KS[k])):null;
  return `<div class="slot">${itemIcon(it)}<div style="flex:1">${iname(it)} <span class="small mute">(${w})</span>${itFold(it,'up'+it.uid)}
  ${open&&P?`<div class="nums small">At +${upLv(it)+1}: ${esc(effL(nx).join(', '))}</div><div class="small">Price: <span class="cost ${st.coins>=P.c?'':'no'}">${fmt(P.c)} c</span>, ${matCost(P.m)}${P.grit?`, <span class="cost ${(st.grit||0)>=P.grit?'':'no'}">${P.grit} grit</span>`:''}</div>`:''}</div>
  <div class="stackv" style="gap:6px">${P?(open?`<button class="go" data-a="upgr" data-v="${it.uid}" ${ok?'':'disabled'}>Upgrade to +${upLv(it)+1}</button>`:`<button data-a="upsel" data-v="${it.uid}" title="See the price and the new values">+${upLv(it)} → +${upLv(it)+1}</button>`):'<span class="small mute">+10, done</span>'}</div></div>`};
 return `<div class="card stackv"><h3>Upgrade gear</h3><p class="mute small">Krystal reinforces worn or bagged gear: every step adds ${pct(UPG.step)} to all values of the item (affixes included), up to +${UPG.max} (+${pct(UPG.step*UPG.max)}). Gems in its sockets stay as they are. It never fails, but every step costs more than the last, and higher item levels cost more. Each upgrade also trains your Jewelcraft.</p>
 ${L.length?`<div class="grid">${L.map(([it,w])=>row(it,w)).join('')}</div>`:'<p class="mute">Nothing to upgrade: wear something or keep it in the bag.</p>'}</div>`}
