/* ---------- Morna: an independent discounter across the road. Every coin spent there counts towards your standing with Gloria at the till (LOYAL),
   which opens more shelves and gives a discount. Bags (up) are bought once; food goes into your stock at home ---------- */
const LOYAL=[{n:'New Face',at:0,disc:0,g:'Gloria scans your things without looking up.'},{n:'Regular',at:250,disc:.05,g:'Gloria nods at you. In this shop, that is a lot.'},
 {n:'Loyalty Card',at:1000,disc:.05,g:'Gloria hands you a loyalty card with your name spelled almost right.'},{n:'First-Name Terms',at:3000,disc:.1,g:'“Alright, love,” says Gloria, and means it.'},
 {n:'Family',at:10000,disc:.15,g:'Gloria keeps things back for you under the counter. Mrs Birzer would hate this.'}];
const SHOP=[{id:'energy',lv:0,cost:20},{id:'chips',lv:0,cost:30},{id:'kebab',lv:1,cost:60},
 {id:'mealdeal',lv:3,cost:80},
 {id:'tomato',lv:0,cost:5},{id:'flour',lv:0,cost:4},{id:'pasta',lv:0,cost:6},{id:'coffee',lv:0,cost:8},{id:'cheese',lv:1,cost:10},{id:'fish',lv:1,cost:15},{id:'mushroom',lv:1,cost:10},{id:'prawns',lv:2,cost:25},{id:'mascarpone',lv:2,cost:20},
 {id:'rod',lv:0,cost:200,n:'Fishing Rod',up:{rod:1},ic:'rod',fishing:1},{id:'bait',lv:0,cost:1.4,fishing:1},{id:'float1',lv:1,cost:600,n:'Bright Float',up:{float:1},ic:'rod',fishing:1},{id:'float2',lv:2,cost:2500,n:'Lucky Float',up:{float:1},ic:'rod',fishing:1}];
/* gadgets against boss abilities (roadmap I2, 14.12.2026): bought at Morna, one is used up automatically when you challenge its boss.
   k = the boss ability it blocks (MECH), n2 = how many times in that fight; boss values stay as they are */
