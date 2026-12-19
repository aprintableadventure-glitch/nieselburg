/* ---------- Jewelcraft level (docs/berufe-entwurf.md, step 5, part 1).
   Jewelcraft is the fifth trade (PROF.jewel): its own level beside Krystal's shop level. Her shop level opens bench work (as before),
   the jewelcraft level is the hero's own skill at it. XP comes from every job at her gem bench (cracking, cutting, fusing, polishing)
   and from the polishing wheel, which runs on its own: it grinds Glass Shards from the bins into Glitter Grit (the design: "glass shards
   for grit, partly instead of cracking"). From level JC_POLISH.lv you can polish a pouch gem yourself: a chance to lift it one tier,
   a risk to break it (it turns into half its grit). The risk falls with the level, and by a quarter from level JC_POLISH.lv30.
   Part 2 adds the cutting mini-game (stop the cut in the green). ---------- */
const JC_XP={crack:10 /* x tier */,cut:80,up:50 /* x tier of the gems fused */,polish:30,wheel:40 /* per shard */};
const jcNeed=(L:number)=>Math.round(5*L**1.6); /* above 50 PROF_STEEP on top (profNeed) */
/* the polishing wheel: every t seconds (any activity, also while away) one Glass Shard becomes grit; it leaves keep shards for the shop orders */
const JC_WHEEL={t:600,grit:2,keep:50};
/* polishing a pouch gem of tier 1..max (index = tier-1): grit and coins per try, chance to go up, chance to break */
const JC_POLISH={lv:10,max:3,grit:[2,5,12],c:[400,1200,3500],up:.35,brk:.25,brkLv:.004 /* less per level above lv */,brkMin:.05,lv30:30,cut30:.75};
/* milestones shown on the bench: level, text, built yet */
const JC_MS:[number,string,number][]=[[1,'The polishing wheel grinds Glass Shards into Glitter Grit',1],[10,'Polishing: lift a pouch gem one tier, at a risk',1],
 [20,'Settings for the shops (coming later)',0],[30,'Break risk a quarter lower',1],[40,'Polish for the shops (coming later)',0],[50,'The vault behind the shop, a pet and a trade trinket (coming later)',0]];
PROF.jewel={n:'Jewelcraft',ic:'ic:gem',who:'Krystal’s gem bench',s:()=>st.jc,need:(L:number)=>jcNeed(L),tab:'jeweller',
 main:'Only a specialist jeweller goes past level 50: engraving stones for the laser shop, the vault behind the counter and, at the very top, master cuts with skills nobody else can make.'};
PROF_SOON.splice(PROF_SOON.indexOf('Jewelcraft'),1);
const jcSt=()=>st.jc||(st.jc={lv:1,xp:0,t:0,on:0});
function jcUp(L:number){note(`Jewelcraft level ${L}!${L===JC_POLISH.lv?' Krystal lets you polish gems yourself now.':''}${L===JC_POLISH.lv30?' Your hands are steadier: polishing breaks fewer gems.':''}`,'good',true);SC=null}
function jcXp(x:number){if(x>0)profXp('jewel',Math.round(x),jcUp)}
/* chance that a polish breaks the gem, at a jewelcraft level */
function jcBrk(L=jcSt().lv){const P=JC_POLISH;return Math.max(P.brkMin,(P.brk-P.brkLv*Math.max(0,L-P.lv))*(L>=P.lv30?P.cut30:1))}
const jcPolishOpen=()=>jewelOpen()&&jcSt().lv>=JC_POLISH.lv;
const jcPolishable=(g:Dict)=>!!(g&&GEMS[g.g]&&g.t>=1&&g.t<=JC_POLISH.max);
const jcPolishOk=(g:Dict)=>jcPolishOpen()&&jcPolishable(g)&&(st.grit||0)>=JC_POLISH.grit[g.t-1]&&st.coins>=JC_POLISH.c[g.t-1];
/* one polish: 'up' (one tier higher), 'break' (gone, half its grit back) or 'same' */
function jcPolish(uid:number):string{const P=gemBag(),g=P.find(x=>x.uid===uid);if(!g||!jcPolishOk(g))return '';const i=g.t-1;
 st.grit-=JC_POLISH.grit[i];st.coins=r2(st.coins-JC_POLISH.c[i]);st.gemSpent=r2((st.gemSpent||0)+JC_POLISH.c[i]);jcXp(JC_XP.polish);jewelCnt();
 const r=R();if(r<JC_POLISH.up){g.t++;SC=null;return 'up'}
 if(r<JC_POLISH.up+jcBrk()){st.gems=P.filter(x=>x.uid!==uid);st.grit=(st.grit||0)+fl((GEM_GRIT[i]||0)/2);if(ui.gsel===uid)ui.gsel=0;SC=null;return 'break'}
 return 'same'}
