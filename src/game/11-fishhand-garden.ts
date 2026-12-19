/* ---------- fishing by hand: a reeling minigame. Hold to lift the float, let go to sink it; keep the catch inside the float to reel it in.
   Hand fishing doubles rare bites, the catch and the XP. Harder catches move faster and more often (FISH_DIFF) ---------- */
const FISH_DIFF={gear:.7,mat:.25,coins:.3,ing:.5,phone:.45,wetrat:.55,carp:.75,mergran:.95},FG_TIME=25;
let FG=null;
function fishHand(){if(!(mornaUp('rod')>0)||!(st.stock.bait>0)||bossFight()||(st.act&&st.act.k==='fight'))return;if(st.act&&st.act.k==='fish')st.act=null;
 const F=FT();if(!(R()<(F.fbait||0)))st.stock.bait--;if(!st.flags.fish)story('fish');const c=fishRoll(2),d=(FISH_DIFF[c.id]??FISH_DIFF[c.k]??.4)*(1-Math.min(.6,F.fslow||0)),zone=Math.min(.55,.22+.006*st.fish.lv+.03*mornaUp('float')+(F.ffloat||0));
 FG={line:F.fline||0,net:F.fnet||0,saved:0,c,d,zone,z:.5-zone/2,zv:0,f:.5,fv:0,ft:.5,next:0,prog:.35,t:0,hold:false,done:false,last:performance.now()};
 $('#modal').innerHTML=`<div class="modal fgame"><div class="card stackv" style="max-width:360px"><h2>Fishing by hand</h2><p class="mute small">Hold the button (or Space) to lift the float, let go to let it sink. Keep the bite inside the green float until the bar on the right is full.</p>
 <div class="row" style="align-items:stretch;justify-content:center;gap:12px"><div class="fbar" id="fbar"><div class="fzone" id="fzone"></div><img class="px fbite" id="fbite" src="${sprUrl('carp')}" alt="Bite"></div><div class="fprog"><i id="fprog"></i></div></div>
 <div class="nums" id="fmsg" style="text-align:center">Something is nibbling…</div><button class="go" id="fhold" style="min-height:56px;touch-action:none">Hold to reel</button><button data-a="fgquit">Let it go</button></div></div>`;
 requestAnimationFrame(fgStep)}
function fgStep(now){const G=FG;if(!G||G.done)return;const bar=$('#fbar');if(!bar){FG=null;return}let dt=Math.min(.05,(now-G.last)/1000);G.last=now;G.t+=dt;
 G.zv+=(G.hold?2.6:-2.2)*dt;G.zv*=.96;G.z+=G.zv*dt;if(G.z<0){G.z=0;G.zv=Math.max(0,G.zv)*-.3}if(G.z>1-G.zone){G.z=1-G.zone;G.zv=Math.min(0,G.zv)*-.3}
 G.next-=dt;if(G.next<=0){G.ft=R();G.next=.4+R()*(1.6-1.2*G.d)}G.fv+=(G.ft-G.f)*(2+G.d*10)*dt;G.fv*=.9;G.f=Math.max(0,Math.min(1,G.f+G.fv*dt*2.5));
 const inZone=G.f>=G.z&&G.f<=G.z+G.zone;G.prog=Math.max(0,Math.min(1,G.prog+(inZone?.3*(1+G.line):-.13*(.5+G.d)*(1-G.line*.5))*dt));if(G.prog<=0&&G.net&&!G.saved){G.saved=1;if(R()<G.net){G.prog=.3;$('#fmsg').textContent='The landing net! One more go.'}}
 const H=bar.clientHeight;$('#fzone').style.height=G.zone*H+'px';$('#fzone').style.bottom=G.z*H+'px';$('#fzone').classList.toggle('in',inZone);$('#fbite').style.bottom=(G.f*(H-24))+'px';$('#fprog').style.height=G.prog*100+'%';
 if(G.prog>=1||G.prog<=0||G.t>FG_TIME){fgEnd(G.prog>=1);return}requestAnimationFrame(fgStep)}