const GADGET:Dict<{n:string,ic:string,boss:string,k:string,n2:number,cost:number,lv:number,d:string,fac?:string,g?:string}>={picker:{n:'Long Litter Picker',ic:'picker',boss:'pidge',k:'swarm',n2:2,cost:120,lv:1,d:'Wave it at the flock: the first 2 swoops hit nothing.'},
 whistle:{n:'Referee’s Whistle',ic:'whistle',boss:'eileen',k:'carer',n2:2,cost:400,lv:2,d:'One blast and the first 2 carers turn back at the door.'},
 umbrella:{n:'Golf Umbrella',ic:'umbrella',boss:'gaz',k:'cans',n2:3,cost:400,lv:2,d:'Catches the first 3 cans from the gang.'},
 /* F1 part 6: sold by your faction's trader in the region (fac), against the rival faction's later bosses; no Morna loyalty */
 cones:{n:'Stack of Traffic Cones',ic:'lollysign',boss:'optimiser',k:'route',n2:1,cost:2000,lv:0,fac:'union',d:'The first van brakes for the cones and misses you.'},
 headtorch:{n:'Union Head Torch',ic:'torch',boss:'unit9',k:'dark',n2:1,cost:2000,lv:0,fac:'union',d:'The first time the lights go out, you can still see Unit 9.'},
 chock:{n:'Wheel Chock',ic:'pad',boss:'twins',k:'twins',n2:1,cost:2000,lv:0,fac:'mgmt',d:'Jams the pallet jack when the second twin takes over: no speed-up for the first 15 seconds.'},
 awayday:{n:'Mandatory Away-Day Invite',ic:'clipboard',boss:'horst',k:'rally',n2:1,cost:2000,lv:0,fac:'mgmt',d:'The first member who comes to join the picket gets sent to a team-building day instead.'},
 /* R2 Stadtalt part 11: the Stadtalt traders' gadgets. g = the fight line when the gadget blocks the ability (default: the Hafenost line) */
 permit:{n:'Pre-Approved Planning Permit',ic:'card',boss:'inspector',k:'route',n2:1,cost:2000,lv:0,fac:'syndicate',d:'Hold it up to the first preservation order: it does not freeze you.',g:'The inspector reaches for a preservation order, reads your permit and puts it back'},
 ringlight:{n:'Battery Ring Light',ic:'torch',boss:'founder',k:'dark',n2:1,cost:2000,lv:0,fac:'syndicate',d:'The first time the candles go out, the ring light keeps the founder lit.',g:'The candles gutter out, but your ring light keeps the founder lit like a listing photo'},
 dndsign:{n:'Do Not Disturb Sign',ic:'chalkboard',boss:'cleaningcrew',k:'twins',n2:1,cost:2000,lv:0,fac:'heritage',d:'Hang it on the door when the night crew clocks in: no speed-up for the first 15 seconds.',g:'The night crew clocks in, sees the Do Not Disturb Sign and waits outside for a while'},
 petition:{n:'Rent Control Petition',ic:'newspaper',boss:'algorithm',k:'rally',n2:1,cost:2000,lv:0,fac:'heritage',d:'The first price surge stops at your petition with four hundred signatures.',g:'The Algorithm tries a price surge, finds four hundred signatures in the way and recalculates'},
 /* R3 part 11: the Hofamstadt traders' gadgets */
 feltmuff:{n:'Felt Clapper Cover',ic:'beanie',boss:'lastbell',k:'twins',n2:1,cost:2000,lv:0,fac:'lofts',d:'Goes over the clapper when the bell rings last orders: no speed-up for the first 15 seconds.',g:'The bell rings last orders, but the felt cover turns it into a polite cough'},
 showerdrain:{n:'Walk-In Shower Drain',ic:'lid',boss:'highwater',k:'rally',n2:1,cost:2000,lv:0,fac:'lofts',d:'The first brick of water runs off through forty centimetres of brushed steel.',g:'The water rises one brick, finds your designer drain and goes back down'},
 bandpermit:{n:'Brass Band Permit',ic:'newspaper',boss:'noiseletter',k:'route',n2:1,cost:2000,lv:0,fac:'regulars',d:'Signed in 1974 and never cancelled: the first complaint read out loud does not count.',g:'The Noise Complaint clears its throat, reads your permit from 1974 and has to start again'},
 beerlantern:{n:'Beer Garden Lantern',ic:'torch',boss:'showhome',k:'dark',n2:1,cost:2000,lv:0,fac:'regulars',d:'The first time the flat dims the lights, you can still tell the walls apart.',g:'The flat dims the lights to “intimate”, but your beer garden lantern has never been intimate'},
 /* R4 part 11: the Berggalgen traders' gadgets */
 rebuttal:{n:'Letter of Rebuttal',ic:'newspaper',boss:'reviewer2',k:'route',n2:1,cost:2000,lv:0,fac:'collective',d:'Eleven polite pages that all say no: the first scathing remark does not reach you.',g:'Reviewer Number Two uncaps the red pen, is handed your Letter of Rebuttal and has to read it first'},
 readinglamp:{n:'Clip-On Reading Lamp',ic:'torch',boss:'selfgrant',k:'dark',n2:1,cost:2000,lv:0,fac:'collective',d:'The first time the application switches to small print, you can read every word of it.',g:'The application switches to small print, but with your reading lamp it is only print'},
 rubbergloves:{n:'Box of Rubber Gloves',ic:'gloves',boss:'dishrota',k:'twins',n2:1,cost:2000,lv:0,fac:'labadmin',d:'One pair for everybody when the rota starts again from the top: no speed-up for the first 15 seconds.',g:'The rota starts again from the top, finds a box of rubber gloves and spends a while looking for its size'},
 stopwatch:{n:'Speaking-Time Stopwatch',ic:'watch',boss:'sharedfridge',k:'rally',n2:1,cost:2000,lv:0,fac:'labadmin',d:'Two minutes for each speaker: the first shelf that asks to speak is cut off.',g:'Another shelf asks to speak, your stopwatch beeps and it sits down again'},
 /* R5 part 11: the Weinburging traders' gadgets */
 earlyrepay:{n:'Early Repayment Form',ic:'card',boss:'repaymentplan',k:'route',n2:1,cost:2000,lv:0,fac:'residents',d:'Filled in by the one resident who read page four: the first instalment is not collected.',g:'An instalment is due, but your Early Repayment Form has to be processed first, and that takes a month'},
 solarlights:{n:'String of Solar Lights',ic:'torch',boss:'onemorefloor',k:'dark',n2:1,cost:2000,lv:0,fac:'residents',d:'Charged all summer along the garden path: the first time the load blocks the floodlight, you can still see the hook.',g:'A whole storey swings in front of the floodlight, but your solar lights have been waiting for this all summer'},
 closingmotion:{n:'Motion to Close the Debate',ic:'newspaper',boss:'generalmeeting',k:'twins',n2:1,cost:2000,lv:0,fac:'developers',d:'Has to be voted on before anybody may speak: no speed-up for the first 15 seconds of “any other business”.',g:'The meeting reaches “any other business”, but first it has to vote on your motion to close the debate'},
 correctionfluid:{n:'Bottle of Correction Fluid',ic:'bottle',boss:'houserules',k:'rally',n2:1,cost:2000,lv:0,fac:'developers',d:'The first new paragraph is painted over before it can come into force.',g:'A new paragraph wants to come into force, but there is only white paint where it was going to stand'}};
