/* ---------- P1: scavenging (docs/berufe-entwurf.md, step 3, part 1).
   After Big Red, Mrs Birzer adds unpaid bin duty to the job. While you fight in an area, you go through the bin of that map
   once every SCAV_T seconds ("a rummage round"). A round finds materials for the shops (what the foes of that map drop),
   from level 10/20/30 also the three bin-only materials, and gives scavenging XP (more on later maps).
   Rummaging has its own dice (st.scav.sd, seeded once from R()), so it never changes a fight. Part 2 adds rummaging by hand (a small mini-game, below), part 3 the trade tree (the bin-duty notebook, end of this file). ---------- */
const SCAV_T=60, /* seconds of fighting per rummage round */
 SCAV_NONE=[40,.7,5], /* weight of "nothing useful": 40 at level 1, -0.7 per level, at least 5 */
 SCAV_TWO=20; /* from this level a round finds two things */
/* the bin of each map: name, XP per round, materials with weights */
const SCAV_BIN:Dict<{n:string;xp:number;m:[string,number][];nx?:number}>={ /* nx: weight factor for the bin-only materials (SCAV_NEW) */
 block:{n:'the wheelie bins behind the block',xp:12,m:[['can',20],['bottle',15],['rags',12],['plank',10],['cable',10],['battery',6],['stuffing',6],['feather',5],['silk',2]]},
 square:{n:'the skip by the bottle bank',xp:18,m:[['can',15],['bottle',15],['plank',10],['rags',10],['stuffing',8],['feather',8],['cable',6],['battery',6],['board',4]]},
 street:{n:'the bins behind the Walentino',xp:30,m:[['rags',10],['yarn',10],['chairleg',10],['bottle',8],['cable',8],['board',8],['battery',6],['feather',6],['stuffing',6]]},
 hafenost:{n:'the port skips at Gate 3',xp:45,m:[['plank',12],['cable',12],['battery',10],['board',10],['rags',6],['can',6]]},
 /* step 7 part 1: a trade ground can have its own bin, keyed by area id (scavKey); The Tip is the scavenging ground, so its skips give the most */
 t_tip1:{n:'the bulky-waste skips at the tip',xp:60,nx:2,m:[['cable',12],['battery',10],['board',10],['stuffing',10],['plank',8],['bottle',6]]},
 /* step 7 stage 2: the end of the sorting line, where everything the robots missed lands; the bin-only materials come three times as often */
 t_tip2:{n:'the reject chute at the end of the sorting line',xp:90,nx:3,m:[['cable',12],['board',12],['battery',10],['stuffing',8],['bottle',6]]},
 /* step 7 stage 3: the summit, where forty years of the best rubbish ended up on top; the bin-only materials come four times as often */
 t_tip3:{n:'the rubbish slope under the summit flag',xp:130,nx:4,m:[['board',12],['cable',10],['battery',10],['stuffing',8],['plank',6]]}};
/* bin-only materials (MATS field scav): the level they turn up from and their weight in every bin */
const SCAV_NEW:[string,number,number][]=[['wire',10,8],['screws',20,6],['glass',30,5]];
const scavFrom=(id:string)=>(SCAV_NEW.find(x=>x[0]===id)||['',1])[1]; /* the scavenging level a bin-only material turns up from */
const scavNeed=(L:number)=>Math.round(8*L**1.6); /* like fishing; above 50 PROF_STEEP on top (profNeed) */
PROF.scav={n:'Scavenging',ic:'ic:can',who:'Mrs Birzer’s bin duty',s:()=>st.scav,need:(L:number)=>scavNeed(L),tab:'home',
 main:'Only a specialist scavenger goes past level 50: rarer bins, set pieces and, at the very top, legends in the rubbish.'};
