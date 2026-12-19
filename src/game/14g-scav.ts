/* ---------- P1: scavenging (docs/berufe-entwurf.md, step 3, part 1).
   After Big Red, Mrs Birzer adds unpaid bin duty to the job. While you fight in an area, you go through the bin of that map
   once every SCAV_T seconds ("a rummage round"). A round finds materials for the shops (what the foes of that map drop),
   from level 10/20/30 also the three bin-only materials, and gives scavenging XP (more on later maps).
   Rummaging has its own dice (st.scav.sd, seeded once from R()), so it never changes a fight. Part 2 adds rummaging by hand (a small mini-game, below); the trade tree comes later. ---------- */
const SCAV_T=60, /* seconds of fighting per rummage round */
 SCAV_NONE=[40,.7,5], /* weight of "nothing useful": 40 at level 1, -0.7 per level, at least 5 */
 SCAV_TWO=20; /* from this level a round finds two things */
/* the bin of each map: name, XP per round, materials with weights */
const SCAV_BIN:Dict<{n:string;xp:number;m:[string,number][]}>={
 block:{n:'the wheelie bins behind the block',xp:12,m:[['can',20],['bottle',15],['rags',12],['plank',10],['cable',10],['battery',6],['stuffing',6],['feather',5],['silk',2]]},
 square:{n:'the skip by the bottle bank',xp:18,m:[['can',15],['bottle',15],['plank',10],['rags',10],['stuffing',8],['feather',8],['cable',6],['battery',6],['board',4]]},
 street:{n:'the bins behind the Walentino',xp:30,m:[['rags',10],['yarn',10],['chairleg',10],['bottle',8],['cable',8],['board',8],['battery',6],['feather',6],['stuffing',6]]},
 hafenost:{n:'the port skips at Gate 3',xp:45,m:[['plank',12],['cable',12],['battery',10],['board',10],['rags',6],['can',6]]}};
/* bin-only materials (MATS field scav): the level they turn up from and their weight in every bin */
const SCAV_NEW:[string,number,number][]=[['wire',10,8],['screws',20,6],['glass',30,5]];
const scavNeed=(L:number)=>Math.round(8*L**1.6); /* like fishing; above 50 PROF_STEEP on top (profNeed) */
PROF.scav={n:'Scavenging',ic:'ic:can',who:'Mrs Birzer’s bin duty',s:()=>st.scav,need:(L:number)=>scavNeed(L),tab:'home',
 main:'Only a specialist scavenger goes past level 50: rarer bins, set pieces and, at the very top, legends in the rubbish.'};