const GADGET_CHOCK=15; /* seconds the Wheel Chock holds the second twin back */
const GADGET_MAX=5;
/* roadmap P4: a standing order at Morna. st.restock[id] = how many to keep at home; topped up whenever you finish resting, if the coins are there */
const KEEP_STEPS=[0,5,10,20,50];
function mornaRestock(){if(!st.flags.bigred||!st.restock)return;const L0=loyalLv();let spent=0;
 for(const[id,n]of Object.entries(st.restock)){const I=SHOP.find(x=>x.id===id);if(!I||!FOOD[id]||I.lv>loyalLv()||!(n>0))continue;const need=n-(st.stock[id]||0);if(need<=0)continue;
  const p=price(I),k=Math.min(need,Math.floor(st.coins/p));if(k<=0)continue;const c=r2(p*k);coin(-(c),'food');st.morna.spent=r2(st.morna.spent+c);putStock(id,k);spent+=c}
 if(spent)note(`Standing order at Morna: ${money(spent)} coins of food delivered.`);if(loyalLv()>L0){const L=LOYAL[loyalLv()];note(`Morna: you are now “${L.n}”. ${L.g}`,'story',true)}}
const loyalLv=()=>{const sp=(st.morna&&st.morna.spent)||0;let i=0;LOYAL.forEach((L,j)=>{if(sp>=L.at)i=j});return i};
/* bags at Morna: three separate ladders, bought one step at a time (lv = Loyalty level needed for that step).
   Lunch bag and cool bag take each pocket from 3 to 10, backpacks take the item bag from 20 to 40 */
const LADDER={m:{n:'Lunch bag',d:'meal pocket',ic:'bread',per:1,cost:[80,150,300,600,1200,2400,4800],lv:[0,0,1,1,2,3,3],names:['Paper Bag','Reusable Lunch Bag','Insulated Lunch Bag','Bento Box','Picnic Bag','Family Picnic Bag','Hamper']},
 x:{n:'Cool bag',d:'extra pocket',ic:'steak',per:1,cost:[100,200,400,800,1600,3200,6400],lv:[0,0,1,1,2,3,3],names:['Freezer Bag','Cool Box','Big Cool Box','Camping Cooler','Ice Chest','Party Cooler','Walk-In Cool Box']},
 bag:{n:'Backpack',d:'bag',ic:'armour',per:5,cost:[500,1500,4000,10000],lv:[0,1,2,3],names:['School Backpack','Hiking Backpack','Big Blue Bag','Tartan Shopping Trolley']},
 mat:{n:'Storage',d:'materials (per kind)',ic:'clip',per:30,cost:[200,600,1500,4000],lv:[0,1,2,3],names:['Shoe Box','Plastic Crates','Storage Shelving','Lock-Up Garage']}};