function fgEnd(win){const G=FG;if(!G||G.done)return;G.done=true;const c=G.c;
 const what=c.k==='mat'?MATS[c.id].n:c.k==='coins'?'Wishing coins':c.k==='ing'?'A fish':MON[c.id].n;
 if(win)fishGet(c,true);else note(`It got away${c.k==='foe'?` (${MON[c.id].n})`:''}. The bait is gone.`,'bad');
 $('#modal').innerHTML=`<div class="modal"><div class="card stackv" style="max-width:360px"><h2>${win?'Caught!':'It got away'}</h2><p>${win?esc(what)+(c.k==='foe'?' is on the line, and it is not happy.':' (double catch, double XP).'):'Whatever it was, it is still down there.'}</p>
 <div class="row">${c.k==='foe'&&win?'':`<button class="go" data-a="fghand" ${(st.stock.bait||0)>0?'':'disabled'}>Cast again (${st.stock.bait||0} bait)</button>`}<button data-a="fgclose">${c.k==='foe'&&win?'Fight!':'Done'}</button></div></div></div>`;FG=null;dirty=true}
const fgHold=v=>{if(FG)FG.hold=v};
document.addEventListener('pointerdown',(e:any)=>{if(e.target.closest('#fhold,#fbar')){e.preventDefault();fgHold(true)}});
document.addEventListener('pointerup',()=>fgHold(false));document.addEventListener('contextmenu',(e:any)=>{if(e.target.closest('.fgame'))e.preventDefault()});document.addEventListener('touchstart',(e:any)=>{if(e.target.closest('#fhold,#fbar'))e.preventDefault()},{passive:false});document.addEventListener('selectstart',(e:any)=>{if(FG&&e.target.closest&&e.target.closest('.fgame'))e.preventDefault()});document.addEventListener('pointercancel',()=>fgHold(false));
document.addEventListener('keydown',(e:any)=>{if(FG&&e.code==='Space'){e.preventDefault();fgHold(true)}});document.addEventListener('keyup',(e:any)=>{if(FG&&e.code==='Space')fgHold(false)});
function fishInfo(S){const A=AR.fountain,rod=mornaUp('rod')>0,bait=st.stock.bait||0,on=st.act&&st.act.k==='fish',F=FT(),L=st.fish.lv;
 /* chance of each bite for an idle cast, with everything that changes it */
 const B=(1+.25*mornaUp('float'))*(F.flegend?2:1)*(1+(F.frare||0)),W=x=>x.w*(x.r?B:1)*(x.id==='mergran'?1+(F.fmer||0):1)*(x.k==='gear'?1+(F.fgear||0):1),open=CATCH.filter(x=>!x.lv||L>=x.lv),tot=open.reduce((a,x)=>a+W(x),0);
 const ic=x=>x.k==='mat'?matIc(x.id,24):x.k==='coins'?spr('coin',24):x.k==='ing'?spr('carp',24):x.k==='gear'?spr('ic:buckethat',24,{a:'#3aa8c8',b:dk('#3aa8c8'),c:lt('#3aa8c8')}):spr(MON[x.id].s,24,(st.kills[MON[x.id].n]||0)?null:SIL);
 const nm=x=>x.k==='mat'?MATS[x.id].n:x.k==='coins'?'Wishing coins':x.k==='ing'?'Fish (for the Walentino)':x.k==='gear'?'Fountain Regular set piece':(st.kills[MON[x.id].n]?MON[x.id].n:'Something big');
 const fw=SET_BY.fisher?setWorn(SET_BY.fisher):0,log=(st.fish.log||[]).slice(-6).reverse();
 const chip=(t,ok=true)=>`<span class="tag" style="color:${ok?'#d7ded9':'#f08a4b'};border:1px solid #2b3f36;padding:2px 6px;border-radius:3px">${t}</span>`;
 return `<div class="card stackv"><div class="row">${spr('rod',40)}<div style="flex:1"><h3>The fountain</h3><p class="mute">${esc(A.d)}</p></div>
 <div class="stackv" style="gap:6px;min-width:150px"><button class="${on?'on':'go'}" data-a="fish" ${rod&&bait&&!on?'':'disabled'} style="min-height:44px">${on?'Fishing…':'Fish idly'}</button><button class="go" data-a="fghand" ${rod&&bait?'':'disabled'} title="A reeling minigame: double rare bites, double catch, double XP" style="min-height:44px">Fish by hand</button></div></div>
 ${profBar('fish')}
 <div class="row" style="gap:6px;flex-wrap:wrap">${chip(rod?'Rod ✓':'No rod: Morna sells one',rod)}${chip(`Bait ${bait}`,bait>0)}${chip(`Floats ${mornaUp('float')}`)}${chip(`A cast every ${castT().toFixed(1)}s`)}${chip(`${+(fishXpBase()*(1+(F.fxp||0))).toFixed(2)} XP a catch`)}${F.frare?chip(`Rare bites +${pct(F.frare)}`):''}${F.fbait?chip(`${pct(F.fbait)} bait saved`):''}${fw?chip(`Fountain Regular ${fw}/8`):''}</div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
  <div class="stackv" style="gap:4px"><b>What bites here</b>${CATCH.map(x=>{const ok=!x.lv||L>=x.lv;return `<div class="row" style="gap:8px;flex-wrap:nowrap;${ok?'':'opacity:.45'}">${ic(x)}<span style="flex:1" class="small">${esc(nm(x))}</span><span class="nums">${ok?(W(x)/tot*100).toFixed(W(x)/tot<.01?1:0)+'%':`from Lv ${x.lv}`}</span></div>`}).join('')}<span class="mute small">Idle casts. By hand: rare bites ×2, catch ×2, XP ×2.</span></div>
  <div class="stackv" style="gap:4px"><b>Recent catches</b>${log.length?log.map(e=>`<div class="small">${esc(e)}</div>`).join(''):'<span class="mute small">Nothing yet. Cast a line.</span>'}
   <b style="margin-top:8px">Fountain junk</b><div class="row" style="gap:8px;flex-wrap:wrap">${Object.entries(MATS).filter(([,M])=>M.fish).map(([id,M])=>`<span class="row" style="gap:4px;flex-wrap:nowrap;${M.fl&&st.fish.lv<M.fl?'opacity:.4':''}" title="${esc(M.n)}${M.fl?` (from fishing level ${M.fl})`:''}">${matIc(id,22)}<span class="nums">${st.mats[id]||0}/${matCap()}</span></span>`).join('')}</div><span class="mute small">Only the fountain has these. The tenants want them.</span></div>
 </div>
 ${ftCard()}
 <div class="stackv" style="gap:8px">${A.sp.map(([id,w])=>{const m=MON[id],seen=st.kills[m.n]||0,[rn,rc]=RTY(w);return `<div class="slot">${spr(m.s,40,seen?null:SIL)}<div style="flex:1"><b>${seen?esc(m.n):'???'}</b><span class="tag" style="color:${rc}">${rn}</span><div class="nums">${seen?`${m.hp} HP · bites from fishing level ${(CATCH.find(x=>x.id===id)||{}).lv||1} · defeated ${seen}<br>You hit ${youHit(S,m)} (${pct(pHit(S,m))}) · it hits you ${hitsYou(S,m)}`:'Something lives down there.'}</div></div></div>`}).join('')}</div></div>`}
