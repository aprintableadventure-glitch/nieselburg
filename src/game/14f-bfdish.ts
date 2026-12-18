/* ---------- P7a: the "Before the fight" plate (docs/berufe-entwurf.md, step 2).
   Dishes with bf:1 (DISH in 08-morna-cooking.ts) are not pocket food: you eat one before a fight and its bonus lasts BF_T seconds
   of fighting (only time in a fight counts, like a drink). One plate at a time; eating another replaces it. The plate opens at cooking
   level BF_LV; its time grows with the cooking level (BF_T_UP). With "before every boss" on, a portion of the chosen dish is eaten
   on its own when you challenge a boss and the plate is empty. st.bf = {sel: chosen dish, on: dish being digested, t: seconds left, auto} ---------- */
const BF_LV=10,BF_T=600,BF_T_UP:[number,number][]=[[40,900],[80,1200]];
const bfSt=():{sel:string|null;on:string|null;t:number;auto:number}=>st.bf||(st.bf={sel:null,on:null,t:0,auto:1});
const bfOpen=()=>st.cook.lv>=BF_LV;
const bfDur=()=>BF_T_UP.reduce((t,[L,s])=>st.cook.lv>=L?s:t,BF_T);
const bfDishes=()=>Object.keys(DISH).filter(id=>DISH[id].bf);
const bfActive=()=>{const B=bfSt();return B.t>0&&B.on&&DISH[B.on]?B.on:null};
/* the bonus while the plate is active (stats) */
const bfE=()=>{const id=bfActive();return id?dishBonus(id):null};
/* eat one portion; replaces whatever was on the plate */
function bfEat(id:string,quiet?:boolean){const D=DISH[id];if(!D||!D.bf||!bfOpen()||!((st.stock[id]||0)>0))return false;
 st.stock[id]--;const B=bfSt();B.on=id;B.t=bfDur();SC=null;dirty=true;if(!quiet)note(`Before the fight: ${D.n}. ${effL(dishBonus(id)).join(', ')} for ${fmtT(B.t)} of fighting.`,'good');return true}
/* a boss challenge: eat the chosen dish if the plate is empty */
function bfBoss(){const B=bfSt();if(!B.auto||!B.sel||bfActive())return;if(bfEat(B.sel,true))note(`You eat ${DISH[B.sel].n} before the fight.`,'good')}
/* fight time only */
function bfTick(dt:number){const B=st.bf;if(!B||!(B.t>0))return;B.t-=dt;if(B.t<=0){B.t=0;B.on=null;SC=null;dirty=true;if(!sim)note('The “Before the fight” dish has worn off.','')}}
/* Walentino: the plate, the dish you take along, and the switch for bosses */
function bfCard(){if(!bfOpen())return `<div class="slot"><div style="flex:1"><b>Before the fight</b><div class="nums">From cooking level ${BF_LV}: dishes you eat before a fight, for a bonus over ${fmtT(BF_T)} of fighting. They need herbs from Mrs Annen’s garden.</div></div></div>`;
 const B=bfSt(),on=bfActive(),L=bfDishes().filter(id=>st.cook.lv>=DISH[id].lv);
 return `<div class="card stackv" style="border-color:#4fa64a"><div class="row"><h3 style="flex:1">Before the fight</h3>${on?`<span class="nums">${esc(DISH[on].n)} · ${fmtT(Math.ceil(B.t))} left</span>`:'<span class="mute small">plate empty</span>'}</div>
 <p class="mute small">One dish at a time. Its bonus lasts ${fmtT(bfDur())} of fighting (time outside a fight does not count). Eating another one replaces it.</p>
 ${L.map(id=>{const D=DISH[id],n=st.stock[id]||0,sel=B.sel===id;return `<div class="slot">${spr('plate',28,{y:D.c})}<div style="flex:1"><b>${esc(D.n)}</b>${sel?' <span class="tag" style="color:#4fa64a">TAKE ALONG</span>':''}<div class="nums">${effL(dishBonus(id)).join(', ')} · ${n} at home</div></div>
  <button data-a="bfsel" data-v="${id}" ${sel?'disabled':''} title="The dish eaten before a boss">${sel?'Chosen':'Choose'}</button><button class="go" data-a="bfeat" data-v="${id}" ${n>0?'':'disabled'}>Eat now</button></div>`}).join('')}
 <div class="row"><span class="small" style="flex:1">Eat the chosen dish on its own before every boss, if the plate is empty.</span><button class="${B.auto?'on':''}" data-a="bfauto" aria-pressed="${B.auto?'true':'false'}">${B.auto?'On':'Off'}</button></div></div>`}
/* stage: one line under the food while the plate is active */
const bfLine=()=>{const id=bfActive();return id?`<div class="nums" style="color:#4fa64a">${esc(DISH[id].n)}: ${effL(dishBonus(id)).join(', ')} · ${fmtT(Math.ceil(st.bf.t))} left</div>`:''};