const mornaUp=k=>LADDER[k]?((st.morna&&st.morna.lad&&st.morna.lad[k])||0)*LADDER[k].per:SHOP.filter(I=>I.up&&st.morna&&st.morna.up[I.id]).reduce((a,I)=>a+(I.up[k]||0),0);
const price=I=>r2(I.cost*(1-LOYAL[loyalLv()].disc)*(1-lodgeG('morna'))); /* W1: Haggling Fredi */
const UP_TXT={m:'meal pocket space',x:'extra pocket space',bag:'bag space',rod:'lets you fish at the fountain',float:'float: faster casts, more rare bites'};
function shopInfo(){const L=loyalLv(),sp=st.morna.spent,N=LOYAL[L+1],MT=['food','ing','fish','bags','gad'].includes(ui.mtab)?ui.mtab:'food';
 const row=I=>{const G=ING[I.id],F=FOOD[I.id]||(G&&{n:G.n,ic:'jar',c:G.c,d:I.id==='bait'?'One per cast at the fountain.':'An ingredient for the Walentino.',ing:1}),lock=I.lv>L,owned=I.up&&st.morna.up[I.id],p=price(I),can=st.coins>=p&&!lock&&!owned;
  return `<div class="slot">${spr(F?F.ic:I.ic,28,F&&F.c?{y:F.c}:null)}<div style="flex:1"><b>${esc(F?F.n:I.n)}</b><div class="nums">${F?`${esc(F.d)}${F.ing?'':` · ${F.p==='m'?'meal':'extra'} pocket`} · ${st.stock[I.id]||0} at home`:Object.entries(I.up).map(([k,v])=>k==='rod'?UP_TXT[k]:`+${v} ${UP_TXT[k]}`).join(', ')}</div></div>
  ${lock?`<span class="mute small" style="text-align:right">From “${LOYAL[I.lv].n}”</span>`:owned?'<span class="mute">Bought</span>':`<button data-a="mbuy" data-v="${I.id}:1" ${can?'':'disabled'}><span class="cost ${st.coins>=p?'':'no'}">${money(p)} c</span></button>${F?`<button data-a="mbuy" data-v="${I.id}:5" ${st.coins>=p*5?'':'disabled'}>×5</button>`:''}${FOOD[I.id]?`<button data-a="mkeep" data-v="${I.id}" title="Standing order: Morna tops up your stock at home to this many whenever you finish resting">${(st.restock||{})[I.id]?`Keep ${st.restock[I.id]}`:'Keep: off'}</button>`:''}`}</div>`};
 return `<div class="card stackv"><div class="row">${spr('shop',40)}<div style="flex:1"><h3>Morna</h3><p class="mute">An independent discounter with strip lights and opinions. Mrs Birzer says it ruins her rents. You spend her wages here.</p></div></div>
 <div class="slot"><div style="flex:1"><b>${LOYAL[L].n}</b> <span class="mute small">${money(sp)} coins spent here</span><div class="quote">${esc(LOYAL[L].g)}</div>${N?`<div class="nums">Next: ${N.n} at ${N.at} coins spent${N.disc>LOYAL[L].disc?` (${pct(N.disc)} off)`:''}</div><div class="bar sw thin"><i style="width:${Math.min(1,(sp-LOYAL[L].at)/(N.at-LOYAL[L].at))*100}%"></i></div>`:'<div class="nums">Gloria could not like you more.</div>'}</div></div>
 ${subTabs('mtab',[['food','Food'],['ing','Ingredients'],['fish','Fishing'],['bags','Bags'],['gad','Gadgets']],MT)}
 ${MT==='gad'?`${Object.entries(GADGET).filter(([,G])=>!G.fac).map(([id,G])=>{const lock=G.lv>L,c=r2(G.cost*(1-LOYAL[L].disc)),have=(st.gad||{})[id]||0,full=have>=GADGET_MAX;return `<div class="slot">${spr('ic:'+G.ic,28)}<div style="flex:1"><b>${esc(G.n)}</b><div class="nums">${esc(G.d)} Against ${esc(MON[G.boss].n)}, used up in that fight · ${have} / ${GADGET_MAX} at home</div></div>${lock?`<span class="mute small" style="text-align:right">From “${LOYAL[G.lv].n}”</span>`:full?'<span class="mute">Full</span>':`<button data-a="xbuy" data-v="${id}" ${st.coins>=c?'':'disabled'}><span class="cost ${st.coins>=c?'':'no'}">${money(c)} c</span></button>`}</div>`}).join('')}<p class="mute small">When you challenge a boss, you take its gadget along if you have one.</p>`:''}
 ${MT==='food'?`${SHOP.filter(I=>FOOD[I.id]).map(row).join('')}<p class="mute small">Bought food waits at home. Put it in a pocket in the flat’s lunch bag. “Keep” sets a standing order: after every rest, Morna tops your stock up to that number if you have the coins.</p>`:''}
 ${MT==='ing'?`${SHOP.filter(I=>ING[I.id]&&!I.fishing).map(row).join('')}<p class="mute small">For the Walentino, up the street.</p>${gOpen()?`<h3>Seeds</h3>${Object.entries(SEEDS).filter(([,S])=>herbSeedOk(S)).map(([id,S])=>{const c=r2(S.cost*(1-LOYAL[L].disc)*(1-(GT().gcheap||0)));return `<div class="slot">${spr('crop_'+id,28)}<div style="flex:1"><b>${esc(S.n)}</b><div class="nums">${esc(S.crop)} · gardening level ${S.lv} · ${st.gard.seeds[id]||0} at home</div></div><button data-a="gbuy" data-v="${id}:1" ${st.coins>=c?'':'disabled'}><span class="cost ${st.coins>=c?'':'no'}">${money(c)} c</span></button><button data-a="gbuy" data-v="${id}:5" ${st.coins>=c*5?'':'disabled'}>×5</button></div>`}).join('')}<p class="mute small">For your beds in Mrs Annen’s garden.</p>`:''}`:''}
 ${MT==='fish'?SHOP.filter(I=>I.fishing).map(row).join(''):''}
 ${MT!=='bags'?'':Object.entries(LADDER).map(([k,Ld])=>{const n=st.morna.lad[k]||0,max=Ld.cost.length,c=n<max?r2(Ld.cost[n]*(1-LOYAL[L].disc)):0,lock=n<max&&Ld.lv[n]>L;
  return `<div class="slot">${spr(Ld.ic,28)}<div style="flex:1"><b>${esc(Ld.n)} ${n} / ${max}</b><div class="nums">${n?`You have: ${esc(Ld.names[n-1])}. `:''}${n<max?`Next: ${esc(Ld.names[n])}, +${Ld.per} ${Ld.d} space`:'The biggest one Morna sells.'}</div></div>
  ${n>=max?'<span class="mute">Done</span>':lock?`<span class="mute small" style="text-align:right">From “${LOYAL[Ld.lv[n]].n}”</span>`:`<button data-a="mlad" data-v="${k}" ${st.coins>=c?'':'disabled'}><span class="cost ${st.coins>=c?'':'no'}">${money(c)} c</span></button>`}</div>`}).join('')}</div>`}