function ftCard(){const T=ftOwn(),p=ftPts(),node=N=>{const own=!!T[N.k],can=ftCan(N.k);return `<button class="${own?'on':can?'go':''}" data-a="ftlearn" data-v="${N.k}" ${own||!can?'disabled':''} title="${esc(N.d)}" style="text-align:left;border-color:${N.c};min-width:0;${own?`opacity:1;background:${N.c}22`:''}"><b style="color:${own?N.c:'inherit'}">${own?'✓ ':''}${esc(N.n)}</b><div class="small mute">${esc(N.d)}</div></button>`};
 return `<div class="card stackv" style="border-color:#3a5a7a"><div class="row"><h3 style="flex:1">Angler’s notebook</h3><span class="pix" style="color:var(--gold)">${p} point${p===1?'':'s'}</span><button data-a="ftreset" ${Object.keys(T).length?'':'disabled'}>Reset</button></div>
 <p class="mute small">One point per fishing level. Each note needs the one above it; Local Legend needs the second note of every column.</p>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">${FTREE.map(B=>`<div class="stackv" style="gap:6px"><b style="color:${B.c}">${B.b}</b>${B.n.map(x=>node(FNODES[x.k])).join('')}</div>`).join('')}</div>${node(FNODES.cap)}</div>`}
