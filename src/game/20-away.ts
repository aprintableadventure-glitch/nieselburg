/* ---------- time away: a closed or locked tab, or a background tab the browser slows down. The time is simulated in one go
   (up to the offline limit) and summed up; the summary shows once the game is visible again ---------- */
let away=null;
const snapAway=()=>({food:st.meat+st.steak+st.pantry,coins:st.coins,lvl:st.lvl,bag:st.bag.length,k:Object.values(st.kills).reduce((x,y)=>x+y,0),cl:AREAS.filter(A=>done(A.id)).length,stamps:st.logN||0,jobs:st.jobs.filter(j=>j.p>=j.n).length,
 act:st.act?st.act.k:null,fish:st.cnt.fish||0,cook:st.cnt.cook||0,mats:Object.values((st.mats||{}) as Dict<number>).reduce((x,y)=>x+y,0),gems:(st.gems||[]).length,prof:Object.fromEntries(Object.keys(PROF).map(k=>[k,(PROF[k].s()||{}).lv||1]))});
const plur=(n:number,one:string,many=one+'s')=>`${n.toLocaleString('en-GB')} ${n===1?one:many}`;
/* what changed between two snapshots, one line each; fishing, cooking and the other trades count too */
function awayLines(b,n){const L:string[]=[],up=(k:string)=>n[k]-b[k];
 if(up('k')>0)L.push(`${plur(up('k'),'monster')} defeated`);if(up('lvl')>0)L.push(`Level ${b.lvl} → ${n.lvl} (+${plur(up('lvl'),'talent point')})`);
 if(up('fish')>0)L.push(`${plur(up('fish'),'catch','catches')} at the fountain`);if(up('cook')>0)L.push(`${plur(up('cook'),'portion')} cooked`);
 for(const k in n.prof)if(n.prof[k]>b.prof[k])L.push(`${PROF[k].n} level ${b.prof[k]} → ${n.prof[k]}`);
 if(n.coins!==b.coins)L.push(`${n.coins>b.coins?'+':'−'}${money(Math.abs(n.coins-b.coins))} coins`);if(up('bag')>0)L.push(`${plur(up('bag'),'new item')} in your bag`);if(up('mats')>0)L.push(`+${plur(up('mats'),'material')}`);if(up('gems')>0)L.push(`+${plur(up('gems'),'gem')}`);if(up('food')>0)L.push(`+${up('food')} meat (raw or cooked)`);
 if(up('cl')>0)L.push(`${plur(up('cl'),'area')} cleared`);if(up('stamps')>0)L.push(`+${plur(up('stamps'),'logbook stamp')}`);if(up('jobs')>0)L.push(`${n.jobs} of Mrs Birzer’s jobs ready to collect`);
 return L}
function runAway(sec){if(!away)away={real:0,simd:0,b:snapAway(),capH:OFF_BASE};away.real+=sec;if(!st.act)return;
 const capH=OFF_BASE+stats().offh,run=Math.min(sec,Math.max(0,capH*3600-away.simd));away.capH=capH;
 sim=true;awayRun=true;for(let t=0;t<run&&st.act;t+=.25)tick(.25);sim=false;awayRun=false;away.simd+=run;SC=null;dirty=true}
/* 0.127 (Ari): the Gazette gets a front page: a newsprint photo of the hero where the work was done, and small ads from the tenants and the street */
function gazPic(){const aid=st.act&&st.act.a&&AR[st.act.a]&&BG[st.act.a]?st.act.a:'hall';
 return `<figure class="gpic"><div class="gphoto" style="background-image:url(${bgUrl(aid,false)})"><div class="ghero">${heroSpr(72)}</div></div><figcaption>Our photographer, in ${esc(AR[aid]?AR[aid].n:'the block')}. The caretaker declined to smile.</figcaption></figure>`}
const GAZ_ADS={zomaco:'ZOMACO: new drop in store. The old drop is also in store. It is the same drop.',phone:'PHONE DAMAGE: screens fixed while you wait. Waiting not included.',
 laser:'KERFUFFLE LASERWORKS: your name on anything. Spelling extra.',batrick:'BATRICK’S JOINERY: measure twice, invoice once. Not Patrick.',vend:'VEND & PRAY: a new machine on the ground floor. Uncle Ray says hello (in writing).',second:'SECOND CHANCE: we take it apart so you don’t have to. Hedda does not do refunds, only repairs.',spoke:'SPOKE & SONS: chains, rims, armour. Sons not included.',display:'DISPLAY DOCTOR: screens fixed, gadgets improved. Not a real doctor. Real results.',copy:'COPYFIX: copies, flyers, notices, laminating. No passport photos. Please stop asking about passport photos.',grill:'GLÜCK’S GRILL: fish, prawns, mixed grill. Boxes keep for ever. Luck not included.'};