/* ---------- ingredients and fishing gear (sold at Morna, kept in st.stock). Mystery meat counts as the ingredient 'meat' ---------- */
const ING={tomato:{n:'Tomatoes',c:'#c8323b'},flour:{n:'Flour',c:'#f4efe6'},pasta:{n:'Pasta',c:'#f2c14e'},cheese:{n:'Cheese',c:'#f7d98a'},coffee:{n:'Coffee Beans',c:'#5b3d22'},
 fish:{n:'Fish',c:'#9fb8c2'},mushroom:{n:'Mushrooms',c:'#c9b29a'},prawns:{n:'Prawns',c:'#f08a7a'},mascarpone:{n:'Mascarpone',c:'#fff7e0'},bait:{n:'Bait',c:'#c9a0a0'},
 /* P7a: herbs only grow in Mrs Annen's garden (SEEDS basil/rosemary/chilli); Morna does not sell them */
 basil:{n:'Basil',c:'#4fa64a',herb:1},rosemary:{n:'Rosemary',c:'#6f8f6a',herb:1},chilli:{n:'Chillies',c:'#d8392b',herb:1}};
const ingHave=id=>id==='meat'?st.meat:(st.stock[id]||0),ingName=id=>id==='meat'?'Mystery meat':ING[id].n;
/* ---------- the Walentino, up the street: Pülent lets you cook for free. Cooking level unlocks dishes; every dish levels up on its own (1-10).
   A dish goes in the meal pocket (espresso in the extra pocket): it heals, and its bonus counts while portions are left in the pocket ---------- */
const DISH:Dict<Dict>={
 bruschetta:{n:'Bruschetta',lv:1,c:'#c8323b',ing:{flour:1,tomato:1},b:{hpP:.04}},
 polpette:{n:'Polpette al Sugo',lv:3,c:'#8c3a2a',ing:{meat:1,tomato:1},b:{dmgP:.04}},
 minestrone:{n:'Minestrone',lv:5,c:'#d9a24b',ing:{tomato:1,pasta:1},b:{regenP:.003}},
 espresso:{n:'Espresso',lv:8,c:'#5b3d22',ing:{coffee:1},drink:1,b:{spd:.08}},
 zuppa:{n:'Zuppa di Pesce',lv:10,c:'#e8862a',ing:{fish:1,tomato:1},b:{defP:.06}},
 rigatoni:{n:'Rigatoni al Forno',lv:15,c:'#f2c14e',ing:{pasta:1,cheese:1,meat:1},b:{hpP:.08,hp:10}},
 risotto:{n:'Risotto ai Funghi',lv:20,c:'#c9b29a',ing:{mushroom:1,cheese:1},b:{accP:.08}},
 tagliatelle:{n:'Tagliatelle dello Chef con Gamberi',lv:25,c:'#f08a7a',ing:{pasta:1,prawns:1},b:{dmgP:.08}},
 saltimbocca:{n:'Saltimbocca',lv:30,c:'#a85a3a',ing:{meat:1,cheese:1},b:{ls:.03}},
 tiramisu:{n:'Tiramisù',lv:35,c:'#fff7e0',ing:{mascarpone:1,coffee:1},b:{xp:.1}},
 /* P7a (docs/berufe-entwurf.md step 2): dishes for the "Before the fight" plate (bf:1). Eaten once, their bonus lasts BF_T seconds of fighting.
    Fixed bonus (dish level only speeds up cooking), at most +15% on one stat; garden herbs in every one. Not a pocket food */
 pesto:{n:'Trofie al Pesto',lv:10,c:'#4fa64a',bf:1,ing:{basil:2,pasta:1},b:{dmgP:.08,accP:.08}},
 branzino:{n:'Branzino al Rosmarino',lv:30,c:'#6f8f6a',bf:1,ing:{rosemary:2,fish:2},b:{hpP:.12,defP:.1}},
 arrabbiata:{n:'Gamberi all’Arrabbiata',lv:60,c:'#d8392b',bf:1,ing:{chilli:2,prawns:1,tomato:1},b:{dmgP:.15,accP:.1}},
 /* P7b part 3: not food at all. mat = the material it makes (MATS, cook:1): bagged grissini for Vend & Pray's machines, one bag per portion */
 grissini:{n:'Grissini for the Machines',lv:30,c:'#c98a4b',mat:'snacks',ing:{flour:2,cheese:1},b:{}}};