/* ---------- 0.85: gardening. From mastery 4 in Mrs Annen's garden she lends you a few beds. Seeds drop from foes (mostly in the garden) or come from Morna;
   crops grow in real time (also while the game is closed) and give ingredients for the Walentino or coins. Its own level and a small tree (the gardening journal) ---------- */
const GARD_MAST=4,GPLOTS=3,SEED_BACK=.35;
/* P7a part 2: the garden runs on the wall clock. The balance bot has none, so it sets gClk (ms) and tick() moves it on by the
   simulated seconds; in the real game (and in time away) gClk stays null and gNow() is Date.now() as before */
let gClk:number|null=null;const gNow=()=>gClk??Date.now();
const SEEDS:Dict<Dict>={
 tomato:{n:'Tomato Seeds',crop:'Tomato Plants',lv:1,t:15*60,out:{tomato:[2,4]},xp:12,cost:3,w:40,c:'#c8323b'},
 wheat:{n:'Wheat Seeds',crop:'Wheat',lv:3,t:30*60,out:{flour:[2,4]},xp:20,cost:4,w:25,c:'#d9a24b'},
 mush:{n:'Mushroom Spores',crop:'Mushroom Bed',lv:6,t:45*60,out:{mushroom:[2,3]},xp:30,cost:8,w:15,c:'#c9b29a'},
 coffee:{n:'Coffee Cherry Seeds',crop:'Windowsill Coffee',lv:10,t:2*3600,out:{coffee:[3,5]},xp:70,cost:15,w:10,c:'#7a4a2a',d:'Mrs Annen says it will never grow here. It does, out of spite.'},
 marrow:{n:'Prize Marrow Seeds',crop:'Prize Marrow',lv:15,t:6*3600,coins:[8,12],xp:180,cost:30,w:6,c:'#5aa845',d:'Pülent buys it, every time, and pretends it was his idea.'},
 rose:{n:'Rose Cuttings',crop:'Show Roses',lv:20,t:8*3600,coins:[15,25],xp:260,cost:50,w:4,c:'#e05a9a',d:'Mrs Annen pays well for them, as long as nobody finds out they are not hers.'},
 /* P7a: herbs for the "Before the fight" dishes. Only from Morna (w:0: foes never drop them, so seed drops stay as they were) */
 basil:{n:'Basil Seeds',crop:'Basil',lv:10,t:20*60,out:{basil:[2,3]},xp:50,cost:12,w:0,c:'#4fa64a',herb:1,d:'Pülent says supermarket basil is a crime. He says it quietly, near Morna.'},
 rosemary:{n:'Rosemary Cuttings',crop:'Rosemary',lv:25,t:60*60,out:{rosemary:[2,3]},xp:130,cost:25,w:0,c:'#6f8f6a',herb:1,d:'It grows like it has somewhere to be.'},
 chilli:{n:'Chilli Seeds',crop:'Chilli Plants',lv:40,t:2*3600,out:{chilli:[2,3]},xp:280,cost:40,w:0,c:'#d8392b',herb:1,d:'Mrs Annen will not go near them without gloves.'}};
/* P7b part 2: shop materials from the garden. Every harvest from gardening level lv gives n (twice with a bumper crop):
   plant fibre from the stalks, and beeswax once Mrs Annen lets you keep a beehive */
