/* ---------- Jewelcraft level (docs/berufe-entwurf.md, step 5, part 1).
   Jewelcraft is the fifth trade (PROF.jewel): its own level beside Krystal's shop level. Her shop level opens bench work (as before),
   the jewelcraft level is the hero's own skill at it. XP comes from every job at her gem bench (cracking, cutting, fusing, polishing)
   and from the polishing wheel, which runs on its own: it grinds Glass Shards from the bins into Glitter Grit (the design: "glass shards
   for grit, partly instead of cracking"). From level JC_POLISH.lv you can polish a pouch gem yourself: a chance to lift it one tier,
   a risk to break it (it turns into half its grit). The risk falls with the level, and by a quarter from level JC_POLISH.lv30.
   Part 2 adds the cutting mini-game (stop the cut in the green, JC_HAND below). ---------- */
const JC_XP={crack:10 /* x tier */,cut:80,up:50 /* x tier of the gems fused */,polish:30,wheel:40 /* per shard */};
const jcNeed=(L:number)=>Math.round(5*L**1.6); /* above 50 PROF_STEEP on top (profNeed) */
/* the polishing wheel: every t seconds (any activity, also while away) one Glass Shard becomes grit; it leaves keep shards for the shop orders */
const JC_WHEEL={t:600,grit:2,keep:50};
/* polishing a pouch gem of tier 1..max (index = tier-1): grit and coins per try, chance to go up, chance to break */
const JC_POLISH={lv:10,max:3,grit:[2,5,12],c:[400,1200,3500],up:.35,brk:.25,brkLv:.004 /* less per level above lv */,brkMin:.05,lv30:30,cut30:.75};
/* milestones shown on the bench: level, text, built yet */
const JC_MS:[number,string,number][]=[[1,'The polishing wheel grinds Glass Shards into Glitter Grit',1],[1,'Sort the scrap tray for XP, instead of fighting',1],[10,'Polishing: lift a pouch gem one tier, at a risk',1],
 [10,'Cut by hand: stop the cut in the green',1],[20,'Settings for the shops (coming later)',0],[30,'Break risk a quarter lower',1],[40,'Polish for the shops (coming later)',0],[50,'The Cracked Loupe, your trade tool (Home tab)',1],[50,'The Vault: The Back Yard opens on the trade grounds map',1]];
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
 st.grit-=JC_POLISH.grit[i];coin(-(JC_POLISH.c[i]),'gems');st.gemSpent=r2((st.gemSpent||0)+JC_POLISH.c[i]);jcXp(JC_XP.polish);jewelCnt();
 const r=R();if(r<JC_POLISH.up){g.t++;SC=null;return 'up'}
 if(r<JC_POLISH.up+jcBrk()){st.gems=P.filter(x=>x.uid!==uid);st.grit=(st.grit||0)+fl((GEM_GRIT[i]||0)/2);if(ui.gsel===uid)ui.gsel=0;SC=null;return 'break'}
 return 'same'}
/* part 2: the cutting mini-game ("cut by hand"). A stock of steady-hand cuts (one every t seconds of real time, up to max, like the bins
   you rummage by hand). Pick a pouch gem you could polish; the cut runs along a bar, there and back. Stop it in the green: the gem comes
   out one tier higher and you get xpG times the polish XP. In the amber nothing happens; in the red at the ends it breaks into half its
   grit. Costs the polish grit but no coins. The green grows with the level, better gems run faster. No R(): where the green sits comes
   from the gem's id, the stop from the clock, so the fight dice stay the same. */
const JC_HAND={lv:10,t:900,max:3,ms:[1800,1500,1200] /* one sweep there and back, by tier */,g:.12,gLv:.003,gMax:.3,y:.18,edge:.06,xpG:2};
type JcCut={uid:number;t0:number;ms:number;c:number;w:number;gr:number};
const jcHand=()=>{const J=jcSt() as any;if(!J.h)J.h={n:1,t:Date.now(),g:null as JcCut|null,games:0,green:0};return J.h};
/* add the fresh cuts since the last look */
function jcHandSync(now=Date.now()){const H=jcHand(),ms=JC_HAND.t*1000;if(H.n>=JC_HAND.max){H.t=now;return H}
 if(!(H.t<=now))H.t=now;const k=fl((now-H.t)/ms);if(k>0){H.n=Math.min(JC_HAND.max,H.n+k);H.t=H.n>=JC_HAND.max?now:H.t+k*ms}return H}