const DISH_MAX=10,DISH_HEAL=.2;
const dishLv=id=>(st.cook.d[id]||{l:1}).l,dishMul=id=>1+.1*(dishLv(id)-1);
const dishBonus=id=>DISH[id].bf?{...DISH[id].b}:Object.fromEntries(Object.entries(DISH[id].b).map(([k,v])=>[k,Math.round(v*dishMul(id)*10000)/10000]));
for(const[id,D]of Object.entries(DISH))if(!D.bf&&!D.mat)FOOD[id]={n:D.n,p:D.drink?'x':'m',ic:'plate',c:D.c,dish:1,heal:D.drink?0:DISH_HEAL,buff:D.drink?D.b:null,dur:60,d:D.drink?'A drink from the Walentino. Its effect lasts 60 seconds of fighting.':'Cooked at the Walentino. Its bonus counts while portions are left in your pocket.'};
const cookNeed=L=>Math.round(10*L**1.5),dishNeed=L=>8*L;
const cookT=id=>Math.max(3,10*(1-.02*(st.cook.lv-1))*(1-.04*(dishLv(id)-1)));
function cookOne(id){const D=DISH[id];if(D.mat&&(st.mats[D.mat]||0)>=matCap()){st.act=null;note(`Your ${MATS[D.mat].n.toLowerCase()} store is full (${matCap()}). Pülent stops you: “Enough. The machines are not that hungry.”`,'bad',true);dirty=true;return}for(const[k,n]of Object.entries(D.ing))if(ingHave(k)<n){st.act=null;note(`Out of ${ingName(k).toLowerCase()}. Pülent shrugs: “No ${ingName(k).toLowerCase()}, no ${D.n}.”`,'bad',true);dirty=true;return}
 for(const[k,n]of Object.entries(D.ing))if(k==='meat')st.meat-=n;else st.stock[k]-=n;
 cookGive(id,1,1)}
/* portions n, dish and cooking XP ×xm (cooking by hand gives more of both) */
function cookGive(id,n,xm){const D=DISH[id];
 if(D.mat)addMat(D.mat,n);else st.stock[id]=(st.stock[id]||0)+n;st.cnt.cook+=n;const dd=st.cook.d[id]=st.cook.d[id]||{l:1,x:0};dd.x+=n*xm;while(dd.l<DISH_MAX&&dd.x>=dishNeed(dd.l)){dd.x-=dishNeed(dd.l);dd.l++;SC=null;note(`${D.n} is now level ${dd.l}.`,'good',true)}if(dd.l>=DISH_MAX)dd.x=0;if(dd.l<DISH_MAX&&dd.x>=dishNeed(dd.l)){dd.x=0;dd.l++;SC=null;note(`${D.n} is now level ${dd.l}.`,'good',true)}
 profXp('cook', /* H1: kitchenette */(2+D.lv/5)*n*xm*(1+flatV('cxp')),L=>{note(`Cooking level ${L}!${Object.values(DISH).filter(x=>x.lv===L).map(x=>` Pülent shows you ${x.n}.`).join('')}`,'good',true);if(L===BF_LV)hint('bfdish')}) /* P8: cap 50 unless it is your trade */
 if(!(st.act&&st.act.k==='fight')){packMeal();packSteaks()}dirty=true}