const GMAT:[string,number,number][]=[['fibre',20,1],['beeswax',30,1]];
const HERB_BED_LV=10; /* P7a: from gardening level 10 Mrs Annen adds a herb bed (one more bed) */
const herbSeedOk=S=>!S.herb||st.gard.lv>=HERB_BED_LV; /* herb seeds are on Morna's shelf once the herb bed is there */
const GTREE=[
 {b:'Green Thumb',c:'#5fb86c',n:[{k:'t1',n:'Compost Heap',d:'Crops grow 8% faster',e:{gfast:.08}},{k:'t2',n:'Watering Can',d:'Crops grow 8% faster',e:{gfast:.08}},{k:'t3',n:'Grow Light',d:'Crops grow 12% faster',e:{gfast:.12}},{k:'t4',n:'Greenhouse',d:'Crops grow 15% faster',e:{gfast:.15}}]},
 {b:'Harvest',c:'#f2c14e',n:[{k:'y1',n:'Gentle Hands',d:'+1 produce per harvest',e:{gyield:1}},{k:'y2',n:'Bumper Crop',d:'15% chance of a double harvest',e:{gdbl:.15}},{k:'y3',n:'Seed Saver',d:'+25% chance a harvest gives a seed back',e:{gsave:.25}},{k:'y4',n:'Prize Winner',d:'+30% coins and gardening XP from crops',e:{gprize:.3}}]},
 {b:'Beds',c:'#c9a070',n:[{k:'b1',n:'Extra Bed',d:'+1 bed',e:{gplot:1}},{k:'b2',n:'Raised Bed',d:'+1 bed',e:{gplot:1}},{k:'b3',n:'Cold Frame',d:'+1 bed',e:{gplot:1}},{k:'b4',n:'Allotment Shed',d:'+1 bed',e:{gplot:1}}]},
 {b:'Seeds',c:'#c58cf2',n:[{k:'s1',n:'Seed Spotter',d:'Seeds drop 50% more often',e:{gfind:.5}},{k:'s2',n:'Coupon Clipper',d:'Seeds at Morna 25% cheaper',e:{gcheap:.25}},{k:'s3',n:'Green Fingers',d:'+30% gardening XP',e:{gxp:.3}},{k:'s4',n:'Rare Packets',d:'Found seeds are more often the rare kinds',e:{grare:1}}]}];
const GCAP={k:'gcap',n:'Best Kept Garden',d:'Ripe crops are harvested and replanted on their own (as long as you have seeds), even while you are away',e:{gauto:1},need:['t2','y2','b2','s2']};
const GNODES=Object.fromEntries([...GTREE.flatMap(B=>B.n.map((x,i)=>[x.k,{...x,prev:i?B.n[i-1].k:null,c:B.c}])),[GCAP.k,{...GCAP,c:'#f2c14e'}]]);
const gOpen=()=>mast('garden').lvl>=GARD_MAST;
const gtOwn=()=>st.gard.tree||(st.gard.tree={});
const gtPts=()=>Math.max(0,st.gard.lv-1)-Object.keys(gtOwn()).filter(k=>gtOwn()[k]&&GNODES[k]).length;
const gtCan=k=>{const N=GNODES[k],T=gtOwn();if(!N||T[k]||gtPts()<1)return false;if(N.need)return N.need.every(x=>T[x]);return !N.prev||T[N.prev]};
const GT=():Dict=>{const o={};for(const k in gtOwn())if(gtOwn()[k]&&GNODES[k])for(const[x,v]of Object.entries(GNODES[k].e))o[x]=(o[x]||0)+v;for(const k of ['gxp','gplot']){const x=flatV(k);if(x)o[k]=(o[k]||0)+x} /* H1: balcony boxes */return o};
const gNeed=L=>Math.round(12*L**1.35),gPlots=()=>GPLOTS+(GT().gplot||0)+(st.gard.lv>=HERB_BED_LV?1:0),gDur=id=>SEEDS[id].t*(1-Math.min(.6,GT().gfast||0));
const fmtT=s=>s>=3600?`${fl(s/3600)}h ${String(fl(s%3600/60)).padStart(2,'0')}m`:mmss(s);
function gXp(x){profXp('gard',x,L=>note(`Gardening level ${L}! A new page in the gardening journal.${L===HERB_BED_LV?' Mrs Annen digs you a herb bed: one more bed, and Morna now has herb seeds for you.':''}${L===GMAT[0][1]?' From now on every harvest gives plant fibre for the shops.':''}${L===GMAT[1][1]?' Mrs Annen lets you keep a beehive: every harvest gives beeswax too.':''}${Object.values(SEEDS).filter(S=>S.herb&&S.lv===L&&L!==HERB_BED_LV).map(S=>` You can grow ${S.crop.toLowerCase()} now.`).join('')}`,'good',true)) /* P8: cap 50 unless it is your trade */}
function rollSeed(){const T=GT(),L=Object.entries(SEEDS),w=([,S])=>S.w*(T.grare&&S.lv>=6?2:1),tot=L.reduce((a,e)=>a+w(e),0);let r=R()*tot;for(const e of L){r-=w(e);if(r<0)return e[0]}return 'tomato'}
function gHarvest(i,quiet?){const G=st.gard,p=G.plots[i];if(!p||!p.s)return null;const S=SEEDS[p.s],T=GT(),dbl=R()<(T.gdbl||0)?2:1,got=[];
 for(const[k,[a,b]]of Object.entries(S.out||{})){const n=(a+fl(R()*(b-a+1))+(T.gyield||0))*dbl;putStock(k,n);got.push(`${ING[k].n} ×${n}`)}
 if(S.coins){const c=r2((S.coins[0]+R()*(S.coins[1]-S.coins[0]))*dbl*(1+(T.gprize||0))*LVG(st.lvl)); /* 0.120: prize crops pay more as you grow */st.coins=r2(st.coins+c);got.push(`${money(c)} coins`)}
 for(const[k,lv,n]of GMAT)if(G.lv>=lv){const m=addMat(k,n*dbl);if(m)got.push(`${MATS[k].n} ×${m}`)} /* P7b part 2: no dice, so the garden's luck stays as it was */
 if(R()<SEED_BACK+(T.gsave||0)){G.seeds[p.s]=(G.seeds[p.s]||0)+1;got.push(`${S.n} ×1`)}
 gXp(S.xp*(1+(T.gxp||0)+(T.gprize||0)));st.cnt.harvest=(st.cnt.harvest||0)+1;G.grown=G.grown||{};G.grown[p.s]=(G.grown[p.s]||0)+1;G.plots[i]={s:null};
 if(!quiet){snd('pluck')}if(!quiet)note(`Harvested ${S.crop}${dbl>1?' (bumper crop!)':''}: ${got.join(', ')}.`,'good',true);return p.s}