const jcHandOpen=()=>jewelOpen()&&jcSt().lv>=JC_HAND.lv;
/* width of the green at a level */
const jcGreen=(L=jcSt().lv)=>Math.min(JC_HAND.gMax,JC_HAND.g+JC_HAND.gLv*Math.max(0,L-JC_HAND.lv));
/* where the marker is (0..1) at a time: a triangle wave, one sweep there and back per ms */
function jcHandPos(g:JcCut,now=Date.now()){const p=(((now-g.t0)%g.ms)+g.ms)%g.ms/g.ms;return p<.5?p*2:2-p*2}
/* green, amber or red for a marker position */
function jcZone(g:JcCut,pos:number){const d=Math.abs(pos-g.c);return d<=g.w/2?'green':d<=g.w/2+JC_HAND.y?'amber':'red'}
const jcHandOk=(x:Dict)=>jcHandOpen()&&jcPolishable(x)&&(st.grit||0)>=JC_POLISH.grit[x.t-1];
function jcHandStart(uid:number,now=Date.now()){const H=jcHandSync(now);if(H.g||H.n<1)return false;const x=gemBag().find(q=>q.uid===uid);if(!x||!jcHandOk(x))return false;
 const w=jcGreen(),m=w/2+JC_HAND.y+JC_HAND.edge,c=m+((uid*7919)%1000)/1000*(1-2*m);
 st.grit-=JC_POLISH.grit[x.t-1];H.n--;if(H.n===JC_HAND.max-1)H.t=now;H.g={uid,t0:now,ms:JC_HAND.ms[x.t-1]||JC_HAND.ms[0],c:r2(c),w:r2(w),gr:JC_POLISH.grit[x.t-1]};SC=null;return true}
/* stop the cut: 'up', 'same' or 'break' ('' if nothing runs; a gem that left the pouch meanwhile gives the cut and the grit back) */
function jcHandStop(now=Date.now()):string{const H=jcHand(),g:JcCut|null=H.g;if(!g)return '';H.g=null;SC=null;const P=gemBag(),x=P.find(q=>q.uid===g.uid);
 if(!x||!jcPolishable(x)){H.n=Math.min(JC_HAND.max,H.n+1);st.grit=(st.grit||0)+(g.gr||0);return ''}
 const z=jcZone(g,jcHandPos(g,now)),i=x.t-1;H.games=(H.games||0)+1;jewelCnt();
 if(z==='green'){x.t++;H.green=(H.green||0)+1;jcXp(JC_XP.polish*JC_HAND.xpG);return 'up'}
 jcXp(JC_XP.polish);if(z==='red'){st.gems=P.filter(q=>q.uid!==g.uid);st.grit=(st.grit||0)+fl((GEM_GRIT[i]||0)/2);if(ui.gsel===g.uid)ui.gsel=0;return 'break'}
 return 'same'}
/* the bar: red ends, amber, green; the marker runs by CSS, started where the clock says (negative delay) so a redraw does not jump */
function jcBar(g:JcCut){const y=JC_HAND.y,a0=Math.max(0,g.c-g.w/2-y),g0=g.c-g.w/2,g1=g.c+g.w/2,a1=Math.min(1,g1+y),P=(v:number)=>(v*100).toFixed(1)+'%';
 return `<div class="jcbar" role="img" aria-label="The cut runs along the bar; the green part is from ${P(g0)} to ${P(g1)}"><i class="jcz amb" style="left:${P(a0)};width:${P(a1-a0)}"></i><i class="jcz grn" style="left:${P(g0)};width:${P(g.w)}"></i><i class="jcm" style="animation-duration:${g.ms/2}ms;animation-delay:-${(Date.now()-g.t0)%g.ms}ms"></i></div>`}