/* ---------- 0.83: cooking by hand. Ingredients drop from the shelf; slide the pan under them. Stray wellies and cans spoil the pan.
   It uses one portion's ingredients: a good round gives ×3 portions, a great one ×4, and the dish and cooking XP double ---------- */
const CG_TIME=22,CG_GOOD=10,CG_GREAT=15;let CG=null;
function cookHand(id){const D=DISH[id];if(!D||st.cook.lv<D.lv||!Object.entries(D.ing).every(([k,n])=>ingHave(k)>=n)||bossFight()||(st.act&&st.act.k==='fight'))return;if(st.act&&st.act.k==='cookw')st.act=null;
 for(const[k,n]of Object.entries(D.ing))if(k==='meat')st.meat-=n;else st.stock[k]-=n;
 CG={id,x:.5,tx:.5,items:[],t:0,next:.4,score:0,miss:0,done:false,last:performance.now(),keys:{}};
 $('#modal').innerHTML=`<div class="modal fgame"><div class="card stackv" style="max-width:380px"><h2>Cooking by hand: ${esc(D.n)}</h2><p class="mute small">Slide the pan (drag, tap left or right, or the arrow keys). Catch the ingredients, dodge the junk. ${CG_GOOD} catches: triple portions, ${CG_GREAT}: four.</p>
 <div class="cgame" id="cgame"><div class="cpan" id="cpan"></div></div><div class="row"><b id="cscore" style="flex:1">0 caught</b><span class="nums" id="ctime">${CG_TIME}s</span></div><div class="bar sw"><i id="cprog" style="width:0%"></i></div>
 <button data-a="cgquit">Stop and serve</button></div></div>`;
 requestAnimationFrame(cgStep)}
function cgStep(now){const G=CG;if(!G||G.done)return;const box=$('#cgame');if(!box){CG=null;return}const dt=Math.min(.05,(now-G.last)/1000);G.last=now;G.t+=dt;
 if(G.keys.l)G.tx=Math.max(0,G.tx-1.4*dt);if(G.keys.r)G.tx=Math.min(1,G.tx+1.4*dt);G.x+=(G.tx-G.x)*Math.min(1,dt*14);
 const W=box.clientWidth,H=box.clientHeight,pw=64,px=G.x*(W-pw);$('#cpan').style.left=px+'px';
 G.next-=dt;if(G.next<=0){const sp=1+G.t/CG_TIME,D=DISH[G.id],ings=Object.keys(D.ing),bad=R()<.25;G.next=(.75-.3*G.t/CG_TIME)*(.7+R()*.6);
  const e=document.createElement('div');e.className='citem';const k=bad?(R()<.5?'wellie':'can'):ings[fl(R()*ings.length)];
  e.innerHTML=bad?matIc(k,28):k==='meat'?spr('meat',28):spr('jar',28,{y:ING[k].c});box.append(e);G.items.push({e,x:.05+R()*.9,y:-30,v:(110+R()*60)*sp,bad})}
 for(const I of G.items){I.y+=I.v*dt;const ix=I.x*(W-28);I.e.style.left=ix+'px';I.e.style.top=I.y+'px';
  if(!I.gone&&I.y>=H-46&&I.y<=H-22&&ix+20>=px&&ix+8<=px+pw){I.gone=1;I.e.remove();if(I.bad){G.score=Math.max(0,G.score-2);G.miss++;$('#cpan').classList.remove('hit');void $('#cpan').offsetWidth;$('#cpan').classList.add('hit')}else G.score++}
  else if(!I.gone&&I.y>H){I.gone=1;I.e.remove()}}
 G.items=G.items.filter(I=>!I.gone);
 $('#cscore').textContent=`${G.score} caught`;$('#ctime').textContent=Math.ceil(CG_TIME-G.t)+'s';$('#cprog').style.width=Math.min(100,G.score/CG_GREAT*100)+'%';
 if(G.t>=CG_TIME){cgEnd();return}requestAnimationFrame(cgStep)}
function cgEnd(){const G=CG;if(!G||G.done)return;G.done=true;const D=DISH[G.id],n=G.score>=CG_GREAT?4:G.score>=CG_GOOD?3:1,xm=n>1?2:1;cookGive(G.id,n,xm);
 const line=n===4?'Pülent kisses his fingers. “Bellissimo. Don’t tell anyone I said that.”':n===3?'Pülent nods. From him, that is a standing ovation.':'Pülent sighs. “It is food. Technically.”';
 note(`Cooked by hand: ${n} × ${D.n}.`,'good',true);
 $('#modal').innerHTML=`<div class="modal"><div class="card stackv" style="max-width:360px"><h2>${n>1?'Service!':'Well, it’s edible'}</h2><p>${G.score} caught: ${n} × ${esc(D.n)}${n>1?' and double XP':''}.</p><p class="mute">${line}</p><button class="go" data-a="cgclose">Back to the kitchen</button></div></div>`;CG=null;dirty=true}