function gPlant(i,id,t0?){const G=st.gard,S=SEEDS[id];if(!S||!(G.seeds[id]>0)||G.lv<S.lv||i>=gPlots()||(G.plots[i]&&G.plots[i].s))return false;G.seeds[id]--;G.plots[i]={s:id,t0:t0||gNow()};return true}
/* ripe crops: tell once; with Best Kept Garden harvest and replant on their own (chained, so time away counts) */
function gardTick(){if(!gOpen())return;const G=st.gard,now=gNow(),auto=GT().gauto;while(G.plots.length<gPlots())G.plots.push({s:null});
 G.plots.forEach((p,i)=>{if(!p.s)return;let end=p.t0+gDur(p.s)*1000;if(end>now)return;
  if(auto){let n=0;while(p&&p.s&&end<=now&&n<200){const id=gHarvest(i,true);n++;if(!gPlant(i,id,end))break;p=G.plots[i];end=p.t0+gDur(p.s)*1000}if(n){note(`The garden looked after itself: ${n} harvest${n>1?'s':''} in bed ${i+1}.`,'good');dirty=true}}
  else if(!p.told){p.told=1;note(`${SEEDS[p.s].crop} in Mrs Annen’s garden ${SEEDS[p.s].crop.endsWith('s')?'are':'is'} ready to harvest.`,'good',true);dirty=true}})}
function gtCard(){const T=gtOwn(),p=gtPts(),node=N=>{const own=!!T[N.k],can=gtCan(N.k);return `<button class="${own?'on':can?'go':''}" data-a="gtlearn" data-v="${N.k}" ${own||!can?'disabled':''} title="${esc(N.d)}" style="text-align:left;border-color:${N.c};min-width:0;${own?`opacity:1;background:${N.c}22`:''}"><b style="color:${own?N.c:'inherit'}">${own?'✓ ':''}${esc(N.n)}</b><div class="small mute">${esc(N.d)}</div></button>`};
 return `<div class="card stackv" style="border-color:#3d6b34"><div class="row"><h3 style="flex:1">Gardening journal</h3><span class="pix" style="color:var(--gold)">${p} point${p===1?'':'s'}</span><button data-a="gtreset" ${Object.keys(T).length?'':'disabled'}>Reset</button></div>
 <p class="mute small">One point per gardening level. Each page needs the one above it; Best Kept Garden needs the second page of every column. Starting over is free.</p>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">${GTREE.map(B=>`<div class="stackv" style="gap:6px"><b style="color:${B.c}">${B.b}</b>${B.n.map(x=>node(GNODES[x.k])).join('')}</div>`).join('')}</div>${node(GNODES.gcap)}</div>`}