PROF_SOON.splice(PROF_SOON.indexOf('Scavenging'),1);
const scavOpen=()=>!!st.flags.boss_bunker;
const scavSt=()=>st.scav;
const scavKey=()=>SCAV_BIN[st.area]?st.area:zoneOf(st.area); /* an area's own bin (trade grounds) before its map's bin */
const scavBin=()=>SCAV_BIN[scavKey()]||null;
/* its own small generator (mulberry32), seeded once per save, so rummaging never moves the fight dice */
function scavR(){const S=st.scav;if(!S.sd)S.sd=fl(R()*2147483646)+1; /* the only fight die it ever takes: once per save */let t=(S.sd=(S.sd+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
/* what this bin can give at the current level: [id|null, weight]; full stores are skipped, null = nothing useful */
function scavTable(b=scavBin()){if(!b)return [];const L=st.scav.lv,c=matCap(),X=ST(),T:[string|null,number][]=[];
 for(const[id,w]of b.m)T.push([id,w]);for(const[id,lv,w]of SCAV_NEW)if(L>=lv)T.push([id,w*(1+(X.snew||0))*(b.nx||1)]); /* P1 part 3: Copper Nose */
 const room=T.filter(([id])=>id&&(st.mats[id]||0)<c);room.push([null,Math.max(SCAV_NONE[2],SCAV_NONE[0]-SCAV_NONE[1]*(L-1))*(1-Math.min(.8,X.snone||0))]);return room}
function scavPick(T:[string|null,number][]){const tot=T.reduce((a,x)=>a+x[1],0);let r=scavR()*tot;for(const[id,w]of T){r-=w;if(r<0)return id}return null}
/* level-up note (rounds and hand rummaging) */
const scavUp=(L:number)=>{note(`Scavenging level ${L}!${SCAV_NEW.filter(x=>x[1]===L).map(x=>` ${MATS[x[0]].n} turns up in the bins now.`).join('')}${L===SCAV_TWO?' Two finds per round from now on.':''}`,'good',true);SC=null};
/* one rummage round: one or two finds, XP for the round */
function scavRound(){const b=scavBin();if(!b)return;const S=st.scav,X=ST(),got:string[]=[];
 const n=(S.lv>=SCAV_TWO?2:1)+(X.sextra&&scavR()<X.sextra?1:0); /* P1 part 3: Double Bag / Pick of the Skip */
 for(let i=0;i<n;i++){const id=scavPick(scavTable(b));if(id&&addMat(id,1)){got.push(MATS[id].n);st.cnt.scav=(st.cnt.scav||0)+1}}
 profXp('scav',Math.round(b.xp*(1+(X.sxp||0))),scavUp);
 S.log.unshift(got.length?got.join(', '):'nothing useful');S.log.length=Math.min(S.log.length,5);dirty=true}
/* called from tick(): only while fighting in a normal area (not a boss, not the fountain) */
function scavTick(dt:number){if(!scavOpen())return;const S=st.scav;
 if(!S.told){S.told=1;note('Mrs Birzer adds “bin duty” to your job. Unpaid, naturally. Whatever you find in there, you may keep.','story',true);hint('scav')}
 const a=st.act,all=ST().sall; /* P1 part 3: Bin Baron also rummages in boss fights and at the fountain */
 if(S.off||!a||a.k!=='fight'||(a.boss&&!all)||!AR[st.area]||(AR[st.area].fishing&&!all)||!scavBin())return;
 const T=scavT();S.t+=dt;while(S.t>=T){S.t-=T;scavRound()}}
/* Home tab card */
function scavCard(){if(!scavOpen())return '';const S=st.scav,b=scavBin(),T=b?scavTable(b):[],tot=T.reduce((a,x)=>a+x[1],0);
 const fight=st.act&&st.act.k==='fight'&&(!st.act.boss||ST().sall)&&b;
 return `<div class="card stackv"><h3>${spr('ic:can',20,{a:'#c8323b',b:dk('#c8323b'),c:lt('#c8323b')})} Bin duty</h3>${profBar('scav')}
 <p class="mute small">While you fight, you go through the bin of that map once every ${scavT()} seconds of fighting${ST().sall?'':' (not in boss fights)'}. ${S.lv>=SCAV_TWO?'Two finds per round. ':''}Whatever you find goes into your material store.</p>
 <div class="row"><span style="flex:1">${b?`Now: <b>${esc(b.n)}</b>, ${Math.round(b.xp*(1+(ST().sxp||0)))} XP a round${fight?` · next round in ${Math.max(0,Math.ceil(scavT()-S.t))} s`:''}`:'<span class="mute">No bin here.</span>'}</span><button data-a="scavoff">${S.off?'Start rummaging':'Stop rummaging'}</button></div>
 ${b?`<div class="row" style="gap:8px;flex-wrap:wrap">${T.filter(x=>x[0]).map(([id,w])=>`<span class="row" style="gap:4px;flex-wrap:nowrap" title="${esc(MATS[id as string].n)}">${matIc(id,20)}<span class="nums small">${Math.round(w/tot*100)}%</span></span>`).join('')}</div>`:''}
 <p class="mute small">${SCAV_NEW.map(([id,lv])=>`${S.lv>=lv?'✓':'Level '+lv+':'} ${esc(MATS[id].n)}`).join(' · ')} · ${S.lv>=SCAV_TWO?'✓':'Level '+SCAV_TWO+':'} two finds a round</p>
 ${S.log.length?`<p class="small">Last rounds: ${S.log.map(esc).join(' · ')}</p>`:''}${scavHandCard()}${stCard()}</div>`}
/* ---------- P1 part 2: rummage by hand (docs/berufe-entwurf.md, section 3: "4x4 grid of hidden compartments, 5 grabs, warm/cold hints").
   A fresh bin turns up every SCAV_HAND.refill seconds (real time, also while away), at most SCAV_HAND.max at once. A bin hides
   SCAV_HAND.finds things in a 4x4 grid, one of them a stash (several of one material). You get SCAV_HAND.grabs grabs; an empty grab
   tells you how close the next hidden find is (hot: two or more next to it, warm: one, cold: none). Faster than the rounds beside
   the fight, but only while you play. Uses the scavenging dice, never the fight dice, so the bot (which does not play it) stays the same. ---------- */
const SCAV_HAND={side:4,grabs:5,finds:4,stash:3 /* materials in the stash */,refill:600 /* s per fresh bin */,max:3,
 xp:{find:1,miss:.4,stash:2,all:2} /* XP as multiples of the bin's XP per round: per find, per empty grab, for the stash, for finding everything */};
type ScavGame={z:string;c:(string|null)[];s:number;o:number[];left:number;got:number;xp:number};
const scavHand=()=>{const S=st.scav as any;if(!S.h)S.h={n:1,t:Date.now(),g:null as ScavGame|null,best:0,games:0};return S.h};
/* add the fresh bins that turned up since the last look */
function scavHandSync(){const H=scavHand(),now=Date.now(),ms=scavRefill()*1000,M=scavMax();if(H.n>=M){H.t=now;return H}
 if(!(H.t<=now))H.t=now; /* clock went back: start counting again */
 const k=fl((now-H.t)/ms);if(k>0){H.n=Math.min(M,H.n+k);H.t=H.n>=M?now:H.t+k*ms}return H}
/* the bin you rummage by hand: the one of the map you fight on, else the map you look at, else the block */
const scavHandZone=()=>SCAV_BIN[scavKey()]?scavKey():SCAV_BIN[st.zone]?st.zone:'block';
/* neighbours of a cell (with diagonals) */
const scavNb=(i:number)=>{const n=SCAV_HAND.side,x=i%n,y=fl(i/n),r:number[]=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<n&&Y<n)r.push(Y*n+X)}return r};
/* hidden finds next to an opened empty cell: 0 cold, 1 warm, 2+ hot */
const scavHeat=(g:ScavGame,i:number)=>scavNb(i).filter(j=>g.c[j]&&!g.o.includes(j)).length;
function scavHandStart(){if(!scavOpen())return false;const H=scavHandSync();if(H.g&&H.g.left>0)return false;if(H.n<1)return false;
 const z=scavHandZone(),T=scavTable(SCAV_BIN[z]).filter(x=>x[0]);if(!T.length){note('Your material store is full. Nothing in that bin would fit.','bad');return false}
 const N=SCAV_HAND.side**2,c:(string|null)[]=Array(N).fill(null),free=Array.from({length:N},(_,i)=>i),pos:number[]=[];
 for(let k=0;k<SCAV_HAND.finds;k++){const j=fl(scavR()*free.length);pos.push(free.splice(j,1)[0]);c[pos[k]]=scavPick(T)||T[0][0]}
 if(H.n>=scavMax())H.t=Date.now();H.n--;H.g={z,c,s:pos[0],o:[],left:SCAV_HAND.grabs+(ST().sgrab||0),got:0,xp:0};H.games=(H.games||0)+1;dirty=true;return true}
function scavGrab(i:number){const H=scavHand(),g:ScavGame|null=H.g;if(!g||g.left<1||!(i>=0&&i<g.c.length)||g.o.includes(i))return false;
 const b=SCAV_BIN[g.z],X=SCAV_HAND.xp,Y=ST();g.o.push(i);g.left--;let x=0;const id=g.c[i];
 if(id){const n=i===g.s?SCAV_HAND.stash+(Y.sstash||0):st.scav.lv>=SCAV_TWO?2:1,got=addMat(id,n);g.got++;st.cnt.scav=(st.cnt.scav||0)+got;x+=b.xp*(i===g.s?X.stash:X.find);
  note(`${i===g.s?'A stash! ':''}${MATS[id].n}${got>1?' ×'+got:''}${got<n?' (store full)':''}.`,'good')}
 else x+=b.xp*X.miss;
 if(g.got===g.c.filter(Boolean).length){x+=b.xp*X.all;g.left=0;note('You emptied the whole bin. Mrs Birzer would call that thorough. She would not pay for it.','good')}
 x*=1+(Y.sxp||0)+(Y.shxp||0);g.xp+=Math.round(x);profXp('scav',Math.round(x),scavUp);
 if(g.left<1){H.best=Math.max(H.best||0,g.got);st.scav.log.unshift(`by hand: ${g.got} find${g.got===1?'':'s'}`);st.scav.log.length=Math.min(st.scav.log.length,5)}
 dirty=true;return true}
/* the grid: hidden lids, finds, and hot/warm/cold notes; when the game is over, missed finds show faded */
function scavGrid(g:ScavGame){const over=g.left<1;
 return `<div class="sgrid">${g.c.map((id,i)=>{const op=g.o.includes(i);
  if(op&&id)return `<div class="scell got${i===g.s?' stash':''}" title="${esc(MATS[id].n)}">${matIc(id,26)}</div>`;
  if(op){const h=scavHeat(g,i),t=h>=2?'hot':h?'warm':'cold';return `<div class="scell ${t}">${t}</div>`}
  if(over)return `<div class="scell miss">${id?matIc(id,22):''}</div>`;
  return `<button class="scell lid" data-a="scavgrab" data-v="${i}" aria-label="Grab in compartment ${i+1}"></button>`}).join('')}</div>`}
function scavHandCard(){const H=scavHandSync(),g:ScavGame|null=H.g,z=scavHandZone(),b=SCAV_BIN[z];
 const wait=H.n>=scavMax()?'':` · next one in ${Math.max(1,Math.ceil((scavRefill()*1000-(Date.now()-H.t))/60000))} min`;
 const head=`<div class="row"><b style="flex:1">Rummage by hand</b><span class="nums small">${H.n} fresh bin${H.n===1?'':'s'}${wait}</span></div>`;
 if(g&&g.left>0)return `<div class="stackv">${head}<p class="small">${esc(SCAV_BIN[g.z].n)} · ${g.left} grab${g.left===1?'':'s'} left · ${g.got} of ${g.c.filter(Boolean).length} found. Empty spots tell you if something is close: <b class="sh-hot">hot</b> (two or more next to it), <b class="sh-warm">warm</b> (one), <b class="sh-cold">cold</b> (none).</p>${scavGrid(g)}</div>`;
 const res=g?`<p class="small">Last bin: ${g.got} of ${g.c.filter(Boolean).length} found, +${g.xp} XP.</p>${scavGrid(g)}`:'';
 return `<div class="stackv">${head}<p class="mute small">A fresh bin turns up every ${Math.round(scavRefill()/60)} minutes (up to ${scavMax()}). ${SCAV_HAND.finds} things are hidden in ${SCAV_HAND.side**2} compartments, one of them a stash; you have ${SCAV_HAND.grabs+(ST().sgrab||0)} grabs. Quicker than the rounds beside the fight.</p>${res}
 <div class="row"><button class="go" data-a="scavhand" ${H.n>=1?'':'disabled'}>Rummage in ${esc(b.n)}</button></div></div>`}

/* ---------- P1 part 3: the bin-duty notebook (scavenging trade tree, docs/berufe-entwurf.md section 6).
   Same shape as the gardening journal: four columns of four pages and one last page, one point per scavenging level, each page needs
   the one above it, the last page needs the second page of every column. Starting over is free (like the other trade trees for now).
   Every effect works through the scavenging dice or the timers, never the fight dice. Values here, read through ST(). ---------- */
const STREE=[
 {b:'Quick Hands',c:'#e0a040',n:[{k:'q1',n:'Bin Gloves',d:'Rummage rounds come 8% sooner',e:{sfast:.08}},{k:'q2',n:'Head Torch',d:'Rummage rounds come 8% sooner',e:{sfast:.08}},{k:'q3',n:'Litter Picker',d:'Rummage rounds come 12% sooner',e:{sfast:.12}},{k:'q4',n:'Spare Bin Key',d:'Rummage rounds come 15% sooner',e:{sfast:.15}}]},
 {b:'Sharp Eye',c:'#5fb8d8',n:[{k:'e1',n:'Rubbish Radar',d:'“Nothing useful” 30% less often',e:{snone:.3}},{k:'e2',n:'Copper Nose',d:'Copper wire, screws and glass turn up 50% more often',e:{snew:.5}},{k:'e3',n:'Double Bag',d:'15% chance of one more find per round',e:{sextra:.15}},{k:'e4',n:'Pick of the Skip',d:'25% more chance of one more find per round',e:{sextra:.25}}]},
 {b:'By Hand',c:'#c58cf2',n:[{k:'h1',n:'Long Arms',d:'+1 grab when you rummage by hand',e:{sgrab:1}},{k:'h2',n:'Bin Calendar',d:'Fresh bins turn up 25% sooner',e:{srefill:.25}},{k:'h3',n:'Hoarder',d:'+2 fresh bins kept in stock',e:{smax:2}},{k:'h4',n:'Stash Sniffer',d:'A stash holds 2 more',e:{sstash:2}}]},
 {b:'Know-how',c:'#8fc070',n:[{k:'x1',n:'Bin Diary',d:'+15% scavenging XP',e:{sxp:.15}},{k:'x2',n:'Recycling Rota',d:'+15% scavenging XP',e:{sxp:.15}},{k:'x3',n:'Sorted',d:'+20% scavenging XP',e:{sxp:.2}},{k:'x4',n:'Clear-out Season',d:'+50% XP from rummaging by hand',e:{shxp:.5}}]}];
const SCAP={k:'scap',n:'Bin Baron',d:'Bin duty goes on in boss fights and while you fish at the fountain',e:{sall:1},need:['q2','e2','h2','x2']};
const SNODES:Dict=Object.fromEntries([...STREE.flatMap(B=>B.n.map((x,i)=>[x.k,{...x,prev:i?B.n[i-1].k:null,c:B.c}])),[SCAP.k,{...SCAP,c:'#f2c14e'}]]);
const stOwn=():Dict=>(st.scav as any).tree||((st.scav as any).tree={});
const stPts=()=>Math.max(0,st.scav.lv-1)-Object.keys(stOwn()).filter(k=>stOwn()[k]&&SNODES[k]).length;
const stCan=(k:string)=>{const N=SNODES[k],T=stOwn();if(!N||T[k]||stPts()<1)return false;if(N.need)return N.need.every((x:string)=>T[x]);return !N.prev||T[N.prev]};
const ST=():Dict=>{const o:Dict={},T=stOwn();for(const k in T)if(T[k]&&SNODES[k])for(const[x,v]of Object.entries(SNODES[k].e as Dict))o[x]=(o[x]||0)+v;return o};
const scavT=()=>Math.round(SCAV_T*(1-Math.min(.5,ST().sfast||0))), /* seconds of fighting per round */
 scavRefill=()=>Math.round(SCAV_HAND.refill*(1-Math.min(.5,ST().srefill||0))),
 scavMax=()=>SCAV_HAND.max+(ST().smax||0);
function stCard(){const T=stOwn(),p=stPts(),node=(N:any)=>{const own=!!T[N.k],can=stCan(N.k);return `<button class="${own?'on':can?'go':''}" data-a="stlearn" data-v="${N.k}" ${own||!can?'disabled':''} title="${esc(N.d)}" style="text-align:left;border-color:${N.c};min-width:0;${own?`opacity:1;background:${N.c}22`:''}"><b style="color:${own?N.c:'inherit'}">${own?'✓ ':''}${esc(N.n)}</b><div class="small mute">${esc(N.d)}</div></button>`};
 return `<details class="card" style="border-color:#8a5a2b"${p>0?' open':''}><summary class="row"><b style="flex:1">Bin-duty notebook</b><span class="pix" style="color:var(--gold)">${p} point${p===1?'':'s'}</span></summary><div class="stackv" style="margin-top:8px">
 <div class="row"><p class="mute small" style="flex:1">One point per scavenging level. Each page needs the one above it; Bin Baron needs the second page of every column. Starting over is free.</p><button data-a="streset" ${Object.keys(T).length?'':'disabled'}>Reset</button></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;align-items:start">${STREE.map(B=>`<div class="stackv" style="gap:6px"><b style="color:${B.c}">${B.b}</b>${B.n.map(x=>node(SNODES[x.k])).join('')}</div>`).join('')}</div>${node(SNODES.scap)}</div></details>`}