PROF_SOON.splice(PROF_SOON.indexOf('Scavenging'),1);
const scavOpen=()=>!!st.flags.boss_bunker;
const scavSt=()=>st.scav;
const scavBin=()=>SCAV_BIN[zoneOf(st.area)]||null;
/* its own small generator (mulberry32), seeded once per save, so rummaging never moves the fight dice */
function scavR(){const S=st.scav;if(!S.sd)S.sd=fl(R()*2147483646)+1; /* the only fight die it ever takes: once per save */let t=(S.sd=(S.sd+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
/* what this bin can give at the current level: [id|null, weight]; full stores are skipped, null = nothing useful */
function scavTable(b=scavBin()){if(!b)return [];const L=st.scav.lv,c=matCap(),T:[string|null,number][]=[];
 for(const[id,w]of b.m)T.push([id,w]);for(const[id,lv,w]of SCAV_NEW)if(L>=lv)T.push([id,w]);
 const room=T.filter(([id])=>id&&(st.mats[id]||0)<c);room.push([null,Math.max(SCAV_NONE[2],SCAV_NONE[0]-SCAV_NONE[1]*(L-1))]);return room}
function scavPick(T:[string|null,number][]){const tot=T.reduce((a,x)=>a+x[1],0);let r=scavR()*tot;for(const[id,w]of T){r-=w;if(r<0)return id}return null}
/* level-up note (rounds and hand rummaging) */
const scavUp=(L:number)=>{note(`Scavenging level ${L}!${SCAV_NEW.filter(x=>x[1]===L).map(x=>` ${MATS[x[0]].n} turns up in the bins now.`).join('')}${L===SCAV_TWO?' Two finds per round from now on.':''}`,'good',true);SC=null};
/* one rummage round: one or two finds, XP for the round */
function scavRound(){const b=scavBin();if(!b)return;const S=st.scav,got:string[]=[];
 for(let i=0;i<(S.lv>=SCAV_TWO?2:1);i++){const id=scavPick(scavTable(b));if(id&&addMat(id,1)){got.push(MATS[id].n);st.cnt.scav=(st.cnt.scav||0)+1}}
 profXp('scav',b.xp,scavUp);
 S.log.unshift(got.length?got.join(', '):'nothing useful');S.log.length=Math.min(S.log.length,5);dirty=true}
/* called from tick(): only while fighting in a normal area (not a boss, not the fountain) */
function scavTick(dt:number){if(!scavOpen())return;const S=st.scav;
 if(!S.told){S.told=1;note('Mrs Birzer adds “bin duty” to your job. Unpaid, naturally. Whatever you find in there, you may keep.','story',true);hint('scav')}
 const a=st.act;if(S.off||!a||a.k!=='fight'||a.boss||!AR[st.area]||AR[st.area].fishing||!scavBin())return;
 S.t+=dt;while(S.t>=SCAV_T){S.t-=SCAV_T;scavRound()}}
/* Home tab card */
function scavCard(){if(!scavOpen())return '';const S=st.scav,b=scavBin(),T=b?scavTable(b):[],tot=T.reduce((a,x)=>a+x[1],0);
 const fight=st.act&&st.act.k==='fight'&&!st.act.boss&&b;
 return `<div class="card stackv"><h3>${spr('ic:can',20,{a:'#c8323b',b:dk('#c8323b'),c:lt('#c8323b')})} Bin duty</h3>${profBar('scav')}
 <p class="mute small">While you fight, you go through the bin of that map once every ${SCAV_T} seconds of fighting (not in boss fights). ${S.lv>=SCAV_TWO?'Two finds per round. ':''}Whatever you find goes into your material store.</p>
 <div class="row"><span style="flex:1">${b?`Now: <b>${esc(b.n)}</b>, ${b.xp} XP a round${fight?` · next round in ${Math.ceil(SCAV_T-S.t)} s`:''}`:'<span class="mute">No bin here.</span>'}</span><button data-a="scavoff">${S.off?'Start rummaging':'Stop rummaging'}</button></div>
 ${b?`<div class="row" style="gap:8px;flex-wrap:wrap">${T.filter(x=>x[0]).map(([id,w])=>`<span class="row" style="gap:4px;flex-wrap:nowrap" title="${esc(MATS[id as string].n)}">${matIc(id,20)}<span class="nums small">${Math.round(w/tot*100)}%</span></span>`).join('')}</div>`:''}
 <p class="mute small">${SCAV_NEW.map(([id,lv])=>`${S.lv>=lv?'✓':'Level '+lv+':'} ${esc(MATS[id].n)}`).join(' · ')} · ${S.lv>=SCAV_TWO?'✓':'Level '+SCAV_TWO+':'} two finds a round</p>
 ${S.log.length?`<p class="small">Last rounds: ${S.log.map(esc).join(' · ')}</p>`:''}${scavHandCard()}</div>`}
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
function scavHandSync(){const H=scavHand(),now=Date.now(),ms=SCAV_HAND.refill*1000;if(H.n>=SCAV_HAND.max){H.t=now;return H}
 if(!(H.t<=now))H.t=now; /* clock went back: start counting again */
 const k=fl((now-H.t)/ms);if(k>0){H.n=Math.min(SCAV_HAND.max,H.n+k);H.t=H.n>=SCAV_HAND.max?now:H.t+k*ms}return H}
/* the bin you rummage by hand: the one of the map you fight on, else the map you look at, else the block */
const scavHandZone=()=>SCAV_BIN[zoneOf(st.area)]?zoneOf(st.area):SCAV_BIN[st.zone]?st.zone:'block';
/* neighbours of a cell (with diagonals) */
const scavNb=(i:number)=>{const n=SCAV_HAND.side,x=i%n,y=fl(i/n),r:number[]=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<n&&Y<n)r.push(Y*n+X)}return r};
/* hidden finds next to an opened empty cell: 0 cold, 1 warm, 2+ hot */
const scavHeat=(g:ScavGame,i:number)=>scavNb(i).filter(j=>g.c[j]&&!g.o.includes(j)).length;
function scavHandStart(){if(!scavOpen())return false;const H=scavHandSync();if(H.g&&H.g.left>0)return false;if(H.n<1)return false;
 const z=scavHandZone(),T=scavTable(SCAV_BIN[z]).filter(x=>x[0]);if(!T.length){note('Your material store is full. Nothing in that bin would fit.','bad');return false}
 const N=SCAV_HAND.side**2,c:(string|null)[]=Array(N).fill(null),free=Array.from({length:N},(_,i)=>i),pos:number[]=[];
 for(let k=0;k<SCAV_HAND.finds;k++){const j=fl(scavR()*free.length);pos.push(free.splice(j,1)[0]);c[pos[k]]=scavPick(T)||T[0][0]}
 if(H.n>=SCAV_HAND.max)H.t=Date.now();H.n--;H.g={z,c,s:pos[0],o:[],left:SCAV_HAND.grabs,got:0,xp:0};H.games=(H.games||0)+1;dirty=true;return true}
function scavGrab(i:number){const H=scavHand(),g:ScavGame|null=H.g;if(!g||g.left<1||!(i>=0&&i<g.c.length)||g.o.includes(i))return false;
 const b=SCAV_BIN[g.z],X=SCAV_HAND.xp;g.o.push(i);g.left--;let x=0;const id=g.c[i];
 if(id){const n=i===g.s?SCAV_HAND.stash:st.scav.lv>=SCAV_TWO?2:1,got=addMat(id,n);g.got++;st.cnt.scav=(st.cnt.scav||0)+got;x+=b.xp*(i===g.s?X.stash:X.find);
  note(`${i===g.s?'A stash! ':''}${MATS[id].n}${got>1?' ×'+got:''}${got<n?' (store full)':''}.`,'good')}
 else x+=b.xp*X.miss;
 if(g.got===g.c.filter(Boolean).length){x+=b.xp*X.all;g.left=0;note('You emptied the whole bin. Mrs Birzer would call that thorough. She would not pay for it.','good')}
 g.xp+=Math.round(x);profXp('scav',Math.round(x),scavUp);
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
 const wait=H.n>=SCAV_HAND.max?'':` · next one in ${Math.ceil((SCAV_HAND.refill*1000-(Date.now()-H.t))/60000)} min`;
 const head=`<div class="row"><b style="flex:1">Rummage by hand</b><span class="nums small">${H.n} fresh bin${H.n===1?'':'s'}${wait}</span></div>`;
 if(g&&g.left>0)return `<div class="stackv">${head}<p class="small">${esc(SCAV_BIN[g.z].n)} · ${g.left} grab${g.left===1?'':'s'} left · ${g.got} of ${g.c.filter(Boolean).length} found. Empty spots tell you if something is close: <b class="sh-hot">hot</b> (two or more next to it), <b class="sh-warm">warm</b> (one), <b class="sh-cold">cold</b> (none).</p>${scavGrid(g)}</div>`;
 const res=g?`<p class="small">Last bin: ${g.got} of ${g.c.filter(Boolean).length} found, +${g.xp} XP.</p>${scavGrid(g)}`:'';
 return `<div class="stackv">${head}<p class="mute small">A fresh bin turns up every ${SCAV_HAND.refill/60} minutes (up to ${SCAV_HAND.max}). ${SCAV_HAND.finds} things are hidden in ${SCAV_HAND.side**2} compartments, one of them a stash; you have ${SCAV_HAND.grabs} grabs. Quicker than the rounds beside the fight.</p>${res}
 <div class="row"><button class="go" data-a="scavhand" ${H.n>=1?'':'disabled'}>Rummage in ${esc(b.n)}</button></div></div>`}