function gardBox(){const G=st.gard,now=gNow(),own=Object.entries(SEEDS).filter(([id])=>G.seeds[id]>0);
 const bed=(p,i)=>{if(!p||!p.s){const can=own.filter(([id,S])=>G.lv>=S.lv);return `<div class="slot" style="flex-direction:column;align-items:stretch;gap:6px"><b class="mute">Bed ${i+1}: empty</b><div class="row" style="gap:6px">${can.length?can.map(([id,S])=>`<button data-a="gplant" data-v="${i}:${id}" style="min-height:34px;border-color:${S.c}">Plant ${esc(S.crop)}</button>`).join(''):'<span class="mute small">No seeds you can plant yet.</span>'}</div></div>`}
  const S=SEEDS[p.s],dur=gDur(p.s),left=Math.max(0,(p.t0+dur*1000-now)/1000),f=1-left/dur;
  return `<div class="slot" style="flex-direction:column;align-items:stretch;gap:6px;border-left:4px solid ${S.c}"><div class="row"><span style="opacity:${(.35+.65*Math.min(1,f)).toFixed(2)}">${spr('crop_'+p.s,32)}</span><b style="flex:1">Bed ${i+1}: ${esc(S.crop)}</b>${left<=0?`<button class="go" data-a="gharvest" data-v="${i}">Harvest</button>`:`<span class="nums">${fmtT(left)} left</span>`}</div><div class="bar sw thin"><i style="width:${Math.min(1,f)*100}%;background:${S.c}"></i></div></div>`};
 const ready=G.plots.some(p=>p&&p.s&&p.t0+gDur(p.s)*1000<=now);
 return `<div class="stackv" style="gap:8px"><p class="mute small">Mrs Annen lets you have a few beds at the back, “as long as nothing grows taller than my roses”. Crops grow in real time, also while the game is closed.</p>
 ${profBar('gard','sw thin')}
 <div class="row" style="gap:6px;flex-wrap:wrap"><span class="mute small">Seeds:</span>${Object.entries(SEEDS).filter(([id])=>G.seeds[id]>0).map(([id,S])=>`<span class="pill on" style="border-color:${S.c}" title="Lv ${S.lv} · grows in ${fmtT(gDur(id))}">${esc(S.n)} ×${G.seeds[id]}</span>`).join('')||'<span class="mute small">none yet. Foes in this garden drop them now and then; Morna sells them too.</span>'}</div>
 ${ready?'<button class="go" data-a="gharvestall">Harvest everything ripe</button>':''}
 <div class="grid">${Array.from({length:gPlots()},(_,i)=>bed(G.plots[i],i)).join('')}</div>
 <details class="card"><summary class="small"><b>What grows here</b></summary><div class="stackv" style="gap:4px;margin-top:8px">${Object.entries(SEEDS).map(([id,S])=>`<div class="stat"><span class="${G.lv>=S.lv?'':'mute'}">${spr('crop_'+id,20)} <b style="color:${S.c}">${esc(S.crop)}</b> · Lv ${S.lv} · ${fmtT(gDur(id))}</span><span class="small" style="text-align:right">${S.out?Object.entries(S.out).map(([k,[a,b]])=>`${ING[k].n} ${a}–${b}`).join(', '):`${money(r2(S.coins[0]*LVG(st.lvl)))}–${money(r2(S.coins[1]*LVG(st.lvl)))} coins`} · ${S.xp} XP</span></div>`).join('')}</div></details>
 ${gtCard()}</div>`}
const stockOf=id=>id==='toast'?Infinity:id==='burger'?st.pantry:(st.stock[id]||0);
const putStock=(id,n)=>{if(id==='burger')st.pantry+=n;else if(id!=='toast')st.stock[id]=(st.stock[id]||0)+n}; /* toast heals a flat amount, a burger a share of your Max HP; STEAK_CAP burgers carried, the rest waits in the freezer at home */
const LEVEL_GAIN={hp:3,dmg:.5,acc:.5,eva:.5};