function gazAds(){const L=[...regionAds(),...st.ten.slots.filter(id=>id&&GAZ_ADS[id]).map(id=>GAZ_ADS[id]),...(st.flags.bigred?['MORNA: the meal deal is back. Gloria at the till, as ever.']:[]),...(st.flags.walentino||st.cook&&st.cook.lv>1?['RISTORANTE WALENTINO: kitchen help wanted. Wages to be discussed, never.']:[]),
  'FOR RENT: unit on the ground floor. Ask Mrs Birzer. Bring references, and references for the references.','LOST: one sense of purpose, last seen near the bus shelter. No reward.'];
 const pick:string[]=[];while(pick.length<3&&L.length){pick.push(L.splice(fl(R()*L.length),1)[0])}
 return `<div class="gads"><b>Classifieds</b>${pick.map(x=>`<div>${esc(x)}</div>`).join('')}</div>`}
function showAway(){if(!away)return;const a=away,b=a.b,n=snapAway(),L=[];away=null;if(a.real<60)return;
 L.push(...awayLines(b,n));if(!L.length&&(st.act||!b.act))return; /* whatever you were doing has stopped: say so, even without numbers */
 if(!st.act)L.push('Your hero is back at home now.');
 const h=fl(a.real/3600),mi=fl(a.real%3600/60);
 const A=st.act&&st.act.a&&AR[st.act.a],k=n.k-b.k,at=A?' at '+A.n:'',cn=clsActive()?clsName(st.cls):null,pick=L2=>L2[fl(R()*L2.length)];
 /* 0.119: more headlines and sub-lines for the Gazette */
 const hl=n.lvl>b.lvl?pick([`Local caretaker reaches level ${n.lvl}. Landlady says she “always believed in the lad”`,`Level ${n.lvl}: block’s youngest employee “still not on the payroll”`,`Caretaker levels up to ${n.lvl}. Dale reportedly looked away from the telly`,`“Level ${n.lvl}? Never heard of him,” says council`,`Kid from the Pruitt flat now level ${n.lvl}. Social services “will look into it eventually”`,`Caretaker hits level ${n.lvl}; Mrs Birzer hits the rent button`])
  :n.cl>b.cl?pick([`Another corner of Nieselburg “cleaned up”. Rents follow shortly`,`Caretaker clears new ground. Estate agents circle`,`Area cleared overnight. Mrs Birzer unveils plaque with her own name on it`])
  :k>0?pick([`${plur(k,'pest')} cleared${at}. Mrs Birzer takes the credit`,`${plur(k,'problem')} solved${at}, paid per problem, barely`,`Night shift: ${plur(k,'foe')} sent packing${at}`,`${plur(k,'nuisance')} fewer${at}. Residents unsure who to thank, thank Mrs Birzer`,`Caretaker works through the night${at}. Overtime “not a thing”, says landlady`,`${plur(k,'pest')} down${at}. Pigeons call emergency meeting`,`Peace and quiet returns${at}, ${plur(k,'time')} over`])
  :n.coins>b.coins?pick([`Caretaker’s savings grow. Sharon asks about “board and lodging”`,`Coins pile up in box room. Dale “just looking”`,`Local child richer than local council, sources say`])
  :pick([`Quiet night on the block. Nobody can explain why`,`Nothing happened. Mrs Birzer blames the youth`,`Caretaker slept. Block survived. Experts baffled`,`Slow news day: kettle boiled at number 14`]);
 const sub=pick(['Residents report fewer droppings, more rent','Council says it was “aware of the situation”','Pigeons decline to comment','Mrs Birzer unavailable, “busy with investments”','Sharon “borrows” the paper for the crossword','Dale reads only the property section, aloud','Bench Council issues statement on a beer mat','Gloria at Morna says the kid always pays in coppers','Pülent demands to know who parked outside the Walentino','Mrs Annen’s roses “unharmed, thank you for asking”','Old people’s home requests more pigeons','Letters page: “Who IS this caretaker?”','Weather: drizzle, followed by drizzle','Mrs Birzer’s rent increase “unrelated”, says Mrs Birzer','The kid from the second floor has already updated her wiki',
  ...(cn?[`Neighbours now call the caretaker “the ${cn}”`,`“The ${cn}” strikes again, say lads at the bus stop`]:[]),...(n.lvl>b.lvl?['Talent point spent before the ink was dry']:[])]);
 /* W2: a step you took (boss, lodger, region, side) makes the headline of the next paper, with a short article */
 const N=paperNext();
 $('#modal').innerHTML=`<div class="modal"><div class="card stackv gazette"><div class="mast">The Nieselburg Gazette</div><div class="gline"><span>${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</span><span>Price: 1 coin (Mrs Birzer’s)</span></div><h2 class="ghead">${esc(N?N.head:hl)}</h2><p class="gsub">${esc(N?N.sub:sub)}</p>${N?`<p class="small">${esc(N.t)}</p><h3 class="small">${esc(hl)}</h3>`:''}<p class="mute small">Our reporter was away for ${h?h+' h ':''}${mi} min${a.real>a.capH*3600?` (the paper only covers ${a.capH} h)`:''}. The numbers:</p><p class="mute small">Nobody watching means slow work: time away earns ${Math.round(OFFLINE.xp*100)}% XP and ${Math.round(OFFLINE.drop*100)}% of the finds.</p><div class="gfront">${gazPic()}<div class="gcols">${L.map(x=>`<div>${esc(x)}</div>`).join('')}</div></div>${gazAds()}<button class="go" data-a="close">Read on, get back to work</button></div></div>`}