document.addEventListener('pointermove',(e:any)=>{if(!CG)return;const b=$('#cgame');if(!b||!(e.buttons||e.pointerType==='touch'))return;const r=b.getBoundingClientRect();CG.tx=Math.max(0,Math.min(1,(e.clientX-r.left-32)/(r.width-64)))});
document.addEventListener('pointerdown',(e:any)=>{if(!CG)return;const b=e.target.closest&&e.target.closest('#cgame');if(!b)return;e.preventDefault();const r=b.getBoundingClientRect();CG.tx=Math.max(0,Math.min(1,(e.clientX-r.left-32)/(r.width-64)))});
document.addEventListener('keydown',(e:any)=>{if(!CG)return;if(e.key==='ArrowLeft'){CG.keys.l=1;e.preventDefault()}if(e.key==='ArrowRight'){CG.keys.r=1;e.preventDefault()}});
document.addEventListener('keyup',(e:any)=>{if(!CG)return;if(e.key==='ArrowLeft')CG.keys.l=0;if(e.key==='ArrowRight')CG.keys.r=0});
function cookInfo(){const L=st.cook.lv;
 return `<div class="card stackv"><div class="row">${spr('plate',40,{y:'#c8323b'})}<div style="flex:1"><h3>Ristorante Walentino</h3><p class="mute">Up the street, five tables and a laminated menu. Pülent, the owner, needs kitchen help and does not want to pay for it. You know the type. At least here you learn something.</p></div></div>
 ${profBar('cook')}
 ${bfCard()}
 ${Object.entries(DISH).map(([id,D])=>{const open=L>=D.lv,dl=dishLv(id),dd=st.cook.d[id]||{x:0},can=open&&Object.entries(D.ing).every(([k,n])=>ingHave(k)>=n),cur=st.act&&st.act.k==='cookw'&&st.act.d===id;
  return `<div class="slot">${open&&D.mat?matIc(D.mat,28):spr('plate',28,open?{y:D.c}:SIL)}<div style="flex:1"><b>${open?esc(D.n):'???'}</b> <span class="mute small">${open?`level ${dl}${dl<DISH_MAX?` · ${dd.x} / ${dishNeed(dl)}`:' · signature dish'}`:`from cooking level ${D.lv}`}</span>
  ${open?`<div class="nums">${Object.entries(D.ing).map(([k,n])=>`<span class="${ingHave(k)>=n?'':'down'}">${n} ${esc(ingName(k))} (${ingHave(k)})</span>`).join(' + ')} · ${(cookT(id)).toFixed(1)}s each · ${D.mat?`${st.mats[D.mat]||0} / ${matCap()} ${esc(MATS[D.mat].n)}`:`${st.stock[id]||0} at home`}</div><div class="nums">${D.mat?`Not for eating: one bag of ${esc(MATS[D.mat].n)} per portion, for ${esc(tenDef('vend').n)}’s orders from shop level ${TEN_TRADE_FROM}`:D.bf?`Before the fight: ${effL(dishBonus(id)).join(', ')} for ${fmtT(bfDur())} of fighting`:D.drink?'Drink: '+effL(dishBonus(id)).join(', '):'Meal: heals '+pct(DISH_HEAL+.01*(dl-1))+' of Max HP, bonus while in your pocket: '+effL(dishBonus(id)).join(', ')}</div>`:''}</div>
  ${open?`<div class="stackv" style="gap:4px"><button class="${cur?'on':'go'}" data-a="cookw" data-v="${id}" ${can&&!cur?'':'disabled'}>${cur?'Cooking…':'Cook'}</button><button data-a="cookhand" data-v="${id}" ${can?'':'disabled'} title="A minigame: up to four portions from one set of ingredients, double XP">By hand</button></div>`:''}</div>`}).join('')}
 <p class="mute small">Cooking keeps going until an ingredient runs out. Ingredients come from Morna; mystery meat from your fights; herbs only from your beds in Mrs Annen’s garden. Put dishes in a pocket in the flat’s lunch bag; dishes marked for “Before the fight” go on that plate instead.</p></div>`}