/* the wheel, from tick(): any activity, also while away; stops at JC_WHEEL.keep shards */
function jcTick(dt:number){if(!jewelOpen())return;const J=jcSt();if(!J.on)return;J.t+=dt;
 while(J.t>=JC_WHEEL.t){if((st.mats.glass||0)<=JC_WHEEL.keep){J.t=JC_WHEEL.t;return}J.t-=JC_WHEEL.t;st.mats.glass--;st.grit=(st.grit||0)+JC_WHEEL.grit;jcXp(JC_XP.wheel);dirty=true}}
/* bench card: level, wheel, polishing, milestones */
function jcCard(){const J=jcSt(),g=st.mats.glass||0,run=J.on&&g>JC_WHEEL.keep,L=gemBag().filter(jcPolishable).sort((a,b)=>b.t-a.t||a.g.localeCompare(b.g));
 return `<div class="card stackv"><h3>${spr('ic:gem',20,{a:JEWEL.c,b:dk(JEWEL.c),c:lt(JEWEL.c)})} Jewelcraft</h3>${profBar('jewel')}
 <p class="mute small">Your own skill at the bench. Every job here (cracking, cutting, fusing, polishing) gives Jewelcraft XP: ${JC_XP.crack} per tier for a crack, ${JC_XP.cut} for a cut, ${JC_XP.up} per tier for a fuse, ${JC_XP.polish} for a polish.</p>
 <div class="row"><span style="flex:1">Polishing wheel: ${J.on?run?`<b>running</b>, next shard in ${Math.max(0,Math.ceil((JC_WHEEL.t-J.t)/60))} min`:`<span class="down">waiting for Glass Shards</span>`:'<span class="mute">off</span>'} <span class="mute small">· 1 Glass Shard → ${JC_WHEEL.grit} grit and ${JC_XP.wheel} XP every ${JC_WHEEL.t/60} minutes, also while you are away; keeps ${JC_WHEEL.keep} shards back for shop orders (you have ${fmt(g)})</span></span><button data-a="jcwheel" aria-pressed="${!!J.on}">${J.on?'Stop the wheel':'Start the wheel'}</button></div>
 ${jcPolishOpen()?`<div class="stackv"><b>Polish a gem</b><p class="mute small">${pct(JC_POLISH.up)} chance it comes out one tier higher (up to ${GEM_TN[JC_POLISH.max]}), ${pct(jcBrk())} chance it breaks into half its grit, otherwise nothing happens. Fusing at Krystal’s is safe but needs ${gemUpNeed()} equal gems.</p>
  ${L.length?`<div class="grid">${L.map(x=>{const i=x.t-1,ok=jcPolishOk(x);return `<div class="slot">${gemIcon(x,24)}<div style="flex:1"><b>${esc(gemName(x))}</b><div class="nums small">${esc(gemShortTxt(x))}</div></div><button class="go" data-a="jcpolish" data-v="${x.uid}" ${ok?'':'disabled'}>Polish · <span class="cost ${(st.grit||0)>=JC_POLISH.grit[i]?'':'no'}">${JC_POLISH.grit[i]} grit</span> <span class="cost ${st.coins>=JC_POLISH.c[i]?'':'no'}">${fmt(JC_POLISH.c[i])} c</span></button></div>`}).join('')}</div>`:`<p class="mute">No pouch gem up to ${GEM_TN[JC_POLISH.max-1]} to polish.</p>`}</div>`:`<p class="mute small">Level ${JC_POLISH.lv}: you may polish gems yourself.</p>`}
 <div class="stackv">${JC_MS.map(([lv,t,b])=>`<div class="small ${J.lv>=lv&&b?'':'mute'}">${J.lv>=lv&&b?'✓':'○'} Level ${lv}: ${esc(t)}</div>`).join('')}</div></div>`}