function jcHandCard(){const H=jcHandSync(),g:JcCut|null=H.g,x=g?gemBag().find(q=>q.uid===g.uid):null,L=gemBag().filter(jcPolishable).sort((a,b)=>b.t-a.t||a.g.localeCompare(b.g));
 const next=H.n<JC_HAND.max?` · next in ${Math.max(1,Math.ceil((H.t+JC_HAND.t*1000-Date.now())/60000))} min`:'';
 return `<div class="stackv"><b>Cut by hand</b><p class="mute small">Krystal lets you work the wheel yourself. The cut runs along the bar: stop it in the <span class="up">green</span> and the gem comes out one tier higher (${JC_HAND.xpG}× the XP), in the amber nothing happens, at the red ends it breaks into half its grit. Costs the polish grit, no coins. The green is ${pct(jcGreen())} wide at your level and grows with it; better gems run faster.</p>
 <div class="row small"><span style="flex:1">Steady hands: <b>${H.n} / ${JC_HAND.max}</b>${next}</span>${H.games?`<span class="mute">${H.green||0} of ${H.games} cuts in the green</span>`:''}</div>
 ${g&&x?`<div class="stackv"><div class="row">${gemIcon(x,24)}<b style="flex:1">${esc(gemName(x))}</b></div>${jcBar(g)}<button class="go" data-a="jcstop">Stop the cut</button></div>`
 :L.length?`<div class="grid">${L.map(q=>`<div class="slot">${gemIcon(q,24)}<div style="flex:1"><b>${esc(gemName(q))}</b><div class="nums small">${esc(gemShortTxt(q))}</div></div><button data-a="jchand" data-v="${q.uid}" ${H.n>=1&&jcHandOk(q)?'':'disabled'}>Cut by hand · <span class="cost ${(st.grit||0)>=JC_POLISH.grit[q.t-1]?'':'no'}">${JC_POLISH.grit[q.t-1]} grit</span></button></div>`).join('')}</div>`:''}</div>`}
/* scrap tray (21.12.2026, N4 finding: jewelcraft had no session, so nobody reached 50 and The Vault stayed shut): an activity like cooking at the
   Walentino. Krystal sells you her tray of broken costume jewellery from house clearances, piece by piece; you sort the glass from the real stones.
   One piece every jcTrayT() seconds (faster with the level), coins per piece c0+c1*L, XP x0+x1*L, a grit chance per piece. Stops when the coins run out. */
const JC_TRAY={t:12,tLv:.008 /* faster per level */,tMin:5,c0:2,c1:.1,x0:4,x1:.12,grit:.1};
const jcTrayT=(L=jcSt().lv)=>Math.max(JC_TRAY.tMin,JC_TRAY.t*(1-JC_TRAY.tLv*(L-1)));
const jcTrayC=(L=jcSt().lv)=>r2(JC_TRAY.c0+JC_TRAY.c1*L);
const jcTrayX=(L=jcSt().lv)=>JC_TRAY.x0+JC_TRAY.x1*L;
/* one sorted piece; false (and the session ends) without the coins */
function jcTrayOne():boolean{const c=jcTrayC();if(st.coins<c){st.act=null;note('Out of coins for the scrap tray. Krystal pulls it back across the counter: “Pay as you sort, darling.”','bad',true);dirty=true;return false}
 coin(-c,'gems');const J=jcSt() as any;J.tray=(J.tray||0)+1;if(R()<JC_TRAY.grit)st.grit=(st.grit||0)+1;jcXp(jcTrayX());dirty=true;return true}
function jcTrayCard(){const on=st.act&&st.act.k==='jcw',J=jcSt() as any;
 return `<div class="row"><span style="flex:1"><b>Scrap tray</b> <span class="mute small">· Krystal’s tray of broken costume jewellery from house clearances. Sort the glass from the stones: one piece every ${r2(jcTrayT())} s for ${money(jcTrayC())} coins, ${r2(jcTrayX())} Jewelcraft XP each, ${pct(JC_TRAY.grit)} chance of 1 grit. Faster and better paid with your level. Instead of fighting.${J.tray?` ${fmt(J.tray)} ${J.tray===1?'piece':'pieces'} sorted.`:''}</span></span><button class="${on?'on':'go'}" data-a="${on?'stop':'jcw'}" ${on||st.coins>=jcTrayC()?'':'disabled'}>${on?'Stop sorting':'Sort the tray'}</button></div>`}
/* the wheel, from tick(): any activity, also while away; stops at JC_WHEEL.keep shards */
function jcTick(dt:number){if(!jewelOpen())return;const J=jcSt();if(!J.on)return;J.t+=dt;
 while(J.t>=JC_WHEEL.t){if((st.mats.glass||0)<=JC_WHEEL.keep){J.t=JC_WHEEL.t;return}J.t-=JC_WHEEL.t;st.mats.glass--;st.grit=(st.grit||0)+JC_WHEEL.grit;jcXp(JC_XP.wheel);dirty=true}}
/* bench card: level, wheel, polishing, milestones */
function jcCard(){const J=jcSt(),g=st.mats.glass||0,run=J.on&&g>JC_WHEEL.keep,L=gemBag().filter(jcPolishable).sort((a,b)=>b.t-a.t||a.g.localeCompare(b.g));
 return `<div class="card stackv"><h3>${spr('ic:gem',20,{a:JEWEL.c,b:dk(JEWEL.c),c:lt(JEWEL.c)})} Jewelcraft</h3>${profBar('jewel')}
 <p class="mute small">Your own skill at the bench. Every job here (sorting, cracking, cutting, fusing, polishing) gives Jewelcraft XP: ${JC_XP.crack} per tier for a crack, ${JC_XP.cut} for a cut, ${JC_XP.up} per tier for a fuse, ${JC_XP.polish} for a polish.</p>
 <div class="row"><span style="flex:1">Polishing wheel: ${J.on?run?`<b>running</b>, next shard in ${Math.max(0,Math.ceil((JC_WHEEL.t-J.t)/60))} min`:`<span class="down">waiting for Glass Shards</span>`:'<span class="mute">off</span>'} <span class="mute small">· 1 Glass Shard → ${JC_WHEEL.grit} grit and ${JC_XP.wheel} XP every ${JC_WHEEL.t/60} minutes, also while you are away; keeps ${JC_WHEEL.keep} shards back for shop orders (you have ${fmt(g)})</span></span><button data-a="jcwheel" aria-pressed="${!!J.on}">${J.on?'Stop the wheel':'Start the wheel'}</button></div>
 ${jcTrayCard()}
 ${jcPolishOpen()?`<div class="stackv"><b>Polish a gem</b><p class="mute small">${pct(JC_POLISH.up)} chance it comes out one tier higher (up to ${GEM_TN[JC_POLISH.max]}), ${pct(jcBrk())} chance it breaks into half its grit, otherwise nothing happens. Fusing at Krystal’s is safe but needs ${gemUpNeed()} equal gems.</p>
  ${L.length?`<div class="grid">${L.map(x=>{const i=x.t-1,ok=jcPolishOk(x);return `<div class="slot">${gemIcon(x,24)}<div style="flex:1"><b>${esc(gemName(x))}</b><div class="nums small">${esc(gemShortTxt(x))}</div></div><button class="go" data-a="jcpolish" data-v="${x.uid}" ${ok?'':'disabled'}>Polish · <span class="cost ${(st.grit||0)>=JC_POLISH.grit[i]?'':'no'}">${JC_POLISH.grit[i]} grit</span> <span class="cost ${st.coins>=JC_POLISH.c[i]?'':'no'}">${fmt(JC_POLISH.c[i])} c</span></button></div>`}).join('')}</div>`:`<p class="mute">No pouch gem up to ${GEM_TN[JC_POLISH.max-1]} to polish.</p>`}</div>`:`<p class="mute small">Level ${JC_POLISH.lv}: you may polish or cut gems yourself.</p>`}${jcHandOpen()?jcHandCard():''}
 <div class="stackv">${JC_MS.map(([lv,t,b])=>`<div class="small ${J.lv>=lv&&b?'':'mute'}">${J.lv>=lv&&b?'✓':'○'} Level ${lv}: ${esc(t)}</div>`).join('')}</div></div>`}
